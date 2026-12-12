// 天空、远山、太阳光和雾，颜色随六个赛段过渡
import * as THREE from 'three';
import { STAGES, stageKeyframe, lerp } from './config.js';
import { clouds, mountains } from './panorama.js';

const DEG = Math.PI / 180;
function mixArr(a, b, t, out) {
  return out.setRGB(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t), THREE.SRGBColorSpace);
}

const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position.z = gl_Position.w * 0.9999;
}`;

const SKY_FRAG = /* glsl */ `
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform float uTime;
uniform float uCloud;
uniform float uDusk;
uniform sampler2D uRidges;
uniform sampler2D uClouds;
varying vec3 vDir;

void main() {
  vec3 d = normalize(vDir);
  vec2 angle = vec2(atan(d.x, -d.z), d.y / max(0.01, length(d.xz)));
  vec2 pixel = floor(angle * vec2(325.9493, 320.0));
  vec2 uv = (pixel + vec2(512.5,60.5)) / vec2(1024.0, 256.0);
  float t = floor(smoothstep(0.02, 0.63, angle.y) * 16.0) / 16.0;
  vec3 middle = mix(vec3(0.41, 0.84, 0.97), vec3(1.0, 0.51, 0.53), uDusk);
  vec3 col = mix(mix(uHorizon, middle, min(1.0, 3.0*t)), uTop, max(0.0, 1.5*t - 0.5));

  // 太阳、光环和落日横纹，直径约占常规竖屏宽度的六分之一。
  vec2 sun = vec2(-48.0, 96.0 - 11.0 * uDusk);
  float r = length(pixel - sun);
  col = mix(col, vec3(1.0, 0.89, 0.55), floor(max(0.0, 1.0-r/65.0) * 6.0) * 0.085);
  if (r <= 19.5) col = vec3(1.0, 0.88, 0.52);
  if (r <= 17.8 && (pixel.y >= sun.y || mod(pixel.y, 5.0) > 0.0)) col = vec3(1.0, 1.0, 0.85);

  vec4 cloud = texture2D(uClouds, uv - vec2(floor(uTime * 2.5) / 1024.0, 0.0));
  vec3 cloudTint = mix(vec3(1.0), vec3(1.0, 0.74, 0.65), uDusk);
  col = mix(col, cloud.rgb * cloudTint, cloud.a * (0.7 + uCloud*0.4));

  vec4 m = texture2D(uRidges, uv);
  vec3 ridge = m.rgb * mix(vec3(1.0), vec3(1.18, 0.72, 0.76), uDusk);
  float mist = 1.0 - smoothstep(-0.05, 0.18, angle.y);
  ridge = mix(ridge, uHorizon, mist * 0.67);
  col = mix(col, ridge, m.a);
  gl_FragColor = vec4(pow(col, vec3(2.2)), 1.0);
}`;

export class Environment {
  constructor(scene) {
    this.scene = scene;
    this.time = 0;

    this.horizon = new THREE.Color();
    scene.fog = new THREE.FogExp2(0xffffff, 0.004);

    this.sunDir = new THREE.Vector3(0, 1, 0);
    this.sunColor = new THREE.Color();
    this.skyTop = new THREE.Color();

    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    const cam = this.sun.shadow.camera;
    this.shadowHalf = 21;
    cam.left = -this.shadowHalf;
    cam.right = this.shadowHalf;
    cam.top = this.shadowHalf;
    cam.bottom = -this.shadowHalf;
    cam.near = 1;
    cam.far = 220;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.05;
    scene.add(this.sun);
    scene.add(this.sun.target);

    this.hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 0.8);
    scene.add(this.hemi);

    this.skyUniforms = {
      uTop: { value: this.skyTop },
      uHorizon: { value: this.horizon },
      uDusk: { value: 0 },
      uTime: { value: 0 },
      uCloud: { value: 0.5 },
      uClouds: { value: clouds() },
      uRidges: { value: mountains() },
    };
    this.sky = new THREE.Mesh(
      new THREE.SphereGeometry(1, 32, 16),
      new THREE.ShaderMaterial({
        uniforms: this.skyUniforms,
        vertexShader: SKY_VERT,
        fragmentShader: SKY_FRAG,
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
      })
    );
    this.sky.scale.setScalar(1500);
    this.sky.renderOrder = -10;
    this.sky.frustumCulled = false;
    scene.add(this.sky);

    this._hs = new THREE.Color();
    this._hg = new THREE.Color();
    this._lightRight = new THREE.Vector3();
    this._lightUp = new THREE.Vector3();
    this._center = new THREE.Vector3();
  }

  // s: 赛程；focus: 阴影覆盖区域的中心；camera: 主相机
  update(dt, s, focus, camera) {
    this.time += dt;
    const { a, b, t } = stageKeyframe(s);
    const A = STAGES[a].atmo;
    const B = STAGES[b].atmo;

    const elev = lerp(A.elev, B.elev, t) * DEG;
    const az = lerp(A.az, B.az, t) * DEG;
    this.sunDir.set(Math.sin(az) * Math.cos(elev), Math.sin(elev), -Math.cos(az) * Math.cos(elev));

    mixArr(A.sun, B.sun, t, this.sunColor);
    // 天空的调色在 sRGB 中进行，场景雾与灯光使用线性颜色。
    mixArr(A.top, B.top, t, this.skyTop).convertLinearToSRGB();
    mixArr(A.fog, B.fog, t, this.scene.fog.color);
    const sunI = lerp(A.sunI, B.sunI, t);

    this.horizon.copy(this.scene.fog.color).convertLinearToSRGB();
    this.scene.fog.density = lerp(A.fogD, B.fogD, t);

    this.sun.color.copy(this.sunColor);
    this.sun.intensity = sunI;
    this.hemi.color.copy(mixArr(A.hemiSky, B.hemiSky, t, this._hs));
    this.hemi.groundColor.copy(mixArr(A.hemiGround, B.hemiGround, t, this._hg));
    this.hemi.intensity = lerp(A.hemiI, B.hemiI, t);

    this.skyUniforms.uCloud.value = lerp(A.cloud, B.cloud, t);
    this.skyUniforms.uTime.value = this.time;
    this.skyUniforms.uDusk.value = Math.max(0, lerp(a, b, t) - (STAGES.length - 2));

    // 阴影相机跟随焦点，并对齐到阴影贴图的像素格，避免移动时阴影闪烁
    const texel = (this.shadowHalf * 2) / this.sun.shadow.mapSize.x;
    this._lightRight.set(0, 1, 0).cross(this.sunDir).normalize();
    this._lightUp.copy(this.sunDir).cross(this._lightRight).normalize();
    const rx = Math.round(focus.dot(this._lightRight) / texel) * texel;
    const ry = Math.round(focus.dot(this._lightUp) / texel) * texel;
    const rz = focus.dot(this.sunDir);
    this._center.set(0, 0, 0).addScaledVector(this._lightRight, rx).addScaledVector(this._lightUp, ry).addScaledVector(this.sunDir, rz);
    this.sun.target.position.copy(this._center);
    this.sun.position.copy(this._center).addScaledVector(this.sunDir, 110);

    this.sky.position.copy(camera.position);
  }

  setShadowQuality(size) {
    if (size <= 0) {
      this.sun.castShadow = false;
      return;
    }
    this.sun.castShadow = true;
    if (this.sun.shadow.mapSize.x !== size) {
      this.sun.shadow.mapSize.set(size, size);
      if (this.sun.shadow.map) {
        this.sun.shadow.map.dispose();
        this.sun.shadow.map = null;
      }
    }
  }
}
