import * as THREE from "three";
import { MAT, cyl, place, rng } from "./lib.js";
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

export function createSteppingStone() {
  const group = new THREE.Group();
  cyl(group, 0.42, 0.46, 0.08, MAT.stone, 0, 0.04, 0, 7, { cast: false });
  return group;
}

export function createStonePath(rand = rng(2026), length = 20.1) {
  const group = new THREE.Group();
  for (let distance = 0; distance < length; distance += 0.72) {
    const x = range(rand, -0.12, 0.12);
    place(group, createSteppingStone(), x, 0, distance - length / 2, rand() * 3);
  }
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
