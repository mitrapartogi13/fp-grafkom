// Interaksi edukatif: kartu info saat membidik/hover benda, aksi E/Q
// (gamelan, wayang, sumur, lampu, pintu), penanda area, dan jurnal penemuan.
import * as THREE from "three";
import { CATEGORIES, ENTRIES, ENTRY_IDS } from "./edu-content.js";
import { MAT } from "./lib.js";
import { SARON_STEPS } from "./furniture.js";
import { WELL_ROPE_TOP } from "./environment.js";
import { noteName } from "./audio.js";

const INFO_REACH = 8; // mode jalan: kartu info muncul sampai jarak ini (m)
const ACTION_REACH = 3.5; // mode jalan: aksi E/Q hanya bila sedekat ini
const STORAGE_KEY = "joglo-jurnal";
const $ = (id) => document.getElementById(id);

function el(tag, className, text) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text !== undefined) e.textContent = text;
  return e;
}

// Area rumah (koordinat dunia; rumah berada di titik asal, depan = +z).
function zoneAt({ x, y, z }) {
  if (y > 6) return null;
  const ax = Math.abs(x);
  if (ax <= 7.4 && z >= -11.9 && z <= -8.4) return "senthong";
  if (ax <= 6.5 && z > -8.4 && z <= -1) return "dalem";
  if (ax <= 7.4 && z > -1 && z <= 2.5) return "pringgitan";
  if (ax <= 6.6 && z > 2.5 && z <= 14.6) return "pendopo";
  if (ax < 22 && z > -22 && z < 36) return "halaman";
  return null;
}

function loadFound() {
  try {
    const ids = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return new Set(ids.filter((id) => ENTRIES[id]));
  } catch {
    return new Set();
  }
}

