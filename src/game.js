// 游戏主体：场景搭建、状态机、玩家与对手逻辑、跟拍相机
import * as THREE from 'three';
import { ACTIVE_RIVALS, AID_STATIONS, CHALLENGE, ENERGY, LANE_W, PLAYER, PLAYER_MODEL, RACE_LENGTH, STAGES, clamp, lerp, stageBlend, stageIndexAt } from './config.js';
import { cx, py, grade, heading } from './track.js';
import { PixelWorld } from './pixelWorld.js';
import { Terrain } from './terrain.js';
import { Environment } from './sky.js';
import { Runner, loadRunnerLibrary, setupSkinning } from './runner.js';
import { ObstacleField, generateCourse, planRow, createArch, createAidStation, createGlow, ROCK, LOG, OVER } from './obstacles.js';
import { Hud, formatTime } from './hud.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { Dust } from './particles.js';
import { SpeedLines } from './speedlines.js';
import { getPropAssets } from './props.js';
import { createCanvas, loadData, saveData, vibrate, options, openFriendSetting, showTip, launchQuery, onAppShow } from './platform.js';
import { submitRace, weekBest, inviteFriends, shareForEnergy, friendSettingFailed } from './social.js';
import { useEnergy, addBonusEnergy } from './energy.js';
import { showRewardedAd, onAdVisible } from './ads.js';
import { Recorder, Replay, decode, laneOf } from './challenge.js';

const CAM_BACK = 6.15;
const CAM_UP = 2.75;
const CAM_FOV = 66;

// 新手引导的节奏。lead：离障碍还有多少秒时停住等玩家操作，取在"做了一定成功"的那段时间中间
// （起跳要在倒木前 0.11～0.63 秒、滑铲要在树干前 0.11～0.62 秒，变道只要别晚于 0.13 秒）。
// ramp：停住之前用多少秒的路程慢慢减速；resume：做对之后用多少秒恢复正常速度
const COACH = {
  lead: { lane: 0.7, jump: 0.36, slide: 0.36 },
  ramp: 0.2,
  resume: 0.35,
  // 标签、标题、说明
  text: {
    lane: ['前方落石', '左右滑动', '换到旁边的跑线绕过去'],
    jump: ['就是现在', '上滑跳跃', '倒木到了跟前再跳，跳早了会提前落地'],
    slide: ['就是现在', '下滑滑铲', '树干到了跟前再滑，滑早了会提前起身'],
  },
  praise: {
    lane: '左右滑动就能变道',
    jump: '记住这个距离：倒木到跟前再跳',
    slide: '记住这个距离：树干到跟前再滑',
  },
};

// 标准配速：赛段基础速度 × 坡度修正
function parSpeed(s) {
  const base = stageBlend(s, (st) => st.speed, 80);
  return base * clamp(1 - grade(s) * 1.1, 0.8, 1.12);
}

function nameTagTexture(name) {
  const c = createCanvas(256, 96);
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(18,20,23,0.82)';
  ctx.fillRect(8, 14, 240, 68);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 14, 240, 68);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 44px "PingFang SC", "Helvetica Neue", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name, 128, 50);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace;
  t.generateMipmaps = false;
  t.minFilter = THREE.LinearFilter;
  return t;
}

export class Game {
  constructor(renderer, screen) {
    this.renderer = renderer;
    this.screen = screen;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(CAM_FOV, screen.width / screen.height, 0.3, 2400);
    this.camPos = new THREE.Vector3();
    this.camLook = new THREE.Vector3();
    this.camOff = new THREE.Vector3(); // 相机相对山径中线的横向偏移：x 机位、z 视点（y 不用）

    this.focus = new THREE.Vector3();
    this.shake = 0;
    this.time = 0;

    this.env = new Environment(this.scene);
    this.terrain = new Terrain(this.scene);
    this.obstacles = new ObstacleField(this.scene);
    this.dust = new Dust(this.scene);
    this.speedLines = new SpeedLines(this.scene);
    this.props = getPropAssets();

    this.scene.add(createArch(7, 'START'));
    this.scene.add(createArch(RACE_LENGTH, 'FINISH'));
    for (const a of AID_STATIONS) this.scene.add(createAidStation(a));
    // 巅峰状态时罩在玩家身上的一团蓝光
    this.aura = createGlow(0x58c4ff, 3.4, 0.5);
    this.aura.visible = false;
    this.scene.add(this.aura);

    // 玩家（runner 是人物模型，素材加载完才有）
    this.player = {
      runner: null,
      s: 0,
      speed: 0,
      lane: 0,
      laneX: 0,
      follow: 0, // 手指横向拖动的跟手量 -1..1
      y: 0,
      jumpT: -1,
      fastFall: false,
      slideT: 0,
      slideDur: PLAYER.slideDuration, // 这一次滑铲的总时长
      queuedSlide: false,
      stamina: 100,
      gels: 0,
      hydration: 0, // 已经喝了几瓶水，攒满进入巅峰状态
      shield: 0, // 登山杖：能挡一次碰撞
      combo: 0,
      bestCombo: 0,
      hits: 0,
      peaks: 0,
      invuln: 0,
      boostT: 0, // 能量胶加速剩余时间
      peakT: 0, // 巅峰状态剩余时间
      burstT: 0, // 连续闪避奖励的加速剩余时间
      rowPtr: 0,
      itemPtr: 0,
    };

    // 电脑对手（config.js 里的 RIVALS_ENABLED 关掉时这里是空的，赛道上只有玩家自己）
    this.baseRivals = ACTIVE_RIVALS.map((cfg) => ({ cfg, runner: null, s: cfg.start, speed: 0, lane: cfg.lane, laneX: cfg.lane * LANE_W, y: 0, jumpT: -1, slideT: 0, rowPtr: 0, finishTime: 0 }));
    // 好友挑战里的那位好友：平时不上场；接受挑战后按好友那一局的录像跑（位置、变道、跳跃、滑铲都照原样来）
    this.ghost = {
      cfg: { name: CHALLENGE.name, model: 'ghost', color: CHALLENGE.color, lane: 0, start: 0 },
      ghost: true,
      runner: null,
      replay: null,
      s: 0,
      speed: 0,
      lane: 0,
      laneX: 0,
      side: 0, // 和玩家挤在一条线上时往旁边让开的距离
      y: 0,
      jumpT: -1,
      fastFall: false,
      queuedSlide: false,
      slideT: 0,
      rowPtr: 0,
      finishTime: 0,
      out: false, // 录像里没完赛，已经跑到止步的地方了
    };
    // 这一局赛道上除了玩家以外的跑者：电脑对手 +（挑战时）好友
    this.rivals = this.baseRivals.slice();
    this.challenge = null; // 正在进行的挑战（好友那一局的录像）
    this.incoming = null; // 收到了、还没决定接不接的挑战
    this.lastChallenge = ''; // 最近处理过的那张卡片，同一张不重复弹
    this.declined = false; // 对收到的挑战点了"以后再说"：首页留一个入口，随时可以再接
    this.wantChallenge = false;
    this.rec = new Recorder(); // 把自己的这一局录下来，好转发给好友

    this.hud = new Hud(screen);
    this.world = new PixelWorld(this.hud);
    this.audio = new Audio();
    // 广告盖住游戏时和切到后台一样处理：比赛暂停、声音停掉；关掉广告后恢复
    onAdVisible((visible) => (visible ? this.onHide() : this.onShow()));
    this.input = new Input();
    this.input.onSwipe = (dir) => this.onSwipe(dir);
    this.input.onDrag = (k) => this.onDrag(k);
    this.input.onTap = (x, y) => this.onTap(x, y);
    this.input.onKey = (name) => this.onKey(name);

    this.best = loadData('best', 0) || 0;
    // 跑过几局了（老玩家没有这个记录，有完赛成绩就当作跑过）
    this.runs = loadData('runs', this.best ? 1 : 0) || 0;
    this.soundOn = loadData('sound', 1) !== 0;
    this.audio.setEnabled(this.soundOn);
    this.hud.soundOn = this.soundOn;
    this.autopilot = !!options.autopilot;

    // 人物素材是异步加载的：'loading' 加载中 | 'ready' | 'error'。没到 ready 之前不能开始比赛
    this.assets = 'loading';
    setupSkinning(renderer);
    // 新手引导：变道、跳跃、滑铲各教会一次（记在本机）。完赛过的老玩家当作都会了；
    // 预览地址 tutorial=1 从头再教一遍，tutorial=0 不教
    this.lessons = options.tutorial === 1 ? {} : loadData('lessons', null) || (this.best ? { lane: true, jump: true, slide: true } : {});
    this.coach = null; // 正在教的那一步 { row, lesson, dirs, freezeAt, ramp, phase: 'slow' | 'hold' | 'go', k: 时间流速 }

    this.state = 'title';
    this.paused = false;
    this.raceTime = 0;
    this.worldTime = 0; // 发令后一直在走的时钟（玩家冲线后对手还在跑）
    this.countdown = 0;
    this.endTimer = 0;
    this.stage = 0;
    this.hitFlash = 0;
    this.stepAlt = false;
    this.frame = 0;

    this.resize(screen);
    this.resetRace();
    this.toTitle();
    this.loadRunners();
    // 点好友的转发卡片进来（冷启动，或者游戏已经开着时切回来）
    onAppShow((res) => this.receiveQuery(res && res.query));
    this.receiveQuery(launchQuery());
  }

