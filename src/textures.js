// 山径两侧的像素画。每种只绘制一次，调色板从背光到受光排列。
import { mulberry32, vnoise } from './noise.js';
import { Pixels } from './pixels.js';

const FIR = [0x102c42, 0x104449, 0x106050, 0x198357, 0x40a653, 0x91d353];
const ICE = [0x1f3558, 0x23546e, 0x31768a, 0x71afc9, 0xbce4ff, 0xfaffff];
const LEAVES = [0x163b3c, 0x146143, 0x268441, 0x64ae37, 0xa4d539, 0xe4f55a];
const AUTUMN = [0x5d2740, 0x9a3940, 0xd25430, 0xf47a27, 0xffb331, 0xffeb76];
const BARK = [0x35233a, 0x603037, 0x985036, 0xd38844];

function trunk(p, cx, bottom, w, h) {
  for (let j = 0; j < h; j++) {
    let r = Math.ceil(w * (1 - j / h));
    if (j < 8) r += Math.floor((8 - j) / 2);
    for (let i = -r; i <= r; i++) {
      const grain = vnoise(i * 0.66, j / 8);
      const level = Math.floor(1.4 - (i / r) * 1.3 + grain);
      p.dot(cx + i, bottom - j, BARK[Math.min(3, level)]);
    }
  }
}

export function fir(snow = false) {
  const p = new Pixels(80, 128);
  const rnd = mulberry32(snow ? 93 : 14);
  const colors = snow ? ICE : FIR;
  trunk(p, 40, 127, 4, 114);
  // 一层松枝由一把斜向外长的枝梢组成，先画下层，再压上层。
  for (let t = 0; t < 10; t++) {
    const y = 84 - 9 * t;
    const width = 35 - 3.4 * t;
    const len = 32 - 1.7 * t;
    for (const sign of [-1, 1]) {
      for (let b = 0; b < 10; b++) {
        const k = 1 - b * 0.103;
        const x = sign * width * k * (0.88 + rnd() * 0.19);
        const end = y + len * (0.87 + rnd() * 0.19) - (1 - k) * 7;
        const sun = (sign < 0 ? 1 : 0) + (rnd() < 0.32 ? 1 : 0);
        for (let j = 0; j < end - y; j++) {
          const u = j / (end - y);
          const mid = 40 + x * u * (0.59 + 0.41 * u);
          const w = Math.ceil((1 - u * u) * (1 + width * 0.14) + rnd() * 1.3);
          for (let i = -w; i <= w; i++) {
            const light = 1 + sun - i / w + 1.35 * (1 - u) + (rnd() - 0.5) * 0.9;
            const level = i === w || u > 0.93 ? 0 : Math.min(5, Math.max(0, Math.floor(light)));
            p.dot(mid + i, y + j, colors[level]);
          }
        }
      }
    }
  }
  return p.texture();
}

// 一簇簇叠起来的树冠，叶片亮边集中在左上方
function crown(p, rnd, colors, x, y, r, bias) {
  for (let j = -r; j <= r; j++) {
    for (let i = -r; i <= r; i++) {
      const leaf = vnoise((x + i) / 3, (y + j) / 2);
      const d = (i * i + j * j) / (r * r);
      if (d > 0.71 + leaf * 0.54) continue;
      const light = bias + 1.7 - (i + 1.5 * j) / r + (leaf - 0.5) * 2.7;
      p.dot(x + i, y + j, colors[Math.min(5, Math.max(0, Math.floor(light)))]);
    }
  }
  for (let i = 0; i < r; i++) {
    const a = rnd() * 2.5 + 2.75;
    const t = rnd() * r;
    p.rect(x + Math.cos(a) * t, y + Math.sin(a) * t, 2, 1, colors[Math.floor(bias + 3.5)]);
  }
}

export function broadleaf(gold = false) {
  const p = new Pixels(112, 128);
  const rnd = mulberry32(gold ? 67 : 444);
  const colors = gold ? AUTUMN : LEAVES;
  trunk(p, 56, 127, 7, 98);
  for (const side of [-1, 1]) {
    for (let j = 0; j < 10; j++) {
      p.line(56, 105 - j, 56 + side * 30, 70 - j * 0.6, BARK[j < 3 ? 0 : 2]);
    }
  }
  for (const [x, y, r, bias] of [
    [78, 66, 22, 0],
    [45, 68, 25, 0],
    [28, 50, 24, 0],
    [89, 48, 19, 0.4],
    [64, 49, 28, 0.4],
    [36, 31, 23, 1],
    [61, 28, 25, 1],
    [77, 38, 16, 1.2],
    [38, 54, 13, 1.8],
    [26, 61, 17, 1],
    [46, 39, 14, 1.8],
    [57, 17, 13, 1.8],
  ])
    crown(p, rnd, colors, x, y, r, bias);
  return p.texture();
}

export function shrub() {
  const p = new Pixels(48, 32);
  const rnd = mulberry32(14);
  for (const [x, y, r] of [
    [13, 20, 11],
    [36, 19, 10],
    [23, 14, 13],
    [29, 23, 8],
    [13, 18, 8],
  ]) {
    crown(p, rnd, LEAVES, x, y, r, 1);
  }
  return p.texture();
}

export function meadow(flowers = false) {
  const p = new Pixels(32, 24);
  const rnd = mulberry32(flowers ? 328 : 222);
  for (let i = 0; i < 40; i++) {
    const x = 4 + rnd() * 24;
    const y = 23 - (5 + 11 * rnd()) * (1 - Math.abs(16 - x) / 24);
    const dx = (x - 16) * 0.26 + rnd() * 6 - 3;
    const c = LEAVES[Math.floor(i * 0.07 + rnd() * 2) + 1];
    p.line(x, 23, x + dx, y, c);
    p.line(x + 1, 23, x + dx, y + 2, c);
  }
  if (flowers) {
    for (const [x, y, color] of [
      [6, 10, 0xffcb25],
      [15, 4, 0xfffbed],
      [25, 8, 0xfffbed],
      [20, 14, 0xff6443],
    ]) {
      p.line(x, y, x - 1, 21, 0x266846);
      p.rect(x - 3, y - 1, 7, 3, color);
      p.rect(x - 1, y - 3, 3, 7, color);
      p.rect(x - 1, y - 1, 3, 3, color === 0xfffbed ? 0xffbb23 : 0xffef7a);
    }
  }
  return p.texture();
}

export function trailFlag() {
  const p = new Pixels(22, 40);
  p.rect(2, 2, 4, 38, 0x472337);
  p.rect(3, 2, 2, 38, 0xdd8748);
  p.rect(3, 3, 1, 36, 0xffde87);
  p.rect(1, 0, 6, 4, 0x412339);
  p.rect(2, 0, 4, 2, 0xffe378);
  for (let i = 0; i < 16; i++) {
    const h = 16 - Math.floor(i / 2) * 2;
    p.rect(6 + i, 11 - h / 2, 1, h + 2, 0x9c2639);
    p.rect(6 + i, 11 - h / 2, 1, h, 0xff5922);
    if (i === 3 || i === 4) p.rect(6 + i, 11 - h / 2, 1, h, 0xfff4c9);
  }
  return p.texture();
}
