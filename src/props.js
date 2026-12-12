// 分块复用的像素景片。固定在世界坐标中，跟拍转弯时保留树干、路肩与远山的视差。
import * as THREE from 'three';
import { RACE_LENGTH, TRAIL_HALF, stageBlend } from './config.js';
import { cx, terrainH } from './track.js';
import { mulberry32, vnoise } from './noise.js';
import { broadleaf, fir, meadow, shrub, trailFlag } from './textures.js';
import { decodeMap } from './matutil.js';

export function buildRock(seed, detail = 2) {
  const g = new THREE.IcosahedronGeometry(1, detail);
  g.deleteAttribute('uv');
  g.deleteAttribute('normal');
  const pos = g.attributes.position;
  const o = seed * 13.37;
  for (let v = 0; v < pos.count; v++) {
    const x = pos.getX(v);
    const y = pos.getY(v);
    const z = pos.getZ(v);
    let d = 0.62 + 0.5 * vnoise(x * 1.3 + o, y * 1.3 + z * 1.1 + o);
    d += 0.22 * vnoise(x * 3.1 + z * 2.2 + o, y * 3.1 - z * 1.7);
    d += 0.07 * vnoise(x * 7.3 + o, y * 7.3 + z * 6.1);
    // 压出几个平整的断面，更像碎裂的岩块
    const cut = x * 0.55 + y * 0.6 + z * 0.3;
    if (cut > 0.62) d *= 1 - (cut - 0.62) * 0.7;
    pos.setXYZ(v, x * d, y * d * 0.72, z * d * 0.9);
  }
  // 给每个断面单独分配色阶，朝上的岩面更亮。
  g.computeVertexNormals();
  const normal = g.attributes.normal;
  const palette = [0x302941, 0x49415b, 0x655976, 0x9386a0, 0xd0bfbc].map((hex) => new THREE.Color(hex));
  const colors = new Float32Array(normal.count * 3);
  for (let i = 0; i < normal.count; i++) {
    const light = normal.getY(i) * 1.84 - normal.getX(i) * 0.68 + 2.18;
    palette[Math.floor(light)].toArray(colors, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.computeBoundingSphere();
  return g;
}

let shared;
export function getPropAssets() {
  if (shared) return shared;
  const windUniform = { value: 0 };
  const card = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
  const sprite = (map, wind = false) => {
    const mat = new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide });
    if (wind) {
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = windUniform;
        shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
            transformed.x += 0.065 * uv.y * sin(2.4 * uTime + dot(instanceMatrix[3].xz,vec2(0.3,0.65)));`
        );
      };
      mat.customProgramCacheKey = () => 'meadow';
    }
    return decodeMap(mat);
  };
  shared = {
    windUniform,
    card,
    rock: buildRock(7, 1),
    farRock: buildRock(7, 0),
    materials: {
      fir: sprite(fir()),
      ice: sprite(fir(true)),
      leaf: sprite(broadleaf()),
      gold: sprite(broadleaf(true)),
      bush: sprite(shrub()),
      grass: sprite(meadow(), true),
      flower: sprite(meadow(true), true),
      marker: sprite(trailFlag()),
      rock: new THREE.MeshBasicMaterial({ vertexColors: true }),
    },
  };
  return shared;
}

const CAP = { fir: 96, ice: 24, leaf: 24, gold: 22, rock: 64, grass: 390, flower: 55, bush: 32, marker: 4 };
const matrix = new THREE.Matrix4();
const color = new THREE.Color();

export class ChunkProps {
  constructor(parent) {
    const a = getPropAssets();
    this.meshes = {};
    for (const key in CAP) {
      const m = new THREE.InstancedMesh(key === 'rock' ? a.rock : a.card, a.materials[key], CAP[key]);
      m.castShadow = !['grass', 'flower', 'bush'].includes(key);
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      m.setColorAt(0, color.set(0xffffff));
      m.instanceColor.setUsage(THREE.DynamicDrawUsage);
      m.count = 0;
      this.meshes[key] = m;
      parent.add(m);
    }
  }

  setLod(lod) {
    const a = getPropAssets();
    this.meshes.rock.geometry = lod ? a.farRock : a.rock;
  }

  setNear(near) {
    for (const k of ['grass', 'flower', 'bush']) this.meshes[k].visible = near && this.meshes[k].count > 0;
  }

  setVisible(visible) {
    for (const k in this.meshes) this.meshes[k].visible = visible && this.meshes[k].count > 0;
  }

  populate(ci, s0, len) {
    const rnd = mulberry32(ci * 7919 + 101);
    for (const k in this.meshes) this.meshes[k].count = 0;
    const mid = s0 + len / 2;
    const B = (key) => stageBlend(mid, (st) => st.biome[key], 80);
    const snow = B('snow'),
      rock = B('rocky');
    const autumn = mid > RACE_LENGTH - 250;
    const scale = new THREE.Vector3();
    const put = (key, s, d, w, h, depth = 1, yaw = 0, inset = 0.05) => {
      const m = this.meshes[key];
      if (m.count >= CAP[key]) return;
      const x = cx(s) + d;
      matrix.makeRotationY(yaw);
      matrix.scale(scale.set(w, h, depth));
      matrix.setPosition(x, terrainH(x, s) - inset, -s);
      m.setMatrixAt(m.count, matrix);
      m.setColorAt(m.count++, color);
    };
    const scatter = (count, padding, spread, fn) => {
      for (let i = 0; i < Math.round(count); i++) {
        const s = s0 + rnd() * len;
        const side = rnd() < 0.5 ? -1 : 1;
        const e = padding + spread * rnd() ** 1.9;
        color.setScalar(0.8 + rnd() * 0.35);
        fn(s, side * (TRAIL_HALF + e), e);
      }
    };

    scatter(B('pine') * 1.35, 2.6, 60, (s, d, e) => {
      const h = 6 + rnd() * 9;
      put(rnd() < snow ? 'ice' : 'fir', s, d, Math.min(h * (0.44 + rnd() * 0.22), (e - 0.3) * 2), h, 1, rnd() * 0.4 - 0.2, 0.32);
    });
    scatter(B('leaf') * 1.3, 3.7, 52, (s, d, e) => {
      const h = 5.4 + rnd() * 5;
      put(rnd() < (autumn ? 0.94 : 0.19) ? 'gold' : 'leaf', s, d, Math.min(h * 0.94, e * 2), h, 1, 0, 0.28);
    });
    scatter(B('rock') * 1.3, 0.85, 52, (s, d, e) => {
      const size = Math.min(e, 0.4 + rnd() * rnd() * (1.8 + Math.min(e * 0.23, 6)) + rock * 0.66);
      color.setRGB(0.86 + 0.23 * rock, 0.97, 1.24 + snow);
      put('rock', s, d, size, size * (0.83 + rnd()), size, rnd() * 6.28, size * 0.07);
    });
    scatter(B('bush') * 2.3, 0.64, 16, (s, d, e) => {
      const size = Math.min(e * 2, 1.2 + rnd() * 1.4);
      put('bush', s, d, size, size * 0.64, 1, 0, 0.16);
    });
    scatter(CAP.grass * B('grass') * (1 - snow * 0.8), -0.12, 9, (s, d) => {
      const size = 0.42 + rnd() * 0.72;
      if (rnd() < 0.3) color.setRGB(1.32, 1.1, 0.72);
      put('grass', s, d, size, size * (0.32 + rnd() * 0.3));
    });
    scatter(CAP.flower * B('flower') * (1 - snow), 0.06, 4, (s, d) => {
      const size = 0.65 + rnd() * 0.54;
      put('flower', s, d, size, size * 0.62);
    });
    color.set(0xffffff);
    for (let i = 0; i < 4; i++) {
      const side = i & 1 ? 1 : -1;
      const s = s0 + ((i + 0.36 + rnd() * 0.28) * len) / 4;
      put('marker', s, side * (TRAIL_HALF + 0.22), 0.84, 1.58, 1, side < 0 ? Math.PI : 0);
    }
    for (const key in this.meshes) {
      const m = this.meshes[key];
      if (!m.count) continue;
      m.instanceMatrix.needsUpdate = true;
      m.instanceColor.needsUpdate = true;
      m.computeBoundingSphere();
    }
    this.setVisible(true);
  }
}
