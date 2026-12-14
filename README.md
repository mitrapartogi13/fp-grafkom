# Replika Rumah Joglo (Three.js)

Final project Grafika Komputer. Replika 3D sederhana rumah tradisional Joglo
dengan eksterior dan interior, dibuat dari geometri dasar di Three.js.
Lingkup model adalah rumah Joglo dan halamannya di dalam pagar/gapura.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:8000`. Versi online:
https://mitrapartogi13.github.io/fp-grafkom/

Untuk deploy ulang ke GitHub Pages: `npm run deploy`.
 Tambahkan `?view=pendopo` (atau `eksterior`,
`gerbang`, `pringgitan`, `dalem`, `senthong`, `atas`) untuk langsung membuka
sudut tertentu, dan `&night` untuk mode malam.

## Kontrol

| Aksi | Mode Orbit | Mode Jalan |
|---|---|---|
| Melihat | drag kiri (putar; bila dekat = menoleh) | gerakkan mouse |
| Bergerak | WASD / drag kanan (geser) | WASD, Shift = lari, Spasi = lompat, Ctrl = jongkok |
| Maju/mundur | scroll (zoom; bila dekat = maju/mundur) | - |

Tombol keyboard: `1`-`7` preset kamera, `F` ganti mode, `T` tur otomatis,
`P` buka/tutup semua pintu, `E`/`Q` berinteraksi dengan benda yang dibidik, `J` jurnal penemuan,
`M` suara nyala/mati, `N` siang/malam, `H` sembunyikan HUD dan kartu info,
`G` tampilkan FPS, `C` simpan screenshot (PNG). Pada mode jalan, klik layar untuk
mengunci mouse dan tekan Esc untuk melepasnya.

Untuk masuk ke rumah pada mode orbit, scroll terus ke arah rumah. Saat kamera
sudah dekat target, scroll berubah menjadi maju/mundur sehingga kamera bisa
masuk ke pendopo atau dalem.

## Interaksi edukatif

Arahkan mouse (mode orbit) atau crosshair (mode jalan) ke bagian rumah untuk
membuka kartu info: nama, istilah Jawa, penjelasan, dan "Tahukah kamu?".
Benda yang bisa dicoba menampilkan tombolnya pada kartu. Pada mode jalan,
kartu muncul sampai jarak 8 m, tetapi aksi baru bisa dilakukan dari jarak 3,5 m.

| Benda | E | Q |
|---|---|---|
| Gamelan | mainkan/hentikan lagu terpilih | ganti lagu (lancaran, Gundul-Gundul Pacul, Gambang Suling) |
| Gong, saron, kendang | pukul instrumen itu (saron memainkan nada bilahnya) | mainkan/hentikan gendhing |
| Kelir wayang / blencong | mulai/akhiri pertunjukan wayang (bayangan real-time) | - |
| Sumur | menimba air | - |
| Lampu gantung, robyong, teplok | nyalakan/matikan | - |
| Pintu dalem | buka/tutup | - |

Gendhing lancaran memakai pola kolotomik 16 ketukan: kethuk di ketukan ganjil,
kempul di 6, 10, 14 (ketukan 2 = *wela*), kenong di 4, 8, 12, 16, dan gong di
ketukan 16. Saat memasuki halaman, pendopo, pringgitan, dalem, atau senthong,
penanda area muncul di kanan atas. Setiap benda dan ruang yang ditemukan masuk
ke **jurnal penemuan** (`J`). Progres jurnal tersimpan di `localStorage` browser.

## Pratinjau komponen

Pilih komponen dari grup **Bangunan**, **Perabot**, atau **Halaman** di menu
**Tampilan** untuk membukanya di ruang pratinjau. Grup **Halaman** mencakup
rumput, air, kolam teratai, tiga jenis pohon, batu alam, dan jalan setapak.
Daisy, mawar, dan forget-me-not masing-masing tersedia sebagai tanaman utuh.
Seret pada pratinjau untuk mengorbit, lalu gulir atau cubit untuk zoom. **Duplikat**
menambahkan salinan di samping instance yang sudah ada. Pilih instance untuk
mengatur posisi, rotasi, skala, atau visibilitasnya. Gunakan **Fokuskan kamera**
untuk membingkai semua instance yang terlihat.

Perubahan pada tiap komponen tersimpan selama tab masih terbuka. Pilih
**Rumah Lengkap** untuk kembali ke rumah dan halamannya.

## Struktur kode

| File | Isi |
|---|---|
| `src/textures.js` | tekstur prosedural kayu, papan dinding, genteng, kulit pohon, dan daun, serta pemetaan UV kayu dan planar |
| `src/lib.js` | material, fungsi bantu `box`, `cyl`, `beam`, `ring` |
| `src/joglo.js` | perakitan rumah dan fungsi pembuat bebatur, tiang, atap, dinding, pintu, dan lampu |
| `src/roof-tiles.js` | genteng 3D dan wuwung di atas atap rumah (diterjemahkan dari `blender/buat_genteng.py`) |
| `src/furniture.js` | fungsi pembuat perabot dengan titik asal di lantai |
| `src/environment.js` | perakitan halaman, pagar, gapura, dan sumur |
| `src/landscape.js` | fungsi pembuat tanah, jalur, kolam, dan batu |
| `src/flowers.js` | model daisy, mawar, dan forget-me-not serta instancing bunga di halaman |
| `src/grass.js` | rumpun rumput, animasi angin di GPU, dan detail per petak berdasarkan jarak kamera |
| `src/trees.js` | model pohon dan semak dengan kanopi bertekstur, serta pelepah kelapa |
| `src/camera.js` | OrbitControls, PointerLockControls + tabrakan, preset, tur otomatis |
| `src/component-catalog.js` | daftar komponen dan fungsi pembuat untuk pratinjau |
| `src/component-preview.js` | adegan terpisah, kamera, dan kontrol instance |
| `src/edu-content.js` | isi edukatif (judul, istilah Jawa, penjelasan, fakta) untuk kartu info dan jurnal |
| `src/audio.js` | sintesis suara gamelan, cempala, dan air dengan Web Audio API, serta penjadwal gendhing |
| `src/interactions.js` | raycast picking, kartu info, aksi E/Q, animasi gamelan/wayang/sumur, penanda area, jurnal |
| `src/main.js` | renderer, cahaya, bayangan, siang/malam, HUD, loop animasi |

## Konsep grafika yang dipakai

- **Geometri dasar:** Box, Cylinder (umpak = silinder 4 sisi), Cone, Icosahedron, Dodecahedron, Plane, Circle.
- **Geometri kustom:** atap limas terpotong dibuat langsung dari `BufferGeometry` (vertex + normal).
- **Transformasi dan hierarki:** `Group` untuk pendopo, dalem, perabot, dan tiap pohon. Pintu berputar pada engselnya (pivot).
- **Tekstur dan pemetaan UV:** tekstur kayu, papan dinding, genteng, blok andesit bebatur, dan tegel lantai digambar sendiri di `<canvas>` (tanpa aset luar). UV balok kayu dihitung ulang dari ukuran dunia agar serat mengikuti sumbu terpanjang balok; UV silinder kayu mengikuti keliling dan tingginya. Papan dinding memakai UV planar dari posisi kotak, sehingga papan di atas dan di bawah jendela tetap segaris. UV atap dihitung per bidang miring (u = searah tepi atap, v = searah kemiringan) agar baris genteng sejajar cucuran.
- **Instancing:** 14.000 rumpun rumput, batu, bunga, serta daun pohon dan semak memakai `InstancedMesh` dengan warna per instance.
- **Bebatur dan jalan batu:** pipi tangga dibuat sebagai prisma dari profil 2D (`BufferGeometry`). Batu pijakan adalah poligon tak beraturan yang diangkat menjadi kubah pipih, lalu dipasang dengan `InstancedMesh` (4 varian bentuk) bersama kerikil di sela-selanya.
- **Genteng 3D:** sekitar 7.300 genteng dan 312 wuwung dipasang dengan `InstancedMesh` (dua draw call per tingkat atap). Bentuk satu genteng diambil dari mesh di `blender/joglo3-atap_dalam.blend`, dan penempatannya dihitung per bidang miring atap dengan basis (tepi atap, arah kemiringan, normal). Genteng tidak memberi bayangan dan diabaikan raycast; keduanya ditangani bidang atap di bawahnya agar tetap ringan.
- **Rumput:** bidang daun transparan disusun menyilang dan miring agar terlihat dari atas. Shader memberi gradasi dari pangkal gelap ke ujung terang dan menggerakkan daun dengan angin. Petak yang jauh memakai geometri rumpun yang lebih sederhana. Teknik ini diadaptasi dari [How to Make The Fluffiest Grass With Three.js](https://tympanus.net/codrops/2025/02/04/how-to-make-the-fluffiest-grass-with-three-js/).
- **Kanopi pohon dan semak:** bidang daun bertekstur transparan sebagian menghadap kamera melalui vertex shader. Pendekatan ini diadaptasi dari [Creating fluffy trees with Three.js](https://douges.dev/blog/threejs-trees-1).
- **Bunga:** tabung meruncing membentuk batang dan tangkai. Permukaan melengkung membentuk daun dan mahkota, lalu seluruh bagian digabung menjadi satu geometri per jenis. Susunannya mengacu pada preset bunga [Trees and Flowers dari Alikim](https://alikim.com/_lush/tree/?group=flowers&name=daisy).
- **Pencahayaan dan shading:** HemisphereLight, DirectionalLight (matahari, bayangan PCF soft), PointLight (lampu gantung), material Lambert, dan flat shading.
- **Kamera:** perspektif, orbit, first-person, interpolasi posisi (tween), dan jalur spline Catmull-Rom untuk tur.
- **Tabrakan:** AABB (`Box3`) dari mesh bertanda `solid`, termasuk deteksi tinggi lantai untuk naik anak tangga.
- **Fog** untuk kesan jarak.
- **Picking (raycasting):** sinar dari crosshair atau posisi mouse mencari mesh terdekat, lalu naik ke induknya sampai menemukan penanda `userData.info`. Benda yang disorot diberi `Box3Helper`.
- **Bayangan lampu titik:** blencong adalah `PointLight` yang membuat shadow map kubus (6 arah). Bayangan wayang pada kelir dihitung real-time, dan bayangan membesar saat wayang mendekati lampu. Bayangan ini hanya aktif selama pertunjukan.
- **Shape dan ExtrudeGeometry:** siluet wayang dan gunungan digambar sebagai `THREE.Shape` 2D dengan lubang (tatahan), lalu diekstrusi tipis.
- **Animasi fisika sederhana:** gong berayun sebagai bandul teredam. Timba sumur dan wayang memakai interpolasi dengan *easing*.
- **Sintesis suara:** bilah dan gong disintesis secara aditif dari parsial sinus tak harmonis dengan peluruhan eksponensial. *Ombak* gong berasal dari dua frekuensi berdekatan (beating), dan reverb memakai respons impuls prosedural. Not gendhing dijadwalkan pada jam audio (*lookahead scheduling*) agar ritmenya presisi. Laras slendro didekati dengan langkah ~240 sen.
