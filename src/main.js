import * as THREE from "three";
import Stats from "three/addons/libs/stats.module.js";
import "./style.css";
import { rng } from "./lib.js";
import { buildJoglo } from "./joglo.js";
import { buildEnvironment } from "./environment.js";
import { setGrassTime } from "./grass.js";
import { CameraRig, FOCUS, PRESETS } from "./camera.js";
import { COMPONENT_GROUPS, COMPONENTS } from "./component-catalog.js";
import { ComponentPreview } from "./component-preview.js";
import { GamelanAudio, SONGS } from "./audio.js";
import { createInteractions } from "./interactions.js";
import { ENTRIES } from "./edu-content.js";
import { createSelection } from "./selection.js";

const $ = (id) => document.getElementById(id);
const houseViewport = $("house-viewport");
const previewSection = $("component-view");
const preview = new ComponentPreview(previewSection);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
houseViewport.append(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color();
scene.fog = new THREE.Fog(0xffffff, 60, 190);

const camera = new THREE.PerspectiveCamera(60, 1, 0.05, 400);

const hemi = new THREE.HemisphereLight(0xdfefff, 0x6b8a4a, 1.6);
scene.add(hemi);

const sun = new THREE.DirectionalLight(0xfff1d6, 2.6);
sun.position.set(35, 60, 31);
sun.target.position.set(0, 0, 6);
sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096);
Object.assign(sun.shadow.camera, { left: -42, right: 42, top: 42, bottom: -42, near: 1, far: 180 });
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);

const house = buildJoglo();
const env = buildEnvironment(rng(2026));
scene.add(house.group, env.group);

// Tabrakan mode jalan memakai AABB dunia dari mesh yang ditandai "solid".
scene.updateMatrixWorld(true);
const colliders = [];
scene.traverse((o) => {
  if (o.isMesh && o.userData.solid) colliders.push(new THREE.Box3().setFromObject(o));
});

// Pintu: AABB dihitung pada posisi tertutup, lalu dimasukkan ke daftar
// tabrakan hanya saat pintu tertutup (pintu terbuka bisa dilewati).
const doorBoxes = new Map();
for (const d of house.doors) {
  const saved = d.children.map((h) => h.rotation.y);
  for (const h of d.children) h.rotation.y = 0;
  d.updateMatrixWorld(true);
  doorBoxes.set(d, new THREE.Box3().setFromObject(d));
  d.children.forEach((h, i) => (h.rotation.y = saved[i]));
  d.updateMatrixWorld(true);
}
function syncDoorColliders() {
  for (const [d, box] of doorBoxes) {
    const i = colliders.indexOf(box);
    if (d.userData.open && i >= 0) colliders.splice(i, 1);
    else if (!d.userData.open && i < 0) colliders.push(box);
  }
}
syncDoorColliders();

const TIME = {
  day: { sky: 0xa9d4f0, hemiSky: 0xdfefff, hemi: 1.6, sun: 2.6, sunColor: 0xfff1d6, lamp: 1.5 },
  night: { sky: 0x0d1530, hemiSky: 0x5a6a9a, hemi: 0.35, sun: 0.3, sunColor: 0x9fb4ff, lamp: 14 },
};
let night = false;
function applyTime() {
  const t = night ? TIME.night : TIME.day;
  scene.background.setHex(t.sky);
  scene.fog.color.setHex(t.sky);
  hemi.color.setHex(t.hemiSky);
  hemi.intensity = t.hemi;
  sun.intensity = t.sun;
  sun.color.setHex(t.sunColor);
  // Lampu yang dimatikan pengguna (tombol E) tetap padam saat siang/malam berganti.
  for (const lamp of [...house.lamps, ...env.lamps]) lamp.userData.light.intensity = lamp.userData.off ? 0 : t.lamp * (lamp.userData.power ?? 1);
  $("night").textContent = night ? "Siang" : "Malam";
}
applyTime();

