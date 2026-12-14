// Ukiran timbul prosedural untuk tiang dan umpak: motif canvas -> heightmap ->
// displacement geometri + normal map. Motif membungkus keliling tanpa sambungan.
import * as THREE from "three";

const FACE_PX = 200;
let W = FACE_PX * 4;
const PX = FACE_PX / 256;
const END_ASPECT = 1.625;
const MID_ASPECT = 3;
const PILLAR_ASPECT = 11.2;
const DEPTH_RATIO = 0.04;
const Q_REF = 0.3;

function makeCtx(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.fillStyle = "#000";
  g.fillRect(0, 0, w, h);
  return g;
}
const gray = (v) => {
  const k = Math.round(THREE.MathUtils.clamp(v, 0, 1) * 255);
  return `rgb(${k},${k},${k})`;
};

// Catmull-Rom melalui titik kontrol -> polyline rapat.
function spline(pts, per = 14) {
  const out = [];
  const P = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [P(i - 1), P(i), P(i + 1), P(i + 2)];
    for (let s = 0; s < per; s++) {
      const t = s / per;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (a, b, c, d) =>
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1].slice());
  return out;
}

function curlEnd(pts, r, turns = 1, dir = 1, steps = 40) {
  const n = pts.length;
  const [ax, ay] = pts[n - 2];
  const [bx, by] = pts[n - 1];
  let ang = Math.atan2(by - ay, bx - ax);
  const out = pts.slice();
  let [x, y] = [bx, by];
  const total = turns * Math.PI * 2;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const rr = r * (1 - 0.75 * t);
    const da = (total / steps) * dir;
    ang += da;
    x += Math.cos(ang) * rr * Math.abs(da);
    y += Math.sin(ang) * rr * Math.abs(da);
    out.push([x, y]);
  }
  return out;
}

function volute(cx, cy, r0, turns, a0, dir = 1, steps = 70) {
  const out = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = a0 + dir * t * turns * Math.PI * 2;
    const r = r0 * (1 - 0.78 * Math.pow(t, 0.9));
    out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return out;
}

function lengths(pts) {
  const L = [0];
  for (let i = 1; i < pts.length; i++) {
    L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  }
  return L;
}
function normalAt(pts, i) {
  const a = pts[Math.max(0, i - 1)];
  const b = pts[Math.min(pts.length - 1, i + 1)];
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l = Math.hypot(dx, dy) || 1;
  return [-dy / l, dx / l];
}

const LAYERS = [
  { R: 7 * PX },
  { R: 9 * PX },
  { R: 9 * PX },
  { R: 7 * PX },
  { R: 6 * PX },
];

// Motif digambar per lapisan; tiap lapisan dibulatkan terpisah lalu digabung (max).
class Painter {
  constructor(H) {
    this.H = H;
    this.layers = LAYERS.map(() => makeCtx(W, H));
    this.groove = makeCtx(W, H);
  }

  paint(design) {
    const all = [...this.layers, this.groove];
    // Panel satu sisi (oneFace) tidak membungkus, cukup digambar sekali.
    const faces = W / FACE_PX;
    for (let face = 0; face < faces; face++) {
      for (const dx of faces > 1 ? [-W, 0, W] : [0]) {
        for (const g of all) {
          g.setTransform(FACE_PX, 0, 0, FACE_PX, dx + face * FACE_PX, 0);
          g.lineCap = "round";
          g.lineJoin = "round";
        }
        design(this);
      }
    }
    for (const g of all) g.setTransform(1, 0, 0, 1, 0, 0);
  }

  region(dy, flip, fn) {
    const all = [...this.layers, this.groove];
    for (const g of all) {
      g.save();
      g.translate(0, dy);
      if (flip) g.scale(1, -1);
    }
    fn(this);
    for (const g of all) g.restore();
  }

  band(layer, pts, w0, w1, level) {
    const g = this.layers[layer];
    g.strokeStyle = gray(level);
    const n = pts.length - 1;
    for (let i = 0; i < n; i++) {
      g.lineWidth = THREE.MathUtils.lerp(w0, w1, i / n);
      g.beginPath();
      g.moveTo(...pts[i]);
      g.lineTo(...pts[i + 1]);
      g.stroke();
    }
  }

