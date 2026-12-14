import * as THREE from "three";
import { MAT, place, rng } from "./lib.js";
import { createRealisticWater } from "./water.js";
import { createWaterLily } from "./flowers.js";
import { STONE_VARIANTS, stoneMaterial } from "./stone.js";
import { createSandYard } from "./sand.js";

export { createCoconutTree, createPineTree, createRoundTree, createShrub } from "./trees.js";
export { createGrass } from "./grass.js";
export { createFlowers } from "./flowers.js";

export const POND_RADIUS = 3.2;
const ROCK_TINTS = [0xffffff, 0xe4e2dc, 0xf4efe4, 0xd2d4d0];

const range = (rand, min, max) => min + (max - min) * rand();
const pick = (rand, values) => values[Math.floor(rand() * values.length)];

function horizontalSurface(geometry, material) {
  const group = new THREE.Group();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.receiveShadow = true;
  group.add(mesh);
  return group;
}

export function createGround(width = 10, depth = 10) {
  const geometry = new THREE.PlaneGeometry(width, depth);
  const uv = geometry.getAttribute("uv");
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) * width / 3.5, uv.getY(i) * depth / 3.5);
  }
  return horizontalSurface(geometry, MAT.grass);
}

export function createYard() {
  return createSandYard(27, 37);
}

// Batu pijakan pipih: garis tepi tak beraturan, permukaan sedikit cembung dengan
// tepi tumpul, dan bagian bawah terbenam di tanah. Sekitar 70 segitiga per batu.
function flatStoneGeometry(seed) {
  const rand = rng(500 + seed);
  const N = 14;
  const outline = [];
  const phase = rand() * 6;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const r = 1 + 0.12 * Math.sin(2 * a + phase) + 0.08 * Math.sin(3 * a + phase * 2) + (rand() - 0.5) * 0.12;
    outline.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  // cincin: [skala garis tepi, tinggi]; dari puncak ke tepi lalu ke dalam tanah
  const rings = [[0.55, 1], [0.88, 0.86], [1, 0.45], [1.03, -0.6]];
  const pos = [0, 1.04, 0];
  for (const [k, h] of rings) {
    for (const [x, z] of outline) pos.push(x * k, h * (0.94 + rand() * 0.1), z * k);
  }
  const idx = [];
  for (let i = 0; i < N; i++) idx.push(0, 1 + ((i + 1) % N), 1 + i);
  for (let r = 0; r + 1 < rings.length; r++) {
    for (let i = 0; i < N; i++) {
      const a = 1 + r * N + i;
      const b = 1 + r * N + ((i + 1) % N);
      idx.push(a, b, b + N, a, b + N, a + N);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}
const FLAT_STONES = [0, 1, 2, 3].map(flatStoneGeometry);
const PEBBLE = new THREE.IcosahedronGeometry(1, 0);
const PATH_TINTS = [0xffffff, 0xe8e4da, 0xf2ece0, 0xd8d6d0, 0xc9c4b8];

// stones: [{ x, z, r, rot }] dalam koordinat grup; tinggi permukaan +- 4 cm.
function placeStones(group, stones, rand) {
  const batches = FLAT_STONES.map(() => []);
  stones.forEach((st, i) => batches[i % batches.length].push(st));
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  batches.forEach((batch, v) => {
    if (!batch.length) return;
    const mesh = new THREE.InstancedMesh(FLAT_STONES[v], stoneMaterial, batch.length);
    batch.forEach(({ x, z, r, rot }, i) => {
      dummy.position.set(x, 0, z);
      dummy.rotation.set((rand() - 0.5) * 0.05, rot, (rand() - 0.5) * 0.05);
      dummy.scale.set(r * range(rand, 0.9, 1.1), range(rand, 0.035, 0.05), r * range(rand, 0.75, 0.95));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, color.setHex(pick(rand, PATH_TINTS)));
    });
    mesh.castShadow = false;
    mesh.receiveShadow = true;
    group.add(mesh);
  });
}

export function createSteppingStone(rand = rng(7)) {
  const group = new THREE.Group();
  placeStones(group, [{ x: 0, z: 0, r: 0.3, rot: 0 }], rand);
  return group;
}

// Jalan batu pijakan: batu alam berukuran dan berbentuk acak, berselang-seling
// kiri-kanan dengan celah selangkah, kadang dengan batu kecil pendamping, dan
// kerikil di sela-selanya.
export function createStonePath(rand = rng(2026), length = 20.1) {
  const group = new THREE.Group();
  const stones = [];
  let z = -length / 2 + 0.3;
  let side = 1;
  while (z < length / 2 - 0.2) {
    const r = range(rand, 0.24, 0.32);
    const x = side * range(rand, 0.06, 0.18);
    stones.push({ x, z, r, rot: rand() * Math.PI * 2 });
    if (rand() < 0.3) {
      const rs = range(rand, 0.1, 0.15);
      stones.push({ x: x - side * (r + rs + 0.05), z: z + range(rand, -0.1, 0.1), r: rs, rot: rand() * 6 });
    }
    side = -side;
    z += r * 1.6 + range(rand, 0.12, 0.22);
  }
  placeStones(group, stones, rand);

  const count = Math.round(length * 9);
  const pebbles = new THREE.InstancedMesh(PEBBLE, stoneMaterial, count);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const s = range(rand, 0.018, 0.04);
    dummy.position.set(range(rand, -0.65, 0.65), s * 0.2, range(rand, -length / 2, length / 2));
    dummy.rotation.set(rand() * 6, rand() * 6, rand() * 6);
    dummy.scale.set(s * range(rand, 1, 1.6), s * 0.6, s);
    dummy.updateMatrix();
    pebbles.setMatrixAt(i, dummy.matrix);
    pebbles.setColorAt(i, color.setHex(pick(rand, PATH_TINTS)));
  }
  pebbles.receiveShadow = true;
  group.add(pebbles);
  return group;
}

