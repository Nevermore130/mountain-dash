// 远景按视线方位采样。两张可横向循环的像素图分别承载山脊和流云。
import * as THREE from 'three';
import { mulberry32, vnoise } from './noise.js';
import { Pixels } from './pixels.js';

const W = 1024;
const H = 256;
const horizon = 196;

function tile(p) {
  const tex = p.texture();
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

export function mountains() {
  const p = new Pixels(W, H);
  const rnd = mulberry32(381);
  // 三层山形。先画远处的剪影，再逐峰绘制迎光岩面、雪檐和阴面的积雪沟。
  const peaks = [20, 133, 228, 324, 417, 496, 542, 625, 712, 792, 893, 964];
  for (let x = 0; x < W; x++) {
    const h = 46 + 34 * vnoise(x / 41, 15) + 9 * vnoise(x / 9, 11);
    p.rect(x, horizon - h, 1, 105, 0xb0bedc);
  }
  for (let k = 0; k < peaks.length; k++) {
    const peak = peaks[k];
    const height = peak === 542 ? 114 : 64 + Math.round(rnd() * 44);
    const width = 65 + Math.floor(rnd() * 56);
    const lean = rnd() * 0.52 - 0.28;
    for (let j = 0; j < height; j++) {
      const y = horizon - height + j;
      const spine = lean * j + (vnoise(j * 0.12, k * 3) - 0.5) * Math.min(18, j * 0.55);
      for (let i = -width; i <= width; i++) {
        const x = peak + i;
        const ridge = vnoise(x * 0.095, y * 0.035) * 13 + vnoise(x * 0.34, k) * 4 - 8;
        if (Math.abs(i) > (j * width) / height + ridge * Math.min(1, j / 9)) continue;
        const face = i < spine;
        const cut = i + j * (face ? 0.68 : -0.52);
        const gully = vnoise(cut * 0.11, y * 0.056) + 0.32 * vnoise(cut * 0.41, y * 0.18);
        const snow = j < height * 0.31 + (gully - 0.67) * 40 + ridge - Math.abs(i - spine) * 0.13;
        let c = face ? 0x8caad0 : 0x627fb0;
        if (gully < 0.42) c = face ? 0x7193c0 : 0x526ca2;
        if (gully > 0.84) c = face ? 0xb3ceea : 0x799acb;
        if (snow || (gully > 0.96 && j < height * 0.6)) c = face ? 0xfff9ec : 0xbad9f5;
        if (face && gully > 0.64 && snow) c = 0xfffefe;
        p.dot((x + W) % W, y, c);
      }
    }
  }
  for (let x = 0; x < W; x++) {
    const h = horizon - 12 - vnoise(x * 0.017, 25) * 37 - vnoise(x * 0.08, 8) * 6;
    p.rect(x, h, 1, H - h, 0x537fa1);
    const line = horizon - 2 - vnoise(x / 42, 4) * 23 - rnd() * 3;
    p.rect(x, line, 1, H - line, 0x366b80);
    if (rnd() > 0.6) {
      const size = 2 + rnd() * 7;
      for (let i = 0; i < size; i++) {
        const r = Math.floor(i * 0.23);
        p.rect(x - r, line - size + i, 1 + 2 * r, 1, 0x366b80);
      }
    }
  }
  return tile(p);
}

export function clouds() {
  const p = new Pixels(W, H);
  const rnd = mulberry32(99);
  // 平底的积云，朝光处留一条亮边，云底切出几条透蓝的缝。
  const bank = (x, y, w, h) => {
    const lobes = [];
    for (let j = 0; j < 9; j++) {
      const u = (j + rnd()) / 9;
      const r = (0.4 + rnd() * 0.7) * Math.sin(Math.PI * u);
      lobes.push([u * w, 5 + r * w * 0.14, 2 + h * r]);
    }
    for (let i = 0; i < w; i++) {
      let top = 0;
      for (const [mid, width, height] of lobes) {
        const t = (i - mid) / width;
        if (Math.abs(t) < 1) top = Math.max(top, height * Math.sqrt(1 - t * t));
      }
      const foot = Math.round(vnoise(i * 0.04, y) * 4);
      for (let j = foot; j < top; j++) {
        const lip = top - j;
        const color = lip < 2 ? 0xffffff : j < top * 0.43 && lip > 4 ? 0xb4d4f3 : 0xfff6e2;
        p.dot((x + i) % W, y - j, color);
      }
    }
    for (let j = 0; j < 4; j++) p.rect(x + rnd() * w, y + rnd() * 6, w * rnd() * 0.31, 1, 0xfff6e2);
  };
  for (let i = 0; i < 17; i++) {
    const x = Math.floor(rnd() * W);
    if (x < 365 || x > 600) bank(x, 35 + Math.floor(rnd() * 110), 55 + rnd() * 90, 10 + rnd() * 35);
  }
  bank(331, 91, 113, 29);
  bank(531, 78, 125, 37);
  bank(438, 59, 46, 7);
  bank(407, 129, 79, 17);
  for (let i = 0; i < 46; i++) p.rect(rnd() * W, rnd() * 160, 3 + rnd() * 26, 1, 0xfffdf1);
  return tile(p);
}
