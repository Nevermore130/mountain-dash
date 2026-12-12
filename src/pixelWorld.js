// 世界用固定大小的像素，HUD 保留屏幕分辨率。世界颜色用线性空间合成，最后统一转 sRGB。
import * as THREE from 'three';

export class PixelWorld {
  constructor(hud) {
    this.target = new THREE.WebGLRenderTarget(1, 1, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      generateMipmaps: false,
    });
    this.texel = new THREE.Vector2();
    // 直接作为 HUD 的不透明底图，不额外创建场景或拷贝画布。
    const backdrop = new THREE.Mesh(
      hud.quad,
      new THREE.ShaderMaterial({
        depthWrite: false,
        depthTest: false,
        uniforms: { world: { value: this.target.texture }, texel: { value: this.texel } },
        vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
        }`,
        fragmentShader: `
        uniform sampler2D world;
        uniform vec2 texel;
        varying vec2 vUv;
        void main() {
          vec4 p = texture2D(world, vUv);
          // 跑者在不透明通道写入 alpha=0，当作剪影。仅在外侧描一格深靛色。
          vec2 dx = vec2(texel.x, 0.0), dy = vec2(0.0, texel.y);
          float sides = min(texture2D(world, vUv-dx).a, texture2D(world, vUv+dx).a);
          sides = min(sides, min(texture2D(world, vUv-dy).a, texture2D(world, vUv+dy).a));
          vec3 c = linearToOutputTexel(vec4(p.rgb, 1.0)).rgb;
          if (p.a > 0.55 && sides < 0.45) c = vec3(0.095, 0.086, 0.18);
          gl_FragColor = vec4(floor(c * 31.0 + 0.5) / 31.0, 1.0);
        }`,
      })
    );
    backdrop.frustumCulled = false;
    backdrop.renderOrder = -2;
    hud.scene.add(backdrop);
  }

  resize(width, height) {
    const scale = Math.min(195 / width, 448 / height);
    const w = Math.max(1, Math.round(width * scale));
    const h = Math.max(1, Math.round(height * scale));
    this.target.setSize(w, h);
    this.texel.set(1 / w, 1 / h);
  }
}
