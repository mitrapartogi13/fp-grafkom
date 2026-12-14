import * as THREE from "three";
import { MAT, box, place, tag } from "./lib.js";
import { BRICK_TILE } from "./textures.js";

// Sumur timba dengan kerekan (katrol), ember kayu, dan gentong (genthong).
// Urutan menimba (tombol E): ember diangkat dari bibir sumur, diturunkan, tercebur
// dan terguling sampai terisi, ditarik naik sambil meneteskan air, diletakkan
// kembali di bibir sumur, lalu dituang ke gentong.
// Semua koordinat di bawah ini lokal terhadap grup sumur (y = 0 di tanah).

const WALL_TOP = 0.82;
const RIM_TOP = 0.9;
const R_OUT = [1.0, 0.95]; // jari-jari luar bawah / atas
const R_IN = 0.74;
const WATER_Y = 0.16; // permukaan air di dalam sumur
const PULLEY = new THREE.Vector3(-0.08, 1.74, 0);
const PULLEY_R = 0.08;
const ROPE_DROP = new THREE.Vector3(PULLEY.x + PULLEY_R, PULLEY.y, 0); // tali turun ke ember
const ROPE_TIE = new THREE.Vector3(-0.72, 1.3, 0); // ujung tali lain terikat di tiang

const BUCKET = { rBot: 0.115, rTop: 0.14, h: 0.25, staves: 14 };
const BAIL_Y = 0.235; // poros gagang
const BAIL_R = 0.152;
const REST = new THREE.Vector3(0, RIM_TOP, 0.86); // ember di bibir sumur
const HANG = new THREE.Vector3(0, 1.13, 0); // ember tergantung di bawah kerekan
const LOW_Y = WATER_Y + 0.04; // dasar ember tepat di atas air
const DIP_Y = WATER_Y - 0.13; // dasar ember saat tercelup
const BAIL_FOLD = 1.3;

const JAR = new THREE.Vector3(0, 0, 1.3);
// jari-jari dalam gentong per ketinggian, untuk ukuran permukaan airnya
const JAR_INNER = [[0.1, 0.2], [0.22, 0.27], [0.36, 0.26], [0.48, 0.2], [0.54, 0.16]];
const JAR_LOW = 0.1;
const JAR_HIGH = 0.52;

const DUR = { lift: 1.1, down: 1.8, dip: 1.7, up: 2.6, set: 1.2, pour: 2.6 };
const NEXT = { lift: "down", down: "dip", dip: "up", up: "set", set: "pour", pour: "idle" };

const IRON = new THREE.MeshPhongMaterial({ color: 0x3b3936, specular: 0x5a5a5a, shininess: 30 });
const WELL_WATER = new THREE.MeshPhongMaterial({ color: 0x15302e, specular: 0x7f9ea4, shininess: 70 });
const WATER = new THREE.MeshPhongMaterial({
  color: 0x3d6670, specular: 0xd8eef2, shininess: 90, transparent: true, opacity: 0.82,
});
const STREAM = new THREE.MeshPhongMaterial({
  color: 0x9cc4cc, specular: 0xffffff, shininess: 90, transparent: true, opacity: 0.6, depthWrite: false,
});
const RIPPLE = new THREE.MeshBasicMaterial({ color: 0xd8ecef, transparent: true, opacity: 0, depthWrite: false });
const INNER_BRICK = new THREE.MeshLambertMaterial({ color: 0x6a5a52, map: MAT.brickWall.map, side: THREE.BackSide });
const MOSS = new THREE.MeshLambertMaterial({ color: 0x3d4a2a, side: THREE.BackSide });

const noRay = () => {};
const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
const smooth = THREE.MathUtils.smoothstep;
const lerp = THREE.MathUtils.lerp;

// Silinder terbuka bertekstur bata: u mengelilingi (jumlah bata bulat agar tanpa
// sambungan), v mengikuti tinggi dalam meter.
function brickCylinder(rTop, rBot, h, mat) {
  const geo = new THREE.CylinderGeometry(rTop, rBot, h, 40, 1, true);
  const uv = geo.attributes.uv;
  const around = Math.round((Math.PI * (rTop + rBot)) / BRICK_TILE.u);
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * around, (uv.getY(i) * h) / BRICK_TILE.v);
  return new THREE.Mesh(geo, mat);
}

