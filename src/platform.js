// 平台层：游戏只通过这里接触微信小游戏 API（浏览器预览时由 preview/wx-shim.js 模拟）
/* global wx, GameGlobal */

export const G = typeof GameGlobal !== 'undefined' ? GameGlobal : typeof window !== 'undefined' ? window : {};
export const WX = typeof wx !== 'undefined' ? wx : G.wx;

// 小游戏里第一次 createCanvas 得到的是上屏画布，之后都是离屏画布
export const mainCanvas = WX.createCanvas();

export function createCanvas(w, h) {
  const c = WX.createCanvas();
  c.width = w;
  c.height = h;
  return c;
}

export function getScreen() {
  let info = null;
  try {
    info = WX.getWindowInfo ? WX.getWindowInfo() : WX.getSystemInfoSync();
  } catch (e) {
    info = WX.getSystemInfoSync();
  }
  const width = info.windowWidth;
  const height = info.windowHeight;
  let safeTop = info.safeArea && info.safeArea.top ? info.safeArea.top : 0;
  let menu = null;
  try {
    menu = WX.getMenuButtonBoundingClientRect ? WX.getMenuButtonBoundingClientRect() : null;
  } catch (e) {
    menu = null;
  }
  if (menu && !(menu.width > 0)) menu = null;
  return { width, height, pixelRatio: info.pixelRatio || 1, safeTop, menu };
}

export function getBenchmarkLevel() {
  try {
    const info = WX.getDeviceInfo ? WX.getDeviceInfo() : WX.getSystemInfoSync();
    return typeof info.benchmarkLevel === 'number' ? info.benchmarkLevel : -1;
  } catch (e) {
    return -1;
  }
}

export function loadData(key, fallback) {
  try {
    const v = WX.getStorageSync(key);
    return v === '' || v === undefined || v === null ? fallback : v;
  } catch (e) {
    return fallback;
  }
}

export function saveData(key, value) {
  try {
    WX.setStorageSync(key, value);
  } catch (e) {}
}

export function vibrate(heavy) {
  try {
    WX.vibrateShort({ type: heavy ? 'heavy' : 'light' });
  } catch (e) {}
}

// ---------------- 系统提示 ----------------

// 微信自带的轻提示，显示在游戏画面之上（不带图标时最多两行字）
export function showTip(title) {
  try {
    WX.showToast({ title, icon: 'none', duration: 2200 });
  } catch (e) {}
}

// 带遮罩的加载提示：显示期间点不到游戏里的按钮，防止连点
export function showLoading(title) {
  try {
    WX.showLoading({ title, mask: true });
  } catch (e) {}
}

export function hideLoading() {
  try {
    WX.hideLoading();
  } catch (e) {}
}

// ---------------- 开放数据域（微信好友排行榜） ----------------
// 好友的头像、昵称、成绩只有开放数据域拿得到：主域只管发消息，再把它画好的 sharedCanvas 贴到画面上

let openDataContext;

function openData() {
  if (openDataContext === undefined) {
    try {
      openDataContext = WX.getOpenDataContext ? WX.getOpenDataContext() : null;
    } catch (e) {
      openDataContext = null;
    }
  }
  return openDataContext;
}

export function postOpenData(msg) {
  const ctx = openData();
  if (!ctx) return false;
  try {
    ctx.postMessage(msg);
    return true;
  } catch (e) {
    return false;
  }
}

// 开放数据域的共享画布（宽高只能在主域设置）；当前环境不支持时返回 null
export function getSharedCanvas() {
  const ctx = openData();
  return ctx && ctx.canvas ? ctx.canvas : null;
}

const FRIEND_SCOPE = 'scope.WxFriendInteraction';