  line(pts, w, depth = 0.5) {
    const g = this.groove;
    g.strokeStyle = gray(depth);
    g.lineWidth = w;
    g.beginPath();
    pts.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p)));
    g.stroke();
  }

  disc(layer, x, y, r, level) {
    const g = this.layers[layer];
    g.fillStyle = gray(level);
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }

  stem(ctrl, w, { w1 = w, level = 0.55, curl = 0, curlDir = 1, knob = true } = {}) {
    let pts = spline(ctrl);
    if (curl) pts = curlEnd(pts, curl, 0.9, curlDir);
    this.band(0, pts, w, w1, level);
    if (curl && knob) {
      const [x, y] = pts[pts.length - 1];
      this.disc(0, x, y, w1 * 0.85, level + 0.1);
    }
    const L = lengths(pts);
    const total = L[L.length - 1];
    const inner = pts.filter((_, i) => L[i] > total * 0.06 && L[i] < total * 0.94);
    if (inner.length > 2) this.line(inner, w * 0.12, 0.45);
    return pts;
  }

  leaf(ctrl, width, { lobes = 5, level = 0.75, curl = 0, curlDir = 1, layer = 1, flip = false } = {}) {
    let pts = spline(ctrl, 12);
    if (curl) pts = curlEnd(pts, curl, 0.8, curlDir, 30);
    const L = lengths(pts);
    const total = L[L.length - 1];
    const g = this.layers[layer];
    const edge = (i, side) => {
      const t = L[i] / total;
      const base = Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.02)), 0.7);
      const frac = (t * lobes) % 1;
      const lobe = t > 0.08 ? 0.5 + 0.5 * Math.pow(Math.sin(Math.PI * Math.pow(frac, 0.65)), 0.55) : 1;
      const asym = side * (flip ? -1 : 1) > 0 ? 1 : 0.72;
      const wv = width * 0.5 * base * lobe * asym;
      const [nx, ny] = normalAt(pts, i);
      return [pts[i][0] + nx * wv * side, pts[i][1] + ny * wv * side];
    };
    for (let i = 0; i < pts.length - 1; i++) {
      const t = L[i] / total;
      g.fillStyle = gray(level * (0.72 + 0.28 * Math.sin(Math.PI * t)) + 0.1 * t);
      const q = [edge(i, 1), edge(i + 1, 1), edge(i + 1, -1), edge(i, -1)];
      g.beginPath();
      g.moveTo(...q[0]);
      for (const p of q.slice(1)) g.lineTo(...p);
      g.closePath();
      g.fill();
      g.strokeStyle = g.fillStyle;
      g.lineWidth = 0.004;
      g.stroke();
    }
    const mid = pts.filter((_, i) => L[i] > total * 0.04 && L[i] < total * 0.9);
    this.line(mid, width * 0.07, 0.55);
    for (const f of [-0.42, -0.22, 0.22, 0.42]) {
      const par = [];
      for (let i = 0; i < pts.length; i++) {
        const t = L[i] / total;
        if (t < 0.1 || t > 0.85) continue;
        const base = Math.pow(Math.sin(Math.PI * t), 0.7);
        const [nx, ny] = normalAt(pts, i);
        const o = width * 0.5 * base * f * (f * (flip ? -1 : 1) > 0 ? 1 : 0.72);
        par.push([pts[i][0] + nx * o, pts[i][1] + ny * o]);
      }
      if (par.length > 2) this.line(par, width * 0.022, 0.32);
    }
    for (let k = 1; k < lobes; k++) {
      const t = k / lobes;
      const i = L.findIndex((l) => l >= t * total);
      if (i < 1) continue;
      const j = Math.min(pts.length - 1, i + 3);
      for (const side of [1, -1]) {
        const tip = edge(i, side);
        const from = pts[Math.max(0, i - 4)];
        const via = pts[j];
        this.line([from, [(via[0] * 0.4 + tip[0] * 0.6), (via[1] * 0.4 + tip[1] * 0.6)], tip], width * 0.035, 0.4);
      }
    }
    return pts;
  }

  flower(cx, cy, R, { n = 5, rot = 0, level = 0.85 } = {}) {
    const g = this.layers[2];
    for (let k = 0; k < n; k++) {
      const a = rot + (k / n) * Math.PI * 2;
      const grad = g.createRadialGradient(cx, cy, R * 0.15, cx, cy, R);
      grad.addColorStop(0, gray(level * 0.7));
      grad.addColorStop(0.75, gray(level));
      grad.addColorStop(1, gray(level * 0.92));
      g.fillStyle = grad;
      g.save();
      g.translate(cx, cy);
      g.rotate(a);
      g.beginPath();
      g.moveTo(0, 0);
      g.bezierCurveTo(R * 0.55, -R * 0.55, R * 1.05, -R * 0.42, R * 0.98, -R * 0.08);
      g.quadraticCurveTo(R * 0.9, 0, R * 0.98, R * 0.08);
      g.bezierCurveTo(R * 1.05, R * 0.42, R * 0.55, R * 0.55, 0, 0);
      g.fill();
      g.restore();
      const b = a + Math.PI / n;
      this.line([[cx + Math.cos(b) * R * 0.25, cy + Math.sin(b) * R * 0.25],
        [cx + Math.cos(b) * R * 0.95, cy + Math.sin(b) * R * 0.95]], R * 0.07, 0.75);
      for (const s of [-0.22, 0, 0.22]) {
        const c = a + s;
        this.line([[cx + Math.cos(c) * R * 0.38, cy + Math.sin(c) * R * 0.38],
          [cx + Math.cos(c) * R * 0.82, cy + Math.sin(c) * R * 0.82]], R * 0.03, 0.3);
      }
    }
    this.disc(3, cx, cy, R * 0.3, level + 0.08);
    this.disc(4, cx, cy, R * 0.16, level + 0.15);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      this.line([[cx + Math.cos(a) * R * 0.2, cy + Math.sin(a) * R * 0.2],
        [cx + Math.cos(a) * R * 0.27, cy + Math.sin(a) * R * 0.27]], R * 0.045, 0.5);
    }
  }

  lotus(cx, cy, R) {
    const ringPetals = (layer, n, r0, r1, wid, level, rot) => {
      const g = this.layers[layer];
      for (let k = 0; k < n; k++) {
        const a = rot + (k / n) * Math.PI * 2;
        const grad = g.createRadialGradient(cx, cy, r0, cx, cy, r1);
        grad.addColorStop(0, gray(level * 0.75));
        grad.addColorStop(0.8, gray(level));
        grad.addColorStop(1, gray(level * 0.95));
        g.fillStyle = grad;
        g.save();
        g.translate(cx, cy);
        g.rotate(a);
        g.beginPath();
        g.moveTo(r0, -wid * 0.35);
        g.bezierCurveTo(r0 + (r1 - r0) * 0.5, -wid, r1, -wid * 0.75, r1, 0);
        g.bezierCurveTo(r1, wid * 0.75, r0 + (r1 - r0) * 0.5, wid, r0, wid * 0.35);
        g.closePath();
        g.fill();
        g.restore();
        const b = a + Math.PI / n;
        this.line([[cx + Math.cos(b) * r0, cy + Math.sin(b) * r0],
          [cx + Math.cos(b) * r1 * 0.97, cy + Math.sin(b) * r1 * 0.97]], R * 0.03, 0.8);
        for (const s of [-0.3, 0.3]) {
          const c = a + (s * wid) / ((r0 + r1) * 0.5);
          this.line([[cx + Math.cos(c) * (r0 + (r1 - r0) * 0.25), cy + Math.sin(c) * (r0 + (r1 - r0) * 0.25)],
            [cx + Math.cos(c) * (r1 - (r1 - r0) * 0.15), cy + Math.sin(c) * (r1 - (r1 - r0) * 0.15)]], R * 0.018, 0.35);
        }
      }
    };
    ringPetals(1, 12, R * 0.3, R, R * 0.27, 0.7, 0);
    ringPetals(2, 9, R * 0.22, R * 0.7, R * 0.25, 0.86, Math.PI / 9);
    this.disc(3, cx, cy, R * 0.34, 0.95);
    this.disc(4, cx, cy, R * 0.22, 1);
    for (let k = -3; k <= 3; k++) {
      const o = k * R * 0.07;
      this.line([[cx - R * 0.2 + o, cy - R * 0.25], [cx + R * 0.2 + o, cy + R * 0.25]], R * 0.018, 0.4);
      this.line([[cx + R * 0.2 + o, cy - R * 0.25], [cx - R * 0.2 + o, cy + R * 0.25]], R * 0.018, 0.4);
    }
    const g = this.groove;
    g.strokeStyle = gray(0.7);
    g.lineWidth = R * 0.035;
    g.beginPath();
    g.arc(cx, cy, R * 0.345, 0, Math.PI * 2);
    g.stroke();
  }

  bud(x, y, ang, s) {
    const g = this.layers[2];
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    const grad = g.createLinearGradient(0, 0, s, 0);
    grad.addColorStop(0, gray(0.65));
    grad.addColorStop(1, gray(0.85));
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(s * 0.3, -s * 0.5, s * 0.9, -s * 0.35, s, 0);
    g.bezierCurveTo(s * 0.9, s * 0.35, s * 0.3, s * 0.5, 0, 0);
    g.fill();
    for (const side of [-1, 1]) {
      g.beginPath();
      g.moveTo(s * 0.05, 0);
      g.bezierCurveTo(s * 0.2, side * s * 0.55, s * 0.65, side * s * 0.55, s * 0.75, side * s * 0.42);
      g.bezierCurveTo(s * 0.5, side * s * 0.3, s * 0.3, side * s * 0.15, s * 0.05, 0);
      g.fill();
    }
    g.restore();
    const p = (u, v) => [x + Math.cos(ang) * u - Math.sin(ang) * v, y + Math.sin(ang) * u + Math.cos(ang) * v];
    this.line([p(s * 0.15, 0), p(s * 0.92, 0)], s * 0.05, 0.4);
    for (const side of [-1, 1]) this.line([p(s * 0.15, side * s * 0.12), p(s * 0.7, side * s * 0.3)], s * 0.05, 0.6);
  }

  beads(pts, r0, r1, count, from = 0.05, to = 0.7) {
    const L = lengths(pts);
    const total = L[L.length - 1];
    for (let k = 0; k < count; k++) {
      const t = from + ((to - from) * k) / (count - 1);
      const i = L.findIndex((l) => l >= t * total);
      if (i < 0) continue;
      this.disc(3, pts[i][0], pts[i][1], THREE.MathUtils.lerp(r0, r1, k / (count - 1)), 0.8);
    }
  }
}

