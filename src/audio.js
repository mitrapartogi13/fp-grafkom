// Suara gamelan dan efek, disintesis langsung dengan Web Audio API (tanpa file audio).
//
// - Bilah/gong logam: sintesis aditif. Beberapa parsial sinus dengan rasio
//   tak harmonis (bilah bebas ~1 : 2.76 : 5.4), tiap parsial meluruh eksponensial.
// - "Ombak" gong: suara kedua di-detune beberapa Hz sehingga terjadi beating
//   (amplitudo naik-turun) seperti gong sungguhan.
// - Laras slendro didekati dengan 5 nada berjarak ~240 sen per langkah
//   (tuning gamelan asli bervariasi antar perangkat; ini hanya pendekatan).
// - Gendhing dijadwalkan dengan pola "lookahead": timer JS memeriksa tiap 25 ms
//   dan menjadwalkan not pada jam audio (ctx.currentTime) sedikit ke depan,
//   sehingga ritmenya tetap presisi walau frame rate berubah.

const SLENDRO_CENTS = 240;
const BASE_FREQ = 520; // nada 1 saron barung (Hz), pendekatan

// Langkah slendro -> angka notasi kepatihan (6 rendah ... 1 tinggi).
const STEP_NAMES = { "-1": "6 (rendah)", 0: "1", 1: "2", 2: "3", 3: "5", 4: "6", 5: "1 (tinggi)" };
export const noteName = (step) => STEP_NAMES[step] ?? String(step);
const freqOf = (step, octave = 0) => BASE_FREQ * 2 ** ((step * SLENDRO_CENTS) / 1200 + octave);

// Pola lancaran 16 ketukan (satu gongan), ditulis dengan angka kepatihan.
// Kolotomik: kethuk di ketukan ganjil, kempul di 6, 10, 14 (ketukan 2 = wela,
// kempul tidak dipukul), kenong di 4, 8, 12, 16, gong di ketukan 16.
const NUM_TO_STEP = { 1: 0, 2: 1, 3: 2, 5: 3, 6: 4 };

// Daftar lagu. Notasi angka satu token per ketukan: angka = pukul bilah,
// ' = oktaf atas, "." = nada ditahan (tidak dipukul). Panjang lagu dibulatkan
// ke kelipatan 16 ketukan agar pola kolotomik (kenong, kempul, gong) tetap utuh.
// Lagu dolanan dimainkan dalam laras diatonis seperti pada gamelan campursari,
// sehingga melodinya sama dengan yang biasa dinyanyikan.
const DIATONIC_CENTS = [0, 200, 400, 500, 700, 900, 1100]; // do re mi fa sol la si
const DIATONIC_BASE = 392; // do (Hz), pendekatan
export const SONGS = [
  {
    id: "lancaran",
    title: "Lancaran (balungan slendro)",
    laras: "slendro",
    beat: 0.55,
    notes: "5 3 5 2 5 3 5 2 6 5 3 2 3 5 6 5",
  },
  {
    id: "gundul-pacul",
    title: "Gundul-Gundul Pacul",
    laras: "diatonis",
    beat: 0.42,
    notes: `1 3 1 3 4 5 5 .  7 1' 7 1' 7 5 . .
            1 3 1 3 4 5 5 .  7 1' 7 1' 7 5 . .
            1 3 5 4 4 5 4 3 1 4 3 1 . . . .
            1 3 5 4 4 5 4 3 1 4 3 1 . . . .`,
  },
  {
    id: "gambang-suling",
    title: "Gambang Suling (Ki Nartosabdho)",
    laras: "diatonis",
    beat: 0.4,
    notes: `7 1' 7 3' . . . .  7 1' 7 6 5 4 . .
            3' 5' 3' 4' 7 1' 7 5 4 3 . . . . . .
            3' 5' 4' 5' 3' 1' 7 6 6 7 1' 7 5 5 7 5 4 6 . . . . . .
            6 7 1' 7 3' 1' 7 5 4 3 . . . . . .`,
  },
];

