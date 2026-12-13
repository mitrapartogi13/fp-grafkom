import * as THREE from "three";
import { MAT, box, cyl, ball, ring, place, tag } from "./lib.js";
import arjunaUrl from "./assets/wayang/arjuna.png";
import arjuna2Url from "./assets/wayang/arjuna2.png";
import bimaUrl from "./assets/wayang/bima.png";
import rahwanaUrl from "./assets/wayang/rahwana.png";
import raksasaUrl from "./assets/wayang/raksasa.png";
import semarUrl from "./assets/wayang/semar.png";
import gununganUrl from "./assets/wayang/gunungan.png";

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
  box(g, w + 0.02, 0.03, 0.035, MAT.gold, 0, H - 0.34, d / 2, { cast: false });
  for (const sx of [-1, 1]) box(g, 0.03, H - 0.3, 0.3, MAT.cloth, sx * (w / 2 - 0.03), H / 2 + 0.1, d / 2 - 0.2);
  // kasur bertumpuk (kasur lapis) dan bantal susun bersulam emas
  box(g, w - 0.18, 0.1, d - 0.18, MAT.velvet, 0, 0.59, 0);
  box(g, w - 0.26, 0.08, d - 0.26, MAT.white, 0, 0.68, 0);
  for (let i = 0; i < 3; i++) {
    const y = 0.765 + i * 0.09;
    box(g, 0.34 - i * 0.03, 0.085, 0.7 - i * 0.06, i % 2 ? MAT.velvetGreen : MAT.velvet, -w / 2 + 0.33, y, 0);
    for (const sz of [-1, 1]) box(g, 0.35 - i * 0.03, 0.09, 0.02, MAT.gold, -w / 2 + 0.33, y, sz * (0.35 - i * 0.03), { cast: false });
  }
  for (const sz of [-1, 1]) {
    const guling = cyl(g, 0.065, 0.065, 0.8, MAT.velvetGreen, 0.25, 0.785, sz * 0.32, 12);
    guling.rotation.z = Math.PI / 2;
    for (const sx of [-1, 1]) {
      const cap = cyl(g, 0.068, 0.068, 0.02, MAT.gold, 0.25 + sx * 0.4, 0.785, sz * 0.32, 12, { cast: false });
      cap.rotation.z = Math.PI / 2;
    }
  }
  return g;
}

// Lemari jati lawasan: berkaki pendek, mahkota ukir, pintu berpanel kaca es.
export function createCupboard() {
  const g = new THREE.Group();
  const W = 1.2;
  const D = 0.55;
  const z = D / 2;
  box(g, W, 1.85, D, MAT.woodDark, 0, 0.1 + 0.925, 0, { solid: true });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, 0.1, 0.1, 0.1, MAT.wood, sx * (W / 2 - 0.06), 0.05, sz * (D / 2 - 0.06));
  box(g, W + 0.1, 0.08, D + 0.08, MAT.wood, 0, 1.99, 0);
  box(g, W + 0.04, 0.06, D + 0.04, MAT.wood, 0, 0.13, 0);
  // mahkota ukir di atas lemari
  const crown = new THREE.Shape();
  crown.moveTo(-0.45, 0);
  crown.lineTo(0.45, 0);
  crown.quadraticCurveTo(0.3, 0.06, 0.18, 0.1);
  crown.quadraticCurveTo(0.06, 0.24, 0, 0.26);
  crown.quadraticCurveTo(-0.06, 0.24, -0.18, 0.1);
  crown.quadraticCurveTo(-0.3, 0.06, -0.45, 0);
  const cm = new THREE.Mesh(new THREE.ExtrudeGeometry(crown, { depth: 0.04, bevelEnabled: false }), MAT.woodDark);
  cm.position.set(0, 2.03, z - 0.02);
  cm.castShadow = true;
  g.add(cm);
  ball(g, 0.035, MAT.gold, 0, 2.2, z + 0.03, { detail: 1, cast: false });
  // dua daun pintu: panel kaca es di atas, panel kayu timbul di bawah
  for (const s of [-1, 1]) {
    const x = s * 0.29;
    box(g, 0.54, 1.72, 0.02, MAT.wood, x, 1.04, z + 0.01, { cast: false });
    box(g, 0.4, 0.86, 0.012, MAT.milkGlass, x, 1.38, z + 0.024, { cast: false });
    for (const k of [-1, 0, 1]) box(g, 0.4, 0.015, 0.016, MAT.woodDark, x, 1.38 + k * 0.22, z + 0.028, { cast: false });
    box(g, 0.015, 0.86, 0.016, MAT.woodDark, x, 1.38, z + 0.028, { cast: false });
    box(g, 0.4, 0.5, 0.03, MAT.woodDark, x, 0.56, z + 0.025, { cast: false });
    box(g, 0.3, 0.38, 0.02, MAT.wood, x, 0.56, z + 0.045, { cast: false });
    box(g, 0.03, 0.12, 0.03, MAT.brass, -s * 0.06, 1.0, z + 0.04, { cast: false });
  }
  box(g, 0.02, 1.72, 0.02, MAT.black, 0, 1.04, z + 0.022, { cast: false });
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

