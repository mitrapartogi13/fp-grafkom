// Aksesori interior dalem: pusaka, lukisan, lampu tradisional, dan perabot kecil.
// Semua dibangun dari geometri dasar + tekstur canvas prosedural (tanpa file gambar).
// Benda dinding: titik asal di bidang dinding, menghadap +z. Benda lantai: asal di lantai.
import * as THREE from "three";
import { MAT, box, cyl, ball, place, tag, rng } from "./lib.js";
import { makeCanvas, toTexture } from "./textures.js";
// Lukisan asli (domain publik, Wikimedia Commons). Lihat src/assets/lukisan/SUMBER.md.
import suriosubrotoUrl from "./assets/lukisan/suriosubroto-pemandangan.jpg";
import radenSalehUrl from "./assets/lukisan/raden-saleh-merapi.jpg";
import wayangBeberUrl from "./assets/lukisan/wayang-beber-remeng.jpg";
// Foto lawas keluarga Kasunanan Surakarta (Tropenmuseum/KITLV), diberi nada sepia.
import fotoPriaUrl from "./assets/foto/pakubuwana-x.jpg";
import fotoWanitaUrl from "./assets/foto/ratu-pakubuwana.jpg";
import fotoKeluargaUrl from "./assets/foto/keluarga-pakubuwana-x.jpg";

const V2 = (x, y) => new THREE.Vector2(x, y);
const Y_AXIS = new THREE.Vector3(0, 1, 0);

function addMesh(parent, geo, mat, x, y, z, cast = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = cast;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

// Benda putar (guci, bokor, cupu, semprong): profil [jari-jari, tinggi] dari bawah ke atas.
function lathe(parent, profile, mat, x = 0, y = 0, z = 0, seg = 18, cast = true) {
  return addMesh(parent, new THREE.LatheGeometry(profile.map(([r, h]) => V2(r, h)), seg), mat, x, y, z, cast);
}

// Bentuk 2D (bidang xy) ditebalkan ke arah +z mulai dari z.
function extrude(parent, shape, depth, mat, x = 0, y = 0, z = 0, cast = true) {
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 10 });
  return addMesh(parent, geo, mat, x, y, z, cast);
}

// Silinder dari titik a ke b (lipatan kain, tangkai, lengan lampu).
function rod(parent, a, b, r, mat, seg = 8, cast = true) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const m = cyl(parent, r, r, dir.length(), mat, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, seg, { cast });
  m.quaternion.setFromUnitVectors(Y_AXIS, dir.normalize());
  return m;
}

const shapeOf = (pts) => new THREE.Shape(pts.map(([x, y]) => V2(x, y)));

// Mahkota ukir berbentuk gunungan kecil (dipakai pada bingkai, lemari, gawangan).
function crownShape(w, h) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0);
  s.lineTo(w / 2, 0);
  s.quadraticCurveTo(w * 0.42, h * 0.35, w * 0.22, h * 0.45);
  s.quadraticCurveTo(w * 0.12, h * 0.95, 0, h);
  s.quadraticCurveTo(-w * 0.12, h * 0.95, -w * 0.22, h * 0.45);
  s.quadraticCurveTo(-w * 0.42, h * 0.35, -w / 2, 0);
  return s;
}

// =====================================================================
// Tekstur canvas
// =====================================================================
const texCache = new Map();
const cached = (key, make) => {
  if (!texCache.has(key)) texCache.set(key, make());
  return texCache.get(key);
};

function grain(g, w, h, seed, amount, alpha) {
  const rand = rng(seed);
  for (let i = 0; i < amount; i++) {
    const v = rand() < 0.5 ? 255 : 0;
    g.fillStyle = `rgba(${v},${v},${v},${alpha})`;
    g.fillRect(rand() * w, rand() * h, 1 + rand() * 2, 1 + rand() * 2);
  }
}

// Batik: parang (diagonal) atau kawung (empat elips). Ubin dapat diulang.
function batikTexture(kind) {
  const S = 256;
  const [c, g] = makeCanvas(S, S);
  g.fillStyle = "#ead8b0";
  g.fillRect(0, 0, S, S);
  if (kind === "kawung") {
    const n = 4;
    const t = S / n;
    g.fillStyle = "#4a2a14";
    g.fillRect(0, 0, S, S);
    for (let i = 0; i <= n; i++) {
      for (let j = 0; j <= n; j++) {
        const x = i * t;
        const y = j * t;
        g.fillStyle = "#d9b77e";
        for (let k = 0; k < 4; k++) {
          g.beginPath();
          g.ellipse(x + Math.cos((k * Math.PI) / 2) * t * 0.26, y + Math.sin((k * Math.PI) / 2) * t * 0.26, t * 0.22, t * 0.12, (k * Math.PI) / 2, 0, Math.PI * 2);
          g.fill();
        }
        g.fillStyle = "#8a4a1e";
        g.beginPath();
        g.arc(x, y, t * 0.06, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.arc(x + t / 2, y + t / 2, t * 0.05, 0, Math.PI * 2);
        g.fill();
      }
    }
    return toTexture(c);
  }
  // parang rusak: pita diagonal berisi bentuk S, dipisah garis mlinjon
  const P = S / 2; // periode diagonal (dua pita per ubin agar tetap mulus)
  g.save();
  for (let off = -2 * S; off < 2 * S; off += P) {
    // pita gelap
    g.fillStyle = "#5c3418";
    g.beginPath();
    g.moveTo(off, 0);
    g.lineTo(off + P * 0.55, 0);
    g.lineTo(off + P * 0.55 + S, S);
    g.lineTo(off + S, S);
    g.fill();
    // bentuk S berulang sepanjang pita
    g.strokeStyle = "#ead8b0";
    g.lineWidth = 5;
    for (let k = -2; k < 6; k++) {
      const x = off + P * 0.27 + k * (S / 4);
      const y = k * (S / 4);
      g.beginPath();
      g.moveTo(x - 14, y - 14);
      g.bezierCurveTo(x + 18, y - 18, x - 18, y + 18, x + 14, y + 14);
      g.stroke();
    }
    // mlinjon: belah ketupat kecil di pita terang
    g.fillStyle = "#8a4a1e";
    for (let k = -2; k < 6; k++) {
      const x = off + P * 0.78 + k * (S / 4);
      const y = k * (S / 4) + S / 8;
      g.beginPath();
      g.moveTo(x, y - 7);
      g.lineTo(x + 7, y);
      g.lineTo(x, y + 7);
      g.lineTo(x - 7, y);
      g.fill();
    }
  }
  g.restore();
  return toTexture(c);
}

// Anyaman pandan (klasa): lajur selang-seling atas-bawah.
function klasaTexture() {
  const S = 256;
  const n = 16;
  const t = S / n;
  const [c, g] = makeCanvas(S, S);
  const rand = rng(23);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const over = (i + j) % 2 === 0;
      const k = 0.9 + rand() * 0.15;
      const base = over ? [214, 190, 128] : [186, 158, 98];
      g.fillStyle = `rgb(${base.map((v) => Math.round(v * k)).join(",")})`;
      g.fillRect(i * t, j * t, t, t);
      g.fillStyle = "rgba(80,55,20,0.25)";
      if (over) g.fillRect(i * t, j * t, t, 1.5);
      else g.fillRect(i * t, j * t, 1.5, t);
    }
  }
  // pinggiran warna (motif pada tikar)
  g.fillStyle = "rgba(150,40,30,0.35)";
  for (let j = 0; j < n; j += 6) g.fillRect(0, j * t, S, t);
  return toTexture(c);
}

