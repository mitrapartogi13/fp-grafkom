import * as THREE from "three";

// Sorotan komponen arsitektur: semua mesh di bawah objek yang ditandai tag(id)
// diberi salinan material yang berpendar emas. Material asli disimpan lalu
// dipulihkan saat sorotan dilepas.
const GLOW = new THREE.Color(0xffb83d);
const CLICK_SLOP = 5; // px; geser lebih jauh dari ini dianggap drag (memutar kamera)

function glowMaterial(source) {
  if (!source.emissive) return null; // MeshBasicMaterial dsb. tidak punya emisi
  const m = source.clone();
  // clone() tidak menyalin shader kustom; tanpa ini batu/pasir kehilangan coraknya.
  m.onBeforeCompile = source.onBeforeCompile;
  m.customProgramCacheKey = source.customProgramCacheKey;
  m.emissive = GLOW.clone();
  m.emissiveIntensity = 0.35;
  return m;
}

export function createSelection({ roots, camera, dom, rig, ids, onPick }) {
  // id -> daftar objek bertanda id tersebut (misalnya 4 soko guru per bangunan).
  const index = new Map();
  for (const root of roots) {
    root.traverse((o) => {
      const id = o.userData.info;
      if (!ids.has(id)) return;
      if (!index.has(id)) index.set(id, []);
      index.get(id).push(o);
    });
  }

  let current = null;
  const swapped = []; // [mesh, materialAsli, materialSorot]
  const glows = [];

  function clear() {
    for (const [mesh, original, glow] of swapped) {
      // Bila material sempat diganti kode lain (mis. lampu dinyalakan), biarkan.
      if (mesh.material === glow) mesh.material = original;
    }
    for (const m of glows) m.dispose();
    swapped.length = 0;
    glows.length = 0;
    current = null;
  }

  function highlight(id) {
    clear();
    current = id;
    const cache = new Map(); // material asli -> salinan sorot (dipakai bersama)
    const seen = new Set(); // tag bersarang (umpak di dalam soko guru) jangan diproses dua kali
    const glowOf = (m) => {
      if (!cache.has(m)) {
        const g = glowMaterial(m);
        cache.set(m, g);
        if (g) glows.push(g);
      }
      return cache.get(m) ?? m;
    };
    for (const object of index.get(id) ?? []) {
      object.traverse((mesh) => {
        if (!mesh.isMesh || seen.has(mesh)) return;
        seen.add(mesh);
        const original = mesh.material;
        const glow = Array.isArray(original) ? original.map(glowOf) : glowOf(original);
        if (glow === original) return;
        mesh.material = glow;
        swapped.push([mesh, original, glow]);
      });
    }
    return (index.get(id)?.length ?? 0) > 0;
  }

  // Klik (bukan drag) di model pada mode orbit memilih komponen terdekat.
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let down = null;
  dom.addEventListener("pointerdown", (e) => {
    down = e.button === 0 ? { x: e.clientX, y: e.clientY } : null;
  });
  dom.addEventListener("pointerup", (e) => {
    if (!down || rig.mode !== "orbit" || rig.tour) return;
    if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > CLICK_SLOP) return;
    down = null;
    const r = dom.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(roots, true).find((h) => h.object.isMesh && h.object.visible);
    // Benda bertanda terdekat; perabot (gamelan, lampu, ...) bukan komponen dan diabaikan.
    for (let o = hit?.object; o; o = o.parent) {
      const id = o.userData.info;
      if (!id) continue;
      if (ids.has(id)) onPick(id);
      return;
    }
  });

  return {
    highlight,
    clear,
    get current() {
      return current;
    },
    has: (id) => index.has(id),
    update(time) {
      const k = 0.36 + 0.14 * Math.sin(time * 3); // denyut halus
      for (const m of glows) m.emissiveIntensity = k;
    },
  };
}