// Loro blonyo: sepasang pengantin duduk bersimpuh, kulit berlapis prada (blonyo).
export function createStatue(cloth = MAT.cloth, female = false) {
  const g = new THREE.Group();
  box(g, 0.42, 0.08, 0.38, MAT.woodDark, 0, 0.04, 0);
  box(g, 0.44, 0.02, 0.4, MAT.gold, 0, 0.085, 0, { cast: false });
  // kaki bersimpuh berbalut kain
  box(g, 0.32, 0.12, 0.28, cloth, 0, 0.15, 0.02);
  const hips = cyl(g, 0.14, 0.16, 0.1, cloth, 0, 0.25, -0.02, 12);
  hips.scale.z = 0.8;
  // badan: wanita berkemben, pria bertelanjang dada berkalung
  const torso = cyl(g, 0.085, 0.11, 0.22, female ? cloth : MAT.skin, 0, 0.41, -0.02, 12);
  torso.scale.z = 0.75;
  cyl(g, 0.11, 0.115, 0.04, MAT.gold, 0, 0.31, -0.02, 12, { cast: false }); // sabuk/slepe
  if (female) cyl(g, 0.087, 0.09, 0.06, MAT.skin, 0, 0.51, -0.02, 12);
  const necklace = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.01, 6, 16), MAT.gold);
  necklace.position.set(0, 0.5, -0.005);
  necklace.rotation.x = Math.PI / 2 - 0.35;
  g.add(necklace);
  // lengan, tangan bertumpu di pangkuan
  for (const s of [-1, 1]) {
    const upper = cyl(g, 0.025, 0.022, 0.16, MAT.skin, s * 0.11, 0.44, 0.0, 8);
    upper.rotation.z = s * 0.15;
    const fore = cyl(g, 0.022, 0.02, 0.15, MAT.skin, s * 0.08, 0.33, 0.08, 8);
    fore.rotation.x = 1.2;
    cyl(g, 0.026, 0.026, 0.02, MAT.gold, s * 0.105, 0.37, 0.03, 8, { cast: false }); // gelang
  }
  cyl(g, 0.03, 0.035, 0.05, MAT.skin, 0, 0.555, -0.02, 8);
  const head = ball(g, 0.075, MAT.skin, 0, 0.63, -0.01, { detail: 1 });
  head.scale.set(0.9, 1.08, 0.95);
  if (female) {
    ball(g, 0.075, MAT.black, 0, 0.66, -0.03, { detail: 1 }).scale.set(0.95, 0.85, 0.95); // rambut
    ball(g, 0.055, MAT.black, 0, 0.64, -0.1, { detail: 1 }); // sanggul
    for (let i = -2; i <= 2; i++) ball(g, 0.012, MAT.gold, i * 0.025, 0.72 + (2 - Math.abs(i)) * 0.012, -0.02, { cast: false }); // cunduk mentul
  } else {
    cyl(g, 0.072, 0.078, 0.12, MAT.black, 0, 0.71, -0.015, 12); // kuluk
    cyl(g, 0.079, 0.079, 0.02, MAT.gold, 0, 0.66, -0.015, 12, { cast: false });
    ball(g, 0.014, MAT.gold, 0, 0.7, 0.06, { cast: false });
  }
  return tag(g, "loro-blonyo");
}