// Porselen biru-putih: u melingkari guci, v dari kaki ke mulut.
function porcelainTexture() {
  const W = 512;
  const H = 256;
  const [c, g] = makeCanvas(W, H);
  g.fillStyle = "#f4f2ea";
  g.fillRect(0, 0, W, H);
  const blue = "#24448f";
  g.fillStyle = blue;
  for (const [y, h] of [[8, 10], [26, 4], [H - 22, 10], [H - 34, 3]]) g.fillRect(0, y, W, h);
  // pita tumpal di leher
  for (let x = 0; x < W; x += 32) {
    g.beginPath();
    g.moveTo(x, H - 34);
    g.lineTo(x + 16, H - 64);
    g.lineTo(x + 32, H - 34);
    g.fill();
  }
  // bunga peoni & sulur di badan
  g.strokeStyle = blue;
  g.lineWidth = 3;
  g.beginPath();
  for (let x = 0; x <= W; x += 8) g.lineTo(x, 120 + Math.sin((x / W) * Math.PI * 6) * 30);
  g.stroke();
  for (let i = 0; i < 6; i++) {
    const x = (i + 0.5) * (W / 6);
    const y = 120 + Math.sin(((i + 0.5) / 6) * Math.PI * 6) * 30;
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      g.beginPath();
      g.ellipse(x + Math.cos(a) * 12, y + Math.sin(a) * 12, 10, 6, a, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = "#f4f2ea";
    g.beginPath();
    g.arc(x, y, 5, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = blue;
  }
  return toTexture(c);
}

function clockFaceTexture() {
  const S = 256;
  const [c, g] = makeCanvas(S, S);
  g.fillStyle = "#efe6cf";
  g.fillRect(0, 0, S, S);
  g.translate(S / 2, S / 2);
  g.fillStyle = "#2a2018";
  g.font = "bold 26px serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  const roman = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  roman.forEach((r, i) => {
    const a = (i / 12) * Math.PI * 2;
    g.save();
    g.translate(Math.sin(a) * 96, -Math.cos(a) * 96);
    g.rotate(a);
    g.fillText(r, 0, 0);
    g.restore();
  });
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    const r0 = i % 5 ? 118 : 112;
    g.lineWidth = i % 5 ? 1 : 3;
    g.strokeStyle = "#2a2018";
    g.beginPath();
    g.moveTo(Math.sin(a) * r0, -Math.cos(a) * r0);
    g.lineTo(Math.sin(a) * 124, -Math.cos(a) * 124);
    g.stroke();
  }
  // jarum 10.10
  const hand = (a, len, w) => {
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(Math.sin(a) * len, -Math.cos(a) * len);
    g.stroke();
  };
  hand((10.17 / 12) * Math.PI * 2, 55, 6);
  hand((10 / 60) * Math.PI * 2, 85, 4);
  g.beginPath();
  g.arc(0, 0, 7, 0, Math.PI * 2);
  g.fill();
  return toTexture(c);
}

// Material dari file gambar; tekstur dimuat asinkron (sementara tampil polos).
const loader = new THREE.TextureLoader();
const imageMat = (url) =>
  cached(`img:${url}`, () => {
    const tex = loader.load(url);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return new THREE.MeshLambertMaterial({ map: tex, color: 0xffffff });
  });

const texMat = (key, make, extra = {}) =>
  cached(`mat:${key}`, () => new THREE.MeshLambertMaterial({ map: cached(key, make), ...extra }));

// Material bertekstur dengan pengulangan khusus (klon tekstur, gambar dipakai bersama).
function repeatMat(key, make, rx, ry, extra = {}) {
  const tex = cached(key, make).clone();
  tex.repeat.set(rx, ry);
  tex.needsUpdate = true;
  return new THREE.MeshLambertMaterial({ map: tex, ...extra });
}

// =====================================================================
// Pajangan dinding
// =====================================================================

// Bingkai jati berprofil dengan lis emas; titik asal di tengah gambar.
export function createFramedPicture(w, h, material, { frame = 0.07, crown = false } = {}) {
  const g = new THREE.Group();
  const d = 0.045;
  const f = frame;
  for (const s of [-1, 1]) {
    box(g, w + 2 * f, f, d, MAT.woodDark, 0, s * (h / 2 + f / 2), d / 2);
    box(g, f, h, d, MAT.woodDark, s * (w / 2 + f / 2), 0, d / 2);
    // lis dalam berwarna emas
    box(g, w + 0.02, 0.012, 0.012, MAT.gold, 0, s * (h / 2 + 0.002), d - 0.006, { cast: false });
    box(g, 0.012, h, 0.012, MAT.gold, s * (w / 2 + 0.002), 0, d - 0.006, { cast: false });
    // lis luar menonjol
    box(g, w + 2 * f + 0.02, 0.018, d + 0.012, MAT.wood, 0, s * (h / 2 + f), d / 2, { cast: false });
  }
  addMesh(g, new THREE.PlaneGeometry(w, h), material, 0, 0, d - 0.015, false);
  box(g, w, h, 0.01, MAT.woodDark, 0, 0, 0.005, { cast: false }); // papan belakang
  if (crown) {
    extrude(g, crownShape(w * 0.55, 0.16), 0.03, MAT.woodDark, 0, h / 2 + f, 0.008);
    ball(g, 0.025, MAT.gold, 0, h / 2 + f + 0.1, 0.045, { detail: 1, cast: false });
  }
  return g;
}

