// Tata ruang dari sumbu +z (depan): pendopo, pringgitan, dalem, lalu senthong.
import * as THREE from "three";
import { MAT, box, cyl, ball, beam, ring, place, tag } from "./lib.js";
import { createCarvedSkin, createCarvedUmpak } from "./carving.js";
import {
  createBed, createCupboard, createDiningSet, createGamelan,
  createKelir, createLesehan, createStatue,
} from "./furniture.js";
import { createPeti, furnishDalem } from "./interior.js";
import { addRoofTiles } from "./roof-tiles.js";
import { applyPlanarUV, TEGEL_TILE } from "./textures.js";

export const FLOOR_Y = 0.6;
export const PENDOPO_Z = 8;
export const DALEM_Z = -6;
export const PENDOPO_FRAME = { hx: 5.5, hz: 5.5 };
export const DALEM_FRAME = { hx: 6.5, hz: 5 };

const GURU_HEIGHT = 4.3;
const EAVE_HEIGHT = 2.7;
const ENTRY_WIDTH = 2.2;
const ENTRY_HEIGHT = 2.5;
const SENTHONG_DEPTH = 2.6;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = THREE.MathUtils.lerp;

// b = alas (bx, bz, by), t = puncak (tx, tz, ty). tz ~ 0 menghasilkan bubungan.
export function frustumGeometry({ bx, bz, by, tx, tz, ty }) {
  const B = [[-bx, by, bz], [bx, by, bz], [bx, by, -bz], [-bx, by, -bz]];
  const T = [[-tx, ty, tz], [tx, ty, tz], [tx, ty, -tz], [-tx, ty, -tz]];
  const pos = [];
  const uv = [];
  const k = 1 / 1.2; // 1 ulangan tekstur genteng = 1.2 m
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    const face = [B[i], B[j], T[j], B[i], T[j], T[i]].map((p) => V(...p));
    // UV: u searah tepi atap (horizontal), v naik searah kemiringan atap
    const o = face[0];
    const e = face[1].clone().sub(o).normalize();
    const n = face[1].clone().sub(o).cross(face[2].clone().sub(o)).normalize();
    const s = n.clone().cross(e);
    if (s.y < 0) s.negate();
    for (const p of face) {
      pos.push(p.x, p.y, p.z);
      const d = p.clone().sub(o);
      uv.push(d.dot(e) * k, d.dot(s) * k);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  return geo;
}

function roofTier(parent, P) {
  const mesh = new THREE.Mesh(frustumGeometry(P), MAT.roof);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  addRoofTiles(parent, P, Math.round(P.bx * 100 + P.ty * 10));
  ring(parent, P.bx, P.bz, 0.1, 0.22, P.by - 0.06, MAT.woodDark, { cast: false });
  const rafter = (a, b) => beam(parent, a, b, 0.07, MAT.woodDark, { cast: false });
  const dy = 0.09;
  for (const s of [1, -1]) {
    const nx = Math.round((2 * P.bx) / 0.6);
    for (let i = 0; i <= nx; i++) {
      const k = i / nx;
      rafter(V(lerp(-P.tx, P.tx, k), P.ty - dy, s * P.tz), V(lerp(-P.bx, P.bx, k), P.by - dy, s * P.bz));
    }
    const nz = Math.round((2 * P.bz) / 0.6);
    for (let i = 1; i < nz; i++) {
      const k = i / nz;
      rafter(V(s * P.tx, P.ty - dy, lerp(-P.tz, P.tz, k)), V(s * P.bx, P.by - dy, lerp(-P.bz, P.bz, k)));
    }
  }
}

function lowerTier({ hx, hz, gx = 2, gz = 2, ov = 1.5 }) {
  return { bx: hx + ov, bz: hz + ov, by: 0, tx: gx + 1.2, tz: gz + 1.2, ty: 4.8 - EAVE_HEIGHT };
}

export function createRoof(dimensions = PENDOPO_FRAME) {
  const { gx = 2, gz = 2 } = dimensions;
  const g = new THREE.Group();
  const top = { bx: gx + 1.6, bz: gz + 1.6, by: 4.45 - EAVE_HEIGHT, tx: gx - 0.6, tz: 0.02, ty: 8.2 - EAVE_HEIGHT };
  tag(g, "atap-joglo");
  roofTier(g, lowerTier(dimensions));
  roofTier(g, top);
  box(g, 2 * top.tx + 0.5, 0.18, 0.26, MAT.roofDark, 0, top.ty + 0.06, 0);
  for (const s of [-1, 1]) cyl(g, 0, 0.16, 0.6, MAT.roofDark, s * (top.tx + 0.25), top.ty + 0.45, 0, 6);
  return g;
}

export function createPillar(height = GURU_HEIGHT, width = 0.34, mat = MAT.wood, info = "soko-guru") {
  const g = tag(new THREE.Group(), info);
  g.add(tag(createCarvedUmpak(), "umpak"));
  const h = height - 0.35;
  box(g, width, h, width, mat, 0, 0.35 + h / 2, 0, { solid: true });
  // ukiran menutup seluruh batang: ujung atas, tengah, ujung bawah menyambung
  const skin = createCarvedSkin(width, h, mat);
  skin.position.y = 0.35 + h / 2;
  g.add(skin);
  return g;
}

export function createTumpangSari(gx = 2, gz = 2) {
  const g = tag(new THREE.Group(), "tumpang-sari");
  for (let i = 0; i < 5; i++) {
    ring(g, gx + i * 0.18, gz + i * 0.18, 0.22, 0.16, 0.08 + i * 0.16, i % 2 ? MAT.woodDark : MAT.wood);
  }
  box(g, 2 * gx + 0.8, 0.24, 0.22, MAT.woodDark, 0, 0.95, 0); // dhadha peksi
  return g;
}

function outerPillarHeight(dimensions) {
  const { hx, hz } = dimensions;
  const low = lowerTier(dimensions);
  const yOnLow = (h, b, t) => EAVE_HEIGHT + ((b - h) / (b - t)) * low.ty;
  return Math.min(yOnLow(hx, low.bx, low.tx), yOnLow(hz, low.bz, low.tz)) - 0.25;
}

export function createOuterPillar(dimensions = PENDOPO_FRAME) {
  return createPillar(outerPillarHeight(dimensions), 0.26, MAT.woodLight, "soko-pengarak");
}

// hx, hz adalah setengah jarak antara tiang luar. gx, gz untuk soko guru.
function buildFrame(g, dimensions) {
  const { hx, hz, gx = 2, gz = 2 } = dimensions;
  const F = FLOOR_Y;
  const pengarakTop = F + outerPillarHeight(dimensions);
  const guruTop = F + GURU_HEIGHT;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) place(g, createPillar(), sx * gx, F, sz * gz);
  }
  const outer = [];
  for (const x of [-hx, -gx, gx, hx]) outer.push([x, -hz], [x, hz]);
  for (const z of [-gz, gz]) outer.push([-hx, z], [hx, z]);
  for (const [x, z] of outer) place(g, createOuterPillar(dimensions), x, F, z);

  ring(g, hx, hz, 0.24, 0.24, pengarakTop + 0.12, MAT.woodDark); // blandar
  place(g, createTumpangSari(gx, gz), 0, guruTop);

  // Sunduk mengikat tiang, dudur menyangga sudut atap.
  const pT = pengarakTop + 0.12;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      beam(g, V(sx * gx, pT, sz * gz), V(sx * hx, pT, sz * gz), 0.16, MAT.woodDark);
      beam(g, V(sx * gx, pT, sz * gz), V(sx * gx, pT, sz * hz), 0.16, MAT.woodDark);
      beam(g, V(sx * gx, guruTop, sz * gz), V(sx * hx, pT, sz * hz), 0.16, MAT.woodDark);
    }
  }

  place(g, createRoof(dimensions), 0, F + EAVE_HEIGHT);
  return { guruTop, pengarakTop };
}

