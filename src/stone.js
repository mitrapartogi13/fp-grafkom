import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { rng } from "./textures.js";

// Batu alam prosedural.
// Bentuk (CPU, sekali saat load): bola yang jari-jarinya diganggu noise, lalu
// dipotong beberapa bidang acak supaya punya sisi pecah (facet) seperti
// bongkahan batu kali, kemudian ditambah noise halus.
// Tekstur (GPU, per piksel): material standar three.js yang disisipi noise 3D
// di ruang objek -> butiran (bump), retakan, bercak mineral, dan lumut di sisi
// atas. Karena dihitung per piksel, detail tetap tajam walau dilihat dekat.

const fract = (x) => x - Math.floor(x);
const mix = (a, b, t) => a + (b - a) * t;
const hash = (x, y, z) => fract(Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453);

function noise3(x, y, z) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  const fx = x - ix, fy = y - iy, fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy), uz = fz * fz * (3 - 2 * fz);
  const plane = (z0) => mix(
    mix(hash(ix, iy, z0), hash(ix + 1, iy, z0), ux),
    mix(hash(ix, iy + 1, z0), hash(ix + 1, iy + 1, z0), ux), uy);
  return mix(plane(iz), plane(iz + 1), uz);
}

function fbm(x, y, z, octaves) {
  let sum = 0, amp = 0.5, frq = 1;
  for (let i = 0; i < octaves; i++) {
    sum += (noise3(x * frq, y * frq, z * frq) - 0.5) * amp;
    frq *= 2.03;
    amp *= 0.5;
  }
  return sum;
}

// Gabungan halus (smooth min) supaya tepi potongan sedikit membulat.
const smin = (a, b, k) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};

function buildStoneGeometry(seed) {
  const rand = rng(900 + seed);
  const off = seed * 17.3;
  const cuts = [];
  const cutCount = 5 + Math.floor(rand() * 4);
  for (let i = 0; i < cutCount; i++) {
    const n = new THREE.Vector3(rand() * 2 - 1, rand() * 1.6 - 0.6, rand() * 2 - 1).normalize();
    cuts.push({ n, d: 0.55 + rand() * 0.25 });
  }
  cuts.push({ n: new THREE.Vector3(0, -1, 0), d: 0.45 }); // dasar rata, duduk di tanah

  let geometry = new THREE.IcosahedronGeometry(1, 5);
  geometry.deleteAttribute("normal");
  geometry.deleteAttribute("uv");
  geometry = mergeVertices(geometry);
  const pos = geometry.getAttribute("position");
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    let r = 1 + fbm(v.x * 1.3 + off, v.y * 1.3, v.z * 1.3, 3) * 0.55;
    for (const { n, d } of cuts) {
      const c = n.dot(v);
      if (c > 0.05) r = smin(r, d / c, 0.07);
    }
    r += fbm(v.x * 6 + off, v.y * 6, v.z * 6, 3) * 0.06;
    pos.setXYZ(i, v.x * r, v.y * r, v.z * r);
  }
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

export const STONE_VARIANTS = [0, 1, 2, 3, 4, 5].map(buildStoneGeometry);

const NOISE_GLSL = /* glsl */ `
  varying vec3 vStonePos;
  varying vec3 vStoneNormal;
  float sHash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float sNoise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(sHash(i + vec3(0, 0, 0)), sHash(i + vec3(1, 0, 0)), f.x),
                   mix(sHash(i + vec3(0, 1, 0)), sHash(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(sHash(i + vec3(0, 0, 1)), sHash(i + vec3(1, 0, 1)), f.x),
                   mix(sHash(i + vec3(0, 1, 1)), sHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }
  float sFbm(vec3 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) { s += sNoise(p) * a; p = p * 2.07 + 1.7; a *= 0.5; }
    return s;
  }
  // Retakan: garis tipis di tempat noise melewati 0.5.
  float sCrack(vec3 p) {
    float n = sNoise(p) * 0.7 + sNoise(p * 2.3) * 0.3;
    float line = 1.0 - smoothstep(0.0, 0.018, abs(n - 0.5));
    return line * smoothstep(0.55, 0.7, sNoise(p * 0.6 + 11.0)); // hanya sebagian area
  }
  // Tinggi mikro permukaan (untuk bump): butiran + retakan masuk ke dalam.
  float sHeight(vec3 p) {
    return sFbm(p * 9.0) * 0.6 + sNoise(p * 60.0) * 0.25 - sCrack(p * 1.6) * 0.5;
  }
`;