// Koordinat satuan sisi: x 0..1 satu sisi tiang, y ke bawah. x di luar 0..1 menyeberang ke sisi sebelah.
// Gambar 1: panel ujung atas/bawah.
function endDesign(p) {
  p.stem([[0.5, 0.66], [0.38, 0.8], [0.44, 0.95], [0.6, 1.02], [0.8, 1.06]], 0.065, { w1: 0.05 });
  p.stem([[0.55, 0.62], [0.62, 0.76], [0.52, 0.9], [0.36, 0.98], [0.3, 1.12]], 0.055, { w1: 0.04, level: 0.5 });

  const vol = volute(0.6, 1.24, 0.2, 1.15, -0.35, 1);
  p.band(0, vol, 0.08, 0.045, 0.62);
  p.disc(0, vol[vol.length - 1][0], vol[vol.length - 1][1], 0.04, 0.7);
  const inner = volute(0.6, 1.24, 0.135, 0.8, -0.2, 1, 50);
  p.beads(inner, 0.024, 0.015, 9, 0.05, 0.9);
  p.line(vol.slice(4, -8), 0.008, 0.45);

  p.leaf([[0.46, 0.74], [0.27, 0.6], [0.14, 0.38], [0.18, 0.18], [0.3, 0.1]], 0.3,
    { lobes: 6, curl: 0.05, curlDir: 1 });
  p.leaf([[0.56, 0.6], [0.76, 0.48], [0.88, 0.28], [0.84, 0.12]], 0.24,
    { lobes: 5, curl: 0.04, curlDir: -1, flip: true });
  p.leaf([[0.44, 1.02], [0.24, 1.12], [0.12, 1.32], [0.2, 1.5]], 0.27,
    { lobes: 5, curl: 0.05, curlDir: -1 });
  p.leaf([[0.62, 1.44], [0.78, 1.52], [0.92, 1.48]], 0.14, { lobes: 3, curl: 0.025, curlDir: -1, flip: true });
  p.leaf([[0.36, 0.62], [0.22, 0.72], [0.12, 0.88]], 0.12, { lobes: 3, curl: 0.02, curlDir: 1, layer: 1 });

  p.leaf([[0.74, 1.08], [0.88, 0.92], [0.9, 0.74], [0.8, 0.64]], 0.18,
    { lobes: 4, curl: 0.03, curlDir: -1, flip: true });
  p.leaf([[0.5, 1.44], [0.34, 1.52], [0.2, 1.56]], 0.13, { lobes: 3, curl: 0.02, curlDir: 1 });
  p.leaf([[0.3, 0.8], [0.18, 1.0], [0.1, 1.12]], 0.11, { lobes: 3, curl: 0.02, curlDir: -1 });

  p.flower(0.54, 0.3, 0.16, { rot: -0.3 });
  p.flower(0.38, 0.52, 0.125, { rot: 0.4 });
  p.flower(0.7, 0.5, 0.135, { rot: 0.1 });

  p.stem([[0.78, 1.07], [0.92, 0.98], [1.0, 0.95], [1.1, 0.97], [1.22, 1.04], [1.3, 1.12]], 0.035, { w1: 0.03, level: 0.5 });
  p.leaf([[1.1, 0.97], [1.14, 0.86], [1.1, 0.78]], 0.06, { lobes: 2, curl: 0.015, curlDir: -1, layer: 1, level: 0.6 });
  p.stem([[0.9, 0.24], [0.97, 0.16], [1.03, 0.16], [1.1, 0.22]], 0.025, { level: 0.5, curl: 0.03, curlDir: 1 });
}