function shadowed(mesh, cast = true) {
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  return mesh;
}

function createShaft(group) {
  const outer = shadowed(brickCylinder(R_OUT[1], R_OUT[0], WALL_TOP, MAT.brickWall));
  outer.position.y = WALL_TOP / 2;
  outer.userData.solid = true;
  group.add(outer);
  const inner = shadowed(brickCylinder(R_IN, R_IN, WALL_TOP, INNER_BRICK), false);
  inner.position.y = WALL_TOP / 2;
  group.add(inner);
  // lumut di garis air
  const moss = new THREE.Mesh(new THREE.CylinderGeometry(R_IN - 0.003, R_IN - 0.003, 0.14, 40, 1, true), MOSS);
  moss.position.y = WATER_Y + 0.05;
  group.add(moss);
  // bibir sumur dari plester, sedikit membulat. Profil dari sisi luar ke dalam
  // agar normal LatheGeometry menghadap keluar.
  const lip = [[0.99, WALL_TOP - 0.02], [1.0, RIM_TOP - 0.03], [0.97, RIM_TOP], [R_IN, RIM_TOP], [R_IN - 0.02, RIM_TOP - 0.03], [R_IN - 0.01, WALL_TOP - 0.02]];
  const rim = shadowed(new THREE.Mesh(new THREE.LatheGeometry(lip.map(([r, y]) => new THREE.Vector2(r, y)), 48), MAT.sandstone));
  group.add(rim);
  const water = new THREE.Mesh(new THREE.CircleGeometry(R_IN, 48), WELL_WATER);
  water.rotation.x = -Math.PI / 2;
  water.position.y = WATER_Y;
  water.receiveShadow = true;
  group.add(water);
}

function createFrame(group) {
  for (const s of [-1, 1]) box(group, 0.12, 1.3, 0.12, MAT.woodDark, s * 0.85, RIM_TOP + 0.65, 0);
  box(group, 1.9, 0.1, 0.1, MAT.wood, 0, 1.95, 0);
  box(group, 1.9, 0.08, 0.08, MAT.wood, 0, 2.22, 0);
  for (const s of [-1, 1]) {
    const roof = box(group, 2.2, 0.05, 0.95, MAT.roofDark, 0, 2.33, s * 0.35);
    roof.rotation.x = s * 0.55;
  }
  // kerekan: dua pelat penggantung dan roda berjari-jari (berputar saat tali bergerak)
  for (const s of [-1, 1]) box(group, 0.05, 0.22, 0.012, IRON, PULLEY.x, 1.81, s * 0.028, { cast: false });
  const wheel = place(group, new THREE.Group(), PULLEY.x, PULLEY.y, 0);
  const rimGeo = new THREE.TorusGeometry(PULLEY_R - 0.008, 0.012, 6, 24);
  wheel.add(shadowed(new THREE.Mesh(rimGeo, MAT.woodDark)));
  for (let i = 0; i < 3; i++) {
    const spoke = box(wheel, 0.012, 2 * PULLEY_R - 0.02, 0.016, MAT.woodDark, 0, 0, 0, { cast: false });
    spoke.rotation.z = (i * Math.PI) / 3;
  }
  wheel.add(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.07, 8).rotateX(Math.PI / 2), IRON));
  // pasak tempat tali diikat, dan gulungan sisa tali
  box(group, 0.1, 0.03, 0.03, MAT.woodDark, -0.75, ROPE_TIE.y, 0, { cast: false });
  const coil = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.011, 5, 16), MAT.mat);
  coil.position.set(-0.77, ROPE_TIE.y - 0.08, 0.04);
  coil.rotation.y = Math.PI / 2;
  group.add(coil);
  return wheel;
}