const HELP = {
  orbit: "Drag kiri: putar · Drag kanan: geser · Scroll: zoom · WASD: geser.<br>Saat sudah dekat/di dalam: drag = menoleh, scroll = maju/mundur.<br>Arahkan mouse ke benda untuk info · E/Q: interaksi · J: jurnal · M: suara.",
  walk: "Klik layar lalu WASD: jalan · Shift: lari · Spasi: lompat · Ctrl: jongkok · Mouse: menoleh · Esc: lepas mouse.<br>Arahkan crosshair ke benda untuk info · E/Q: interaksi · J: jurnal · M: suara.",
  tour: "Tur otomatis berjalan. Klik tombol tur atau pilih preset untuk berhenti.",
};

const rig = new CameraRig(camera, houseViewport, colliders, updateHud);

const audio = new GamelanAudio();
const interactions = createInteractions({
  scene, camera, rig, house, env, audio, doorBoxes,
  dom: renderer.domElement,
  onDoorsChanged: () => doorsChanged(),
  onLampsChanged: () => applyTime(),
  onSongChanged: (song) => ($("song").value = song.id),
});

// Pilihan lagu gamelan: berganti lagu saat sedang dimainkan langsung mulai dari awal.
for (const song of SONGS) $("song").append(new Option(song.title, song.id));
$("song").onchange = (e) => {
  audio.setSong(e.target.value);
  interactions.refresh();
  e.target.blur(); // agar tombol keyboard kembali ke kontrol kamera
};

const components = new Map(COMPONENTS.map((component) => [component.id, component]));
const viewSelect = $("view-select");
for (const { label, items } of COMPONENT_GROUPS) {
  const options = document.createElement("optgroup");
  options.label = label;
  options.append(...items.map(({ id, label }) => new Option(label, id)));
  viewSelect.append(options);
}
let activeComponent = null;

function resizeViewport() {
  const viewport = activeComponent ? preview.viewport : houseViewport;
  const activeCamera = activeComponent ? preview.camera : camera;
  const { clientWidth: width, clientHeight: height } = viewport;
  if (!width || !height) return;
  activeCamera.aspect = width / height;
  activeCamera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

function switchView() {
  activeComponent = components.get(viewSelect.value) ?? null;
  rig.keys = {};
  if (rig.locked) rig.walk.unlock();
  audio.stopAll();
  interactions.closeJournal();
  const showingComponent = activeComponent !== null;
  $("house-view").hidden = showingComponent;
  previewSection.hidden = !showingComponent;
  const viewport = showingComponent ? preview.viewport : houseViewport;
  viewport.append(renderer.domElement);
  resizeViewport();
  if (showingComponent) preview.show(activeComponent);
}

viewSelect.addEventListener("change", switchView);
const viewportObserver = new ResizeObserver(resizeViewport);
viewportObserver.observe(houseViewport);
viewportObserver.observe(preview.viewport);

// Tombol sudut pandang (segmented control di kanan atas stage).
const presetButtons = new Map();
function goToPreset(key, instant = false) {
  const p = PRESETS.find((q) => q.key === key);
  if (!p) return;
  rig.goTo(key, instant);
  for (const [k, b] of presetButtons) b.classList.toggle("active", k === key);
  $("view-name").textContent = p.label;
}
PRESETS.forEach((p, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = p.label;
  b.title = `${p.label} (${i + 1})`;
  b.onclick = () => goToPreset(p.key);
  presetButtons.set(p.key, b);
  $("presets").append(b);
});
$("reset-view").onclick = () => goToPreset(PRESETS[0].key);

// Daftar komponen arsitektur di sidebar, diambil dari isi edukatif.
// Memilih komponen menyorotnya di model dan mengarahkan kamera ke sana;
// klik langsung pada model juga memilih komponen yang sama.
const PART_CATEGORIES = ["Ruang", "Struktur"];
const parts = Object.entries(ENTRIES).filter(([, e]) => PART_CATEGORIES.includes(e.kategori));
$("parts-count").textContent = `${parts.length} Elemen`;
const partButtons = new Map();
const selection = createSelection({
  roots: [house.group, env.group],
  camera,
  rig,
  dom: renderer.domElement,
  ids: new Set(parts.map(([id]) => id)),
  onPick: (id) => showPart(id, { moveCamera: false }),
});

function renderDetail(id) {
  const detail = $("part-detail");
  detail.replaceChildren();
  const add = (tag, cls, text) => {
    const el = document.createElement(tag);
    el.className = cls;
    el.textContent = text;
    detail.append(el);
    return el;
  };
  if (!id) {
    add("p", "detail-empty", "Pilih komponen pada daftar di atas, atau klik bagian rumah pada model.");
    return;
  }
  const e = ENTRIES[id];
  add("p", "detail-cat", e.kategori);
  add("h3", "detail-title", e.title);
  add("p", "detail-jawa", e.jawa);
  add("p", "detail-body", e.body);
  if (e.fakta) add("p", "detail-fakta", e.fakta);
  if (!selection.has(id)) add("p", "detail-note", "Komponen ini berupa area, jadi kamera diarahkan ke sana tanpa sorotan.");
  const clear = add("button", "detail-clear", "Lepas sorotan (Esc)");
  clear.type = "button";
  clear.onclick = clearPart;
}

function showPart(id, { moveCamera = true, instant = false } = {}) {
  for (const [k, b] of partButtons) b.setAttribute("aria-pressed", String(k === id));
  partButtons.get(id).scrollIntoView({ block: "nearest", behavior: "smooth" });
  renderDetail(id);
  selection.highlight(id);
  if (!moveCamera) return;
  if (presetButtons.has(id)) goToPreset(id, instant);
  else if (FOCUS.some((f) => f.key === id)) {
    rig.goTo(id, instant);
    for (const b of presetButtons.values()) b.classList.remove("active");
    $("view-name").textContent = ENTRIES[id].title;
  }
}

function clearPart() {
  for (const b of partButtons.values()) b.setAttribute("aria-pressed", "false");
  renderDetail(null);
  selection.clear();
}

for (const [id, e] of parts) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "part";
  b.setAttribute("aria-pressed", "false");
  b.innerHTML = `<span class="part-tag"></span><span class="part-name"></span><span class="part-arrow" aria-hidden="true">→</span>`;
  b.querySelector(".part-tag").textContent = e.kategori;
  b.querySelector(".part-name").textContent = e.title;
  b.onclick = () => (selection.current === id ? clearPart() : showPart(id));
  partButtons.set(id, b);
  $("parts-list").append(b);
}
renderDetail(null);

