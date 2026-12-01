import * as THREE from "three";
import { MAT, ball, cyl, place, rng } from "./lib.js";

export { createCoconutTree, createPineTree, createRoundTree, createShrub } from "./trees.js";
export { createGrass } from "./grass.js";

export const POND_RADIUS = 3.2;
const FLOWER_COLORS = [0xe0403a, 0xf2c230, 0xf5f0e6, 0xe57bb0, 0xf08a2c];
const ROCK_COLORS = [0x9d9a90, 0x85837a, 0xaaa69a, 0x77756d];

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
  return horizontalSurface(new THREE.PlaneGeometry(27, 37), MAT.yard);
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

export function createFlowers(positions = [[0, 0]], rand = rng(2026)) {
  const group = new THREE.Group();
  const stems = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.36, 3).translate(0, 0.18, 0), MAT.leafDark, positions.length);
  const heads = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.09, 0), MAT.instanceFlat, positions.length);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  positions.forEach(([x, z], i) => {
    const height = range(rand, 0.8, 1.3);
    dummy.position.set(x, 0, z);
    dummy.scale.set(1, height, 1);
    dummy.updateMatrix();
    stems.setMatrixAt(i, dummy.matrix);
    dummy.position.y = 0.36 * height;
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    heads.setMatrixAt(i, dummy.matrix);
    heads.setColorAt(i, color.setHex(pick(rand, FLOWER_COLORS)));
  });
  group.add(stems, heads);
  return group;
}

export function createWater(radius = POND_RADIUS) {
  return horizontalSurface(new THREE.CircleGeometry(radius, 28), MAT.water);
}

export function createLotus(bloom = true) {
  const group = new THREE.Group();
  cyl(group, 0.35, 0.35, 0.02, MAT.leafLight, 0, 0.01, 0, 10, { cast: false });
  if (bloom) ball(group, 0.12, MAT.lotus, 0.1, 0.1, 0);
  return group;
}

export function createPond(rand = rng(2026), radius = POND_RADIUS) {
  const group = new THREE.Group();
  place(group, createWater(radius), 0, 0.03);
  for (let i = 0; i < 6; i++) {
    const angle = range(rand, 0, Math.PI * 2);
    const distance = range(rand, 0.4, radius - 0.6);
    place(group, createLotus(i % 2 === 0), Math.cos(angle) * distance, 0.04, Math.sin(angle) * distance);
  }
  return group;
}

export function createRocks(rocks = [{ x: 0, z: 0, s: 1, flatness: 0.6 }], rand = rng(2026)) {
  const mesh = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), MAT.instanceFlat, rocks.length);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  rocks.forEach(({ x, z, s, flatness }, i) => {
    dummy.position.set(x, s * flatness * 0.35, z);
    dummy.rotation.set(rand() * 3, rand() * 6, rand() * 3);
    dummy.scale.set(s * range(rand, 0.8, 1.3), s * flatness, s * range(rand, 0.8, 1.2));
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    mesh.setColorAt(i, color.setHex(pick(rand, ROCK_COLORS)));
  });
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