function panelStrips(g, a, b, H, T) {
  const n = Math.max(1, Math.round((b - a) / 0.7));
  for (const s of [-1, 1]) {
    const z = s * (T / 2 + 0.015);
    for (let i = 0; i <= n; i++) box(g, 0.06, H, 0.03, MAT.woodDark, a + ((b - a) * i) / n, H / 2, z, { cast: false });
    for (const y of [0.9, H - 0.45]) box(g, b - a, 0.06, 0.03, MAT.woodDark, (a + b) / 2, y, z, { cast: false });
  }
}

export function createDoor(width = ENTRY_WIDTH, h = ENTRY_HEIGHT, open = false) {
  const g = new THREE.Group();
  const w = width / 2;
  for (const s of [-1, 1]) {
    // Daun pintu dibangun relatif ke engsel di ujung luar.
    const hinge = new THREE.Group();
    hinge.position.x = s * w;
    hinge.userData.openAngle = -s * 1.6;
    hinge.rotation.y = open ? hinge.userData.openAngle : 0;
    g.add(hinge);

    const cx = (-s * w) / 2;
    box(hinge, w - 0.03, h - 0.04, 0.06, MAT.gebyok, cx, h / 2, 0);
    for (const y of [0.3, 0.7]) box(hinge, w - 0.3, h * 0.28, 0.09, MAT.woodDark, cx, h * y, 0, { cast: false });
    box(hinge, 0.05, 0.12, 0.12, MAT.brass, -s * (w - 0.12), h * 0.5, 0, { cast: false });
  }
  // Setiap mesh menunjuk ke pintunya agar bisa dipilih lewat raycast (tombol E).
  tag(g, "pintu");
  g.userData.open = open;
  g.traverse((o) => {
    if (o.isMesh) o.userData.door = g;
  });
  return g;
}