  resize(screen) {
    this.screen = screen;
    this.camera.aspect = screen.width / screen.height;
    // 竖屏视野更窄：屏幕越瘦，纵向视角越大
    this.baseFov = clamp(CAM_FOV + (0.5 - this.camera.aspect) * 30, 52, 74);
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();
    this.world.resize(screen.width, screen.height);
    this.dust.setViewport(this.world.target.height, this.camera.fov);
    if (this.hud.W !== screen.width || this.hud.H !== screen.height) {
      this.hud.resize(screen);
      this.refreshScreen();
    }
  }

  refreshScreen() {
    if (this.state === 'title') {
      if (this.hud.screenMode === 'board') this.hud.showLeaderboard();
      else if (this.hud.screenMode === 'help') this.hud.showHelp();
      else if (this.hud.screenMode === 'challenge' && this.incoming) this.hud.showChallenge(this.incoming);
      else this.hud.showTitle(this.best, this.assets);
    } else if (this.paused) this.hud.showPause();
    else if (this.result && (this.state === 'finished' || this.state === 'failed') && this.endTimer <= 0) this.hud.showResult(this.result);
    if (this.state !== 'title') this.hud.setRaceHudVisible(true);
  }

  // ---------------- 人物素材 ----------------

  loadRunners() {
    this.assets = 'loading';
    if (this.state === 'title') this.hud.showTitle(this.best, this.assets);
    loadRunnerLibrary([PLAYER_MODEL, ...ACTIVE_RIVALS.map((cfg) => cfg.model), `ghost=${CHALLENGE.model}`])
      .then((lib) => {
        const make = (holder, model, phase, name) => {
          const r = new Runner(lib, model, { phase });
          r.root.rotation.order = 'YXZ';
          if (name) r.addNameTag(nameTagTexture(name), 256 / 96);
          this.scene.add(r.root);
          holder.runner = r;
        };
        make(this.player, PLAYER_MODEL, 0, null);
        this.baseRivals.forEach((r, i) => make(r, r.cfg.model, (i + 1) * 0.27, r.cfg.name));
        make(this.ghost, 'ghost', 0.5, CHALLENGE.name);
        this.ghost.runner.root.visible = false;
        this.assets = 'ready';
        this.animateRunners(0);
      })
      .catch((err) => {
        // 读不到文件 / 解析失败：场景照常显示，首页给出提示和重试按钮
        console.error('[mountain-dash] 人物素材加载失败', err);
        this.assets = 'error';
      })
      .then(() => {
        // 正在看好友榜或玩法说明就不打断，返回首页时再按最新的加载状态画
        if (this.state === 'title' && this.hud.screenMode === 'title') this.hud.showTitle(this.best, this.assets);
        this.maybeShowChallenge();
      });
  }

  // ---------------- 好友挑战 ----------------

  // 打开游戏时带的参数里有没有好友转发来的挑战
  receiveQuery(query) {
    const c = query && query.c;
    if (typeof c !== 'string' || !c || c === this.lastChallenge) return;
    this.lastChallenge = c;
    const res = decode(c);
    if (!res.ok) {
      showTip(res.reason === 'version' ? '这个挑战来自旧版本，已经失效了' : '这个挑战打不开了，让好友再发一次吧');
      return;
    }
    this.incoming = res.rec;
    this.setDeclined(false);
    this.maybeShowChallenge();
  }

  // 有还没处理的挑战，而且正停在首页：弹出挑战卡片（比赛中收到的，等回到首页再弹）。
  // 点过"以后再说"的不再自动弹，改成首页上的一个小入口
  maybeShowChallenge() {
    if (this.incoming && !this.declined && this.state === 'title' && this.assets === 'ready' && this.hud.screenMode === 'title') this.hud.showChallenge(this.incoming);
  }

  setDeclined(v) {
    this.declined = v;
    this.hud.pendingChallenge = v && !!this.incoming;
  }

  // 这一局和好友比的结果（不是挑战就返回 null）。都完赛比用时；只有一方完赛算完赛的赢；都没完赛比谁跑得远
  challengeOutcome(finished) {
    const rec = this.challenge;
    if (!rec) return null;
    const dist = Math.floor(this.player.s);
    if (finished && rec.finished) {
      const d = this.raceTime - rec.endT;
      return { won: d < 0, text: `比好友${d < 0 ? '快' : '慢'}了 ${Math.abs(d).toFixed(2)} 秒` };
    }
    if (finished) return { won: true, text: `好友止步 ${rec.d} m` };
    if (rec.finished) return { won: false, text: `好友用时 ${formatTime(rec.endT)}` };
    return { won: dist > rec.d, text: dist > rec.d ? `比好友多跑了 ${dist - rec.d} 米` : `比好友少跑了 ${rec.d - dist} 米` };
  }

  // ---------------- 状态切换 ----------------

  resetRace() {
    // 每一局的障碍和补给都重新随机排布；新手引导还没走完时，开头四排是固定的教学关
    // 好友挑战：赛道和好友那一局完全一样（同一个随机种子、同样有没有教学关）
    const ch = this.challenge;
    const seed = ch ? ch.seed : typeof options.seed === 'number' ? options.seed : (((Date.now() & 0xffffff) ^ Math.floor(Math.random() * 0x7fffffff)) >>> 0) + 1;
    const tutorial = ch ? ch.tutorial : options.tutorial !== undefined ? !!options.tutorial : !this.lessonsDone() && !this.autopilot;
    this.coach = null;
    this.hud.hideCoach(true);
    this.seed = seed;
    this.tutorialOn = tutorial;
    this.course = generateCourse(seed, { tutorial });
    this.obstacles.reset(this.course);
    const p = this.player;
    Object.assign(p, {
      s: typeof options.startAt === 'number' && !ch ? options.startAt : 0,
      speed: 0,
      lane: 0,
      laneX: 0,
      follow: 0, // 手指横向拖动的跟手量 -1..1
      y: 0,
      jumpT: -1,
      fastFall: false,
      slideT: 0,
      slideDur: PLAYER.slideDuration,
      queuedSlide: false,
      jumpAt: -1e9, // 上一次起跳、开始滑铲时跑到了哪里（被撞时用来判断是早了还是晚了）
      slideAt: -1e9,
      stamina: 100,
      gels: 0,
      hydration: 0,
      shield: 0,
      combo: 0,
      bestCombo: 0,
      hits: 0,
      peaks: 0,
      invuln: 0,
      boostT: 0,
      peakT: 0,
      burstT: 0,
      rowPtr: 0,
      itemPtr: 0,
    });
    while (p.rowPtr < this.course.rows.length && this.course.rows[p.rowPtr].s < p.s + 30) p.rowPtr++;
    while (p.itemPtr < this.course.items.length && this.course.items[p.itemPtr].s < p.s + 30) p.itemPtr++;
    this.aidPtr = 0;
    while (this.aidPtr < AID_STATIONS.length && AID_STATIONS[this.aidPtr] < p.s + 30) this.aidPtr++;
    // 挑战时好友上场：和玩家并排站在起点（往旁边让开一点），之后按录像跑
    const g = this.ghost;
    this.rivals = ch ? this.baseRivals.concat(g) : this.baseRivals.slice();
    this.rivals.forEach((r) => {
      Object.assign(r, { s: p.s + r.cfg.start, speed: 0, lane: r.cfg.lane, laneX: r.cfg.lane * LANE_W, y: 0, jumpT: -1, slideT: 0, rowPtr: p.rowPtr, finishTime: 0 });
      if (r.runner) r.runner.reset();
    });
    Object.assign(g, { replay: ch ? new Replay(ch) : null, side: CHALLENGE.side, fastFall: false, queuedSlide: false, out: false });
    if (g.runner) g.runner.root.visible = !!ch;
    if (p.runner) {
      p.runner.reset();
      p.runner.root.visible = true;
    }
    this.raceTime = 0;
    this.worldTime = 0;
    // 没有电脑对手时，顶部显示这一周要超过的成绩
    const wb = weekBest();
    this.weekText = wb.t > 0 ? `本周最佳 ${formatTime(wb.t / 1000)}` : wb.d > 0 ? `本周最远 ${wb.d} m` : '本周首跑';
    this.stage = stageIndexAt(p.s);
    this.result = null;
    this.endTimer = 0;
    this.hitFlash = 0;
    this.shake = 0;
    this.terrain.rebuildAll(p.s);
    this.snapCamera = true;
  }

