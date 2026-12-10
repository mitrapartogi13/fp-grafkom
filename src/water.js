import * as THREE from "three";
import { Reflector } from "three/addons/objects/Reflector.js";

// Air kolam realistis. Teknik distorsi mengikuti artikel Codrops "Creating a
// Water-like Distortion Effect with Three.js" (2019): jejak riak digambar ke
// canvas 2D (WaterTexture), arah gerak disimpan di kanal R/G dan intensitas di
// kanal B, lalu shader menggeser UV sesuai tekstur itu. Di sini yang digeser
// adalah UV pantulan (Reflector), ditambah gelombang kecil prosedural,
// Fresnel, dan kilau matahari.

// Gelombang kecil (angin) dibuat tenang: amplitudo milimeter dan lambat.
// Dipakai bersama oleh shader (normal) dan JS (teratai yang mengapung).
const WAVES = [
  { dir: [1.0, 0.3], k: 2.1, amp: 0.004, speed: 0.6 },
  { dir: [-0.6, 1.0], k: 3.7, amp: 0.0025, speed: 0.9 },
  { dir: [0.2, -1.0], k: 6.3, amp: 0.0012, speed: 1.3 },
  { dir: [-1.0, -0.45], k: 9.1, amp: 0.0007, speed: 1.7 },
].map((w) => {
  const len = Math.hypot(...w.dir);
  return { ...w, dir: [w.dir[0] / len, w.dir[1] / len] };
});
const glsl = (n) => n.toFixed(5);
const WAVE_GLSL = WAVES.map(({ dir: [dx, dz], k, amp, speed }) => {
  const d = `vec2(${glsl(dx)}, ${glsl(dz)})`;
  return `g += ${d} * ${glsl(k * amp)} * cos(dot(${d}, p) * ${glsl(k)} + t * ${glsl(speed)});`;
}).join("\n      ");

// Tinggi dan gradien permukaan di titik dunia (x, z), sama dengan shader.
function waveAt(x, z, t, out) {
  out.h = 0; out.gx = 0; out.gz = 0;
  for (const { dir: [dx, dz], k, amp, speed } of WAVES) {
    const phase = (dx * x + dz * z) * k + t * speed;
    out.h += amp * Math.sin(phase);
    const c = amp * k * Math.cos(phase);
    out.gx += dx * c;
    out.gz += dz * c;
  }
  return out;
}

const easeOutSine = (t) => Math.sin(t * (Math.PI / 2));
const easeOutQuad = (t) => t * (2 - t);

class WaterTexture {
  constructor(size = 128) {
    this.size = size;
    this.radius = size * 0.08;
    this.maxAge = 64; // dalam satuan frame 60 fps, seperti artikel
    this.points = [];
    this.last = null;
    this.forceScale = 0.5; // riak pointer dibuat lebih halus dari artikel
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    this.ctx = canvas.getContext("2d");
    this.texture = new THREE.CanvasTexture(canvas);
    this.clear();
  }

  clear() {
    this.ctx.fillStyle = "black";
    this.ctx.fillRect(0, 0, this.size, this.size);
  }

  // x, y ternormalisasi 0..1 dalam ruang canvas (y ke bawah).
  addPoint(x, y, force = null, vx = 0, vy = 0) {
    if (force === null) {
      force = 0;
      if (this.last) {
        const dx = x - this.last.x;
        const dy = y - this.last.y;
        const d2 = dx * dx + dy * dy;
        const d = Math.sqrt(d2) || 1;
        vx = dx / d;
        vy = dy / d;
        force = Math.min(d2 * 10000, 1) * this.forceScale;
      }
      this.last = { x, y };
    }
    this.points.push({ x, y, age: 0, force, vx, vy });
  }

  update(frames) {
    this.clear();
    const agePart = 1 / this.maxAge;
    for (const p of this.points) {
      const slowAsOlder = 1 - p.age / this.maxAge;
      const force = p.force * agePart * slowAsOlder * frames;
      p.x += p.vx * force;
      p.y += p.vy * force;
      p.age += frames;
    }
    this.points = this.points.filter((p) => p.age <= this.maxAge);
    for (const p of this.points) this.drawPoint(p);
    this.texture.needsUpdate = true;
  }