// Ember kayu: bilah-bilah papan yang miring ke luar, dua simpai besi, dasar,
// telinga, dan gagang besi yang bisa dilipat. Titik asal di tengah dasar ember.
function createBucket() {
  const bucket = new THREE.Group();
  const { rBot, rTop, h, staves } = BUCKET;
  const rMid = (rBot + rTop) / 2;
  const tilt = Math.atan2(rTop - rBot, h);
  const w = ((2 * Math.PI * rMid) / staves) * 0.97;
  for (let i = 0; i < staves; i++) {
    const a = (i / staves) * Math.PI * 2;
    const mat = i % 3 === 0 ? MAT.wood : MAT.woodLight;
    const stave = box(bucket, w, h / Math.cos(tilt), 0.014, mat, Math.sin(a) * rMid, h / 2, Math.cos(a) * rMid);
    stave.rotation.set(tilt, a, 0, "YXZ");
  }
  const bottom = new THREE.Mesh(new THREE.CylinderGeometry(rBot - 0.004, rBot - 0.004, 0.02, 16), MAT.woodDark);
  bottom.position.y = 0.02;
  bucket.add(shadowed(bottom));
  for (const y of [0.05, 0.2]) {
    const r = lerp(rBot, rTop, y / h) + 0.008;
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(r, 0.007, 6, 32), IRON);
    hoop.rotation.x = Math.PI / 2;
    hoop.position.y = y;
    bucket.add(shadowed(hoop));
  }
  for (const s of [-1, 1]) box(bucket, 0.026, 0.05, 0.03, MAT.woodDark, s * (rTop + 0.008), BAIL_Y - 0.01, 0);
  const bail = place(bucket, new THREE.Group(), 0, BAIL_Y, 0);
  bail.add(shadowed(new THREE.Mesh(new THREE.TorusGeometry(BAIL_R, 0.006, 6, 20, Math.PI), IRON)));
  const knot = place(bail, new THREE.Object3D(), 0, BAIL_R, 0);
  const water = new THREE.Mesh(new THREE.CircleGeometry(1, 24), WATER);
  water.rotation.x = -Math.PI / 2;
  water.visible = false;
  bucket.add(water);
  const lip = place(bucket, new THREE.Object3D(), 0, h, rTop);
  return { bucket, bail, knot, water, lip };
}

function createJar(group) {
  const out = [[0, 0], [0.17, 0], [0.24, 0.08], [0.29, 0.22], [0.28, 0.36], [0.22, 0.48], [0.18, 0.53], [0.2, 0.56], [0.2, 0.58], [0.17, 0.585]];
  const inner = [[0.16, 0.55], [0.2, 0.48], [0.26, 0.36], [0.27, 0.22], [0.22, 0.1], [0, 0.08]];
  const pts = [...out, ...inner].map(([r, y]) => new THREE.Vector2(r, y));
  const jar = shadowed(new THREE.Mesh(new THREE.LatheGeometry(pts, 28), MAT.terracotta));
  jar.position.copy(JAR);
  jar.userData.solid = true;
  group.add(jar);
  const water = new THREE.Mesh(new THREE.CircleGeometry(1, 28), WATER);
  water.rotation.x = -Math.PI / 2;
  water.position.copy(JAR);
  group.add(water);
  return water;
}

function jarRadius(y) {
  for (let i = 1; i < JAR_INNER.length; i++) {
    const [y0, r0] = JAR_INNER[i - 1];
    const [y1, r1] = JAR_INNER[i];
    if (y <= y1) return lerp(r0, r1, THREE.MathUtils.clamp((y - y0) / (y1 - y0), 0, 1));
  }
  return JAR_INNER.at(-1)[1];
}

// Tali sebagai silinder satuan yang ditarik di antara dua titik.
function createRope(group) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1, 5), MAT.mat);
  mesh.raycast = noRay;
  group.add(mesh);
  const dir = new THREE.Vector3();
  const UP = new THREE.Vector3(0, 1, 0);
  return (a, b) => {
    dir.subVectors(b, a);
    const len = dir.length();
    mesh.position.addVectors(a, b).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(UP, dir.divideScalar(len || 1));
    mesh.scale.set(1, len, 1);
    return len;
  };
}