// Abdullah Suriosubroto, pemandangan gunung (cat minyak, 65 x 95 cm), rasio 1000:687.
export function createMooiIndiePainting() {
  return tag(createFramedPicture(1.4, 0.962, imageMat(suriosubrotoUrl), { frame: 0.09, crown: true }), "lukisan-pemandangan");
}

// Raden Saleh, Javanese Landscape with Gunung Merapi and Horseman (±1867), rasio 1024:695.
export function createRadenSalehPainting() {
  return tag(createFramedPicture(0.72, 0.489, imageMat(radenSalehUrl), { frame: 0.07 }), "lukisan-raden-saleh");
}

// Wayang beber Remeng Mangunjoyo, Gunungkidul (abad ke-18), rasio 618:557.
export function createWayangPainting() {
  return tag(createFramedPicture(0.8, 0.721, imageMat(wayangBeberUrl), { frame: 0.08, crown: true }), "lukisan-wayang");
}

// pria: Pakubuwana X; wanita: Kangjeng Ratu Pakubuwana; keluarga: Pakubuwana X bersama
// permaisuri dan putrinya. Ukuran bingkai mengikuti rasio foto.
const PHOTOS = {
  pria: { url: fotoPriaUrl, size: [0.42, 0.52] },
  wanita: { url: fotoWanitaUrl, size: [0.42, 0.52] },
  keluarga: { url: fotoKeluargaUrl, size: [0.44, 0.64] },
};
export function createSepiaPortrait(kind = "pria") {
  const { url, size } = PHOTOS[kind];
  return tag(createFramedPicture(...size, imageMat(url), { frame: 0.06, crown: true }), "foto-sepia");
}

// Pamor: pola lapisan logam pada bilah, garis keperakan berkelok di atas besi gelap.
function pamorTexture() {
  const W = 128;
  const H = 512;
  const [c, g] = makeCanvas(W, H);
  const rand = rng(13);
  g.fillStyle = "#4a4c52";
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) {
    const x0 = rand() * W;
    const amp = 3 + rand() * 9;
    const k = 2 + Math.floor(rand() * 5); // kelipatan bulat agar ubin mulus
    const ph = rand() * Math.PI * 2;
    const v = 150 + Math.floor(rand() * 90);
    g.strokeStyle = `rgba(${v},${v},${v + 8},${0.35 + rand() * 0.45})`;
    g.lineWidth = 0.8 + rand() * 2.2;
    for (const dx of [-W, 0, W]) {
      g.beginPath();
      for (let y = 0; y <= H; y += 4) {
        const x = x0 + dx + Math.sin((y / H) * Math.PI * 2 * k + ph) * amp + Math.sin((y / H) * Math.PI * 2 * (k * 3) + ph) * amp * 0.25;
        if (y === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.stroke();
    }
  }
  grain(g, W, H, 4, 3000, 0.08);
  return toTexture(c);
}

const pamorMat = (key, ru, rv) =>
  cached(`pamor:${key}`, () => {
    const tex = cached("pamor", pamorTexture).clone();
    tex.repeat.set(ru, rv);
    tex.offset.set(0.5, 0);
    tex.needsUpdate = true;
    return new THREE.MeshPhongMaterial({ map: tex, specular: 0x9a9a9a, shininess: 70 });
  });

// Bilah ber-luk (berlekuk): sumbu bilah berkelok sinus sebanyak `luk`, melebar di
// pangkal (gandhik di satu sisi, greneng bergerigi di sisi lain), lalu meruncing.
// Bidang xy, pangkal di y = 0, ujung di y = L; tebal ke arah z (berpusat di 0).
function lukBladeGeometry(L, W, luk, amp) {
  const n = 80;
  const left = [];
  const right = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const y = t * L;
    const a = amp * Math.min(1, t * 6) * (1 - t * 0.6); // kelokan muncul setelah pangkal
    const c = a * Math.sin(luk * Math.PI * Math.min(t / 0.92, 1));
    const hw = (W / 2) * Math.pow(1 - t, 0.7) * (1 + 0.25 * Math.exp(-t * 18));
    const gandhik = t < 0.12 ? W * 0.18 * (1 - t / 0.12) : 0;
    const greneng = t < 0.1 ? Math.abs(Math.sin(t * 90)) * W * 0.12 : 0;
    left.push(V2(c - hw - greneng, y));
    right.push(V2(c + hw + gandhik, y));
  }
  const shape = new THREE.Shape([...left, ...right.reverse()]);
  const T = 0.0035;
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: T, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.0012, bevelSegments: 1, curveSegments: 4,
  });
  geo.translate(0, 0, -T / 2);
  return geo;
}

// Keris telanjang (tanpa warangka) dengan bilah luk; asal di dasar hulu, bilah ke atas.
export function createKerisLuk(luk = 13) {
  const g = tag(new THREE.Group(), "keris");
  const L = 0.34;
  const W = 0.04;
  // hulu (gaya Surakarta: tunggak semi) dan mendak emas
  const hulu = lathe(g, [[0, 0], [0.016, 0.004], [0.02, 0.03], [0.017, 0.06], [0.021, 0.08], [0.014, 0.095], [0, 0.098]], MAT.ebony, 0, 0, 0, 10);
  hulu.scale.z = 0.75;
  hulu.rotation.z = 0.12;
  cyl(g, 0.021, 0.02, 0.014, MAT.gold, 0.006, 0.104, 0, 10, { cast: false }); // mendak
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ball(g, 0.004, MAT.cloth, 0.006 + Math.cos(a) * 0.02, 0.104, Math.sin(a) * 0.02, { cast: false }); // permata mendak
  }
  // ganja: palang di pangkal bilah, ujungnya melancip seperti kepala cecak
  const ganja = new THREE.Shape([V2(-0.022, 0), V2(0.03, 0), V2(0.034, 0.006), V2(0.026, 0.011), V2(-0.024, 0.011), V2(-0.03, 0.004)]);
  const gg = new THREE.ExtrudeGeometry(ganja, { depth: 0.008, bevelEnabled: false });
  gg.translate(0, 0, -0.004);
  addMesh(g, gg, pamorMat("ganja", 20, 6), 0.006, 0.111, 0);
  const blade = addMesh(g, lukBladeGeometry(L, W, luk, 0.009), pamorMat("bilah", 20, 2.6), 0.006, 0.122, 0);
  blade.castShadow = true;
  return g;
}

