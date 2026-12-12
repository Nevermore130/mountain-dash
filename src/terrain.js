// 地形：沿山径分块生成的高度场，像素纹理沿跑线弯曲，分块之间共用里程坐标
import * as THREE from 'three';
import { LANE_W, TRAIL_HALF, stageBlend } from './config.js';
import { cx, terrainH, terrainNormal } from './track.js';
import { mulberry32, tileFbm } from './noise.js';
import { ChunkProps } from './props.js';

export const CHUNK_LEN = 40;
const ROW_STEP = 2;
const ROWS = CHUNK_LEN / ROW_STEP + 1;

// 横向采样点：山径附近密、远处稀
const HALF = [0, 0.75, 1.5, 2.25, TRAIL_HALF, 3.7, 4.5, 5.6, 7.2, 9.5, 12.5, 16.5, 22, 29, 39, 52, 70, 94, 124, 160, 205, 260];
const COLS_D = [];
for (let i = HALF.length - 1; i > 0; i--) COLS_D.push(-HALF[i]);
for (let i = 0; i < HALF.length; i++) COLS_D.push(HALF[i]);
const COLS = COLS_D.length;

// 一张可循环的图存四种信息，分别为黄土纹理、草甸色块、石片和路肩起伏。
function groundTile() {
  const n = 128;
  const pixels = new Uint8Array(n * n * 4);
  const rnd = mulberry32(205);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const i = (y * n + x) * 4;
      const u = x / n,
        v = y / n;
      const earth = tileFbm(u, v, 7, 3, 52);
      pixels[i] = earth > 0.68 ? 170 : earth < 0.32 ? 98 : 138;
      pixels[i + 1] = Math.floor(tileFbm(u, v, 6, 4, 81) * 6) * 50;
      pixels[i + 2] = Math.floor(tileFbm(u, v, 18, 3, 31) * 5) * 60;
      pixels[i + 3] = 255 * tileFbm(u, v, 4, 4, 89);
    }
  }
  // 疏密不一的石子，每颗有一个亮面、一条背光边。
  for (let j = 0; j < 320; j++) {
    const x = Math.floor(rnd() * n),
      y = Math.floor(rnd() * n);
    const size = 1 + Math.floor(rnd() ** 2 * 4);
    for (let k = 0; k < size; k++) {
      const i = (((x + k) % n) + y * n) * 4;
      pixels[i] = size === 1 ? 78 : 49;
      if (size > 1 && k < size - 1) pixels[(i + n * 4) % pixels.length] = 218;
    }
  }
  const map = new THREE.DataTexture(pixels, n, n);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.magFilter = THREE.NearestFilter;
  map.minFilter = THREE.NearestMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

