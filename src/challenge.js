// 好友挑战：把一局比赛录下来，随转发卡片带给好友；好友那边用同一条赛道，把这一局还原成赛道上的另一名跑者。
//
// 录下来的东西：
//   - 赛道的随机种子（障碍和补给的位置由它决定）、开头是不是教学关
//   - 每跑过 STEP 米时的用时（跑者什么时候跑到哪）
//   - 每一次变道、跳跃、滑铲发生在赛道的哪个位置（跑者当时是怎么过障碍的）
//   - 最终成绩：完赛用时，或者没完赛时跑到了多少米
// 整局压成一小段只含数字、小写字母和点的字符串，放进转发卡片的启动参数里，不经过任何服务器。
import { RACE_LENGTH, PLAYER } from './config.js';

const VERSION = 1; // 录像格式或赛道生成规则变了就加一，旧卡片会被判为失效
const STEP = 40; // 每隔多少米记一次用时
const T_UNIT = 0.02; // 用时的精度（秒）
const S_UNIT = 0.5; // 动作位置的精度（米）
const MAX_EVENTS = 400; // 动作最多记这么多个：整段字符串不超过 950 个字符，免得转发卡片的启动参数太长

const START_ACC = PLAYER.accel; // 起跑时的加速度
const MAX2 = 36 * 36 - 1; // 两位 36 进制能表示的最大数

// 动作代码：a / b / c = 换到左 / 中 / 右跑线；j = 起跳；s = 滑铲；f = 空中下滑（快速落地接滑铲）；n = 占位（只用来把位置往前推）
const LANE_CODES = 'abc';
const CODES = 'abcjsfn';
// 一个动作占两位：(离上一个动作多远) * 7 + 动作代码的序号
const MAX_GAP = Math.floor(MAX2 / CODES.length);

const enc2 = (n) => {
  const v = Math.max(0, Math.min(MAX2, Math.round(n)));
  return (v < 36 ? '0' : '') + v.toString(36);
};
const dec2 = (str, i) => parseInt(str.substr(i, 2), 36);

// 比赛过程中的记录器
export class Recorder {
  constructor() {
    this.start(0, false);
  }

  start(seed, tutorial) {
    this.seed = seed;
    this.tutorial = !!tutorial;
    this.cps = []; // cps[i] = 跑到 (i + 1) * STEP 米时的用时（秒）
    this.events = []; // { s, code }
    this.on = true;
  }

  // 每帧调用：s 当前跑到多少米，t 已用时间
  mark(s, t) {
    if (!this.on) return;
    const last = Math.floor(RACE_LENGTH / STEP);
    while (this.cps.length < last && s >= (this.cps.length + 1) * STEP) this.cps.push(t);
  }

  lane(lane, s) {
    this.event(LANE_CODES[lane + 1], s);
  }

  event(code, s) {
    if (!this.on || this.events.length >= MAX_EVENTS) return;
    this.events.push({ s: Math.max(0, s), code });
  }

  // 比赛结束：返回可以放进转发卡片的字符串
  end(finished, time, distance) {
    this.on = false;
    return encode({
      seed: this.seed,
      tutorial: this.tutorial,
      finished,
      t: Math.round(time * 1000),
      d: Math.floor(Math.min(RACE_LENGTH, Math.max(0, distance))),
      cps: this.cps,
      events: this.events,
    });
  }
}

export function encode(rec) {
  let cps = '';
  let prev = 0;
  for (const t of rec.cps) {
    // 按累计值取整再求差，误差不会一路累积
    const dv = Math.max(1, Math.min(MAX2, Math.round(t / T_UNIT) - prev));
    cps += enc2(dv);
    prev += dv;
  }
  let ev = '';
  let at = 0;
  for (const e of rec.events) {
    let cur = Math.round(e.s / S_UNIT);
    // 两个动作隔得太远，一个两位数装不下：中间垫上占位
    while (cur - at > MAX_GAP) {
      ev += enc2(MAX_GAP * CODES.length + CODES.indexOf('n'));
      at += MAX_GAP;
    }
    cur = Math.max(cur, at);
    ev += enc2((cur - at) * CODES.length + CODES.indexOf(e.code));
    at = cur;
  }
  const flags = (rec.tutorial ? 1 : 0) + (rec.finished ? 2 : 0);
  return [VERSION, rec.seed.toString(36), flags, rec.t.toString(36), rec.d.toString(36), cps, ev].join('.');
}