// Keris tersarung; titik asal di ujung atas hulu, memanjang ke bawah (-y).
export function createKeris(pendok = MAT.gold) {
  const g = new THREE.Group();
  const hulu = cyl(g, 0.013, 0.017, 0.085, MAT.ebony, 0.01, -0.045, 0, 8);
  hulu.rotation.z = -0.28; // hulu menunduk (nunduk)
  cyl(g, 0.02, 0.02, 0.014, MAT.gold, 0, -0.092, 0, 10); // mendak
  // warangka gayaman: bentuk perahu di pangkal sarung
  const gayaman = new THREE.Shape();
  gayaman.moveTo(-0.11, 0.0);
  gayaman.quadraticCurveTo(-0.09, 0.035, -0.03, 0.03);
  gayaman.quadraticCurveTo(0.01, 0.048, 0.05, 0.034);
  gayaman.quadraticCurveTo(0.1, 0.028, 0.12, 0.046);
  gayaman.quadraticCurveTo(0.11, -0.012, 0.05, -0.03);
  gayaman.lineTo(-0.04, -0.03);
  gayaman.quadraticCurveTo(-0.1, -0.026, -0.11, 0);
  extrude(g, gayaman, 0.034, MAT.woodLight, -0.005, -0.13, -0.017);
  box(g, 0.032, 0.34, 0.022, MAT.woodLight, 0, -0.33, 0); // gandar
  box(g, 0.038, 0.28, 0.028, pendok, 0, -0.33, 0); // pendok logam
  for (let i = 0; i < 4; i++) box(g, 0.04, 0.006, 0.03, MAT.woodDark, 0, -0.22 - i * 0.07, 0, { cast: false });
  cyl(g, 0.019, 0.004, 0.05, pendok, 0, -0.5, 0, 8); // buntut
  return g;
}

// Blawong: papan ukir tempat keris disandarkan berdiri di dinding.
export function createBlawong() {
  const g = tag(new THREE.Group(), "keris");
  const W = 0.9;
  const s = new THREE.Shape();
  s.moveTo(-W / 2, 0);
  s.lineTo(W / 2, 0);
  s.lineTo(W / 2, 0.3);
  s.quadraticCurveTo(W * 0.48, 0.5, W * 0.3, 0.5);
  s.quadraticCurveTo(W * 0.2, 0.52, W * 0.15, 0.62);
  s.quadraticCurveTo(W * 0.08, 0.8, 0, 0.82);
  s.quadraticCurveTo(-W * 0.08, 0.8, -W * 0.15, 0.62);
  s.quadraticCurveTo(-W * 0.2, 0.52, -W * 0.3, 0.5);
  s.quadraticCurveTo(-W * 0.48, 0.5, -W / 2, 0.3);
  s.closePath();
  extrude(g, s, 0.035, MAT.woodDark, 0, 0, 0);
  // relief emas (prada): garuda bergaya, sayap terbentang di puncak
  const gold = (sh, z = 0.035) => extrude(g, sh, 0.008, MAT.gold, 0, 0, z, false);
  gold(crownShape(0.18, 0.24)).position.y = 0.55;
  for (const d of [-1, 1]) {
    const wing = shapeOf([[0, 0], [d * 0.2, 0.08], [d * 0.3, 0.02], [d * 0.22, -0.01], [d * 0.12, 0.02]]);
    gold(wing).position.y = 0.58;
  }
  ball(g, 0.03, MAT.gold, 0, 0.6, 0.05, { detail: 1, cast: false });
  // rak bawah berlubang tempat ujung sarung
  box(g, 0.84, 0.05, 0.14, MAT.wood, 0, 0.04, 0.07);
  box(g, 0.84, 0.02, 0.012, MAT.gold, 0, 0.06, 0.142, { cast: false });
  // palang atas tempat warangka bersandar
  box(g, 0.7, 0.03, 0.06, MAT.wood, 0, 0.4, 0.05);
  // dua keris tersarung mengapit keris luk 13 yang dihunus (bilah ke atas)
  place(g, createKeris(MAT.gold), -0.25, 0.62, 0.1);
  place(g, createKeris(MAT.silver), 0.25, 0.62, 0.1);
  box(g, 0.08, 0.05, 0.06, MAT.wood, 0, 0.09, 0.1); // dudukan hulu
  place(g, createKerisLuk(13), 0, 0.115, 0.1);
  return g;
}

// =====================================================================
// Perabot berdiri
// =====================================================================

// Ploncon: rak tombak pusaka; lebar sumbu x, menghadap +z.
export function createPloncon() {
  const g = tag(new THREE.Group(), "tombak");
  box(g, 0.92, 0.1, 0.36, MAT.woodDark, 0, 0.05, 0, { solid: true });
  for (const s of [-1, 1]) box(g, 0.07, 1.32, 0.07, MAT.woodDark, s * 0.42, 0.71, 0);
  box(g, 0.98, 0.09, 0.13, MAT.wood, 0, 1.36, 0);
  box(g, 0.9, 0.06, 0.1, MAT.wood, 0, 0.72, 0);
  for (const s of [-1, 1]) ball(g, 0.045, MAT.gold, s * 0.46, 1.44, 0, { detail: 1 });
  extrude(g, crownShape(0.5, 0.22), 0.03, MAT.woodDark, 0, 1.4, -0.015);
  ball(g, 0.03, MAT.gold, 0, 1.52, 0.03, { detail: 1, cast: false });
  for (let i = 0; i < 5; i++) {
    const x = -0.3 + i * 0.15;
    const top = 2.35 + (i % 2) * 0.08;
    cyl(g, 0.014, 0.016, top - 0.1, i === 2 ? MAT.cloth : MAT.wood, x, 0.1 + (top - 0.1) / 2, 0, 6); // landeyan
    cyl(g, 0.024, 0.02, 0.05, MAT.gold, x, top, 0, 8); // methuk
    if (i === 2) {
      // tombak terhunus: bilah luk 7 berpamor
      addMesh(g, lukBladeGeometry(0.28, 0.045, 7, 0.006), pamorMat("tombak", 18, 3), x, top + 0.02, 0);
    } else {
      // tombak bersarung (warangka tombak) dengan rumbai merah
      lathe(g, [[0.02, 0], [0.034, 0.06], [0.028, 0.16], [0.012, 0.24], [0, 0.27]], MAT.ebony, x, top + 0.025, 0, 10);
      cyl(g, 0.0, 0.03, 0.07, MAT.cloth, x, top - 0.06, 0, 8, { cast: false });
    }
  }
  return g;
}