// Riak: cincin tipis yang melebar dan memudar.
function createRipples(group, n = 10) {
  const geo = new THREE.RingGeometry(0.86, 1, 40).rotateX(-Math.PI / 2);
  const pool = Array.from({ length: n }, () => {
    const mesh = new THREE.Mesh(geo, RIPPLE.clone());
    mesh.visible = false;
    mesh.raycast = noRay;
    group.add(mesh);
    return { mesh, age: 0, life: 1, r0: 0, r1: 0, alpha: 0 };
  });
  return {
    add(x, y, z, r1 = 0.6, alpha = 0.55, life = 1.6, r0 = 0.04) {
      const r = pool.find((p) => !p.mesh.visible) ?? pool.reduce((a, b) => (a.age / a.life > b.age / b.life ? a : b));
      Object.assign(r, { age: 0, life, r0, r1, alpha });
      r.mesh.position.set(x, y + 0.003, z);
      r.mesh.visible = true;
    },
    update(dt) {
      for (const r of pool) {
        if (!r.mesh.visible) continue;
        r.age += dt;
        const k = r.age / r.life;
        if (k >= 1) {
          r.mesh.visible = false;
          continue;
        }
        const s = lerp(r.r0, r.r1, 1 - (1 - k) ** 2);
        r.mesh.scale.set(s, 1, s);
        r.mesh.material.opacity = r.alpha * (1 - k);
      }
    },
  };
}

// Tetes dan cipratan air: satu InstancedMesh, jatuh dengan gravitasi sampai
// menyentuh permukaan di bawahnya (air sumur, air gentong, bibir sumur, atau tanah).
function createDrops(group, floorAt, onLand, max = 120) {
  const mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), WATER, max);
  mesh.count = 0;
  mesh.frustumCulled = false;
  mesh.raycast = noRay;
  group.add(mesh);
  const drops = [];
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  return {
    add(pos, vel, size = 0.008) {
      if (drops.length >= max) drops.shift();
      drops.push({ p: pos.clone(), v: vel.clone(), size, floor: floorAt(pos.x, pos.z) });
    },
    update(dt) {
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.v.y -= 9.8 * dt;
        d.p.addScaledVector(d.v, dt);
        if (d.p.y <= d.floor.y) {
          onLand(d);
          drops.splice(i, 1);
        }
      }
      drops.forEach((d, i) => {
        const stretch = 1 + Math.min(2.5, Math.abs(d.v.y) * 0.35);
        m.compose(p.copy(d.p), q, s.set(d.size, d.size * stretch, d.size));
        mesh.setMatrixAt(i, m);
      });
      mesh.count = drops.length;
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}