// 请求"使用你的微信朋友信息"授权。cb({ ok, denied, msg })：
//   ok = true                 已授权
//   ok = false, denied = true 用户明确拒绝过：微信不会再弹授权窗口，只能去设置页里打开
//   ok = false, denied = false 授权没有成功，但不是用户拒绝的（例如隐私保护指引里没声明"微信朋友关系"、
//                             用户没同意隐私协议、网络问题）：设置页里没有这个开关，去了也没用，只能重试。msg 是微信给的原因
// force = true：就算微信记着"拒绝过"，也再向微信请求一次（去过设置页还是没打开时用，好拿到微信给的原因）
export function requestFriendAuth(cb, force = false) {
  let called = false;
  const done = (ok, denied = false, msg = '') => {
    if (called) return;
    called = true;
    if (!ok) console.warn('[rank] 微信朋友信息授权没有成功：', (denied ? '微信记着用户拒绝过 ' : '') + (msg || (denied ? '' : '未知原因')));
    cb({ ok, denied, msg });
  };
  // 用户拒绝过的话，设置里这一项是 false；从来没成功弹过授权窗口的话，设置里没有这一项
  const state = (res) => (res && res.authSetting ? res.authSetting[FRIEND_SCOPE] : undefined);
  try {
    if (!WX.authorize) return done(true);
    const ask = () =>
      WX.authorize({
        scope: FRIEND_SCOPE,
        success: () => done(true),
        fail: (e) => {
          // 只有设置里确实有这一项、而且是关着的，才算"用户拒绝过"（这时设置页里才有开关可以打开）；
          // 查不到设置就当成别的原因，让玩家重试，免得把人带到一个空的设置页
          const msg = (e && e.errMsg) || '';
          if (!WX.getSetting) return done(false, false, msg);
          // 隐私保护指引的问题（没声明、没同意）排在前面：这时就算设置里是关着的，去设置页也解决不了
          WX.getSetting({ success: (res) => done(false, state(res) === false && !/privacy/i.test(msg), msg), fail: () => done(false, false, msg) });
        },
      });
    if (!WX.getSetting) return ask();
    WX.getSetting({
      success: (res) => {
        const s = state(res);
        if (s === true) done(true);
        else if (s === false && !force) done(false, true);
        else ask();
      },
      fail: ask,
    });
  } catch (e) {
    done(true);
  }
}

// 打开小游戏的授权设置页，回来后告诉调用方现在有没有授权
export function openFriendSetting(cb) {
  try {
    WX.openSetting({
      success: (res) => cb(!!(res.authSetting && res.authSetting[FRIEND_SCOPE])),
      fail: () => cb(false),
    });
  } catch (e) {
    cb(false);
  }
}

// ---------------- 转发 ----------------

// 主动拉起转发（不带图片时微信会用当前游戏画面截图）
export function shareAppMessage(info) {
  try {
    if (WX.shareAppMessage) WX.shareAppMessage(info);
  } catch (e) {}
}

// 这次是带着什么参数打开游戏的（点转发卡片进来时，卡片里的 query 在这里）
export function launchQuery() {
  try {
    const o = WX.getLaunchOptionsSync ? WX.getLaunchOptionsSync() : null;
    return (o && o.query) || {};
  } catch (e) {
    return {};
  }
}

// 游戏切到后台 / 回到前台时通知（拉起转发面板、看广告、切到别的聊天都会触发）
export function onAppHide(fn) {
  try {
    if (WX.onHide) WX.onHide(fn);
  } catch (e) {}
}

export function onAppShow(fn) {
  try {
    if (WX.onShow) WX.onShow(fn);
  } catch (e) {}
}

// 右上角菜单里的"转发 / 分享到朋友圈"
export function setupShareMenu(getInfo) {
  try {
    if (WX.showShareMenu) WX.showShareMenu({ withShareTicket: false, menus: ['shareAppMessage', 'shareTimeline'] });
    if (WX.onShareAppMessage) WX.onShareAppMessage(() => getInfo());
    if (WX.onShareTimeline) WX.onShareTimeline(() => ({ title: getInfo().title }));
  } catch (e) {}
}

export const options = G.__MD_OPTS || {};

/* global requestAnimationFrame */
export const raf = (cb) => (typeof requestAnimationFrame !== 'undefined' ? requestAnimationFrame(cb) : G.requestAnimationFrame(cb));