// Jam dinding bandul; bandul berayun sesuai T = 2π√(L/g).
export function createWallClock() {
  const g = tag(new THREE.Group(), "jam-bandul");
  const W = 0.42;
  const D = 0.16;
  box(g, W, 1.05, 0.02, MAT.ebony, 0, 0.525, 0.01); // papan belakang
  for (const s of [-1, 1]) box(g, 0.035, 1.05, D, MAT.woodDark, s * (W / 2 - 0.0175), 0.525, D / 2);
  box(g, W, 0.44, D, MAT.woodDark, 0, 0.83, D / 2); // badan atas (muka jam)
  box(g, W, 0.08, D, MAT.woodDark, 0, 0.04, D / 2);
  box(g, W + 0.06, 0.04, D + 0.04, MAT.wood, 0, 1.07, D / 2);
  box(g, W + 0.06, 0.04, D + 0.04, MAT.wood, 0, 0.0, D / 2);
  extrude(g, crownShape(0.4, 0.22), 0.05, MAT.woodDark, 0, 1.09, D / 2 - 0.025);
  for (const s of [-1, 0, 1]) ball(g, s ? 0.022 : 0.03, MAT.gold, s * 0.2, s ? 1.12 : 1.33, D / 2, { detail: 1 });
  addMesh(g, new THREE.CircleGeometry(0.145, 32), texMat("clock", clockFaceTexture), 0, 0.84, D + 0.002, false);
  addMesh(g, new THREE.TorusGeometry(0.152, 0.012, 6, 32), MAT.gold, 0, 0.84, D + 0.004, false);
  // jendela kaca bawah dengan bingkai
  box(g, 0.3, 0.025, 0.02, MAT.wood, 0, 0.6, D + 0.005, { cast: false });
  box(g, 0.3, 0.025, 0.02, MAT.wood, 0, 0.09, D + 0.005, { cast: false });
  addMesh(g, new THREE.PlaneGeometry(0.33, 0.5), MAT.glass, 0, 0.345, D + 0.003, false);
  // bandul
  const L = 0.38;
  const pivot = place(g, new THREE.Group(), 0, 0.6, D / 2);
  box(pivot, 0.012, L, 0.006, MAT.gold, 0, -L / 2, 0, { cast: false });
  const bob = cyl(pivot, 0.055, 0.055, 0.012, MAT.gold, 0, -L, 0, 20, { cast: false });
  bob.rotation.x = Math.PI / 2;
  const omega = Math.sqrt(9.81 / L); // ω = 2π/T
  let t = 0;
  g.userData.tick = (dt) => {
    t += dt;
    pivot.rotation.z = 0.12 * Math.sin(omega * t);
  };
  return g;
}

// Pangilon: cermin gantung berbingkai ukir; titik asal di tepi bawah.
export function createPangilon() {
  const g = tag(new THREE.Group(), "pangilon");
  const arch = (w, h) => {
    const s = new THREE.Shape();
    s.moveTo(-w / 2, 0);
    s.lineTo(w / 2, 0);
    s.lineTo(w / 2, h - w / 2);
    s.absarc(0, h - w / 2, w / 2, 0, Math.PI, false);
    s.closePath();
    return s;
  };
  extrude(g, arch(0.56, 0.86), 0.035, MAT.woodDark, 0, 0, 0);
  extrude(g, arch(0.48, 0.79), 0.006, MAT.gold, 0, 0.035, 0.035, false);
  addMesh(g, new THREE.ShapeGeometry(arch(0.44, 0.75), 16), MAT.mirror, 0, 0.055, 0.043, false);
  extrude(g, crownShape(0.42, 0.2), 0.03, MAT.woodDark, 0, 0.8, 0.005);
  ball(g, 0.028, MAT.gold, 0, 0.93, 0.04, { detail: 1, cast: false });
  for (const s of [-1, 1]) ball(g, 0.022, MAT.gold, s * 0.28, 0.02, 0.03, { detail: 1, cast: false });
  return g;
}

// Kinangan: bokor kuningan berisi cupu-cupu (kapur, gambir, tembakau) dan daun sirih.
export function createKinangan() {
  const g = tag(new THREE.Group(), "kinangan");
  lathe(g, [[0, 0], [0.07, 0], [0.08, 0.01], [0.13, 0.04], [0.15, 0.06], [0.14, 0.065], [0, 0.03]], MAT.gold, 0, 0, 0, 24);
  const rand = rng(31);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const x = Math.cos(a) * 0.07;
    const z = Math.sin(a) * 0.07;
    lathe(g, [[0, 0], [0.025, 0], [0.03, 0.02], [0.026, 0.045], [0, 0.045]], MAT.gold, x, 0.03, z, 12);
    lathe(g, [[0.028, 0], [0.024, 0.012], [0.008, 0.02], [0.006, 0.032], [0, 0.034]], MAT.gold, x, 0.075, z, 12); // tutup
  }
  for (let i = 0; i < 5; i++) {
    const leaf = ball(g, 0.04, MAT.leafDark, -0.02 + rand() * 0.04, 0.05 + i * 0.006, -0.01 + rand() * 0.02, { cast: false });
    leaf.scale.set(1, 0.12, 0.6);
    leaf.rotation.y = rand() * Math.PI;
  }
  return g;
}

export function createKecohan() {
  const g = tag(new THREE.Group(), "kinangan");
  lathe(g, [[0, 0], [0.06, 0], [0.055, 0.02], [0.03, 0.08], [0.045, 0.12], [0.1, 0.17], [0.095, 0.175], [0.03, 0.13], [0, 0.13]], MAT.gold, 0, 0, 0, 20);
  return g;
}

// Klasa: tikar anyaman pandan.
export function createKlasa(w = 2.4, d = 1.2) {
  const g = tag(new THREE.Group(), "klasa");
  box(g, w, 0.012, d, repeatMat("klasa", klasaTexture, w / 0.6, d / 0.6), 0, 0.006, 0, { cast: false });
  return g;
}