// Gambar 2: panel tengah.
function midDesign(p) {
  const sym = (fn) => {
    fn(1);
    fn(-1);
  };
  const X = (s, x) => 0.5 + s * (x - 0.5);

  p.stem([[0.5, 1.2], [0.42, 0.95], [0.56, 0.72], [0.5, 0.5]], 0.065, { w1: 0.045 });
  p.stem([[0.5, 1.8], [0.58, 2.05], [0.44, 2.3], [0.5, 2.55]], 0.065, { w1: 0.045 });
  p.bud(0.5, 0.52, -Math.PI / 2, 0.18);
  p.bud(0.5, 2.5, Math.PI / 2, 0.18);

  sym((s) => {
    p.leaf([[X(s, 0.5), 1.22], [X(s, 0.32), 1.08], [X(s, 0.2), 0.86], [X(s, 0.26), 0.66]], 0.26,
      { lobes: 5, curl: 0.045, curlDir: s > 0 ? 1 : -1, flip: s < 0 });
    p.leaf([[X(s, 0.5), 1.78], [X(s, 0.3), 1.94], [X(s, 0.18), 2.16], [X(s, 0.26), 2.36]], 0.26,
      { lobes: 5, curl: 0.045, curlDir: s > 0 ? -1 : 1, flip: s > 0 });
    p.leaf([[X(s, 0.5), 0.46], [X(s, 0.34), 0.34], [X(s, 0.2), 0.2], [X(s, 0.28), 0.1]], 0.2,
      { lobes: 4, curl: 0.035, curlDir: s > 0 ? 1 : -1 });
    p.leaf([[X(s, 0.5), 2.58], [X(s, 0.34), 2.7], [X(s, 0.22), 2.84], [X(s, 0.3), 2.92]], 0.19,
      { lobes: 4, curl: 0.03, curlDir: s > 0 ? -1 : 1 });
    p.leaf([[X(s, 0.47), 0.82], [X(s, 0.36), 0.74], [X(s, 0.34), 0.62]], 0.11, { lobes: 2, level: 0.6, curl: 0.015, curlDir: s > 0 ? 1 : -1 });
    p.leaf([[X(s, 0.53), 2.18], [X(s, 0.64), 2.26], [X(s, 0.66), 2.38]], 0.11, { lobes: 2, level: 0.6, curl: 0.015, curlDir: s > 0 ? 1 : -1 });
  });

  sym((s) => {
    p.leaf([[X(s, 0.42), 1.02], [X(s, 0.28), 1.22], [X(s, 0.14), 1.3], [X(s, 0.08), 1.18]], 0.16,
      { lobes: 3, curl: 0.025, curlDir: s > 0 ? 1 : -1, level: 0.62 });
    p.leaf([[X(s, 0.42), 1.98], [X(s, 0.28), 1.78], [X(s, 0.14), 1.7], [X(s, 0.08), 1.82]], 0.16,
      { lobes: 3, curl: 0.025, curlDir: s > 0 ? -1 : 1, level: 0.62 });
    p.bud(X(s, 0.36), 0.58, s > 0 ? -2.2 : -0.94, 0.1);
    p.bud(X(s, 0.36), 2.42, s > 0 ? 2.2 : 0.94, 0.1);
  });

  for (const [y, dy] of [[0.78, -0.08], [1.5, -0.1], [2.24, 0.08]]) {
    p.stem([[0.82, y + 0.04], [0.92, y + dy * 0.6], [1.0, y + dy], [1.08, y + dy * 0.6], [1.18, y + 0.04]], 0.05,
      { w1: 0.05, level: 0.5 });
    p.disc(3, 1.0, y + dy, 0.025, 0.7);
  }

  p.lotus(0.5, 1.5, 0.42);
}

// Sulur penyambung antara panel ujung dan tengah.
function fillerDesign(p, a, b) {
  const X = (s, x) => 0.5 + s * (x - 0.5);
  const n = Math.max(2, Math.round((b - a) / 0.62));
  const step = (b - a) / n;
  const ctrl = [[0.5, a - 0.3]];
  for (let k = 0; k <= n; k++) ctrl.push([0.5 + (k % 2 ? 0.09 : -0.09), a + k * step]);
  ctrl.push([0.5, b + 0.3]);
  p.stem(ctrl, 0.06, { w1: 0.06 });
  for (let k = 0; k < n; k++) {
    const s = k % 2 ? -1 : 1;
    const y = a + (k + 0.5) * step;
    p.leaf([[0.5, y - step * 0.35], [X(s, 0.3), y - step * 0.32], [X(s, 0.14), y - step * 0.05], [X(s, 0.18), y + step * 0.25]],
      0.3, { lobes: 5, curl: 0.04, curlDir: s > 0 ? -1 : 1, flip: s < 0 });
    p.leaf([[0.5, y + step * 0.05], [X(-s, 0.36), y + step * 0.15], [X(-s, 0.2), y + step * 0.42]], 0.2,
      { lobes: 3, curl: 0.022, curlDir: s > 0 ? -1 : 1, level: 0.62 });
    if (k % 2 === 0) p.flower(X(-s, 0.25), y - step * 0.2, 0.12, { rot: k });
    const yc = y + step * 0.42;
    p.stem([[0.84, yc + 0.03], [0.93, yc - 0.04], [1.0, yc - 0.06], [1.07, yc - 0.04], [1.16, yc + 0.03]], 0.045,
      { level: 0.5 });
    p.disc(3, 1.0, yc - 0.06, 0.022, 0.65);
  }
}

function pillarDesign(p) {
  const A = PILLAR_ASPECT;
  const midTop = A / 2 - MID_ASPECT / 2;
  p.region(0, false, endDesign);
  fillerDesign(p, END_ASPECT - 0.05, midTop + 0.12);
  p.region(midTop, false, midDesign);
  fillerDesign(p, midTop + MID_ASPECT - 0.12, A - END_ASPECT + 0.05);
  p.region(A, true, endDesign);
}

