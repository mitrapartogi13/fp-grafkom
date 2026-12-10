import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { rng } from "./textures.js";

const TAU = Math.PI * 2;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const radial = (angle, radius, y = 0) => V(Math.sin(angle) * radius, y, Math.cos(angle) * radius);
const leaves = [0x2c512e, 0x729750];
const roseLeaves = [0x294631, 0x608044];
const material = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });

function paint(geometry, color) {
  geometry.deleteAttribute("uv");
  const count = geometry.getAttribute("position").count;
  const values = new Float32Array(count * 3);
  const tint = new THREE.Color(color);
  for (let i = 0; i < count; i++) tint.toArray(values, i * 3);
  geometry.setAttribute("color", new THREE.BufferAttribute(values, 3));
  return geometry;
}

function addStem(parts, points, baseRadius, tipRadius, color) {
  const curve = new THREE.CatmullRomCurve3(points);
  const rows = points.length > 2 ? 6 : 2;
  const sides = 5;
  const geometry = new THREE.TubeGeometry(curve, rows, 1, sides, false);
  const positions = geometry.getAttribute("position");
  const vertex = new THREE.Vector3();
  for (let row = 0; row <= rows; row++) {
    const t = row / rows;
    const center = curve.getPointAt(t);
    const radius = THREE.MathUtils.lerp(baseRadius, tipRadius, t);
    for (let column = 0; column <= sides; column++) {
      const i = row * (sides + 1) + column;
      vertex.fromBufferAttribute(positions, i).sub(center).multiplyScalar(radius).add(center);
      positions.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }
  }
  geometry.computeVertexNormals();
  parts.push(paint(geometry, color));
  return curve;
}