// Amben (bale-bale): dipan tanpa sandaran beralas klasa; panjang sumbu x, depan +z.
export function createAmben(len = 1.9, dep = 0.95) {
  const g = tag(new THREE.Group(), "amben");
  const H = 0.45;
  box(g, len, 0.06, dep, MAT.wood, 0, H - 0.03, 0);
  for (const s of [-1, 1]) {
    box(g, len, 0.1, 0.05, MAT.woodDark, 0, H - 0.1, s * (dep / 2 - 0.025));
    box(g, 0.05, 0.1, dep, MAT.woodDark, s * (len / 2 - 0.025), H - 0.1, 0);
  }
  for (const x of [-1, 0, 1]) {
    for (const s of [-1, 1]) box(g, 0.08, H - 0.06, 0.08, MAT.woodDark, x * (len / 2 - 0.06), (H - 0.06) / 2, s * (dep / 2 - 0.06));
  }
  box(g, len - 0.08, 0.012, dep - 0.08, repeatMat("klasa", klasaTexture, len / 0.6, dep / 0.6), 0, H + 0.006, 0, { cast: false });
  const pillow = box(g, 0.55, 0.1, 0.32, repeatMat("kawung", () => batikTexture("kawung"), 1, 0.6), -len / 2 + 0.35, H + 0.06, -0.15);
  pillow.rotation.y = 0.08;
  place(g, createKinangan(), len / 2 - 0.35, H + 0.012, 0.05);
  place(g, createKecohan(), len / 2 - 0.25, 0, dep / 2 + 0.25);
  return g;
}

// Gawangan: penyangga kayu untuk menyampirkan kain batik.
export function createGawangan() {
  const g = tag(new THREE.Group(), "gawangan");
  const W = 1.3;
  const H = 1.5;
  for (const s of [-1, 1]) {
    box(g, 0.08, 0.06, 0.46, MAT.woodDark, s * W / 2, 0.03, 0);
    box(g, 0.055, H, 0.055, MAT.wood, s * W / 2, H / 2, 0);
    extrude(g, crownShape(0.16, 0.18), 0.03, MAT.woodDark, s * W / 2, H - 0.02, -0.015);
    ball(g, 0.02, MAT.gold, s * W / 2, H + 0.1, 0.02, { detail: 1, cast: false });
  }
  const rail = cyl(g, 0.022, 0.022, W, MAT.woodDark, 0, H - 0.08, 0, 10);
  rail.rotation.z = Math.PI / 2;
  const low = cyl(g, 0.018, 0.018, W, MAT.woodDark, 0, 0.32, 0, 8);
  low.rotation.z = Math.PI / 2;
  // kain batik parang tersampir di palang (dua sisi + lipatan atas)
  const cw = 1.1;
  const cloth = repeatMat("parang", () => batikTexture("parang"), 2.2, 2, { side: THREE.DoubleSide });
  for (const [s, len] of [[1, 0.95], [-1, 1.05]]) {
    const p = addMesh(g, new THREE.PlaneGeometry(cw, len), cloth, 0, H - 0.08 - len / 2, s * 0.03);
    p.rotation.x = s * 0.07;
  }
  const fold = addMesh(g, new THREE.CylinderGeometry(0.03, 0.03, cw, 10, 1, true, 0, Math.PI), cloth, 0, H - 0.08, 0, false);
  fold.rotation.z = Math.PI / 2;
  return g;
}

// Guci porselen biru-putih (pengaruh Tionghoa); titik asal di dasar.
export function createGuci(h = 0.45) {
  const g = tag(new THREE.Group(), "guci");
  const k = h / 0.45;
  const prof = [[0, 0], [0.08, 0], [0.09, 0.02], [0.15, 0.12], [0.17, 0.2], [0.15, 0.3], [0.08, 0.37], [0.06, 0.4], [0.075, 0.44], [0.07, 0.45], [0.05, 0.43]];
  lathe(g, prof.map(([r, y]) => [r * k, y * k]), texMat("porselen", porcelainTexture), 0, 0, 0, 28);
  cyl(g, 0.05 * k, 0.05 * k, 0.005, MAT.ebony, 0, 0.425 * k, 0, 16, { cast: false });
  return g;
}

// Meja konsol menempel dinding dengan dua guci dan bokor bunga.
export function createConsoleTable() {
  const g = new THREE.Group();
  const W = 1.1;
  const D = 0.38;
  const H = 0.8;
  box(g, W + 0.06, 0.04, D + 0.04, MAT.wood, 0, H - 0.02, 0);
  box(g, W - 0.04, 0.12, 0.025, MAT.woodDark, 0, H - 0.1, D / 2 - 0.02);
  for (let i = -2; i <= 2; i++) ball(g, 0.015, MAT.gold, i * 0.2, H - 0.1, D / 2 - 0.005, { detail: 0, cast: false });
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = cyl(g, 0.028, 0.02, H - 0.04, MAT.woodDark, sx * (W / 2 - 0.05), (H - 0.04) / 2, sz * (D / 2 - 0.05), 8);
      leg.rotation.z = sx * 0.03;
    }
  }
  box(g, W - 0.1, 0.03, D - 0.08, MAT.wood, 0, 0.16, 0);
  place(g, createGuci(0.45), -0.32, H, 0);
  place(g, createGuci(0.28), 0.34, H, 0.02);
  place(g, createGuci(0.36), 0.25, 0.175, 0); // guci di rak bawah
  // bokor kuningan berisi melati & mawar
  const bokor = place(g, new THREE.Group(), 0.0, H, 0.05);
  lathe(bokor, [[0, 0], [0.05, 0], [0.045, 0.03], [0.1, 0.06], [0.11, 0.08], [0, 0.07]], MAT.gold, 0, 0, 0, 20);
  const rand = rng(5);
  for (let i = 0; i < 18; i++) {
    const a = rand() * Math.PI * 2;
    const r = rand() * 0.08;
    ball(bokor, 0.012 + rand() * 0.008, i % 4 ? MAT.white : MAT.cloth, Math.cos(a) * r, 0.08 + rand() * 0.02, Math.sin(a) * r, { cast: false });
  }
  return g;
}

