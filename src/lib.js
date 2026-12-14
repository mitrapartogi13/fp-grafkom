import * as THREE from "three";
import {
  woodTexture, roofTexture, turfTexture, brickTexture, plankTexture,
  andesiteBlockTexture, andesiteSlabTexture, tegelTexture,
  applyWoodUV, applyPlanarUV, applyCylinderWoodUV,
  BRICK_TILE, PLANK_TILE, BLOCK_TILE, SLAB_TILE, TEGEL_TILE, rng,
} from "./textures.js";

export { rng };

const lambert = (color, extra = {}) =>
  new THREE.MeshLambertMaterial({ color, ...extra });

// Material dengan UV planar dari koordinat (lihat applyPlanarUV): pola bata atau
// papan antarkotak tetap segaris.
const planar = (map, tile) => {
  const m = lambert(0xffffff, { map });
  m.userData.planarUV = tile;
  return m;
};

// Material kayu: tekstur serat dikalikan warna; UV diatur ulang per balok (lihat box()).
const WOOD_TEX = woodTexture();
const WOOD_UV_SCALE = 1 / 1.5; // 1 ulangan tekstur = 1.5 m
const wood = (color) => {
  const m = lambert(color, { map: WOOD_TEX });
  m.userData.woodUV = WOOD_UV_SCALE;
  return m;
};

export const MAT = {
  wood: wood(0x9a6538),
  woodDark: wood(0x6a4425),
  woodLight: wood(0xb98049),
  gebyok: wood(0x8a552d),
  umpak: lambert(0x77756f),
  plinth: lambert(0x8f8c82),
  floor: lambert(0xb4694a),
  // bebatur: dinding blok andesit, lis dan anak tangga dari lempeng andesit,
  // lantai tegel terakota; UV diatur box() atau applyPlanarUV
  andesite: planar(andesiteBlockTexture(), BLOCK_TILE),
  andesiteSlab: planar(andesiteSlabTexture(), SLAB_TILE),
  tegel: planar(tegelTexture(), TEGEL_TILE),
  // papan kayu vertikal (dari blender/kayu_dinding.py); UV diatur box()
  wall: planar(plankTexture(), PLANK_TILE),
  roof: lambert(0xffffff, { map: roofTexture(), side: THREE.DoubleSide }),
  roofDark: lambert(0x6e2c1f),
  cloth: lambert(0xb3302a),
  white: lambert(0xf1ece0),
  mat: lambert(0xd6bf7a),
  brass: lambert(0xc9a03c),
  black: lambert(0x2a2622),
  skin: lambert(0xc99a66),
  bulb: new THREE.MeshBasicMaterial({ color: 0xffe7a3 }),
  bulbOff: lambert(0x5a5246),
  flame: new THREE.MeshBasicMaterial({ color: 0xffa640 }),
  puppet: lambert(0x3a2414, { side: THREE.DoubleSide }),
  grass: lambert(0x658749, { map: turfTexture() }),
  yard: lambert(0xcdb88d),
  banana: lambert(0x9bb35a),
  stone: lambert(0x9d9a90),
  stoneDark: lambert(0x75736b),
  brick: lambert(0xa4553a),
  // bata bertekstur; UV diatur box()
  brickWall: planar(brickTexture(), BRICK_TILE),
  sandstone: lambert(0xd9c296),
  terracotta: lambert(0x9c4a2e),
  trunk: lambert(0x5d4027),
  palm: lambert(0x8a7458),
  leaf: lambert(0x3f8030, { flatShading: true }),
  leafDark: lambert(0x2e6524, { flatShading: true }),
  leafLight: lambert(0x5a9a38, { flatShading: true }),
  water: lambert(0x4f8fb5),
  lotus: lambert(0xe58fb0),
  // warna per-instance (InstancedMesh) dikalikan dengan putih
  instanceFlat: lambert(0xffffff, { flatShading: true }),
  // interior dalem
  velvet: lambert(0x6a1420),
  velvetGreen: lambert(0x1f4a32),
  gold: new THREE.MeshPhongMaterial({ color: 0xd8ad45, specular: 0x8a6a20, shininess: 60 }),
  silver: new THREE.MeshPhongMaterial({ color: 0xb9b6ae, specular: 0x777777, shininess: 70 }),
  ebony: lambert(0x2b1a10),
  ivory: lambert(0xeadcb8),
  milkGlass: lambert(0xf3eee2, { transparent: true, opacity: 0.92, side: THREE.DoubleSide }),
  glass: new THREE.MeshPhongMaterial({ color: 0xdfeee8, specular: 0xffffff, shininess: 90, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide }),
  mirror: new THREE.MeshPhongMaterial({ color: 0x9fb0b6, specular: 0xffffff, shininess: 120 }),
};

function finish(mesh, parent, x, y, z, opt) {
  mesh.position.set(x, y, z);
  mesh.castShadow = opt.cast ?? true;
  mesh.receiveShadow = true;
  if (opt.solid) mesh.userData.solid = true;
  parent.add(mesh);
  return mesh;
}

// Penanda benda edukatif: id merujuk ke ENTRIES di edu-content.js. Raycast
// mencari penanda terdekat dari mesh yang terkena ke atas (induknya).
export function tag(object, id) {
  object.userData.info = id;
  return object;
}

export function place(parent, object, x = 0, y = 0, z = 0, rotY = 0) {
  object.position.set(x, y, z);
  object.rotation.y = rotY;
  parent.add(object);
  return object;
}

export function box(parent, w, h, d, mat, x = 0, y = 0, z = 0, opt = {}) {
  const geo = new THREE.BoxGeometry(w, h, d);
  if (mat.userData?.woodUV) applyWoodUV(geo, mat.userData.woodUV);
  if (mat.userData?.planarUV) applyPlanarUV(geo, mat.userData.planarUV, x, y, z);
  return finish(new THREE.Mesh(geo, mat), parent, x, y, z, opt);
}

export function cyl(parent, rTop, rBot, h, mat, x = 0, y = 0, z = 0, seg = 12, opt = {}) {
  const geo = new THREE.CylinderGeometry(rTop, rBot, h, seg);
  if (mat.userData?.woodUV) applyCylinderWoodUV(geo, rTop, rBot, h, mat.userData.woodUV);
  return finish(new THREE.Mesh(geo, mat), parent, x, y, z, opt);
}

export function ball(parent, r, mat, x = 0, y = 0, z = 0, opt = {}) {
  const geo = new THREE.IcosahedronGeometry(r, opt.detail ?? 0);
  return finish(new THREE.Mesh(geo, mat), parent, x, y, z, opt);
}

const Z_AXIS = new THREE.Vector3(0, 0, 1);
export function beam(parent, a, b, t, mat, opt = {}) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const m = box(parent, t, t, dir.length(), mat, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, opt);
  m.quaternion.setFromUnitVectors(Z_AXIS, dir.normalize());
  return m;
}

export function ring(parent, hx, hz, t, h, y, mat, opt = {}) {
  box(parent, 2 * hx + t, h, t, mat, 0, y, hz, opt);
  box(parent, 2 * hx + t, h, t, mat, 0, y, -hz, opt);
  box(parent, t, h, 2 * hz - t, mat, hx, y, 0, opt);
  box(parent, t, h, 2 * hz - t, mat, -hx, y, 0, opt);
}
