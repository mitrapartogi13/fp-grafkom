import * as THREE from "three";
import { MAT, box, cyl, ball, ring, place, tag } from "./lib.js";

export function createTable(w = 1.6, d = 0.9, h = 0.75) {
  const g = new THREE.Group();
  box(g, w, 0.06, d, MAT.wood, 0, h - 0.03, 0);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) box(g, 0.07, h - 0.06, 0.07, MAT.woodDark, sx * (w / 2 - 0.08), (h - 0.06) / 2, sz * (d / 2 - 0.08));
  }
  return g;
}

export function createChair() {
  const g = new THREE.Group();
  box(g, 0.46, 0.05, 0.46, MAT.wood, 0, 0.45, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, 0.05, 0.43, 0.05, MAT.woodDark, sx * 0.19, 0.215, sz * 0.19);
  box(g, 0.46, 0.5, 0.05, MAT.wood, 0, 0.73, -0.2);
  return g;
}

export function createDiningSet() {
  const g = new THREE.Group();
  g.add(createTable());
  for (const x of [-0.4, 0.4]) {
    place(g, createChair(), x, 0, 0.75, Math.PI);
    place(g, createChair(), x, 0, -0.75);
  }
  return g;
}

export function createBed(w = 1.9, d = 1.3, canopy = false) {
  const g = new THREE.Group();
  box(g, w, 0.4, d, MAT.wood, 0, 0.2, 0);
  box(g, w - 0.1, 0.14, d - 0.1, MAT.white, 0, 0.47, 0);
  box(g, 0.35, 0.1, d * 0.6, MAT.white, -w / 2 + 0.3, 0.59, 0);
  if (!canopy) return g;
  const H = 2.1;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, 0.07, H, 0.07, MAT.woodDark, sx * (w / 2 - 0.03), H / 2, sz * (d / 2 - 0.03));
  ring(g, w / 2 - 0.03, d / 2 - 0.03, 0.08, 0.12, H, MAT.woodDark);
  box(g, w - 0.1, H - 0.5, 0.02, MAT.cloth, 0, H / 2 + 0.2, -d / 2 + 0.04);
  box(g, w, 0.3, 0.03, MAT.cloth, 0, H - 0.2, d / 2);
  for (const sx of [-1, 1]) box(g, 0.03, H - 0.3, 0.3, MAT.cloth, sx * (w / 2 - 0.03), H / 2 + 0.1, d / 2 - 0.2);
  return g;
}

export function createCupboard() {
  const g = new THREE.Group();
  box(g, 1.2, 2.0, 0.55, MAT.woodDark, 0, 1.0, 0, { solid: true });
  box(g, 1.28, 0.08, 0.6, MAT.wood, 0, 2.04, 0);
  box(g, 0.02, 1.8, 0.02, MAT.black, 0, 1.0, 0.285, { cast: false });
  for (const s of [-1, 1]) box(g, 0.05, 0.12, 0.04, MAT.brass, s * 0.08, 1.05, 0.29, { cast: false });
  return g;
}

export function createBench(len = 1.8) {
  const g = new THREE.Group();
  box(g, len, 0.06, 0.55, MAT.woodLight, 0, 0.45, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, 0.06, 0.42, 0.06, MAT.woodDark, sx * (len / 2 - 0.1), 0.21, sz * 0.2);
  return g;
}

export function createLesehan() {
  const g = new THREE.Group();
  box(g, 2.8, 0.02, 3.2, MAT.mat, 0, 0.01, 0, { cast: false });
  box(g, 1.2, 0.05, 0.8, MAT.wood, 0, 0.38, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, 0.06, 0.36, 0.06, MAT.woodDark, sx * 0.5, 0.18, sz * 0.3);
  for (const [cx, cz] of [[0, 0.85], [0, -0.85], [0.95, 0], [-0.95, 0]]) box(g, 0.5, 0.08, 0.5, MAT.cloth, cx, 0.06, cz);
  cyl(g, 0.07, 0.09, 0.16, MAT.white, -0.2, 0.49, 0, 10);
  for (const cx of [0.1, 0.3]) cyl(g, 0.04, 0.035, 0.07, MAT.white, cx, 0.445, 0.1, 8);
  return tag(g, "lesehan");
}