export function createInteractions({ scene, camera, dom, rig, house, env, audio, doorBoxes, onDoorsChanged, onLampsChanged, onSongChanged }) {
  const roots = [house.group, ...env.interactables];
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const CENTER = new THREE.Vector2(0, 0);
  let pointerInside = false;
  let dragging = false;

  dom.addEventListener("pointermove", (e) => {
    const r = dom.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    pointerInside = true;
    dragging = e.buttons !== 0;
  });
  dom.addEventListener("pointerleave", () => (pointerInside = false));
  dom.addEventListener("pointerup", () => (dragging = false));

  // ---------------- penemuan (jurnal) ----------------
  const found = loadFound();
  const fresh = new Set(); // ditemukan pada sesi kartu ini -> lencana "Baru!"
  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...found]));
    } catch {
      /* penyimpanan tidak tersedia: progres hanya untuk sesi ini */
    }
  }
  function discover(id, markFresh = true) {
    if (!ENTRIES[id] || found.has(id)) return false;
    found.add(id);
    if (markFresh) fresh.add(id);
    save();
    updateCounter();
    if (journalOpen) renderJournalList();
    const btn = $("journal-btn");
    btn.classList.remove("pulse");
    void btn.offsetWidth; // mulai ulang animasi
    btn.classList.add("pulse");
    return true;
  }
  function updateCounter() {
    $("journal-btn").textContent = `Jurnal ${found.size}/${ENTRY_IDS.length}`;
  }

  // ---------------- animasi benda ----------------
  const gamelan = house.gamelan.userData;
  const gongs = gamelan.gongs.map((pivot) => ({ pivot, angle: 0, vel: 0 }));
  const dips = new Map(); // bilah saron -> tingkat turun (0..1)
  let kendangPulse = 0;

  function onSoundEvent(e) {
    if (e.kind === "gong" || e.kind === "kempul") {
      const g = gongs.find((s) => s.pivot.userData.kind === e.kind);
      if (g) g.vel += e.kind === "gong" ? 0.5 : 0.7;
    } else if (e.kind === "saron") {
      const i = e.bar ?? SARON_STEPS.indexOf(e.step);
      const rows = e.row !== undefined ? [e.row] : [0, 1];
      for (const r of rows) if (gamelan.bars[r]?.[i]) dips.set(gamelan.bars[r][i], 1);
    } else if (e.kind === "kendang") {
      kendangPulse = 1;
    }
  }

  function animateGamelan(dt) {
    for (const g of gongs) {
      // Bandul teredam: percepatan = -(g/L)·sudut - redaman·kecepatan.
      g.vel += (-13.6 * g.angle - 0.9 * g.vel) * dt;
      g.angle += g.vel * dt;
      g.pivot.rotation.z = g.angle;
    }
    for (const [bar, d] of dips) {
      const nd = d * Math.exp(-dt * 12);
      bar.position.y = bar.userData.restY - 0.012 * nd;
      if (nd < 0.01) {
        bar.position.y = bar.userData.restY;
        dips.delete(bar);
      } else dips.set(bar, nd);
    }
    kendangPulse *= Math.exp(-dt * 10);
    gamelan.kendang.scale.setScalar(1 + 0.05 * kendangPulse);
  }

  // Wayang: blencong menyala, bayangan real-time dari PointLight pada kelir.
  const kelir = house.kelir.userData;
  const wayang = { on: false, t: 0, nextKnock: 0 };
  function toggleWayang() {
    wayang.on = !wayang.on;
    wayang.t = 0;
    wayang.nextKnock = 0.3;
    kelir.blencong.castShadow = wayang.on;
    kelir.flame.visible = wayang.on;
    if (!wayang.on) kelir.blencong.intensity = 0;
  }
  function animateWayang(dt) {
    const k = Math.min(1, dt * 3);
    if (!wayang.on) {
      for (const p of kelir.puppets) {
        p.position.lerp(p.userData.rest, k);
        p.rotation.z += (0 - p.rotation.z) * k;
      }
      return;
    }
    const t = (wayang.t += dt);
    // Nyala api bergoyang -> intensitas cahaya berkedip halus.
    const flicker = 0.85 + 0.08 * Math.sin(t * 13) + 0.05 * Math.sin(t * 29 + 1) + 0.04 * Math.random();
    kelir.blencong.intensity = 3 * flicker;
    kelir.flame.scale.set(1, 0.8 + 0.4 * flicker, 1);
    const [a, b, gunungan] = kelir.puppets;
    const ra = a.userData.rest;
    const rb = b.userData.rest;
    const rg = gunungan.userData.rest;
    const smooth = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
    // Babak 1 (0-6 s): gunungan dibuka, diputar-putar, dan dibawa mendekat ke blencong.
    // Lalu gunungan ditancapkan di sisi kanan, dan babak perang dimulai.
    const away = smooth((t - 5) / 1.5);
    const intro = 1 - away;
    gunungan.position.set(
      rg.x + 0.55 * away,
      rg.y + 0.1 * intro * Math.abs(Math.sin(t * 1.2)),
      rg.z + intro * 0.3 * (0.5 - 0.5 * Math.cos(t * 1.1)) - 0.04 * away,
    );
    gunungan.rotation.z = intro * 0.3 * Math.sin(t * 1.6) - away * 0.12;
    // Perang: dua tokoh saling mendekat, menerjang, mundur, dan maju ke arah blencong
    // (bayangan membesar saat wayang mendekati sumber cahaya).
    const f = smooth((t - 5.5) / 1.5);
    const ft = Math.max(0, t - 5.5);
    const lunge = Math.max(0, Math.sin(ft * 2.4)) ** 6; // terjangan singkat
    a.position.set(
      ra.x + f * (0.12 + 0.15 * Math.sin(ft * 0.6) + 0.12 * lunge),
      ra.y + f * (0.06 + 0.03 * Math.abs(Math.sin(ft * 3))),
      ra.z + f * 0.2 * (0.5 + 0.5 * Math.sin(ft * 0.7)),
    );
    b.position.set(
      rb.x - f * (0.12 + 0.15 * Math.sin(ft * 0.6 + 1) + 0.12 * Math.max(0, Math.sin(ft * 2.4 + Math.PI)) ** 6),
      rb.y + f * (0.06 + 0.03 * Math.abs(Math.sin(ft * 2.6 + 1))),
      rb.z + f * 0.2 * (0.5 + 0.5 * Math.sin(ft * 0.5 + 2)),
    );
    a.rotation.z = f * (0.08 * Math.sin(ft * 2.1) - 0.15 * lunge);
    b.rotation.z = -f * 0.08 * Math.sin(ft * 1.8 + 0.5);
    // Ketukan cempala (dhodhogan) berkelompok 2-4 kali.
    if (t >= wayang.nextKnock) {
      const n = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) audio.strike("cempala", { delay: i * 0.16 });
      wayang.nextKnock = t + 1.6 + Math.random() * 2.6;
    }
  }

  // Sumur: timba turun ke dalam sumur, terdengar cebur, lalu naik kembali.
  const well = env.well.userData;
  const timba = { phase: "idle", t: 0 };
  const BUCKET_LOW = 0.3;
  const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
  function drawWater() {
    if (timba.phase !== "idle") return;
    timba.phase = "down";
    timba.t = 0;
  }
  function animateWell(dt) {
    if (timba.phase === "idle") return;
    timba.t += dt;
    let y = well.bucketRest;
    if (timba.phase === "down") {
      const k = Math.min(1, timba.t / 1.4);
      y = THREE.MathUtils.lerp(well.bucketRest, BUCKET_LOW, ease(k));
      if (k >= 1) {
        audio.strike("splash");
        Object.assign(timba, { phase: "wait", t: 0 });
      }
    } else if (timba.phase === "wait") {
      y = BUCKET_LOW + 0.01 * Math.sin(timba.t * 20);
      if (timba.t >= 0.8) Object.assign(timba, { phase: "up", t: 0 });
    } else {
      const k = Math.min(1, timba.t / 1.8);
      y = THREE.MathUtils.lerp(BUCKET_LOW, well.bucketRest, ease(k));
      if (k >= 1) Object.assign(timba, { phase: "idle", t: 0 });
    }
    well.bucket.position.y = y;
    const len = WELL_ROPE_TOP - (y + 0.11);
    well.rope.scale.y = len / 0.5;
    well.rope.position.y = WELL_ROPE_TOP - len / 2;
  }

  function toggleLamp(lamp) {
    const off = (lamp.userData.off = !lamp.userData.off);
    for (const bulb of [].concat(lamp.userData.bulb)) {
      bulb.material = off ? (bulb.userData.offMat ?? MAT.bulbOff) : (bulb.userData.onMat ?? MAT.bulb);
    }
    onLampsChanged();
  }

  // ---------------- aksi per benda ----------------
  let kendangStroke = 0;
  const gendhing = () => ({
    label: audio.playing ? `Hentikan "${audio.songTitle}"` : `Mainkan "${audio.songTitle}"`,
    run: () => audio.toggleGendhing(),
  });
  const gantiLagu = () => ({ label: "Ganti lagu", run: () => onSongChanged(audio.nextSong()) });
  const lampAction = { e: (o) => ({ label: o.userData.off ? "Nyalakan lampu" : "Matikan lampu", run: () => toggleLamp(o) }) };
  const ACTIONS = {
    pintu: { e: (o) => ({ label: `${o.userData.open ? "Tutup" : "Buka"} pintu`, run: () => (house.toggleDoor(o), onDoorsChanged()) }) },
    gamelan: { e: gendhing, q: gantiLagu },
    gong: {
      e: (o) => {
        const kind = o.userData.kind;
        return { label: `Pukul ${kind === "gong" ? "gong ageng" : "kempul"}`, run: () => audio.strike(kind, { step: 3 }) };
      },
      q: gendhing,
    },
    saron: {
      e: (o) => ({
        label: `Pukul bilah nada ${noteName(o.userData.step)}`,
        run: () => audio.strike("saron", { step: o.userData.step, row: gamelan.bars.findIndex((r) => r.includes(o)) }),
      }),
      q: gendhing,
    },
    kendang: {
      e: () => {
        const stroke = kendangStroke % 2 ? "tak" : "dhung";
        return { label: `Pukul kendang (${stroke})`, run: () => (audio.strike("kendang", { stroke }), kendangStroke++) };
      },
      q: gendhing,
    },
    wayang: { e: () => ({ label: wayang.on ? "Akhiri pertunjukan wayang" : "Mulai pertunjukan wayang", run: toggleWayang }) },
    blencong: { e: () => ({ label: wayang.on ? "Padamkan blencong" : "Nyalakan blencong", run: toggleWayang }) },
    sumur: { e: () => ({ label: timba.phase === "idle" ? "Timba air" : "Sedang menimba…", run: drawWater, busy: timba.phase !== "idle" }) },
    lampu: lampAction,
    robyong: lampAction,
    teplok: lampAction,
  };

  // ---------------- picking ----------------
  const doorHit = new THREE.Vector3();
  function tagged(object) {
    for (let o = object; o; o = o.parent) if (o.userData.info) return o;
    return null;
  }
  function pick() {
    const walking = rig.mode === "walk";
    if (rig.tour || (walking && !rig.locked) || (!walking && (!pointerInside || dragging))) return null;
    raycaster.setFromCamera(walking ? CENTER : pointer, camera);
    raycaster.far = walking ? INFO_REACH : Infinity;
    const hit = raycaster.intersectObjects(roots, true).find((h) => h.object.isMesh && h.object.visible);
    let object = hit ? tagged(hit.object) : null;
    let distance = hit?.distance ?? Infinity;
    // Pintu yang terbuka tetap bisa dibidik lewat kotak ambangnya (posisi tertutup).
    if (object?.userData.info !== "pintu") {
      const limit = Math.min(raycaster.far, hit ? hit.distance + 0.2 : Infinity);
      for (const [d, box] of doorBoxes) {
        if (raycaster.ray.intersectBox(box, doorHit)) {
          const dd = doorHit.distanceTo(raycaster.ray.origin);
          if (dd <= limit && dd <= (walking ? ACTION_REACH : Infinity)) {
            object = d;
            distance = dd;
          }
        }
      }
    }
    return object ? { object, id: object.userData.info, distance, walking } : null;
  }

  // ---------------- kartu info & sorotan ----------------
  const card = $("info-card");
  const hint = $("interact-hint");
  const crosshair = $("crosshair");
  const highlight = new THREE.Box3Helper(new THREE.Box3(), 0xffcf6b);
  highlight.visible = false;
  highlight.material.transparent = true;
  highlight.material.opacity = 0.85;
  scene.add(highlight);

  let target = null;
  let cardKey = "";

  function actionsFor(t) {
    const def = ACTIONS[t.id];
    if (!def) return [];
    const near = !t.walking || t.distance <= ACTION_REACH;
    return ["e", "q"].filter((k) => def[k]).map((k) => ({ key: k.toUpperCase(), near, ...def[k](t.object) }));
  }

  function renderCard(t, actions) {
    const entry = ENTRIES[t.id];
    card.replaceChildren();
    const meta = el("div", "info-meta");
    meta.append(el("span", "info-cat", entry.kategori));
    if (fresh.has(t.id)) meta.append(el("span", "info-new", "Baru ditemukan!"));
    card.append(meta, el("h2", "info-title", entry.title), el("p", "info-jawa", entry.jawa), el("p", "info-body", entry.body));
    const fakta = el("p", "info-fakta");
    fakta.append(el("strong", "", "Tahukah kamu? "), entry.fakta);
    card.append(fakta);
    if (actions.length) {
      const keys = el("div", "info-keys");
      if (!actions[0].near) keys.append(el("span", "far", "Mendekatlah untuk berinteraksi"));
      else {
        for (const a of actions) {
          const row = el("span", a.busy ? "busy" : "");
          row.append(el("kbd", "", a.key), ` ${a.label}`);
          keys.append(row);
        }
      }
      card.append(keys);
    }
    card.hidden = false;
  }

  function setTarget(t) {
    const changed = t?.object !== target?.object;
    if (changed && target) fresh.delete(target.id);
    target = t;
    if (!t) {
      card.hidden = true;
      hint.style.display = "none";
      crosshair.classList.remove("target");
      highlight.visible = false;
      cardKey = "";
      return;
    }
    if (changed) discover(t.id);
    const actions = actionsFor(t);
    const usable = actions.length > 0 && actions[0].near;
    // Kartu hanya digambar ulang bila isinya berubah.
    const key = `${t.id}|${fresh.has(t.id)}|${actions.map((a) => `${a.key}${a.label}${a.near}${a.busy}`).join()}`;
    if (key !== cardKey) {
      cardKey = key;
      renderCard(t, actions);
    }
    card.classList.toggle("right", !t.walking && pointer.x < 0);
    crosshair.classList.toggle("target", usable);
    if (t.walking) {
      hint.textContent = usable ? `${ENTRIES[t.id].title} · E: ${actions[0].label}` : ENTRIES[t.id].title;
      hint.style.display = "block";
    } else hint.style.display = "none";
    // Area luas (pendopo, dalem, ...) tidak disorot agar kotak tidak menutupi layar.
    highlight.visible = ENTRIES[t.id].kategori !== "Ruang";
    if (highlight.visible) highlight.box.setFromObject(t.object);
  }

  // ---------------- toast area ----------------
  const toast = $("zone-toast");
  let zone = null;
  let zoneCandidate = null;
  let zoneTimer = 0;
  let toastTimer = 0;
  function updateZone(dt) {
    const z = zoneAt(camera.position);
    if (z !== zoneCandidate) {
      zoneCandidate = z;
      zoneTimer = 0;
    }
    zoneTimer += dt;
    // Harus stabil 0,4 detik agar tidak berkedip di perbatasan area.
    if (zoneCandidate !== zone && zoneTimer > 0.4) {
      zone = zoneCandidate;
      if (zone) {
        const entry = ENTRIES[zone];
        const isNew = discover(zone, false);
        toast.replaceChildren(el("strong", "", entry.title), el("span", "", entry.ringkas));
        if (isNew) toast.append(el("em", "", "Ditambahkan ke jurnal"));
        toast.classList.add("show");
        toastTimer = 3.5;
      }
    }
    if (toastTimer > 0 && (toastTimer -= dt) <= 0) toast.classList.remove("show");
  }

  // ---------------- jurnal ----------------
  const journal = $("journal");
  const list = $("journal-list");
  const detail = $("journal-detail");
  let journalOpen = false;
  let selected = null;

  function renderDetail(id) {
    selected = id;
    detail.replaceChildren();
    if (!id) {
      detail.append(
        el("h3", "", "Selamat menjelajah!"),
        el("p", "", "Arahkan mouse (mode orbit) atau crosshair (mode jalan) ke bagian rumah untuk menemukan pengetahuan baru. Memasuki setiap ruang juga menambah jurnal."),
        el("p", "", "Tekan E/Q pada gamelan, wayang, sumur, pintu, dan lampu untuk mencobanya. Q pada gamelan mengganti lagu."),
      );
      return;
    }
    const entry = ENTRIES[id];
    const fakta = el("p", "info-fakta");
    fakta.append(el("strong", "", "Tahukah kamu? "), entry.fakta);
    detail.append(
      el("span", "info-cat", entry.kategori), el("h3", "", entry.title), el("p", "info-jawa", entry.jawa),
      el("p", "", entry.body), fakta,
    );
  }

  function renderJournalList() {
    list.replaceChildren();
    $("journal-count").textContent = `${found.size} dari ${ENTRY_IDS.length} ditemukan`;
    for (const cat of CATEGORIES) {
      const ids = ENTRY_IDS.filter((id) => ENTRIES[id].kategori === cat);
      const n = ids.filter((id) => found.has(id)).length;
      list.append(el("h4", "", `${cat} (${n}/${ids.length})`));
      for (const id of ids) {
        const b = el("button", "journal-item");
        b.type = "button";
        if (found.has(id)) {
          b.textContent = ENTRIES[id].title;
          b.classList.toggle("selected", id === selected);
          b.onclick = () => {
            renderDetail(id);
            renderJournalList();
          };
        } else {
          b.disabled = true;
          b.append(el("span", "", "???"), el("small", "", ENTRIES[id].petunjuk));
        }
        list.append(b);
      }
    }
  }

  function openJournal() {
    journalOpen = true;
    if (rig.locked) rig.walk.unlock();
    renderJournalList();
    renderDetail(selected);
    journal.hidden = false;
    $("journal-close").focus();
  }
  function closeJournal() {
    journalOpen = false;
    journal.hidden = true;
  }
  $("journal-close").onclick = closeJournal;
  journal.addEventListener("click", (e) => e.target === journal && closeJournal());
  $("journal-reset").onclick = () => {
    found.clear();
    fresh.clear();
    save();
    zone = null; // area saat ini bisa ditemukan lagi
    selected = null;
    updateCounter();
    renderJournalList();
    renderDetail(null);
  };
  updateCounter();

  // ---------------- API ----------------
  return {
    get journalOpen() {
      return journalOpen;
    },
    toggleJournal() {
      if (journalOpen) closeJournal();
      else openJournal();
    },
    closeJournal,
    // Tombol E (primer) / Q (sekunder) pada benda yang sedang dibidik.
    press(code) {
      if (!target) return false;
      const a = actionsFor(target).find((x) => x.key === (code === "KeyQ" ? "Q" : "E"));
      if (!a || !a.near || a.busy) return false;
      a.run();
      cardKey = ""; // label aksi berubah -> gambar ulang kartu
      setTarget(target);
      return true;
    },
    refresh() {
      cardKey = "";
      setTarget(pick());
    },
    update(dt) {
      for (const e of audio.drainEvents()) onSoundEvent(e);
      animateGamelan(dt);
      animateWayang(dt);
      animateWell(dt);
      updateZone(dt);
      setTarget(pick());
    },
  };
}