// Wayang kulit dari foto koleksi Tropenmuseum (Wikimedia Commons, CC BY-SA 3.0) yang
// latarnya dihapus menjadi transparan. Lihat src/assets/wayang/SUMBER.md.
// [url, rasio lebar/tinggi gambar]
const WAYANG = {
  arjuna: [arjunaUrl, 700 / 566],
  arjuna2: [arjuna2Url, 482 / 504],
  bima: [bimaUrl, 652 / 720],
  rahwana: [rahwanaUrl, 510 / 720],
  raksasa: [raksasaUrl, 611 / 566],
  semar: [semarUrl, 556 / 565],
  gunungan: [gununganUrl, 363 / 720],
};

const loader = new THREE.TextureLoader();
const puppetMats = new Map();
// Bagian transparan dibuang dengan alphaTest, termasuk saat menggambar shadow map,
// sehingga bayangan di kelir mengikuti siluet dan lubang tatahan wayang.
function puppetMaterials(name) {
  if (!puppetMats.has(name)) {
    const map = loader.load(WAYANG[name][0]);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    puppetMats.set(name, {
      mat: new THREE.MeshLambertMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide }),
      distance: new THREE.MeshDistanceMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide }),
      depth: new THREE.MeshDepthMaterial({ map, alphaTest: 0.5, depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }),
    });
  }
  return puppetMats.get(name);
}

// Satu wayang: titik asal di ujung bawah gambar (ujung tangkai/cempurit).
// flip = true membalik tokoh agar menghadap ke kanan.
function createPuppet(name, height, flip = false) {
  const g = new THREE.Group();
  const { mat, distance, depth } = puppetMaterials(name);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(height * WAYANG[name][1], height), mat);
  mesh.position.y = height / 2;
  if (flip) mesh.scale.x = -1;
  mesh.castShadow = true;
  mesh.customDistanceMaterial = distance;
  mesh.customDepthMaterial = depth;
  g.add(mesh);
  return g;
}

// Sisi belakang kelir (layar tembus cahaya): normalnya dibalik ke arah blencong
// sehingga bagian ini diterangi cahaya dan shadow map dari depan. Penonton di
// belakang layar pun melihat bayangan wayang, seperti pada pertunjukan sungguhan.
const KELIR_BACK = new THREE.MeshLambertMaterial({ color: 0xe6d6b4 });
KELIR_BACK.onBeforeCompile = (shader) => {
  shader.vertexShader = shader.vertexShader.replace(
    "#include <beginnormal_vertex>",
    "#include <beginnormal_vertex>\n\tobjectNormal = -objectNormal;",
  );
};
KELIR_BACK.customProgramCacheKey = () => "kelir-back";