function createTerrainMaterial(feet) {
  const mat = new THREE.MeshLambertMaterial();
  const map = groundTile();
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.ground = { value: map };
    shader.uniforms.feet = { value: feet };
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute vec2 aBiome;
        varying vec2 vPath;
        varying vec2 vBiome;
        varying float vSlope;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vPath = uv;
        vBiome = aBiome;
        vSlope = 1.0 - normal.y;`
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <shadowmap_pars_fragment>',
        `#include <shadowmap_pars_fragment>
        #include <shadowmask_pars_fragment>
        uniform sampler2D ground;
        uniform vec2 feet;
        varying vec2 vPath;
        varying vec2 vBiome;
        varying float vSlope;`
      )
      .replace(
        '#include <opaque_fragment>',
        `
        vec4 tex = texture2D(ground, vPath / 12.8);
        float x = abs(vPath.x);
        float edge = x + (tex.a - 0.5) * 0.83 + (tex.g - 0.5) * 0.23;
        float lane = min(x, abs(x - ${LANE_W.toFixed(2)}));
        float wear = step(lane + (tex.b - 0.5) * 0.23, 0.57);

        // 三条浅色踩踏带，路边露出深褐土层。碎石段偏红，雪线以上变冷。
        vec3 dirt = mix(vec3(0.83,0.51,0.29),vec3(1.0,0.81,0.49),tex.r);
        dirt += vec3(0.035,0.047,0.04) * wear;
        dirt -= vec3(0.075,0.11,0.07) * step(2.36, edge);
        dirt -= vec3(0.11,0.13,0.06) * step(2.78, edge);
        dirt = mix(dirt, vec3(0.89,0.57,0.39) + (tex.r - 0.5) * 0.38, vBiome.x * 0.64);
        dirt = mix(dirt, vec3(0.61,0.69,0.81) + (tex.r - 0.5) * 0.31, vBiome.y * 0.83);

        vec3 grass = mix(vec3(0.18,0.48,0.25),vec3(0.81,0.89,0.29),tex.g);
        grass += (tex.b - 0.5) * 0.08;
        vec3 rock = mix(vec3(0.24,0.24,0.36),vec3(0.83,0.69,0.57),tex.b);
        float cliff = step(0.14, vSlope + (tex.g - 0.5) * 0.12);
        vec3 land = mix(grass, rock, max(cliff, step(tex.a + 0.15, vBiome.x)));
        vec3 snow = mix(vec3(0.62,0.78,0.95),vec3(1.0),tex.g);
        land = mix(land, snow, step(tex.a + 0.09 + cliff * 0.42, vBiome.y));
        vec3 col = mix(dirt, land, step(${TRAIL_HALF.toFixed(2)}, edge + (tex.b-0.5)*0.24));

        float lit = getShadowMask();
        // 即使低档关闭实时阴影也有足底投影，起跳时仍能判断落点。
        float contact = length((vPath - feet) * vec2(2.15, 1.7));
        col *= mix(vec3(0.72,0.69,0.8), vec3(1.0), lit);
        col *= mix(vec3(0.63,0.57,0.65), vec3(1.0), step(1.0, contact));
        gl_FragColor = vec4(pow(max(col, vec3(0.0)), vec3(2.2)), 1.0);
      `
      );
  };
  return mat;
}

class Chunk {
  constructor(scene, material) {
    const count = ROWS * COLS;
    this.geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(count * 3);
    this.nrm = new Float32Array(count * 3);
    this.uv = new Float32Array(count * 2);
    this.biome = new Float32Array(count * 2);
    const dyn = (arr, n) => {
      const a = new THREE.BufferAttribute(arr, n);
      a.setUsage(THREE.DynamicDrawUsage);
      return a;
    };
    this.geo.setAttribute('position', dyn(this.pos, 3));
    this.geo.setAttribute('normal', dyn(this.nrm, 3));
    this.geo.setAttribute('uv', dyn(this.uv, 2));
    this.geo.setAttribute('aBiome', dyn(this.biome, 2));
    const idx = new Uint16Array((ROWS - 1) * (COLS - 1) * 6);
    let k = 0;
    for (let r = 0; r < ROWS - 1; r++) {
      for (let c = 0; c < COLS - 1; c++) {
        const a = r * COLS + c;
        const b = a + 1;
        const d = a + COLS;
        const e = d + 1;
        // r 递增 = s 递增 = z 递减，这个绕序让三角形朝上
        idx[k++] = a;
        idx[k++] = b;
        idx[k++] = d;
        idx[k++] = b;
        idx[k++] = e;
        idx[k++] = d;
      }
    }
    this.geo.setIndex(new THREE.BufferAttribute(idx, 1));
    this.mesh = new THREE.Mesh(this.geo, material);
    this.mesh.receiveShadow = true;
    this.mesh.matrixAutoUpdate = false;
    scene.add(this.mesh);
    this.props = new ChunkProps(scene);
    this.index = null;
  }

  build(ci) {
    this.index = ci;
    const s0 = ci * CHUNK_LEN;
    const n = [0, 0, 0];
    let i = 0;
    for (let r = 0; r < ROWS; r++) {
      const s = s0 + r * ROW_STEP;
      const c0 = cx(s);
      const rocky = stageBlend(s, (st) => st.biome.rocky, 80);
      const snow = stageBlend(s, (st) => st.biome.snow, 80);
      for (let c = 0; c < COLS; c++, i++) {
        const d = COLS_D[c];
        const x = c0 + d;
        this.pos[i * 3] = x;
        this.pos[i * 3 + 1] = terrainH(x, s);
        this.pos[i * 3 + 2] = -s;
        terrainNormal(x, s, n);
        this.nrm[i * 3] = n[0];
        this.nrm[i * 3 + 1] = n[1];
        this.nrm[i * 3 + 2] = n[2];
        this.uv[i * 2] = d;
        this.uv[i * 2 + 1] = s;
        this.biome[i * 2] = rocky;
        this.biome[i * 2 + 1] = snow;
      }
    }
    for (const key in this.geo.attributes) this.geo.attributes[key].needsUpdate = true;
    this.geo.computeBoundingSphere();
    this.props.populate(ci, s0, CHUNK_LEN);
  }
}

export class Terrain {
  constructor(scene) {
    this.scene = scene;
    this.feet = new THREE.Vector2();
    this.material = createTerrainMaterial(this.feet);
    this.chunks = [];
    this.byIndex = new Map();
    this.behind = 1; // 身后保留的分块数
    this.maxAhead = 10;
    this.ahead = this.maxAhead; // 前方生成的分块数（雾浓时会缩短）
    this.hiRange = 3; // 前方多少个分块内用精模
    this.grassRange = 3; // 前方多少个分块内画草与野花
    for (let i = 0; i < this.behind + this.maxAhead + 1; i++) this.chunks.push(new Chunk(scene, this.material));
  }

  // 每帧调用；budget 为本帧最多新建的分块数（避免卡顿）
  // 雾越浓能看到的距离越短，远处的分块就不必生成
  // 画质档位决定精模 / 草丛的可见范围和最远生成距离
  setDetail(hiRange, grassRange, maxAhead) {
    this.hiRange = hiRange;
    this.grassRange = grassRange;
    this.maxAhead = Math.min(maxAhead, this.chunks.length - this.behind - 1);
    this.ahead = Math.min(this.ahead, this.maxAhead);
  }

  setFogDensity(d) {
    this.ahead = Math.max(6, Math.min(this.maxAhead, Math.ceil(2.0 / d / CHUNK_LEN)));
  }

  update(playerS, budget = 1) {
    const cur = Math.floor(playerS / CHUNK_LEN);
    const lo = cur - this.behind;
    const hi = cur + this.ahead;
    for (const ch of this.chunks) {
      if (ch.index !== null && (ch.index < lo || ch.index > hi)) {
        this.byIndex.delete(ch.index);
        ch.index = null;
      }
    }
    for (let ci = lo; ci <= hi && budget > 0; ci++) {
      if (this.byIndex.has(ci)) continue;
      const free = this.chunks.find((ch) => ch.index === null);
      if (!free) break;
      free.build(ci);
      this.byIndex.set(ci, free);
      budget--;
    }
    for (const ch of this.chunks) {
      ch.mesh.visible = ch.index !== null;
      if (ch.index === null) {
        ch.props.setVisible(false);
        continue;
      }
      ch.props.setNear(ch.index - cur <= this.grassRange);
      ch.props.setLod(ch.index - cur <= this.hiRange ? 0 : 1);
    }
  }

  rebuildAll(playerS) {
    for (const ch of this.chunks) ch.index = null;
    this.byIndex.clear();
    this.update(playerS, 999);
  }
}