  toTitle() {
    this.state = 'title';
    this.paused = false;
    this.hud.setRaceHudVisible(false);
    this.hud.clearToast();
    this.hud.showTitle(this.best, this.assets);
    this.maybeShowChallenge();
  }

  // 开一局比赛：消耗 1 点体力值；体力值用完了就先转发给好友（或看一段激励视频），完成后临时加一点再开
  tryStart() {
    // 调试用的自动驾驶不占体力值
    if (this.autopilot || useEnergy()) {
      this.startCountdown();
      return;
    }
    const refill = ENERGY.refill === 'ad' ? showRewardedAd : shareForEnergy;
    refill((result) => {
      if (result === 'cancelled') {
        showTip('转发给好友后才能再跑一局');
        return;
      }
      if (result === 'skipped') {
        showTip('完整看完视频才能再跑一局');
        return;
      }
      if (result === 'unavailable') {
        if (!ENERGY.freeOnAdError) {
          showTip('暂时没有可以播放的视频，请稍后再试');
          return;
        }
        showTip('视频暂时放不出来，这一局免费送你');
      }
      addBonusEnergy();
      if (useEnergy()) this.startCountdown();
      else this.refreshScreen();
    });
  }

  startCountdown() {
    this.audio.unlock();
    // 从挑战卡片点进来的：这一局开始和好友比
    if (this.wantChallenge && this.incoming) {
      this.challenge = this.incoming;
      this.incoming = null;
      this.setDeclined(false);
    }
    this.wantChallenge = false;
    this.resetRace();
    this.state = 'countdown';
    this.paused = false;
    this.countdown = 3.2;
    this.lastCount = 4;
    this.hud.hideScreen();
    this.hud.setRaceHudVisible(true);
    this.hud._topAcc = 1;
  }

  startRace() {
    this.state = 'running';
    this.rec.start(this.seed, this.tutorialOn);
    if (!this.autopilot) saveData('runs', ++this.runs);
    this.hud.toast('GO!', '滑动屏幕控制跑者', { size: 64, color: '#ff8a2b', duration: 1.1 });
    this.audio.beep(true);
  }

  togglePause() {
    if (this.state !== 'running' && this.state !== 'countdown') return;
    this.paused = !this.paused;
    this.player.follow = 0;
    if (this.paused) {
      this.hud.showPause();
      this.audio.suspend();
    } else {
      this.hud.hideScreen();
      this.audio.resume();
    }
  }

  onHide() {
    if ((this.state === 'running' || this.state === 'countdown') && !this.paused) this.togglePause();
    else this.audio.suspend();
  }

  onShow() {
    if (!this.paused) this.audio.resume();
    // 切回来时可能已经过了 0 点，首页上的体力值和本周成绩重新画一遍
    if (this.state === 'title' && this.hud.screenMode === 'title') this.hud.showTitle(this.best, this.assets);
  }

  finishRace() {
    const p = this.player;
    this.state = 'finished';
    this.endTimer = 3.5; // 留出减速、握拳庆祝的时间再弹成绩
    // 好友的成绩以录像为准（这一帧里他的位置可能还没更新）
    const ahead = this.rivals.filter((r) => (r.ghost ? r.replay.rec.finished && r.replay.rec.endT < this.raceTime : r.finishTime > 0)).length;
    const rank = ahead + 1;
    // 调试用的自动驾驶成绩不记入个人最佳
    const isRecord = !this.autopilot && (!this.best || this.raceTime < this.best);
    if (isRecord) {
      this.best = this.raceTime;
      saveData('best', this.best);
    }
    this.finalRank = rank;
    const improved = this.submitWeek(true);
    const vs = this.challengeOutcome(true);
    this.result = { finished: true, time: this.raceTime, rank, total: this.rivals.length + 1, avgSpeed: RACE_LENGTH / this.raceTime, bestCombo: p.bestCombo, hits: p.hits, peaks: p.peaks, distance: RACE_LENGTH, stage: STAGES.length - 1, best: this.best, isRecord, weekBest: improved, challenge: vs };
    const head = vs ? (vs.won ? '冲线！赢了好友' : '冲线！') : !this.rivals.length ? (improved ? '冲线！本周最佳' : '冲线！') : rank === 1 ? '冲线！第 1 名' : `冲线！第 ${rank} 名`;
    this.hud.toast(head, formatTime(this.raceTime), { size: 36, color: '#ffc247', duration: 2.3 });
    this.audio.finish();
    vibrate(true);
  }

  failRace() {
    const p = this.player;
    this.state = 'failed';
    this.endTimer = 3.0; // 减速、倒地之后再弹成绩
    const improved = this.submitWeek(false);
    const vs = this.challengeOutcome(false);
    this.result = { finished: false, time: this.raceTime, rank: 0, total: this.rivals.length + 1, avgSpeed: p.s / Math.max(1, this.raceTime), bestCombo: p.bestCombo, hits: p.hits, peaks: p.peaks, distance: p.s, stage: this.stage, best: this.best, isRecord: false, weekBest: improved, challenge: vs };
    this.hud.toast('体力耗尽', '跑不动了…', { size: 40, color: '#ff6b5a', duration: 1.9 });
    this.audio.fail();
    vibrate(true);
  }

  // 把这一局的成绩记到本周最佳里，并上报给微信好友榜；返回这一局有没有刷新本周最佳
  submitWeek(finished) {
    // 这一局的录像到此为止
    const record = this.rec.end(finished, this.raceTime, this.player.s);
    // 调试用的自动驾驶成绩不上榜
    if (this.autopilot) return false;
    return submitRace(finished, this.raceTime, this.player.s, record).improved;
  }

  buildStandings() {
    const p = this.player;
    const rows = this.rivals.map((r) => {
      const row = { name: r.cfg.name, me: false, color: '#' + r.cfg.color.toString(16).padStart(6, '0'), time: r.finishTime > 0 ? r.finishTime : Infinity, s: r.s };
      if (r.ghost) {
        // 好友的成绩以录像为准：成绩页弹出来时他可能还在路上
        const rec = r.replay.rec;
        row.time = rec.finished ? rec.endT : Infinity;
        row.s = rec.endS;
        row.out = !rec.finished;
      }
      return row;
    });
    rows.push({ name: '你', me: true, color: '#e8521c', time: this.result.finished ? this.raceTime : Infinity, s: this.result.finished ? p.s : this.result.distance });
    rows.sort((a, b) => (a.time !== b.time ? a.time - b.time : b.s - a.s));
    rows.forEach((row) => {
      if (row.time < Infinity) row.text = formatTime(row.time);
      else if (row.me || row.out) row.text = `未完赛 · ${Math.floor(row.s)} m`;
      else row.text = `还在路上 · ${Math.floor(Math.min(RACE_LENGTH, row.s))} m`;
    });
    return rows;
  }

  // ---------------- 输入 ----------------

  onSwipe(dir) {
    this.audio.unlock();
    if (this.state !== 'running' || this.paused || this.autopilot) return;
    this.act(dir);
  }

  // 手指横向拖动但还没到变道的程度：跑者先跟着往那边靠
  onDrag(k) {
    this.player.follow = this.state === 'running' && !this.paused && !this.autopilot ? k : 0;
  }

  // 跑者此刻该去的横向位置：所在跑线 + 跟手偏移（不会被拖出山径）
  laneTarget() {
    const p = this.player;
    const edge = LANE_W + 0.3;
    return clamp(p.lane * LANE_W + p.follow * PLAYER.laneFollow * LANE_W, -edge, edge);
  }

  // 起步快、收尾稳地靠向目标位置
  moveLane(p, target, dt) {
    const d = target - p.laneX;
    const v = clamp(Math.abs(d) * PLAYER.laneSnap, PLAYER.laneMinSpeed, PLAYER.laneSpeed);
    p.laneX += clamp(d, -v * dt, v * dt);
  }

  act(dir) {
    const co = this.coach && this.coach.phase !== 'go' ? this.coach : null;
    // 教操作的时候只认这一步要做的动作，划错了先不理
    if (co && co.dirs.indexOf(dir) < 0) {
      this.hud.nudgeCoach();
      return;
    }
    this.doAct(dir);
    if (co) this.coachPassed();
  }

