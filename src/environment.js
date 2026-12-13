import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { MAT, ball, box, cyl, place, ring, tag } from "./lib.js";
import { createCarvedPanel } from "./carving.js";
import { frustumGeometry } from "./joglo.js";
import { createGrassField } from "./grass.js";
import { createFlowers } from "./flowers.js";
import {
  createCoconutTree, createGround, createPineTree,
  createPond, createRocks, createRoundTree, createShrub, createStonePath, createYard,
  POND_RADIUS,
} from "./landscape.js";

const FENCE_X = 22;
const FENCE_BACK = -22;
const FENCE_FRONT = 36;
const GATE_HALF_WIDTH = 3.2;
const POND = { x: -13, z: 29, r: POND_RADIUS };
const WELL = { x: 17, z: -8 };

const WALL_TOP = 1.75;
const PILASTER_STEP = 3.6;

// Kemuncak bubungan: siluet daun/api bergerigi yang diekstrusi.
let crownGeo = null;
function crownGeometry() {
  if (crownGeo) return crownGeo;
  const left = [
    [-0.42, 0], [-0.5, 0.12], [-0.44, 0.25], [-0.31, 0.24], [-0.35, 0.38], [-0.29, 0.51],
    [-0.17, 0.52], [-0.2, 0.67], [-0.12, 0.82], [-0.05, 0.95], [0, 1.06],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const half = new THREE.SplineCurve(left).getPoints(60);
  const right = half.slice(0, -1).reverse().map((v) => new THREE.Vector2(-v.x, v.y));
  const shape = new THREE.Shape([...half, ...right]);
  crownGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 4,
  });
  crownGeo.translate(0, 0, -0.04);
  return crownGeo;
}

function crown(parent, scale, x, y, z, rotY = 0) {
  const g = place(parent, new THREE.Group(), x, y, z, rotY);
  g.scale.setScalar(scale);
  const m = new THREE.Mesh(crownGeometry(), MAT.terracotta);
  m.castShadow = true;
  m.receiveShadow = true;
  g.add(m);
  const jewel = cyl(g, 0.09, 0.09, 0.16, MAT.brass, 0, 0.42, 0, 10);
  jewel.rotation.x = Math.PI / 2;
  return g;
}

function pilaster(group, x, ornate) {
  const w = 0.72;
  box(group, w + 0.14, 0.32, w + 0.14, MAT.stoneDark, x, 0.16, 0, { solid: true });
  box(group, w, WALL_TOP + 0.15 - 0.32, w, MAT.brickWall, x, (WALL_TOP + 0.15 + 0.32) / 2, 0, { solid: true });
  let y = WALL_TOP + 0.15;
  for (const [ww, h, mat] of [[w + 0.12, 0.08, MAT.sandstone], [w + 0.2, 0.1, MAT.brickWall], [w + 0.06, 0.14, MAT.brickWall], [w - 0.12, 0.1, MAT.sandstone]]) {
    box(group, ww, h, ww, mat, x, y + h / 2, 0);
    y += h;
  }
  cyl(group, 0.02, 0.2, 0.32, MAT.terracotta, x, y + 0.16, 0, 4).rotation.y = Math.PI / 4;
  if (!ornate) return;
  const pw = 0.46;
  for (const s of [-1, 1]) {
    box(group, pw + 0.1, 0.05, 0.04, MAT.sandstone, x, 1.05 + pw / 2 + 0.025, s * (w / 2 + 0.02));
    box(group, pw + 0.1, 0.05, 0.04, MAT.sandstone, x, 1.05 - pw / 2 - 0.025, s * (w / 2 + 0.02));
    for (const t of [-1, 1]) box(group, 0.05, pw, 0.04, MAT.sandstone, x + t * (pw / 2 + 0.025), 1.05, s * (w / 2 + 0.02));
    place(group, createCarvedPanel("rosette", pw), x, 1.05, s * (w / 2 + 0.004), s > 0 ? 0 : Math.PI);
  }
}