// Dialog Panduan dan Sumber Foto.
for (const b of document.querySelectorAll("[data-dialog]")) b.onclick = () => $(b.dataset.dialog).showModal();
for (const d of document.querySelectorAll("dialog")) {
  d.querySelector(".dialog-close").onclick = () => d.close();
  d.addEventListener("click", (e) => e.target === d && d.close()); // klik latar = tutup
}

function updateHud() {
  const walking = rig.mode === "walk";
  $("mode").textContent = walking ? "Mode: Jalan" : "Mode: Orbit";
  $("mode").classList.toggle("active", walking);
  $("tour").textContent = rig.tour ? "Hentikan tur" : "Tur otomatis";
  $("tour").classList.toggle("active", !!rig.tour);
  $("help").innerHTML = rig.tour ? HELP.tour : HELP[rig.mode];
  $("crosshair").style.display = walking ? "block" : "none";
  interactions.refresh();
  $("lock-hint").style.display = walking && !rig.locked ? "block" : "none";
}

const toggleMode = () => rig.setMode(rig.mode === "orbit" ? "walk" : "orbit");
const toggleTour = () => (rig.tour ? rig.stopTour() : rig.startTour());
function doorsChanged() {
  syncDoorColliders();
  $("door").textContent = house.doors.some((d) => d.userData.open) ? "Tutup pintu" : "Buka pintu";
  interactions.refresh(); // label aksi pintu pada kartu info ikut berubah
}
const toggleDoor = () => {
  house.toggleDoors();
  doorsChanged();
};
const toggleNight = () => {
  night = !night;
  applyTime();
};

// H menyembunyikan HUD sekaligus kartu info dan toast area (untuk screenshot).
const toggleHud = () => {
  $("house-view").classList.toggle("clean");
};
const toggleMute = () => {
  audio.setMuted(!audio.muted);
  $("sound").textContent = audio.muted ? "Suara: mati" : "Suara: nyala";
  $("sound").classList.toggle("active", audio.muted);
};

