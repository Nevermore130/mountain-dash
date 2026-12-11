// 和微信好友比成绩：本周最佳的记录与上报、好友榜的显示请求、邀请转发
// 排名规则：完赛的排在没完赛的前面；都完赛比用时；都没完赛比跑了多远。每周一 0 点（北京时间）清零重来
import { ENERGY, RACE_LENGTH } from './config.js';
import { loadData, saveData, postOpenData, requestFriendAuth, shareAppMessage, onAppHide, onAppShow } from './platform.js';
import { formatTime } from './format.js';

// 第几周：以北京时间周一 0 点为界，这样所有好友看到的是同一周（1970-01-01 是周四，加 3 天对齐到周一）
export function weekId(now = Date.now()) {
  return Math.floor((now / 86400000 + 8 / 24 + 3) / 7);
}

// a 是否比 b 好（开放数据域里有一份同样的规则）
export function better(a, b) {
  if (!b) return true;
  if (a.t > 0 && b.t > 0) return a.t < b.t;
  if (a.t > 0) return true;
  if (b.t > 0) return false;
  return a.d > b.d;
}

// 本机记录的本周最佳 { wk, t: 完赛用时毫秒（0 = 还没完赛过）, d: 最远跑到多少米 }
export function weekBest() {
  const wk = weekId();
  const r = loadData('week', null);
  if (r && r.wk === wk) return { wk, t: r.t > 0 ? r.t : 0, d: r.d > 0 ? r.d : 0 };
  return { wk, t: 0, d: 0 };
}

// 刚跑完的这一局 { t, d, c: 这一局的录像（challenge.js 的格式） }：成绩页上"挑战好友"转发的就是它
let lastRace = null;

// 本周最佳那一局的录像（没有就是空串）：首页、好友榜和右上角菜单的转发会带上它
function weekRecord() {
  const r = loadData('weekrec', null);
  return r && r.wk === weekId() && typeof r.c === 'string' ? r.c : '';
}

// 一局结束后上报成绩。record 是这一局的录像。返回 { improved: 这一局是不是刷新了本周最佳, best }
export function submitRace(finished, timeSec, distance, record = '') {
  const cur = weekBest();
  const rec = { wk: cur.wk, t: finished ? Math.round(timeSec * 1000) : 0, d: Math.floor(Math.min(RACE_LENGTH, Math.max(0, distance))) };
  const played = cur.t > 0 || cur.d > 0;
  const improved = !played || better(rec, cur);
  const best = improved ? rec : cur;
  lastRace = { t: rec.t, d: rec.d, c: record };
  if (improved) {
    saveData('week', best);
    saveData('weekrec', { wk: best.wk, c: record });
  }
  // 云端有没有更好的成绩由开放数据域去比（主域读不到托管数据）
  postOpenData({ type: 'submit', wk: best.wk, t: best.t, d: best.d });
  return { improved, best };
}

// 请开放数据域把好友榜画到共享画布上。info = { w, h, scale }（设计坐标的宽高、每单位多少像素）
// onAuth({ ok, denied, msg })：用户有没有授权"使用你的微信朋友信息"（见 platform.js 的 requestFriendAuth）。
// 没授权时榜单上会写明原因：用户拒绝过的提示去设置里开启，其他原因提示重试
let boardSeq = 0; // 授权弹窗是异步的：等它回来时榜单可能已经关掉或重开了，过期的回调直接丢弃
let forceAsk = false; // 下一次显示榜单时，就算微信记着"拒绝过"也再请求一次授权

// 去过设置页、回来还是没有授权（多半是设置页里根本没有这个开关）：下次显示榜单时直接再向微信请求一次
export function friendSettingFailed() {
  forceAsk = true;
}

export function showFriendBoard(info, onAuth) {
  const seq = ++boardSeq;
  const force = forceAsk;
  forceAsk = false;
  requestFriendAuth((res) => {
    if (seq !== boardSeq) return;
    postOpenData({ type: 'show', w: info.w, h: info.h, scale: info.scale, wk: weekId(), me: weekBest(), auth: res.ok, denied: res.denied, authMsg: res.msg });
    if (onAuth) onAuth(res);
  }, force);
}

export function hideFriendBoard() {
  boardSeq++;
  postOpenData({ type: 'hide' });
}

// 转发卡片：带上自己的一局比赛（成绩 + 录像），好友点进来就能在同一条赛道上和这一局同场比。
// last = true 用刚跑完的这一局，否则用本周最佳的那一局；都没有录像时只是一张普通的邀请卡片
export function shareInfo(last = false) {
  const src = last && lastRace ? lastRace : Object.assign(weekBest(), { c: weekRecord() });
  let title = '山野疾驰：2000 米山径越野赛，来和我比比本周成绩';
  if (src.c) title = src.t > 0 ? `我 2000 米山径跑了 ${formatTime(src.t / 1000)}，同一条赛道，敢来比一比吗？` : `我在山野疾驰跑到了 ${src.d} 米，同一条赛道，你能跑得更远吗？`;
  else if (src.t > 0) title = `我本周 2000 米山径跑了 ${formatTime(src.t / 1000)}，你能跑进这个成绩吗？`;
  else if (src.d > 0) title = `我在山野疾驰跑到了 ${src.d} 米，你能跑完全程吗？`;
  return { title, query: src.c ? `from=share&c=${src.c}` : 'from=share' };
}

export function inviteFriends(last = false) {
  shareAppMessage(shareInfo(last));
}

// ---------------- 转发给好友换体力值 ----------------
// 微信不会告诉游戏"转发有没有发出去"（转发成功的回调早就取消了），只能估计：
// 拉起转发面板时游戏会切到后台，回到游戏时看隔了多久——很快就回来多半是点了取消。
const NO_HIDE_TIMEOUT = 1500; // 拉起转发后这么久游戏都没切到后台：当前环境不报这个事件，没法判断，直接算转发了

let sharing = null; // 正在等结果的一次转发 { cb, at, hidden, timer }
let watching = false;

function settleShare(result) {
  const s = sharing;
  if (!s) return;
  sharing = null;
  clearTimeout(s.timer);
  s.cb(result);
}

function watchApp() {
  if (watching) return;
  watching = true;
  onAppHide(() => {
    if (!sharing) return;
    sharing.hidden = true;
    clearTimeout(sharing.timer);
  });
  onAppShow(() => {
    if (sharing && sharing.hidden) settleShare(Date.now() - sharing.at >= ENERGY.shareMinSeconds * 1000 ? 'shared' : 'cancelled');
  });
}

// 拉起转发给好友。必须在玩家点击之后调用。
// cb(result)：'shared' 转发了；'cancelled' 很快就回来了，当作没有转发
export function shareForEnergy(cb) {
  if (sharing) return; // 连点只算一次
  watchApp();
  sharing = { cb, at: Date.now(), hidden: false, timer: setTimeout(() => settleShare('shared'), NO_HIDE_TIMEOUT) };
  shareAppMessage(shareInfo());
}
