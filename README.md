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
`P` buka/tutup semua pintu, `E` buka/tutup pintu yang dibidik crosshair, `N` siang/malam, `H` sembunyikan HUD,
`G` tampilkan FPS, `C` simpan screenshot (PNG). Pada mode jalan, klik layar untuk
mengunci mouse dan tekan Esc untuk melepasnya.

Untuk masuk ke rumah pada mode orbit, scroll terus ke arah rumah. Saat kamera
sudah dekat target, scroll berubah menjadi maju/mundur sehingga kamera bisa
masuk ke pendopo atau dalem.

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
| `src/textures.js` | tekstur prosedural kayu, genteng, kulit pohon, dan daun, serta pemetaan UV kayu |
| `src/lib.js` | material, fungsi bantu `box`, `cyl`, `beam`, `ring` |
| `src/joglo.js` | perakitan rumah dan fungsi pembuat bebatur, tiang, atap, dinding, pintu, dan lampu |
| `src/furniture.js` | fungsi pembuat perabot dengan titik asal di lantai |
| `src/environment.js` | perakitan halaman, pagar, gapura, dan sumur |
| `src/landscape.js` | fungsi pembuat tanah, jalur, kolam, dan batu |
| `src/flowers.js` | model daisy, mawar, dan forget-me-not serta instancing bunga di halaman |
| `src/grass.js` | rumpun rumput, animasi angin di GPU, dan detail per petak berdasarkan jarak kamera |
| `src/trees.js` | model pohon dan semak dengan kanopi bertekstur, serta pelepah kelapa |
| `src/camera.js` | OrbitControls, PointerLockControls + tabrakan, preset, tur otomatis |
| `src/component-catalog.js` | daftar komponen dan fungsi pembuat untuk pratinjau |
| `src/component-preview.js` | adegan terpisah, kamera, dan kontrol instance |
| `src/main.js` | renderer, cahaya, bayangan, siang/malam, HUD, loop animasi |

## Konsep grafika yang dipakai

- **Geometri dasar:** Box, Cylinder (umpak = silinder 4 sisi), Cone, Icosahedron, Dodecahedron, Plane, Circle.
- **Geometri kustom:** atap limas terpotong dibuat langsung dari `BufferGeometry` (vertex + normal).
- **Transformasi dan hierarki:** `Group` untuk pendopo, dalem, perabot, dan tiap pohon. Pintu berputar pada engselnya (pivot).
- **Tekstur dan pemetaan UV:** tekstur kayu dan genteng digambar sendiri di `<canvas>` (tanpa aset luar). UV balok kayu dihitung ulang dari ukuran dunia agar serat mengikuti sumbu terpanjang balok. UV atap dihitung per bidang miring (u = searah tepi atap, v = searah kemiringan) agar baris genteng sejajar cucuran.
- **Instancing:** 14.000 rumpun rumput, batu, bunga, serta daun pohon dan semak memakai `InstancedMesh` dengan warna per instance.
- **Rumput:** bidang daun transparan disusun menyilang dan miring agar terlihat dari atas. Shader memberi gradasi dari pangkal gelap ke ujung terang dan menggerakkan daun dengan angin. Petak yang jauh memakai geometri rumpun yang lebih sederhana. Teknik ini diadaptasi dari [How to Make The Fluffiest Grass With Three.js](https://tympanus.net/codrops/2025/02/04/how-to-make-the-fluffiest-grass-with-three-js/).
- **Kanopi pohon dan semak:** bidang daun bertekstur transparan sebagian menghadap kamera melalui vertex shader. Pendekatan ini diadaptasi dari [Creating fluffy trees with Three.js](https://douges.dev/blog/threejs-trees-1).
- **Bunga:** tabung meruncing membentuk batang dan tangkai. Permukaan melengkung membentuk daun dan mahkota, lalu seluruh bagian digabung menjadi satu geometri per jenis. Susunannya mengacu pada preset bunga [Trees and Flowers dari Alikim](https://alikim.com/_lush/tree/?group=flowers&name=daisy).
- **Pencahayaan dan shading:** HemisphereLight, DirectionalLight (matahari, bayangan PCF soft), PointLight (lampu gantung), material Lambert, dan flat shading.
- **Kamera:** perspektif, orbit, first-person, interpolasi posisi (tween), dan jalur spline Catmull-Rom untuk tur.
- **Tabrakan:** AABB (`Box3`) dari mesh bertanda `solid`, termasuk deteksi tinggi lantai untuk naik anak tangga.
- **Fog** untuk kesan jarak.
