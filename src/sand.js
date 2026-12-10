import * as THREE from "three";

// Pasir halaman. Ide dari generator gurun berbasis Perlin noise: variasi warna
// pasir dari noise (gelap/terang/bayangan/sorotan), normal map prosedural
// berisi riak angin + butiran + variasi sedang, dan sorotan/bayangan riak.
// Bukit pasir (dune) tidak dipakai karena halaman harus datar (rumah,
// tabrakan). Semua tekstur dibuat tileable agar bisa diulang tanpa sambungan.

const TILE = 4; // 1 ulangan tekstur = 4 m
const TEX_SIZE = 512;
const WIND = Math.PI * 0.25;

// Perlin 2D dengan periode (kisi dibungkus) -> tileable.
class PerlinNoise {
  constructor(seed) {
    const p = Array.from({ length: 256 }, (_, i) => i);
    let s = seed >>> 0;
    for (let i = 255; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const j = s % (i + 1);
      [p[i], p[j]] = [p[j], p[i]];
    }
    this.perm = [...p, ...p];
  }

  fade(t) {
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  grad(hash, x, y) {
    const h = hash & 7;
    const u = h < 4 ? x : y;
    const v = h < 4 ? y : x;
    return ((h & 1) ? -u : u) + ((h & 2) ? -2 * v : 2 * v) * 0.5;
  }

  // Hasil kira-kira -1..1; period = jumlah sel sebelum berulang.
  noise(x, y, period = 256) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const X0 = ((xi % period) + period) % period, Y0 = ((yi % period) + period) % period;
    const X1 = (X0 + 1) % period, Y1 = (Y0 + 1) % period;
    const P = this.perm;
    const h = (X, Y) => P[P[X & 255] + (Y & 255)];
    const u = this.fade(xf), v = this.fade(yf);
    const a = this.grad(h(X0, Y0), xf, yf);
    const b = this.grad(h(X1, Y0), xf - 1, yf);
    const c = this.grad(h(X0, Y1), xf, yf - 1);
    const d = this.grad(h(X1, Y1), xf - 1, yf - 1);
    return (a + (b - a) * u) + ((c + (d - c) * u) - (a + (b - a) * u)) * v;
  }

  fbm(x, y, period, octaves = 4) {
    let sum = 0, amp = 0.5, f = 1;
    for (let i = 0; i < octaves; i++) {
      sum += this.noise(x * f, y * f, period * f) * amp;
      f *= 2;
      amp *= 0.5;
    }
    return sum;
  }
}

const rippleNoise = new PerlinNoise(400);
const grainNoise = new PerlinNoise(500);
const detailNoise = new PerlinNoise(200);
const colorNoise = new PerlinNoise(300);

// Tinggi mikro per texel (u, v dalam 0..1, tileable).
function microHeight(u, v) {
  // Riak angin: gelombang miring (koefisien bulat agar tileable) yang
  // dibengkokkan noise, bentuknya asimetris (lereng landai, punggung tajam).
  const warp = rippleNoise.fbm(u * 3, v * 3, 3, 3) * 2.2;
  const phase = (u * 14 + v * 6) + warp;
  const saw = phase - Math.floor(phase);
  const ripple = Math.pow(saw, 1.6) - 0.4;
  const rippleMask = 0.55 + 0.45 * detailNoise.fbm(u * 2, v * 2, 2, 2);
  const grains = grainNoise.noise(u * 128, v * 128, 128) * 0.25;
  const medium = detailNoise.fbm(u * 8, v * 8, 8, 3) * 0.6;
  return { h: ripple * 0.9 * rippleMask + grains + medium, ripple: ripple * rippleMask };
}