const UMPAK_ASPECT = 0.52;
// Motif umpak (foto referensi).
function umpakDesign(p) {
  const X = (s, x) => 0.5 + s * (x - 0.5);
  for (const s of [1, -1]) {
    const dir = s > 0 ? 1 : -1;
    p.stem([[X(s, 0.56), 0.36], [X(s, 0.68), 0.41], [X(s, 0.8), 0.35], [X(s, 0.9), 0.27], [X(s, 1.0), 0.25]], 0.04, { w1: 0.035 });
    p.leaf([[X(s, 0.6), 0.31], [X(s, 0.65), 0.18], [X(s, 0.76), 0.11], [X(s, 0.85), 0.16]], 0.12,
      { lobes: 4, curl: 0.028, curlDir: dir, flip: s < 0 });
    p.leaf([[X(s, 0.7), 0.4], [X(s, 0.8), 0.46], [X(s, 0.9), 0.42]], 0.09, { lobes: 3, curl: 0.02, curlDir: -dir });
    p.leaf([[X(s, 0.86), 0.3], [X(s, 0.92), 0.38], [X(s, 0.98), 0.4]], 0.06, { lobes: 2, curl: 0.012, curlDir: -dir, level: 0.6 });
    p.flower(X(s, 0.88), 0.16, 0.055, { rot: s });
    p.leaf([[X(s, 0.54), 0.12], [X(s, 0.6), 0.08], [X(s, 0.68), 0.09]], 0.05, { lobes: 2, level: 0.6 });
  }
  p.lotus(0.5, 0.27, 0.16);
}

function insideDistance(mask, H, cap) {
  const d = new Float32Array(W * H);
  for (let i = 0; i < d.length; i++) d[i] = mask[i] ? cap : 0;
  const D2 = Math.SQRT2;
  const at = (x, y) => d[y * W + ((x + W) % W)];
  for (let pass = 0; pass < 2; pass++) {
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        if (!d[i]) continue;
        let v = d[i];
        v = Math.min(v, at(x - 1, y) + 1);
        if (y > 0) v = Math.min(v, at(x, y - 1) + 1, at(x - 1, y - 1) + D2, at(x + 1, y - 1) + D2);
        else v = Math.min(v, 1);
        d[i] = v;
      }
    }
    for (let y = H - 1; y >= 0; y--) {
      for (let x = W - 1; x >= 0; x--) {
        const i = y * W + x;
        if (!d[i]) continue;
        let v = d[i];
        v = Math.min(v, at(x + 1, y) + 1);
        if (y < H - 1) v = Math.min(v, at(x, y + 1) + 1, at(x + 1, y + 1) + D2, at(x - 1, y + 1) + D2);
        else v = Math.min(v, 1);
        d[i] = v;
      }
    }
  }
  return d;
}

function blur(src, H, r) {
  const tmp = new Float32Array(src.length);
  const out = new Float32Array(src.length);
  const n = 2 * r + 1;
  for (let y = 0; y < H; y++) {
    let s = 0;
    for (let k = -r; k <= r; k++) s += src[y * W + ((k + W) % W)];
    for (let x = 0; x < W; x++) {
      tmp[y * W + x] = s / n;
      s += src[y * W + ((x + r + 1) % W)] - src[y * W + ((x - r + W) % W)];
    }
  }
  for (let x = 0; x < W; x++) {
    for (let y = 0; y < H; y++) {
      let s = 0;
      for (let k = -r; k <= r; k++) s += tmp[Math.min(H - 1, Math.max(0, y + k)) * W + x];
      out[y * W + x] = s / n;
    }
  }
  return out;
}

function readChannel(g, H) {
  const data = g.getImageData(0, 0, W, H).data;
  const out = new Float32Array(W * H);
  for (let i = 0; i < out.length; i++) out[i] = data[i * 4] / 255;
  return out;
}

// Heightmap: jarak ke tepi -> profil membulat, dikurangi alur pahatan.
function buildHeight(design, aspect) {
  const H = Math.round(FACE_PX * aspect);
  const p = new Painter(H);
  p.paint(design);

  const h = new Float32Array(W * H);
  const cover = new Float32Array(W * H);
  p.layers.forEach((g, li) => {
    const level = readChannel(g, H);
    const mask = level.map((v) => (v > 0.03 ? 1 : 0));
    const R = LAYERS[li].R;
    const d = insideDistance(mask, H, R);
    for (let i = 0; i < h.length; i++) {
      if (!mask[i]) continue;
      const t = Math.min(d[i] / R, 1);
      const prof = Math.sqrt(1 - (1 - t) * (1 - t));
      h[i] = Math.max(h[i], level[i] * prof);
      cover[i] = 1;
    }
  });

  const groove = blur(readChannel(p.groove, H), H, 1);
  for (let i = 0; i < h.length; i++) {
    if (cover[i]) h[i] = Math.max(0.04, h[i] - groove[i] * 0.26);
  }
  const fade = Math.round(FACE_PX * 0.06);
  for (let y = 0; y < H; y++) {
    const e = Math.min(1, Math.min(y, H - 1 - y) / fade);
    if (e >= 1) continue;
    for (let x = 0; x < W; x++) h[y * W + x] *= e;
  }
  return { H, h: blur(blur(h, H, 1), H, 1), cover, groove };
}

function dataTexture(data, H, srgb) {
  const t = new THREE.DataTexture(data, W, H, THREE.RGBAFormat);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.ClampToEdgeWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.needsUpdate = true;
  return t;
}

