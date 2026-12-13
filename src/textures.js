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

// Serat kayu memanjang searah sumbu v (vertikal di canvas). Dapat diulang (tileable).
export function woodTexture() {
  const W = 256;
  const H = 512;
  const [c, g] = makeCanvas(W, H);
  const rand = rng(11);
  g.fillStyle = "#f4f4f4";
  g.fillRect(0, 0, W, H);

  // serat: garis bergelombang; frekuensi kelipatan tinggi canvas agar tetap tileable
  for (let i = 0; i < 70; i++) {
    const x0 = rand() * W;
    const amp = 0.8 + rand() * 3;
    const k = 1 + Math.floor(rand() * 3);
    const phase = rand() * Math.PI * 2;
    const v = 70 + Math.floor(rand() * 90);
    g.strokeStyle = `rgba(${v},${v},${v},${0.06 + rand() * 0.16})`;
    g.lineWidth = 0.8 + rand() * 3;
    for (const dx of [-W, 0, W]) {
      g.beginPath();
      for (let y = 0; y <= H; y += 8) {
        const x = x0 + dx + Math.sin((y / H) * Math.PI * 2 * k + phase) * amp;
        if (y === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.stroke();
    }
  }
  for (let i = 0; i < 3; i++) {
    const x = 30 + rand() * (W - 60);
    const y = 40 + rand() * (H - 80);
    for (let r = 3; r < 16; r += 3) {
      g.strokeStyle = `rgba(90,90,90,${0.22 - r * 0.01})`;
      g.lineWidth = 1.2;
      g.beginPath();
      g.ellipse(x, y, r * 0.6, r * 1.8, 0, 0, Math.PI * 2);
      g.stroke();
    }
  }
  for (let i = 0; i < 2500; i++) {
    const v = rand() < 0.5 ? 255 : 90;
    g.fillStyle = `rgba(${v},${v},${v},0.06)`;
    g.fillRect(rand() * W, rand() * H, 1 + rand() * 2, 2 + rand() * 6);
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
const BRICK_TILE = { u: 0.9, v: 0.5 };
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

// UV planar per sisi kotak: v selalu tegak (sumbu y) agar lapisan bata mendatar.
// (ox, oy, oz) = posisi kotak, agar lapisan bata antarkotak segaris.
export function applyBrickUV(geo, ox = 0, oy = 0, oz = 0) {
  const pos = geo.attributes.position;
  const nor = geo.attributes.normal;
  const uv = geo.attributes.uv;
  const su = 1 / BRICK_TILE.u;
  const sv = 1 / BRICK_TILE.v;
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
