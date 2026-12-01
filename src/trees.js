import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { MAT, cyl, rng } from "./lib.js";
import { barkTexture, foliageTexture } from "./textures.js";

const TAU = Math.PI * 2;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const range = (rand, low, high) => THREE.MathUtils.lerp(low, high, rand());
const white = new THREE.Color(0xffffff);

const bark = new THREE.MeshLambertMaterial({ map: barkTexture() });
const palmBark = new THREE.MeshLambertMaterial({ map: barkTexture(true) });
const ribs = new THREE.MeshLambertMaterial({ color: 0x778148 });
const palmLeaves = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
const coconutMaterial = new THREE.MeshLambertMaterial({ color: 0x71603b });
const coconutGeometry = new THREE.SphereGeometry(0.15, 10, 7);
const cardGeometry = new THREE.PlaneGeometry(1, 1);

function orientFoliageCards(shader) {
  // Geser setiap sudut kartu menuju bidang pandang, dengan pusat instance tetap.
  shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", `
    #include <begin_vertex>
    mat3 cardToView = mat3(modelViewMatrix * instanceMatrix);
    vec2 sizeInView = vec2(length(cardToView[0]), length(cardToView[1]));
    vec3 facingOffset = inverse(cardToView) * vec3(position.xy * sizeInView, 0.0);
    transformed = mix(transformed, facingOffset, 0.73);
  `);
}

function foliageMaterials(needles) {
  const map = foliageTexture(needles);
  const cutout = { map, alphaTest: 0.42, side: THREE.DoubleSide };
  const surface = new THREE.MeshLambertMaterial(cutout);
  const depth = new THREE.MeshDepthMaterial({ ...cutout, depthPacking: THREE.RGBADepthPacking });
  surface.onBeforeCompile = orientFoliageCards;
  depth.onBeforeCompile = orientFoliageCards;
  return { surface, depth };
}

const broadleafMaterials = foliageMaterials(false);
const needleMaterials = foliageMaterials(true);

class FoliageMesh extends THREE.InstancedMesh {
  copy(source, recursive) {
    super.copy(source, recursive);
    this.customDepthMaterial = source.customDepthMaterial;
    return this;
  }
}

function woodTube(points, baseRadius, tipRadius, sides = 8, flare = 0) {
  const curve = new THREE.CatmullRomCurve3(points);
  const length = curve.getLength();
  const rings = Math.max(4, Math.ceil(length * 5));
  const { normals, binormals } = curve.computeFrenetFrames(rings, false);
  const stride = sides + 1;
  const positions = [];
  const uvs = [];
  const indices = [];
  const vertex = new THREE.Vector3();

  for (let i = 0; i <= rings; i++) {
    const t = i / rings;
    const center = curve.getPointAt(t);
    const radius = THREE.MathUtils.lerp(baseRadius, tipRadius, t) * (1 + flare * (1 - t) ** 7);
    for (let j = 0; j <= sides; j++) {
      const angle = TAU * j / sides;
      const groove = 1 + Math.cos(angle * 4 + t * 2) * 0.07 + Math.sin(angle * 3 - t * 4) * 0.045;
      vertex.copy(center)
        .addScaledVector(normals[i], radius * groove * Math.cos(angle))
        .addScaledVector(binormals[i], radius * groove * Math.sin(angle));
      positions.push(...vertex);
      uvs.push(j / sides, t * length / 1.9);

      if (i < rings && j < sides) {
        const corner = i * stride + j;
        indices.push(corner, corner + 1, corner + stride, corner + 1, corner + stride + 1, corner + stride);
      }
    }
  }

  const base = positions.length / 3;
  const topRing = rings * stride;
  positions.push(...points[0], ...points.at(-1));
  uvs.push(0.5, 0, 0.5, length / 1.9);
  for (let j = 0; j < sides; j++) {
    indices.push(base, j + 1, j, base + 1, topRing + j, topRing + j + 1);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function addLitMesh(parent, geometry, material) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
}

function addTrunkCollider(tree, { top, base, height, x = 0, y = height / 2, tilt = 0, sides = 7 }) {
  // Mode jalan memakai AABB batang agar cabang dan kanopi tetap bisa dilewati.
  const collider = cyl(tree, top, base, height, MAT.trunk, x, y, 0, sides, { solid: true, cast: false });
  collider.rotation.z = tilt;
  collider.visible = false;
}

function scatterFoliage(cards, rand, center, spread, count, size) {
  for (let i = 0; i < count; i++) {
    const y = range(rand, -1, 1);
    const azimuth = rand() * TAU;
    const radius = Math.cbrt(rand());
    const horizontal = Math.sqrt(1 - y * y);
    const position = center.clone().add(V(
      Math.cos(azimuth) * spread.x * radius * horizontal,
      y * spread.y * radius,
      Math.sin(azimuth) * spread.z * radius * horizontal,
    ));
    const width = size * range(rand, 0.67, 1.32);
    cards.push({
      position,
      width,
      height: width * range(rand, 0.76, 1.12),
      tilt: range(rand, -0.82, 0.86),
      yaw: rand() * TAU,
      roll: range(rand, -1.4, 1.4),
      shade: range(rand, 0.74, 1.12),
    });
  }
}

function addFoliage(parent, cards, { surface, depth }, tint = white) {
  const mesh = new FoliageMesh(cardGeometry, surface, cards.length);
  const transform = new THREE.Object3D();
  const color = new THREE.Color();
  const bounds = new THREE.Box3();
  const edge = new THREE.Vector3();
  cards.forEach(({ position, width, height, tilt, yaw, roll, shade }, i) => {
    transform.position.copy(position);
    transform.rotation.set(tilt, yaw, roll);
    transform.scale.set(width, height, 1);
    transform.updateMatrix();
    mesh.setMatrixAt(i, transform.matrix);
    mesh.setColorAt(i, color.copy(tint).multiplyScalar(shade));

    // Cadangkan ruang di sekeliling pusat kartu untuk rotasi yang terjadi di shader.
    const radius = Math.hypot(width, height) / 2;
    bounds.expandByPoint(edge.copy(position).addScalar(-radius));
    bounds.expandByPoint(edge.copy(position).addScalar(radius));
  });
  mesh.boundingBox = bounds;
  mesh.boundingSphere = bounds.getBoundingSphere(new THREE.Sphere());
  mesh.customDepthMaterial = depth;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
}

export function createShrub(size = 1, material = MAT.leaf, seed = 2201) {
  const shrub = new THREE.Group();
  const rand = rng(seed);
  const cards = [];
  for (let i = 0; i < 7; i++) {
    const angle = i * GOLDEN_ANGLE + range(rand, -0.23, 0.23);
    const reach = range(rand, 0.23, 0.4);
    const upper = V(Math.cos(angle) * reach, range(rand, 0.3, 0.5), Math.sin(angle) * reach).multiplyScalar(size);
    const lower = V(upper.x * 0.72, 0.15 * size, upper.z * 0.72);
    scatterFoliage(cards, rand, upper, V(0.14, 0.095, 0.14).multiplyScalar(size), 6, 0.31 * size);
    scatterFoliage(cards, rand, lower, V(0.12, 0.055, 0.12).multiplyScalar(size), 3, 0.3 * size);
  }
  const crown = V(0, 0.49 * size, 0);
  scatterFoliage(cards, rand, crown, V(0.24, 0.105, 0.23).multiplyScalar(size), 13, 0.32 * size);
  const tint = white.clone().lerp(material.color ?? white, 0.35);
  addFoliage(shrub, cards, broadleafMaterials, tint);
  return shrub;
}

export function createRoundTree(seed = 1201) {
  const tree = new THREE.Group();
  const rand = rng(seed);
  const cards = [];
  const tip = V(-0.18, 4.1, 0.08);
  const wood = [woodTube([V(0, 0, 0), V(0.11, 1.16, -0.04), V(0.03, 2.6, 0.06), tip], 0.23, 0.03, 12, 0.44)];

  for (let i = 0; i < 5; i++) {
    const angle = TAU * i / 5 + range(rand, -0.24, 0.24);
    const reach = range(rand, 0.37, 0.55);
    const end = V(Math.cos(angle) * reach, 0.015, Math.sin(angle) * reach);
    wood.push(woodTube([V(0, 0.24, 0), end.clone().multiplyScalar(0.62).setY(0.085), end], 0.082, 0.012, 6));
  }

  for (let i = 0; i < 7; i++) {
    const angle = i * GOLDEN_ANGLE + range(rand, -0.32, 0.32);
    const start = V(0.06, 1.58 + i * 0.22, 0.02);
    const reach = range(rand, 0.95, 1.4) * (1 - 0.04 * i);
    const end = V(Math.cos(angle) * reach, start.y + range(rand, 0.8, 1.13), Math.sin(angle) * reach);
    const elbow = start.clone().lerp(end, 0.5).add(V(0, -0.16, 0));
    wood.push(woodTube([start, elbow, end], range(rand, 0.066, 0.104), 0.018));
    scatterFoliage(cards, rand, end, V(0.45, 0.43, 0.43), 31, 0.95);

    for (const side of [-1, 1]) {
      const twigStart = elbow.clone().lerp(end, 0.26);
      const spread = side * range(rand, 0.34, 0.59);
      const twigTip = end.clone().add(V(-Math.sin(angle) * spread, range(rand, -0.24, 0.25), Math.cos(angle) * spread));
      wood.push(woodTube([twigStart, twigStart.clone().lerp(twigTip, 0.55).add(V(0, -0.09, 0)), twigTip], 0.038, 0.009, 6));
      scatterFoliage(cards, rand, twigTip, V(0.3, 0.29, 0.3), 14, 0.74);
    }
  }
  scatterFoliage(cards, rand, tip, V(0.5, 0.54, 0.49), 42, 0.85);
  addLitMesh(tree, mergeGeometries(wood), bark);
  addFoliage(tree, cards, broadleafMaterials);
  addTrunkCollider(tree, { top: 0.18, base: 0.28, height: 2.6 });
  return tree;
}

export function createPineTree(seed = 1202) {
  const tree = new THREE.Group();
  const rand = rng(seed);
  const cards = [];
  const tip = V(-0.06, 4.68, 0.08);
  const wood = [woodTube([V(0, 0, 0), V(0.04, 1.6, -0.02), V(0.01, 3.15, 0.035), tip], 0.17, 0.018, 10, 0.3)];

  for (let level = 0; level < 7; level++) {
    const height = 0.95 + level * 0.5;
    const branches = level < 4 ? 7 : 5;
    const reach = 1.42 - level * 0.173;
    for (let i = 0; i < branches; i++) {
      const angle = TAU * i / branches + level * GOLDEN_ANGLE + range(rand, -0.21, 0.21);
      const length = reach * range(rand, 0.78, 1.14);
      const start = V(0.02, height + range(rand, -0.11, 0.12), 0);
      const end = V(Math.cos(angle) * length, start.y + range(rand, 0.17, 0.39), Math.sin(angle) * length);
      const elbow = start.clone().lerp(end, 0.58).add(V(0, -0.13, 0));
      wood.push(woodTube([start, elbow, end], 0.047 - level * 0.004, 0.006, 6));

      for (const t of [0.26, 0.55, 0.81, 1]) {
        const center = start.clone().lerp(end, t);
        center.y -= Math.sin(Math.PI * t) * 0.11;
        scatterFoliage(cards, rand, center, V(0.14, 0.13, 0.14), 4, 0.62 - level * 0.041);
      }
    }
  }
  scatterFoliage(cards, rand, V(-0.055, 4.44, 0.075), V(0.15, 0.29, 0.15), 21, 0.43);
  addLitMesh(tree, mergeGeometries(wood), bark);
  addFoliage(tree, cards, needleMaterials);
  addTrunkCollider(tree, { top: 0.14, base: 0.2, height: 1.6, sides: 6 });
  return tree;
}

function addLeaflet(positions, colors, base, tip, width, color) {
  const middle = base.clone().lerp(tip, 0.48);
  const across = V(base.z - tip.z, 0, tip.x - base.x).normalize().multiplyScalar(width / 2);
  const left = middle.clone().add(across);
  const right = middle.clone().sub(across);
  const crease = middle.clone().add(V(0, width * 0.22, 0));
  const triangles = [
    [base, left, crease], [left, tip, crease],
    [tip, right, crease], [right, base, crease],
  ];
  triangles.forEach((triangle, i) => {
    const shade = i < 2 ? 0.85 : 1;
    for (const vertex of triangle) {
      positions.push(...vertex);
      colors.push(color.r * shade, color.g * shade, color.b * shade);
    }
  });
}

function addCoconuts(tree, crown, rand) {
  const fruit = new THREE.InstancedMesh(coconutGeometry, coconutMaterial, 5);
  const transform = new THREE.Object3D();
  for (let i = 0; i < fruit.count; i++) {
    const angle = i * TAU / fruit.count;
    transform.position.copy(crown).add(V(Math.cos(angle) * 0.2, range(rand, -0.38, -0.19), Math.sin(angle) * 0.2));
    transform.rotation.set(range(rand, -0.45, 0.45), angle, range(rand, -0.4, 0.4));
    transform.scale.set(range(rand, 0.81, 1.08), range(rand, 1.08, 1.39), range(rand, 0.8, 1.02));
    transform.updateMatrix();
    fruit.setMatrixAt(i, transform.matrix);
  }
  fruit.castShadow = true;
  fruit.receiveShadow = true;
  tree.add(fruit);
}

export function createCoconutTree(lean = 0.085, seed = 1203) {
  const tree = new THREE.Group();
  const rand = rng(seed);
  const crown = V(lean * 14, 6.3, 0);
  const spine = [0, 0.22, 0.5, 0.76, 1].map((t) => V(crown.x * t * t, crown.y * t, 0));
  addLitMesh(tree, woodTube(spine, 0.165, 0.104, 12, 0.34), palmBark);
  addTrunkCollider(tree, { top: 0.13, base: 0.16, height: 0.95, x: lean * 0.25, y: 0.45, tilt: -Math.atan2(lean * 0.5, 0.9) });

  const wood = [];
  const positions = [];
  const colors = [];
  for (let i = 0; i < 12; i++) {
    const upright = i >= 8;
    const angle = i * GOLDEN_ANGLE + range(rand, -0.16, 0.16);
    const forward = V(Math.cos(angle), 0, Math.sin(angle));
    const across = V(-forward.z, 0, forward.x);
    const length = upright ? range(rand, 1.54, 2.04) : range(rand, 2.28, 2.72);
    const rise = range(rand, 0.53, 0.8);
    const drop = upright ? range(rand, -1.38, -0.83) : range(rand, 0.38, 1.03);
    const spineAt = (t) => crown.clone()
      .addScaledVector(forward, t * length)
      .add(V(0, Math.sin(Math.PI * t) * rise - t * t * drop, 0));
    wood.push(woodTube([0, 0.23, 0.48, 0.72, 1].map(spineAt), 0.037, 0.004, 6));

    for (let j = 0; j < 15; j++) {
      for (const side of [-1, 1]) {
        const t = 0.12 + (j + rand() * 0.6) * 0.054;
        const base = spineAt(t);
        const taper = Math.sin(Math.PI * t) ** 0.76;
        const leafletLength = (upright ? 0.49 : 0.68) * taper * range(rand, 0.79, 1.11);
        const tip = base.clone()
          .addScaledVector(across, side * leafletLength)
          .addScaledVector(forward, leafletLength * (0.42 + t * 0.58))
          .add(V(0, -leafletLength * range(rand, 0.36, 0.78), 0));
        const color = new THREE.Color(upright ? 0x88983a : 0x577733).multiplyScalar(range(rand, 0.78, 1.18));
        addLeaflet(positions, colors, base, tip, range(rand, 0.087, 0.132) * taper, color);
      }
    }
  }

  addLitMesh(tree, mergeGeometries(wood), ribs);
  const leaflets = new THREE.BufferGeometry();
  leaflets.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  leaflets.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  leaflets.computeVertexNormals();
  addLitMesh(tree, leaflets, palmLeaves);
  addCoconuts(tree, crown, rand);
  return tree;
}
