// 首页字标、计时数字和街机按钮共用的绘制单元，坐标采用 HUD 的 390 设计宽度。
import { lettering } from './lettering.js';

const INK = '#192040';
const CREAM = '#fff9df';

// 四个字各占 18 × 18 格。矩形笔画用 [左, 上, 宽, 高] 表示。
const WORDMARK = [
  // 山
  [
    [8, 0, 3, 16],
    [1, 5, 3, 13],
    [15, 5, 3, 13],
    [2, 14, 15, 3],
  ],
  // 野
  [
    [0, 1, 9, 2],
    [0, 3, 2, 7],
    [7, 3, 2, 7],
    [2, 5, 5, 1],
    [2, 8, 5, 2],
    [4, 2, 2, 14],
    [0, 11, 9, 2],
    [0, 15, 6, 2],
    [5, 14, 4, 2],
    [10, 1, 8, 2],
    [15, 3, 2, 1],
    [14, 4, 2, 1],
    [11, 4, 2, 1],
    [12, 5, 3, 1],
    [13, 6, 2, 1],
    [10, 7, 8, 2],
    [16, 9, 2, 2],
    [15, 11, 2, 1],
    [13, 8, 2, 10],
    [10, 16, 4, 2],
  ],
  // 疾
  [
    [9, 0, 3, 3],
    [3, 2, 15, 2],
    [3, 4, 2, 10],
    [0, 5, 2, 3],
    [1, 7, 2, 2],
    [1, 11, 3, 2],
    [0, 12, 2, 2],
    [2, 14, 2, 2],
    [1, 16, 2, 2],
    [8, 5, 2, 2],
    [7, 7, 2, 2],
    [6, 8, 2, 1],
    [9, 6, 8, 2],
    [11, 7, 2, 6],
    [6, 10, 12, 2],
    [10, 13, 2, 1],
    [9, 14, 2, 1],
    [7, 15, 3, 2],
    [5, 16, 3, 2],
    [12, 13, 2, 1],
    [13, 14, 2, 1],
    [14, 15, 3, 2],
    [16, 16, 2, 2],
  ],
  // 驰
  [
    [0, 1, 7, 2],
    [5, 3, 2, 6],
    [1, 4, 2, 6],
    [0, 8, 8, 2],
    [6, 10, 2, 6],
    [5, 16, 2, 2],
    [2, 16, 4, 2],
    [0, 12, 5, 2],
    [9, 3, 2, 14],
    [12, 0, 2, 14],
    [8, 7, 3, 2],
    [10, 6, 3, 2],
    [13, 5, 3, 2],
    [15, 4, 3, 2],
    [16, 6, 2, 6],
    [14, 10, 2, 2],
    [10, 16, 7, 2],
    [16, 14, 2, 3],
  ],
];

export function logo(c, cx, top, unit) {
  const x0 = cx - unit * 39;
  const ink = (dx, dy, pad, color) => {
    c.fillStyle = color;
    WORDMARK.forEach((glyph, index) => {
      for (const [x, y, w, h] of glyph) {
        c.fillRect(x0 + (index * 20 + x) * unit + dx - pad, top + y * unit + dy - pad, w * unit + pad * 2, h * unit + pad * 2);
      }
    });
  };
  const face = c.createLinearGradient(0, top, 0, top + unit * 18);
  face.addColorStop(0, '#ffffff');
  face.addColorStop(0.52, CREAM);
  face.addColorStop(0.521, '#ffe478');
  face.addColorStop(1, '#ffba36');
  ink(0, unit * 2, unit, INK);
  ink(0, 0, unit, INK);
  ink(0, unit, 0, '#e76a24');
  ink(0, 0, 0, face);
  const y = top + unit * 21 + 12;
  pixelText(c, 'MOUNTAIN DASH', cx, y, 2, CREAM, 2);
  for (let i = 0; i < 3; i++) {
    c.fillStyle = ['#fff7ac', '#ffbd38', '#ff7729'][i];
    for (const side of [-1, 1]) c.fillRect(cx - 3 + side * (101 + i * 10), y - 3, 6, 6);
  }
}

export function pixelText(c, str, cx, cy, unit, color = CREAM, gap = 1) {
  const x0 = Math.round(cx - (lettering(str, gap) * unit) / 2);
  const y0 = Math.round(cy - 3.5 * unit);
  const pad = Math.ceil(unit * 0.5);
  c.fillStyle = INK;
  lettering(str, gap, (x, y) => c.fillRect(x0 + x * unit - pad, y0 + y * unit - pad, unit + 2 * pad, unit + 3 * pad));
  c.fillStyle = color;
  lettering(str, gap, (x, y) => c.fillRect(x0 + x * unit, y0 + y * unit, unit, unit));
}

export function panel(c, x, y, w, h, radius) {
  const r = Math.min(Math.round(radius / 2), 4, w / 4, h / 4);
  c.beginPath();
  c.moveTo(x + 2 * r, y);
  for (const [px, py] of [
    [w - 2 * r, 0],
    [w - 2 * r, r],
    [w - r, r],
    [w - r, 2 * r],
    [w, 2 * r],
    [w, h - 2 * r],
    [w - r, h - 2 * r],
    [w - r, h - r],
    [w - 2 * r, h - r],
    [w - 2 * r, h],
    [2 * r, h],
    [2 * r, h - r],
    [r, h - r],
    [r, h - 2 * r],
    [0, h - 2 * r],
    [0, 2 * r],
    [r, 2 * r],
    [r, r],
    [2 * r, r],
  ])
    c.lineTo(x + px, y + py);
  c.lineTo(x + 2 * r, y);
  c.closePath();
}

export function buttonFace(c, x, y, w, h, primary) {
  const layer = (offset, inset, color) => {
    c.fillStyle = color;
    panel(c, x + inset, y + offset + inset, w - 2 * inset, h - 2 * inset, 6);
    c.fill();
  };
  layer(3, 0, '#14152b');
  layer(0, 0, INK);
  layer(0, 2, primary ? '#ffca45' : '#75839e');
  layer(0, 4, primary ? '#cf401f' : '#263052');
  c.fillStyle = primary ? '#ff691f' : '#354165';
  c.fillRect(x + 5, y + 6, w - 10, h - 16);
  c.fillStyle = primary ? '#ff8e25' : '#404f74';
  c.fillRect(x + 5, y + 6, w - 10, Math.round(h * 0.32));
  c.fillStyle = primary ? '#fff3a0' : '#97abc2';
  c.fillRect(x + 8, y + 3, w - 16, 2);
  if (primary && w >= 250) {
    for (const side of [-1, 1]) {
      for (let i = 0; i < 7; i++) {
        const dx = w / 2 - 30 + Math.abs(i - 3) * 3;
        c.fillRect(x + w / 2 + side * dx - 3, y + h / 2 + i * 3 - 11, 6, 3);
      }
    }
  }
}