  doAct(dir) {
    const p = this.player;
    if (dir === 'left' || dir === 'right') {
      const next = clamp(p.lane + (dir === 'left' ? -1 : 1), -1, 1);
      if (next !== p.lane) {
        p.lane = next;
        this.rec.lane(next, p.s);
        this.audio.lane();
      }
    } else if (dir === 'up') {
      if (p.jumpT < 0) {
        p.jumpT = 0;
        p.jumpAt = p.s;
        p.fastFall = false;
        p.slideT = 0;
        p.queuedSlide = false;
        this.rec.event('j', p.s);
        this.audio.jump();
      }
    } else if (dir === 'down') {
      if (p.jumpT >= 0) {
        // 空中下滑：快速落地并接滑铲
        p.fastFall = true;
        p.queuedSlide = true;
        this.rec.event('f', p.s);
      } else {
        p.slideT = p.slideDur = PLAYER.slideDuration;
        p.slideAt = p.s;
        this.rec.event('s', p.s);
        this.audio.slide();
      }
    }
  }

  onTap(x, y) {
    this.audio.unlock();
    const id = this.hud.hitTest(x, y);
    if (id) this.press(id);
  }

  onKey(name) {
    this.audio.unlock();
    if (name === 'gel') this.press('gel');
    else if (name === 'pause') {
      if (this.state === 'running' || this.state === 'countdown') this.togglePause();
    } else if (name === 'confirm') {
      if (this.hud.screenMode === 'board' || this.hud.screenMode === 'help') this.press('back');
      else if (this.hud.screenMode === 'challenge') this.press('accept');
      else if (this.state === 'title') this.press(this.assets === 'error' ? 'retry' : 'start');
      else if (this.paused) this.press('resume');
      else if (this.hud.screenMode === 'result') this.press('restart');
    }
  }

  press(id) {
    switch (id) {
      case 'start':
      case 'restart':
        // 人物还没加载完不能开始
        if (this.assets === 'ready') this.tryStart();
        break;
      case 'retry':
        if (this.assets === 'error') this.loadRunners();
        break;
      case 'accept':
        // 挑战卡片上的"接受挑战"：和平时开一局一样要消耗体力值
        if (this.incoming && this.assets === 'ready') {
          this.wantChallenge = true;
          this.tryStart();
        }
        break;
      case 'decline':
        // 以后再说：挑战先留着，首页上有个小入口可以再点开
        this.wantChallenge = false;
        this.setDeclined(true);
        if (this.state === 'title') this.hud.showTitle(this.best, this.assets);
        break;
      case 'challenge':
        if (this.incoming && this.state === 'title') this.hud.showChallenge(this.incoming);
        break;
      case 'home':
        // 回首页就结束和这位好友的较量
        this.challenge = null;
        this.resetRace();
        this.toTitle();
        break;
      case 'resume':
        if (this.paused) this.togglePause();
        break;
      case 'pause':
        this.togglePause();
        break;
      case 'sound':
        this.soundOn = !this.soundOn;
        this.hud.soundOn = this.soundOn;
        this.audio.setEnabled(this.soundOn);
        saveData('sound', this.soundOn ? 1 : 0);
        this.hud._topAcc = 1;
        break;
      case 'gel':
        this.useGel();
        break;
      case 'board':
        // 首页的"本周好友榜"
        if (this.state === 'title') this.hud.showLeaderboard();
        break;
      case 'help':
        // 首页的"玩法说明"
        if (this.state === 'title') this.hud.showHelp();
        break;
      case 'back':
        if (this.state === 'title') this.hud.showTitle(this.best, this.assets);
        break;
      case 'share':
        // 成绩页上转发的是刚跑完的这一局，其他地方转发本周最佳的那一局
        inviteFriends(this.hud.screenMode === 'result');
        break;
      case 'auth':
        // 之前拒绝过"使用你的微信朋友信息"：去设置页打开，回来后重画榜单
        openFriendSetting((ok) => {
          if (!ok) friendSettingFailed();
          this.refreshScreen();
        });
        break;
      case 'authRetry':
        // 授权没成功、但不是用户拒绝的（设置页里没有这个开关）：重画榜单，榜单会重新请求一次授权
        this.refreshScreen();
        break;
    }
  }

  useGel() {
    const p = this.player;
    if (this.state !== 'running' || this.paused || p.gels <= 0) return;
    p.gels--;
    p.stamina = Math.min(100, p.stamina + PLAYER.gelStamina);
    p.boostT = PLAYER.gelBoostTime;
    this.hud.toast('能量胶！', `体力 +${PLAYER.gelStamina}% · 加速 ${PLAYER.gelBoostTime} 秒`, { color: '#ffc247' });
    this.audio.boost();
    vibrate(false);
  }

  // 水攒满了：进入巅峰状态（加速、无敌、撞碎障碍、不掉体力）
  startPeak() {
    const p = this.player;
    p.hydration = 0;
    p.peakT = PLAYER.peakTime;
    p.peaks++;
    this.hud.toast('巅峰状态！', `无敌冲刺 ${PLAYER.peakTime} 秒 · 障碍一撞就碎`, { size: 38, color: '#7fd8ff', duration: 1.6 });
    this.audio.peak();
    vibrate(true);
  }

  // ---------------- 每帧更新 ----------------

  update(rdt) {
    // 新手引导教操作时，游戏里的时间放慢直到停住（界面上的提示动画仍按真实时间走）
    const dt = rdt * this.coachSpeed(rdt);
    this.time += dt;
    this.frame = (this.frame + 1) | 0;
    const p = this.player;
    const hud = this.hud;

    if (!this.paused) {
      if (this.state === 'countdown') {
        this.countdown -= dt;
        const n = Math.ceil(this.countdown);
        if (n !== this.lastCount && n >= 1 && n <= 3) {
          this.lastCount = n;
          hud.toast(String(n), n === 3 ? '各就各位' : n === 2 ? '预备' : '', { size: 110, duration: 0.95 });
          this.audio.beep(false);
        }
        if (this.countdown <= 0) this.startRace();
      }

      if (this.state === 'running' || this.state === 'finished' || this.state === 'failed') this.worldTime += dt;
      if (this.state === 'running') {
        this.raceTime += dt;
        if (this.autopilot) this.autoDrive();
        this.updatePlayer(dt);
      } else if (this.state === 'finished' || this.state === 'failed') {
        // 冲线后慢慢减速
        p.speed = Math.max(0, p.speed - dt * (this.state === 'finished' ? 12 : 12.5));
        p.s += p.speed * dt;
        p.follow = 0;
        this.moveLane(p, this.laneTarget(), dt);
        this.updateJump(p, dt);
        if (this.endTimer > 0) {
          this.endTimer -= dt;
          if (this.endTimer <= 0) {
            if (this.rivals.length) this.result.standings = this.buildStandings();
            hud.setRaceHudVisible(false);
            hud.showResult(this.result);
          }
        }
      }

      if (this.state !== 'title') this.updateRivals(dt);
      this.animateRunners(dt);
      this.dust.update(dt);
      this.props.windUniform.value = this.time;
    }

    // 世界跟随
    this.terrain.update(p.s, 1);
    this.terrain.feet.set(p.laneX, p.s);
    this.obstacles.update(p.s, this.time);
    this.updateCamera(dt);
    const flow = this.coach ? this.coach.k : 1;
    const rush = this.state === 'running' ? clamp((p.speed - 10) / 10, 0, 1) * 0.75 + (p.peakT > 0 ? 0.3 : p.boostT > 0 ? 0.2 : p.burstT > 0 ? 0.1 : 0) : 0;
    this.speedLines.update(this.paused ? 0 : dt, this.paused ? 0 : rdt, this.camera, p.speed, rush * flow);
    this.focus.set(cx(p.s + 8), py(p.s + 8), -(p.s + 8));
    this.env.update(this.paused ? 0 : dt, p.s, this.focus, this.camera);
    this.terrain.setFogDensity(this.scene.fog.density);
    this.dust.setTint(this.scene.fog.color, this.env.sunColor);

    // HUD
    if (this.state !== 'title') {
      const d = this.hudData();
      hud.updateRace(rdt, d);
    } else {
      hud.updateToastOnly(rdt);
    }
    this.hitFlash = Math.max(0, this.hitFlash - dt * 1.8);
    const low = this.state === 'running' && p.stamina < 30 ? (0.3 + 0.2 * Math.sin(this.time * 6)) * (1 - p.stamina / 30) : 0;
    const racing = this.state === 'running';
    if (this.hitFlash > 0.01 || low > 0.01) hud.setVignette(Math.max(this.hitFlash * 0.75, low), 0.85, 0.06, 0.02);
    else if (racing && this.coach) hud.setVignette(0.55 * (1 - this.coach.k), 0.02, 0.03, 0.04);
    else if (racing && p.peakT > 0) hud.setVignette(0.3 + 0.06 * Math.sin(this.time * 9), 0.25, 0.7, 1.0);
    else if (racing && p.boostT > 0) hud.setVignette(0.22, 1.0, 0.55, 0.1);
    else if (racing && p.burstT > 0) hud.setVignette(0.14, 1.0, 0.7, 0.3);
    else hud.setVignette(0, 0, 0, 0);

    this.audio.setSpeed(this.state === 'title' || this.paused ? 0.1 : clamp(p.speed / 25, 0, 1) * flow);
  }