// Gabungkan mesh statis per material agar pagar/gapura tidak memakan ratusan draw call.
// Mesh solid ikut digabung hanya jika mergeSolid: tabrakan memakai AABB per mesh, jadi
// menggabung dua pilar gapura akan menutup jalan masuk.
function mergeStatic(group, mergeSolid = true) {
  const buckets = new Map();
  for (const m of group.children.filter((c) => c.isMesh && (mergeSolid || !c.userData.solid))) {
    const key = `${m.material.uuid}:${!!m.userData.solid}`;
    if (!buckets.has(key)) buckets.set(key, []);
    m.updateMatrix();
    buckets.get(key).push(m);
    group.remove(m);
  }
  for (const list of buckets.values()) {
    const geo = mergeGeometries(list.map((m) => m.geometry.applyMatrix4(m.matrix)));
    const mesh = new THREE.Mesh(geo, list[0].material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (list[0].userData.solid) mesh.userData.solid = true;
    group.add(mesh);
  }
  return group;
}

export function createFenceSegment(length = FENCE_X - GATE_HALF_WIDTH, { ornate = false } = {}) {
  const group = new THREE.Group();
  box(group, length, 0.32, 0.62, MAT.stoneDark, 0, 0.16, 0, { solid: true });
  box(group, length, WALL_TOP - 0.32, 0.44, MAT.brickWall, 0, (WALL_TOP + 0.32) / 2, 0, { solid: true });
  box(group, length, 0.07, 0.56, MAT.sandstone, 0, WALL_TOP + 0.035, 0);
  box(group, length, 0.08, 0.5, MAT.brickWall, 0, WALL_TOP + 0.11, 0);
  box(group, length, 0.06, 0.38, MAT.sandstone, 0, WALL_TOP + 0.18, 0);
  const intervals = Math.max(1, Math.round(length / PILASTER_STEP));
  // Pilar ujung tertutup separuh oleh gapura/pojok, jadi tanpa panel.
  for (let i = 0; i <= intervals; i++) pilaster(group, length * (i / intervals - 0.5), ornate && i > 0 && i < intervals);
  return mergeStatic(group);
}

function createLantern(chain = 0.4) {
  const g = tag(new THREE.Group(), "lampu");
  cyl(g, 0.012, 0.012, chain, MAT.black, 0, -chain / 2, 0, 4, { cast: false });
  let y = -chain;
  ball(g, 0.035, MAT.brass, 0, y - 0.02, 0, { detail: 1 });
  cyl(g, 0.03, 0.2, 0.16, MAT.black, 0, y - 0.11, 0, 6);
  cyl(g, 0.2, 0.2, 0.03, MAT.brass, 0, y - 0.2, 0, 6);
  const top = y - 0.215;
  const h = 0.34;
  g.userData.bulb = cyl(g, 0.14, 0.11, h, MAT.bulb, 0, top - h / 2, 0, 6, { cast: false });
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    const post = box(g, 0.022, h, 0.022, MAT.black, Math.cos(a) * 0.13, top - h / 2, Math.sin(a) * 0.13);
    post.rotation.y = -a;
  }
  y = top - h;
  cyl(g, 0.13, 0.13, 0.03, MAT.black, 0, y - 0.015, 0, 6);
  cyl(g, 0.12, 0.04, 0.1, MAT.black, 0, y - 0.08, 0, 6);
  cyl(g, 0.025, 0, 0.08, MAT.brass, 0, y - 0.17, 0, 6);
  g.userData.light = place(g, new THREE.PointLight(0xffc977, 0, 12, 2), 0, top - h / 2);
  g.userData.off = false;
  return g;
}

const GATE_PILLAR = { w: 1.3, d: 1.4, x: GATE_HALF_WIDTH - 0.65, top: 2.95 };

