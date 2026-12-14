import * as THREE from "three";
import { rng } from "./textures.js";

// Genteng 3D di atas bidang atap limas terpotong (lihat frustumGeometry di joglo.js).
// Diterjemahkan dari blender/buat_genteng.py: bentuk satu genteng diambil dari mesh
// "Plane" di file .blend, lalu ribuan salinannya dipasang dengan InstancedMesh
// (satu draw call per jenis per atap).

// Profil penampang genteng (x melintang, z tinggi) dalam meter, dari kiri ke kanan.
const PROFILE = [
  [0, 0.0155], [0.0169, 0.0034], [0.0275, 0], [0.1844, 0], [0.2064, 0.0066],
  [0.232, 0.0235], [0.2517, 0.0294], [0.2747, 0.0294], [0.2943, 0.0233], [0.315, 0.009],
];
const TILE_W = 0.315;     // lebar genteng
const TILE_L = 0.33;      // panjang genteng (searah kemiringan)
const TILE_T = 0.01;      // tebal genteng (Solidify di Blender)
const RASIO_KOLOM = 0.91; // jarak antar kolom / lebar genteng
const RASIO_BARIS = 0.8;  // jarak antar baris / panjang genteng (saling tumpang)
const ANGKAT = 0.02;      // tepi bawah genteng diangkat agar menumpang baris di bawahnya
const JARAK_ATAP = 0.012; // jarak genteng dari permukaan atap
const WUWUNG_PANJANG = 0.36;
const WUWUNG_JARAK = 0.3;
const WUWUNG_R = [0.12, 0.105]; // jari-jari ujung bawah / atas (meruncing)
const WUWUNG_TEBAL = 0.012;
const WUWUNG_TURUN = 0.03;
// Rentang warna terakota (linear, sama dengan material "genteng" di Blender).
const WARNA = [[0.3, 0.075, 0.032], [0.4, 0.115, 0.05]];

const material = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide });
const noRay = () => {};

// Tambah satu segi empat (a, b, c, d) ke daftar posisi; urutan dibalik bila
// normalnya tidak searah `want`, supaya sisi depan selalu menghadap keluar.
const _ab = new THREE.Vector3();
const _ad = new THREE.Vector3();
function quad(pos, a, b, c, d, want) {
  _ab.subVectors(b, a);
  _ad.subVectors(d, a);
  const tri = _ab.cross(_ad).dot(want) >= 0 ? [a, b, c, a, c, d] : [a, d, c, a, c, b];
  for (const p of tri) pos.push(p.x, p.y, p.z);
}

// Sumbu lokal genteng: x melintang, y naik searah kemiringan, z keluar dari atap.
// Hanya sisi yang terlihat yang dibuat: permukaan atas, tebal di ujung bawah, dan
// dua tepi samping (40 segitiga per genteng).
function tileGeometry() {
  const pos = [];
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const UP = V(0, 0, 1);
  const FRONT = V(0, -1, 0);
  for (let i = 0; i + 1 < PROFILE.length; i++) {
    const [x0, z0] = PROFILE[i];
    const [x1, z1] = PROFILE[i + 1];
    quad(pos, V(x0, 0, z0), V(x1, 0, z1), V(x1, TILE_L, z1), V(x0, TILE_L, z0), UP);
    quad(pos, V(x0, 0, z0 - TILE_T), V(x1, 0, z1 - TILE_T), V(x1, 0, z1), V(x0, 0, z0), FRONT);
  }
  for (const [x, z, side] of [[...PROFILE[0], -1], [...PROFILE.at(-1), 1]]) {
    quad(pos, V(x, 0, z - TILE_T), V(x, 0, z), V(x, TILE_L, z), V(x, TILE_L, z - TILE_T), V(side, 0, 0));
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals(); // non-indexed: normal datar per segitiga
  return geo;
}

// Wuwung: genteng jurai setengah silinder di sepanjang sumbu y lokal, menonjol ke +z.
function ridgeGeometry() {
  const [r0, r1] = WUWUNG_R;
  const geo = new THREE.CylinderGeometry(
    r1 + WUWUNG_TEBAL, r0 + WUWUNG_TEBAL, WUWUNG_PANJANG, 10, 1, true, -Math.PI / 2, Math.PI,
  );
  geo.translate(0, WUWUNG_PANJANG / 2, 0);
  return geo;
}

const TILE_GEO = tileGeometry();
const RIDGE_GEO = ridgeGeometry();

// Empat bidang miring atap. Untuk tiap bidang: B0-B1 tepi bawah, T0-T1 tepi atas,
// e searah tepi bawah, s naik searah kemiringan, n normal keluar (ke atas).
function roofFaces({ bx, bz, by, tx, tz, ty }) {
  const B = [[-bx, by, bz], [bx, by, bz], [bx, by, -bz], [-bx, by, -bz]].map((p) => new THREE.Vector3(...p));
  const T = [[-tx, ty, tz], [tx, ty, tz], [tx, ty, -tz], [-tx, ty, -tz]].map((p) => new THREE.Vector3(...p));
  const faces = [];
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    let [B0, B1] = [B[i], B[j]];
    const n = new THREE.Vector3().subVectors(B1, B0).cross(new THREE.Vector3().subVectors(T[j], B0)).normalize();
    if (n.y < 0) n.negate();
    let e = new THREE.Vector3().subVectors(B1, B0).normalize();
    let s = new THREE.Vector3().crossVectors(n, e);
    if (s.y < 0) {
      [B0, B1] = [B1, B0];
      e.negate();
      s = new THREE.Vector3().crossVectors(n, e);
    }
    const u = (p) => new THREE.Vector3().subVectors(p, B0).dot(e);
    const v = (p) => new THREE.Vector3().subVectors(p, B0).dot(s);
    const [T0, T1] = [T[i], T[j]].sort((p, q) => u(p) - u(q));
    faces.push({ B0, B1, T0, T1, e, s, n, Lb: u(B1), a: u(T0), b: u(T1), H: v(T0) });
  }
  return faces;
}

