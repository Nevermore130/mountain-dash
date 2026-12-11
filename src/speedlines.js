// 风线：跑得快时从画面四周掠过的细白线。纯视觉效果，掠过的速度比跑者本身快，让人觉得跑得更快
import * as THREE from 'three';

const COUNT = 56;
const FAR = 46; // 风线在相机前方多远处出现（米）
const RUSH = 1.7; // 风线掠过的速度是跑者速度的几倍
const BLUR = 0.09; // 风线长度 = 掠过的速度 × 这么多秒

const VERT = /* glsl */ `
attribute float aAlpha;
varying float vAlpha;
void main() {
  vAlpha = aAlpha;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAG = /* glsl */ `
uniform float uOpacity;
varying float vAlpha;
void main() {
  gl_FragColor = vec4(vec3(1.0), vAlpha * uOpacity);
}`;

export class SpeedLines {
  constructor(scene) {
    this.pos = new Float32Array(COUNT * 12);
    this.alpha = new Float32Array(COUNT * 4);
    const idx = [];
    for (let i = 0; i < COUNT; i++) {
      const v = i * 4;
      idx.push(v, v + 1, v + 2, v + 2, v + 1, v + 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    g.setIndex(idx);
    this.uniforms = { uOpacity: { value: 0 } };
    this.mesh = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide })
    );
    // 顶点坐标都在相机坐标系里（-z 朝前），每帧把整组摆到相机的位置上
    this.mesh.frustumCulled = false;
    this.mesh.matrixAutoUpdate = false;
    this.mesh.visible = false;
    scene.add(this.mesh);
    this.lines = [];
    for (let i = 0; i < COUNT; i++) this.lines.push(this.spawn({}, true));
    this.level = 0;
  }

  // 在视线周围找个位置：避开正下方那一块，跑者、山径和障碍都在那里。
  // 竖屏左右看得窄，横向收拢一些，免得大半风线落在画面外
  spawn(l, anywhere) {
    const a = Math.PI / 3 + Math.random() * ((Math.PI * 4) / 3);
    const r = 1.6 + Math.random() * 3.4;
    l.x = Math.sin(a) * r * 0.6;
    l.y = -Math.cos(a) * r;
    l.z = anywhere ? -2 - Math.random() * FAR : -FAR - Math.random() * 10;
    l.w = 0.035 + Math.random() * 0.04;
    l.len = 0.7 + Math.random() * 0.6;
    l.a = 0.5 + Math.random() * 0.5;
    return l;
  }

  // dt：游戏时间（风线移动）；fadeDt：真实时间（淡入淡出，新手引导停住时也要能淡掉）
  // level：0..1，风线有多明显；speed：跑者速度 m/s
  update(dt, fadeDt, camera, speed, level) {
    this.level += (level - this.level) * Math.min(1, fadeDt * 3);
    this.mesh.visible = this.level > 0.01;
    if (!this.mesh.visible) return;
    this.uniforms.uOpacity.value = Math.min(1, this.level * 1.3) * 0.7;
    camera.updateMatrixWorld();
    this.mesh.matrix.copy(camera.matrixWorld);
    this.mesh.matrixWorldNeedsUpdate = true;

    const v = speed * RUSH;
    const shown = Math.round(COUNT * (0.3 + 0.7 * this.level));
    const P = this.pos;
    const A = this.alpha;
    for (let i = 0; i < COUNT; i++) {
      const l = this.lines[i];
      l.z += v * dt;
      const len = l.len * v * BLUR;
      if (l.z - len > -0.5) this.spawn(l, false);
      const head = l.z;
      const tail = l.z - len;
      // 横截面方向垂直于"相机到风线"的方向，屏幕上看就是一道指向画面中心的放射线
      const r = Math.hypot(l.x, l.y);
      const tx = (-l.y / r) * l.w;
      const ty = (l.x / r) * l.w;
      const fade = Math.min(1, Math.max(0, (FAR + 10 + head) / 12));
      const a = i < shown ? l.a * fade : 0;
      const o = i * 12;
      // 靠近相机的一头粗而亮，另一头细而透明
      P[o] = l.x + tx;
      P[o + 1] = l.y + ty;
      P[o + 2] = head;
      P[o + 3] = l.x - tx;
      P[o + 4] = l.y - ty;
      P[o + 5] = head;
      P[o + 6] = l.x + tx * 0.3;
      P[o + 7] = l.y + ty * 0.3;
      P[o + 8] = tail;
      P[o + 9] = l.x - tx * 0.3;
      P[o + 10] = l.y - ty * 0.3;
      P[o + 11] = tail;
      A[i * 4] = A[i * 4 + 1] = a;
      A[i * 4 + 2] = A[i * 4 + 3] = 0;
    }
    const at = this.mesh.geometry.attributes;
    at.position.needsUpdate = true;
    at.aAlpha.needsUpdate = true;
  }
}