// Dinding memanjang di sumbu x lokal agar bisa diputar untuk sisi rumah.
function createWall({ L, H, T = 0.14, mat, openings = [], panels = false }) {
  const g = new THREE.Group();
  const solid = { solid: true };
  const seg = (a, b) => {
    if (b - a < 0.01) return;
    box(g, b - a, H, T, mat, (a + b) / 2, H / 2, 0, solid);
    if (panels) panelStrips(g, a, b, H, T);
  };
  let cur = -L / 2;
  for (const o of [...openings].sort((p, q) => p.x0 - q.x0)) {
    seg(cur, o.x0);
    const w = o.x1 - o.x0;
    const cx = (o.x0 + o.x1) / 2;
    if (o.y0 > 0) box(g, w, o.y0, T, mat, cx, o.y0 / 2, 0, solid);
    if (o.y1 < H) box(g, w, H - o.y1, T, mat, cx, (o.y1 + H) / 2, 0, solid);
    const ft = T + 0.06;
    box(g, w + 0.16, 0.08, ft, MAT.woodDark, cx, o.y1 + 0.04, 0);
    box(g, 0.08, o.y1 - o.y0, ft, MAT.woodDark, o.x0 - 0.04, (o.y0 + o.y1) / 2, 0);
    box(g, 0.08, o.y1 - o.y0, ft, MAT.woodDark, o.x1 + 0.04, (o.y0 + o.y1) / 2, 0);
    if (o.y0 > 0) box(g, w + 0.16, 0.06, ft + 0.04, MAT.woodDark, cx, o.y0 - 0.03, 0);
    for (let i = 1; i <= (o.bars || 0); i++) {
      box(g, 0.04, o.y1 - o.y0, 0.04, MAT.woodDark, o.x0 + (w * i) / (o.bars + 1), (o.y0 + o.y1) / 2, 0, { cast: false });
    }
    cur = o.x1;
  }
  seg(cur, L / 2);
  return g;
}


export function createDalemWall() {
  return tag(createWall({
    L: 2 * DALEM_FRAME.hx, H: outerPillarHeight(DALEM_FRAME), mat: MAT.gebyok, panels: true,
    openings: [
      { x0: -ENTRY_WIDTH / 2, x1: ENTRY_WIDTH / 2, y0: 0, y1: ENTRY_HEIGHT },
      { x0: -4.6, x1: -3.2, y0: 1.0, y1: 2.1, bars: 5 },
      { x0: 3.2, x1: 4.6, y0: 1.0, y1: 2.1, bars: 5 },
    ],
  }), "gebyok");
}

export function createDalemBackWall(height = outerPillarHeight(DALEM_FRAME)) {
  return createWall({ L: 2 * DALEM_FRAME.hx, H: height, mat: MAT.wall });
}

export function createDalemSideWall(height = outerPillarHeight(DALEM_FRAME)) {
  return createWall({
    L: 2 * DALEM_FRAME.hz, H: height, mat: MAT.wall,
    openings: [{ x0: -0.7, x1: 0.7, y0: 1.0, y1: 2.1, bars: 4 }],
  });
}

export function createSenthongPartition() {
  const group = tag(new THREE.Group(), "senthong");
  const wall = { H: 2.9, T: 0.12, mat: MAT.gebyok };
  group.add(createWall({
    ...wall, L: 2 * DALEM_FRAME.hx, panels: true,
    openings: [
      { x0: -4.85, x1: -3.85, y0: 0, y1: 2.2 },
      { x0: -0.75, x1: 0.75, y0: 0, y1: 2.3 },
      { x0: 3.85, x1: 4.85, y0: 0, y1: 2.2 },
    ],
  }));
  for (const s of [-1, 1]) {
    place(group, createWall({ ...wall, L: SENTHONG_DEPTH }), s * 2.2, 0, -SENTHONG_DEPTH / 2, Math.PI / 2);
  }
  return group;
}