const stats = new Stats();
stats.dom.id = "stats";
stats.dom.style.display = "none";
$("house-view").append(stats.dom);
// Koordinat kamera (meter) dan arah pandang; tampil bersama panel FPS.
const coords = document.createElement("div");
coords.id = "coords";
coords.style.display = "none";
$("house-view").append(coords);
const toggleStats = () => {
  const show = stats.dom.style.display === "none";
  stats.dom.style.display = show ? "block" : "none";
  coords.style.display = show ? "block" : "none";
};
const dirVec = new THREE.Vector3();
const COMPASS = ["U", "TL", "T", "TG", "S", "BD", "B", "BL"]; // utara = -z (belakang rumah)
function updateCoords() {
  if (coords.style.display === "none") return;
  const p = camera.position;
  camera.getWorldDirection(dirVec);
  const yaw = (THREE.MathUtils.radToDeg(Math.atan2(dirVec.x, -dirVec.z)) + 360) % 360;
  coords.textContent =
    `X ${p.x.toFixed(2)}  Y ${p.y.toFixed(2)}  Z ${p.z.toFixed(2)}\n` +
    `Arah ${yaw.toFixed(0)}° ${COMPASS[Math.round(yaw / 45) % 8]}`;
}

// Diambil tepat setelah render di frame yang sama, karena isi drawing buffer
// WebGL tidak dijamin tersedia lagi setelah frame selesai.
let screenshotRequested = false;
function saveScreenshot() {
  renderer.domElement.toBlob((blob) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `joglo-${new Date().toISOString().replace(/[:.]/g, "-")}.png`;
    a.click();
    URL.revokeObjectURL(a.href);
  });
}

$("mode").onclick = toggleMode;
$("tour").onclick = toggleTour;
$("door").onclick = toggleDoor;
$("night").onclick = toggleNight;
$("sound").onclick = toggleMute;
$("journal-btn").onclick = () => interactions.toggleJournal();
for (const b of document.querySelectorAll("#house-view button")) b.addEventListener("click", () => b.blur());

addEventListener("keydown", (e) => {
  if (activeComponent || e.target.closest?.("input, select, textarea, [contenteditable]")) return;
  if (e.repeat) return;
  if (interactions.journalOpen) {
    if (e.code === "KeyJ" || e.code === "Escape") interactions.closeJournal();
    return;
  }
  // E/Q tetap bisa sambil jongkok (Ctrl).
  if (e.code === "KeyE" || e.code === "KeyQ") return interactions.press(e.code);
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (document.querySelector("dialog[open]")) return;
  if (e.code === "Escape") return clearPart();
  const n = Number(e.key);
  if (n >= 1 && n <= PRESETS.length) goToPreset(PRESETS[n - 1].key);
  else if (e.code === "KeyF") toggleMode();
  else if (e.code === "KeyT") toggleTour();
  else if (e.code === "KeyP") toggleDoor();
  else if (e.code === "KeyN") toggleNight();
  else if (e.code === "KeyH") toggleHud();
  else if (e.code === "KeyG") toggleStats();
  else if (e.code === "KeyC") screenshotRequested = true;
  else if (e.code === "KeyJ") interactions.toggleJournal();
  else if (e.code === "KeyM") toggleMute();
});

let last = performance.now();
renderer.setAnimationLoop((now) => {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  setGrassTime(now / 1000);
  if (activeComponent) {
    preview.controls.update();
    renderer.render(preview.scene, preview.camera);
    return;
  }
  rig.update(dt);
  house.update(dt);
  selection.update(now / 1000);
  interactions.update(dt);
  renderer.render(scene, camera);
  if (screenshotRequested) {
    screenshotRequested = false;
    saveScreenshot();
  }
  stats.update();
  updateCoords();
});

const params = new URLSearchParams(location.search);
goToPreset(params.get("view") ?? PRESETS[0].key, true);
if (params.has("night")) toggleNight();
if (params.has("part") && ENTRIES[params.get("part")]) showPart(params.get("part"), { instant: true });

updateHud();
switchView();
window.__joglo = { scene, camera, rig, renderer, house, env, audio, interactions };