export function createGate() {
  const group = tag(new THREE.Group(), "gapura");
  const { w, d, x: px, top } = GATE_PILLAR;
  const inner = px - w / 2;

  for (const s of [-1, 1]) {
    const x = s * px;
    box(group, w + 0.24, 0.18, d + 0.24, MAT.stoneDark, x, 0.09, 0, { solid: true });
    box(group, w + 0.12, 0.2, d + 0.12, MAT.stone, x, 0.28, 0, { solid: true });
    box(group, w, top - 0.38, d, MAT.brickWall, x, (top + 0.38) / 2, 0, { solid: true });
    box(group, w + 0.06, 0.08, d + 0.06, MAT.sandstone, x, 0.62, 0);

    const pw = 0.56;
    const ph = pw * 3.4;
    const py = 0.75 + ph / 2 + 0.08;
    for (const f of [-1, 1]) {
      const z = f * (d / 2);
      box(group, pw + 0.16, 0.08, 0.06, MAT.sandstone, x, py + ph / 2 + 0.04, z + f * 0.03);
      box(group, pw + 0.16, 0.08, 0.06, MAT.sandstone, x, py - ph / 2 - 0.04, z + f * 0.03);
      for (const t of [-1, 1]) box(group, 0.08, ph, 0.06, MAT.sandstone, x + t * (pw / 2 + 0.04), py, z + f * 0.03);
      place(group, createCarvedPanel("pilaster", pw), x, py, z + f * 0.006, f > 0 ? 0 : Math.PI);
    }
    const rw = 0.5;
    for (const t of [-1, 1]) {
      const fx = x - s * (w / 2 + 0.03);
      box(group, 0.06, 0.06, rw + 0.12, MAT.sandstone, fx, 1.6 + t * (rw / 2 + 0.03), 0);
      box(group, 0.06, rw, 0.06, MAT.sandstone, fx, 1.6, t * (rw / 2 + 0.03));
    }
    place(group, createCarvedPanel("rosette", rw), x - s * (w / 2 + 0.006), 1.6, 0, -s * Math.PI / 2);

    let y = top;
    for (const [grow, h, mat] of [[0.08, 0.08, MAT.sandstone], [0.18, 0.1, MAT.brickWall], [0.26, 0.08, MAT.sandstone]]) {
      box(group, w + grow, h, d + grow, mat, x, y + h / 2, 0);
      y += h;
    }
  }

  const beamY = top + 0.26;
  box(group, 2 * (px + w / 2) + 0.3, 0.22, 0.5, MAT.woodDark, 0, beamY + 0.11, 0);
  const fw = 0.5;
  const span = 2 * inner;
  const frieze = new THREE.Group();
  box(frieze, span, fw, 0.06, MAT.gebyok, 0, 0, 0);
  for (const f of [-1, 1]) {
    // panel tegak 7.2 : 1 diputar mendatar
    const panel = place(frieze, createCarvedPanel("frieze", fw, MAT.gebyok), 0, 0, f * 0.032, f > 0 ? 0 : Math.PI);
    panel.rotateZ(Math.PI / 2);
    panel.scale.y = span / (fw * 7.2);
  }
  box(frieze, span, 0.06, 0.12, MAT.woodDark, 0, -fw / 2 - 0.03, 0);
  cyl(frieze, 0.07, 0.0, 0.26, MAT.woodDark, 0, -fw / 2 - 0.19, 0, 8);
  place(group, frieze, 0, beamY - fw / 2);

  const roofY = beamY + 0.22;
  const roof = place(group, new THREE.Group(), 0, roofY);
  const half = px + w / 2;
  const lower = { bx: half + 0.75, bz: d / 2 + 0.85, by: 0, tx: half + 0.15, tz: d / 2 + 0.25, ty: 0.4 };
  const upper = { bx: half + 0.3, bz: d / 2 + 0.4, by: 0.36, tx: half - 0.85, tz: 0.02, ty: 1.45 };
  for (const P of [lower, upper]) {
    const m = new THREE.Mesh(frustumGeometry(P), MAT.roof);
    m.castShadow = true;
    m.receiveShadow = true;
    roof.add(m);
  }
  ring(roof, lower.bx, lower.bz, 0.1, 0.2, -0.06, MAT.woodDark, { cast: false });
  box(roof, 2 * lower.bx, 0.12, 2 * lower.bz, MAT.woodDark, 0, -0.1, 0, { cast: false });
  box(roof, 2 * upper.tx + 0.35, 0.16, 0.22, MAT.terracotta, 0, upper.ty + 0.05, 0);
  crown(roof, 0.95, 0, upper.ty + 0.12, 0);
  for (const s of [-1, 1]) {
    crown(roof, 0.42, s * (upper.tx + 0.2), upper.ty + 0.1, 0);
    for (const t of [-1, 1]) crown(roof, 0.3, s * lower.bx, 0.02, t * lower.bz, Math.atan2(s, t));
  }

  group.userData.lamps = [];
  for (const s of [-1, 1]) {
    const lamp = place(group, createLantern(0.42), s * (inner - 0.35), roofY - 0.12, lower.bz - 0.35);
    group.userData.lamps.push(lamp);
  }
  return mergeStatic(group, false);
}

export const WELL_ROPE_TOP = 1.85;