  hudData() {
    const p = this.player;
    let rank = 1;
    let aheadGap = Infinity;
    let behindGap = Infinity;
    for (const r of this.rivals) {
      const gap = r.s - p.s;
      if (gap > 0) {
        rank++;
        aheadGap = Math.min(aheadGap, gap);
      } else behindGap = Math.min(behindGap, -gap);
    }
    if (this.state === 'finished') rank = this.finalRank;
    let gapText;
    const g = this.ghost;
    if (this.state === 'finished') gapText = '已完赛';
    else if (!this.rivals.length) gapText = this.weekText;
    else if (this.challenge && this.rivals.length === 1) {
      // 只和好友两个人比：直接说领先还是落后
      const d = p.s - g.s;
      if (g.finishTime > 0) gapText = '好友已冲线';
      else if (g.out) gapText = `好友止步 ${this.challenge.d} m`;
      else if (Math.abs(d) < 1) gapText = '和好友并肩';
      else gapText = d > 0 ? `领先好友 ${Math.round(d)}m` : `落后好友 ${Math.round(-d)}m`;
    }
    else if (rank === 1) gapText = behindGap < Infinity ? `领先 ${Math.max(1, Math.round(behindGap))}m` : '领先';
    else gapText = `距前方 ${Math.max(1, Math.round(aheadGap))}m`;
    return {
      time: this.raceTime,
      speed: p.speed,
      stamina: p.stamina,
      rank,
      total: this.rivals.length + 1,
      gapText,
      stage: this.stage,
      combo: p.combo,
      gels: p.gels,
      boost: p.boostT,
      hydration: p.hydration,
      peak: p.peakT,
      shield: p.shield,
      burst: p.burstT,
      distance: Math.max(0, p.s),
      rivals: this.rivals.map((r) => r.s),
      rivalColors: this.rivals.map((r) => r.cfg.color),
    };
  }

  updateJump(o, dt) {
    if (o.jumpT < 0) return false;
    if (o.fastFall) {
      o.y -= 16 * dt;
      if (o.y <= 0) {
        o.y = 0;
        o.jumpT = -1;
        o.fastFall = false;
        return true;
      }
      return false;
    }
    o.jumpT += dt;
    const t = o.jumpT / PLAYER.jumpDuration;
    if (t >= 1) {
      o.y = 0;
      o.jumpT = -1;
      return true;
    }
    o.y = PLAYER.jumpHeight * 4 * t * (1 - t);
    return false;
  }

  updatePlayer(dt) {
    const p = this.player;
    const g = grade(p.s);

    // 速度
    const comboBonus = Math.min(PLAYER.comboSpeedMax, p.combo * PLAYER.comboSpeedStep);
    const staminaK = p.stamina >= 30 ? 1 : 0.78 + 0.22 * (p.stamina / 30);
    // 几种加速不叠乘，取最强的一种
    const peak = p.peakT > 0;
    const boost = peak ? PLAYER.peakBoost : p.boostT > 0 ? PLAYER.gelBoost : p.burstT > 0 ? PLAYER.burstBoost : 1;
    const target = parSpeed(p.s) * (1 + comboBonus) * staminaK * boost;
    if (p.speed < target) p.speed = Math.min(target, p.speed + (peak ? PLAYER.peakAccel : PLAYER.accel) * dt);
    else p.speed = Math.max(target, p.speed - PLAYER.decel * dt);
    p.s += p.speed * dt;
    this.rec.mark(p.s, this.raceTime);
    p.boostT = Math.max(0, p.boostT - dt);
    p.burstT = Math.max(0, p.burstT - dt);
    p.invuln = Math.max(0, p.invuln - dt);
    if (peak) {
      p.peakT -= dt;
      if (Math.random() < dt * 40) this.dust.emit(cx(p.s) + p.laneX, py(p.s) + 0.05, -p.s + 0.4, 1, 0.5, 1.2);
      if (p.peakT <= 0) {
        // 巅峰状态结束：留一小段保护时间，别刚结束就撞上
        p.peakT = 0;
        p.invuln = Math.max(p.invuln, PLAYER.peakGrace);
      }
    } else {
      // 体力：上坡消耗更快
      p.stamina -= PLAYER.staminaDrain * (1 + Math.max(0, g) * 5) * dt;
    }

    // 横移 / 跳 / 滑
    this.moveLane(p, this.laneTarget(), dt);
    const landed = this.updateJump(p, dt);
    if (landed) {
      this.audio.land();
      this.dust.emit(cx(p.s) + p.laneX, py(p.s) + 0.05, -p.s, 7, 0.5, 1.3);
      if (p.queuedSlide) {
        p.queuedSlide = false;
        p.slideT = p.slideDur = PLAYER.slideDuration * 0.8;
        p.slideAt = p.s;
        this.audio.slide();
      }
    }
    if (p.slideT > 0) {
      p.slideT -= dt;
      if (Math.random() < dt * 30) this.dust.emit(cx(p.s) + p.laneX, py(p.s) + 0.05, -p.s + 0.3, 1, 0.5, 0.8);
    }

    // 赛段切换
    const si = stageIndexAt(p.s);
    if (si !== this.stage && p.s < RACE_LENGTH) {
      this.stage = si;
      this.hud.toast(STAGES[si].name, si === STAGES.length - 1 ? '最后一段，全力冲刺！' : `第 ${si + 1} 赛段`, { tag: `0${si + 1} / 0${STAGES.length}`, size: 34, duration: 2.0 });
      this.audio.stage();
    }
    // 快到补给站了
    if (this.aidPtr < AID_STATIONS.length && AID_STATIONS[this.aidPtr] - p.s < p.speed * 2.6) {
      this.aidPtr++;
      this.hud.toast('补给站', '水 · 能量胶 · 登山杖　三选一', { size: 32, color: '#8fd0ff', duration: 1.5 });
    }

    this.checkCollisions();
    this.checkItems();
    this.coachCheck();

    if (p.s >= RACE_LENGTH) {
      this.finishRace();
      return;
    }
    if (p.stamina <= 0) {
      p.stamina = 0;
      this.failRace();
    }
  }

  checkCollisions() {
    const p = this.player;
    const rows = this.course.rows;
    // 落石会前后错开最多 1.1 米，所以要等跑过这一排 2 米才算真的过去了
    while (p.rowPtr < rows.length && rows[p.rowPtr].s < p.s - 2.0) {
      const row = rows[p.rowPtr++];
      if (!row.hit && !row.skipped) this.onRowPassed(row);
    }
    for (let i = p.rowPtr; i < rows.length; i++) {
      const row = rows[i];
      const ds = row.s - p.s;
      if (ds > 2.0) break;
      if (row.hit || row.smashed) continue;
      let hit = 0;
      for (let l = 0; l < 3 && !hit; l++) {
        const cell = row.cells[l];
        if (!cell) continue;
        const dx = Math.abs(p.laneX - (l - 1) * LANE_W);
        if (cell === ROCK) {
          if (Math.abs(ds + row.off[l]) < 0.75 && dx < 0.95) hit = ROCK;
        } else if (cell === LOG) {
          if (Math.abs(ds) < 0.42 && dx < 1.0 && p.y < 0.42) hit = LOG;
        } else if (cell === OVER) {
          // 只有身体真的低下去的那一段才钻得过去（刚开始下滑、已经在起身都不算）
          const low = p.slideT > PLAYER.slideExit && p.slideDur - p.slideT >= PLAYER.slideEnter && p.y < 0.3;
          if (Math.abs(ds) < 0.36 && !low) hit = OVER;
        }
      }
      if (!hit) continue;
      if (p.peakT > 0) {
        this.smashRow(row);
      } else if (p.invuln > 0) {
        // 无敌时间里穿过去的不算撞，也不算闪避
        row.skipped = true;
      } else {
        row.hit = true;
        this.onHit(hit);
      }
    }
  }