function buildPattern(design, aspect, base, {
  depthRatio = DEPTH_RATIO, tile = Q_REF / FACE_PX / 1.5, aoK = 1.8, aoMin = 0.6, bg = 0.8, grooveDark = 0.3,
} = {}) {
  const wood = base;
  const { H, h, cover, groove } = buildHeight(design, aspect);
  const slope = depthRatio * FACE_PX;
  const nrm = new Uint8Array(W * H * 4);
  const col = new Uint8Array(W * H * 4);
  const wide = blur(h, H, 6);
  const coverSoft = blur(cover, H, 2);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const hx = h[y * W + ((x + 1) % W)] - h[y * W + ((x - 1 + W) % W)];
      const hy = h[Math.min(H - 1, y + 1) * W + x] - h[Math.max(0, y - 1) * W + x];
      let nx = -hx * 0.5 * slope;
      let ny = -hy * 0.5 * slope;
      const l = Math.hypot(nx, ny, 1);
      nrm[i * 4] = ((nx / l) * 0.5 + 0.5) * 255;
      nrm[i * 4 + 1] = ((ny / l) * 0.5 + 0.5) * 255;
      nrm[i * 4 + 2] = ((1 / l) * 0.5 + 0.5) * 255;
      nrm[i * 4 + 3] = 255;

      const m = tile;
      const wx = Math.floor(x * m * wood.width) % wood.width;
      const wy = Math.floor(y * m * wood.height) % wood.height;
      const wi = (wy * wood.width + wx) * 4;
      const ao = THREE.MathUtils.clamp(1 - Math.max(0, wide[i] - h[i]) * aoK, aoMin, 1);
      const relief = THREE.MathUtils.smoothstep(coverSoft[i], 0.15, 0.85);
      const shade = (bg + (1 - bg) * relief) * ao * (1 - grooveDark * Math.min(1, groove[i] * 1.5) * cover[i]);
      for (let c = 0; c < 3; c++) {
        col[i * 4 + c] = THREE.MathUtils.clamp(wood.data[wi + c] * shade, 0, 255);
      }
      col[i * 4 + 3] = 255;
    }
  }
  return { H, height: blur(h, H, 3), normalMap: dataTexture(nrm, H, false), map: dataTexture(col, H, true) };
}

let patterns = null;
// Dasar ukiran: tekstur kayu dengan kontras serat diredam, supaya relief ukiran
// tetap menjadi pola yang paling menonjol di permukaan tiang dan panel.
const CARVED_GRAIN = 0.35;
function woodBase(img) {
  const g = makeCtx(img.width, img.height);
  g.drawImage(img, 0, 0);
  const data = g.getImageData(0, 0, img.width, img.height);
  const d = data.data;
  const mean = [0, 0, 0];
  for (let i = 0; i < d.length; i += 4) for (let c = 0; c < 3; c++) mean[c] += d[i + c];
  const n = d.length / 4;
  for (let i = 0; i < d.length; i += 4) {
    for (let c = 0; c < 3; c++) {
      const m = mean[c] / n;
      d[i + c] = m + (d[i + c] - m) * CARVED_GRAIN;
    }
  }
  return data;
}

function getPatterns(woodImage) {
  if (!patterns) {
    patterns = { pillar: buildPattern(pillarDesign, PILLAR_ASPECT, woodBase(woodImage)) };
  }
  return patterns;
}

function sampleHeight(pat, u, v) {
  const { height, H } = pat;
  const x = (((u % 1) + 1) % 1) * W;
  const y = THREE.MathUtils.clamp(v * (H - 1), 0, H - 1);
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const y1 = Math.min(H - 1, y0 + 1);
  const a = height[y0 * W + (x0 % W)];
  const b = height[y0 * W + ((x0 + 1) % W)];
  const c = height[y1 * W + (x0 % W)];
  const d = height[y1 * W + ((x0 + 1) % W)];
  return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
}

const FACES = [
  [[0, 0, 1], [1, 0, 0]],
  [[1, 0, 0], [0, 0, -1]],
  [[0, 0, -1], [-1, 0, 0]],
  [[-1, 0, 0], [0, 0, 1]],
];

function makeRing(a, r, straightSeg, arcSeg) {
  const Ls = 2 * a - 2 * r;
  const La = (Math.PI * r) / 2;
  const Q = Ls + La;
  const ring = [];
  FACES.forEach(([n, t], q) => {
    const pt = (tau) => {
      let cn = 1;
      let ct = 0;
      let off = tau;
      let px;
      let pz;
      if (Math.abs(tau) <= Ls / 2) {
        px = n[0] * a + t[0] * tau;
        pz = n[2] * a + t[2] * tau;
      } else {
        const s = Math.sign(tau);
        const phi = (Math.abs(tau) - Ls / 2) / r;
        cn = Math.cos(phi);
        ct = Math.sin(phi) * s;
        off = (s * Ls) / 2;
        px = n[0] * (a - r) + t[0] * off + r * (n[0] * cn + t[0] * ct);
        pz = n[2] * (a - r) + t[2] * off + r * (n[2] * cn + t[2] * ct);
      }
      return [px, pz, n[0] * cn + t[0] * ct, n[2] * cn + t[2] * ct, (q + (tau + Q / 2) / Q) / 4];
    };
    const taus = [];
    for (let i = 0; i < arcSeg; i++) taus.push(-Q / 2 + (La / 2) * (i / arcSeg));
    for (let i = 0; i < straightSeg; i++) taus.push(-Ls / 2 + Ls * (i / straightSeg));
    for (let i = 0; i < arcSeg; i++) taus.push(Ls / 2 + (La / 2) * (i / arcSeg));
    for (const tau of taus) ring.push(pt(tau));
  });
  ring.push([...ring[0].slice(0, 4), 1]);
  return ring;
}