// Langse: tirai beludru di pintu senthong tengah, disibak dan diikat tali berumbai.
export function createSenthongCurtains() {
  const group = tag(new THREE.Group(), "langse");
  const top = 2.2;
  const tie = 1.05;
  const z = 0.08;
  const rod = cyl(group, 0.018, 0.018, 1.8, MAT.gold, 0, top + 0.12, z, 8, { cast: false });
  rod.rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) ball(group, 0.035, MAT.gold, s * 0.92, top + 0.12, z, { detail: 1, cast: false });
  // lambrekin (kain atas) bertepi kerang dan pita emas
  box(group, 1.76, 0.22, 0.03, MAT.velvet, 0, top + 0.03, z + 0.03);
  box(group, 1.76, 0.025, 0.035, MAT.gold, 0, top + 0.13, z + 0.03, { cast: false });
  for (let i = 0; i < 7; i++) {
    const x = -0.75 + i * 0.25;
    const scallop = cyl(group, 0.125, 0.125, 0.03, MAT.velvet, x, top - 0.08, z + 0.03, 14, { cast: false });
    scallop.rotation.x = Math.PI / 2;
    ball(group, 0.018, MAT.gold, x, top - 0.21, z + 0.04, { cast: false });
  }
  // dua sisi tirai: lipatan-lipatan (silinder pipih) menyempit di tali pengikat
  const fold = (a, b) => {
    const d = new THREE.Vector3().subVectors(b, a);
    const m = cyl(group, 0.04, 0.04, d.length(), MAT.velvet, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, 8, { cast: false });
    m.scale.z = 0.55;
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  };
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const topP = new THREE.Vector3(s * (0.42 + i * 0.09), top, z);
      const tieP = new THREE.Vector3(s * (0.8 + i * 0.015), tie, z + 0.02);
      const foot = new THREE.Vector3(s * (0.7 + i * 0.06), 0.02, z + (i % 2) * 0.03);
      fold(topP, tieP);
      fold(tieP, foot);
    }
    const band = cyl(group, 0.075, 0.075, 0.04, MAT.gold, s * 0.83, tie, z + 0.02, 12, { cast: false });
    band.scale.z = 0.6;
    ball(group, 0.03, MAT.gold, s * 0.78, tie - 0.03, z + 0.07, { detail: 1, cast: false });
    cyl(group, 0.012, 0.035, 0.14, MAT.gold, s * 0.78, tie - 0.13, z + 0.07, 8, { cast: false }); // rumbai
  }
  return group;
}

export function createRoofGutter() {
  const group = new THREE.Group();
  box(group, 14.4, 0.06, 1.0, MAT.roofDark);
  return group;
}

export function createLamp(len = 1.2) {
  const g = tag(new THREE.Group(), "lampu");
  cyl(g, 0.015, 0.015, len, MAT.black, 0, -len / 2, 0, 4, { cast: false });
  const y = -len;
  cyl(g, 0.1, 0.22, 0.12, MAT.brass, 0, y - 0.06, 0, 8);
  g.userData.bulb = cyl(g, 0.16, 0.16, 0.32, MAT.bulb, 0, y - 0.28, 0, 8, { cast: false });
  cyl(g, 0.2, 0.08, 0.08, MAT.brass, 0, y - 0.48, 0, 8);
  g.userData.light = place(g, new THREE.PointLight(0xffc977, 0, 16, 2), 0, y - 0.3);
  g.userData.off = false;
  return g;
}

// Bebatur: badan dari blok andesit, lis (lempeng andesit setebal COPING_H yang
// menjorok COPING_OV) dengan lantai tegel di atasnya. UV planar dari koordinat
// grup bebatur, jadi nat blok dan tegel antar-bagian tetap segaris.
const COPING_H = 0.1;
const COPING_OV = 0.04;
const COPING_MAT = [MAT.andesiteSlab, MAT.andesiteSlab, MAT.tegel, MAT.andesiteSlab, MAT.andesiteSlab, MAT.andesiteSlab];