export function createWell() {
  const group = tag(new THREE.Group(), "sumur");
  cyl(group, 0.95, 1.0, 0.85, MAT.stone, 0, 0.425, 0, 16, { solid: true });
  cyl(group, 0.78, 0.78, 0.02, MAT.black, 0, 0.86, 0, 16, { cast: false });
  for (const s of [-1, 1]) box(group, 0.12, 2.2, 0.12, MAT.woodDark, s * 0.85, 1.1, 0);
  box(group, 1.9, 0.1, 0.1, MAT.wood, 0, 1.9, 0);
  for (const s of [-1, 1]) {
    const roof = box(group, 2.2, 0.05, 0.95, MAT.roofDark, 0, 2.33, s * 0.35);
    roof.rotation.x = s * 0.55;
  }
  // Tali dan timba disimpan agar bisa dianimasikan (menimba air, tombol E).
  group.userData.rope = cyl(group, 0.01, 0.01, 0.5, MAT.black, 0, 1.6, 0, 4, { cast: false });
  group.userData.bucket = cyl(group, 0.14, 0.11, 0.22, MAT.woodLight, 0, 1.25, 0, 10);
  group.userData.bucketRest = 1.25;
  return group;
}

export function buildEnvironment(rand) {
  const g = new THREE.Group();
  g.name = "lingkungan";
  const r = (a, b) => a + (b - a) * rand();
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];

  const insideFence = (x, z, pad = 0) => Math.abs(x) < FENCE_X + pad && z > FENCE_BACK - pad && z < FENCE_FRONT + pad;
  const nearFence = (x, z) => insideFence(x, z, 1) && !insideFence(x, z, -1);
  // area yang tidak boleh ditumbuhi rumput/batu/pohon
  const keepOut = (x, z, pad = 0) =>
    (Math.abs(x) < 13.5 + pad && z > -15.5 - pad && z < 21.5 + pad) || // rumah + halaman
    (Math.abs(x) < 2 + pad && z > 20) || // jalan setapak
    Math.hypot(x - POND.x, z - POND.z) < POND.r + 0.6 + pad ||
    Math.hypot(x - WELL.x, z - WELL.z) < 1.6 + pad ||
    nearFence(x, z);

  g.add(createGround(600, 600));
  place(g, createYard(), 0, 0.015, 3);

  const pathStart = 15.7;
  const pathEnd = 35.8;
  place(g, createStonePath(rand, pathEnd - pathStart), 0, 0, (pathStart + pathEnd) / 2);

  const placeFence = (x0, z0, x1, z1, ornate = false) => {
    const len = Math.hypot(x1 - x0, z1 - z0);
    const yaw = -Math.atan2(z1 - z0, x1 - x0);
    place(g, createFenceSegment(len, { ornate }), (x0 + x1) / 2, 0, (z0 + z1) / 2, yaw);
  };
  placeFence(-FENCE_X, FENCE_BACK, FENCE_X, FENCE_BACK);
  placeFence(-FENCE_X, FENCE_BACK, -FENCE_X, FENCE_FRONT);
  placeFence(FENCE_X, FENCE_BACK, FENCE_X, FENCE_FRONT);
  placeFence(-FENCE_X, FENCE_FRONT, -GATE_HALF_WIDTH, FENCE_FRONT, true);
  placeFence(GATE_HALF_WIDTH, FENCE_FRONT, FENCE_X, FENCE_FRONT, true);
  const interactables = [];
  const gate = place(g, createGate(), 0, 0, FENCE_FRONT);
  interactables.push(gate);

  const trees = {
    round: createRoundTree,
    pine: createPineTree,
    coco: (seed) => createCoconutTree(r(0.05, 0.12), seed),
  };
  [
    [-18, -18, "round", 1.2], [-9, -19, "pine", 1], [0, -19.5, "round", 1.1], [9, -19, "pine", 1.1],
    [18, -17.5, "round", 1.2], [-18.5, -4, "coco", 1], [-18, 6, "round", 1], [18.5, 4, "coco", 1.05],
    [18, 13, "round", 1.1], [-17.5, 14.5, "coco", 0.95], [-7.5, 31.5, "round", 0.9], [9, 30, "coco", 1],
    [17, 22, "round", 1], [19, 32, "pine", 0.9], [-19, 33, "pine", 1], [-19.5, 23, "round", 0.8],
  ].forEach(([x, z, type, scale], index) => {
    const yaw = type === "pine" ? 0 : rand() * Math.PI * 2;
    const tree = trees[type](1201 + index);
    tree.scale.setScalar(scale);
    place(g, tree, x, 0, z, yaw);
    if (type === "coco") interactables.push(tag(tree, "kelapa"));
  });

  let shrubSeed = 2201;
  const bush = (x, z, size) => {
    const shrub = createShrub(size, pick([MAT.leaf, MAT.leafDark, MAT.leafLight]), shrubSeed++);
    place(g, shrub, x, 0, z, rand() * 3);
  };

  const nearSideSteps = (x, z) => x > 0 && Math.abs(z - 0.2) < 1.8;
  for (let z = -10; z <= 14; z += 2.4) {
    for (const s of [-1, 1]) if (!nearSideSteps(s, z)) bush(s * r(8.6, 9.4), z + r(-0.4, 0.4), r(0.8, 1.2));
  }
  for (let x = -20; x <= 20; x += 2.5) if (Math.abs(x) > 4) bush(x + r(-0.3, 0.3), FENCE_FRONT - 1.3, r(0.7, 1.1));
  for (let n = 0; n < 30; ) {
    const x = r(-21, 21);
    const z = r(-21, 35);
    if (keepOut(x, z, 0.8)) continue;
    bush(x, z, r(0.6, 1.3));
    n++;
  }

  const flowers = [];
  const flowerBorderStart = 22;
  const flowerSpacing = 0.45;
  for (let z = flowerBorderStart; z < 34.5; z += flowerSpacing) {
    for (const s of [-1, 1]) flowers.push([s * r(2.3, 3.4), z + r(-0.15, 0.15), "daisy"]);
  }
  for (let i = 0; i < 40; i++) {
    const a = r(0, Math.PI * 2);
    const d = r(POND.r + 0.9, POND.r + 1.8);
    flowers.push([POND.x + Math.cos(a) * d, POND.z + Math.sin(a) * d, "forget-me-not"]);
  }
  for (let i = 0; i < 30; i++) {
    const z = flowerBorderStart + (i - 0.5) * flowerSpacing;
    for (const side of [-1, 1]) {
      const drift = r(-0.065, 0.065);
      flowers.push([side * (r(2.3, 3.4) + drift), z + r(-0.06, 0.06) - drift, "rose"]);
    }
  }
  g.add(createFlowers(flowers, rand));

  interactables.push(tag(place(g, createPond(rand, POND.r), POND.x, 0, POND.z), "kolam"));
  const well = place(g, createWell(), WELL.x, 0, WELL.z);
  interactables.push(well);

  const rocks = [];
  const addRock = (x, z, s, flatness = 0.6) => rocks.push({ x, z, s, flatness });
  for (let z = 21; z < 35.5; z += 0.9) for (const s of [-1, 1]) addRock(s * r(1.4, 1.7), z + r(-0.2, 0.2), r(0.15, 0.28));
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    addRock(POND.x + Math.cos(a) * (POND.r + 0.25), POND.z + Math.sin(a) * (POND.r + 0.25), r(0.3, 0.5), 0.7);
  }
  for (let z = -11; z <= 14; z += 1.3) for (const s of [-1, 1]) if (rand() < 0.6 && !nearSideSteps(s, z)) addRock(s * r(7.7, 8.2), z, r(0.15, 0.3));
  [[-18, 19, 1.2], [18, 26, 1.0], [-19, -13, 1.4], [15, 33, 0.9], [19.5, -20, 1.1], [-4, -20, 0.9], [11, 34, 0.7]].forEach(
    ([x, z, s]) => addRock(x, z, s, 0.75),
  );
  for (let n = 0; n < 110; ) {
    const x = r(-21, 21);
    const z = r(-21, 35);
    if (keepOut(x, z, 0.5)) continue;
    addRock(x, z, r(0.12, 0.7));
    n++;
  }
  g.add(createRocks(rocks, rand));

  g.add(createGrassField(14000, rand, () => {
    let x;
    let z;
    do {
      x = r(-21.5, 21.5);
      z = r(-21.5, 35.5);
    } while (keepOut(x, z, 0.55));
    return [x, z];
  }));

  // interactables: hanya benda edukatif (bukan rumput/batu/bunga instanced)
  // agar raycast tetap ringan.
  return { group: g, interactables, well, lamps: gate.userData.lamps };
}
