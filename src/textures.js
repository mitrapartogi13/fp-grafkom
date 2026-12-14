import * as THREE from "three";

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")];
}

export function toTexture(canvas) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Garis serat bergelombang di sekitar x0, dibelokkan oleh mata kayu (knots).
// Frekuensi gelombang kelipatan tinggi canvas agar tetap tileable; garis digambar
// juga di x0 - W dan x0 + W supaya sambungan kiri-kanan mulus.
function grainLine(g, x0, W, H, rand, knots) {
  const amp = 1 + rand() * 4;
  const k = 1 + Math.floor(rand() * 3);
  const amp2 = rand() * 2;
  const phase = rand() * Math.PI * 2;
  for (const dx of [-W, 0, W]) {
    g.beginPath();
    for (let y = 0; y <= H; y += 4) {
      let x = x0 + dx
        + Math.sin((y / H) * Math.PI * 2 * k + phase) * amp
        + Math.sin((y / H) * Math.PI * 2 * (k + 3) + phase * 2) * amp2;
      for (const kn of knots) {
        const ddx = x - kn.x;
        const ddy = y - kn.y;
        const fall = Math.exp(-(ddy * ddy) / (2 * kn.ry * kn.ry) - (ddx * ddx) / (2 * kn.rx * kn.rx * 4));
        x += Math.sign(ddx || 1) * kn.rx * 1.6 * fall;
      }
      if (y === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.stroke();
  }
}

function drawKnot(g, kn) {
  for (let r = 1; r <= 5; r++) {
    g.strokeStyle = `rgba(55,55,55,${0.5 - r * 0.07})`;
    g.lineWidth = 1.4;
    g.beginPath();
    g.ellipse(kn.x, kn.y, kn.rx * r * 0.28, kn.ry * r * 0.22, 0, 0, Math.PI * 2);
    g.stroke();
  }
  g.fillStyle = "rgba(45,45,45,0.55)";
  g.beginPath();
  g.ellipse(kn.x, kn.y, kn.rx * 0.22, kn.ry * 0.16, 0, 0, Math.PI * 2);
  g.fill();
}

// Serat kayu memanjang searah sumbu v (vertikal di canvas). Dapat diulang (tileable).
// Abu-abu, dikalikan warna material, jadi satu tekstur dipakai semua jenis kayu.
export function woodTexture() {
  const W = 256;
  const H = 512;
  const [c, g] = makeCanvas(W, H);
  const rand = rng(11);
  g.fillStyle = "#f2f2f2";
  g.fillRect(0, 0, W, H);

  // pita lebar terang-gelap (kayu awal / kayu akhir)
  for (let i = 0; i < 9; i++) {
    const x = rand() * W;
    const w = 8 + rand() * 30;
    const dark = rand() < 0.6;
    const a = 0.05 + rand() * 0.1;
    for (const dx of [-W, 0, W]) {
      const grad = g.createLinearGradient(x + dx - w, 0, x + dx + w, 0);
      const col = dark ? `rgba(60,60,60,${a})` : `rgba(255,255,255,${a * 1.5})`;
      grad.addColorStop(0, "rgba(128,128,128,0)");
      grad.addColorStop(0.5, col);
      grad.addColorStop(1, "rgba(128,128,128,0)");
      g.fillStyle = grad;
      g.fillRect(x + dx - w, 0, 2 * w, H);
    }
  }

  const knots = [];
  for (let i = 0; i < 2; i++) {
    knots.push({ x: 40 + rand() * (W - 80), y: 60 + rand() * (H - 120), rx: 6 + rand() * 6, ry: 14 + rand() * 10 });
  }
  // serat
  for (let i = 0; i < 95; i++) {
    const v = 55 + Math.floor(rand() * 70);
    g.strokeStyle = `rgba(${v},${v},${v},${0.14 + rand() * 0.3})`;
    g.lineWidth = 0.6 + rand() * 2.4;
    grainLine(g, rand() * W, W, H, rand, knots);
  }
  for (const kn of knots) drawKnot(g, kn);
  // pori: goresan pendek searah serat
  for (let i = 0; i < 3500; i++) {
    const v = rand() < 0.35 ? 255 : 70;
    g.fillStyle = `rgba(${v},${v},${v},${v > 128 ? 0.08 : 0.12})`;
    g.fillRect(rand() * W, rand() * H, 0.7 + rand() * 1.3, 2 + rand() * 7);
  }
  return toTexture(c);
}

// Papan kayu vertikal untuk dinding (dari blender/kayu_dinding.py): papan selebar
// PLANK.width dengan celah gelap dan terang-gelap acak per papan. Tiap papan
// mendapat satu dari tiga corak serat: lurus, spiral (pusaran memanjang dengan
// serat yang membelok di sekitarnya), atau saling mengunci (pita serat yang miring
// berlawanan arah sehingga membentuk zig-zag).
// 1 ulangan tekstur = PLANK_TILE (meter); dipetakan oleh applyPlanarUV.
const PLANK = { width: 0.2, count: 12 };
export const PLANK_TILE = { u: PLANK.width * PLANK.count, v: 3.2 };
const PLANK_GRAIN = ["lurus", "spiral", "mengunci", "lurus", "mengunci", "spiral", "lurus", "spiral", "mengunci", "lurus", "spiral", "mengunci"];

// Serat lurus, sedikit bergelombang dan membelok di sekitar mata kayu.
function straightGrain(g, x, pw, W, H, rand, stroke, knots, n = 22) {
  for (let i = 0; i < n; i++) {
    g.strokeStyle = stroke(0.25 + rand() * 0.45);
    g.lineWidth = 0.6 + rand() * 2;
    grainLine(g, x + rand() * pw, W, H, rand, knots);
  }
}

// Pusaran: spiral Archimedes yang diregangkan searah papan. Serat di luarnya
// dibelokkan memutari pusaran (dipakai sebagai "mata kayu" besar).
function spiralGrain(g, x, pw, W, H, rand, stroke) {
  const swirls = [];
  const n = rand() < 0.4 ? 2 : 1;
  for (let i = 0; i < n; i++) {
    const R = pw * (0.28 + rand() * 0.14);
    const stretch = 3 + rand() * 3;
    const cy = H * ((i + 0.25 + rand() * 0.5) / n);
    const top = R * stretch;
    swirls.push({
      x: x + pw * (0.35 + rand() * 0.3),
      y: THREE.MathUtils.clamp(cy, top + 10, H - top - 10),
      R, stretch, turns: 5 + Math.floor(rand() * 3), dir: rand() < 0.5 ? 1 : -1,
    });
  }
  const knots = swirls.map((s) => ({ x: s.x, y: s.y, rx: s.R * 0.9, ry: s.R * s.stretch * 0.9 }));
  straightGrain(g, x, pw, W, H, rand, stroke, knots, 18);
  for (const s of swirls) {
    for (const [alpha, width, shift] of [[0.5, 1.3, 0], [0.25, 0.8, Math.PI]]) {
      g.strokeStyle = stroke(alpha);
      g.lineWidth = width;
      g.beginPath();
      const end = s.turns * Math.PI * 2;
      for (let a = 0; a <= end; a += 0.12) {
        const r = (s.R * a) / end;
        const wob = 1 + 0.1 * Math.sin(3 * a + shift);
        const px = s.x + r * Math.cos(s.dir * a + shift) * wob;
        const py = s.y + r * Math.sin(s.dir * a + shift) * s.stretch;
        if (a === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.stroke();
    }
    g.fillStyle = stroke(0.55);
    g.beginPath();
    g.ellipse(s.x, s.y, s.R * 0.12, s.R * 0.12 * s.stretch, 0, 0, Math.PI * 2);
    g.fill();
  }
}

// Saling mengunci: papan dibagi pita memanjang. Serat di tiap pita mengikuti
// gelombang segitiga, dan fase pita yang bersebelahan berlawanan sehingga arah
// miringnya bergantian (zig-zag) seperti serat kayu tropis yang saling mengunci.
function interlockedGrain(g, x, pw, H, rand, stroke, shade) {
  const bands = 3 + Math.floor(rand() * 2);
  const bw = pw / bands;
  const period = H / (3 + Math.floor(rand() * 3)); // kelipatan tinggi canvas agar tileable
  const tri = (t) => 1 - 4 * Math.abs(((t % 1) + 1) % 1 - 0.5);
  for (let b = 0; b < bands; b++) {
    const bx = x + b * bw;
    g.save();
    g.beginPath();
    g.rect(bx, 0, bw, H);
    g.clip();
    g.fillStyle = b % 2 ? shade(0.14) : "rgba(255,225,190,0.07)";
    g.fillRect(bx, 0, bw, H);
    const phase = b % 2 ? 0.5 : 0;
    const amp = bw * (0.5 + rand() * 0.4);
    for (let i = 0; i < 9; i++) {
      const x0 = bx + rand() * bw;
      g.strokeStyle = stroke(0.25 + rand() * 0.4);
      g.lineWidth = 0.6 + rand() * 1.6;
      for (const dx of [-bw, 0, bw]) {
        g.beginPath();
        for (let y = 0; y <= H; y += 4) {
          const px = x0 + dx + amp * tri(y / period + phase) + Math.sin(y * 0.05 + i) * 0.6;
          if (y === 0) g.moveTo(px, y);
          else g.lineTo(px, y);
        }
        g.stroke();
      }
    }
    g.restore();
  }
}

export function plankTexture() {
  const pw = 64;
  const W = pw * PLANK.count;
  const H = 1024;
  const [c, g] = makeCanvas(W, H);
  const rand = rng(31);
  // warna sRGB dari material Blender (terang, gelap, celah dalam nilai linear)
  const light = [149, 105, 69];
  const dark = [93, 60, 36];
  const gap = "rgb(39,25,16)";
  for (let p = 0; p < PLANK.count; p++) {
    const x = p * pw;
    const k = 0.75 + rand() * 0.45;
    const tone = (col, f = 1) => col.map((v) => Math.min(255, Math.round(v * k * f))).join(",");
    const stroke = (a) => `rgba(${tone(dark, 0.8)},${a})`;
    const shade = (a) => `rgba(${tone(dark, 0.6)},${a})`;
    g.save();
    g.beginPath();
    g.rect(x, 0, pw, H);
    g.clip();
    g.fillStyle = `rgb(${tone(light)})`;
    g.fillRect(x, 0, pw, H);
    // pita kayu akhir yang lebar dan lembut
    for (let i = 0; i < 4; i++) {
      const bx = x + rand() * pw;
      const bw = 4 + rand() * 12;
      const grad = g.createLinearGradient(bx - bw, 0, bx + bw, 0);
      grad.addColorStop(0, `rgba(${tone(dark)},0)`);
      grad.addColorStop(0.5, `rgba(${tone(dark)},${0.2 + rand() * 0.25})`);
      grad.addColorStop(1, `rgba(${tone(dark)},0)`);
      g.fillStyle = grad;
      g.fillRect(bx - bw, 0, 2 * bw, H);
    }
    const kind = PLANK_GRAIN[p % PLANK_GRAIN.length];
    if (kind === "spiral") {
      spiralGrain(g, x, pw, W, H, rand, stroke);
    } else if (kind === "mengunci") {
      interlockedGrain(g, x, pw, H, rand, stroke, shade);
    } else {
      const knots = rand() < 0.5 ? [{ x: x + pw * (0.3 + rand() * 0.4), y: 80 + rand() * (H - 160), rx: 4 + rand() * 4, ry: 10 + rand() * 8 }] : [];
      straightGrain(g, x, pw, W, H, rand, stroke, knots);
      for (const kn of knots) drawKnot(g, kn);
    }
    for (let i = 0; i < 500; i++) {
      g.fillStyle = rand() < 0.4 ? "rgba(255,225,190,0.07)" : shade(0.14);
      g.fillRect(x + rand() * pw, rand() * H, 0.7 + rand() * 1.3, 3 + rand() * 9);
    }
    // tepi papan sedikit gelap (alur), lalu celah
    const edge = g.createLinearGradient(x, 0, x + pw, 0);
    edge.addColorStop(0, "rgba(20,10,5,0.35)");
    edge.addColorStop(0.08, "rgba(20,10,5,0)");
    edge.addColorStop(0.92, "rgba(20,10,5,0)");
    edge.addColorStop(1, "rgba(20,10,5,0.35)");
    g.fillStyle = edge;
    g.fillRect(x, 0, pw, H);
    g.restore();
    g.fillStyle = gap;
    g.fillRect(x, 0, 2, H);
    g.fillStyle = "rgba(255,220,180,0.12)"; // sorot tipis di tepi kiri papan
    g.fillRect(x + 2, 0, 1, H);
  }
  return toTexture(c);
}

// Genteng: 4 kolom x 4 baris per tekstur (1 tekstur = 1.2 m x 1.2 m).
// Bagian bawah canvas = v kecil = arah tepi atap (cucuran).
export function roofTexture() {
  const S = 256;
  const n = 4;
  const t = S / n;
  const [c, g] = makeCanvas(S, S);
  const rand = rng(5);
  g.fillStyle = "#3b160d";
  g.fillRect(0, 0, S, S);
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      const x = col * t;
      const y = row * t;
      const k = 0.85 + rand() * 0.25;
      g.fillStyle = `rgb(${Math.round(168 * k)},${Math.round(74 * k)},${Math.round(50 * k)})`;
      g.fillRect(x + 1, y, t - 2, t - 3);
      g.fillStyle = "rgba(255,215,180,0.16)";
      g.fillRect(x + t * 0.22, y, t * 0.26, t - 3);
      g.fillStyle = "rgba(60,20,10,0.22)";
      g.fillRect(x + t * 0.68, y, t * 0.22, t - 3);
      g.fillStyle = "rgba(35,10,5,0.6)";
      g.fillRect(x, y + t - 9, t, 9);
      g.fillStyle = "rgba(255,210,170,0.18)";
      g.fillRect(x + 1, y + t - 12, t - 2, 3);
    }
  }
  for (let i = 0; i < 1800; i++) {
    g.fillStyle = rand() < 0.5 ? "rgba(255,230,200,0.07)" : "rgba(30,10,5,0.1)";
    g.fillRect(rand() * S, rand() * S, 1 + rand() * 3, 1 + rand() * 3);
  }
  return toTexture(c);
}

export function barkTexture(palm = false) {
  const size = 256;
  const [canvas, g] = makeCanvas(size, size);
  const rand = rng(palm ? 41 : 17);
  g.fillStyle = palm ? "#8e7863" : "#6d5540";
  g.fillRect(0, 0, size, size);
  g.lineCap = "round";

  if (palm) {
    for (let y = 9; y < size; y += 23) {
      const bend = 3 + rand() * 5;
      g.beginPath();
      g.moveTo(0, y);
      g.bezierCurveTo(size * 0.25, y + bend, size * 0.75, y - bend, size, y);
      g.lineWidth = 1.5 + rand() * 2;
      g.strokeStyle = "rgba(53,38,26,0.55)";
      g.stroke();
    }
  } else {
    for (let i = 0; i < 150; i++) {
      const x = rand() * size;
      const y = rand() * size - 25;
      const length = 17 + rand() * 112;
      g.lineWidth = 0.8 + rand() * 4;
      g.strokeStyle = i % 3 ? "rgba(42,26,17,0.34)" : "rgba(180,144,105,0.31)";
      g.beginPath();
      g.moveTo(x, y);
      g.bezierCurveTo(x + rand() * 9, y + length * 0.3, x - rand() * 8, y + length * 0.7, x + 3, y + length);
      g.stroke();
    }
  }

  for (let i = 0; i < 2000; i++) {
    g.fillStyle = i % 2 ? "rgba(44,29,20,0.17)" : "rgba(214,174,126,0.16)";
    g.fillRect(rand() * size, rand() * size, 1 + rand() * 2, 1 + rand() * (palm ? 3 : 7));
  }
  return toTexture(canvas);
}

function drawLeaf(g, x, y, angle, length, width, hue, lightness, needle) {
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  const shade = g.createLinearGradient(-width / 2, 0, width / 2, 0);
  shade.addColorStop(0, `hsl(${hue}, 40%, ${lightness - 7}%)`);
  shade.addColorStop(0.54, `hsl(${hue}, 49%, ${lightness + 6}%)`);
  shade.addColorStop(1, `hsl(${hue}, 40%, ${lightness}%)`);
  g.fillStyle = shade;
  g.beginPath();
  g.moveTo(0, 0);
  g.bezierCurveTo(-width * 0.72, -length * 0.36, -width * 0.44, -length * 0.82, 0, -length);
  g.bezierCurveTo(width * 0.54, -length * 0.73, width * 0.65, -length * 0.25, 0, 0);
  g.fill();
  if (!needle) {
    g.beginPath();
    g.moveTo(0, -1);
    g.lineTo(0, -length * 0.84);
    g.lineWidth = 0.9;
    g.strokeStyle = "rgba(185,197,116,0.52)";
    g.stroke();
  }
  g.restore();
}

export function foliageTexture(needles = false) {
  const [canvas, g] = makeCanvas(256, 256);
  const rand = rng(needles ? 57 : 28);
  const twigs = [
    [129, 227, 126, 33], [129, 195, 46, 148], [129, 174, 212, 116],
    [128, 139, 62, 79], [127, 114, 188, 56], [126, 83, 90, 45],
  ];
  g.lineCap = "round";
  for (const [x0, y0, x1, y1] of twigs) {
    const heading = Math.atan2(x1 - x0, y0 - y1);
    g.strokeStyle = needles ? "#665337" : "#58663a";
    g.lineWidth = needles ? 2.1 : 2.8;
    g.beginPath();
    g.moveTo(x0, y0);
    g.lineTo(x1, y1);
    g.stroke();

    const pairs = needles ? 15 : 5;
    for (let i = 1; i <= pairs; i++) {
      for (const side of [-1, 1]) {
        const t = (i - rand() * 0.55) / (pairs + 0.3);
        const x = THREE.MathUtils.lerp(x0, x1, t);
        const y = THREE.MathUtils.lerp(y0, y1, t);
        const angle = heading + side * (0.52 + rand() * 0.63);
        const length = (needles ? 22 : 27) + rand() * 18;
        const width = length * (needles ? 0.16 : 0.55 + rand() * 0.13);
        const hue = (needles ? 100 : 82) + rand() * 24;
        drawLeaf(g, x, y, angle, length, width, hue, 28 + rand() * 21, needles);
      }
    }
  }

  const texture = toTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

export function grassCardTexture() {
  const size = 256;
  const [canvas, g] = makeCanvas(size, size);
  const rand = rng(63);
  for (let i = 0; i < 15; i++) {
    const spread = (i - 7) / 7;
    const rootX = 128 + spread * 84 + (rand() - 0.5) * 11;
    const tipX = THREE.MathUtils.clamp(rootX + spread * 28 + (rand() - 0.5) * 74, 6, 250);
    const rootY = size;
    const tipY = rootY - (110 + 104 * rand() + 28 * (1 - Math.abs(spread)));
    const controlX = THREE.MathUtils.lerp(rootX, tipX, 0.24);
    const controlY = THREE.MathUtils.lerp(rootY, tipY, 0.48);
    const width = 6 + rand() * 8;
    const shade = Math.round(196 + rand() * 59);

    g.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
    g.beginPath();
    g.moveTo(rootX - width / 2, rootY);
    g.quadraticCurveTo(controlX - width * 0.62, controlY, tipX, tipY);
    g.quadraticCurveTo(controlX + width * 0.24, controlY, rootX + width / 2, rootY);
    g.fill();
    g.beginPath();
    g.moveTo(rootX - 0.4, rootY);
    g.quadraticCurveTo(controlX - width * 0.2, controlY, tipX, tipY + 5);
    g.lineWidth = 0.95;
    g.strokeStyle = "rgba(255,255,255,0.26)";
    g.stroke();
  }

  const texture = toTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

export function turfTexture() {
  const size = 128;
  const [canvas, g] = makeCanvas(size, size);
  const rand = rng(64);
  g.fillStyle = "#ededed";
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < 2200; i++) {
    g.fillStyle = i % 3 ? "rgba(90,90,90,0.09)" : "rgba(255,255,255,0.22)";
    g.fillRect(rand() * size, rand() * size, 1 + rand() * 3, 1 + rand() * 5);
  }
  const texture = toTexture(canvas);
  texture.anisotropy = 2;
  return texture;
}

// UV untuk balok kayu: koordinat dunia (meter) dikali skala, dan sumbu
// terpanjang balok selalu menjadi sumbu v supaya serat mengikuti panjang balok.
const AXES = ["x", "y", "z"];
export function applyWoodUV(geo, scale) {
  geo.computeBoundingBox();
  const size = new THREE.Vector3();
  geo.boundingBox.getSize(size);
  const long = AXES.reduce((a, b) => (size[b] > size[a] ? b : a));
  const pos = geo.attributes.position;
  const nor = geo.attributes.normal;
  const uv = geo.attributes.uv;
  const off = Math.random() * 10; // agar potongan kayu tidak terlihat sama
  const p = new THREE.Vector3();
  const n = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i);
    n.fromBufferAttribute(nor, i);
    const na = AXES.reduce((a, b) => (Math.abs(n[b]) > Math.abs(n[a]) ? b : a));
    const plane = AXES.filter((a) => a !== na);
    let ua;
    let va;
    if (plane.includes(long)) {
      va = long;
      ua = plane.find((a) => a !== long);
    } else {
      [ua, va] = plane;
    }
    uv.setXY(i, p[ua] * scale + off, p[va] * scale + off);
  }
  uv.needsUpdate = true;
}

// Bata merah ikatan setengah bata: 4 bata x 8 lapis per ulangan (lihat BRICK_TILE).
export const BRICK_TILE = { u: 0.9, v: 0.5 };
export function brickTexture() {
  const S = 256;
  const bw = S / 4;
  const bh = S / 8;
  const [c, g] = makeCanvas(S, S);
  const rand = rng(23);
  g.fillStyle = "#8e6a55";
  g.fillRect(0, 0, S, S);
  for (let row = 0; row < 8; row++) {
    const shift = row % 2 ? bw / 2 : 0;
    for (let col = -1; col < 4; col++) {
      const x = col * bw + shift;
      const y = row * bh;
      const k = 0.82 + rand() * 0.3;
      const warm = rand() * 18;
      g.fillStyle = `rgb(${Math.round(182 * k + warm)},${Math.round(92 * k)},${Math.round(60 * k)})`;
      g.fillRect(x + 2, y + 2, bw - 4, bh - 4);
      g.fillStyle = "rgba(255,200,160,0.14)";
      g.fillRect(x + 2, y + 2, bw - 4, 3);
      g.fillStyle = "rgba(50,20,10,0.18)";
      g.fillRect(x + 2, y + bh - 5, bw - 4, 3);
    }
  }
  for (let i = 0; i < 2600; i++) {
    g.fillStyle = rand() < 0.5 ? "rgba(255,220,190,0.08)" : "rgba(40,15,5,0.12)";
    g.fillRect(rand() * S, rand() * S, 1 + rand() * 2, 1 + rand() * 2);
  }
  return toTexture(c);
}

// Bintik dan belang halus pada permukaan batu (dipakai blok batu dan tegel).
function speckle(g, x, y, w, h, rand, n, light = 0.1, dark = 0.14) {
  for (let i = 0; i < 3; i++) {
    const cx = x + rand() * w;
    const cy = y + rand() * h;
    const r = Math.max(w, h) * (0.2 + rand() * 0.4);
    const grad = g.createRadialGradient(cx, cy, 0, cx, cy, r);
    const c = rand() < 0.5 ? "255,255,255" : "0,0,0";
    grad.addColorStop(0, `rgba(${c},${0.05 + rand() * 0.07})`);
    grad.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = grad;
    g.fillRect(x, y, w, h);
  }
  for (let i = 0; i < n; i++) {
    g.fillStyle = rand() < 0.5 ? `rgba(255,255,255,${light})` : `rgba(0,0,0,${dark})`;
    const s = 0.8 + rand() * 1.8;
    g.fillRect(x + rand() * w, y + rand() * h, s, s);
  }
}

// Susunan blok batu andesit (ikatan setengah, seperti batu candi). Tiap lapis
// setinggi tile.v / rows, panjang blok acak; lapis berikutnya digeser.
function stoneBlockTexture({ W, H, rows, tileU, len, base, joint, seed }) {
  const [c, g] = makeCanvas(W, H);
  const rand = rng(seed);
  const pxPerM = W / tileU;
  const rh = H / rows;
  g.fillStyle = joint;
  g.fillRect(0, 0, W, H);
  for (let r = 0; r < rows; r++) {
    const y = r * rh;
    // panjang blok dalam satu lapis, dijumlahkan tepat selebar canvas agar tileable
    const widths = [];
    let sum = 0;
    while (sum < W) {
      const w = (len[0] + rand() * (len[1] - len[0])) * pxPerM;
      widths.push(w);
      sum += w;
    }
    const scale = W / sum;
    let x = r % 2 ? -widths[0] * scale * 0.5 : 0;
    for (const w0 of widths) {
      const w = w0 * scale;
      const k = 0.82 + rand() * 0.34;
      const tint = (rand() - 0.5) * 10;
      const col = base.map((v, i) => Math.round(v * k + (i === 2 ? -tint : tint)));
      for (const dx of [0, W]) {
        const bx = x + dx;
        if (bx > W || bx + w < 0) continue;
        g.save();
        g.beginPath();
        g.rect(bx + 2, y + 2, w - 4, rh - 4);
        g.clip();
        g.fillStyle = `rgb(${col.join(",")})`;
        g.fillRect(bx, y, w, rh);
        speckle(g, bx, y, w, rh, rand, (w * rh) / 18);
        // sisi atas sedikit terang, bawah sedikit gelap (kesan tepi tumpul)
        g.fillStyle = "rgba(255,255,255,0.12)";
        g.fillRect(bx, y + 2, w, 3);
        g.fillStyle = "rgba(0,0,0,0.18)";
        g.fillRect(bx, y + rh - 6, w, 4);
        g.restore();
      }
      x += w;
    }
  }
  return toTexture(c);
}

// Dinding bebatur: blok andesit gelap, 2 lapis per 0,5 m.
export const BLOCK_TILE = { u: 2.4, v: 0.5 };
export function andesiteBlockTexture() {
  return stoneBlockTexture({
    W: 1024, H: 256, rows: 2, tileU: BLOCK_TILE.u, len: [0.45, 0.85],
    base: [112, 109, 103], joint: "#4b4843", seed: 71,
  });
}

// Lempeng andesit untuk lis bebatur dan anak tangga: 4 lapis per 1,2 m.
export const SLAB_TILE = { u: 1.2, v: 1.2 };
export function andesiteSlabTexture() {
  return stoneBlockTexture({
    W: 512, H: 512, rows: 4, tileU: SLAB_TILE.u, len: [0.5, 1.0],
    base: [150, 146, 137], joint: "#5f5b55", seed: 73,
  });
}

// Lantai tegel terakota 30 x 30 cm: 4 x 4 tegel per ulangan (1,2 m).
export const TEGEL_TILE = { u: 1.2, v: 1.2 };
export function tegelTexture() {
  const S = 512;
  const n = 4;
  const t = S / n;
  const [c, g] = makeCanvas(S, S);
  const rand = rng(83);
  g.fillStyle = "#5c3b2b";
  g.fillRect(0, 0, S, S);
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      const x = col * t;
      const y = row * t;
      const k = 0.85 + rand() * 0.25;
      g.save();
      g.beginPath();
      g.rect(x + 2, y + 2, t - 4, t - 4);
      g.clip();
      g.fillStyle = `rgb(${Math.round(186 * k)},${Math.round(104 * k)},${Math.round(72 * k)})`;
      g.fillRect(x, y, t, t);
      speckle(g, x, y, t, t, rand, 700, 0.07, 0.1);
      // aus di tengah: sedikit lebih terang dan halus
      const wear = g.createRadialGradient(x + t / 2, y + t / 2, 0, x + t / 2, y + t / 2, t * 0.7);
      wear.addColorStop(0, "rgba(255,220,190,0.08)");
      wear.addColorStop(1, "rgba(60,25,10,0.12)");
      g.fillStyle = wear;
      g.fillRect(x, y, t, t);
      g.restore();
    }
  }
  return toTexture(c);
}