function tileMatrices(faces) {
  const du = TILE_W * RASIO_KOLOM;
  const dv = TILE_L * RASIO_BARIS;
  const alpha = Math.asin(Math.min(0.5, ANGKAT / TILE_L));
  const [ca, sa] = [Math.cos(alpha), Math.sin(alpha)];
  const out = [];
  for (const f of faces) {
    const { e, s, n, H } = f;
    // genteng sedikit miring: ujung bawah terangkat menumpang baris di bawahnya
    const s2 = s.clone().multiplyScalar(ca).addScaledVector(n, -sa);
    const n2 = n.clone().multiplyScalar(ca).addScaledVector(s, sa);
    const basis = new THREE.Matrix4().makeBasis(e, s2, n2);
    const rows = [];
    let v = -0.04; // sedikit menjorok di cucuran
    for (; v + TILE_L < H; v += dv) rows.push(v);
    rows.push(Math.max(H - TILE_L, -0.04)); // baris teratas rata dengan puncak
    for (const v of rows) {
      const vm = Math.min(v + TILE_L / 2, H);
      const uL = (f.a * vm) / H;
      const uR = f.Lb + ((f.b - f.Lb) * vm) / H;
      const k = Math.max(1, Math.ceil((uR - uL) / du));
      const u0 = (uL + uR) / 2 - ((k - 1) * du) / 2;
      for (let i = 0; i < k; i++) {
        const p = f.B0.clone()
          .addScaledVector(e, u0 + i * du - TILE_W / 2)
          .addScaledVector(s, v)
          .addScaledVector(n, JARAK_ATAP + ANGKAT);
        out.push(basis.clone().setPosition(p));
      }
    }
  }
  return out;
}

// Wuwung di tiap jurai (rusuk miring tempat dua bidang atap bertemu).
function ridgeMatrices(faces) {
  const key = (p, q) => [p, q].map((c) => c.toArray().map((x) => x.toFixed(3)).join()).sort().join("|");
  const hips = new Map();
  for (const f of faces) {
    for (const [b, t] of [[f.B0, f.T0], [f.B1, f.T1]]) {
      const k = key(b, t);
      if (!hips.has(k)) hips.set(k, { b, t, n: [] });
      hips.get(k).n.push(f.n);
    }
  }
  const out = [];
  for (const { b, t, n } of hips.values()) {
    const y = new THREE.Vector3().subVectors(t, b);
    const L = y.length();
    y.normalize();
    const z = n.reduce((acc, m) => acc.add(m), new THREE.Vector3()).normalize();
    z.addScaledVector(y, -z.dot(y)).normalize();
    const x = new THREE.Vector3().crossVectors(y, z);
    const basis = new THREE.Matrix4().makeBasis(x, y, z);
    for (let d = 0; d + WUWUNG_PANJANG * 0.5 < L; d += WUWUNG_JARAK) {
      const p = b.clone().addScaledVector(y, d).addScaledVector(z, -WUWUNG_TURUN);
      out.push(basis.clone().setPosition(p));
    }
  }
  return out;
}

function instanced(geo, matrices, rand, shade = 1) {
  const mesh = new THREE.InstancedMesh(geo, material, matrices.length);
  const color = new THREE.Color();
  matrices.forEach((m, i) => {
    mesh.setMatrixAt(i, m);
    const k = rand();
    const [a, b] = WARNA;
    color.setRGB(
      THREE.MathUtils.lerp(a[0], b[0], k) * shade,
      THREE.MathUtils.lerp(a[1], b[1], k) * shade,
      THREE.MathUtils.lerp(a[2], b[2], k) * shade,
    );
    mesh.setColorAt(i, color);
  });
  mesh.computeBoundingSphere();
  // Bayangan cukup dari bidang atap di bawahnya; raycast juga diserahkan ke bidang
  // itu, supaya ribuan genteng tidak diperiksa satu per satu saat mouse bergerak.
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  mesh.raycast = noRay;
  return mesh;
}

// Pasang genteng dan wuwung pada satu tingkat atap P (parameter frustumGeometry).
export function addRoofTiles(parent, P, seed = 1) {
  const faces = roofFaces(P);
  const rand = rng(seed);
  const tiles = instanced(TILE_GEO, tileMatrices(faces), rand);
  const ridges = instanced(RIDGE_GEO, ridgeMatrices(faces), rand, 0.9);
  tiles.name = "genteng";
  ridges.name = "wuwung";
  parent.add(tiles, ridges);
  return { tiles, ridges };
}