  // 巅峰状态下撞上障碍：整排撞碎，照样算一次闪避
  smashRow(row) {
    row.smashed = true;
    this.obstacles.releaseRow(row);
    for (let l = 0; l < 3; l++) {
      if (row.cells[l]) this.dust.emit(cx(row.s) + (l - 1) * LANE_W, py(row.s) + 0.5, -row.s, 9, 0.9, 2.4);
    }
    this.shake = Math.max(this.shake, 0.5);
    this.audio.smash();
    vibrate(false);
    if (!this.hud.toastT || this.hud.toastT < 0.3) this.hud.toast('撞碎！', '', { size: 30, color: '#7fd8ff', duration: 0.6 });
  }

  onRowPassed(row) {
    const p = this.player;
    if (row.coached || row.selfDone) this.learned(row);
    p.combo++;
    p.bestCombo = Math.max(p.bestCombo, p.combo);
    if (p.combo % PLAYER.burstEvery === 0) {
      // 每连续闪避十次，奖励一小段加速
      p.burstT = PLAYER.burstTime;
      this.audio.boost();
      this.hud.toast(p.combo >= 20 ? '行云流水！' : '节奏真稳！', `连续闪避 ×${p.combo} · 加速 ${PLAYER.burstTime} 秒`, { color: '#ffd9bf', duration: 1.2 });
    } else if (p.combo === 5) {
      this.hud.toast('漂亮！', `连续闪避 ×${p.combo}`, { color: '#ffd9bf', duration: 1.1 });
    }
  }

  onHit(kind) {
    const p = this.player;
    if (p.shield > 0) {
      // 登山杖撑住：不掉体力、不减速、连续闪避也不断
      p.shield--;
      p.invuln = 1.0;
      this.shake = Math.max(this.shake, 0.5);
      this.audio.shield();
      vibrate(false);
      this.dust.emit(cx(p.s) + p.laneX, py(p.s) + 0.6, -p.s - 0.5, 8, 0.7, 1.6);
      this.hud.toast('登山杖撑住了！', '抵挡一次碰撞', { color: '#9dff8a', duration: 1.2 });
      return;
    }
    const tip = this.hitTip(kind);
    p.hits++;
    p.combo = 0;
    p.speed *= PLAYER.hitSlow;
    p.stamina -= PLAYER.hitStamina;
    p.invuln = PLAYER.invulnerable;
    p.boostT = 0;
    p.burstT = 0;
    const spilled = p.hydration > 0;
    if (spilled) p.hydration--;
    p.runner.hit();
    this.shake = 1;
    this.hitFlash = 1;
    this.audio.hit();
    vibrate(true);
    this.dust.emit(cx(p.s) + p.laneX, py(p.s) + 0.6, -p.s - 0.5, 14, 0.9, 2);
    const msg = kind === ROCK ? '撞上落石！' : kind === LOG ? '被倒木绊倒！' : '撞到树干！';
    this.hud.toast(msg, `体力 -${PLAYER.hitStamina}%${spilled ? ' · 洒了一瓶水' : ''} · ${tip}`, { color: '#ff6b5a', duration: 1.3 });
  }

  // 被撞时告诉玩家差在哪：划了但时机不对，比只说"上滑跳过去"有用
  hitTip(kind) {
    const p = this.player;
    const ago = (at) => (p.s - at) / Math.max(1, p.speed);
    if (kind === LOG) {
      if (p.slideT > 0) return '倒木钻不过去，要上滑跳过';
      const t = ago(p.jumpAt);
      if (t > PLAYER.jumpDuration + 0.6) return '上滑跳过去';
      return t > PLAYER.jumpDuration * 0.5 ? '跳早了，倒木到跟前再跳' : '跳晚了一点';
    }
    if (kind === OVER) {
      if (p.jumpT >= 0) return '树干跳不过去，要下滑钻过';
      const t = ago(p.slideAt);
      if (t > PLAYER.slideDuration + 0.6) return '下滑从底下钻过';
      return t > PLAYER.slideEnter + 0.05 ? '滑早了，树干到跟前再滑' : '滑晚了一点';
    }
    return '左右滑动变道绕开';
  }

  checkItems() {
    const p = this.player;
    const items = this.course.items;
    while (p.itemPtr < items.length && items[p.itemPtr].s < p.s - 1.2) p.itemPtr++;
    for (let i = p.itemPtr; i < items.length; i++) {
      const it = items[i];
      if (it.s - p.s > 1.2) break;
      if (it.taken) continue;
      // 横向判定比半个跑线间距略小：站在两条线中间也不会同时拿到两样
      if (Math.abs(p.laneX - it.lane * LANE_W) > 0.8) continue;
      const rel = it.y - p.y;
      if (rel < -0.3 || rel > 1.75) continue;
      this.obstacles.takeItem(it);
      // 成组的补给只能拿一样，其余的随之消失
      if (it.group) {
        for (let j = p.itemPtr; j < items.length && items[j].s - it.s < 0.5; j++) {
          if (items[j].group === it.group && !items[j].taken) this.obstacles.takeItem(items[j]);
        }
      }
      this.collect(it.type);
    }
  }

  collect(type) {
    const p = this.player;
    const full = () => {
      p.stamina = Math.min(100, p.stamina + PLAYER.fullStamina);
      return `体力 +${PLAYER.fullStamina}%`;
    };
    if (type === 'gel') {
      this.audio.gel();
      if (p.gels < PLAYER.maxGels) {
        p.gels++;
        this.hud.toast('拿到能量胶', `点击下方按钮使用（${p.gels}/${PLAYER.maxGels}）`, { color: '#ffc247', duration: 1.1 });
      } else {
        // 背包满了就直接吃掉，补一点体力
        this.hud.toast(full(), '能量胶已满，直接补给', { color: '#ffc247', duration: 1.0 });
      }
    } else if (type === 'water') {
      this.audio.water();
      p.stamina = Math.min(100, p.stamina + PLAYER.waterStamina);
      p.hydration++;
      if (p.hydration >= PLAYER.hydrationMax) this.startPeak();
      else {
        const left = PLAYER.hydrationMax - p.hydration;
        this.hud.toast(`补水 ${p.hydration}/${PLAYER.hydrationMax}`, p.peakT > 0 ? '为下一次巅峰状态攒着' : `再喝 ${left} 瓶进入巅峰状态`, { color: '#7fd8ff', duration: 1.1 });
      }
    } else if (type === 'pole') {
      this.audio.pole();
      if (p.shield < 1) {
        p.shield = 1;
        this.hud.toast('拿到登山杖', '可以抵挡一次碰撞', { color: '#9dff8a', duration: 1.2 });
      } else {
        this.hud.toast(full(), '已经有登山杖了，直接补给', { color: '#9dff8a', duration: 1.0 });
      }
    }
  }

  // ---------------- 新手引导 ----------------
  // 以前是提前一两秒弹一句"上滑 / 下滑"，玩家看到就做，等跑到障碍跟前早就落地、起身了。
  // 现在不提前说：跑到正好该做动作的位置时把时间放慢到停住，提示这一下该怎么划，划对了再继续。
  // 这样第一次一定做得成，也让玩家记住"离这么近才做"。三种操作各教会一次就不再教。

  lessonsDone() {
    const l = this.lessons;
    return !!(l.lane && l.jump && l.slide);
  }

  // 这一帧游戏时间该走多快（1 = 正常，0 = 停住）
  coachSpeed(rdt) {
    const co = this.coach;
    if (!co) return 1;
    if (this.state !== 'running') {
      this.coach = null;
      this.hud.hideCoach();
      return 1;
    }
    if (this.paused) return co.k;
    if (co.phase === 'slow') {
      // 按离停住的位置还有多远来减速：越近越慢，到了就停
      const x = (co.row.s - this.player.s - co.freezeAt) / co.ramp;
      if (x <= 0) {
        co.phase = 'hold';
        co.k = 0;
      } else co.k = 0.05 + 0.95 * Math.min(1, x);
    } else if (co.phase === 'go') {
      // 做对了：时间重新快起来
      co.k = Math.min(1, co.k + rdt / COACH.resume);
      if (co.k >= 1) {
        this.coach = null;
        return 1;
      }
    }
    return co.k;
  }