// Selubung persegi bersudut bulat; half(v) = setengah lebar per ketinggian (profil umpak).
function sleeveGeometry(width, height, pat, depth, { straightSeg, arcSeg, rows, half, radius }) {
  half ??= () => width / 2 + 0.002;
  const r = radius ?? Math.min(0.012, width * 0.04);
  const ring = makeRing(half(0), r, straightSeg, arcSeg);
  const cols = ring.length;
  const pos = new Float32Array(cols * (rows + 1) * 3);
  const nor = new Float32Array(cols * (rows + 1) * 3);
  const uv = new Float32Array(cols * (rows + 1) * 2);
  let k = 0;
  for (let j = 0; j <= rows; j++) {
    const v = j / rows;
    const y = height / 2 - v * height;
    const e = 1e-3;
    const ny = (half(Math.min(1, v + e)) - half(Math.max(0, v - e))) / (2 * e) / height;
    const nl = Math.hypot(1, ny);
    for (const [x, z, nx, nz, u] of makeRing(half(v), r, straightSeg, arcSeg)) {
      const d = depth > 0 ? sampleHeight(pat, u, v) * depth : 0;
      pos.set([x + nx * d, y, z + nz * d], k * 3);
      nor.set([nx / nl, ny / nl, nz / nl], k * 3);
      uv.set([u, v], k * 2);
      k++;
    }
  }
  const idx = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols - 1; i++) {
      const p0 = j * cols + i;
      const p1 = p0 + cols;
      idx.push(p0, p1, p0 + 1, p0 + 1, p1, p1 + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeBoundingSphere();
  return { geo };
}

const geoCache = new Map();
const matCache = new Map();

function material(baseMat) {
  if (!matCache.has(baseMat.uuid)) {
    const pat = getPatterns(baseMat.map.image).pillar;
    matCache.set(baseMat.uuid, new THREE.MeshLambertMaterial({
      color: baseMat.color,
      map: pat.map,
      normalMap: pat.normalMap,
    }));
  }
  return matCache.get(baseMat.uuid);
}

function stoneBase() {
  const N = 128;
  const img = new ImageData(N, N);
  const cell = (x, y) => {
    const v = Math.sin(((x + N) % N) * 12.9898 + ((y + N) % N) * 78.233) * 43758.5453;
    return v - Math.floor(v);
  };
  const smooth = (x, y, f) => {
    const gx = (x / f) | 0;
    const gy = (y / f) | 0;
    const tx = (x % f) / f;
    const ty = (y % f) / f;
    const k = N / f;
    const c = (i, j) => cell(((gx + i) % k) * 7, ((gy + j) % k) * 7);
    return THREE.MathUtils.lerp(THREE.MathUtils.lerp(c(0, 0), c(1, 0), tx), THREE.MathUtils.lerp(c(0, 1), c(1, 1), tx), ty);
  };
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const n = 0.55 * smooth(x, y, 32) + 0.3 * smooth(x, y, 8) + 0.15 * cell(x, y);
      const speck = cell(x + 5, y + 9) > 0.97 ? -40 : 0;
      const v = 190 + n * 55 + speck;
      const i = (y * N + x) * 4;
      img.data[i] = v;
      img.data[i + 1] = v + 2;
      img.data[i + 2] = v - 4;
      img.data[i + 3] = 255;
    }
  }
  return img;
}

let umpakParts = null;
function getUmpakParts() {
  if (umpakParts) return umpakParts;
  const depth = 0.015;
  const H = 0.215;
  const half = (v) => 0.19 + 0.036 * Math.sin((v * Math.PI) / 2);
  const faceW = 2 * half(0.5);
  const pat = buildPattern(umpakDesign, UMPAK_ASPECT, stoneBase(), {
    depthRatio: depth / faceW, tile: faceW / FACE_PX / 0.16, aoK: 2.6, aoMin: 0.42, bg: 0.82, grooveDark: 0.4,
  });
  const color = 0xaeab9c;
  const plain = stoneBase();
  const plainTex = new THREE.DataTexture(new Uint8Array(plain.data.buffer), plain.width, plain.height);
  plainTex.wrapS = plainTex.wrapT = THREE.RepeatWrapping;
  plainTex.magFilter = THREE.LinearFilter;
  plainTex.minFilter = THREE.LinearMipmapLinearFilter;
  plainTex.generateMipmaps = true;
  plainTex.colorSpace = THREE.SRGBColorSpace;
  plainTex.repeat.set(3, 3);
  plainTex.needsUpdate = true;
  umpakParts = {
    H,
    body: sleeveGeometry(faceW, H, pat, depth, { straightSeg: 50, arcSeg: 2, rows: 32, half, radius: 0.01 }).geo,
    bodyMat: new THREE.MeshLambertMaterial({ color, map: pat.map, normalMap: pat.normalMap }),
    slabMat: new THREE.MeshLambertMaterial({ color: new THREE.Color(color).multiplyScalar(0.82), map: plainTex }),
  };
  return umpakParts;
}

export function createCarvedUmpak() {
  const { H, body, bodyMat, slabMat } = getUmpakParts();
  const g = new THREE.Group();
  const slab = (half, y0, y1) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(2 * half, y1 - y0, 2 * half), slabMat);
    m.position.y = (y0 + y1) / 2;
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
    return m;
  };
  slab(0.265, 0, 0.035).userData.solid = true;
  slab(0.245, 0.035, 0.055);
  const m = new THREE.Mesh(body, bodyMat);
  m.position.y = 0.055 + H / 2;
  m.castShadow = true;
  m.receiveShadow = true;
  m.userData.solid = true;
  g.add(m);
  slab(0.205, 0.27, 0.3);
  slab(0.19, 0.3, 0.35);
  return g;
}

export function createCarvedSkin(width, height, baseMat) {
  const mat = material(baseMat);
  const pat = getPatterns(baseMat.map.image).pillar;
  const key = `${width}:${height.toFixed(3)}`;
  if (!geoCache.has(key)) {
    const Q = width;
    const rows = Math.round((height / Q) * 40);
    geoCache.set(key, {
      hi: sleeveGeometry(width, height, pat, width * DEPTH_RATIO, { straightSeg: 40, arcSeg: 2, rows }).geo,
      lo: sleeveGeometry(width, height, pat, 0, { straightSeg: 1, arcSeg: 2, rows: 1 }).geo,
    });
  }
  const { hi, lo } = geoCache.get(key);
  const lod = new THREE.LOD();
  const noRay = () => {};
  for (const [geo, dist] of [[hi, 0], [lo, 12]]) {
    const m = new THREE.Mesh(geo, mat);
    m.receiveShadow = true;
    m.castShadow = false;
    m.raycast = noRay;
    lod.addLevel(m, dist);
  }
  return lod;
}

// Panel datar tidak membungkus 4 sisi: pola dibangun selebar satu sisi (W sementara = FACE_PX).
function oneFace(fn) {
  const prev = W;
  W = FACE_PX;
  try {
    return fn();
  } finally {
    W = prev;
  }
}