// ov = jorokan lis per sisi; bernilai negatif bila lis harus mundur agar tidak
// bertumpuk dengan lis bebatur di sebelahnya (mencegah z-fighting lantai).
function platform(g, x0, x1, z0, z1, ov = {}) {
  const o = { x0: COPING_OV, x1: COPING_OV, z0: COPING_OV, z1: COPING_OV, ...ov };
  const bodyH = FLOOR_Y - COPING_H;
  box(g, x1 - x0, bodyH, z1 - z0, MAT.andesite, (x0 + x1) / 2, bodyH / 2, (z0 + z1) / 2, { solid: true });
  const [cx0, cx1, cz0, cz1] = [x0 - o.x0, x1 + o.x1, z0 - o.z0, z1 + o.z1];
  const geo = new THREE.BoxGeometry(cx1 - cx0, COPING_H, cz1 - cz0);
  const pos = [(cx0 + cx1) / 2, FLOOR_Y - COPING_H / 2, (cz0 + cz1) / 2];
  applyPlanarUV(geo, TEGEL_TILE, ...pos);
  const slab = new THREE.Mesh(geo, COPING_MAT);
  slab.position.set(...pos);
  slab.receiveShadow = true;
  slab.castShadow = true;
  slab.userData.solid = true;
  g.add(slab);
}