  // 每帧看一眼前面那一排：需要的操作还没教过，而且跑到了该做动作的位置，就开始教
  coachCheck() {
    if (this.autopilot || options.tutorial === 0 || this.lessonsDone()) return;
    if (this.coach && this.coach.phase !== 'go') return;
    const p = this.player;
    const row = this.course.rows[p.rowPtr];
    // 巅峰状态下障碍一撞就碎，不用教
    if (!row || row.hit || row.smashed || p.peakT > 0) return;
    const ds = row.s - p.s;
    const plan = planRow(row, p.lane);
    const lesson = plan.lane !== p.lane ? 'lane' : plan.action === 'jump' ? 'jump' : plan.action === 'slide' ? 'slide' : '';
    if (!lesson || this.lessons[lesson] || (row.coached && row.coached.indexOf(lesson) >= 0)) return;
    const freezeAt = p.speed * COACH.lead[lesson];
    const ramp = p.speed * COACH.ramp;
    if (ds > freezeAt + ramp || ds < freezeAt * 0.5) return;

    // 玩家已经自己做了、而且做得来得及：不打断，过去了也算学会
    if (lesson === 'jump' && p.jumpT >= 0) {
      if (this.jumpClears(ds)) row.selfDone = lesson;
      // 跳早了会在倒木前落地：等落地之后再教（还来得及的话）
      return;
    }
    if (lesson === 'slide' && ((p.jumpT >= 0 && p.queuedSlide) || p.slideT - PLAYER.slideExit > (ds + 0.4) / p.speed)) {
      row.selfDone = lesson;
      return;
    }

    let dirs = [plan.action === 'jump' ? 'up' : 'down'];
    if (lesson === 'lane') dirs = this.laneDirs(row);
    row.coached = (row.coached || []).concat(lesson);
    this.coach = { row, lesson, dirs, freezeAt, ramp, phase: 'slow', k: this.coach ? this.coach.k : 1 };
    this.hud.showCoach(dirs, ...COACH.text[lesson]);
  }

  // 现在起跳的话，跑到倒木那一下身体是不是够高（和 checkCollisions 的判定一致）
  jumpClears(ds) {
    const p = this.player;
    if (p.fastFall) return false;
    const a = (p.jumpT + (ds - 0.42) / p.speed) / PLAYER.jumpDuration;
    const b = (p.jumpT + (ds + 0.42) / p.speed) / PLAYER.jumpDuration;
    return a >= 0.09 && b <= 0.91;
  }

  // 往哪边变道能躲开这一排的落石（两边都行就两边都认；要连跨两条线时先认第一步）
  laneDirs(row) {
    const p = this.player;
    const dirs = [];
    if (p.lane > -1 && row.cells[p.lane] !== ROCK) dirs.push('left');
    if (p.lane < 1 && row.cells[p.lane + 2] !== ROCK) dirs.push('right');
    if (!dirs.length) dirs.push(planRow(row, p.lane).lane < p.lane ? 'left' : 'right');
    return dirs;
  }

  // 划对了：变道还没躲开（要连跨两条线）就接着停在这里教下一步，否则时间恢复
  coachPassed() {
    const co = this.coach;
    const p = this.player;
    if (co.lesson === 'lane' && planRow(co.row, p.lane).lane !== p.lane) {
      co.dirs = this.laneDirs(co.row);
      this.hud.showCoach(co.dirs, ...COACH.text.lane);
      return;
    }
    co.phase = 'go';
    this.hud.hideCoach();
  }

  // 教过的那一排顺利过去了：这一项算学会，夸一句、记住距离感
  learned(row) {
    const list = (row.coached || []).concat(row.selfDone ? [row.selfDone] : []);
    let fresh = '';
    for (const l of list) {
      if (this.lessons[l]) continue;
      this.lessons[l] = true;
      fresh = l;
    }
    if (!fresh) return;
    saveData('lessons', this.lessons);
    if (row.coached) this.hud.toast('漂亮！', this.lessonsDone() ? '三种操作都会了，接下来靠你自己' : COACH.praise[fresh], { color: '#9dff8a', duration: 1.4 });
  }

  // 调试用自动驾驶：和对手共用同一套避障决策
  autoDrive() {
    const p = this.player;
    const row = this.course.rows[p.rowPtr];
    // 体力吃紧，或者手里攒了两袋以上，就吃一袋（已经在加速时不浪费）
    if (p.gels > 0 && p.boostT <= 0 && p.peakT <= 0 && (p.stamina < 55 || p.gels >= 2)) this.useGel();
    const ds = row ? row.s - p.s : Infinity;
    if (ds > p.speed * 0.95) {
      // 顺路去捡补给（只捡下一排障碍之前、来得及拿的）
      const items = this.course.items;
      for (let i = p.itemPtr; i < items.length; i++) {
        const it = items[i];
        if (it.s - p.s > p.speed * 1.2 || (row && it.s > row.s - 4)) break;
        if (it.taken || it.s < p.s + 0.5) continue;
        if (it.lane !== p.lane) this.act(it.lane < p.lane ? 'left' : 'right');
        break;
      }
      return;
    }
    const plan = planRow(row, p.lane);
    if (plan.lane !== p.lane) this.act(plan.lane < p.lane ? 'left' : 'right');
    else if (ds < -0.5) return;
    else if (plan.action === 'jump' && ds < p.speed * PLAYER.jumpDuration * 0.5 + 0.2 && p.jumpT < 0) this.act('up');
    else if (plan.action === 'slide' && ds < p.speed * 0.3 + 0.4 && p.slideT <= 0) this.act('down');
  }

  updateRivals(dt) {
    const p = this.player;
    const rows = this.course.rows;
    const racing = this.state !== 'countdown';
    this.rivals.forEach((r, i) => {
      if (!racing) return;
      if (r.ghost) {
        this.updateGhost(r, dt);
        return;
      }
      if (r.finishTime > 0) {
        r.speed = Math.max(0, r.speed - 7 * dt);
      } else {
        const prog = clamp(r.s / RACE_LENGTH, 0, 1) * (r.cfg.curve.length - 1);
        const ci = Math.min(r.cfg.curve.length - 2, Math.floor(prog));
        const k = lerp(r.cfg.curve[ci], r.cfg.curve[ci + 1], prog - ci);
        const target = parSpeed(r.s) * k * (1 + 0.012 * Math.sin(this.time * 0.37 + i * 2.1));
        r.speed = r.speed < target ? Math.min(target, r.speed + 8 * dt) : Math.max(target, r.speed - 7 * dt);
      }
      r.s += r.speed * dt;
      if (!r.finishTime && r.s >= RACE_LENGTH) r.finishTime = this.worldTime;

      // 避障
      // 落石会前后错开，跑过 2 米才算过了这一排（和玩家的判定一致）
      while (r.rowPtr < rows.length && rows[r.rowPtr].s < r.s - 2.0) r.rowPtr++;
      const row = rows[r.rowPtr];
      let wantLane = r.cfg.lane;
      const ds = row ? row.s - r.s : Infinity;
      if (row && ds < r.speed * 1.0) {
        // 身边有别的跑者时，尽量不往他那条线上挤
        let avoid = Math.abs(p.s - r.s) < 3.5 ? p.lane : null;
        for (const o of this.rivals) if (o !== r && Math.abs(o.s - r.s) < 2.5) avoid = o.lane;
        if (avoid === r.lane) avoid = null;
        const plan = planRow(row, r.lane, avoid);
        wantLane = plan.lane;
        if (plan.lane === r.lane && ds > -0.5) {
          if (plan.action === 'jump' && r.jumpT < 0 && ds < r.speed * PLAYER.jumpDuration * 0.5 + 0.2) r.jumpT = 0;
          if (plan.action === 'slide' && r.slideT <= 0 && ds < r.speed * 0.3 + 0.4) r.slideT = PLAYER.slideDuration;
        }
      } else {
        // 空旷路段：玩家从身后贴上来就让出跑线
        const gap = r.s - p.s;
        if (gap > -1.5 && gap < 6 && p.lane === wantLane) wantLane = wantLane === 0 ? (i % 2 ? 1 : -1) : 0;
        // 避免和别的对手叠在一起
        for (const o of this.rivals) {
          if (o !== r && Math.abs(o.s - r.s) < 2.2 && o.lane === wantLane && o.s > r.s) wantLane = r.lane !== o.lane ? r.lane : wantLane;
        }
      }
      r.lane = wantLane;
      r.laneX += clamp(r.lane * LANE_W - r.laneX, -9 * dt, 9 * dt);
      this.updateJump(r, dt);
      if (r.slideT > 0) r.slideT -= dt;
    });
  }