function panelFrame(p, A) {
  const e = 0.07;
  p.band(0, [[e, e], [1 - e, e], [1 - e, A - e], [e, A - e], [e, e]], 0.05, 0.05, 0.5);
}

function scrollVine(p, a, b) {
  const n = Math.max(2, Math.round((b - a) / 0.85));
  const step = (b - a) / n;
  const ctrl = [[0.5, a - 0.05]];
  for (let k = 0; k <= n; k++) ctrl.push([0.5 + (k % 2 ? 0.13 : -0.13), a + k * step]);
  ctrl.push([0.5, b + 0.05]);
  p.stem(ctrl, 0.07, { w1: 0.06 });
  for (let k = 0; k < n; k++) {
    const s = k % 2 ? -1 : 1;
    const y = a + (k + 0.5) * step;
    const cx = 0.5 + s * 0.17;
    const vol = volute(cx, y, 0.15, 1.1, s > 0 ? Math.PI : 0, s);
    p.band(0, vol, 0.065, 0.03, 0.62);
    const end = vol[vol.length - 1];
    p.disc(0, end[0], end[1], 0.035, 0.72);
    p.beads(volute(cx, y, 0.1, 0.75, s > 0 ? Math.PI : 0, s, 50), 0.022, 0.014, 7, 0.08, 0.9);
    p.line(vol.slice(4, -8), 0.008, 0.45);
    p.leaf([[0.5, y - step * 0.32], [0.5 - s * 0.2, y - step * 0.26], [0.5 - s * 0.33, y - step * 0.02], [0.5 - s * 0.27, y + step * 0.26]],
      0.24, { lobes: 5, curl: 0.04, curlDir: s > 0 ? -1 : 1, flip: s > 0 });
    p.leaf([[0.5, y + step * 0.3], [0.5 + s * 0.16, y + step * 0.42], [0.5 + s * 0.3, y + step * 0.44]], 0.12,
      { lobes: 3, curl: 0.02, curlDir: s > 0 ? 1 : -1, level: 0.62 });
    if (k % 2 === 0) p.flower(0.5 - s * 0.24, y + step * 0.36, 0.08, { rot: k });
  }
}

function rosette(p, cx, cy, R) {
  for (let k = 0; k < 4; k++) {
    const a = Math.PI / 4 + (k * Math.PI) / 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const at = (r, t) => [cx + c * r - s * t, cy + s * r + c * t];
    p.leaf([at(R * 0.5, 0), at(R * 0.85, R * 0.12), at(R * 1.15, R * 0.05), at(R * 1.28, -R * 0.12)], R * 0.5,
      { lobes: 4, curl: R * 0.12, curlDir: 1 });
    const b = a + Math.PI / 4;
    p.bud(cx + Math.cos(b) * R * 0.62, cy + Math.sin(b) * R * 0.62, b, R * 0.45);
  }
  p.flower(cx, cy, R * 0.62, { n: 8, rot: Math.PI / 8 });
}

function tallPanelDesign(A) {
  return (p) => {
    panelFrame(p, A);
    for (const y of [1.0, A - 1.0]) p.band(0, [[0.07, y], [0.93, y]], 0.045, 0.045, 0.5);
    rosette(p, 0.5, 0.53, 0.32);
    rosette(p, 0.5, A - 0.53, 0.32);
    scrollVine(p, 1.12, A - 1.12);
  };
}

function squarePanelDesign(p) {
  panelFrame(p, 1);
  rosette(p, 0.5, 0.5, 0.33);
}

const PANELS = {
  // aspect = tinggi / lebar motif; stone = alas batu paras, selain itu kayu
  pilaster: { aspect: 3.4, stone: true, design: tallPanelDesign(3.4) },
  rosette: { aspect: 1, stone: true, design: squarePanelDesign },
  frieze: { aspect: 7.2, stone: false, design: tallPanelDesign(7.2) },
};
const panelCache = new Map();

function panelParts(kind, width, baseMat) {
  const key = `${kind}:${width}`;
  if (!panelCache.has(key)) panelCache.set(key, oneFace(() => buildPanel(kind, width, baseMat)));
  return panelCache.get(key);
}

function buildPanel(kind, width, baseMat) {
  const { aspect, stone, design } = PANELS[kind];
  const depth = width * 0.05;
  const base = stone ? stoneBase() : woodBase(baseMat.map.image);
  const pat = buildPattern(design, aspect, base, stone
    ? { depthRatio: 0.05, tile: width / FACE_PX / 0.3, aoK: 2.4, aoMin: 0.45, bg: 0.8, grooveDark: 0.4 }
    : { depthRatio: 0.05, tile: width / FACE_PX / 1.5 });
  const height = width * aspect;
  const plane = (cols, rows, d) => {
    const geo = new THREE.PlaneGeometry(width, height, cols, rows);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const u = uv.getX(i);
      const v = 1 - uv.getY(i); // baris canvas 0 = atas panel
      pos.setZ(i, d ? sampleHeight(pat, u, v) * d : 0);
      uv.setXY(i, u, v);
    }
    geo.computeBoundingSphere();
    return geo;
  };
  return {
    hi: plane(64, Math.round(64 * aspect), depth),
    lo: plane(1, 1, 0),
    mat: new THREE.MeshLambertMaterial({
      color: stone ? MAT_SANDSTONE : baseMat.color,
      map: pat.map,
      normalMap: pat.normalMap,
    }),
  };
}
const MAT_SANDSTONE = 0xf2d08c;

// Panel ukiran timbul menghadap +z. kind: "pilaster" | "rosette" | "frieze" (kayu, butuh baseMat).
export function createCarvedPanel(kind, width, baseMat = null) {
  const { hi, lo, mat } = panelParts(kind, width, baseMat);
  const lod = new THREE.LOD();
  const noRay = () => {};
  for (const [geo, dist] of [[hi, 0], [lo, 18]]) {
    const m = new THREE.Mesh(geo, mat);
    m.receiveShadow = true;
    m.castShadow = false;
    m.raycast = noRay;
    lod.addLevel(m, dist);
  }
  return lod;
}