function sandTextures() {
  const N = TEX_SIZE;
  const H = new Float32Array(N * N);
  const R = new Float32Array(N * N);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const { h, ripple } = microHeight(x / N, y / N);
      H[y * N + x] = h;
      R[y * N + x] = ripple;
    }
  }
  const normal = new Uint8Array(N * N * 4);
  const color = new Uint8Array(N * N * 4);
  const strength = 6;
  let s = 12345;
  const rand = () => ((s = (Math.imul(s, 1103515245) + 12345) >>> 0) / 4294967296);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const at = (xx, yy) => H[((yy + N) % N) * N + ((xx + N) % N)];
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      const len = Math.hypot(dx, dy, 1);
      const i = (y * N + x) * 4;
      normal[i] = (-dx / len * 0.5 + 0.5) * 255;
      normal[i + 1] = (-dy / len * 0.5 + 0.5) * 255;
      normal[i + 2] = (1 / len * 0.5 + 0.5) * 255;
      normal[i + 3] = 255;

      // Albedo: puncak riak sedikit terang, lembah sedikit gelap, butiran
      // gelap/terang acak, dan sesekali kerikil kecil.
      let c = 0.92 + R[y * N + x] * 0.12 + grainNoise.noise(x / N * 256, y / N * 256, 256) * 0.06;
      const r = rand();
      if (r < 0.04) c *= 0.72;
      else if (r > 0.97) c *= 1.12;
      if (r > 0.9993) c *= 0.55;
      const v = Math.max(0, Math.min(255, c * 235));
      color[i] = v;
      color[i + 1] = v * 0.985;
      color[i + 2] = v * 0.96;
      color[i + 3] = 255;
    }
  }
  const wrap = (tex) => {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  };
  const map = wrap(new THREE.DataTexture(color, N, N, THREE.RGBAFormat));
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, normalMap: wrap(new THREE.DataTexture(normal, N, N, THREE.RGBAFormat)) };
}

const SAND_COLORS = [
  new THREE.Color(0xcdb88d), // dasar (warna halaman semula)
  new THREE.Color(0xbba57a), // sedikit gelap
  new THREE.Color(0xdac7a0), // sedikit terang
  new THREE.Color(0xa38e68), // area bayangan / tanah
  new THREE.Color(0xe4d4b0), // sorotan
];

let textures = null;

export function createSandYard(width = 27, depth = 37) {
  textures ??= sandTextures();
  const M = 1; // margin agar tepi bergerigi berada di sekitar batas semula
  const W = width + 2 * M, D = depth + 2 * M;
  const geometry = new THREE.PlaneGeometry(W, D, Math.round(W * 4), Math.round(D * 4));
  geometry.rotateX(-Math.PI / 2);
  const pos = geometry.getAttribute("position");
  const colors = new Float32Array(pos.count * 3);
  const edge = new Float32Array(pos.count);
  const c = new THREE.Color();
  const cosW = Math.cos(WIND), sinW = Math.sin(WIND);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    c.copy(SAND_COLORS[0]);
    // Bercak besar terang/gelap.
    const n = colorNoise.fbm(x * 0.12, z * 0.12, 256, 4);
    if (n > 0) c.lerp(SAND_COLORS[2], Math.min(1, n * 1.6));
    else c.lerp(SAND_COLORS[1], Math.min(1, -n * 1.6));
    // Alur angin skala sedang (searah angin, memanjang).
    const ax = x * cosW + z * sinW, az = -x * sinW + z * cosW;
    const streak = rippleNoise.noise(ax * 0.25, az * 1.2);
    if (streak > 0.25) c.lerp(SAND_COLORS[4], (streak - 0.25) * 0.5);
    else if (streak < -0.25) c.lerp(SAND_COLORS[3], (-streak - 0.25) * 0.4);
    // Tepi halaman lebih gelap (bercampur tanah) dan tidak lurus.
    const d = Math.min(width / 2 - Math.abs(x), depth / 2 - Math.abs(z));
    const ragged = 0.55 + detailNoise.fbm(x * 0.6, z * 0.6, 256, 3) * 1.1;
    c.lerp(SAND_COLORS[3], Math.max(0, 1 - d / 1.2) * 0.5);
    edge[i] = d + 0.55 - ragged;
    c.toArray(colors, i * 3);
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute("sandEdge", new THREE.BufferAttribute(edge, 1));
  // UV dalam meter / TILE agar butiran berukuran sama di mana pun.
  const uv = geometry.getAttribute("uv");
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * W / TILE, uv.getY(i) * D / TILE);

  const material = new THREE.MeshLambertMaterial({
    vertexColors: true,
    map: textures.map,
    normalMap: textures.normalMap,
    normalScale: new THREE.Vector2(0.9, 0.9),
  });
  // Tepi bergerigi: buang fragmen di luar batas noise (tanpa transparansi,
  // jadi tidak ada masalah urutan render dengan rumput).
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nattribute float sandEdge;\nvarying float vSandEdge;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvSandEdge = sandEdge;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying float vSandEdge;")
      .replace("void main() {", "void main() {\nif (vSandEdge < 0.0) discard;");
  };

  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  const group = new THREE.Group();
  group.add(mesh);
  return group;
}