// 解析转发卡片带来的字符串。返回 { ok: true, rec } 或 { ok: false, reason: 'version' | 'bad' }
export function decode(str) {
  const bad = { ok: false, reason: 'bad' };
  if (typeof str !== 'string' || !/^[0-9a-z.]+$/.test(str) || str.length > 4000) return bad;
  const part = str.split('.');
  if (part.length !== 7) return bad;
  if (parseInt(part[0], 10) !== VERSION) return { ok: false, reason: 'version' };
  const seed = parseInt(part[1], 36);
  const flags = parseInt(part[2], 10);
  const t = parseInt(part[3], 36);
  const d = parseInt(part[4], 36);
  const cpsStr = part[5];
  const evStr = part[6];
  if (!(seed > 0) || !(flags >= 0 && flags <= 3) || !(t > 0) || !(d >= 0 && d <= RACE_LENGTH)) return bad;
  if (cpsStr.length % 2 || evStr.length % 2 || cpsStr.length / 2 > RACE_LENGTH / STEP) return bad;
  const finished = (flags & 2) !== 0;

  // 时间线上的点：(米, 秒)，从 (0, 0) 开始，时间严格递增
  const ps = [0];
  const pt = [0];
  let acc = 0;
  for (let i = 0; i < cpsStr.length; i += 2) {
    const dv = dec2(cpsStr, i);
    if (!(dv >= 1)) return bad;
    acc += dv;
    ps.push(ps.length * STEP);
    pt.push(acc * T_UNIT);
  }
  const endT = t / 1000;
  const endS = finished ? RACE_LENGTH : d;
  const lastS = ps[ps.length - 1];
  const lastT = pt[pt.length - 1];
  if (finished) {
    // 完赛的录像一定记到了终点；终点那一点的时间以成绩为准
    if (lastS !== RACE_LENGTH || Math.abs(lastT - endT) > 1) return bad;
    pt[pt.length - 1] = Math.max(endT, pt[pt.length - 2] + T_UNIT);
  } else {
    // 用时是按 T_UNIT 取整的，最后一个点可能比成绩"晚"一点点
    if (endS < lastS || endS - lastS > STEP + 1 || endT < lastT - 0.05) return bad;
    if (endS > lastS && endT > lastT + T_UNIT) {
      ps.push(endS);
      pt.push(endT);
    }
  }

  const events = [];
  let at = 0;
  for (let i = 0; i < evStr.length; i += 2) {
    const v = dec2(evStr, i);
    if (!(v >= 0)) return bad;
    const code = CODES[v % CODES.length];
    at += Math.floor(v / CODES.length);
    if (code === 'n') continue;
    events.push({ s: at * S_UNIT, code });
  }
  return { ok: true, rec: { seed, tutorial: (flags & 1) !== 0, finished, t, d, endT, endS, ps, pt, events } };
}

// 回放：按时间问"这名跑者现在在哪"
export class Replay {
  constructor(rec) {
    this.rec = rec;
    this.reset();
  }

  reset() {
    this.i = 1; // 当前所在的那一段的终点
    this.e = 0; // 下一个还没做的动作
    // 起跑的那一段不是匀速的：按"从静止以 START_ACC 加速到 v0、再匀速"来还原，免得一发令就窜出去。
    // v0 由"T1 秒跑完第一段"反推；反推不出来（数据不合常理）就按匀速处理
    const { ps, pt } = this.rec;
    this.v0 = 0;
    if (ps.length > 1) {
      const k = pt[1] * pt[1] - (2 * ps[1]) / START_ACC;
      if (k > 0) this.v0 = START_ACC * (pt[1] - Math.sqrt(k));
    }
  }

  // t 秒时跑到了多少米（t 只会往前走）。超过录像的终点后返回终点位置
  at(t) {
    const { ps, pt } = this.rec;
    const n = ps.length;
    while (this.i < n - 1 && pt[this.i] <= t) this.i++;
    const i = Math.min(this.i, n - 1);
    if (n < 2 || t >= pt[n - 1]) return ps[n - 1];
    if (i === 1 && this.v0 > 0) {
      const ta = this.v0 / START_ACC;
      return t < ta ? 0.5 * START_ACC * t * t : this.v0 * (t - ta * 0.5);
    }
    const k = (t - pt[i - 1]) / (pt[i] - pt[i - 1]);
    return ps[i - 1] + (ps[i] - ps[i - 1]) * Math.max(0, Math.min(1, k));
  }

  // 取出跑到 s 米之前该做的下一个动作；没有就返回 null
  next(s) {
    const ev = this.rec.events;
    if (this.e < ev.length && ev[this.e].s <= s) return ev[this.e++];
    return null;
  }
}

// 动作代码对应的跑线：不是变道动作时返回 null
export function laneOf(code) {
  const i = LANE_CODES.indexOf(code);
  return i < 0 ? null : i - 1;
}
