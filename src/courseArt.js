// 可交互物体的像素素材。木障保持立体，正面用方向色带提示动作。
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mulberry32 } from './noise.js';
import { LANE_W } from './config.js';
import { lettering } from './lettering.js';
import { Pixels } from './pixels.js';
import { decodeMap } from './matutil.js';

const INK = 0x242041;
const WHITE = 0xfff9dc;

export function supply(icon) {
  const p = new Pixels(28, 28);
  if (icon === 'water') {
    p.rect(9, 1, 10, 7, INK);
    p.rect(10, 2, 8, 3, 0x346bec);
    p.rect(11, 2, 3, 2, 0x7df6ff);
    p.rect(7, 7, 14, 19, INK);
    p.rect(6, 9, 16, 15, INK);
    p.rect(9, 8, 10, 16, 0x1e7bff);
    p.rect(8, 9, 10, 14, 0x39dcff);
    p.rect(8, 14, 12, 6, WHITE);
    p.rect(10, 8, 5, 2, WHITE);
    p.rect(9, 10, 2, 3, WHITE);
    p.rect(10, 21, 5, 1, WHITE);
    p.rect(13, 15, 2, 4, 0x1966e9);
    p.rect(12, 17, 4, 2, 0x1966e9);
  } else if (icon === 'gel') {
    p.rect(10, 1, 8, 6, INK);
    p.rect(11, 2, 6, 3, WHITE);
    p.rect(7, 6, 14, 21, INK);
    p.rect(5, 9, 18, 17, INK);
    p.rect(7, 10, 14, 14, 0xed5720);
    p.rect(9, 8, 10, 14, 0xff9a16);
    p.rect(7, 10, 2, 12, 0xffdd52);
    p.rect(7, 23, 14, 1, WHITE);
    for (let j = 0; j < 11; j++) p.rect(14 - Math.floor(j / 2) + (j > 4 ? 2 : 0), 10 + j, 4, 1, 0xffffbe);
  } else {
    for (const side of [1, -1]) {
      for (let j = 0; j < 24; j++) {
        const x = 14 + side * (8 - j * 0.7);
        const w = j < 7 || j === 20 ? 3 : 2;
        p.rect(x - w, j + 2, w * 2 + 1, 1, INK);
        p.rect(x - w + 1, j + 2, w * 2 - 1, 1, j < 8 ? 0x81fb33 : WHITE);
        p.dot(x + 1, j + 2, 0x29a97e);
      }
    }
  }
  // 白色外描边在暗林和逆光时保持清晰
  const mask = p.data.slice();
  for (let y = 0; y < p.h; y++) {
    for (let x = 0; x < p.w; x++) {
      const i = 4 * (p.w * y + x) + 3;
      if (!mask[i] && (mask[i - 4] || mask[i + 4] || mask[i - p.w * 4] || mask[i + p.w * 4])) p.dot(x, y, WHITE);
    }
  }
  return p.texture();
}

// 左侧三段树皮，右侧是年轮和指示牌。合到一张图后，一根横木只提交一次绘制。
export function logAtlas(high) {
  const p = new Pixels(84, 192);
  const rnd = mulberry32(165);
  const wood = [0x351f36, 0x542637, 0x863935, 0xb7532f, 0xeb9147, 0xffc868];
  for (let x = 0; x < 64; x++) {
    const a = (x / 64) * Math.PI * 2;
    const light = Math.round(2.6 + Math.sin(a) * 1.9);
    p.rect(x, 0, 1, p.h, wood[light]);
    for (let j = 0; j < 11; j++) p.rect(x, rnd() * p.h, 1, 1 + rnd() * 10, wood[light - 1]);
  }
  for (const y of [6, 52, 70, 116, 134, 180]) {
    p.rect(0, y - 1, 64, 8, INK);
    p.rect(0, y, 64, 6, high ? 0x1bb8e9 : 0xff951a);
    p.rect(0, y, 64, 2, WHITE);
  }
  p.rect(64, 0, 20, 20, INK);
  for (const [r, c] of [
    [9, 0x532435],
    [8, 0xffbf69],
    [6, 0xce6532],
    [5, 0xffbc6b],
    [2, 0xb45833],
  ])
    p.oval(74, 10, r, r, c);
  p.rect(64, 20, 20, 18, INK);
  p.rect(65, 21, 18, 16, high ? 0x137edf : 0xf66615);
  p.rect(65, 21, 18, 2, high ? 0x3dedff : 0xffcf42);
  for (let x = 3; x < 17; x++) {
    const y = Math.floor(Math.abs(x - 9.5) * 0.8);
    p.rect(64 + x, high ? 30 - y : 24 + y, 1, 4, WHITE);
  }
  return p.texture();
}