// Peti kayu jati (kothak) bersabuk kuningan untuk menyimpan kain dan pusaka.
export function createPeti() {
  const g = tag(new THREE.Group(), "peti");
  const W = 0.95;
  const D = 0.55;
  box(g, W, 0.42, D, MAT.woodDark, 0, 0.27, 0, { solid: true });
  box(g, W + 0.04, 0.06, D + 0.04, MAT.wood, 0, 0.03, 0);
  box(g, W + 0.04, 0.1, D + 0.04, MAT.wood, 0, 0.53, 0);
  box(g, W - 0.04, 0.05, D - 0.04, MAT.woodDark, 0, 0.6, 0);
  for (const x of [-0.3, 0.3]) box(g, 0.05, 0.56, D + 0.05, MAT.gold, x, 0.3, 0, { cast: false });
  box(g, 0.1, 0.14, 0.012, MAT.gold, 0, 0.42, D / 2 + 0.02, { cast: false }); // plat kunci
  box(g, 0.02, 0.05, 0.016, MAT.black, 0, 0.4, D / 2 + 0.024, { cast: false });
  for (const s of [-1, 1]) {
    const h = addMesh(g, new THREE.TorusGeometry(0.045, 0.008, 6, 12, Math.PI), MAT.gold, s * (W / 2 + 0.02), 0.36, 0, false);
    h.rotation.set(Math.PI, s * Math.PI / 2, 0);
  }
  return g;
}

// Meja sesaji kecil di depan senthong tengah: bokor kembang dan pedupaan.
export function createSesaji() {
  const g = tag(new THREE.Group(), "sesaji");
  box(g, 0.56, 0.035, 0.34, MAT.wood, 0, 0.3, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, 0.04, 0.28, 0.04, MAT.woodDark, sx * 0.24, 0.14, sz * 0.13);
  const bokor = place(g, new THREE.Group(), -0.12, 0.318, 0);
  lathe(bokor, [[0, 0], [0.04, 0], [0.035, 0.025], [0.09, 0.05], [0.095, 0.065], [0, 0.055]], MAT.gold, 0, 0, 0, 20);
  const rand = rng(77);
  for (let i = 0; i < 16; i++) {
    const a = rand() * Math.PI * 2;
    const r = rand() * 0.07;
    ball(bokor, 0.011 + rand() * 0.006, i % 3 ? MAT.white : MAT.cloth, Math.cos(a) * r, 0.065 + rand() * 0.015, Math.sin(a) * r, { cast: false });
  }
  // pedupaan berkaki tiga dengan tutup berlubang
  const dupa = place(g, new THREE.Group(), 0.14, 0.318, 0);
  lathe(dupa, [[0, 0.03], [0.05, 0.03], [0.06, 0.06], [0.055, 0.09], [0.04, 0.1], [0, 0.1]], MAT.gold, 0, 0, 0, 16);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    cyl(dupa, 0.006, 0.008, 0.03, MAT.gold, Math.cos(a) * 0.04, 0.015, Math.sin(a) * 0.04, 6, { cast: false });
  }
  lathe(dupa, [[0.045, 0], [0.04, 0.03], [0.015, 0.06], [0.008, 0.08], [0, 0.085]], MAT.gold, 0, 0.1, 0, 12);
  for (let i = 0; i < 3; i++) cyl(dupa, 0.002, 0.002, 0.12, MAT.cloth, -0.02 + i * 0.02, 0.24, 0.03, 4, { cast: false }); // batang dupa
  return g;
}

// Tebeng: panel ukir lung-lungan (sulur) berlapis prada di atas pintu senthong tengah.
export function createTebeng(w = 1.5, h = 0.46) {
  const g = tag(new THREE.Group(), "tebeng");
  box(g, w, h, 0.025, MAT.ebony, 0, h / 2, 0.0125);
  for (const s of [-1, 1]) {
    box(g, w, 0.03, 0.035, MAT.gold, 0, s > 0 ? h - 0.015 : 0.015, 0.02, { cast: false });
    box(g, 0.03, h, 0.035, MAT.gold, s * (w / 2 - 0.015), h / 2, 0.02, { cast: false });
  }
  // sulur spiral: dua pasang di tiap sisi, simetris
  const spiral = (cx, cy, R, dir, turns, a0) => {
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const a = a0 + dir * t * turns * Math.PI * 2;
      const r = R * (1 - 0.75 * t);
      pts.push(new THREE.Vector3(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 0.03));
    }
    return pts;
  };
  const tube = (pts, r) =>
    addMesh(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, 5), MAT.gold, 0, 0, 0, false);
  for (const s of [-1, 1]) {
    for (const [cx, R, turns] of [[0.25, 0.12, 1.1], [0.52, 0.09, 1.0]]) {
      const cy = h / 2;
      const pts = spiral(s * cx, cy, R, s, turns, s > 0 ? Math.PI : 0);
      tube(pts, 0.01);
      // tangkai dari pusat menuju awal spiral
      tube([new THREE.Vector3(0, 0.08, 0.03), new THREE.Vector3(s * cx * 0.5, cy - 0.12, 0.03), pts[0]], 0.009);
      // daun kecil di ujung spiral
      const leaf = ball(g, 0.03, MAT.gold, s * (cx + R * 0.8), cy + 0.1, 0.03, { cast: false });
      leaf.scale.set(1.4, 0.5, 0.4);
      leaf.rotation.z = s * 0.6;
    }
  }
  // kuncup tengah (sorot) berbentuk tetesan
  const bud = new THREE.Shape();
  bud.moveTo(0, 0.04);
  bud.quadraticCurveTo(0.09, 0.14, 0, 0.36);
  bud.quadraticCurveTo(-0.09, 0.14, 0, 0.04);
  extrude(g, bud, 0.02, MAT.gold, 0, 0, 0.025, false);
  ball(g, 0.035, MAT.cloth, 0, 0.17, 0.05, { detail: 1, cast: false });
  return g;
}

// =====================================================================
// Lampu tradisional (bisa dinyalakan/dimatikan seperti lampu gantung)
// =====================================================================

// Kap kaca susu menyala saat lampu hidup, kembali putih susu saat padam.
const GLOW = new THREE.MeshBasicMaterial({ color: 0xfff0c8, side: THREE.DoubleSide });
function glowing(mesh) {
  mesh.material = GLOW;
  mesh.userData.onMat = GLOW;
  mesh.userData.offMat = MAT.milkGlass;
  return mesh;
}