// Kelir dilihat dari sisi dalang (+z). Kanan dalang (+x) untuk tokoh baik,
// kiri dalang (-x) untuk tokoh angkara; semua simpingan menghadap ke tengah.
export function createKelir() {
  const g = new THREE.Group();
  const W = 2.4;
  const top = 1.95;
  const bottom = 0.45;
  const mid = (top + bottom) / 2;
  // kelir (layar kain putih): bidang depan dan bidang belakang tembus cahaya
  for (const [mat, z, rot] of [[MAT.white, 0.002, 0], [KELIR_BACK, -0.002, Math.PI]]) {
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(W, top - bottom), mat);
    screen.position.set(0, mid, z);
    screen.rotation.y = rot;
    screen.receiveShadow = true;
    g.add(screen);
  }
  box(g, W, 0.13, 0.026, MAT.black, 0, top - 0.065, 0, { cast: false }); // plangitan
  for (const s of [-1, 1]) box(g, 0.04, top - bottom, 0.026, MAT.cloth, s * (W / 2 - 0.02), mid, 0, { cast: false }); // pelipit
  // gawangan kelir
  box(g, W + 0.26, 0.09, 0.09, MAT.woodDark, 0, top + 0.06, 0);
  for (const s of [-1, 1]) {
    box(g, 0.09, top + 0.1, 0.09, MAT.woodDark, s * (W / 2 + 0.1), (top + 0.1) / 2, 0);
    ball(g, 0.05, MAT.gold, s * (W / 2 + 0.1), top + 0.15, 0, { detail: 1 });
  }
  // gedebog (batang pisang) atas dan bawah, tempat wayang ditancapkan
  for (const [y, z] of [[0.33, 0.08], [0.15, 0.2]]) {
    const gd = cyl(g, 0.12, 0.12, W + 0.1, MAT.banana, 0, y, z, 12);
    gd.rotation.z = Math.PI / 2;
  }

  // simpingan: deretan wayang di kanan-kiri kelir, besar di luar, mengecil ke tengah
  const simpingan = [
    ["bima", 0.98, 0.84, 0.095, false],
    ["arjuna2", 0.74, 0.6, 0.105, false],
    ["semar", 0.5, 0.36, 0.115, false],
    ["rahwana", 0.98, -0.86, 0.095, true],
    ["raksasa", 0.66, -0.6, 0.105, true],
  ];
  for (const [name, h, x, z, flip] of simpingan) place(g, createPuppet(name, h, flip), x, 0.4, z);

  // tokoh yang sedang dimainkan: raksasa (kiri) melawan Arjuna (kanan), gunungan di tengah
  const puppets = [
    place(g, createPuppet("raksasa", 0.74, true), -0.42, 0.4, 0.2),
    place(g, createPuppet("arjuna", 0.8, false), 0.48, 0.4, 0.21),
    place(g, createPuppet("gunungan", 1.0, false), 0, 0.4, 0.16),
  ];
  for (const p of puppets) p.userData.rest = p.position.clone();

  // kotak wayang di kiri dalang, dengan cempala dan keprak
  const kotak = place(g, new THREE.Group(), -0.95, 0, 0.85);
  box(kotak, 0.95, 0.42, 0.5, MAT.woodDark, 0, 0.21, 0);
  box(kotak, 0.97, 0.05, 0.52, MAT.wood, 0, 0.445, 0);
  box(kotak, 0.95, 0.02, 0.012, MAT.gold, 0, 0.36, 0.256, { cast: false });
  for (let i = 0; i < 3; i++) box(kotak, 0.12, 0.16, 0.006, MAT.brass, 0.47, 0.25, -0.12 + i * 0.12, { cast: false }); // keprak
  const cempala = cyl(kotak, 0.025, 0.03, 0.14, MAT.woodDark, -0.2, 0.495, 0.05, 8);
  cempala.rotation.z = Math.PI / 2;

  // Blencong: lampu minyak di depan kelir, sumber cahaya bayangan wayang.
  box(g, 0.04, 0.04, 0.8, MAT.woodDark, 0, 2.0, 0.4, { cast: false });
  cyl(g, 0.006, 0.006, 0.5, MAT.black, 0, 1.75, 0.8, 4, { cast: false });
  const lamp = cyl(g, 0.08, 0.05, 0.1, MAT.brass, 0, 1.45, 0.8, 8, { cast: false });
  box(lamp, 0.03, 0.03, 0.1, MAT.brass, 0, 0.03, 0.06, { cast: false }); // cucuk (paruh)
  const flame = cyl(g, 0, 0.022, 0.06, MAT.flame, 0, 1.53, 0.86, 6, { cast: false });
  flame.visible = false;
  const light = new THREE.PointLight(0xffb35c, 0, 6, 2);
  light.position.set(0, 1.55, 0.86);
  light.shadow.mapSize.set(1024, 1024);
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