export function logModels(high) {
  const radius = high ? 0.27 : 0.3;
  const map = logAtlas(high);
  const mat = decodeMap(new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide }));
  const models = [];
  function remap(uv, i, x, y, w, h) {
    const u = (x + 0.5 + uv.getX(i) * (w - 1)) / map.image.width;
    const v = (y + 0.5 + (1 - uv.getY(i)) * (h - 1)) / map.image.height;
    uv.setXY(i, u, 1 - v);
  }
  for (const lanes of high ? [3] : [1, 2, 3]) {
    const width = high ? 10.5 : lanes === 3 ? 7.4 : LANE_W * lanes + 0.25;
    const sides = 10;
    const geo = new THREE.CylinderGeometry(radius, radius, width, sides);
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      if (i < 2 * (sides + 1)) remap(uv, i, 0, 0, 64, 64 * lanes);
      else remap(uv, i, 64, 0, 20, 20);
    }
    geo.rotateZ(Math.PI / 2);
    const parts = [geo];
    for (let i = 0; i < lanes; i++) {
      const tag = new THREE.PlaneGeometry(0.74, 0.61);
      tag.translate((i - (lanes - 1) / 2) * LANE_W, high ? -0.09 : 0.04, radius + 0.01);
      for (let j = 0; j < tag.attributes.uv.count; j++) remap(tag.attributes.uv, j, 64, 20, 20, 18);
      parts.push(tag);
    }
    const log = new THREE.Mesh(mergeGeometries(parts), mat);
    log.castShadow = true;
    models[lanes] = log;
  }
  return models;
}

// 赛门立柱、棋盘格和横幅一起画，透明部分保留山景。
export function gate(title) {
  const p = new Pixels(184, 128);
  const finish = title === 'FINISH';
  const main = finish ? 0xed3350 : 0xff631e;
  const deep = finish ? 0xb12c50 : 0xc93724;
  const light = 0xffbe39;
  for (const side of [0, 1]) {
    const rect = (x, y, w, h, c) => p.rect(side ? p.w - x - w : x, y, w, h, c);
    // 折角门架
    for (let y = 6; y < 120; y++) {
      const x = 6 + Math.max(0, 7 - Math.floor((y - 6) / 4)) * 4;
      rect(x, y, 24, 1, INK);
      rect(x + 2, y, 20, 1, deep);
      rect(x + 3, y, 15, 1, main);
      rect(x + 4, y, 3, 1, light);
      if (y > 36 && y < 108) {
        if (y < 56 || y > 90) rect(8, y, 20, 1, WHITE);
        if (y >= 56 && y < 90) {
          const r = Math.floor(((y - 56) % 12) / 2);
          if (r < 4) rect(11, y, 13, 1, light);
        }
      }
    }
    rect(3, 109, 30, 17, INK);
    rect(5, 111, 26, 5, 0x616084);
    rect(5, 116, 26, 6, 0x3c3b61);
    rect(7, 109, 5, 5, WHITE);
  }
  p.rect(24, 9, 136, 20, INK);
  p.rect(24, 11, 136, 15, main);
  p.rect(24, 10, 136, 3, light);
  p.rect(37, 3, 110, 33, INK);
  p.rect(40, 1, 104, 37, INK);
  p.rect(40, 4, 104, 29, deep);
  p.rect(40, 4, 104, 26, main);
  p.rect(40, 4, 104, 3, light);
  p.rect(43, 7, 98, 22, INK);
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 3; x++) {
      if ((x + y) % 2) continue;
      for (const base of [45, 127]) p.rect(base + x * 4, 8 + y * 4, 4, 4, WHITE);
    }
  }
  const width = lettering(title, 1);
  lettering(title, 1, (x, y) => p.rect(92 - width + 2 * x, 11 + y * 2, 2, 2, y < 5 ? WHITE : light));
  return p.texture();
}