  drawPoint(p) {
    const ctx = this.ctx;
    const grow = this.maxAge * 0.3;
    let intensity = p.age < grow
      ? easeOutSine(p.age / grow)
      : easeOutQuad(1 - (p.age - grow) / (this.maxAge * 0.7));
    intensity *= p.force;
    const r = ((p.vx + 1) / 2) * 255;
    const g = ((p.vy + 1) / 2) * 255;
    const b = intensity * 255;
    // Lingkaran digambar di luar canvas; yang terlihat hanya bayangan blur-nya.
    const offset = this.size * 5;
    ctx.shadowOffsetX = offset;
    ctx.shadowOffsetY = offset;
    ctx.shadowBlur = this.radius;
    ctx.shadowColor = `rgba(${r},${g},${b},${0.2 * intensity})`;
    ctx.beginPath();
    ctx.fillStyle = "rgba(255,0,0,1)";
    ctx.arc(p.x * this.size - offset, p.y * this.size - offset, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

const WaterShader = {
  name: "PondWaterShader",
  uniforms: THREE.UniformsUtils.merge([
    THREE.UniformsLib.fog,
    {
      color: { value: null },
      tDiffuse: { value: null },
      textureMatrix: { value: null },
      tRipple: { value: null },
      uTime: { value: 0 },
      uLight: { value: 1 },
      uDeep: { value: new THREE.Color(0x0d3a40) },
      uShallow: { value: new THREE.Color(0x3f7a6a) },
      uSunDir: { value: new THREE.Vector3(0.5, 0.8, 0.4) },
      uSunColor: { value: new THREE.Color(0xffffff) },
    },
  ]),
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 vRefl;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    #include <common>
    #include <fog_pars_vertex>
    #include <logdepthbuf_pars_vertex>
    void main() {
      vUv = uv;
      vRefl = textureMatrix * vec4(position, 1.0);
      vec4 worldPos = modelMatrix * vec4(position, 1.0);
      vWorldPos = worldPos.xyz;
      vec4 mvPosition = viewMatrix * worldPos;
      gl_Position = projectionMatrix * mvPosition;
      #include <logdepthbuf_vertex>
      #include <fog_vertex>
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform sampler2D tRipple;
    uniform float uTime;
    uniform float uLight;
    uniform vec3 uDeep;
    uniform vec3 uShallow;
    uniform vec3 uSunDir;
    uniform vec3 uSunColor;
    varying vec4 vRefl;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    #include <common>
    #include <fog_pars_fragment>
    #include <logdepthbuf_pars_fragment>

    // Gradien (d/dx, d/dz) dari jumlah gelombang sinus kecil (angin di permukaan).
    vec2 waveGrad(vec2 p, float t) {
      vec2 g = vec2(0.0);
      ${WAVE_GLSL}
      return g;
    }

    void main() {
      #include <logdepthbuf_fragment>

      // Dekode WaterTexture seperti artikel: arah dari R/G, intensitas dari B.
      vec4 rip = texture2D(tRipple, vUv);
      vec2 ripDir = -(rip.rg * 2.0 - 1.0);
      float ripI = rip.b;
      // canvas: y ke bawah = -v; v lokal lingkaran = -z dunia
      vec2 ripWorld = vec2(ripDir.x, ripDir.y) * ripI;

      vec2 g = waveGrad(vWorldPos.xz, uTime);
      vec3 n = normalize(vec3(-g.x + ripWorld.x * 0.8, 1.0, -g.y + ripWorld.y * 0.8));

      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      float ndv = max(dot(n, viewDir), 0.0);
      float fresnel = mix(0.25, 1.0, pow(1.0 - ndv, 3.0));

      // Distorsi UV pantulan (inti teknik artikel, maxAmplitude 0.2).
      vec4 rc = vRefl;
      vec2 distort = n.xz * 0.35 + vec2(ripDir.x, -ripDir.y) * ripI * 0.1;
      rc.xy += distort * rc.w * 0.15;
      vec3 refl = texture2DProj(tDiffuse, rc).rgb;

      // Badan air: lebih gelap di tengah (dalam), lebih hijau di tepi (dangkal).
      float edge = smoothstep(0.55, 1.0, length(vUv - 0.5) * 2.0);
      vec3 body = mix(uDeep, uShallow, edge) * color * uLight;

      vec3 col = mix(body, refl, fresnel);

      vec3 h = normalize(normalize(uSunDir) + viewDir);
      float spec = pow(max(dot(n, h), 0.0), 220.0);
      col += uSunColor * spec * 1.5;
      col += vec3(0.03) * ripI * uLight;

      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`,
};

// Posisi pointer per elemen canvas renderer (dipasang sekali per elemen).
const pointers = new WeakMap();
function pointerOf(dom) {
  let state = pointers.get(dom);
  if (state) return state;
  state = { ndc: new THREE.Vector2(), inside: false };
  dom.addEventListener("pointermove", (e) => {
    const r = dom.getBoundingClientRect();
    state.ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    state.inside = true;
  });
  dom.addEventListener("pointerleave", () => (state.inside = false));
  pointers.set(dom, state);
  return state;
}

// Matahari = DirectionalLight paling terang di scene (di-cache per scene).
const suns = new WeakMap();
function sunOf(scene) {
  if (!suns.has(scene)) {
    let best = null;
    scene.traverse((o) => {
      if (o.isDirectionalLight && (!best || o.intensity > best.intensity)) best = o;
    });
    suns.set(scene, best);
  }
  return suns.get(scene);
}

const _raycaster = new THREE.Raycaster();
const _plane = new THREE.Plane();
const _hit = new THREE.Vector3();
const _normal = new THREE.Vector3();
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _bg = new THREE.Color();
const CENTER = new THREE.Vector2(0, 0);

const _wave = { h: 0, gx: 0, gz: 0 };
const _p = new THREE.Vector3();

// floaters: objek (mis. teratai) satu induk dengan air yang ikut naik-turun
// dan miring mengikuti gelombang yang sama dengan shader.
export function createRealisticWater(radius, floaters = []) {
  const geometry = new THREE.CircleGeometry(radius, 64);
  const mesh = new Reflector(geometry, {
    shader: WaterShader,
    textureWidth: 512,
    textureHeight: 512,
    clipBias: 0.003,
    color: 0xffffff,
  });
  mesh.material.fog = true;
  mesh.rotation.x = -Math.PI / 2;

  const ripples = new WaterTexture(128);
  const u = mesh.material.uniforms;
  u.tRipple.value = ripples.texture;

  let lastTime = performance.now();
  let nextDrop = 0;
  let elapsed = 0;
  const reflect = mesh.onBeforeRender;

  mesh.onBeforeRender = function (renderer, scene, camera, ...rest) {
    const now = performance.now();
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;
    if (dt > 0) {
      elapsed += dt;

      // Riak dari pointer (atau crosshair saat mode jalan) yang mengenai air.
      const dom = renderer.domElement;
      const pointer = pointerOf(dom);
      const locked = document.pointerLockElement === dom;
      let onWater = false;
      if (pointer.inside || locked) {
        _raycaster.setFromCamera(locked ? CENTER : pointer.ndc, camera);
        _normal.set(0, 1, 0);
        _plane.setFromNormalAndCoplanarPoint(_normal, mesh.getWorldPosition(_a));
        if (_raycaster.ray.intersectPlane(_plane, _hit)) {
          mesh.worldToLocal(_hit);
          if (Math.hypot(_hit.x, _hit.y) < radius) {
            onWater = true;
            ripples.addPoint(_hit.x / (2 * radius) + 0.5, 1 - (_hit.y / (2 * radius) + 0.5));
          }
        }
      }
      if (!onWater) ripples.last = null;

      // Tetesan kecil acak supaya permukaan tetap hidup tanpa interaksi.
      if (elapsed > nextDrop) {
        nextDrop = elapsed + 2 + Math.random() * 3;
        const a = Math.random() * Math.PI * 2;
        const d = Math.sqrt(Math.random()) * 0.42;
        const dir = Math.random() * Math.PI * 2;
        ripples.addPoint(0.5 + Math.cos(a) * d, 0.5 + Math.sin(a) * d, 0.1 + Math.random() * 0.12, Math.cos(dir), Math.sin(dir));
      }

      for (const f of floaters) {
        const base = (f.userData.float ??= { y: f.position.y, yaw: f.rotation.y, seed: Math.random() * 10 });
        f.getWorldPosition(_p);
        waveAt(_p.x, _p.z, elapsed, _wave);
        f.position.y = base.y + _wave.h * 2;
        f.rotation.set(_wave.gz * 2, base.yaw + Math.sin(elapsed * 0.15 + base.seed) * 0.04, -_wave.gx * 2);
      }

      ripples.update(dt * 60);
      u.uTime.value = elapsed;

      // Terang badan air mengikuti langit (siang/malam).
      if (scene.background?.isColor) {
        const bg = _bg.copy(scene.background);
        u.uLight.value = THREE.MathUtils.clamp((0.2126 * bg.r + 0.7152 * bg.g + 0.0722 * bg.b) * 1.8, 0.06, 1);
      }
      const sun = sunOf(scene);
      if (sun) {
        u.uSunDir.value.subVectors(sun.getWorldPosition(_a), sun.target.getWorldPosition(_b)).normalize();
        u.uSunColor.value.copy(sun.color).multiplyScalar(sun.intensity / 2.6);
      }
    }
    reflect.call(this, renderer, scene, camera, ...rest);
  };

  const group = new THREE.Group();
  group.add(mesh);
  return group;
}