// Urutan bilah saron laras slendro dari nada terendah: 6 1 2 3 5 6 1.
// Nilai = langkah tangga nada slendro (1 = 0), dipakai audio.js untuk frekuensi.
export const SARON_STEPS = [-1, 0, 1, 2, 3, 4, 5];

export function createGamelan() {
  const g = new THREE.Group();
  box(g, 0.5, 0.1, 2.3, MAT.woodDark, -1.1, 0.05, 0);
  for (const s of [-1, 1]) box(g, 0.12, 1.9, 0.12, MAT.cloth, -1.1, 0.95, s * 1.05);
  box(g, 0.16, 0.16, 2.3, MAT.cloth, -1.1, 1.9, 0);
  // Gong digantung pada poros di palang atas agar bisa berayun saat dipukul.
  const gongs = [];
  for (const s of [-1, 1]) {
    const r = s > 0 ? 0.38 : 0.46;
    const pivot = place(g, new THREE.Group(), -1.1, 1.9, s * 0.5);
    const gong = cyl(pivot, r, r, 0.1, MAT.brass, 0, -0.72, 0, 20);
    gong.rotation.z = Math.PI / 2;
    ball(gong, 0.09, MAT.brass, 0, -0.08, 0, { detail: 1 }); // pencu (tonjolan)
    cyl(pivot, 0.01, 0.01, 0.3, MAT.black, 0, -0.15, 0, 4, { cast: false });
    pivot.userData.kind = s > 0 ? "kempul" : "gong";
    gongs.push(tag(pivot, "gong"));
  }
  const bars = [];
  for (const sx of [-0.2, 0.55]) {
    for (const sz of [-0.65, 0.65]) {
      box(g, 0.42, 0.28, 1.0, MAT.cloth, sx, 0.14, sz);
      const row = [];
      for (let i = 0; i < 7; i++) {
        const bar = box(g, 0.3, 0.03, 0.09, MAT.brass, sx, 0.3, sz - 0.4 + i * 0.133, { cast: false });
        bar.userData.step = SARON_STEPS[i];
        bar.userData.restY = bar.position.y;
        row.push(tag(bar, "saron"));
      }
      bars.push(row);
    }
  }
  box(g, 0.3, 0.15, 0.5, MAT.woodDark, 1.15, 0.075, 0);
  const kendang = cyl(g, 0.17, 0.22, 0.65, MAT.woodLight, 1.15, 0.36, 0, 12);
  kendang.rotation.x = Math.PI / 2;
  tag(kendang, "kendang");
  g.userData.gongs = gongs;
  g.userData.bars = bars;
  g.userData.kendang = kendang;
  return tag(g, "gamelan");
}

export function createStatue(cloth = MAT.cloth) {
  const g = new THREE.Group();
  box(g, 0.4, 0.1, 0.35, MAT.woodDark, 0, 0.05, 0);
  cyl(g, 0.12, 0.17, 0.45, cloth, 0, 0.32, 0, 10);
  ball(g, 0.09, MAT.skin, 0, 0.63, 0, { detail: 1 });
  return tag(g, "loro-blonyo");
}

const hole = (x, y, r) => new THREE.Path().absarc(x, y, r, 0, Math.PI * 2, true);

// Siluet tokoh wayang (rekaan sederhana) menghadap ke kanan; titik asal di kaki.
// Lubang-lubang kecil meniru tatahan kulit sehingga bayangannya berpola.
function figureShapes() {
  const body = new THREE.Shape([
    [-0.1, 0], [0.12, 0], [0.07, 0.18], [0.05, 0.3], [0.045, 0.5], [0.03, 0.54], [0.05, 0.56],
    [0.1, 0.585], [0.055, 0.6], [0.05, 0.64], [0.06, 0.68], [0.02, 0.76], [-0.03, 0.7],
    [-0.07, 0.66], [-0.05, 0.6], [-0.03, 0.54], [-0.05, 0.5], [-0.04, 0.3], [-0.08, 0.18],
  ].map(([x, y]) => new THREE.Vector2(x, y)));
  body.holes.push(hole(0, 0.1, 0.012), hole(0.04, 0.15, 0.012), hole(-0.03, 0.2, 0.012), hole(0, 0.4, 0.01));
  const arm = (pts) => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  return [
    body,
    arm([[0.02, 0.5], [0.05, 0.5], [0.16, 0.22], [0.14, 0.2]]),
    arm([[-0.03, 0.5], [-0.01, 0.5], [-0.08, 0.24], [-0.1, 0.25]]),
  ];
}

