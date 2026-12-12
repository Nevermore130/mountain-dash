// 小型像素画布，左上角为原点。只写整数格，直接上传 RGBA，微信端无需 DOM 或图片解码。
import * as THREE from 'three';

export class Pixels {
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.data = new Uint8Array(w * h * 4);
  }

  dot(x, y, color) {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = 4 * (y * this.w + x);
    this.data[i] = color >> 16;
    this.data[i + 1] = color >> 8;
    this.data[i + 2] = color;
    this.data[i + 3] = 255;
  }

  rect(x, y, w, h, color) {
    for (let j = 0; j < h; j++) {
      for (let i = 0; i < w; i++) this.dot(x + i, y + j, color);
    }
  }

  line(x, y, tx, ty, color) {
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(tx - x), Math.abs(ty - y))));
    for (let i = 0; i <= steps; i++) this.dot(x + ((tx - x) * i) / steps, y + ((ty - y) * i) / steps, color);
  }

  oval(x, y, rx, ry, color) {
    for (let j = -Math.floor(ry); j <= ry; j++) {
      const r = Math.round(rx * Math.sqrt(1 - (j / ry) ** 2));
      this.rect(x - r, y + j, 2 * r + 1, 1, color);
    }
  }

  texture() {
    const t = new THREE.DataTexture(this.data, this.w, this.h);
    t.magFilter = t.minFilter = THREE.NearestFilter;
    t.flipY = true;
    t.needsUpdate = true;
    return t;
  }
}