// UV planar per sisi kotak: v selalu tegak (sumbu y) agar lapisan bata mendatar
// dan papan dinding tegak. tile = ukuran satu ulangan tekstur (meter).
// (ox, oy, oz) = posisi kotak, agar pola antarkotak (mis. di atas dan di bawah
// jendela) tetap segaris.
export function applyPlanarUV(geo, tile, ox = 0, oy = 0, oz = 0) {
  const pos = geo.attributes.position;
  const nor = geo.attributes.normal;
  const uv = geo.attributes.uv;
  const su = 1 / tile.u;
  const sv = 1 / tile.v;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) + ox;
    const y = pos.getY(i) + oy;
    const z = pos.getZ(i) + oz;
    const nx = Math.abs(nor.getX(i));
    const ny = Math.abs(nor.getY(i));
    const nz = Math.abs(nor.getZ(i));
    if (ny > nx && ny > nz) uv.setXY(i, x * su, z * su);
    else if (nx > nz) uv.setXY(i, z * su, y * sv);
    else uv.setXY(i, x * su, y * sv);
  }
  uv.needsUpdate = true;
}

export function applyBrickUV(geo, ox = 0, oy = 0, oz = 0) {
  applyPlanarUV(geo, BRICK_TILE, ox, oy, oz);
}

// UV kayu untuk CylinderGeometry: u keliling, v sepanjang tinggi (meter x skala),
// supaya serat tidak teregang pada tiang atau kaki perabot yang panjang.
export function applyCylinderWoodUV(geo, rTop, rBot, h, scale) {
  const uv = geo.attributes.uv;
  const around = Math.PI * (rTop + rBot) * scale;
  const off = Math.random() * 10;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) * around + off, uv.getY(i) * h * scale + off);
  }
  uv.needsUpdate = true;
}