// Notasi -> daftar ketukan { freq, bar } (null = ditahan).
function parseSong(song) {
  const beats = song.notes.trim().split(/\s+/).map((tok) => {
    if (tok === ".") return null;
    const n = Number(tok[0]);
    const oct = (tok.match(/'/g) || []).length;
    if (song.laras === "slendro") {
      const step = NUM_TO_STEP[n] + oct * 5;
      return { step, freq: freqOf(step), bar: SARON_BAR(step) };
    }
    const freq = DIATONIC_BASE * 2 ** (DIATONIC_CENTS[n - 1] / 1200 + oct);
    return { freq, bar: Math.min(6, n - 1 + oct * 7) };
  });
  while (beats.length % 16) beats.push(null);
  return beats;
}
// Bilah saron (0..6, urutan 6 1 2 3 5 6 1) untuk animasi.
const SARON_BAR = (step) => Math.max(0, Math.min(6, step + 1));

export class GamelanAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.playing = false; // gendhing sedang dimainkan
    this.setSong(SONGS[0].id);
    this.events = []; // { time, kind, step, row } untuk sinkron animasi
    this.timer = null;
  }

  // AudioContext hanya boleh dibuat/dilanjutkan setelah interaksi pengguna.
  ensure() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      const ctx = (this.ctx = new Ctx());
      this.master = ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.9;
      const comp = ctx.createDynamicsCompressor();
      this.master.connect(comp).connect(ctx.destination);
      this.reverb = ctx.createConvolver();
      this.reverb.buffer = this.impulse(2.4, 3);
      const wet = ctx.createGain();
      wet.gain.value = 0.28;
      this.reverb.connect(wet).connect(this.master);
      this.noise = this.noiseBuffer();
      this.newBus();
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  }

  newBus() {
    this.bus = this.ctx.createGain();
    this.bus.connect(this.master);
    this.bus.connect(this.reverb);
  }

  // Respons impuls ruangan dibuat dari derau yang meluruh (reverb prosedural).
  impulse(seconds, decay) {
    const { sampleRate } = this.ctx;
    const len = Math.floor(seconds * sampleRate);
    const buf = this.ctx.createBuffer(2, len, sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** decay;
    }
    return buf;
  }

  noiseBuffer() {
    const buf = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  // Satu parsial sinus dengan selubung serang cepat lalu luruh eksponensial.
  tone(freq, t, gain, decay, attack = 0.003) {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    osc.connect(g).connect(this.bus);
    osc.start(t);
    osc.stop(t + decay + 0.05);
    return osc;
  }

  // Derau tersaring (bunyi pukulan, kayu, air).
  burst(t, { type = "bandpass", freq = 1000, q = 1, gain = 0.3, decay = 0.08, sweepTo }) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + decay);
    f.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    src.connect(f).connect(g).connect(this.bus);
    src.start(t, Math.random() * 0.5);
    src.stop(t + decay + 0.05);
  }

  // Bunyi logam: parsial [rasio, amplitudo, faktor luruh], ombak = detune (Hz).
  metal(freq, t, { partials, gain, decay, ombak = 0, attack }) {
    for (const [ratio, amp, k] of partials) {
      this.tone(freq * ratio, t, gain * amp, decay * k, attack);
      if (ombak) this.tone(freq * ratio + ombak, t, gain * amp * 0.8, decay * k, attack);
    }
  }

  // ---------------- instrumen ----------------
  saron(step, t, freq = freqOf(step)) {
    this.metal(freq, t, {
      partials: [[1, 1, 1], [2.76, 0.22, 0.35], [5.4, 0.08, 0.15]], gain: 0.22, decay: 1.6, ombak: 1.5,
    });
    this.burst(t, { freq: 3000, q: 1.5, gain: 0.05, decay: 0.03 });
  }

  // Peking: saron kecil satu oktaf di atas, bunyi lebih nyaring dan pendek.
  peking(freq, t) {
    this.metal(freq * 2, t, { partials: [[1, 1, 1], [2.76, 0.18, 0.3]], gain: 0.09, decay: 0.7, ombak: 2 });
  }

  gong(t) {
    // Gong ageng: nada sangat rendah, ombak lambat, gaung ~7 detik.
    this.metal(62, t, {
      partials: [[1, 1, 1], [2, 0.55, 0.8], [3, 0.3, 0.55], [4.2, 0.12, 0.3]],
      gain: 0.32, decay: 7, ombak: 0.9, attack: 0.02,
    });
    this.burst(t, { type: "lowpass", freq: 300, gain: 0.15, decay: 0.25 });
  }

  kempul(step, t, freq = freqOf(step, -2)) {
    this.metal(freq, t, {
      partials: [[1, 1, 1], [2, 0.4, 0.6], [3.02, 0.15, 0.35]], gain: 0.26, decay: 3.5, ombak: 2.2, attack: 0.01,
    });
  }

  kenong(step, t, freq = freqOf(step, -1)) {
    this.metal(freq, t, {
      partials: [[1, 1, 1], [2.01, 0.3, 0.5], [3.1, 0.1, 0.3]], gain: 0.2, decay: 2.4, ombak: 3,
    });
  }

  kethuk(t) {
    this.metal(freqOf(1, -1), t, { partials: [[1, 1, 1], [2.3, 0.3, 0.6]], gain: 0.14, decay: 0.18 });
    this.burst(t, { type: "lowpass", freq: 900, gain: 0.08, decay: 0.05 });
  }

  kendang(stroke, t) {
    if (stroke === "tak") {
      this.burst(t, { freq: 2400, q: 2, gain: 0.35, decay: 0.07 });
      this.tone(420, t, 0.12, 0.06);
      return;
    }
    // "dhung": kulit besar, nadanya turun cepat setelah dipukul.
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(78, t + 0.25);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.5, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
    osc.connect(g).connect(this.bus);
    osc.start(t);
    osc.stop(t + 0.65);
    this.burst(t, { type: "lowpass", freq: 600, gain: 0.12, decay: 0.05 });
  }

  // Cempala: pemukul kayu dalang yang diketukkan ke kotak wayang.
  cempala(t) {
    this.burst(t, { freq: 1700, q: 9, gain: 0.6, decay: 0.06 });
    this.tone(1150, t, 0.1, 0.07, 0.001);
  }

  splash(t) {
    this.burst(t, { type: "lowpass", freq: 4000, sweepTo: 400, q: 0.7, gain: 0.45, decay: 0.7 });
    this.burst(t + 0.05, { freq: 1200, q: 0.8, gain: 0.15, decay: 0.4 });
  }

  // Tetes air: sinus pendek yang nadanya naik cepat (gelembung kecil pecah).
  drip(t) {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const f = 900 + Math.random() * 700;
    osc.frequency.setValueAtTime(f, t);
    osc.frequency.exponentialRampToValueAtTime(f * 2.2, t + 0.06);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.08, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    osc.connect(g).connect(this.bus);
    osc.start(t);
    osc.stop(t + 0.12);
  }

  // Air dituang: derau tersaring yang bertahan selama `dur` detik.
  pour(t, dur = 1.4) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const f = this.ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.setValueAtTime(700, t);
    f.frequency.linearRampToValueAtTime(1100, t + dur); // jambangan makin penuh, nada naik
    f.Q.value = 0.8;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.22, t + 0.15);
    g.gain.setValueAtTime(0.22, t + dur - 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(this.bus);
    src.start(t, Math.random() * 0.5);
    src.stop(t + dur + 0.05);
  }

  get songTitle() {
    return this.song.title;
  }

  // Satu pukulan langsung (tombol E) atau dari sequencer, plus event untuk animasi.
  strike(kind, { step = 0, row, stroke, delay = 0, when, freq, bar } = {}) {
    if (!this.ensure()) return;
    const t = when ?? this.ctx.currentTime + 0.01 + delay;
    switch (kind) {
      case "saron": this.saron(step, t, freq); break;
      case "peking": this.peking(freq, t); break;
      case "gong": this.gong(t); break;
      case "kempul": this.kempul(step, t, freq); break;
      case "kenong": this.kenong(step, t, freq); break;
      case "kethuk": this.kethuk(t); break;
      case "kendang": this.kendang(stroke, t); break;
      case "cempala": this.cempala(t); break;
      case "splash": this.splash(t); break;
      case "drip": this.drip(t); break;
      case "pour": this.pour(t); break;
      default: return;
    }
    this.events.push({ time: t, kind, step, row, stroke, bar });
  }

  // ---------------- gendhing / lagu ----------------
  setSong(id) {
    this.song = SONGS.find((s) => s.id === id) ?? SONGS[0];
    this.beats = parseSong(this.song);
    if (this.playing) {
      this.beat = 0;
      this.nextTime = this.ctx.currentTime + 0.15;
    }
    return this.song;
  }

  nextSong() {
    const i = SONGS.indexOf(this.song);
    return this.setSong(SONGS[(i + 1) % SONGS.length].id);
  }

  startGendhing() {
    if (!this.ensure() || this.playing) return;
    this.playing = true;
    this.beat = 0;
    this.nextTime = this.ctx.currentTime + 0.15;
    this.timer = setInterval(() => this.schedule(), 25);
    this.schedule();
  }

  stopGendhing() {
    if (!this.playing) return;
    this.playing = false;
    clearInterval(this.timer);
    this.timer = null;
  }

  toggleGendhing() {
    if (this.playing) this.stopGendhing();
    else this.startGendhing();
    return this.playing;
  }

  schedule() {
    while (this.nextTime < this.ctx.currentTime + 0.12) {
      this.playBeat(this.beat % this.beats.length, this.nextTime);
      this.beat++;
      this.nextTime += this.song.beat;
    }
  }

  playBeat(i, t) {
    const n = (i % 16) + 1; // ketukan 1..16 dalam satu gongan
    const BEAT = this.song.beat;
    // nada balungan terakhir yang dipukul (untuk kenong/kempul saat nada ditahan)
    let k = i;
    while (k > 0 && !this.beats[k]) k--;
    const note = this.beats[i];
    const last = this.beats[k] ?? this.beats.find(Boolean);
    const step = last.step ?? 3;
    // laras diatonis: kenong & kempul mengikuti nada terakhir, 1 dan 2 oktaf di bawah
    const low = (o) => (last.step === undefined ? last.freq / 2 ** o : undefined);
    if (note) {
      this.strike("saron", { step: note.step ?? 0, freq: note.freq, bar: note.bar, when: t });
      if (this.song.laras !== "slendro") this.strike("peking", { freq: note.freq, when: t + BEAT / 2 });
    }
    if (n % 2 === 1) this.strike("kethuk", { when: t });
    if (n % 4 === 0) this.strike("kenong", { step, freq: low(1), when: t });
    if (n === 6 || n === 10 || n === 14) this.strike("kempul", { step, freq: low(2), when: t });
    // Gong ageng di akhir lagu; akhir gongan lain ditandai kempul rendah.
    if (n === 16 && i === this.beats.length - 1) this.strike("gong", { when: t });
    else if (n === 16) this.strike("kempul", { step: 0, freq: low(2), when: t });
    // Pola kendang sederhana: dhung di awal & akhir gatra, tak di tengah.
    const g = n % 4;
    if (g === 1 || g === 0) this.strike("kendang", { stroke: "dhung", when: t });
    else if (g === 3) {
      this.strike("kendang", { stroke: "tak", when: t });
      this.strike("kendang", { stroke: "tak", when: t + BEAT / 2 });
    }
  }

  // Event yang waktunya sudah tiba (untuk animasi gong berayun, bilah turun, ...).
  drainEvents() {
    if (!this.ctx || !this.events.length) return [];
    const now = this.ctx.currentTime;
    const due = this.events.filter((e) => e.time <= now);
    if (due.length) this.events = this.events.filter((e) => e.time > now);
    return due;
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master) this.master.gain.setTargetAtTime(muted ? 0 : 0.9, this.ctx.currentTime, 0.03);
  }

  // Hentikan semua: gendhing berhenti dan bunyi yang masih bergaung diredam.
  stopAll() {
    this.stopGendhing();
    if (!this.ctx) return;
    const old = this.bus;
    old.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
    setTimeout(() => old.disconnect(), 400);
    this.newBus();
    this.events = [];
  }
}