  // 好友：位置按录像里"什么时候跑到哪"来，动作在录像里记下的位置原样做一遍
  updateGhost(r, dt) {
    const p = this.player;
    const rep = r.replay;
    const rec = rep.rec;
    const t = this.worldTime;
    if (t < rec.pt[rec.pt.length - 1]) {
      const s = rep.at(t);
      if (dt > 0) r.speed += ((s - r.s) / dt - r.speed) * Math.min(1, dt * 12);
      r.s = s;
    } else {
      // 录像放完了：完赛的冲线后慢慢停下，没完赛的在止步的地方停下
      if (rec.finished) {
        if (!r.finishTime) r.finishTime = rec.endT;
      } else r.out = true;
      r.speed = Math.max(0, r.speed - (rec.finished ? 7 : 12.5) * dt);
      r.s += r.speed * dt;
    }
    for (let e = rep.next(r.s); e; e = rep.next(r.s)) {
      const lane = laneOf(e.code);
      if (lane !== null) r.lane = lane;
      else if (e.code === 'j') {
        if (r.jumpT < 0) {
          r.jumpT = 0;
          r.fastFall = false;
          r.slideT = 0;
          r.queuedSlide = false;
        }
      } else if (e.code === 'f') {
        if (r.jumpT >= 0) {
          r.fastFall = true;
          r.queuedSlide = true;
        }
      } else if (e.code === 's') r.slideT = PLAYER.slideDuration;
    }
    // 和玩家挤在同一条线上、前后又挨得很近：往旁边让开一点，两个人并排跑
    const crowded = Math.abs(r.s - p.s) < 2.6 && Math.abs(r.lane * LANE_W - p.laneX) < 1.0;
    const side = crowded ? (r.lane > 0 ? -CHALLENGE.side : CHALLENGE.side) : 0;
    r.side += clamp(side - r.side, -2.5 * dt, 2.5 * dt);
    this.moveLane(r, r.lane * LANE_W, dt);
    if (this.updateJump(r, dt) && r.queuedSlide) {
      r.queuedSlide = false;
      r.slideT = PLAYER.slideDuration * 0.8;
    }
    if (r.slideT > 0) r.slideT -= dt;
  }

  place(runner, s, laneX, y, tilt) {
    runner.root.position.set(cx(s) + laneX, py(s) + y, -s);
    runner.root.rotation.y = heading(s);
    runner.root.rotation.x = Math.atan(grade(s)) * tilt;
  }

  animateRunners(dt) {
    if (this.assets !== 'ready') return;
    const p = this.player;
    const lean = clamp((this.laneTarget() - p.laneX) * 0.35, -0.35, 0.35);
    // 首页站着，倒计时摆出起跑姿势；冲线后庆祝；体力耗尽先减速、再倒下
    let mode = 'run';
    if (this.state === 'title') mode = 'stand';
    else if (this.state === 'countdown') mode = 'ready';
    else if (this.state === 'finished') mode = 'cheer';
    else if (this.state === 'failed') mode = p.speed < 2.6 ? 'collapse' : 'run';
    const sliding = p.slideT > 0 && p.jumpT < 0;
    p.runner.animate(dt, { mode, speed: p.speed, airborne: p.jumpT >= 0, sliding, slideLeft: p.slideT, lean });
    this.place(p.runner, p.s, p.laneX, p.y, sliding ? 0.9 : 0.5);
    // 撞击后的无敌时间里闪烁
    p.runner.root.visible = p.invuln <= 0 || Math.floor(this.time * 14) % 2 === 0;
    const glowing = this.state === 'running' && p.peakT > 0;
    this.aura.visible = glowing;
    if (glowing) {
      // 快结束时闪几下提醒
      const k = p.peakT < 1 ? 0.25 + 0.3 * Math.abs(Math.sin(this.time * 14)) : 0.5 + 0.08 * Math.sin(this.time * 9);
      this.aura.material.opacity = k;
      this.aura.position.set(cx(p.s) + p.laneX, py(p.s) + p.y + (sliding ? 0.5 : 1.0), -p.s + 0.25);
    }
    if (p.runner.footDown && this.state === 'running') {
      this.stepAlt = !this.stepAlt;
      this.audio.step(this.stepAlt);
      this.dust.emit(cx(p.s) + p.laneX, py(p.s) + 0.03, -p.s + 0.2, 2, 0.25, 0.7);
    }
    for (const r of this.rivals) {
      const gap = r.s - p.s;
      // 离得很远的对手不必画，也不必算动画
      const visible = gap < 260 && gap > -30;
      r.runner.root.visible = visible;
      if (!visible) continue;
      // 远处的对手隔一帧才更新一次动画
      r.animDt = (r.animDt || 0) + dt;
      if (Math.abs(gap) > 32 && (this.frame & 1) === 0) continue;
      const adt = r.animDt;
      r.animDt = 0;
      const rl = clamp((r.lane * LANE_W - r.laneX) * 0.35, -0.3, 0.3);
      const rmode = this.state === 'title' ? 'stand' : this.state === 'countdown' ? 'ready' : r.finishTime > 0 ? 'cheer' : r.out && r.speed < 2.6 ? 'collapse' : 'run';
      const rsliding = r.slideT > 0 && r.jumpT < 0;
      r.runner.animate(adt, { mode: rmode, speed: r.speed, airborne: r.jumpT >= 0, sliding: rsliding, slideLeft: r.slideT, lean: rl });
      this.place(r.runner, r.s, r.laneX + (r.side || 0), r.y, rsliding ? 0.9 : 0.5);
      // 阴影贴图只覆盖玩家周围二十来米，更远的对手不用投影
      r.runner.setShadow(gap < 24 && gap > -12);
      if (r.runner.footDown && Math.abs(gap) < 25) this.dust.emit(cx(r.s) + r.laneX, py(r.s) + 0.03, -r.s + 0.2, 1, 0.25, 0.6);
    }
  }

  updateCamera(dt) {
    const p = this.player;
    const cam = this.camera;
    let back = CAM_BACK;
    let up = CAM_UP;
    let lookAhead = 15;
    let side = 0;
    if (this.state === 'title') {
      // 首页：镜头在起跑线后方缓慢摇移
      const t = this.time * 0.22;
      back = 7.2 + Math.sin(t) * 0.6;
      up = 2.5 + Math.sin(t * 0.7) * 0.25;
      side = Math.sin(t * 0.9) * 1.6;
      lookAhead = 14;
    }
    if (this.state === 'failed') {
      // 力竭倒地时镜头拉远一点，别让倒下的人被底部按钮挡住
      back += 1.6;
      up += 0.6;
    }
    // 短屏的按钮占画面比例更高，稍微后移，给脚步和落点留出空间。
    back += 0.72 * clamp((cam.aspect - 0.46) / 0.1, 0, 1);
    const sc = p.s - back;
    const sl = p.s + lookAhead;
    const ty = py(sc) + up + p.y * 0.22 - (p.slideT > 0 ? 0.25 : 0);
    const ly = py(sl) + 1.7;
    // 横向：山径的弯直接跟（跑得快时如果也做平滑，过弯会被甩出去一两米），只平滑变道带来的偏移
    const ox = p.laneX * 0.6 + side;
    const lox = p.laneX * 0.3;
    if (this.snapCamera) {
      this.camOff.set(ox, 0, lox);
      this.camPos.y = ty;
      this.camLook.y = ly;
      this.snapCamera = false;
    } else {
      const k = 1 - Math.exp(-dt * 9);
      this.camOff.x += (ox - this.camOff.x) * k;
      this.camOff.z += (lox - this.camOff.z) * k;
      this.camPos.y += (ty - this.camPos.y) * k;
      this.camLook.y += (ly - this.camLook.y) * k;
    }
    this.camPos.x = cx(sc) + this.camOff.x;
    this.camPos.z = -sc;
    this.camLook.x = cx(sl) + this.camOff.z;
    this.camLook.z = -sl;
    cam.position.copy(this.camPos);
    if (this.shake > 0) {
      this.shake = Math.max(0, this.shake - dt * 2.6);
      const a = this.shake * this.shake * 0.28;
      cam.position.x += Math.sin(this.time * 71) * a;
      cam.position.y += Math.cos(this.time * 83) * a;
    }
    cam.lookAt(this.camLook);
    // 加速时略微拉大视角，增强速度感
    const speedK = clamp((p.speed - 15) / 11, 0, 1);
    const fov = this.baseFov + speedK * 6 + (p.peakT > 0 ? 8 : p.boostT > 0 ? 5 : p.burstT > 0 ? 3 : 0);
    if (Math.abs(fov - cam.fov) > 0.02) {
      cam.fov += (fov - cam.fov) * Math.min(1, dt * 4);
      cam.updateProjectionMatrix();
    }
  }

  render() {
    const r = this.renderer;
    r.autoClear = true;
    r.setRenderTarget(this.world.target);
    r.render(this.scene, this.camera);
    r.setRenderTarget(null);
    r.render(this.hud.scene, this.hud.camera);
  }
}