// Gunungan (kayon): pembuka dan penutup pertunjukan, berbentuk gunung/daun.
function gununganShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.15, 0);
  s.lineTo(0.15, 0);
  s.lineTo(0.15, 0.06);
  s.lineTo(0.12, 0.1);
  s.quadraticCurveTo(0.17, 0.35, 0, 0.6);
  s.quadraticCurveTo(-0.17, 0.35, -0.12, 0.1);
  s.lineTo(-0.15, 0.06);
  s.closePath();
  for (const [x, y, r] of [[0, 0.2, 0.03], [-0.05, 0.3, 0.02], [0.05, 0.3, 0.02], [0, 0.41, 0.022], [-0.05, 0.12, 0.018], [0.05, 0.12, 0.018], [0, 0.5, 0.012]]) {
    s.holes.push(hole(x, y, r));
  }
  return s;
}

const EXTRUDE = { depth: 0.008, bevelEnabled: false, curveSegments: 8 };

// Wayang ditancapkan pada gedebog (batang pisang) lewat tangkai (cempurit).
function createPuppet(shapes, scaleX = 1, scale = 1) {
  const g = new THREE.Group();
  cyl(g, 0.008, 0.008, 0.42, MAT.black, 0, 0.21, 0, 4, { cast: false });
  const mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(shapes, EXTRUDE), MAT.puppet);
  mesh.position.set(0, 0.4, -0.004);
  mesh.scale.set(scaleX * scale, scale, 1);
  mesh.castShadow = true;
  g.add(mesh);
  return g;
}

export function createKelir() {
  const g = new THREE.Group();
  box(g, 2.0, 1.2, 0.03, MAT.white, 0, 1.25, 0);
  box(g, 2.2, 0.08, 0.08, MAT.woodDark, 0, 1.9, 0);
  for (const s of [-1, 1]) box(g, 0.08, 1.9, 0.08, MAT.woodDark, s * 1.05, 0.95, 0);
  const gedebog = cyl(g, 0.13, 0.13, 2.1, MAT.banana, 0, 0.2, 0.15, 10);
  gedebog.rotation.z = Math.PI / 2;

  const puppets = [
    place(g, createPuppet(figureShapes(), 1), -0.6, 0.25, 0.08),
    place(g, createPuppet(figureShapes(), -1), 0.6, 0.25, 0.08),
    place(g, createPuppet(gununganShape(), 1, 1.3), 0, 0.25, 0.1),
  ];
  for (const p of puppets) p.userData.rest = p.position.clone();

  // Blencong: lampu minyak di depan kelir, sumber cahaya bayangan wayang.
  box(g, 0.04, 0.04, 0.8, MAT.woodDark, 0, 1.9, 0.4, { cast: false });
  cyl(g, 0.006, 0.006, 0.4, MAT.black, 0, 1.7, 0.8, 4, { cast: false });
  const lamp = cyl(g, 0.08, 0.05, 0.1, MAT.brass, 0, 1.45, 0.8, 8, { cast: false });
  box(lamp, 0.03, 0.03, 0.1, MAT.brass, 0, 0.03, 0.06, { cast: false }); // cucuk (paruh)
  const flame = cyl(g, 0, 0.022, 0.06, MAT.flame, 0, 1.53, 0.86, 6, { cast: false });
  flame.visible = false;
  const light = new THREE.PointLight(0xffb35c, 0, 6, 2);
  light.position.set(0, 1.55, 0.86);
  light.shadow.mapSize.set(512, 512);
  light.shadow.camera.near = 0.05;
  light.shadow.camera.far = 4;
  light.shadow.bias = -0.002;
  g.add(light);
  tag(lamp, "blencong");

  g.userData.puppets = puppets;
  g.userData.blencong = light;
  g.userData.flame = flame;
  return tag(g, "wayang");
}