export function createWell() {
  const group = tag(new THREE.Group(), "sumur");
  createShaft(group);
  const wheel = createFrame(group);
  const jarWater = createJar(group);
  const { bucket, bail, knot, water, lip } = createBucket();
  const carrier = place(group, new THREE.Group(), REST.x, REST.y, REST.z);
  // poros tuang di tepi luar dasar ember, supaya ember terguling melewati bibirnya
  const pourPivot = place(carrier, new THREE.Group(), 0, 0, BUCKET.rBot);
  place(pourPivot, bucket, 0, 0, -BUCKET.rBot);
  bail.rotation.x = BAIL_FOLD;

  const ropeDown = createRope(group);
  const ropeTie = createRope(group);
  ropeTie(new THREE.Vector3(PULLEY.x - PULLEY_R, PULLEY.y, 0), ROPE_TIE);

  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.013, 1, 8, 1, true).translate(0, -0.5, 0), STREAM);
  stream.visible = false;
  stream.raycast = noRay;
  group.add(stream);

  const state = { phase: "idle", t: 0, fill: 0, jar: 0.2, dripClock: 0, rippleClock: 0, soundClock: 0, poured: false, out: false };
  let sound = () => {};
  const ripples = createRipples(group);
  const jarY = () => lerp(JAR_LOW, JAR_HIGH, state.jar);
  const floorAt = (x, z) => {
    const r = Math.hypot(x, z);
    if (r < R_IN) return { y: WATER_Y, kind: "well" };
    if (Math.hypot(x - JAR.x, z - JAR.z) < 0.17) return { y: jarY(), kind: "jar" };
    if (r < 1.0) return { y: RIM_TOP, kind: "rim" };
    return { y: 0, kind: "ground" };
  };
  const drops = createDrops(group, floorAt, (d) => {
    if (d.floor.kind === "well" || d.floor.kind === "jar") {
      ripples.add(d.p.x, d.floor.y, d.p.z, d.floor.kind === "jar" ? 0.12 : 0.18, 0.35, 0.9, 0.01);
      if (state.soundClock <= 0) {
        sound("drip");
        state.soundClock = 0.12 + Math.random() * 0.2;
      }
    }
  });

  const v = new THREE.Vector3();
  const w = new THREE.Vector3();
  const knotPos = new THREE.Vector3();

  // tetes dari tepi bawah ember (koordinat lokal sumur)
  function dripFromBucket(n, speed = 0.2) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      v.set(Math.cos(a) * BUCKET.rBot * 0.95, 0.005, Math.sin(a) * BUCKET.rBot * 0.95);
      carrier.localToWorld(v);
      group.worldToLocal(v);
      w.set((Math.random() - 0.5) * speed, -Math.random() * speed, (Math.random() - 0.5) * speed);
      drops.add(v, w, 0.006 + Math.random() * 0.005);
    }
  }

  function splash(x, y, z, n, power) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.1 + Math.random() * 0.06;
      v.set(x + Math.cos(a) * r, y + 0.01, z + Math.sin(a) * r);
      w.set(Math.cos(a) * power * 0.4 * Math.random(), power * (0.5 + Math.random() * 0.7), Math.sin(a) * power * 0.4 * Math.random());
      drops.add(v, w, 0.007 + Math.random() * 0.008);
    }
  }

  function pose(dt) {
    const { phase } = state;
    const k = Math.min(1, state.t / (DUR[phase] ?? 1));
    let tilt = 0; // guling ke samping saat tercelup
    let pour = 0; // tuang ke arah gentong
    let fold = 0;
    const sway = Math.sin(state.t * 4.2);
    carrier.rotation.set(0, 0, 0);
    if (phase === "idle") {
      carrier.position.copy(REST);
      fold = BAIL_FOLD;
    } else if (phase === "lift") {
      carrier.position.set(0, lerp(REST.y, HANG.y, ease(Math.min(1, k * 1.6))) + Math.sin(Math.PI * k) * 0.05, lerp(REST.z, 0, ease(k)));
      fold = BAIL_FOLD * (1 - smooth(k, 0, 0.35));
      carrier.rotation.x = -0.22 * Math.sin(Math.PI * k);
    } else if (phase === "down") {
      carrier.position.set(0, lerp(HANG.y, LOW_Y, ease(k)), 0);
      carrier.rotation.z = 0.06 * sway * (1 - k);
      carrier.rotation.x = 0.05 * Math.sin(state.t * 3.7 + 1) * (1 - k);
    } else if (phase === "dip") {
      carrier.position.set(0, lerp(LOW_Y, DIP_Y, smooth(k, 0, 0.4)), 0);
      tilt = 1.35 * (smooth(k, 0.05, 0.35) - smooth(k, 0.65, 1));
      state.fill = smooth(k, 0.2, 0.7);
    } else if (phase === "up") {
      carrier.position.set(0, lerp(DIP_Y, HANG.y, ease(k)), 0);
      carrier.rotation.z = 0.07 * sway * Math.sin(Math.PI * k);
      carrier.rotation.x = 0.04 * Math.sin(state.t * 3.3) * Math.sin(Math.PI * k);
    } else if (phase === "set") {
      const kz = ease(Math.min(1, k * 1.4));
      carrier.position.set(0, HANG.y - (HANG.y - REST.y) * ease(Math.max(0, (k - 0.55) / 0.45)), lerp(0, REST.z, kz));
      carrier.rotation.x = 0.18 * Math.sin(Math.PI * kz);
      fold = BAIL_FOLD * smooth(k, 0.75, 1);
    } else if (phase === "pour") {
      carrier.position.copy(REST);
      fold = BAIL_FOLD;
      pour = 1.75 * (smooth(k, 0, 0.3) - smooth(k, 0.8, 1));
      const before = state.fill;
      state.fill = 1 - smooth(k, 0.28, 0.78);
      state.jar = Math.min(1, state.jar + (before - state.fill) * 0.25);
    }
    carrier.rotation.z += tilt;
    pourPivot.rotation.x = pour;
    bail.rotation.x = fold;

    // air di dalam ember tetap mendatar selama ember tidak terlalu miring
    const level = 0.03 + state.fill * 0.18;
    water.visible = state.fill > 0.02 && pour < 0.9 && tilt < 0.5;
    const r = lerp(BUCKET.rBot, BUCKET.rTop, level / BUCKET.h) - 0.006;
    water.position.y = level;
    water.scale.set(r, r, 1);
    water.rotation.set(-Math.PI / 2 - carrier.rotation.x * 0.5, 0, -carrier.rotation.z * 0.5);

    jarWater.position.y = jarY();
    const jr = jarRadius(jarY()) - 0.005;
    jarWater.scale.set(jr, jr, 1);

    // tali dari kerekan ke gagang, roda berputar sesuai panjang tali
    group.updateMatrixWorld(true);
    knot.getWorldPosition(knotPos);
    group.worldToLocal(knotPos);
    const len = ropeDown(ROPE_DROP, knotPos);
    wheel.rotation.z = -len / PULLEY_R;

    // aliran air saat dituang
    const pouring = phase === "pour" && pour > 1.2 && state.fill > 0.03;
    stream.visible = pouring;
    if (pouring) {
      lip.getWorldPosition(v);
      group.worldToLocal(v);
      const drop = Math.max(0.02, v.y - jarY());
      stream.position.copy(v);
      stream.scale.set(0.8 + Math.random() * 0.3, drop, 0.8 + Math.random() * 0.3);
      state.rippleClock -= dt;
      if (state.rippleClock <= 0) {
        ripples.add(v.x, jarY(), v.z, 0.14, 0.5, 0.6, 0.02);
        splash(v.x, jarY(), v.z, 2, 0.6);
        state.rippleClock = 0.12;
      }
      if (!state.poured) {
        sound("pour");
        state.poured = true;
      }
    }
  }

  function events(dt) {
    const { phase, t } = state;
    if (phase === "dip") {
      if (!state.out) {
        sound("splash");
        ripples.add(0, WATER_Y, 0, 0.7, 0.6, 1.8);
        splash(0, WATER_Y, 0, 26, 1.6);
        state.out = true;
        state.rippleClock = 0.25;
      }
      state.rippleClock -= dt;
      if (state.rippleClock <= 0 && t < 1.3) {
        ripples.add((Math.random() - 0.5) * 0.3, WATER_Y, (Math.random() - 0.5) * 0.3, 0.45, 0.4, 1.3);
        state.rippleClock = 0.3;
      }
    } else if (phase === "up" || phase === "set") {
      if (state.out && carrier.position.y > WATER_Y + 0.01) {
        ripples.add(0, WATER_Y, 0, 0.55, 0.5, 1.6);
        state.out = false;
        dripFromBucket(14, 0.35); // air yang masih mengalir dari dinding ember
      }
      // makin lama makin jarang menetes
      const since = phase === "up" ? t : DUR.up + t;
      const rate = 30 * Math.exp(-since * 1.3) + 1.5;
      state.dripClock -= dt;
      if (!state.out && state.dripClock <= 0) {
        dripFromBucket(1);
        state.dripClock = 1 / rate;
      }
    }
  }

  const well = {
    get busy() {
      return state.phase !== "idle";
    },
    label() {
      return state.phase === "idle" ? "Timba air" : "Sedang menimba…";
    },
    set sound(fn) {
      sound = fn;
    },
    start() {
      if (state.phase !== "idle") return;
      Object.assign(state, { phase: "lift", t: 0, poured: false, out: false });
    },
    update(dt) {
      state.soundClock -= dt;
      if (state.phase !== "idle") {
        state.t += dt;
        events(dt);
        if (state.t >= DUR[state.phase]) {
          state.phase = NEXT[state.phase];
          state.t = 0;
          if (state.phase === "pour") state.poured = false;
        }
      }
      pose(dt);
      ripples.update(dt);
      drops.update(dt);
    },
  };
  group.userData.well = well;
  well.update(0);
  return group;
}