// Lampu robyong: rangka kuningan melingkar dengan kap kaca susu.
export function createRobyong(len = 1.3) {
  const g = tag(new THREE.Group(), "robyong");
  cyl(g, 0.012, 0.012, len, MAT.black, 0, -len / 2, 0, 4, { cast: false });
  const y = -len;
  lathe(g, [[0, 0.1], [0.08, 0.1], [0.06, 0.06], [0.035, 0.0], [0.06, -0.08], [0.11, -0.16], [0.06, -0.2], [0.03, -0.3], [0, -0.32]], MAT.gold, 0, y, 0, 16);
  const bulbs = [];
  // kap besar di tengah bawah
  const shade = lathe(g, [[0.04, 0], [0.12, -0.04], [0.2, -0.14], [0.22, -0.2], [0, -0.17]], MAT.milkGlass, 0, y - 0.22, 0, 20, false);
  bulbs.push(glowing(shade));
  const R = 0.42;
  const ringY = y - 0.12;
  const ringMesh = addMesh(g, new THREE.TorusGeometry(R, 0.012, 6, 36), MAT.gold, 0, ringY, 0, false);
  ringMesh.rotation.x = Math.PI / 2;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const x = Math.cos(a) * R;
    const z = Math.sin(a) * R;
    rod(g, new THREE.Vector3(0, y - 0.1, 0), new THREE.Vector3(x, ringY + 0.02, z), 0.01, MAT.gold, 6, false);
    // rantai hias dari puncak ke lingkar
    rod(g, new THREE.Vector3(0, y + 0.08, 0), new THREE.Vector3(x, ringY, z), 0.004, MAT.gold, 4, false);
    lathe(g, [[0, 0], [0.025, 0], [0.04, 0.03], [0, 0.03]], MAT.gold, x, ringY, z, 10, false);
    // kap tulip kaca susu menghadap ke atas
    bulbs.push(glowing(lathe(g, [[0.02, 0], [0.05, 0.04], [0.07, 0.1], [0.075, 0.13]], MAT.milkGlass, x, ringY + 0.03, z, 12, false)));
    ball(g, 0.012, MAT.gold, x, ringY - 0.03, z, { cast: false });
  }
  g.userData.bulb = bulbs;
  g.userData.light = place(g, new THREE.PointLight(0xffc977, 0, 16, 2), 0, y - 0.15);
  g.userData.off = false;
  return g;
}

// Lampu teplok: lampu minyak dinding dengan semprong kaca; titik asal di permukaan.
export function createTeplok() {
  const g = tag(new THREE.Group(), "teplok");
  const reflector = cyl(g, 0.085, 0.085, 0.008, MAT.silver, 0, 0.12, 0.006, 20, { cast: false });
  reflector.rotation.x = Math.PI / 2;
  addMesh(g, new THREE.TorusGeometry(0.085, 0.006, 6, 20), MAT.gold, 0, 0.12, 0.01, false);
  box(g, 0.04, 0.05, 0.01, MAT.gold, 0, -0.02, 0.005, { cast: false });
  box(g, 0.015, 0.015, 0.11, MAT.gold, 0, -0.02, 0.06, { cast: false });
  const ringHolder = addMesh(g, new THREE.TorusGeometry(0.05, 0.005, 6, 16), MAT.gold, 0, -0.015, 0.12, false);
  ringHolder.rotation.x = Math.PI / 2;
  lathe(g, [[0, 0], [0.03, 0], [0.05, 0.02], [0.052, 0.045], [0.03, 0.06], [0.015, 0.07], [0, 0.07]], MAT.gold, 0, -0.05, 0.12, 14);
  // semprong kaca
  lathe(g, [[0.022, 0], [0.04, 0.04], [0.042, 0.07], [0.02, 0.13], [0.018, 0.19]], MAT.glass, 0, 0.02, 0.12, 14, false);
  const flame = cyl(g, 0, 0.011, 0.04, MAT.bulb, 0, 0.055, 0.12, 6, { cast: false });
  g.userData.bulb = [flame];
  g.userData.light = place(g, new THREE.PointLight(0xffb35c, 0, 6, 2), 0, 0.08, 0.16);
  g.userData.power = 0.3; // dibanding lampu gantung
  g.userData.off = false;
  return g;
}

// =====================================================================
// Penataan di dalem (koordinat lokal group dalem, F = tinggi lantai)
// =====================================================================
export function furnishDalem(dalem, { F, partitionZ, frontZ, sideX, guruTop }) {
  const onPartition = partitionZ + 0.1; // muka sekat senthong (plus lis panel)
  const onFront = frontZ - 0.1; // muka dalam gebyok
  const wallX = sideX - 0.07;

  // --- dinding sekat senthong (latar loro blonyo) ---
  place(dalem, createTebeng(), 0, F + 2.4, onPartition + 0.01);
  place(dalem, createSepiaPortrait("pria"), -1.35, F + 1.9, onPartition);
  place(dalem, createSepiaPortrait("wanita"), 1.35, F + 1.9, onPartition);
  place(dalem, createBlawong(), -3.0, F + 1.1, onPartition);
  place(dalem, createWayangPainting(), 3.0, F + 1.7, onPartition);
  place(dalem, createKlasa(3.0, 1.1), 0, F, partitionZ + 0.85);
  place(dalem, createSesaji(), 0, F + 0.012, partitionZ + 0.95);

  // --- dinding kiri: lukisan pemandangan & ploncon tombak ---
  place(dalem, createMooiIndiePainting(), -wallX, F + 1.85, 3.4, Math.PI / 2);
  place(dalem, createPloncon(), -sideX + 0.45, F, -1.25, Math.PI / 2);

  // --- dinding kanan: amben + kinangan, pangilon, jam bandul ---
  place(dalem, createAmben(), sideX - 0.62, F, 1.0, -Math.PI / 2);
  place(dalem, createPangilon(), wallX, F + 1.15, 1.35, -Math.PI / 2);
  const clock = place(dalem, createWallClock(), wallX, F + 1.15, 3.1, -Math.PI / 2);

  // --- dinding depan (gebyok, sisi dalam) ---
  place(dalem, createConsoleTable(), -5.5, F, onFront - 0.23, Math.PI);
  place(dalem, createSepiaPortrait("keluarga"), -5.5, F + 1.85, onFront, Math.PI);
  place(dalem, createGawangan(), 5.45, F, onFront - 0.55);
  place(dalem, createRadenSalehPainting(), 2.65, F + 1.75, onFront, Math.PI);

  // --- lampu: robyong di tengah, teplok di dua soko guru belakang ---
  const robyong = place(dalem, createRobyong(1.35), 0, guruTop + 0.85);
  for (const s of [-1, 1]) place(dalem, createTeplok(), s * 2, F + 1.95, -1.8);

  return {
    robyong,
    update(dt) {
      clock.userData.tick(dt);
    },
  };
}