export function createWater(radius = POND_RADIUS, floaters = []) {
  return createRealisticWater(radius, floaters);
}

export function createLotus(bloom = true) {
  return createWaterLily(bloom);
}

export function createPond(rand = rng(2026), radius = POND_RADIUS) {
  const group = new THREE.Group();
  const lilies = [];
  place(group, createWater(radius, lilies), 0, 0.03);
  for (let i = 0; i < 6; i++) {
    const angle = range(rand, 0, Math.PI * 2);
    const distance = range(rand, 0.4, radius - 0.6);
    const lily = createLotus(i % 2 === 0);
    lily.scale.setScalar(range(rand, 0.85, 1.15));
    lilies.push(place(group, lily, Math.cos(angle) * distance, 0.034, Math.sin(angle) * distance, rand() * Math.PI * 2));
  }
  return group;
}

export function createRocks(rocks = [{ x: 0, z: 0, s: 1, flatness: 0.6 }], rand = rng(2026)) {
  // Batu realistis (lihat stone.js): 4 varian bentuk, masing-masing satu InstancedMesh.
  const group = new THREE.Group();
  const batches = STONE_VARIANTS.map(() => []);
  rocks.forEach((rock, i) => batches[i % batches.length].push(rock));
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  batches.forEach((batch, v) => {
    if (!batch.length) return;
    const mesh = new THREE.InstancedMesh(STONE_VARIANTS[v], stoneMaterial, batch.length);
    batch.forEach(({ x, z, s, flatness }, i) => {
      dummy.position.set(x, s * flatness * 0.3, z);
      dummy.rotation.set((rand() - 0.5) * 0.6, rand() * 6, (rand() - 0.5) * 0.6);
      dummy.scale.set(s * range(rand, 0.9, 1.35), s * flatness, s * range(rand, 0.9, 1.25));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, color.setHex(pick(rand, ROCK_TINTS)));
    });
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  });
  return group;
}
