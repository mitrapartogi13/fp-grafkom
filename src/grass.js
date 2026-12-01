import * as THREE from "three";
import { grassCardTexture, rng } from "./textures.js";

const TUFTS_PER_PATCH = 5;
const CHUNK_SIZE = 8;
const DETAIL_DISTANCE = 24;
const clock = { value: 0 };
const range = (rand, min, max) => THREE.MathUtils.lerp(min, max, rand());

function noiseTexture() {
  const size = 32;
  const rand = rng(781);
  const data = Uint8Array.from({ length: size * size }, () => Math.floor(rand() * 256));
  const texture = new THREE.DataTexture(data, size, size, THREE.RedFormat);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

const grassNoise = { value: noiseTexture() };
const rootColor = { value: new THREE.Color(0x4b632c) };
const greenTip = { value: new THREE.Color(0x648d3c) };
const warmTip = { value: new THREE.Color(0x93ab65) };
const material = new THREE.MeshLambertMaterial({
  map: grassCardTexture(),
  side: THREE.DoubleSide,
  alphaTest: 0.36,
  alphaToCoverage: true,
});

material.onBeforeCompile = (shader) => {
  Object.assign(shader.uniforms, {
    uGrassTime: clock, uGrassNoise: grassNoise, uRootColor: rootColor,
    uGreenTip: greenTip, uWarmTip: warmTip,
  });
  shader.vertexShader = `
    uniform float uGrassTime;
    uniform sampler2D uGrassNoise;
    varying float vGrassHeight;
    varying float vGrassPatch;
  ` + shader.vertexShader.replace("#include <begin_vertex>", `
    #include <begin_vertex>
    vec2 grassOrigin = (modelMatrix * instanceMatrix[3]).xz;
    vGrassHeight = uv.y;
    vGrassPatch = texture2D(uGrassNoise, grassOrigin * 0.019).r;
    vec2 windUv = grassOrigin * 0.031 + uGrassTime * vec2(-0.025, 0.017);
    float gust = texture2D(uGrassNoise, windUv).r;
    float phase = dot(grassOrigin, vec2(0.78, 0.53)) - uGrassTime * 1.9 + 2.5 * gust;
    float sway = (0.022 + 0.036 * sin(phase)) * mix(0.55, 1.25, gust);
    mat3 tuftToWorld = mat3(modelMatrix * instanceMatrix);
    vec3 wind = vec3(sway, 0.0, sway * 0.45) * length(tuftToWorld[1]);
    transformed += (inverse(tuftToWorld) * wind) * (vGrassHeight * vGrassHeight);
  `);
  shader.fragmentShader = `
    uniform vec3 uRootColor;
    uniform vec3 uGreenTip;
    uniform vec3 uWarmTip;
    varying float vGrassHeight;
    varying float vGrassPatch;
  ` + shader.fragmentShader
    .replace("#include <color_fragment>", `
      #include <color_fragment>
      vec3 grassTip = mix(uGreenTip, uWarmTip, smoothstep(0.15, 0.85, vGrassPatch));
      diffuseColor.rgb *= mix(uRootColor, grassTip, smoothstep(0.03, 0.84, vGrassHeight));
    `)
    // Kedua sisi kartu memakai normal yang sama agar cahaya stabil saat kamera mengorbit.
    .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal *= faceDirection;");
};

export function setGrassTime(seconds) {
  clock.value = seconds;
}

function tuftGeometry(angles, segments) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  for (const angle of angles) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    for (let row = 0; row <= segments; row++) {
      const t = row / segments;
      const width = 0.44 - 0.08 * t;
      const lean = 0.16 * t * (0.26 + 0.74 * t);
      const index = positions.length / 3;
      for (const u of [0, 1]) {
        const offset = (u - 0.5) * width;
        positions.push(offset * cos - lean * sin, 0.33 * t, offset * sin + lean * cos);
        normals.push(-0.13 * sin, 1, 0.13 * cos);
        uvs.push(u, t);
      }
      if (row < segments) {
        indices.push(index, index + 1, index + 2, index + 1, index + 3, index + 2);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}

const detailedTuft = tuftGeometry([0, Math.PI / 3, Math.PI * 2 / 3], 2);
const distantTuft = tuftGeometry([0, Math.PI / 2], 1);

function sampleTufts(count, rand, sampleCenter) {
  const tufts = [];
  while (tufts.length < count) {
    const [x, z] = sampleCenter();
    for (let i = 0; i < TUFTS_PER_PATCH && tufts.length < count; i++) {
      tufts.push({
        x: x + range(rand, -0.32, 0.32), z: z + range(rand, -0.32, 0.32),
        yaw: rand() * Math.PI * 2,
        width: range(rand, 0.75, 1.25), height: range(rand, 0.6, 1.36),
        shade: range(rand, 0.78, 1.18),
      });
    }
  }
  return tufts;
}

function finishGrassMesh(mesh) {
  mesh.receiveShadow = true;
  mesh.computeBoundingBox();
  // Tambahkan ruang untuk simpangan angin di shader saat culling dan membingkai pratinjau.
  mesh.boundingBox.expandByScalar(0.13);
  mesh.boundingSphere = mesh.boundingBox.getBoundingSphere(new THREE.Sphere());
  return mesh;
}

function grassMesh(tufts, x = 0, z = 0) {
  const mesh = new THREE.InstancedMesh(detailedTuft, material, tufts.length);
  const transform = new THREE.Object3D();
  const color = new THREE.Color();
  tufts.forEach((tuft, i) => {
    transform.position.set(tuft.x - x, 0, tuft.z - z);
    transform.rotation.y = tuft.yaw;
    transform.scale.set(tuft.width, tuft.height, tuft.width);
    transform.updateMatrix();
    mesh.setMatrixAt(i, transform.matrix);
    mesh.setColorAt(i, color.setRGB(tuft.shade, tuft.shade, tuft.shade));
  });
  return finishGrassMesh(mesh);
}

export function createGrass(count = 12, rand = rng(2026), sampleCenter = () => [0, 0]) {
  return grassMesh(sampleTufts(count, rand, sampleCenter));
}

export function createGrassField(count, rand, sampleCenter) {
  const field = new THREE.Group();
  field.name = "rumput-halaman";
  const chunks = new Map();
  for (const tuft of sampleTufts(count, rand, sampleCenter)) {
    const col = Math.floor(tuft.x / CHUNK_SIZE);
    const row = Math.floor(tuft.z / CHUNK_SIZE);
    const key = `${col},${row}`;
    if (!chunks.has(key)) chunks.set(key, { col, row, tufts: [] });
    chunks.get(key).tufts.push(tuft);
  }
  for (const { col, row, tufts } of chunks.values()) {
    const chunk = new THREE.LOD();
    const x = (col + 0.5) * CHUNK_SIZE;
    const z = (row + 0.5) * CHUNK_SIZE;
    chunk.position.set(x, 0, z);
    const near = grassMesh(tufts, x, z);
    const far = new THREE.InstancedMesh(distantTuft, material, 0);
    far.count = near.count;
    far.instanceMatrix = near.instanceMatrix;
    far.instanceColor = near.instanceColor;
    far.visible = false;
    chunk.addLevel(near, 0);
    chunk.addLevel(finishGrassMesh(far), DETAIL_DISTANCE, 0.12);
    field.add(chunk);
  }
  return field;
}