// Prisma dari profil 2D (s = jarak keluar dari tepi bebatur, h = tinggi) yang
// direntangkan dari l0 ke l1 ke samping; map(s, h, l) memberi titik di grup.
function prism(g, profile, l0, l1, map, mat) {
  const A = profile.map(([s, h]) => map(s, h, l0));
  const B = profile.map(([s, h]) => map(s, h, l1));
  const center = [...A, ...B].reduce((c, p) => c.add(p), new THREE.Vector3()).divideScalar(A.length * 2);
  const pos = [];
  const n = new THREE.Vector3();
  const face = (pts) => {
    const mid = pts.reduce((c, p) => c.clone().add(p), new THREE.Vector3()).divideScalar(pts.length);
    n.subVectors(pts[1], pts[0]).cross(new THREE.Vector3().subVectors(pts[2], pts[0]));
    const list = n.dot(mid.sub(center)) >= 0 ? pts : [...pts].reverse();
    for (let i = 1; i + 1 < list.length; i++) for (const p of [list[0], list[i], list[i + 1]]) pos.push(p.x, p.y, p.z);
  };
  face(A);
  face(B);
  for (let i = 0; i < A.length; i++) {
    const j = (i + 1) % A.length;
    face([A[i], A[j], B[j], B[i]]);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  applyPlanarUV(geo, mat.userData.planarUV);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData.solid = true;
  g.add(mesh);
  return mesh;
}

// Tangga batu: dua anak tangga dari lempeng andesit (tiga trap setinggi 20 cm
// sampai lantai), diapit pipi tangga miring dari blok andesit bertutup lempeng.
const STEP_DEPTH = 0.36;
const CHEEK_T = 0.22;
function steps(g, x, z, axis, sign, width) {
  for (let k = 1; k <= 2; k++) {
    const top = FLOOR_Y - 0.2 * k;
    const off = STEP_DEPTH * (k - 0.5);
    if (axis === "z") box(g, width, top, STEP_DEPTH, MAT.andesiteSlab, x, top / 2, z + sign * off, { solid: true });
    else box(g, STEP_DEPTH, top, width, MAT.andesiteSlab, x + sign * off, top / 2, z, { solid: true });
  }
  const run = 2 * STEP_DEPTH + 0.14;
  const map = (lc) => (s, h, l) => (axis === "z"
    ? new THREE.Vector3(lc + l, h, z + sign * s)
    : new THREE.Vector3(x + sign * s, h, lc + l));
  const [hi, lo] = [FLOOR_Y + 0.12, 0.28];
  for (const side of [-1, 1]) {
    const lc = (axis === "z" ? x : z) + side * (width / 2 + CHEEK_T / 2);
    prism(g, [[0, 0], [run, 0], [run, lo], [0, hi]], -CHEEK_T / 2, CHEEK_T / 2, map(lc), MAT.andesite);
    const cap = 0.06;
    prism(g, [[0, hi - 0.01], [run + 0.03, lo - 0.01], [run + 0.03, lo + cap], [0, hi + cap]],
      -CHEEK_T / 2 - 0.02, CHEEK_T / 2 + 0.02, map(lc), MAT.andesiteSlab);
  }
}

export function createFoundation() {
  const g = tag(new THREE.Group(), "bebatur");
  platform(g, -6.6, 6.6, 1.4, 14.6, { z0: -COPING_OV }); // lis belakang mundur, bertemu lis dalem
  platform(g, -7.4, 7.4, -11.9, 1.4);
  steps(g, 0, 14.6, "z", 1, 4);
  steps(g, 7.4, 0.2, "x", 1, 2);
  return g;
}

// Benda yang bisa dinyalakan/dimatikan (punya userData.light dan userData.bulb).
export const LAMP_IDS = ["lampu", "robyong", "teplok"];

export function buildJoglo() {
  const group = new THREE.Group();
  group.name = "joglo";
  group.add(createFoundation());
  const F = FLOOR_Y;

  const pendopo = place(group, new THREE.Group(), 0, 0, PENDOPO_Z);
  pendopo.name = "pendopo";
  tag(pendopo, "pendopo");
  const pi = buildFrame(pendopo, PENDOPO_FRAME);
  const gamelan = place(pendopo, createGamelan(), -3.5, F);
  place(pendopo, createLesehan(), 3.4, F);
  place(pendopo, createLamp(), 0, pi.guruTop + 0.85);

  const dalem = place(group, new THREE.Group(), 0, 0, DALEM_Z);
  dalem.name = "dalem";
  tag(dalem, "dalem");
  const { hx, hz } = DALEM_FRAME;
  const di = buildFrame(dalem, DALEM_FRAME);
  const H = di.pengarakTop - F;

  const frontWall = place(dalem, createDalemWall(), 0, F, hz);
  const door = createDoor(ENTRY_WIDTH, ENTRY_HEIGHT, true);
  frontWall.add(door);
  place(dalem, createDalemBackWall(H), 0, F, -hz);
  for (const s of [-1, 1]) {
    place(dalem, createDalemSideWall(H), s * hx, F, 0, Math.PI / 2);
  }

  place(dalem, createDiningSet(), 0, F, 0.6);
  tag(place(dalem, createCupboard(), -5.9, F, 1.2, Math.PI / 2), "lemari");

  const sz = -hz + SENTHONG_DEPTH;
  place(dalem, createSenthongPartition(), 0, F, sz);
  place(dalem, createSenthongCurtains(), 0, F, sz + 0.1);
  box(dalem, 2 * hx, 0.12, 0.12, MAT.woodDark, 0, F + 2.96, -3.7);
  tag(place(dalem, createBed(1.8, 1.3, true), 0, F, -4.15), "krobongan"); // senthong tengah
  place(dalem, createBed(), -4.35, F, -4.2); // senthong kiwa
  tag(place(dalem, createCupboard(), 4.0, F, -4.65), "lemari"); // senthong tengen
  place(dalem, createPeti(), 5.6, F, -4.4);
  // loro blonyo: pengantin pria di kanan pengantin wanita (dilihat dari patung)
  place(dalem, createStatue(MAT.cloth, false), -0.95, F + 0.012, sz + 0.5);
  place(dalem, createStatue(MAT.velvetGreen, true), 0.95, F + 0.012, sz + 0.5);
  const interior = furnishDalem(dalem, { F, partitionZ: sz, frontZ: hz, sideX: hx, guruTop: di.guruTop });
  place(dalem, createLamp(0.35), 0, F + 2.9, -3.7);

  place(group, createRoofGutter(), 0, F + 2.62, 0.75);
  const kelir = place(group, createKelir(), -6.0, F, 0.42, Math.PI / 2);
  place(group, createLamp(0.3), -3.0, F + 2.59, 0.75);

  // Lampu gantung rumah (blencong wayang diatur terpisah oleh interactions.js).
  const lamps = [];
  group.traverse((object) => {
    if (LAMP_IDS.includes(object.userData.info)) lamps.push(object);
  });
  const lights = lamps.map((l) => l.userData.light);

  const doors = [door];
  return {
    group,
    lights,
    lamps,
    doors,
    gamelan,
    kelir,
    // Buka/tutup satu pintu; mengembalikan status barunya (true = terbuka).
    toggleDoor(d) {
      d.userData.open = !d.userData.open;
      return d.userData.open;
    },
    // Tombol P / HUD: bila ada yang terbuka, tutup semua; selain itu buka semua.
    toggleDoors() {
      const open = !doors.some((d) => d.userData.open);
      for (const d of doors) d.userData.open = open;
      return open;
    },
    update(dt) {
      interior.update(dt);
      const k = Math.min(1, dt * 3);
      for (const d of doors) {
        for (const hinge of d.children) {
          const target = d.userData.open ? hinge.userData.openAngle : 0;
          hinge.rotation.y += (target - hinge.rotation.y) * k;
        }
      }
    },
  };
}