function blade({
  length, width, lift = 0, cup = 0, curl = 0,
  sweep = 0, round = false, teeth = false, vein = false,
}, colors) {
  const vertices = [];
  const palette = [];
  const indices = [];
  const rows = teeth ? 8 : round ? 6 : 5;
  const columns = teeth ? 3 : 5;
  const [base, edge] = colors.map((value) => new THREE.Color(value));
  const tint = new THREE.Color();

  for (let row = 0; row <= rows; row++) {
    const t = row / rows;
    const shape = Math.sin(Math.PI * t * (round ? 0.8 : 1));
    const outline = width * (0.07 + 0.93 * shape ** 0.8) / 2;
    const scallop = teeth && row % 2 ? 0.84 : 1;
    const rise = lift * Math.sin(Math.PI * t / 2) - curl * t ** 6;
    const cupping = cup * Math.sin(Math.PI * t * (round ? 0.96 : 0.78));
    for (let column = 0; column < columns; column++) {
      const u = 2 * column / (columns - 1) - 1;
      const rim = u * u;
      vertices.push(
        u * outline * scallop + sweep * t * t,
        rise + cupping * (rim - 0.18),
        length * (t - (round ? 0.14 * rim * t ** 4 : 0)),
      );
      tint.lerpColors(base, edge, Math.min(1, t * 1.35)).multiplyScalar(1 - 0.1 * rim);
      if (vein && u === 0) tint.multiplyScalar(1.24 - t * 0.13);
      palette.push(tint.r, tint.g, tint.b);
      if (row < rows && column < columns - 1) {
        const i = row * columns + column;
        indices.push(i, i + columns, i + 1, i + 1, i + columns, i + columns + 1);
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(palette, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function addBlade(parts, origin, angle, shape, colors) {
  parts.push(blade(shape, colors).rotateY(angle).translate(...origin));
}

function addOval(parts, origin, size, color, segments = 9, rings = 5) {
  const geometry = new THREE.SphereGeometry(1, segments, rings).scale(...size).translate(...origin);
  parts.push(paint(geometry, color));
}

function mountBloom(parts, petals, origin, tiltX, tiltZ) {
  parts.push(mergeGeometries(petals).rotateX(tiltX).rotateZ(tiltZ).translate(...origin));
}

function buildDaisy() {
  const parts = [];
  const flower = V(0.062, 0.49, 0.034);
  const stem = addStem(parts, [V(0, 0, 0), V(-0.025, 0.18, -0.018), V(0.008, 0.36, 0.014), flower], 0.012, 0.006, 0x537c38);
  for (let i = 0; i < 6; i++) {
    const angle = 0.42 + GOLDEN_ANGLE * i;
    const start = stem.getPointAt(0.12 + 0.104 * i);
    const node = start.clone().add(radial(angle, 0.032, 0.014));
    addStem(parts, [start, node], 0.004, 0.002, 0x5d803e);
    addBlade(parts, node, angle, {
      length: 0.14 - 0.011 * i, width: 0.044 - 0.003 * i, lift: 0.042,
      cup: 0.013, curl: 0.018, round: i < 3, vein: true,
    }, leaves);
  }

  const bloom = [];
  addOval(bloom, V(0, -0.005, 0), V(0.033, 0.015, 0.033), 0x507b2e);
  const rand = rng(303);
  for (let i = 0; i < 16; i++) {
    const angle = TAU * i / 16 + (rand() - 0.5) * 0.084;
    addBlade(bloom, radial(angle, 0.022, 0.003), angle, {
      length: 0.079 + rand() * 0.017, width: 0.026 + rand() * 0.007,
      lift: 0.012, cup: 0.007, curl: 0.023, round: true,
    }, [0xdfdbb2, 0xfef9ee]);
  }
  addOval(bloom, V(0, 0.01, 0), V(0.037, 0.019, 0.037), 0xe7ad29, 14);
  for (let i = 0; i < 30; i++) {
    const fraction = Math.sqrt((i + 0.5) / 30);
    const center = radial(i * GOLDEN_ANGLE, 0.034 * fraction, 0.011 + 0.018 * Math.sqrt(1 - fraction * fraction));
    addOval(bloom, center, V(0.004, 0.0048, 0.004), i % 3 ? 0xf4c846 : 0xdb921d, 4, 3);
  }
  mountBloom(parts, bloom, flower, 0.33, -0.18);
  return mergeGeometries(parts);
}

function buildRose() {
  const parts = [];
  const flower = V(0.041, 0.51, 0.034);
  const stem = addStem(parts, [V(0, 0, 0), V(-0.032, 0.19, 0.018), V(0.015, 0.37, 0.026), flower], 0.013, 0.008, 0x625332);
  for (let i = 0; i < 4; i++) {
    const angle = 0.72 + GOLDEN_ANGLE * i;
    const start = stem.getPointAt(0.19 + i * 0.17);
    const tip = start.clone().add(radial(angle, 0.128 - i * 0.01, 0.05));
    const bend = start.clone().lerp(tip, 0.54).add(V(0, 0.014, 0));
    const petiole = addStem(parts, [start, bend, tip], 0.006, 0.0028, 0x5d743e);
    for (const t of [0.39, 0.68]) {
      const joint = petiole.getPointAt(t);
      for (const sign of [-1, 1]) {
        addBlade(parts, joint, angle + sign * 0.86, {
          length: 0.072 - i * 0.006, width: 0.041 - i * 0.003,
          lift: 0.029, cup: 0.013, curl: 0.009, teeth: true, vein: true,
        }, roseLeaves);
      }
    }
    addBlade(parts, tip, angle, { length: 0.085, width: 0.042, lift: 0.026, cup: 0.012, teeth: true, vein: true }, roseLeaves);
  }

  const bloom = [];
  addOval(bloom, V(0, 0, 0), V(0.032, 0.023, 0.032), 0x496437);
  for (let i = 0; i < 5; i++) {
    const angle = TAU * i / 5 + 0.4;
    addBlade(bloom, radial(angle, 0.015, -0.012), angle, { length: 0.067, width: 0.026, lift: 0.023, cup: 0.009 }, roseLeaves);
  }
  const rings = [
    { count: 8, radius: 0.032, length: 0.099, width: 0.087, lift: 0.063, cup: 0.017, curl: 0.038, colors: [0x7c142a, 0xcc3149] },
    { count: 7, radius: 0.024, length: 0.077, width: 0.075, lift: 0.088, cup: 0.027, curl: 0.024, colors: [0x6c102d, 0xd13f53] },
    { count: 6, radius: 0.014, length: 0.057, width: 0.063, lift: 0.103, cup: 0.024, curl: 0.014, colors: [0x71102f, 0xe35166] },
    { count: 5, radius: 0.006, length: 0.034, width: 0.048, lift: 0.112, cup: 0.014, curl: 0.005, colors: [0x7b1739, 0xb92749] },
  ];
  const rand = rng(304);
  rings.forEach(({ count, radius, colors, ...shape }, ring) => {
    for (let i = 0; i < count; i++) {
      const angle = TAU * i / count + ring * 0.49 + (rand() - 0.5) * 0.15;
      addBlade(bloom, radial(angle, radius, 0.006), angle, {
        ...shape, round: true, length: shape.length * (0.92 + rand() * 0.16),
        lift: shape.lift * (0.91 + rand() * 0.18), sweep: shape.width * 0.22,
      }, colors);
    }
  });
  mountBloom(parts, bloom, flower, 0.24, -0.17);
  return mergeGeometries(parts);
}

function buildForgetMeNot() {
  const parts = [];
  const stem = addStem(parts, [V(0, 0, 0), V(-0.024, 0.15, 0.02), V(0.01, 0.3, -0.016), V(0.02, 0.45, 0.023)], 0.0085, 0.004, 0x547940);
  const tips = [
    [-0.18, 0.325, 0.075], [0.151, 0.38, 0.081], [-0.09, 0.429, -0.12],
    [0.096, 0.475, -0.068], [0.02, 0.45, 0.023], [-0.08, 0.458, 0.143],
    [0.007, 0.519, -0.071],
  ];

  const rand = rng(305);
  tips.forEach(([x, y, z], i) => {
    const flower = V(x, y, z);
    const start = stem.getPointAt(0.43 + i * 0.067);
    const bend = start.clone().lerp(flower, 0.56).add(V(0, -0.031, 0));
    addStem(parts, [start, bend, flower], 0.005, 0.0028, 0x5e8448);
    addBlade(parts, start, Math.atan2(x, z) + 0.59, {
      length: 0.096, width: 0.032, lift: 0.039, cup: 0.009, vein: true,
    }, leaves);

    const bloom = [];
    const size = 0.84 + rand() * 0.33;
    addOval(bloom, V(0, -0.004, 0), V(0.014, 0.008, 0.014), 0x6d894a, 6, 3);
    const palette = [i % 3 === 0 ? 0x786fb9 : 0x587abb, i % 3 === 0 ? 0x9badfa : 0x77baf0];
    for (let j = 0; j < 5; j++) {
      const angle = TAU * j / 5 + i * 0.53;
      addBlade(bloom, radial(angle, 0.004, 0), angle, {
        length: 0.044 * size, width: 0.034 * size, lift: 0.008 * size, cup: 0.006, round: true,
      }, palette);
    }
    addOval(bloom, V(0, 0.006, 0), V(0.010, 0.0046, 0.010), 0xffd653, 8, 4);
    mountBloom(parts, bloom, flower, 0.27 + rand() * 0.27, (rand() - 0.5) * 0.62);
  });
  for (let i = 0; i < 5; i++) {
    const start = stem.getPointAt(0.1 + i * 0.068);
    addBlade(parts, start, GOLDEN_ANGLE * i, {
      length: 0.144 - 0.008 * i, width: 0.039, lift: 0.052, cup: 0.013, vein: true,
    }, leaves);
  }
  return mergeGeometries(parts);
}

const flowers = [
  { id: "daisy", label: "Daisy", geometry: buildDaisy() },
  { id: "rose", label: "Mawar (Rose)", geometry: buildRose() },
  { id: "forget-me-not", label: "Forget-me-not", geometry: buildForgetMeNot() },
];

export const FLOWER_COMPONENTS = flowers.map(({ id, label, geometry }) => ({
  id,
  label,
  create() {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.receiveShadow = true;
    return mesh;
  },
}));

export function createFlowers(positions = [[0, 0]], rand = rng(2026)) {
  const group = new THREE.Group();
  group.name = "bunga-halaman";
  const batches = new Map(flowers.map(({ id }) => [id, []]));
  for (const [x, z, type] of positions) {
    const scale = 0.8 + rand() * 0.5;
    const variation = rand();
    const alternate = flowers[Math.floor(variation * flowers.length)].id;
    const batch = batches.get(type) ?? batches.get(alternate);
    batch.push({ x, z, scale, yaw: TAU * variation });
  }
  const transform = new THREE.Object3D();
  for (const { id, geometry } of flowers) {
    const batch = batches.get(id);
    if (!batch.length) continue;
    const mesh = new THREE.InstancedMesh(geometry, material, batch.length);
    mesh.name = id;
    mesh.receiveShadow = true;
    batch.forEach(({ x, z, scale, yaw }, i) => {
      transform.position.set(x, 0, z);
      transform.rotation.y = yaw;
      transform.scale.setScalar(scale);
      transform.updateMatrix();
      mesh.setMatrixAt(i, transform.matrix);
    });
    group.add(mesh);
  }
  return group;
}

// ---------------- teratai / water lily (Nymphaea) ----------------
// Daun bulat dengan celah khas, tepi sedikit terangkat, dan urat radial.
function buildLilyPad(radius = 0.34) {
  const notch = 0.16;
  const rings = 6;
  const segments = 40;
  const base = new THREE.Color(0x4d8a36);
  const edge = new THREE.Color(0x2f5e26);
  const rim = new THREE.Color(0x7a4f2c);
  const tint = new THREE.Color();
  const vertices = [0, 0.004, 0];
  const palette = [...base.toArray()];
  const indices = [];
  for (let ring = 1; ring <= rings; ring++) {
    const f = ring / rings;
    for (let j = 0; j <= segments; j++) {
      const a = notch / 2 + (TAU - notch) * j / segments;
      const r = radius * f * (1 - 0.03 * Math.sin(a * 7) * f);
      const y = 0.004 + 0.014 * f ** 5 + 0.003 * Math.sin(a * 5) * f ** 3;
      vertices.push(Math.sin(a) * r, y, Math.cos(a) * r);
      const vein = Math.max(0, Math.cos(a * 22)) ** 10 * 0.18 * (1 - f * 0.6);
      tint.lerpColors(base, edge, f * 0.8).multiplyScalar(1 + vein);
      if (ring === rings) tint.lerp(rim, 0.45);
      palette.push(tint.r, tint.g, tint.b);
    }
  }
  const row = segments + 1;
  for (let j = 0; j < segments; j++) indices.push(0, 1 + j, 2 + j);
  for (let ring = 1; ring < rings; ring++) {
    const a = 1 + (ring - 1) * row;
    const b = a + row;
    for (let j = 0; j < segments; j++) {
      indices.push(a + j, b + j, a + j + 1, a + j + 1, b + j, b + j + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(palette, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

// Bunga: kelopak runcing berlapis (pangkal pucat, ujung merah muda),
// kelopak makin tegak ke dalam, kepala putik kuning dengan benang sari.
function buildLilyFlower() {
  const bloom = [];
  const rand = rng(306);
  for (let i = 0; i < 4; i++) {
    const angle = TAU * i / 4 + 0.3;
    addBlade(bloom, radial(angle, 0.012, 0), angle, {
      length: 0.1, width: 0.04, lift: 0.012, cup: 0.006,
    }, [0x4f6e34, 0x8a5a4a]);
  }
  const rings = [
    { count: 9, radius: 0.016, length: 0.115, width: 0.042, lift: 0.03, cup: 0.012, curl: -0.004, colors: [0xf4e4ea, 0xe8799d] },
    { count: 9, radius: 0.013, length: 0.1, width: 0.038, lift: 0.055, cup: 0.014, curl: 0.002, colors: [0xf8eef0, 0xec86a8] },
    { count: 7, radius: 0.009, length: 0.078, width: 0.032, lift: 0.07, cup: 0.012, curl: 0.006, colors: [0xfbf3f2, 0xf09ab5] },
  ];
  rings.forEach(({ count, radius, colors, ...shape }, ring) => {
    for (let i = 0; i < count; i++) {
      const angle = TAU * i / count + ring * 0.35 + (rand() - 0.5) * 0.12;
      addBlade(bloom, radial(angle, radius, 0.004 + ring * 0.004), angle, {
        ...shape, length: shape.length * (0.92 + rand() * 0.16),
        lift: shape.lift * (0.9 + rand() * 0.2),
      }, colors);
    }
  });
  addOval(bloom, V(0, 0.016, 0), V(0.017, 0.009, 0.017), 0xd9b93a, 12, 5);
  for (let i = 0; i < 22; i++) {
    const angle = i * GOLDEN_ANGLE;
    const r = 0.016 + 0.006 * ((i % 3) / 2);
    addOval(bloom, radial(angle, r, 0.026 + 0.004 * (i % 2)), V(0.0035, 0.009, 0.0035), i % 2 ? 0xf2c23c : 0xe7a92a, 4, 3);
  }
  return mergeGeometries(bloom);
}

const LILY_PAD = buildLilyPad();
const LILY_FLOWER = buildLilyFlower();

export function createWaterLily(bloom = true) {
  const group = new THREE.Group();
  const pad = new THREE.Mesh(LILY_PAD, material);
  pad.receiveShadow = true;
  group.add(pad);
  if (bloom) {
    const flower = new THREE.Mesh(LILY_FLOWER, material);
    flower.position.set(0.06, 0.008, -0.05);
    flower.castShadow = true;
    flower.receiveShadow = true;
    group.add(flower);
  }
  return group;
}