export const stoneMaterial = new THREE.MeshStandardMaterial({
  color: 0x8f8a80,
  roughness: 0.88,
  metalness: 0,
});

stoneMaterial.onBeforeCompile = (shader) => {
  shader.vertexShader = shader.vertexShader
    .replace("#include <common>", "#include <common>\nvarying vec3 vStonePos;\nvarying vec3 vStoneNormal;")
    .replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
      vStonePos = position;
      vStoneNormal = normal;
      #ifdef USE_INSTANCING
        vStonePos += instanceMatrix[3].xyz * 0.731; // tiap batu tekstur berbeda
      #endif`,
    );

  shader.fragmentShader = shader.fragmentShader
    .replace("#include <common>", `#include <common>\n${NOISE_GLSL}`)
    .replace(
      "#include <color_fragment>",
      `#include <color_fragment>
      vec3 sp = vStonePos;
      float mottle = sFbm(sp * 2.2);
      float grain = sNoise(sp * 45.0);
      float crack = sCrack(sp * 1.6);
      vec3 stoneCol = mix(vec3(0.55, 0.53, 0.5), vec3(1.18, 1.13, 1.05), smoothstep(0.3, 0.75, mottle));
      stoneCol *= 0.85 + 0.3 * grain;
      // bintik mineral terang/gelap kecil
      float speck = sNoise(sp * 80.0);
      stoneCol = mix(stoneCol, vec3(1.35), smoothstep(0.86, 0.95, speck) * 0.5);
      stoneCol = mix(stoneCol, vec3(0.3), smoothstep(0.1, 0.03, speck) * 0.5);
      stoneCol *= 1.0 - crack * 0.55;
      // lumut berbercak di sisi atas
      float up = normalize(vStoneNormal).y;
      float moss = smoothstep(0.35, 0.85, up) * smoothstep(0.5, 0.7, sFbm(sp * 3.5 + 7.0));
      stoneCol = mix(stoneCol, vec3(0.55, 0.68, 0.32) * (0.7 + 0.5 * grain), moss * 0.75);
      // sisi bawah lebih gelap (kotor tanah, kurang cahaya)
      stoneCol *= mix(0.6, 1.0, smoothstep(-0.8, 0.1, up));
      diffuseColor.rgb *= stoneCol;`,
    )
    .replace(
      "#include <roughnessmap_fragment>",
      `#include <roughnessmap_fragment>
      roughnessFactor = clamp(roughnessFactor - grain * 0.15 + moss * 0.1, 0.0, 1.0);`,
    )
    .replace(
      "#include <normal_fragment_maps>",
      `#include <normal_fragment_maps>
      {
        // Bump prosedural (metode Mikkelsen, sama seperti bumpMap three.js).
        float h = sHeight(vStonePos);
        vec2 dHdxy = vec2(dFdx(h), dFdy(h)) * 0.9;
        vec3 surfPos = -vViewPosition;
        vec3 vSigmaX = normalize(dFdx(surfPos));
        vec3 vSigmaY = normalize(dFdy(surfPos));
        vec3 vN = normal;
        vec3 R1 = cross(vSigmaY, vN);
        vec3 R2 = cross(vN, vSigmaX);
        float fDet = dot(vSigmaX, R1) * faceDirection;
        vec3 vGrad = sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
        normal = normalize(abs(fDet) * vN - vGrad);
      }`,
    );
};
