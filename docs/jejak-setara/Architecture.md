# Architecture — Jejak Setara

| | |
|---|---|
| Versi | 0.1 (draf) |
| Tanggal | 4 November 2026 |
| Repositori | `ruang-setara` (akun GitHub Y4N-D) |
| Hosting | Cloudflare Workers: aset statis, API, Durable Objects, D1. Paket gratis untuk JS-03 sampai JS-14, paket berbayar sebelum JS-15 atau uji coba kelas pertama (JA-14) |
| Dokumen terkait | `PRD.md`, `Design_System.md`, `AGENTS.md` (di `docs/jejak-setara/`) |

Catatan: nama kunci konfigurasi Cloudflare dan perintah `wrangler` di dokumen ini adalah contoh. Agen wajib mencocokkannya dengan dokumentasi resmi terbaru (developers.cloudflare.com) dan versi `wrangler` di `package.json` saat tahap Plan, lalu mencatat bila ada yang berbeda.

Pemeriksaan pertama dilakukan di Plan JS-01 (5 November 2026) terhadap `wrangler` 4.92.0 dan `@cloudflare/vite-plugin` 1.37.1. Perbedaannya sudah dimasukkan ke bagian 1 (JA-15), 4.1, 4.2, 4.4, dan 12.2; rinciannya ada di entri JS-01 `PLAN.md`.

Pemeriksaan kedua dilakukan di Plan JS-03 (7 November 2026) terhadap halaman harga dan batas Durable Objects, D1, dan Workers untuk paket gratis. Hasilnya ada di bagian 13.4 dan entri JS-03 `PLAN.md`.

Pemeriksaan ketiga dilakukan di Plan JS-04 (14 November 2026) terhadap batas CPU Workers, batas iterasi PBKDF2 di Cloudflare, dan `wrangler deploy --secrets-file`. Hasilnya ada di bagian 4.4, 4.5, dan 10.3, serta entri JS-04 `PLAN.md`.

Pengukuran pertama di lingkungan uji dilakukan di penutupan JS-04 (14 November 2026) lewat grafik CPU time, data GraphQL per menit, dan Workers Logs Worker `jejak-setara-uji`. Hasilnya ada di bagian 4.2, 4.5, 10.3, dan 13.4, serta laporan JS-04.

---

## 1. Keputusan utama

| # | Keputusan | Alasan |
|---|---|---|
| JA-01 | Jejak Setara **dihosting terpisah di Cloudflare Workers**: halaman pemain, konsol admin, API, ruang real-time, dan basis data dalam satu Worker. Galeri dan Sehari Setara tetap di GitHub Pages | GitHub Pages hanya menyajikan berkas statis, sedangkan mode ini butuh server real-time. Satu asal (*origin*) untuk halaman, API, dan WebSocket membuat cookie sesi menjadi pihak pertama dan tidak memerlukan CORS |
| JA-02 | **Satu ruang = satu Durable Object** (`RuangJejak`), satu-satunya sumber kebenaran selama sesi | Durable Object menjamin satu instans per ruang, punya penyimpanan SQLite sendiri, dan bisa melayani banyak WebSocket sekaligus |
| JA-03 | **D1** (SQLite) untuk data tetap: akun, sesi login, bank kejadian dan versinya, rujukan, paket, ruang, peserta, jawaban, pengaturan, dan log audit | Tersedia di paket gratis dan berbayar, ada pemulihan titik waktu (*Time Travel*) 7 hari di paket gratis dan 30 hari di paket berbayar, dan SQL memudahkan statistik |
| JA-04 | **Server berwenang** atas waktu, kejadian, kunci jawaban, skor, peringkat, skill, dan kotak. **Klien berwenang atas gerak**, tetapi setiap laporan posisi diperiksa server (kecepatan dan tabrakan) | Cukup aman untuk kelas, sederhana, dan terasa responsif di HP walaupun jaringan lambat |
| JA-05 | Kunci jawaban, umpan balik, dan isi Langkah 2 **baru dikirim sesudah pemain mengunci jawaban** | Jawaban tidak bisa diintip dari lalu lintas jaringan. Bank awal tetap terbaca di repositori publik; risiko ini diterima (bagian 12) |
| JA-06 | **Autentikasi sendiri**: email dan sandi, hash PBKDF2 lewat WebCrypto, sesi di D1, cookie `HttpOnly`. Tanpa layanan login pihak ketiga | Tidak memerlukan penyiapan tambahan dan sesuai skala. Cloudflare Access bisa ditambahkan kemudian sebagai lapisan kedua untuk konsol |
| JA-07 | **Protokol JSON lewat WebSocket**, berversi, divalidasi `zod`, dengan tipe yang sama di klien dan server (`app/jejak-setara/inti/`) | `zod` sudah ada di proyek; satu sumber tipe mencegah klien dan server berbeda paham |
| JA-08 | **Dunia digambar dengan Canvas 2D** pada 320×180 piksel logis; HUD, dialog, layar kelas, dan konsol memakai **React** (HTML) | Tanpa mesin game baru; teks tetap tajam dan bisa dibaca pembaca layar |
| JA-09 | **Peta ditulis sebagai teks** (ASCII + daftar objek) lalu dibangun skrip menjadi JSON; ubin digambar kode dengan tukar palet per masa | Perubahan peta mudah ditinjau dalam *diff*, sejalan dengan kit aset Sehari Setara |
| JA-10 | **Bank awal disemai dari repositori ke D1.** Sesudah itu konsol adalah tempat menyunting. Setiap terbitan menjadi versi tetap, dan ruang memakai salinan versi saat ruang dibuat | Guru tidak perlu menunggu deploy untuk memperbaiki soal; statistik tetap konsisten |
| JA-11 | **Inti ruang ditulis sebagai modul murni** (tanpa API Workers) dan Durable Object hanya pembungkus tipis | Logika ruang bisa diuji cepat dengan Vitest biasa, termasuk dengan jam tiruan |
| JA-12 | **Dua lingkungan:** `uji` (otomatis setiap ada perubahan di `main`) dan `produksi` (dijalankan pemilik proyek lewat tombol alur kerja) | Kelas yang sedang berjalan tidak terganggu perubahan yang belum dicoba |
| JA-13 | Durable Object diberi **petunjuk lokasi `apac`** (Asia-Pasifik; `apac-se` ternyata bukan petunjuk yang sah, dikoreksi di Build JS-03) | Dekat dengan Indonesia; petunjuk bersifat *best-effort* |
| JA-14 | **Paket bertahap:** paket gratis (Workers Free) untuk JS-03 sampai JS-14, lalu **Workers Paid** (US$5 per bulan) diaktifkan sebelum JS-15 atau uji coba kelas pertama, mana yang lebih dulu | Pengembangan dan lingkungan uji muat dalam kuota harian gratis, sedangkan kelas sungguhan dan uji beban penuh butuh kuota berbayar (bagian 13.2 dan 13.4). Keputusan pemilik proyek, 7 Nov 2026 (Plan JS-03) |
| JA-15 | Pengembangan, build, dan uji ujung ke ujung memakai **plugin Cloudflare untuk Vite** (`@cloudflare/vite-plugin`): `dev:jejak` menjalankan halaman dan Worker di satu alamat; `build:jejak` menghasilkan `dist-jejak/client/` dan `dist-jejak/worker/`; uji ujung ke ujung memakai `vite preview`. Lingkungan Cloudflare dipilih saat build lewat `CLOUDFLARE_ENV` | Satu perintah dan satu alamat seperti di server sungguhan; cara yang dianjurkan dokumentasi Cloudflare untuk proyek Vite; paket sudah terpasang. Diputuskan di Gerbang 1 JS-01 (5 Nov 2026) |

Dependensi yang mungkin diperlukan dan **wajib izin tertulis** pemilik proyek: alat uji Worker (misalnya `@cloudflare/vitest-pool-workers`) dan pembuat kode QR. Semua kebutuhan lain memakai paket yang sudah ada: `react`, `zod`, `wrangler`, `@cloudflare/workers-types`, `@cloudflare/vite-plugin`, `vite`, `vitest`, `@playwright/test`, `@fontsource/*`, dan primitif `radix-ui` untuk komponen konsol.

Sejak JS-16b: `@fontsource/vt323` 5.3.0 (izin 24 Nov 2026) menggantikan kedua paket huruf lama di Jejak Setara, yang tetap dipasang untuk Sehari Setara. Pembuat kode QR ditulis sendiri tanpa dependensi (`app/jejak-setara/admin/kelas/qr.ts`; KT-07), dan hanya dimuat layar kelas.

## 2. Konteks sistem

```mermaid
flowchart LR
  Dev["Pemilik proyek<br>dan agen AI"] -->|"push ke main"| Repo[("GitHub<br>ruang-setara")]
  Repo --> CIP["GitHub Actions<br>build:pages"]
  CIP --> GP["GitHub Pages<br>galeri dan Sehari Setara"]
  Repo --> CIJ["GitHub Actions<br>uji, build:jejak, migrasi, deploy"]
  CIJ --> CF["Cloudflare Worker<br>Jejak Setara"]
  CF --- DO[("Durable Objects<br>satu per ruang")]
  CF --- DB[("D1<br>akun, bank, hasil")]
  Siswa["HP atau laptop siswa"] -->|"HTTPS dan WebSocket"| CF
  Guru["Laptop guru<br>konsol dan layar kelas"] -->|"HTTPS dan WebSocket"| CF
  GP -->|"tautan Main Jejak Setara"| CF
```

- Sesudah WebSocket tersambung, pesan mengalir langsung antara perangkat dan Durable Object ruang; Worker hanya meneruskan permintaan sambungan pertama.
- Durable Object tidak bisa dihubungi langsung dari internet. Hanya Worker yang meneruskan permintaan ke sana, sehingga tajuk internal dari Worker bisa dipercaya.

## 3. Struktur folder

```
ruang-setara/
├─ AGENTS.md                         # akar: Sehari Setara, ditambah penunjuk ke Jejak Setara
├─ docs/jejak-setara/
│  ├─ PRD.md · Design_System.md · Architecture.md · AGENTS.md
│  ├─ PLAN.md                        # backlog dan status JS-xx (dibuat di Plan pertama)
│  ├─ Daftar_Aset.md                 # status aset tampak atas
│  ├─ specs/JS-xx-nama.md            # spesifikasi per fitur
│  ├─ tests/JS-xx-hasil.md           # laporan uji per fitur
│  └─ preview/                       # pratinjau peta dan aset
├─ app/jejak-setara/                 # kode klien (React) dan kode bersama
│  ├─ inti/                          # MURNI: dipakai klien dan server; tanpa DOM dan tanpa API Workers
│  │  ├─ tipe.ts · protokol.ts       # tipe data; skema zod pesan dan PROTOKOL_VERSI
│  │  ├─ aturan.ts                   # skor, peringkat, skill, kotak, masa, batas
│  │  ├─ gerak.ts · peta.ts          # gerak, tabrakan, pemeriksaan kecepatan; pembaca peta
│  │  ├─ acak.ts                     # pembangkit acak berbenih
│  │  ├─ akun.ts                     # skema zod API akun, batas panjang, dan aturan sandi (JS-04)
│  │  ├─ hasil.ts                    # skema zod riwayat, hasil, dan rincian; ringkasan hasil murni (JS-11)
│  │  └─ konten/skema.ts             # skema zod kejadian, rujukan, paket; periksa.ts: aturan konten dan kode temuan (JS-05)
│  ├─ pemain/                        # layar pemain
│  │  ├─ App.tsx · Gabung.tsx · Lobi.tsx · Dunia.tsx · Hud.tsx · Rekap.tsx · rekapKeadaan.ts (JS-11)
│  │  ├─ mesin/                      # loop, kamera, render kanvas, input, interpolasi
│  │  └─ jaringan.ts                 # klien WebSocket, sambung ulang, sinkron jam
│  ├─ admin/                         # konsol admin
│  │  ├─ App.tsx · rute.ts · api.ts · Kerangka.tsx · Dialog.tsx · Formulir.tsx
│  │  ├─ halaman/                    # Masuk, GantiSandi, Dasbor, Akun (JS-04); Ruang, DetailRuang (JS-10); RiwayatRuang, HasilRuang (JS-11); Statistik, Pengaturan, Log
│  │  └─ kelas/                      # layar kelas: Lobi, Langsung, Podium, Pembahasan
│  ├─ bersama/                       # komponen untuk pemain dan konsol: bingkai, tombol pilihan, dialog kejadian, kartu dampak; PenandaServer (penanda lingkungan JS-01). HalamanKerangka JS-01 dihapus di JS-04
│  ├─ teks.ts                        # semua teks yang tampil (bagian 17)
│  ├─ teks-konsol.ts                 # teks konsol, galat API akun, dan ringkasan "Jejak: admin awal" (JS-04)
│  ├─ peta/kampung.json              # hasil build_peta.py; jangan disunting manual
│  ├─ peta/kampung_gambar.json       # hasil build_peta.py: nomor ubin per lapisan untuk layar pemain (C-9)
│  ├─ assets/                        # manifest.ts, CREDITS.md, ubin/, obj/, ava/, npc/, ikon/, sfx/, peta/ (gambar medan, C-20)
│  ├─ styles/jejak.css               # token --js-, bingkai piksel
│  └─ __tests__/                     # uji unit, konten, peta, dan aset
├─ web/jejak-setara/                 # titik masuk Vite
│  ├─ index.html · main.tsx          # layar pemain di "/"
│  ├─ admin/index.html · main.tsx    # konsol admin di "/admin/"
│  └─ public/_headers                # tajuk keamanan halaman (bagian 12.2)
├─ server/jejak-setara/              # Cloudflare Worker
│  ├─ wrangler.jsonc
│  ├─ src/
│  │  ├─ index.ts                    # router: aset, /api/*, /ws/*, tajuk keamanan
│  │  ├─ ruang/RuangJejak.ts         # Durable Object (pembungkus tipis)
│  │  ├─ ruang/inti-ruang.ts         # logika ruang murni (JA-11)
│  │  ├─ ruang/kejadian-ruang.ts     # aturan kejadian murni: penempatan, keterlihatan, pilihan, poin (JS-08)
│  │  ├─ ruang/antrean.ts            # antrean kiriman berkunci dan berversi di SQLite ruang (JS-08)
│  │  ├─ ruang/rekap-ruang.ts        # penyusun rekap pribadi dan ringkasan hasil, murni (JS-11)
│  │  ├─ ekspor/csv.ts               # rincian jawaban, CSV peserta dan jawaban, nama berkas, murni (JS-11)
│  │  ├─ api/                        # masuk, akun, kejadian, rujukan, paket, ruang, statistik (JS-13), dasbor, ekspor, pengaturan, log
│  │  ├─ auth/                       # sandi, sesi, izin, tiket, pembatas percobaan
│  │  └─ db/                         # kueri D1 (ruang; konten dan jawaban sejak JS-08)
│  ├─ migrations/0001_awal.sql …     # migrasi D1, hanya maju; 0002_peserta_dikeluarkan.sql (JS-11)
│  └─ seed/bank-awal.json            # bank kejadian awal (hasil fitur konten); bank-tambahan-1.json: semai tambahan (A-16); bank-tambahan-2.json: semai tambahan kedua (A-19); bank-tambahan-3.json: semai tambahan ketiga (A-20)
├─ scripts/game/art/                 # kit gambar bersama + atas_*.py dan build_jejak.py
├─ scripts/game/suara/               # kit suara: chip.py, efek.py, musik.py; dipanggil build_jejak.py (C-14)
├─ scripts/jejak-setara/
│  ├─ bila-ada.mjs                   # penjalan skrip yang berkasnya belum ada (bagian 4.3)
│  ├─ peta/kampung.txt · objek.json · build_peta.py   # sumber peta
│  ├─ simulasi-beban.mjs             # 50 bot WebSocket
│  └─ semai.mjs                      # menyemai bank awal, lalu bank tambahan pertama, kedua, dan ketiga, ke D1, masing-masing sekali per basis data (JS-05; bagian 10.6)
├─ e2e/jejak-setara/                 # uji Playwright multi-konteks
├─ vite.jejak.config.ts            # Vite dan plugin Cloudflare (JA-15)
├─ vitest.jejak.config.ts · playwright.jejak.config.ts   # uji unit dan uji ujung ke ujung Jejak Setara
└─ .github/workflows/
   ├─ jejak-uji.yml                  # push ke main: uji dan build (JS-01); migrasi dan deploy ke lingkungan uji sejak JS-03
   ├─ jejak-produksi.yml             # tombol "Run workflow": deploy ke produksi
   └─ jejak-admin-awal.yml           # tombol: buat atau pulihkan akun admin
```

- Kelas CSS memakai awalan `js-`. Kode di `inti/` tidak boleh mengimpor apa pun dari `pemain/`, `admin/`, React, DOM, atau API Workers.
- Kode Sehari Setara (`app/sehari-setara/`) dan galeri tidak disentuh, kecuali satu titik integrasi (bagian 16).

## 4. Build, konfigurasi, dan lingkungan

### 4.1 Vite

`vite.jejak.config.ts` terpisah dari `vite.config.ts` (Vinext) dan `vite.pages.config.ts` (GitHub Pages), dan memakai plugin Cloudflare untuk Vite (JA-15, diputuskan di Gerbang 1 JS-01):

```ts
// Ringkasan; isi lengkap di vite.jejak.config.ts.
export default defineConfig(async () => {
  process.env.WRANGLER_SEND_METRICS ??= "false";        // tanpa telemetri Wrangler
  process.env.CLOUDFLARE_CF_FETCH_ENABLED ??= "false";  // tanpa mengambil data Request.cf dari Cloudflare
  const { cloudflare } = await import("@cloudflare/vite-plugin");
  return {
    root: "web/jejak-setara",
    base: "/",                       // Worker menyajikan halaman dari akar domain
    plugins: [react(), cloudflare({ configPath: akar + "server/jejak-setara/wrangler.jsonc", viteEnvironment: { name: "worker" }, inspectorPort: false })],
    build: { outDir: akar + "dist-jejak", emptyOutDir: true },
    environments: {
      client: { build: { rolldownOptions: { input: { pemain: "…/index.html", admin: "…/admin/index.html" } } } },
    },
  };
});
```

- `dev:jejak` menjalankan halaman (dengan muat ulang otomatis) dan Worker di satu alamat. `build:jejak` menghasilkan `dist-jejak/client/` (halaman, aset berhash, dan `_headers`) dan `dist-jejak/worker/` (Worker dan `wrangler.json` hasil build), ditambah `web/jejak-setara/.wrangler/deploy/config.json` yang menunjuk ke `wrangler.json` itu. `vite preview` menjalankan hasil build di runtime Workers lokal dan dipakai uji ujung ke ujung.
- Masukan dua halaman wajib ditulis di `environments.client`. Bila ditulis di `build` teratas, build Worker ikut membacanya dan gagal.
- Uji unit memakai `vitest.jejak.config.ts`, agar Vitest tidak memuat plugin ini.

### 4.2 Wrangler

JS-01, hanya lingkungan lokal:

```json
{
  "$schema": "../../node_modules/wrangler/config-schema.json",
  "name": "jejak-setara-lokal",
  "main": "src/index.ts",
  "compatibility_date": "2026-05-15",
  "assets": { "binding": "ASSETS", "run_worker_first": ["/api/*", "/ws/*"] },
  "vars": { "LINGKUNGAN": "lokal" }
}
```

JS-03 (isi lengkap di spesifikasi JS-03, bagian "Konfigurasi"): Durable Object `RuangJejak` (binding `RUANG`) dengan migrasi `v1` kelas SQLite; D1 (binding `DB`: `jejak-setara-lokal` di lokal, `jejak-setara-uji` di lingkungan `uji`); dua pembatas percobaan, `BATAS_PUBLIK` dan `BATAS_WS` (300 per menit per alamat IP); pemicu harian `0 19 * * *` (03.00 WITA); dan lingkungan bernama `uji` (Worker `jejak-setara-uji`). Lingkungan `produksi` (Worker `jejak-setara`, D1 `jejak-setara`) ditambahkan di JS-16a dengan kunci yang sama persis seperti `uji`: `ITERASI_SANDI` 100.000, `RUANG_AKTIF_MAKS` 20, batas CPU 1.000 ms, pembatas `3201` sampai `3203`, dan Workers Logs hanya untuk galat. Binding, variabel, dan pembatas ditulis ulang di setiap lingkungan karena tidak diwariskan dari lingkungan teratas, sedangkan migrasi Durable Object diwariskan (percobaan Plan JS-03). Plugin Vite memakai folder keadaan lokal `JEJAK_KEADAAN` (bawaan `.wrangler/state`), sama dengan `db:migrasi:lokal`.

JS-04 (spesifikasi JS-04, P-33): variabel `ITERASI_SANDI` (`4000` di `lokal` dan `uji` sejak penutupan JS-04; semula `15000`) dan pembatas `BATAS_MASUK` (100 per menit di `lokal`, 10 per menit di `uji`). Lingkungan teratas (lokal) juga memuat kunci tiruan `KUNCI_SANDI`, `KUNCI_IP`, dan `KUNCI_ADMIN` yang nilainya berakhiran "bukan-rahasia"; di `uji`, ketiganya rahasia Worker (bagian 4.5).

- Lingkungan teratas hanya untuk pengembangan lokal. Dengan plugin Vite, lingkungan dipilih saat build lewat `CLOUDFLARE_ENV` (misalnya `CLOUDFLARE_ENV=uji`), dan `--env` saat deploy tidak berpengaruh. Build yang lupa memilih lingkungan menghasilkan Worker lokal, jadi tidak pernah menyentuh produksi.
- `compatibility_date` mengikuti runtime `workerd` yang terpasang (kini 1.20260515, batas 22 Mei 2026). Tanggal yang lebih baru membuat `wrangler dev` dan uji lokal berhenti dengan galat, jadi tanggal dinaikkan bersama `wrangler` dengan izin dependensi.
- Plugin Vite mengabaikan `assets.directory`; folder aset adalah hasil build halaman (`dist-jejak/client/`).
- Permintaan `/api/*` dan `/ws/*` selalu ditangani Worker. Selain itu, aset statis disajikan langsung (gratis dan tidak dihitung kuota).
- Stub ruang diambil dengan `env.RUANG.get(id, { locationHint: "apac" })` (JA-13; dikoreksi di Build JS-03).
- JS-28 (spesifikasi JS-28, P-18): variabel `LATIHAN_HARIAN_MAKS` dan `LATIHAN_AKTIF_MAKS` (lokal 1.000 dan 1.000, `uji` 30 dan 10, `produksi` 120 dan 40), dan pembatas `BATAS_LATIHAN` (namespace 3004, 3104, dan 3204; 300 per menit di lokal, 30 per menit di `uji` dan `produksi`).
- JS-28 Tambahan T-1 (P-T15): variabel `LATIHAN_UMUM_HARIAN_MAKS` dan `LATIHAN_UMUM_AKTIF_MAKS` (lokal 1.000 dan 1.000, `uji` 15 dan 5, `produksi` 60 dan 20), bagian latihan tanpa kode dari batas latihan lingkungan.

### 4.3 Skrip `package.json` (tambahan)

| Skrip | Kegunaan | Aktif sejak |
|---|---|---|
| `dev:jejak` | Halaman pemain dan konsol dengan Worker lokal di satu alamat (plugin Vite) | JS-01 |
| `build:jejak` | Build halaman ke `dist-jejak/client/` dan Worker ke `dist-jejak/worker/` | JS-01 |
| `content:check:jejak` | Validasi bank awal, peta, dan kecocokan rujukan: semua uji di `app/jejak-setara/__tests__/konten/` | JS-05 dan JS-06 |
| `test:jejak` | Uji unit `inti/`, inti ruang, klien, dan konten (Vitest di Node) | JS-01 |
| `test:jejak:server` | Uji Worker, Durable Object, dan D1: Vitest di Node terhadap Worker hasil build yang dijalankan `vite preview` (Gerbang 1 JS-03, usulan 3a) | JS-03 |
| `test:e2e:jejak` | Uji Playwright multi-konteks terhadap `vite preview` (berkas `e2e/jejak-setara/*.uji.ts`) | JS-01 |
| `sim:beban` | Simulasi bot pada Worker lokal; lingkungan uji hanya dengan pilihan tertulis dan sesudah paket berbayar aktif (bagian 13.4) | JS-03 |
| `peta:build` | `python scripts/jejak-setara/peta/build_peta.py` | JS-06 |
| `assets:build:jejak` | `python scripts/game/art/build_jejak.py` | Aset pertama Sesi C |
| `db:migrasi:lokal` | Menerapkan migrasi D1 ke basis data lokal di `.wrangler/state`, yang juga dibaca `dev:jejak` dan `vite preview` | JS-03 |

Skrip yang berkas atau fiturnya belum ada dijalankan lewat `scripts/jejak-setara/bila-ada.mjs`, yang mencetak "Belum tersedia: …" lalu selesai tanpa galat. Bila berkasnya sudah ada, perintah sungguhan dijalankan, sehingga Sesi B dan C tidak perlu mengubah `package.json` (spesifikasi JS-01).

Uji Jejak Setara yang memerlukan runtime Workers **tidak** masuk `pnpm test`, agar alur terbit GitHub Pages yang sudah ada tetap lulus tanpa Cloudflare.

### 4.4 GitHub Actions

| Berkas | Nama di tab Actions | Pemicu | Langkah |
|---|---|---|---|
| `jejak-uji.yml` | Jejak: uji | Push ke `main` yang mengubah berkas Jejak Setara (daftar jalur di berkasnya), atau tombol "Run workflow" | Sejak JS-01: pasang → `content:check:jejak` → `test:jejak` → `build:jejak`. Sejak JS-03 ditambah "Uji server Jejak", lalu pekerjaan "Deploy uji" di cabang `main` (push atau tombol): build dengan `CLOUDFLARE_ENV=uji`, migrasi D1 jarak jauh, `wrangler deploy` di folder `web/jejak-setara`, dan pemeriksaan `/api/sehat`. Deploy dilewati dengan pemberitahuan bila rahasia atau Database ID uji belum diisi. Sejak JS-08 ditambah "Semai bank awal". Sejak JS-04 ditambah "Siapkan kunci Worker": `KUNCI_SANDI` dan `KUNCI_IP` yang belum ada dibuat acak, lalu ikut versi yang sama lewat `wrangler deploy --secrets-file`. Sejak JS-16a ditambah "Periksa tipe" (`tsc --noEmit`) tepat sesudah "Uji Jejak" |
| `jejak-ruang-coba.yml`, `jejak-kendali-coba.yml` | Jejak: ruang coba, Jejak: kendali ruang coba | — | Dihapus di JS-10 (P-32). Ruang dibuat dari konsol (`POST /api/ruang`) dan dikendalikan lewat layar kelas bertiket |
| `jejak-hentikan.yml` | Jejak: hentikan | Manual: aksi `hentikan` atau `pulihkan`, lingkungan `uji` atau `produksi` (sejak JS-16a) | Memeriksa alamat lingkungan lewat `/api/sehat`, menyimpan atau menghapus rahasia Worker `DARURAT`, lalu memeriksa `/api/sehat` lagi (JS-22, P-11 sampai P-14; JS-16a, P-18) |
| `jejak-produksi.yml` | Jejak: produksi | Tombol "Run workflow" oleh pemilik proyek dari `main`, dengan nomor rilis dan kotak darurat (JS-16a) | Job "Uji" sama dengan "Jejak: uji". Job "Produksi": periksa rilis dan rahasia (catatan `docs/jejak-setara/rilis/{versi}.md` harus ada), periksa ruang produksi yang belum `ditutup` lewat kueri jumlah di D1 (berhenti bila ada, kecuali kotak darurat dicentang), build dengan `CLOUDFLARE_ENV=produksi`, migrasi D1, semai bank awal dan tambahan, "Siapkan kunci Worker", deploy, lalu pemeriksaan `/api/sehat` (JS-16a, P-1 sampai P-14) |
| `jejak-admin-awal.yml` | Jejak: admin awal | Tombol "Run workflow" dengan masukan nama tampilan dan lingkungan (`uji` atau `produksi`, sejak JS-16a) | Memeriksa alamat lingkungan lewat `/api/sehat` (JS-16a), menyimpan kunci sekali pakai `KUNCI_ADMIN`, memanggil `POST /api/admin-awal` untuk membuat akun admin pertama atau memulihkan akun admin dengan email dan sandi sementara dari rahasia GitHub, lalu mengganti kunci itu dengan nilai acak baru agar rute tertutup lagi (JS-04) |

`deploy-pages.yml` yang sudah ada tidak diubah.

### 4.5 Rahasia dan variabel

| Nama | Tempat | Isi |
|---|---|---|
| `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` | Rahasia GitHub | Untuk deploy dan migrasi |
| `JEJAK_ADMIN_EMAIL`, `JEJAK_ADMIN_SANDI_SEMENTARA` | Rahasia GitHub | Untuk `jejak-admin-awal.yml`, di lingkungan uji dan produksi; isi sandi sementara diganti sebelum run produksi pertama (JS-16a, usulan 5a) |
| `JEJAK_ALAMAT_UJI`, `JEJAK_ALAMAT_PRODUKSI` | Variabel GitHub, boleh kosong | Alamat tetap lingkungan bila kelak memakai domain sendiri; bila kosong, alamat `workers.dev` dipakai "Jejak: admin awal" dan "Jejak: hentikan" (JS-16a) |
| `KUNCI_TIKET` | Rahasia Worker (`wrangler secret`) | Kunci HMAC tiket layar kelas; dibuat langkah "Siapkan kunci Worker" bila belum ada, dan bernilai tiruan di `lokal` (JS-10) |
| `KUNCI_SANDI` | Rahasia Worker | Kunci tambahan (*pepper*) hash sandi |
| `KUNCI_IP` | Rahasia Worker | Kunci HMAC untuk kunci pembatas percobaan masuk (email, dan alamat IP ditambah tanggal) |
| `KUNCI_ADMIN` | Rahasia Worker | Kunci sekali pakai untuk `POST /api/admin-awal`, dibuat lalu diganti nilai acak baru setiap "Jejak: admin awal" dijalankan (JS-04) |
| `RUANG_AKTIF_MAKS` | Variabel Worker | Batas ruang aktif sekaligus di lingkungan itu: `lokal` 1000 (agar uji dan simulasi beban bisa membuat banyak ruang), `uji` 3, `produksi` 20; nilai tidak sah dianggap 3 (JS-10, P-4). `KUNCI_COBA` (JS-03) tidak dipakai lagi sejak JS-10 Sejak JS-15: `uji` 12, agar uji beban 10 ruang serentak muat (P-1). |
| `DARURAT` | Rahasia Worker | Hanya ada selama "Jejak: hentikan" aktif. Worker menjawab 503 `LAYANAN_BERHENTI` untuk semua `/api/*` (kecuali `/api/sehat`) dan `/ws/*`, dan setiap Durable Object yang bangun menjalankan berhenti paksa (JS-22) |
| `LATIHAN_HARIAN_MAKS`, `LATIHAN_AKTIF_MAKS` | Variabel Worker | Batas sesi latihan sendiri per hari (tanggal WITA) dan serentak di lingkungan itu, terpisah dari `RUANG_AKTIF_MAKS`: `lokal` 1.000 dan 1.000, `uji` 30 dan 10, `produksi` 120 dan 40; kosong atau tidak sah berarti 30 dan 10; `LATIHAN_HARIAN_MAKS` 0 mematikan latihan (JS-28, P-18) |
| `LATIHAN_UMUM_HARIAN_MAKS`, `LATIHAN_UMUM_AKTIF_MAKS` | Variabel Worker | Bagian latihan tanpa kode dari batas latihan harian dan serentak (JS-28 T-1, P-T14 dan P-T15): `lokal` 1.000 dan 1.000, `uji` 15 dan 5, `produksi` 60 dan 20; nilai di atas batas lingkungan dijepit ke batas lingkungan; kosong, tidak sah, atau 0 mematikan latihan tanpa kode |
| `LINGKUNGAN` | Variabel Worker | `lokal` (pengembangan dan uji di mesin agen), `uji`, atau `produksi` |
| `ITERASI_SANDI` | Variabel Worker | Jumlah iterasi PBKDF2 untuk hash baru: 4.000 selama paket gratis (diturunkan dari 15.000 di penutupan JS-04, bagian 10.3), 100.000 sesudah paket berbayar aktif (JS-04) Sejak JS-15: `uji` 100.000, karena Workers Paid aktif (P-1). Sejak JS-16a: `produksi` 100.000. |

Rahasia tidak pernah ditulis di repositori, log, atau pesan galat.

Kunci Worker dibuat **sekali** oleh langkah "Siapkan kunci Worker" di alur kerja deploy dengan nilai acak bila belum ada (`KUNCI_SANDI` dan `KUNCI_IP` sejak JS-04, `KUNCI_TIKET` sejak JS-10), dan tidak pernah diganti otomatis. Di lingkungan lokal, kunci-kunci itu dan `KUNCI_ADMIN` berupa nilai tiruan di `wrangler.jsonc`. Mengganti `KUNCI_SANDI` membuat semua sandi tidak berlaku, sehingga penggantiannya hanya lewat keputusan pemilik proyek dan diikuti pengaturan ulang sandi semua akun.

## 5. Model data

### 5.1 Tipe bersama (ringkas)

```ts
// app/jejak-setara/inti/tipe.ts
export type ZonaId = "z1" | "z2" | "z3" | "z4" | "z5" | "z6" | "z7" | "z8";
export type Masa = "pagi" | "siang" | "sore";
export type Tingkat = "tepat" | "kurang" | "berisiko";
export type SkillId = "lari" | "kompas" | "petunjuk" | "teropong" | "angkot";
export type Arah = "bawah" | "atas" | "kanan" | "kiri";
export type StatusRuang = "lobi" | "hitung_mundur" | "main" | "jeda" | "selesai" | "pembahasan" | "ditutup";

export interface Opsi1 { id: string; teks: string; benar: boolean; umpanBalik: string }
export interface Opsi2 { id: string; teks: string; tingkat: Tingkat; terjadi: string }

export interface IsiKejadian {               // satu versi kejadian
  kode: string;                              // "K-13"
  judul: string;
  zona: ZonaId;
  setTokoh: string[];                        // kunci tokoh dan properti dari manifest
  situasi: string;                           // ≤ 3 kalimat
  langkah1: IsiLangkah1;                     // JS-27: menurut bentuk (lihat di bawah)
  langkah2: { pertanyaan: string; opsi: [Opsi2, Opsi2, Opsi2] };
  kartu: { hak: string; kewajiban: string; rujukan: string[] };   // id rujukan JR-xx
  topik: string;                             // misalnya "Hak atas kesehatan"
  jenis: "pelanggaran_hak" | "pengabaian_kewajiban" | "keduanya";
}

// JS-27 (spesifikasi `specs/JS-27-variasi-jawaban.md`, P-1 sampai P-9). Tanpa isian `bentuk` berarti Pilih satu,
// sehingga kejadian lama tidak berubah. JS-27a membangun `dua` dan `kalimat`, JS-27b `beberapa` dan `kelompok`, JS-27c
// `urut` dan `pasang`, dan JS-27d `susun`.
export type BentukLangkah1 = "satu" | "dua" | "kalimat" | "beberapa" | "kelompok" | "urut" | "pasang" | "susun";
export type IsiLangkah1 =
  | { bentuk?: undefined; pertanyaan: string; opsi: [Opsi1, Opsi1, Opsi1, Opsi1]; petunjuk: string } // Pilih satu
  | { bentuk: "dua"; pertanyaan: string; opsi: [Opsi1, Opsi1]; petunjuk: string }                   // Dua pilihan
  | { bentuk: "kalimat"; pertanyaan: string; opsi: [Opsi1, Opsi1, Opsi1]; petunjuk: string }       // Pilih kalimat
  | { bentuk: "beberapa"; pertanyaan: string; opsi: [Opsi1, Opsi1, Opsi1, Opsi1]; petunjuk: string } // Pilih beberapa, 2–3 benar
  | { bentuk: "kelompok"; pertanyaan: string; kelompok: [string, string];                            // Kelompokkan
      opsi: [OpsiKelompok, OpsiKelompok, OpsiKelompok, OpsiKelompok]; petunjuk: string }
  | { bentuk: "urut"; pertanyaan: string; opsi: [OpsiUrut, OpsiUrut, OpsiUrut, OpsiUrut]; petunjuk: string } // Urutkan
  | { bentuk: "pasang"; pertanyaan: string; opsi: [OpsiPasang, OpsiPasang, OpsiPasang];                    // Pasangkan
      kanan: [ButirKanan, ButirKanan, ButirKanan, ButirKanan]; petunjuk: string }
  | { bentuk: "susun"; pertanyaan: string; awalan?: string; kepingan: Kepingan[];                       // Susun kata
      susunan: string[][]; umpanBalikBenar: string; umpanBalikKeliru: string; petunjuk: string };
// Pernyataan Kelompokkan: { id, teks (≤ 70), kelompok: 0 | 1, umpanBalik }, tanpa `benar`; label kelompok ≤ 16 karakter.
// Langkah Urutkan: { id, teks (≤ 55), umpanBalik }, ditulis menurut urutan benar. Butir kiri Pasangkan: { id 1a–1c,
// teks (≤ 50), pasangan: id butir kanan, umpanBalik }; butir kanan: { id 1e–1h, teks (≤ 40) }, tepat satu tanpa pasangan.
// Kepingan Susun kata: { id 1a–1f, teks (≤ 15) }, 4–6 kepingan; awalan ≤ 30; 1–3 susunan, masing-masing urutan semua id
// kepingan tepat sekali; Susun kata tidak punya `opsi`. `butirLangkah1` (`inti/tipe.ts`) memberi `opsi` atau kepingan.

export interface PengaturanRuang {
  durasiMenit: 5 | 10 | 15 | 20; // 5 sejak JS-25
  batasPemain: number;                       // 2–100, bawaan 40; mode nomor absen hanya sampai 50 (C-8)
  batasTerlambatMenit: number;               // 0–10, bawaan 5
  skillAktif: SkillId[];
  modeNomorAbsen: boolean;
  uji: boolean;                              // ruang uji: tidak masuk statistik
  modeNama: "daftar" | "bebas";              // JS-14: daftar nama samaran (bawaan) atau nama buatan siswa
}

// Tambahan JS-02
export type KotakJenis = "sepatu" | "kompas" | "buku" | "teropong" | "karcis";
export type WarnaTas = "sun" | "mango" | "coral" | "rose" | "berry" | "teal" | "leaf" | "sky-d";
export interface Posisi { x: number; y: number }                          // piksel logis; posisi pemain = titik kaki
export interface TitikPeta { id: string; zona: ZonaId; x: number; y: number }   // ubin
export interface PetaJejak<Lapisan = Uint8Array> { /* bagian 11.1.1 */ }

export interface PemainRingkas {
  id: string; nama: string; avatar: number; warnaTas: WarnaTas;
  skor: number; waktuSkorMs: number; langkah1Benar: number; urutanGabung: number; terhubung: boolean;
}

export interface KeadaanSkill {                // dipegang pemanggil, bukan inti
  muatan: Record<SkillId, number>;
  aktifSampaiMs: Partial<Record<SkillId, number>>;
  terakhirPakaiMs: Partial<Record<SkillId, number>>;
}

export type StatusPemainKejadian = "belum" | "langkah1" | "langkah2" | "selesai";

export interface HasilPeriksaGerak {           // hasil satu laporan `gerak` (bagian 8.2)
  diterima: boolean; x: number; y: number; arah: Arah; seq: number;
  alasan: "seq" | "status" | "dialog" | "waktu" | "kecepatan" | "tabrakan" | null;
}
```

Tipe tambahan ditetapkan di JS-02 (spesifikasi JS-02, bagian "Data, protokol, API, dan migrasi" dan catatan Build B-7). Semua tipe dideklarasikan di `app/jejak-setara/inti/tipe.ts`; skema pesan dan tipenya ada di `inti/protokol.ts`.

### 5.2 Skema D1

| Tabel | Kolom utama | Catatan |
|---|---|---|
| `pengguna` | `id`, `email` (unik), `nama_tampilan`, `peran` (`admin`/`guru`), `peninjau`, `hash_sandi`, `garam`, `iterasi`, `wajib_ganti_sandi`, `aktif`, `dibuat_pada`, `masuk_terakhir` | Email disimpan huruf kecil |
| `sesi` | `hash_token`, `pengguna_id`, `dibuat_pada`, `terakhir_dipakai`, `kedaluwarsa` | Yang disimpan hanya hash SHA-256 token |
| `batas_masuk` | `kunci`, `jumlah`, `jendela_mulai`, `terkunci_sampai` | Kunci berupa hash email atau hash IP harian |
| `rujukan` | `id` (`JR-01` …), `teks`, `sumber`, `status` (`belum`/`terverifikasi`), `diverifikasi_oleh`, `diverifikasi_pada`, `catatan`, `kode_sehari` (misalnya `R-03`) | Mengubah `teks` mengembalikan `status` ke `belum` |
| `kejadian` | `id`, `kode` (unik), `status` (`draf`/`tinjau`/`terbit`/`arsip`), `versi_terbit_id`, `pemilik_id`, `diubah_pada` | |
| `kejadian_versi` | `id`, `kejadian_id`, `nomor`, `isi_json`, `jenis` (`kerja`/`terbit`), `dibuat_oleh`, `dibuat_pada`, `catatan_perubahan` | Satu versi `kerja` yang bisa disunting; versi `terbit` tidak pernah berubah |
| `paket` · `paket_kejadian` | `id`, `nama`, `deskripsi`, `aktif` · `paket_id`, `kejadian_id`, `urutan` | |
| `ruang` | `id`, `kode`, `pemilik_id`, `label_kelas`, `paket_id`, `pengaturan_json`, `benih`, `status`, `uji`, `do_id`, `dibuat_pada`, `mulai_pada`, `selesai_pada`, `ringkasan_json` | `kode` unik di antara ruang yang belum `ditutup`. `ringkasan_json` berisi `pemakaian` (JS-22) dan, untuk ruang yang dimainkan, `hasil` (JS-11) |
| `peserta` | `id`, `ruang_id`, `nama_samaran`, `avatar`, `warna_tas`, `nomor_absen`, `skor`, `waktu_skor_ms`, `langkah1_benar`, `jumlah_kejadian`, `gabung_pada`, `peringkat_akhir`, `dikeluarkan` | `nomor_absen` kosong bila mode nomor absen mati. `dikeluarkan` 0 atau 1 (JS-11); pemain yang dikeluarkan tidak punya `peringkat_akhir`. Sejak JS-14 kolom `nama_samaran` berisi nama pemain, termasuk nama buatan siswa |
| `jawaban` | `id`, `ruang_id`, `peserta_id`, `kejadian_versi_id`, `urutan_opsi_json`, `langkah1_opsi`, `langkah1_benar`, `petunjuk_dipakai`, `langkah2_opsi`, `tingkat`, `poin`, `dibuka_pada`, `langkah1_pada`, `langkah2_pada` | Satu baris per pemain per kejadian |
| `pengaturan` | `kunci`, `nilai_json` | Nilai bawaan ruang, daftar nama samaran, masa simpan data, mode pemeliharaan; sejak JS-28 T-1 kunci `latihan_umum` (`{ latihanId, nyala }`) menandai baris `latihan` khusus untuk latihan tanpa kode, yang tidak tampil di tabel kode dan kodenya tidak bisa dipakai |
| `log_audit` | `id`, `pengguna_id`, `aksi`, `sasaran`, `rincian_json`, `waktu` | Tanpa sandi dan tanpa token |
| `latihan` | `id`, `kode` (6 karakter, unik di antara yang belum dicabut), `pemilik_id`, `label`, `paket_id`, `batas_harian`, `dibuat_pada`, `berlaku_sampai`, `dicabut_pada` | Kode latihan sendiri (JS-28) |
| `latihan_sesi` | `id` (juga di alamat `/ws/latihan/{id}`), `latihan_id`, `do_id`, `durasi_menit`, `dibuat_pada`, `hari` (tanggal WITA), `selesai_pada`, `ditutup_pada`, `pemakaian_json` | Satu baris per sesi latihan, tanpa data pemain (JS-28, P-9); dihapus bersama kodenya 30 hari sesudah kode berakhir atau dicabut |

```mermaid
erDiagram
  PENGGUNA ||--o{ SESI : punya
  PENGGUNA ||--o{ RUANG : membuat
  PAKET ||--o{ RUANG : dipakai
  PAKET ||--o{ PAKET_KEJADIAN : berisi
  KEJADIAN ||--o{ PAKET_KEJADIAN : masuk
  KEJADIAN ||--|{ KEJADIAN_VERSI : punya
  RUANG ||--o{ PESERTA : berisi
  PESERTA ||--o{ JAWABAN : memberi
  KEJADIAN_VERSI ||--o{ JAWABAN : dijawab
```

Migrasi `0001_awal.sql` (JS-03) membuat ketiga belas tabel ini sekaligus, dengan kolom, kunci, dan indeks seperti spesifikasi JS-03. Migrasi `0002_peserta_dikeluarkan.sql` (JS-11) menambah kolom `peserta.dikeluarkan` (bawaan 0). Migrasi `0003_latihan.sql` (JS-28) menambah tabel `latihan` dan `latihan_sesi` beserta indeksnya, tanpa mengubah tabel lain. Waktu disimpan sebagai bilangan bulat milidetik UTC. Migrasi berikutnya hanya ditulis Sesi A; sesi lain yang membutuhkan perubahan skema menulis permintaan di berkas statusnya (Gerbang 1 JS-03, usulan 4a).

### 5.3 Status di Durable Object ruang

Disimpan di SQLite milik Durable Object, sehingga tetap ada bila objek dikeluarkan dari memori:

| Tabel | Isi |
|---|---|
| `meta` | Status ruang, pengaturan, benih, `mulaiPada`, `berakhirPada`, `jedaSejak`, salinan isi versi kejadian, dan penempatan kejadian di titik |
| `pemain` | Token (hash), nama samaran, avatar, posisi terakhir, skor, waktu skor, status sambungan, `dikeluarkan` |
| `jawaban` | Seperti tabel D1, ditambah status per pemain per kejadian (`belum`, `langkah1`, `langkah2`, `selesai`) |
| `skill` | Satu baris per pemain (JS-09): `isi_json` berisi muatan, akhir masa aktif, waktu pakai terakhir setiap skill, waktu ambil setiap kotak, dan sasaran Kompas, dengan semua waktu dalam waktu ronde |
| `petunjuk` | Pilihan asli yang dicoret Petunjuk per pemain per kejadian (JS-09) |
| `kiriman` | Antrean baris yang belum terkirim ke D1 (sampai JS-07) |
| `kejadian` | Salinan isi, versi, teks rujukan, dan titik aktif setiap kejadian ruang (JS-08) |
| `terlihat` | Titik kejadian yang sudah terlihat oleh setiap pemain (JS-08) |
| `antrean` | Antrean kiriman berkunci `jenis:id` yang diperbarui di tempat dan berversi (JS-08); menggantikan `kiriman` untuk baris baru |
| `tiket_terpakai` | Tiket layar kelas yang sudah dipakai (dibersihkan sesudah kedaluwarsa) |

Isi kejadian **disalin saat ruang dibuat**, sehingga penyuntingan di konsol tidak mengubah ruang yang sedang berjalan.

**Mode latihan (JS-28).** Satu sesi latihan sendiri adalah satu Durable Object `RuangJejak` dengan `DataRuang.latihan` (`sesiId`, `latihanId`, `judulPaket`, `avatar`). Tabelnya sama, tetapi `antrean` tidak pernah memuat baris `peserta` atau `jawaban`; satu-satunya kiriman ke D1 adalah baris akhir `latihan_sesi` (P-34, P-37). Meta `waktu` memakai `jedaMs` yang sudah ada sebagai jeda terpakai, dan menyimpan juga `alasanJeda` dan `akhirLatihan` (Build JS-28a).

JS-03 membuat tabel `meta`, `pemain`, dan `kiriman`; tabel lain ditambahkan fitur yang memakainya. JS-08 menambah `kejadian`, `jawaban`, `terlihat`, dan `antrean`; keadaan dialog yang terbuka disimpan di lampiran sambungan (`serializeAttachment`), bukan di SQLite. Posisi pemain tidak ditulis pada setiap `gerak` (bagian 13.4).

JS-09 menambah `skill` dan `petunjuk` dengan `CREATE TABLE IF NOT EXISTS`. Keduanya menggantikan rencana tabel `kotak` dan kolom muatan serta skill aktif di `pemain`. Satu perubahan muatan, masa aktif, kotak, atau sasaran Kompas menulis satu baris `skill`; skill yang habis karena waktu dan kotak yang muncul lagi tidak menulis. Ruang yang dibuat sebelum JS-09 pulih dengan muatan 0.

JS-14 menambah meta `modeNama` (mode nama yang berlaku, awalnya dari pengaturan) dan `namaDiblokir` (sidik 64 bit nama yang diganti guru, paling banyak 300, tanpa tulisan namanya), serta menyimpan hitungan penolakan nama di `pemain.saran_json` sebagai `{ saran, tolak }`; isian lama berupa larik tetap terbaca.

Sejak Build JS-08, nilai meta `waktu` juga memuat `riwayatJeda` (awal dan lama setiap jeda yang sudah dilanjutkan), agar waktu ronde tanpa jeda saat skor terakhir bertambah bisa dihitung ulang dari `jawaban` sesudah ruang dibangunkan. Ruang yang dibuat sebelumnya memakai `jedaMs`.

### 5.4 Aturan validasi konten

Diperiksa skema `zod` yang sama untuk bank awal (`content:check:jejak`) dan untuk isian konsol (server menolak simpan bila gagal).

| Bagian | Aturan |
|---|---|
| Judul | ≤ 32 karakter |
| Situasi | 1–3 kalimat, ≤ 280 karakter. Satu kalimat diakhiri `.`, `!`, atau `?` sebelum spasi atau akhir teks |
| Pertanyaan Langkah 1 dan 2 | ≤ 100 karakter |
| Bentuk Langkah 1 (JS-27) | Isian `langkah1.bentuk` pilihan: `dua` atau `kalimat` sejak JS-27a, `beberapa` atau `kelompok` sejak JS-27b, `urut` atau `pasang` sejak JS-27c, `susun` sejak JS-27d; tanpa isian berarti Pilih satu, dan nilai `satu` tidak ditulis. Jumlah pilihan yang tidak sesuai bentuk menjadi temuan `BENTUK_JUMLAH`. `benar` per pilihan wajib di Pilih satu, Dua pilihan, Pilih kalimat, dan Pilih beberapa; `kelompok` (label dan per pernyataan) hanya di Kelompokkan, dan `pasangan` serta `kanan` hanya di Pasangkan (selain itu `KOLOM_ASING`); Urutkan tanpa ketiganya. Susun kata memakai `awalan`, `kepingan`, `susunan`, `umpanBalikBenar`, dan `umpanBalikKeliru` sebagai ganti `opsi` (isian itu di bentuk lain, dan `opsi`, `kelompok`, atau `kanan` di Susun kata, menjadi `KOLOM_ASING`) |
| Opsi Langkah 1 | Pilih satu: tepat 4, masing-masing ≤ 90 karakter. Dua pilihan (JS-27a): tepat 2, ≤ 90 karakter, urutan tetap. Pilih kalimat (JS-27a): tepat 3, masing-masing satu kalimat situasi ≤ 160 karakter menurut urutan cerita. Pilih beberapa (JS-27b): tepat 4, ≤ 90 karakter, 2 atau 3 `benar` (`OPSI_BENAR_BEBERAPA`). Kelompokkan (JS-27b): tepat 4 pernyataan ≤ 70 karakter, dua label berbeda ≤ 16 karakter, dan setiap kelompok berisi sedikitnya satu pernyataan (`KELOMPOK_LABEL`). Urutkan (JS-27c): tepat 4 langkah ≤ 55 karakter menurut urutan benar. Pasangkan (JS-27c): tepat 3 butir kiri ≤ 50 karakter dan tepat 4 butir kanan `1e`–`1h` ≤ 40 karakter; setiap butir kiri berpasangan dengan butir kanan berbeda dan tepat satu butir kanan tidak berpasangan (`PASANGAN_SALAH`); butir kiri dan pasangannya yang memakai kata sama sepanjang 5 huruf atau lebih menjadi peringatan `KATA_SAMA`. Susun kata (JS-27d): 4–6 kepingan ≤ 15 karakter dengan id `1a`–`1f`, awalan ≤ 30 karakter (boleh kosong), dan 1–3 susunan; setiap susunan memakai semua kepingan tepat sekali dan tidak ada susunan kembar (`SUSUNAN_SALAH`). Pilih satu, Dua pilihan, dan Pilih kalimat: tepat satu `benar`. Semua bentuk: id `1a`, `1b`, … menurut urutan (`OPSI_ID`, juga `1e`–`1h` untuk butir kanan) dan teks tidak kembar |
| Pilih kalimat (JS-27a) | Situasi tepat 3 kalimat, dan gabungan ketiga teks pilihan dengan satu spasi sama persis dengan situasi (`KALIMAT_TIDAK_COCOK`). Kalimat dipotong `pecahKalimat` di `konten/periksa.ts`, dengan pola akhir kalimat yang sama dengan hitungan kalimat situasi |
| Umpan balik Langkah 1 | ≤ 160 karakter per opsi; Susun kata: dua umpan balik (bila benar dan bila keliru), masing-masing ≤ 160 karakter |
| Petunjuk | ≤ 120 karakter; potongan yang sama dengan teks opsi yang benar paling banyak 20 karakter, tanpa membedakan huruf besar dan kecil. Susun kata membandingkan dengan kalimat susunan benar pertama (kepingan digabung dengan spasi) |
| Opsi Langkah 2 | Tepat 3, masing-masing ≤ 140 karakter, sedikitnya satu `tepat`; id `2a`–`2c` dan teks tidak kembar |
| "Yang terjadi" | ≤ 160 karakter per opsi |
| Hak dan kewajiban kartu | ≤ 120 karakter masing-masing |
| Topik | ≤ 40 karakter |
| Rujukan | 1–4 id yang ada di pustaka, tanpa kembar |
| Pustaka rujukan | Teks ≤ 160 karakter; sumber 1–3 alamat `https://` dipisah " · ", ≤ 400 karakter; catatan ≤ 600 karakter teks polos; bank awal tanpa kolom status |
| Teks | Teks polos: tanpa HTML, tanpa Markdown, tanpa tautan; huruf kapital hanya di awal kalimat diperiksa sebagai peringatan, bukan galat, kecuali singkatan dan nama diri di `NAMA_DIRI` |
| Set tokoh | 1–4 kunci tanpa kembar, berupa nama berkas aset Disetujui tanpa `.png`: `npc_…` dicocokkan ke `NPC` dan `obj_…` ke `OBJEK` tanpa awalan di manifest |
| Paket | 1–64 kejadian tanpa kembar (batas rekap pesan `selesai`); nama ≤ 40 dan deskripsi ≤ 160 karakter; jumlah kejadian per zona tidak melebihi jumlah titik zona itu. Bila lebih dari separuh titik zona (lebih dari 6 dari 12), penyusun paket di konsol menampilkan peringatan tanpa menolak, karena ruang lebih dari 50 pemain memakai dua titik per kejadian dan kejadian sesudahnya tidak tampil (`zonaPadatRuangBesar`, Permintaan A-14) |

Skema dan aturan ini ada di `inti/konten/skema.ts` dan `inti/konten/periksa.ts` (JS-05). Setiap temuan punya kode tetap; kalimat yang tampil di konsol ditetapkan di JS-12 (Permintaan A-7).

## 6. Protokol real-time

### 6.1 Alamat dan sambungan

| Alamat | Untuk | Syarat |
|---|---|---|
| `wss://{host}/ws/ruang/{KODE}` | Pemain | Kode ruang aktif; pesan pertama harus `halo` |
| `wss://{host}/ws/kelas/{ruangId}?tiket={tiket}` | Layar kelas | Tiket dari `POST /api/ruang/{id}/tiket`: HMAC, berlaku 60 detik, sekali pakai |
| `wss://{host}/ws/latihan/{sesiId}?tambahan=3` | Pemain latihan sendiri (JS-28) | Sesi dari `POST /api/publik/latihan/{KODE}/mulai` yang belum ditutup; pesan pertama harus `halo` |

Worker memeriksa tajuk `Origin` (hanya domain Jejak Setara sendiri dan `localhost` saat pengembangan), mencari ruang lewat D1, lalu meneruskan permintaan ke Durable Object dengan tajuk internal `X-Jejak-Peran` (`pemain` atau `guru`) dan `X-Jejak-Pengguna`. Tajuk `X-Jejak-*` yang dikirim klien dibuang lebih dulu. Kode penutupan sambungan (JS-03): 1008 pelanggaran, 4000 ruang ditutup, 4001 diganti sambungan baru, 4002 tanpa `halo`, 4003 ditolak masuk, 4004 dikeluarkan, dan 4005 versi berbeda.

### 6.2 Amplop pesan

Setiap pesan adalah objek JSON `{ "v": 6, "t": "<tipe>", ...isi }`. `v` adalah `PROTOKOL_VERSI` di `inti/versi.ts`, yang diekspor ulang `inti/protokol.ts` (1 sampai JS-07, 2 sejak JS-08, 3 sejak JS-14, 4 sejak JS-15, 5 sejak JS-16b, 6 sejak JS-18). Pesan yang tidak lolos skema diabaikan dan dihitung sebagai pelanggaran (bagian 6.6).

**Tambahan protokol (JS-25).** `PROTOKOL_TAMBAHAN` di `inti/versi.ts` (1 sejak JS-25, 2 sejak JS-27) naik bila pesan yang sudah ada mendapat nilai baru yang tidak dikenal kode lama, tetapi kode lama tetap sah untuk ruang yang tidak memakai nilai itu. Tambahan 1: `durasiMenit` 5 di `selamat_datang` dan `info_kelas`. Layar pemain menyambung ke `/ws/ruang/{KODE}?tambahan=1`. Ruang yang memerlukan tambahan lebih tinggi daripada angka di alamat (ruang 5 menit memerlukan 1) menerima soket, mengirim `galat` `VERSI_BERBEDA` dengan `v` 6, lalu menutup 4005 sebelum `halo`, tanpa mengubah pemain, batas halo, atau alarm ruang (hanya hitungan sambungan). Worker meneruskan alamat lengkap ke Durable Object, dan Worker v1.1 mengabaikan parameter itu. `/api/sehat` memuat `"tambahan"`.

**Tambahan 2 (JS-27).** Bentuk Langkah 1 baru: isian pilihan `bentuk` di `kejadian_terbuka` dan `hasil_1`, `opsi1` berisi 2 sampai 4 pilihan dengan teks sampai 160 karakter (jumlah dan panjangnya diperiksa menurut bentuk; tanpa `bentuk` tetap tepat 4 dan ≤ 90), `opsiDicoret` di `petunjuk` menjadi pilihan, `bentuk1` dan `poin1` di butir `selesai.rekap`, serta `bentuk1`, `menjawab1`, dan `tepatSemua1` di `data_pembahasan`. JS-27b menambah `kelompok1` (label Kelompokkan) di `kejadian_terbuka`, `pilihanIds` dan `kelompokIsi` di `kunci_1`, `jumlahBenar` dan `tetap` di `petunjuk`, `rincian1` (per butir menurut urutan tampil) di `hasil_1`, `baris1` di butir `selesai.rekap`, dan `tepat` (label benar) di pilihan `data_pembahasan`. JS-27c menambah `kanan1` (butir kanan Pasangkan) di `kejadian_terbuka` dan `data_pembahasan`, dan `pasanganIsi` di `kunci_1`; Urutkan memakai `pilihanIds` (urutan jawaban) dan `tetap`. JS-27d menambah `awalan1` (awalan Susun kata) di `kejadian_terbuka` dan `data_pembahasan`; `opsi1` Susun kata berisi 4–6 kepingan (≤ 15 karakter), dan `pilihanIds` serta `rincian1` sampai 6 butir. Isian baru hanya dikirim untuk kejadian berbentuk baru, sehingga pesan kejadian Pilih satu sama persis dengan v1.2. Layar pemain menyambung dengan `?tambahan=2`. `tambahanDiperlukan` (`inti/ruang.ts`) bernilai 2 bila sedikitnya satu kejadian ruang berbentuk baru, 1 untuk ruang 5 menit, dan 0 selain itu, sehingga HP dengan kode v1.1 atau v1.2 tetap bisa masuk ruang yang hanya berisi Pilih satu.

**Tambahan 3 (JS-28).** Latihan sendiri: rute `/ws/latihan/`, pesan pemain `latihan` (`aksi`: `jeda`, `lanjut`, atau `akhiri`), isian `latihan` (`judulPaket`, `jumlahKejadian`, `jedaMaksDetik`) dan `pengaturan.batasPemain` 1 di `selamat_datang`, `sisaJedaMs` dan `alasanJeda` di `status_ruang`, serta `akhir`, `belum`, dan per butir rekap `terjadi2`, `hak`, dan `kewajiban` di `selesai`. Isian ini hanya dikirim di ruang latihan, jadi pesan ruang kelas sama persis dengan v1.3. `tambahanDiperlukan` bernilai 3 untuk ruang latihan; aturan ruang kelas tidak berubah. Layar pemain menyambung dengan `?tambahan=3`.

### 6.3 Pesan pemain

**Dari pemain ke server**

| `t` | Isi | Kapan |
|---|---|---|
| `halo` | `peran: "pemain"`, `token?`, `nomorAbsen?`, `kodeMasukUlang?` | Pesan pertama; `token` dipakai untuk menyambung ulang. Sejak JS-16b (P-13, P-14), `kodeMasukUlang` (6 karakter, tanpa `token` dan `nomorAbsen`) memindahkan pemain ke HP baru dengan token baru |
| `pilih_identitas` | `nama`, `avatar` | Di layar gabung; `nama` harus salah satu saran server, kecuali di ruang nama buatan siswa: nama 3–14 karakter yang unik dan lolos penyaring (JS-14) |
| `minta_nama` | — | Tombol "Acak ulang"; dijawab `saran_nama` (JS-03) |
| `gerak` | `x`, `y`, `arah`, `jalan` (boolean), `seq` | Paling banyak 10 per detik saat bergerak, 1 per detik saat diam |
| `periksa` | `kejadianId` | Membuka dialog |
| `kunci_1` | `kejadianId`, `opsiId` | Mengunci Langkah 1 |
| `kunci_2` | `kejadianId`, `opsiId` | Mengunci Langkah 2 |
| `tutup_dialog` | `kejadianId` | Menutup dialog |
| `pakai_skill` | `skill`, `kejadianId?`, `halteId?` | `kejadianId` hanya untuk Petunjuk; `halteId` hanya untuk Angkot, sejak versi 6 (JS-18) |
| `ambil_kotak` | `kotakId` | Tidak dikirim layar pemain sejak JS-09: server mengambil kotak dari ruas gerak (bagian 8.5) dan mengabaikan pesan ini tanpa mencatat pelanggaran |
| `latihan` | `aksi`: `jeda`, `lanjut`, atau `akhiri` | Hanya di ruang latihan sendiri (JS-28, P-24 sampai P-29); di ruang kelas diabaikan tanpa dihitung pelanggaran |
| `ping` | `tKlien`; `rttMs` pilihan, waktu pulang-pergi terakhir yang diukur HP (bilangan bulat 0–60.000, sejak JS-15) | Setiap 5 detik |

**Dari server ke pemain**

| `t` | Isi |
|---|---|
| `selamat_datang` | `pemainId`, `token`, status dan pengaturan ruang, `waktuServer`, versi peta, tiga saran nama samaran, avatar yang tersedia |
| `saran_nama` | Paling banyak tiga saran nama samaran baru: jawaban `minta_nama`, atau sesudah galat `NAMA_DIPAKAI` (JS-03) dan `NAMA_DITOLAK` (JS-14) |
| `nama_baru` | `id`, `nama`: nama pemain diganti guru; dikirim ke semua pemain, termasuk pemain itu (JS-14) |
| `mode_nama` | `modeNama`: mode nama yang berlaku untuk pemain itu menjadi `daftar`, sesudah lima penolakan atau Ganti semua nama (JS-14) |
| `status_ruang` | `status`, `mulaiPada`, `berakhirPada`, `jedaSejak` |
| `dunia` | `w` (waktu server), `p`: larik `[id, x, y, arah, jalan, dialog]` untuk pemain yang berubah di sekitar pemain ini (`dialog` sejak versi 2, JS-08), `n` (jumlah pemain). Sejak JS-18, pemain yang pindah halte dikirim sekali lagi dengan posisi barunya kepada pemain yang kotaknya memuat posisi lamanya (butir perpisahan, di luar batas 24 terdekat) |
| `pemain_baru` · `pemain_pergi` | `id`, `nama`, `avatar`, `warnaTas` · `id` |
| `pribadi` | `skor`, `peringkat`, `selesai` (id kejadian), `terlihat`, `muatan`, `aktifSampai` (akhir masa aktif dalam jam server), dan `kotakMenunggu` (kotak yang belum muncul lagi, dengan `siapPada` dalam jam server). Sejak JS-09 dikirim juga setiap muatan, masa aktif, atau kotak pemain itu berubah |
| `kejadian_terlihat` | `kejadianId`, `x`, `y`, `setTokoh` — satu titik aktif yang baru masuk pandangan pemain (atau terungkap Teropong), beserta tokoh dan propertinya (`setTokoh` sejak versi 2, JS-08) |
| `kompas` | `x`, `y`, `berakhirPada`: sasaran panah Kompas (ubin titik aktif). Dikirim saat Kompas dipakai, saat menyambung ulang, dan dengan `berakhirPada` yang sama bila kejadian sasaran dijawab di titik lain lalu sasaran baru dipilih (JS-09) |
| `kejadian_terbuka` | `kejadianId`, `judul`, `situasi`, `setTokoh`, `pertanyaan1`, `opsi1` (id dan teks, sudah diacak), `langkah` (1 atau 2). Sejak JS-27: `bentuk` pilihan untuk bentuk baru; Dua pilihan (2 pilihan) dan Pilih kalimat (3 kalimat) tidak diacak; Kelompokkan membawa `kelompok1` (dua label); Pasangkan membawa 3 butir kiri di `opsi1` dan `kanan1` (4 butir kanan, diacak terpisah); Susun kata membawa 4–6 kepingan di `opsi1` (diacak) dan `awalan1` bila ada |
| `petunjuk` | `kejadianId`, `kalimat`, `opsiDicoret` (id pilihan milik pemain itu). Dikirim lagi tanpa mengurangi muatan saat dialog yang sama dibuka ulang sebelum Langkah 1 dikunci (JS-09). Sejak JS-27, `opsiDicoret` tidak ada untuk Petunjuk tanpa coretan (Dua pilihan, Pilih beberapa); Pilih beberapa membawa `jumlahBenar` (2 atau 3), dan Kelompokkan `tetap` (`{ id, nilai }`, pernyataan yang dikunci beserta kelompoknya). Urutkan: `tetap` dengan nilai 1 (langkah pertama); Pasangkan: `opsiDicoret` berisi id butir kanan milik pemain; Susun kata: `tetap` dengan nilai 1 (kepingan pertama susunan benar pertama, ditempatkan di awal) |
| `hasil_1` | `benar`, `opsiBenar`, umpan balik pilihan pemain dan pilihan benar, `poin`, `pertanyaan2`, `opsi2` (diacak). Sejak JS-27: `bentuk` pilihan, dan `poin` adalah poin Langkah 1 per bentuk. Pilih beberapa dan Kelompokkan: `rincian1` (`{ id, kamu, tepat }` per butir menurut urutan tampil), `opsiBenar` = butir pertama, umpan balik butir pertama yang salah (atau yang benar pertama), tanpa `umpanBalikBenar`. Urutkan: `rincian1` per langkah menurut urutan benar dengan nomor pemain dan nomor benar; Pasangkan: per butir kiri menurut urutan tampil dengan id butir kanan milik pemain; Susun kata: per posisi, id kepingan pemain dan id kepingan susunan benar terdekat (posisi sama terbanyak; seri: yang pertama), dengan umpan balik bila benar atau bila keliru |
| `hasil_2` | `tingkat`, `poin`, `terjadi`, `opsiTepat`, kartu (`hak`, `kewajiban`, `rujukan` berupa teks) |
| `koreksi` | `x`, `y`, `seq` — posisi dari server bila laporan gerak ditolak, dan sejak JS-18 sesudah pindah halte |
| `pemberitahuan` | `kode` (misalnya `dua_menit`). Sejak JS-09: `kotak_lari`, `kotak_kompas`, dan `kotak_petunjuk` (kotak terambil), `kompas_tepat` (+1 Kompas dari jawaban "tepat"), dan `kompas_tanpa_sasaran`. Sejak JS-18: `kotak_teropong`, `kotak_angkot`, dan `angkot_tiba` (pemain tiba di halte tujuan). Layar pemain mengabaikan kode yang tidak dikenalnya |
| `selesai` | `skor`, `peringkat`, `jumlahPemain`, `rekap`: kejadian yang Langkah 1-nya dikunci pemain itu, menurut urutan ruang, paling banyak 64 butir, dengan judul, pilihan dan kebenaran Langkah 1, pilihan dan tingkat Langkah 2 (`null` bila belum dikunci), pilihan yang tepat, poin, dan rujukan berupa teks (JS-11). Sejak JS-27, butir kejadian berbentuk baru membawa `bentuk1` dan `poin1` (poin Langkah 1), dan teks pilihan Langkah 1 boleh sampai 160 karakter. Pilih beberapa, Kelompokkan, Urutkan, Pasangkan, dan Susun kata juga membawa `baris1` (teks butir, benar, pilihan pemain, dan jawaban benar per butir; Urutkan berisi nomor, Pasangkan teks butir kanan, Susun kata satu baris kalimat pemain ditambah satu baris susunan yang tepat bila keliru). Dikirim saat ronde berakhir, saat menyambung ulang di `selesai` atau `pembahasan`, dan sesudah peringkat akhir berubah |
| `galat` | `kode`, `pesan` (bagian 6.7) |
| `pong` | `tKlien`, `waktuServer` |

### 6.4 Pesan layar kelas

| Arah | `t` | Isi |
|---|---|---|
| Kelas → server | `halo` | `peran: "guru"` (tiket sudah diperiksa Worker) |
| Kelas → server | `mulai` · `jeda` · `lanjut` · `tambah_waktu` · `akhiri` | `tambah_waktu` berisi `detik` (120) |
| Kelas → server | `kunci_ruang` · `keluarkan` | `kunci` (boolean) · `pemainId`. Kode masuk ulang tidak lewat layar kelas, tetapi lewat rute `kelola` konsol (JS-16b, P-16) |
| Kelas → server | `ganti_nama` · `ganti_semua_nama` | `pemainId` · — (JS-14; juga dipakai aksi kelola konsol) |
| Kelas → server | `pembahasan` · `tutup_ruang` | `kejadianId` |
| Server → kelas | `lobi` | Daftar pemain (nama, avatar, warna tas, terhubung) |
| Server → kelas | `info_kelas` | Label kelas, kode, tautan, durasi, batas pemain, ruang uji, terkunci, waktu server, dan daftar kejadian (id, judul, zona). Dikirim sesudah `halo` dan saat kunci berubah (JS-10). Sejak JS-14 juga memuat `modeNama` dan dikirim lagi saat mode nama berubah |
| Server → kelas | `dunia_kelas` | Posisi semua pemain berkeidentitas, 2 kali per detik selama `main` (JS-10) |
| Server → kelas | `papan` | 10 besar (dengan jumlah kejadian selesai) dan jumlah pemain, paling sering 1 kali per detik dan hanya bila berubah; peringkat lengkap tidak dikirim ke layar kelas (JS-10, JFR-30) |
| Server → kelas | `kemajuan` | Jumlah jawaban dan kemungkinan |
| Server → kelas | `data_pembahasan` | Isi kejadian, sebaran pilihan Langkah 1 dan 2, kartu dampak. Sejak JS-27: 2 sampai 4 pilihan Langkah 1, dan untuk bentuk baru `bentuk1`, `menjawab1` (pemain yang mengunci Langkah 1), serta `tepatSemua1` (pemain dengan Langkah 1 benar). Pilih beberapa: `jumlah` = pemain yang memilih pilihan itu; Kelompokkan: `jumlah` = pemain yang benar untuk pernyataan itu, dengan `tepat` = label benarnya; Urutkan: per langkah menurut urutan benar, `tepat` = "Langkah ke-{n}"; Pasangkan: per butir kiri, `tepat` = teks butir kanan pasangannya, ditambah `kanan1`; Susun kata: kepingan menurut susunan benar pertama dengan `jumlah` 0, ditambah `awalan1`; persen di layar kelas dihitung dari `menjawab1` |
| Server → kelas | `status_ruang` · `galat` | Seperti di atas |

### 6.5 Frekuensi dan ukuran

| Aliran | Frekuensi | Ukuran perkiraan |
|---|---|---|
| `gerak` dari pemain | ≤ 10 per detik saat bergerak, ≤ 6 per detik di ruang lebih dari 50 pemain; saat diam tidak ada kiriman, kecuali satu laporan `jalan: false` saat berhenti (JS-07) | ±60 byte |
| `dunia` ke pemain | 10 per detik selama `main`, hanya pemain yang berubah dalam radius 1,5 pandangan (480 × 270 piksel logis), paling banyak 24 pemain terdekat. Sekali per detik per pemain berupa kerangka penuh yang juga memuat pemain diam di dalam radius. Di `lobi` dan `hitung_mundur` dikirim mengikuti `gerak` yang masuk, paling sering setiap 100 ms, tanpa putaran (JS-07) | ±200 byte |
| `dunia_kelas` | 2 per detik, semua pemain (JS-10) | ±1,4 KB untuk 50 pemain dan ±2,8 KB untuk 100 pemain (`sim:beban` JS-10) |
| `papan` | ≤ 1 per detik, hanya bila berubah | ±1,1 KB (10 besar) |

Perkiraan lalu lintas satu pemain dalam ronde 15 menit: ±2 MB turun dan ±0,4 MB naik, di bawah anggaran 3 MB (PRD bagian 12). Bila uji beban melampaui anggaran, `dunia` diturunkan ke 5 per detik. Percobaan Plan JS-03 (lokal, dengan batas 24 pemain terdekat): sekitar 1,5 MB untuk ruang 40 pemain dan 2,5 MB untuk ruang 100 pemain, per pemain per 15 menit. JS-08 menambah sekitar 50 KB pesan kejadian dan paling banyak sekitar 0,22 MB `pribadi` per pemain per 15 menit (Plan JS-08).

### 6.6 Validasi dan pembatasan

- Ukuran pesan masuk paling besar 2 KB.
- Batas per sambungan: 20 pesan per detik rata-rata dengan lonjakan sampai 200 (sejak JS-15, D-7 a; semula 40, yang membuat HP jujur di jaringan tersendat terputus dengan kode 1008). Pesan berlebih dibuang; 3 pelanggaran dalam 10 detik mengirim `galat TERLALU_CEPAT`, dan 10 pelanggaran menutup sambungan.
- `nama` harus dari saran server, atau di ruang nama buatan siswa berbentuk sah, unik, dan lolos penyaring (JS-14); `avatar` dari daftar; `nomorAbsen` bilangan 1–50.
- Pesan pemain diabaikan bila tidak sesuai status ruang (misalnya `gerak` saat `jeda`).

### 6.7 Kode galat

| Kode | Arti | Tampil ke pemain |
|---|---|---|
| `RUANG_TIDAK_ADA` | Kode salah atau ruang sudah ditutup | "Kode ruang tidak ditemukan. Periksa lagi kodenya." |
| `RUANG_PENUH` | Batas pemain tercapai | "Ruang sudah penuh. Beri tahu gurumu." |
| `RUANG_TERKUNCI` | Guru mengunci ruang | "Ruang sudah dikunci guru." |
| `TERLAMBAT` | Melewati batas bergabung terlambat | "Ronde sudah berjalan terlalu lama untuk bergabung." |
| `NAMA_DIPAKAI` | Nama samaran baru saja dipakai pemain lain | Saran nama baru langsung dikirim |
| `VERSI_BERBEDA` | Versi protokol klien lama | "Ada pembaruan. Muat ulang halaman." |
| `TERLALU_CEPAT` | Batas pesan terlampaui | Tidak ditampilkan; dicatat |
| `DIKELUARKAN` | Dikeluarkan guru | "Kamu dikeluarkan dari ruang oleh guru." |
| `BUKAN_JANGKAUAN` | Memeriksa kejadian dari tempat yang terlalu jauh | Tidak ditampilkan; posisi dikoreksi |
| `NOMOR_ABSEN_DIPAKAI` | Nomor absen sudah dipakai pemain lain di ruang itu (JS-03) | "Nomor absen ini sudah dipakai di ruang ini. Periksa lagi nomormu." |
| `NAMA_DITOLAK` | Nama buatan siswa tidak berbentuk sah, tertangkap penyaring, atau pernah diganti guru di ruang itu (JS-14) | "Nama itu tidak bisa dipakai. Coba nama lain." |
| `KODE_MASUK_ULANG_SALAH` | Kode masuk ulang dari guru salah, sudah dipakai, atau kedaluwarsa; sambungan tetap terbuka sampai kesalahan kelima (JS-16b) | "Kode dari guru salah atau sudah tidak berlaku. Minta kode baru." |

Teks akhir ditetapkan di spesifikasi JS-03 dan disimpan di `teks.ts`.

### 6.8 Jam dan sambung ulang

Sejak JS-16b (P-12 sampai P-15): kode masuk ulang dibuat dari konsol lewat aksi kelola `kode_masuk_ulang`, berlaku 10 menit, sekali pakai, satu kode aktif per pemain, dan disimpan sebagai hash SHA-256 di tabel SQLite ruang `kode_masuk_ulang`. `halo` dengan kode yang cocok melewati pemeriksaan terkunci, penuh, terlambat, dan nomor absen, mengganti `hashToken` pemain, lalu menutup sambungan lama dengan 4001. Kode salah dijawab `KODE_MASUK_ULANG_SALAH` dengan sambungan tetap terbuka; kesalahan kelima menutupnya dengan 1008. Klien berhenti pada 4001 dan menghapus tokennya, dan sejak JS-16b baru mulai ping sesudah `selamat_datang`, karena ping dari sambungan yang belum diterima ditutup dengan 4002.

- Semua hitungan waktu berpatokan pada `waktuServer`. Klien menaksir selisih jam dari median lima `pong` terakhir.
- Bila sambungan putus, klien mencoba lagi dengan jeda 0,5, 1, 2, 4, lalu 8 detik (paling lama 10 detik), sambil menampilkan "Menyambung ulang…".
- `token` acak 256 bit (32 byte, 43 karakter base64url; ditetapkan JS-02) disimpan di `sessionStorage` tab itu. Server menyimpan hash token dan seluruh status pemain selama ruang belum ditutup.
- Avatar pemain yang terputus lebih dari 10 detik tampil pucat bagi pemain lain dan di layar kelas.
- Layar kelas yang tertutup tidak menghentikan ronde. Guru membuka lagi layar kelas dari konsol (tiket baru).
- Klien meminta *Screen Wake Lock* saat ronde dimulai (bila didukung), agar HP tidak terkunci di tengah ronde (JFR-14).

### 6.9 Urutan menjawab kejadian

```mermaid
sequenceDiagram
  participant P as Layar pemain
  participant R as Ruang (Durable Object)
  participant D as D1
  P->>R: periksa(kejadianId)
  R-->>P: kejadian_terbuka(situasi, opsi Langkah 1 teracak)
  P->>R: kunci_1(opsiId)
  R-->>P: hasil_1(benar, umpan balik, opsi Langkah 2 teracak)
  P->>R: kunci_2(opsiId)
  R-->>P: hasil_2(tingkat, poin, kartu dampak)
  R-->>P: pribadi(skor, peringkat)
  R->>D: kiriman berkala (idempoten)
```

Sejak JS-08, dialog yang ditutup sesudah Langkah 1 dikunci dibuka lagi di Langkah 2 (KT-13): server mengirim `kejadian_terbuka` dengan `langkah` 2, lalu mengulang `hasil_1`. Kartu dampak tetap terbuka sampai pemain mengirim `tutup_dialog`.

## 7. Siklus ruang

```mermaid
stateDiagram-v2
  [*] --> lobi: ruang dibuat
  lobi --> hitung_mundur: MULAI
  hitung_mundur --> main: sesudah 3 detik
  main --> jeda: JEDA
  jeda --> main: LANJUT
  main --> selesai: waktu habis atau AKHIRI
  jeda --> selesai: AKHIRI
  selesai --> pembahasan: PEMBAHASAN
  pembahasan --> ditutup: TUTUP
  selesai --> ditutup: TUTUP
  ditutup --> [*]
```

- **Pembuatan:** `POST /api/ruang` memeriksa izin, memilih versi terbit setiap kejadian di paket (semua rujukannya harus terverifikasi, kecuali ruang uji), membuat kode, membuat baris `ruang` di D1, lalu memanggil Durable Object baru dengan salinan isi, pengaturan, dan benih.
- **Penempatan kejadian:** setiap kejadian diberi satu titik dari titik-titik zonanya dengan pengacakan berbenih, atau dua titik berbeda di ruang dengan batas pemain lebih dari 50 (JS-08; keputusan Gerbang 1 JS-03, usulan 11a). Satu titik tidak dipakai dua kejadian.
- **Lobi dan jeda:** tanpa pengatur waktu berkala, sehingga Durable Object boleh beristirahat (*hibernate*). Sejak JS-07 (Permintaan C-10), pemain boleh berjalan di halaman lobi selama `lobi` dan `hitung_mundur`, dengan sel gerbang lobi diperlakukan padat; `dunia` dikirim mengikuti `gerak` yang masuk (sejak JS-15 paling sering setiap 300 ms dengan kerangka penuh setiap 3 detik; laporan berhenti paling cepat 100 ms sesudah kiriman terakhir, dan yang tertahan ikut terkirim saat `ping` berikutnya), jadi ruang tetap bisa beristirahat saat semua pemain diam. Sambungan memakai WebSocket Hibernation API; identitas sambungan disimpan dengan `serializeAttachment`. Kiriman ke D1 memakai pengatur waktu 30 detik hanya selama antreannya berisi, sehingga ruang tetap bisa beristirahat sesudahnya (JS-03).
- **Main:** pengatur waktu 100 ms menyusun dan mengirim `dunia` dan `pribadi`; sejak JS-10 juga `dunia_kelas` setiap putaran ke-5, serta `papan` dan `kemajuan` setiap putaran ke-10 bila berubah. Alarm dipasang pada `berakhirPada`.
- **Jeda:** jam berhenti; `berakhirPada` digeser sebesar lama jeda saat dilanjutkan.
- **Selesai:** peringkat akhir dihitung, `selesai` dengan rekap pribadi dikirim ke setiap pemain, baris peserta akhir dan seluruh `kiriman` dikirim ke D1, dan `ringkasan_json` ditulis dengan `pemakaian` dan `hasil` (JS-11). Bila pemain dikeluarkan atau baru memilih nama saat `selesai` atau `pembahasan`, peringkat akhir dihitung ulang, `papan`, `kemajuan`, dan `selesai` dikirim lagi, dan baris peserta diantrekan lagi (JS-11, P-13).
- **Ditutup di tengah ronde (JS-11, P-12):** tutup otomatis, penghapusan paksa, dan berhenti paksa dari `main` atau `jeda` lebih dulu menutup semua dialog, menghitung peringkat akhir, dan mengantrekan baris peserta, tanpa `selesai`. Ruang yang ditutup dari `lobi` atau `hitung_mundur` tidak dimainkan dan tidak punya hasil.
- **Ditutup otomatis:** 3 jam tanpa sambungan apa pun, atau 6 jam sejak dibuat. Penyimpanan Durable Object dihapus 24 jam sesudah ditutup, setelah kiriman ke D1 dipastikan lengkap.
- **Penghapusan sesudah masa simpan (JS-14):** pemicu harian menghapus paling banyak 50 ruang berstatus `ditutup` yang dibuat lebih dari 365 hari lalu, beserta peserta dan jawabannya, dengan log audit `ruang.hapus_otomatis` tanpa nama pemain.
- **Sejak JS-03:** siklus ini dijalankan inti ruang. Sejak JS-10, pesan layar kelas sampai ke ruang lewat rute `/ws/kelas/` bertiket, dan konsol mengelola ruang lewat rute internal `kelola`. Ruang di `lobi` juga bisa ditutup, dan pesan `pembahasan` mengubah status `selesai` menjadi `pembahasan` sambil menjawab `data_pembahasan`. Ruang coba, kait `kelas`, dan kedua alur kerjanya dipensiunkan; kait uji lokal pindah ke `/api/uji/ruang/{KODE}/…`.
- **Pengaman biaya (JS-22):** alarm paling cepat 1 detik dari sekarang; tenggat yang sama lewat lima kali berturut-turut digeser 60 detik; anggaran 200 alarm per ruang; kiriman ke D1 dicoba ulang dengan jeda sampai 60 menit dan berhenti sesudah 24 jam; penyimpanan dihapus paling lambat 7 hari sesudah ruang dibuat; `getAlarm()` dibaca sesudah bangun. "Berhenti paksa" (anggaran habis atau `DARURAT`) menutup ruang, mengirim antrean sekali, lalu menghapus alarm dan seluruh penyimpanan. Durable Object menghitung pemakaian ronde dan menulisnya ke `ruang.ringkasan_json` saat ruang ditutup.
- **Ruang uji dari konsol (JS-08, JS-10):** ruang uji membaca paket dari D1 lingkungannya dengan versi `kerja` setiap kejadian (lalu versi terbit bila tidak ada versi kerja), mengisi `ruang.paket_id`, lalu menyalin isi dan teks rujukannya ke Durable Object. Ruang biasa hanya boleh bila setiap kejadian paket terbit dengan semua rujukannya terverifikasi. Sebelum JS-10, ruang coba JS-03 memakai jalur yang sama.
- **Sesi latihan sendiri (JS-28, P-20 sampai P-38):** dibuat oleh `POST /api/publik/latihan/{KODE}/mulai` sesudah sisipan atomik baris `latihan_sesi` (batas kode, batas harian lingkungan, dan batas serentak sekaligus), tanpa baris `ruang`. `halo` pertama membuat satu-satunya pemain dengan avatar dari data ruang, lalu `lobi` → `hitung_mundur` → `main` langsung. Pemain menjeda dan melanjutkan sendiri; sambungan yang putus selama `main` menjeda ruang; total jeda paling lama 5 menit, lalu ronde berakhir. Ronde berakhir karena waktu, pemain, atau jeda habis, dengan `selesai` berisi rekap latihan dan tanpa kiriman `peserta` atau `jawaban` ke D1. Ruang ditutup 5 menit sesudah `selesai`, 2 menit sesudah dibuat bila belum ada `halo`, atau saat masa hidup (dibuat + 2 menit + lama latihan + 10 menit) habis; tutup otomatis 3 dan 6 jam tidak dipakai. Sesudah ditutup, baris akhir `latihan_sesi` dikirim lewat antrean JS-22, lalu penyimpanan dihapus. Layar kelas dan aksi kelola tidak tersedia.
- **Satu alarm:** inti ruang menghitung tenggat terdekat dari semua jadwal (hitung mundur, akhir ronde, tutup otomatis, hapus penyimpanan, dan kiriman yang gagal), lalu pembungkus memasang alarm itu.

## 8. Aturan permainan di server

### 8.1 Inti ruang murni

`server/jejak-setara/src/ruang/inti-ruang.ts` berisi kelas tanpa API Workers. Ia menerima pesan, jam, dan pembangkit acak dari luar, lalu mengembalikan daftar pesan keluar dan perubahan penyimpanan. `RuangJejak.ts` hanya menyambungkannya dengan WebSocket, SQLite Durable Object, alarm, dan D1. Fungsi hitungan (skor, peringkat, skill, masa) ada di `app/jejak-setara/inti/aturan.ts` dan dipakai juga oleh klien untuk tampilan.

### 8.2 Gerak

- Kecepatan dasar 72 piksel logis per detik; ×1,6 (115,2) saat Lari cepat aktif. Diagonal dinormalisasi. Sejak JS-09, server memeriksa laporan dengan kecepatan lari sampai 500 ms sesudah masa aktif Lari cepat berakhir (`lariBerlaku`, `TOLERANSI_LARI_MS`), agar laporan yang terlambat di jaringan buruk tidak ditolak; layar pemain mulai berlari saat `pribadi` dengan `aktifSampai.lari` tiba.
- Untuk setiap `gerak`, server menghitung jarak dari posisi terakhir yang diterima. Batasnya: kecepatan saat itu × selang waktu × 1,25 + 4 piksel.
- Posisi juga ditolak bila berada di sel padat peta, di luar peta, atau tidak bisa dicapai tanpa menembus sel padat (garis lurus, X lalu Y, atau Y lalu X; ditetapkan JS-02), atau saat status bukan `lobi`, `hitung_mundur`, atau `main`, atau saat dialog terbuka. Di `lobi` dan `hitung_mundur`, pemeriksaan memakai grid lobi, yaitu grid peta dengan semua sel `gerbangLobi` padat (`tutupGerbang`, JS-07).
- Posisi yang ditolak tidak dipakai; server mengirim `koreksi` dengan posisi terakhir yang sah, dan klien langsung berpindah ke sana.
- Hitungan tabrakan memakai `inti/gerak.ts` dan grid tabrakan yang sama dengan klien. Server memakai `kampung.json` yang diimpor saat build; di lingkup modul Worker hanya lapisan `tabrakan`, `titikMuncul`, dan `gerbangLobi` yang diurai, sedangkan pemeriksaan penuh `bacaPeta` dijalankan uji (JS-07).
- Posisi awal pemain (titik muncul menurut urutan bergabung) dan posisi sesudah sambung ulang dikirim lewat `koreksi` dengan `seq` gerak terakhir yang diterima, paling kecil 0 (JS-07).
- Pemeriksaan jarak memakai **anggaran jarak** yang terkumpul (spesifikasi JS-07, P-52): anggaran bertambah kecepatan × 1,25 per detik sejak laporan diterima terakhir, paling banyak setengah detik berjalan (45 piksel pada kecepatan 72); laporan diterima bila jaraknya ≤ anggaran + 4 dan jalurnya bebas, lalu anggaran berkurang sejauh jaraknya. Dipakai sejak Build JS-07, karena uji jaringan lokal (latensi 80 ms, jitter eksponensial rata-rata 40 ms) menunjukkan 16,25% `gerak` jujur ditolak dengan batas per selang JS-02; dengan anggaran, 0 dari 14.512 laporan ditolak.
- **Pindah halte (JS-18):** sesudah Angkot diterima, server menaruh pemain di titik kaki halte tujuan (16x + 8, 16y + 12), mengatur anggaran jarak ke 0 dan waktu gerak terakhir ke sekarang, lalu mengirim `koreksi`. Laporan gerak lama dari halte asal ditolak dan dijawab `koreksi` ke halte tujuan, dan perpindahan tidak mengambil kotak.

### 8.3 Kejadian

- **Posisi kejadian tidak dikirim di awal.** Klien hanya tahu titik-titik calon dari peta, bukan titik yang dipakai ruang itu. Server menganggap kejadian terlihat bila titiknya masuk kotak pandangan 320 × 180 yang berpusat di posisi pemain (dijepit ke tepi peta), lalu mengirim `kejadian_terlihat` sekali. Dengan begitu, klien yang diubah pun tidak bisa membaca semua lokasi kejadian.
- `periksa` diterima bila kejadian ada di ruang, belum `selesai` untuk pemain itu, tidak ada dialog lain yang terbuka, dan jarak pemain ke titik ≤ 24 + 8 piksel (1,5 ubin ditambah toleransi).
- Urutan opsi diacak per pemain per kejadian dengan benih (benih ruang, id pemain, id kejadian), lalu disimpan agar statistik bisa memetakan pilihan ke opsi aslinya.
- Id opsi yang dikirim ke pemain adalah id acak per pemain, bukan id asli, sehingga id tidak membocorkan jawaban yang benar.
- Langkah 1 dan Langkah 2 hanya bisa dikunci sekali. Pesan kunci kedua diabaikan.
- Waktu `dibuka_pada`, `langkah1_pada`, dan `langkah2_pada` dicatat dengan jam server.
- Sejak JS-08: keterlihatan diperiksa hanya di status `main`, pada setiap putaran 100 ms. `kejadian_terlihat` dikirim sekali per pemain per titik aktif, dicatat di tabel `terlihat`, dan dikirim ulang sesudah sambung ulang.
- Satu dialog terbuka per pemain. Selama dialog terbuka, `gerak` pemain itu ditolak (alasan `dialog`), dan butir `dunia`-nya bertanda `dialog`. Selama `jeda`, `periksa` dan kunci diabaikan; saat ronde selesai, semua dialog ditutup dan langkah yang belum dikunci tidak dihitung.
- Bila dialog ditutup sesudah Langkah 1 dikunci, pemeriksaan berikutnya membuka Langkah 2 (KT-13, dijawab di Gerbang 1 JS-08).
- `periksa` yang ditolak karena jarak dijawab `galat BUKAN_JANGKAUAN` dan `koreksi`. Klien menganggap kejadian dalam jangkauan pada 24 piksel logis, di bawah batas server 32.
- Urutan dan id pilihan per pemain dibuat dari pembangkit berbenih (benih ruang, id pemain, kode kejadian), dan id unik di setiap kejadian. Benih ruang tidak pernah dikirim ke klien.
- Sejak JS-27 (P-39 sampai P-41): Dua pilihan dan Pilih kalimat tidak diacak. Ketujuh id lama tetap diambil pertama dari pembangkit berbenih, dan Langkah 1 bentuk itu memakai id pertama dari keempat id Langkah 1, sehingga Pilih satu menghasilkan urutan dan id yang sama persis dengan v1.2. `kunci_1` diterima hanya dengan id milik pemain untuk kejadian itu. `jawaban.langkah1_opsi` tetap berisi id asli (`1b`) untuk ketiga bentuk, tanpa migrasi D1. Sejak JS-27b, Pilih beberapa dan Kelompokkan diacak seperti Pilih satu; `kunci_1` membawa `pilihanIds` (id unik milik pemain, `opsiId` = yang pertama) atau `kelompokIsi` (keempat pernyataan), dan `langkah1_opsi` menyimpan jawaban ringkas berisi id asli menurut urutan isi: `1a,1c` atau `1a:0,1b:1,1c:0,1d:1` (`uraiJawaban1`). Sejak JS-27c, Urutkan diacak seperti Pilih satu dan menyimpan id langkah menurut urutan jawaban (`1c,1a,1b,1d`); Pasangkan mengacak butir kiri dan butir kanan terpisah (benih `"1"` dan `"1k"`), mengambil tiga id tambahan sesudah ketujuh id lama, menyimpan `urutanKanan` dan `idKanan` di `urutan_json` Durable Object dan `langkah1Kanan` di `urutan_opsi_json` D1, dan `langkah1_opsi` berisi `1a:1f,1b:1e,1c:1h`. Sejak JS-27d, Susun kata mengacak 4–6 kepingan dengan benih `"1"`; empat kepingan memakai id yang sama dengan Pilih satu, dan kepingan kelima dan keenam mengambil id sesudah ketujuh id lama. `langkah1_opsi` berisi id kepingan menurut urutan jawaban (`1c,1a,1b,1d`).

### 8.4 Skor dan peringkat

```ts
// app/jejak-setara/inti/aturan.ts
export const POIN = { langkah1Benar: 40, tepat: 60, kurang: 25, berisiko: 0 } as const;

export function bandingkanPeringkat(a: DataPeringkat, b: DataPeringkat): number {   // DataPeringkat = bagian PemainRingkas
  return (b.skor - a.skor)                        // 1) skor lebih tinggi
      || (a.waktuSkorMs - b.waktuSkorMs)          // 2) lebih dulu mencapai skor itu
      || (b.langkah1Benar - a.langkah1Benar)      // 3) lebih banyak Langkah 1 benar
      || (a.urutanGabung - b.urutanGabung);       // 4) lebih dulu bergabung
}
```

- `waktuSkorMs` adalah waktu ronde (tanpa lama jeda) saat skor terakhir bertambah.
- Sejak JS-27 (P-13 sampai P-15): `poinLangkah1(langkah1, jawaban)` menghitung poin Langkah 1 per bentuk (Pilih satu, Dua pilihan, dan Pilih kalimat: 40 bila pilihan benar; Pilih beberapa: 40 × (b × nK − k × nB) ÷ (nB × nK), paling kecil 0, dibulatkan ke bawah ke kelipatan 5; Kelompokkan: 10 per pernyataan yang benar; Urutkan: 40 × pasangan langkah yang urutannya benar ÷ 6; Pasangkan: 40 × butir kiri yang benar ÷ 3; keduanya dibulatkan ke bawah ke kelipatan 5; Susun kata: 40 bila sama dengan salah satu susunan benar). `rincianLangkah1` dan `barisLangkah1` (`inti/aturan.ts`) menyusun rincian `hasil_1`, baris rekap, dan rincian pemain dari jawaban ringkas yang sama, juga untuk pratinjau konsol. "Langkah 1 benar" berarti poin Langkah 1 = 40 (`langkah1Tepat`). Server menyimpan poin Langkah 1 di `poin` jawaban saat Langkah 1 dikunci dan menambahkan poin tingkat saat Langkah 2 dikunci, dan waktu skor bertambah saat Langkah 1 dikunci dengan poin lebih dari 0.
- Peringkat dihitung ulang setiap skor berubah. Pemain menerima peringkatnya sendiri; layar kelas menerima seluruh daftar.
- Sejak JS-08: `pribadi` dikirim langsung kepada pemain yang skornya berubah, dan kepada pemain lain yang peringkatnya berubah paling sering sekali per 2 detik. Layar pemain menampilkan "#–" selama skornya 0 (keputusan Gerbang 1 JS-08).

### 8.5 Skill dan kotak

- Muatan, lama, dan jeda pemakaian mengikuti PRD bagian 8.5 dan disimpan sebagai konstanta di `inti/aturan.ts`. Sejak JS-09, Lari cepat dan Kompas tidak bisa dipakai lagi selama masih aktif (`bolehPakaiSkill`), dan skill hanya bisa dipakai di status `main`.
- Aturan skill ruang ada di `server/jejak-setara/src/ruang/skill-ruang.ts` (murni). Semua waktu skill dan kotak disimpan dalam waktu ronde (milidetik tanpa lama jeda), sehingga jeda menggeser semuanya tanpa menulis ulang baris; pesan mengubahnya ke jam server dengan `mulaiPada + jedaMs + t`.
- Kotak diambil dari laporan `gerak` yang diterima di status `main`: ruas dari posisi sah sebelumnya ke posisi baru lewat paling jauh 12 piksel dari pusat ubin kotak (`kotakDilewati`), kotak sudah muncul lagi untuk pemain itu (90 detik), skillnya aktif di ruang, dan muatannya kurang dari 2. Satu ruas bisa mengambil dua kotak. `ambil_kotak` diabaikan, dan gerak yang ditolak, `koreksi`, serta kait uji `pindahkan` tidak mengambil kotak.
- Kompas: sasaran adalah titik aktif dengan jarak lurus terkecil dari posisi pemain ke pusat titik, di antara semua titik aktif kejadian yang belum selesai bagi pemain itu, termasuk yang belum terlihat dan kedua titik di ruang lebih dari 50 pemain (`sasaranKompas`); seri diputus kode kejadian, lalu id titik. Kompas berakhir saat waktunya habis (tanpa pesan) atau saat pemain tiba dalam 32 piksel dari sasaran, yang diperiksa di setiap putaran 100 ms (`kompasTiba`). Bila kejadian sasaran dijawab di titik lain, server memilih sasaran baru dengan akhir masa aktif yang sama. Tanpa kejadian yang belum selesai, pemakaian ditolak tanpa mengurangi muatan dan dijawab `pemberitahuan kompas_tanpa_sasaran`. Klien menggambar panahnya di tepi kotak aman pandangan.
- Petunjuk: hanya di Langkah 1 dialog yang terbuka, sekali per kejadian. Sejak JS-27: Pilih kalimat mencoret satu kalimat keliru dengan cara yang sama, dan Dua pilihan hanya mengirim kalimat petunjuk (tabel `petunjuk` menyimpan teks kosong). Pilih beberapa juga menyimpan teks kosong dan mengirim `jumlahBenar`. Kelompokkan memilih satu pernyataan acak berbenih, menyimpan `{id asli}:{kelompok benar}`, mengirimnya sebagai `tetap`, dan menerapkannya pada `kunci_1` sebelum menilai. Urutkan menyimpan `{langkah pertama}:1` dan menempatkan langkah itu di nomor 1 sebelum menilai; Pasangkan menyimpan id butir kanan yang tidak berpasangan, dan `kunci_1` yang memakainya ditolak. Susun kata menyimpan `{kepingan pertama susunan benar pertama}:1` dan menempatkan kepingan itu di awal sebelum menilai. Server memilih satu dari tiga pilihan keliru dengan pembangkit berbenih (benih ruang, id pemain, kode kejadian, dan label `petunjuk`), menyimpannya di tabel `petunjuk`, mengirim kalimat petunjuk dan id pilihan milik pemain, lalu mengantrekan ulang baris jawaban dengan `petunjuk_dipakai` 1.
- +1 Kompas: saat Langkah 2 dikunci dengan tingkat `tepat`, Kompas aktif di ruang, dan muatan Kompas kurang dari 2, muatan bertambah 1. Pemain menerima `hasil_2`, lalu `pemberitahuan kompas_tepat`, lalu `pribadi`.
- Pemakaian yang ditolak tidak dijawab, kecuali Kompas tanpa sasaran, agar pesan berulang tidak memperbesar lalu lintas keluar.
- Teropong (JS-18): selama 30 detik waktu ronde, di setiap putaran 100 ms, titik aktif kejadian yang belum selesai dan belum terlihat dalam 192 piksel (12 ubin) dari titik kaki pemain dicatat lewat jalur keterlihatan bagian 8.3 (`dalamTeropong`). Teropong berakhir hanya karena waktu.
- Angkot (JS-18): diterima bila pemain paling jauh 32 piksel dari pusat ubin halte asal (`halteDekat`), `halteId` adalah halte lain, dan tidak ada dialog. Server mengurangi muatan, memindahkan pemain (bagian 8.2), lalu mengirim `koreksi`, `pribadi`, dan `pemberitahuan angkot_tiba`.
- Sejak JS-18 peta memuat 31 kotak: tiga kotak teropong di Z6 dan satu kotak karcis di dekat setiap halte, sehingga `kotakMenunggu` paling banyak 31 butir.

### 8.6 Penyimpanan dan kiriman ke D1

- Setiap perubahan penting (bergabung, jawaban, skor) ditulis lebih dulu ke SQLite Durable Object, lalu dimasukkan ke `kiriman`. Posisi pemain tidak ditulis pada setiap `gerak` (bagian 13.4); posisi disimpan saat pemain terputus dan bersama kiriman berkala.
- Selama antrean berisi, setiap 30 detik (pengatur waktu, bukan alarm), dan saat ronde selesai, `kiriman` dikirim ke D1 dalam satu *batch* dengan `INSERT … ON CONFLICT DO UPDATE` berdasarkan id, sehingga pengiriman ulang aman.
- Bila D1 gagal, kiriman dicoba lagi lewat alarm dengan jeda yang makin panjang, dan ruang tidak ditutup sebelum kiriman habis.
- Sejak JS-08, antrean memakai tabel `antrean` berkunci `jenis:id`. Perubahan baris yang sama (misalnya satu jawaban yang dibuka lalu dikunci dua kali) memperbarui satu baris antrean, dan baris dihapus sesudah terkirim hanya bila versinya belum berubah. Urutan kirim: `ruang`, lalu `peserta`, lalu `jawaban`, agar kunci asing D1 terpenuhi. Skor pemain dihitung ulang dari tabel `jawaban` saat ruang dipulihkan, sehingga baris `pemain` tidak ditulis karena skor.
- Sejak JS-11, baris peserta membawa `dikeluarkan`, dan keadaan langsung untuk konsol (`GET https://ruang/kelola`) memuat `kirimanTertunda`, yang benar selama antrean berisi. Baris `ruang` dari Durable Object hanya memperbarui (`UPDATE`), sehingga kiriman yang tertunda tidak bisa menghidupkan lagi ruang yang datanya sudah dihapus admin; sisipan `peserta` dan `jawaban` untuk ruang itu gagal karena kunci asing.

## 9. Klien pemain

- **Loop:** `requestAnimationFrame`; gerak pemain sendiri dihitung dengan langkah tetap 60 Hz memakai `inti/gerak.ts` (langsung terasa tanpa menunggu server).
- **Pemain lain:** digambar di belakang waktu server dengan tunda yang menyesuaikan jaringan: 100 ms ditambah dua kali jitter terukur, dijepit 120–250 ms, dengan interpolasi di antara dua butir dan penerusan paling lama 100 ms (JS-07). Sejak JS-15, di lobi dan hitung mundur tunda itu paling sedikit 320 ms, mengikuti jarak kiriman lobi 300 ms (D-5 a). Di status `main`, pemain lain yang tidak muncul di `dunia` selama 2,5 detik disembunyikan; di lobi tidak. Sejak JS-18, butir yang melompat lebih jauh daripada yang mungkin dengan Lari cepat dan anggaran jarak (`melompat`) mengosongkan penyangga pemain itu, sehingga pemain yang pindah halte tidak meluncur.
- **Kanvas:** ukuran *backing store* = 320 × k dan 180 × k piksel perangkat dengan k bilangan bulat terbesar yang muat, boleh terpotong paling banyak 2 piksel logis per sisi (Design System bagian 3.2). Dunia digambar di kanvas logis 320 × 180, lalu diperbesar sekali tanpa penghalusan (JS-07). Peta digambar dari potongan 256 × 256 yang disiapkan di kanvas luar layar per masa. Peta sekitar 160 × 100 ubin berarti sekitar 70 potongan per masa (sekitar 17,5 MB memori gambar bila semuanya disiapkan), jadi hanya potongan di sekitar kamera yang disiapkan dan yang jauh dilepas (JS-07). Setiap potongan punya lapis bawah (tanah, tumpang, bayangan, bagian bawah objek) dan lapis atas (bagian atas objek, dipakai bersama semua masa); paling banyak 16 potongan disimpan, dan potongan untuk masa berikutnya disiapkan mulai 10 detik sebelum masa berganti. Potongan cincin dan potongan masa berikutnya disiapkan bertahap, satu irisan (4 baris ubin, objek bawah, atau objek atas) per bingkai, agar tidak ada bingkai yang tersendat; potongan yang terlihat disiapkan utuh (Build JS-07).
- **Langit sehari:** kemajuan dihitung dari sisa waktu (`berakhirPada` dikurangi jam server, atau dikurangi `jedaSejak` saat jeda) dibagi durasi ronde, sehingga sama di setiap perangkat; tambah waktu memundurkan langit (JS-07).
- **Urutan gambar:** lapisan Design System bagian 7; tokoh diurutkan menurut y kaki; siluet pemain sendiri digambar di atas objek atas.
- **Warna tas:** saat memuat, setiap strip avatar disalin untuk warna tas yang dipakai, dengan mengganti warna kunci `sun` dan `mango` serentak memakai pasangan Design System bagian 8 (JS-07).
- **Peta mini dan peta besar (JS-23):** gambar medan dari kelompok `PETA` (bagian 11.2). Peta mini memakai `medan2` di rasio layar 2 ke atas dan `medan1` di bawahnya, diubah ukurannya sekali ke kanvas simpanan; peta besar memakai `medan4`. Semuanya digambar tanpa penghalusan, dimuat sejak layar dunia terpasang, dan memakai warna zona sebagai cadangan selama gambar belum siap. Sejak JS-18, kedua peta menggambar lingkaran Teropong (jari-jari 12 ubin) selama Teropong aktif, dan peta besar punya mode "Pilih halte tujuan" untuk Angkot.
- **Input:** keyboard (`keydown`/`keyup` dengan peta tombol), joystick sentuh (*pointer events*, satu penunjuk di separuh kiri), dan tombol HTML untuk Periksa serta skill.
- **Aturan ketukan tombol HUD (JS-24):** peramban hanya membuat `click` untuk ketukan satu jari, jadi tombol HUD tidak menunggu klik untuk sentuhan. `pemain/tekanHud.ts` mencatat jari (`pointerType` `touch`) yang menekan tombol. Bila jari itu diangkat di dalam kotak tombol yang diperluas 8 px, aksinya berjalan saat `touchend` jari itu, dan `touchend` dicegah, sehingga tidak ada klik atau peristiwa tetikus pengganti. Pendengar `touchend` dipasang langsung di tombol dan tidak dilepas, karena peramban tetap mengirim `touchend` ke tombol yang sudah hilang dari halaman. Peramban tanpa Touch Events menjalankan aksi lewat penjadwal cadangan pada giliran berikutnya. Tombol mengabaikan klik berjenis `touch` dan klik yang tiba kurang dari 800 ms sesudah aksi sentuh, sedangkan tetikus, papan ketik, dan pena memakai klik. Joystick yang dipegang berakhir lewat `Masukan.hentiJoystick()` saat lapisan menutupi dunia atau saat `resize`, `orientationchange`, dan `fullscreenchange`. Layar penuh memakai satu cara masuk di `pemain/layarPenuh.ts`.
- **HUD dan dialog:** komponen React di atas kanvas. Dialog dibuka dari `kejadian_terbuka` dan memakai komponen `bersama/` yang juga dipakai pratinjau konsol.
- **Label nama:** kanvas lapisan kedua dengan resolusi perangkat, agar teks tajam; paling banyak 8 label; huruf 13 px atau 17 px CSS menurut pengaturan (JS-14).
- **Pramuat:** aset pemain dimuat sebelum tombol "Masuk" aktif; lembar ubin masa berikutnya dimuat di latar belakang.
- **Tanpa penyimpanan lain:** hanya `token` dan, sejak JS-14, pengaturan pemain (`jejak:pengaturan`) di `sessionStorage` tab itu.
- **Beranda dan latihan (JS-28b, T-1):** `/` tanpa `?kode=` atau `?latihan=` membuka beranda (`pemain/Beranda.tsx`) dengan latar potret dunia: kanvas 320 × 180 yang digambar sekali oleh `mesin.potret()` (ubin pagi, objek, dan gerbang tertutup di sekitar halaman sekolah) sesudah aset siap. Layar latihan, alur sebelum bermain, dan dialog Cara bermain adalah potongan dinamis (`LayarLatihan`, `CaraBermain`) beserta teks (`teks-latihan.ts`, `teks-cara.ts`) dan gayanya. Sesi latihan memakai `/ws/latihan/{sesiId}` dan token di `sessionStorage` dengan kunci `jejak:token:latihan:{sesiId}`. Di laptop, `J` menjeda latihan dan `P` tetap membuka peta besar. Alamat Neraca Warga ditulis sekali di `tautan-neraca-warga.ts`, dan versi rilis di `inti/versi.ts` (`VERSI_RILIS`).
- **Suara (JS-14):** pemutar Web Audio dengan pola Sehari Setara (satu `GainNode` 60%); berkas WAV di `SUARA` baru diunduh saat pemain menyalakan suara, dan konteks dibuat pada ketukan itu.
- **Kejadian (JS-08):** penanda, tokoh, dan properti digambar di titik yang sudah terlihat. Tokoh dan properti `setTokoh` ditata otomatis di ruang 3 × 3 sekitar titik dan bisa dilewati. Tombol Periksa tampil di perangkat sentuh, dan ajakan `E` di laptop. Dialog memakai komponen `bersama/` dengan mode ringkas bila tinggi area dialog kurang dari 560 px CSS. Angka fps tampil bila alamat diakhiri `#fps`.

## 10. Konsol admin dan layar kelas

### 10.1 Rute konsol

Satu halaman di `/admin/` dengan rute *hash*: `#/dasbor`, `#/ruang` (tab Berjalan), `#/ruang/riwayat` (tab Riwayat, JS-11), `#/statistik` (JS-13), `#/ruang/{id}` (detail; bagian hasil untuk ruang `selesai`, `pembahasan`, dan `ditutup` sejak JS-11), `#/kelas/{id}` (layar kelas, dibuka di tab baru), `#/kejadian`, `#/kejadian/{id}`, `#/paket`, `#/rujukan`, `#/statistik`, `#/akun`, `#/sandi` (ganti sandi; JS-04), `#/pengaturan`, `#/log`, dan `#/masuk`. Router kecil ditulis sendiri, tanpa dependensi baru. Menu hanya memuat halaman yang sudah dibangun, dan rute yang belum ada dialihkan ke `#/dasbor` (JS-04).

### 10.2 API

Semua API memakai JSON. Galat berbentuk `{ "galat": { "kode": "...", "pesan": "..." } }`. Daftar memakai `?batas=` dan `?mulai=`.

| Metode dan jalur | Fungsi | Izin |
|---|---|---|
| `POST /api/masuk` · `POST /api/keluar` · `GET /api/saya` | Masuk, keluar, akun saat ini. `GET /api/saya` selalu menjawab 200 dengan `masuk` benar atau salah (JS-04) | Umum · umum · umum |
| `POST /api/sandi` | Ganti sandi sendiri | Masuk |
| `GET` · `POST /api/akun`; `PATCH /api/akun/{id}` | Daftar, buat, ubah, nonaktifkan, atur ulang sandi | Admin |
| `GET /api/dasbor` | Isi dasbor: jumlah rujukan yang belum diverifikasi (JS-04), ruang yang sedang berjalan (JS-10), serta kejadian Siap tinjau untuk admin, lima sesi terakhir, dan ringkasan 30 hari dari `ruang.ringkasan_json` (JS-13, P-24 sampai P-26); tidak membaca tabel `jawaban`. Sejak JS-25 setiap sesi memuat `durasiMenit`, ringkasan memuat `sesiPendek`, dan `rataSkor` ringkasan hanya dari ruang 10 menit atau lebih | Admin, guru |
| `POST /api/admin-awal` | Membuat atau memulihkan akun admin; hanya dengan kunci sekali pakai `KUNCI_ADMIN` (JS-04) | Alur kerja "Jejak: admin awal" |
| `GET` · `POST /api/kejadian`; `GET /api/kejadian/pilihan`; `GET /api/kejadian/{K-xx}`; `PUT /api/kejadian/{K-xx}/kerja` | Daftar, buat (kode diberikan saat simpan pertama), pilihan isian, detail, simpan versi kerja dengan penanda versi (JS-12) | Admin; guru untuk kejadian miliknya berstatus Draf atau Siap tinjau |
| `POST /api/kejadian/{K-xx}/aksi` | Ajukan, kembalikan, terbitkan, arsipkan, pulihkan, hapus (JS-12, P-14) | Menurut aksi: terbitkan, arsipkan, kembalikan, dan pulihkan hanya admin |
| `GET /api/kejadian/{K-xx}/versi/{nomor}` | Isi satu versi terbit | Admin, guru |
| `GET` · `POST /api/rujukan`; `PUT` · `DELETE /api/rujukan/{JR-xx}`; `POST /api/rujukan/{JR-xx}/verifikasi` | Pustaka rujukan; tambah (admin, guru), ubah dan hapus (admin), verifikasi (tanda Peninjau) (JS-12) | Lihat kolom isi |
| `GET` · `POST /api/paket`; `GET` · `PUT /api/paket/{id}` | Paket kejadian (JS-12) | Admin |
| `POST /api/ruang`; `GET /api/ruang`; `GET /api/ruang/{id}` | Buat, daftar ruang yang belum ditutup, detail | Admin, guru (miliknya) |
| `GET /api/ruang/riwayat` | Ruang yang sudah ditutup, dengan saringan `dari`, `sampai`, `label`, `guru` (admin), `batas`, dan `mulai` (JS-11); sejak JS-25 setiap ruang memuat `durasiMenit` (tidak ada atau tidak sah dianggap 15) | Admin, guru (miliknya) |
| `GET /api/ruang/{id}/hasil`; `GET /api/ruang/{id}/hasil/{pesertaId}` | Hasil ronde dan rincian jawaban satu pemain; 409 `HASIL_BELUM_ADA` sebelum ronde berakhir (JS-11) | Admin, guru (miliknya) |
| `DELETE /api/ruang/{id}` | Hapus data ruang yang sudah ditutup (409 `BELUM_DITUTUP` bila belum), dalam satu batch bersama log audit `ruang.hapus` (JS-11, D-3) | Admin |
| `POST /api/ruang/{id}/tiket` | Tiket layar kelas | Pemilik ruang, admin |
| `GET /api/ruang/{id}/ekspor?jenis=peserta\|jawaban` | CSV (bagian 10.8; JS-11) | Pemilik ruang, admin |
| `GET /api/statistik/kejadian` | Statistik per versi kejadian lintas ruang, dengan saringan `dari`, `sampai`, `label`, `guru` (admin), dan `paket` (JS-13, P-11 sampai P-15) | Admin (semua), guru (miliknya) |
| `GET /api/statistik/kelas` · `/siswa` | Statistik per kelas dan per siswa (JS-20; belum tersedia) | Admin (semua), guru (miliknya) |
| `GET` · `PUT /api/pengaturan` | Pengaturan umum | Admin |
| `GET /api/log` | Log audit | Admin |
| `GET /api/bank/ekspor`; `POST /api/bank/impor` | Ekspor dan impor JSON bank | Admin |
| `GET` · `POST /api/latihan`; `POST /api/latihan/{id}/cabut` | Daftar kode latihan dengan hitungan hari ini dan 7 hari (admin juga ringkasan 30 hari), buat, dan cabut (JS-28, P-2 sampai P-11) | Admin (semua), guru (miliknya); izin `latihan.kelola` |
| `GET /api/publik/latihan/{KODE}`; `POST /api/publik/latihan/{KODE}/mulai` | Periksa kode latihan; mulai sesi latihan (`Origin`, `BATAS_LATIHAN`, sisipan atomik; JS-28, P-13 sampai P-17) | Umum, dibatasi frekuensinya |
| `PUT /api/latihan/umum`; `POST /api/latihan/umum/matikan`; `GET /api/publik/latihan/umum`; `POST /api/publik/latihan/umum/mulai` | Latihan tanpa kode (JS-28 T-1, P-T10 sampai P-T18): menyalakan atau mengganti paket dan mematikan (log audit `latihan.umum_nyala`, `latihan.umum_paket`, `latihan.umum_mati` dengan id paket saja); periksa dan mulai tanpa kode dengan sisipan atomik yang juga memeriksa bagian tanpa kode. `GET /api/latihan` memuat `umum` (hitungan hanya untuk admin) | Konsol: admin, izin `latihan.umum`; publik: umum, dibatasi frekuensinya |
| `GET /api/publik/ruang/{KODE}` | Apakah kode ada, apakah mode nomor absen aktif, dan mode nama awal ruang (JS-14); dibaca dari D1 tanpa memanggil ruang (JS-03) | Umum, dibatasi frekuensinya |
| `GET /api/ruang/pilihan`; `POST /api/ruang/{id}/kelola` | Paket aktif untuk dialog ruang baru; kunci, buka kunci, keluarkan, dan tutup dari konsol (JS-10), kode masuk ulang (JS-16b; jawaban `kode` dan `berlakuSampai`, log audit `ruang.kode_masuk_ulang` tanpa kode), serta ganti nama dan ganti semua nama (JS-14) | Admin, guru (miliknya) |
| `/api/uji/ruang/{KODE}/statistik` · `/putuskan` · `/kejadian` · `/pindahkan` · `/pengaman` | Kait uji lokal (JS-07, JS-08); hanya di `lokal`, 404 di lingkungan lain. Pengganti kait ruang coba sejak JS-10 | Uji |
| `/api/uji/latihan/{sesiId}/statistik` · `/kejadian` · `/putuskan` · `/pindahkan` · `/tutup` | Kait uji lokal sesi latihan (JS-28a): seperti kait ruang, ditambah `tutup` yang menutup ruang latihan sekarang; hanya di `lokal`, 404 di lingkungan lain | Uji |
| `POST /api/uji/pembersihan` | Kait uji lokal: menjalankan penghapusan sesudah masa simpan dengan waktu yang diberikan (JS-14); hanya di `lokal`, 404 di lingkungan lain | Uji |

### 10.3 Autentikasi dan sesi

- **Hash sandi** (ditetapkan JS-04): sandi dinormalkan NFC, lalu di-hash PBKDF2-HMAC-SHA256 lewat WebCrypto dengan garam acak 16 byte, dan hasilnya di-HMAC-SHA256 dengan kunci tambahan `KUNCI_SANDI` (saran OWASP: kunci tambahan disimpan terpisah dari basis data). Iterasi disimpan per akun, dan hash baru memakai variabel Worker `ITERASI_SANDI`: 4.000 selama paket gratis, lalu 100.000 sesudah paket berbayar aktif. Cloudflare membatasi PBKDF2 pada 100.000 iterasi, walaupun `workerd` lokal menerima lebih (isu cloudflare/workerd #1346). Hash lama diperbarui saat pemiliknya berhasil masuk. Satu permintaan paling banyak menghitung dua hash (ganti sandi). Pengukuran penutupan JS-04 di lingkungan uji: permintaan hash yang sudah hangat memakai 1–6 ms CPU, sedangkan permintaan pertama di isolat yang baru dimulai bisa 10–23 ms, baik dengan 15.000 maupun 4.000 iterasi, jadi lonjakan itu bukan dari hash; semua permintaan berhasil (bagian 13.4). Nilai 4.000 dipertahankan selama paket gratis (keputusan pemilik proyek 14 Nov 2026). Akun yang iterasinya lebih besar dari target tetap bisa masuk (satu hash 15.000 iterasi diperkirakan sekitar 8 ms), dan hash-nya baru diganti saat sandi diganti atau diatur ulang. Pembandingan memakai waktu konstan. Argon2id lewat pustaka WASM memerlukan izin dependensi dan tidak muat dalam 10 ms.
- **Sandi:** 12 sampai 128 karakter dan tidak sama dengan email; sandi sementara wajib diganti saat masuk pertama. Sandi sementara akun guru dibuat server (16 karakter dari abjad kode ruang dalam empat kelompok) dan hanya tampil sekali (JS-04).
- **Pembatas percobaan:** 5 kali gagal dalam 15 menit per email, atau 20 kali per hash IP harian, mengunci percobaan selama 15 menit. Kunci pembatas berupa HMAC `KUNCI_IP` atas email, atau atas alamat IP dan tanggal UTC, sehingga alamat IP tidak tersimpan. Email tidak terdaftar dan akun nonaktif tetap melewati satu hash tiruan, dan pesan galatnya selalu sama ("Email atau sandi salah."), agar tidak membocorkan email mana yang terdaftar. Selama terkunci, Worker tidak menghitung hash dan menjawab "Terlalu banyak percobaan masuk. Tunggu 15 menit, lalu coba lagi." Ditambah pembatas Workers `BATAS_MASUK` per alamat (JS-04).
- **Sesi:** token acak 32 byte di cookie `__Host-jejak_sesi` dengan `HttpOnly`, `Secure`, `SameSite=Lax`, dan `Path=/`. D1 hanya menyimpan hash-nya. Sesi berakhir sesudah 8 jam tidak dipakai, dan paling lama 7 hari. Keluar dan ganti sandi menghapus sesi. Sejak JS-04: cookie tanpa masa berlaku, sehingga hilang saat peramban ditutup (spesifikasi JS-04, D-1); `terakhir_dipakai` ditulis paling sering sekali per 5 menit; ganti sandi menghapus semua sesi akun lalu membuat sesi baru untuk perangkat yang dipakai; menonaktifkan akun dan mengatur ulang sandi menghapus semua sesi akun itu.
- **CSRF:** permintaan yang mengubah data wajib membawa tajuk `X-Jejak: 1` dan `Origin` yang sama dengan domain sendiri.
- **Pemulihan admin:** alur kerja `jejak-admin-awal.yml` (bagian 15).

### 10.4 Izin

Matriks izin di PRD bagian 11.1 dijalankan di satu fungsi penjaga di `auth/izin.ts` yang dipanggil setiap rute API. JS-28 menambah `latihan.kelola` (admin dan guru) dan T-1 menambah `latihan.umum` (admin saja). Guru hanya bisa mengakses ruang miliknya. Setiap perubahan konten, akun, pengaturan, dan penghapusan data dicatat di `log_audit`. JS-04 mengisi aksi `dasbor.lihat` dan `sandi.sendiri` (admin dan guru) serta `akun.kelola` (admin), dan menulis log audit `admin_awal`, `akun.buat`, `akun.ubah`, `akun.atur_ulang_sandi`, dan `sandi.ganti` tanpa sandi, hash, token, atau alamat IP. Admin tidak bisa menurunkan peran, menonaktifkan, atau mengatur ulang sandi akunnya sendiri, dan sedikitnya satu admin aktif selalu ada. JS-11 menambah aksi `ruang.hapus` (admin saja, keputusan D-3 JS-11) dan log audit `ruang.hapus` berisi kode, label kelas, waktu dibuat, serta jumlah baris peserta dan jawaban yang dihapus, tanpa nama samaran.

### 10.5 Bank kejadian dan versi

- Kejadian baru mendapat kode berikutnya (`K-17`, `K-18`, …) dan satu versi `kerja`.
- **Simpan** memperbarui versi `kerja` sesudah validasi bagian 5.4.
- **Ajukan** mengubah status menjadi `tinjau`.
- **Terbitkan** (Admin) menyalin versi `kerja` menjadi versi `terbit` bernomor baru, bila validasi lulus dan semua rujukannya `terverifikasi`.
- **Arsipkan** mengeluarkan kejadian dari paket dan ruang baru. Kejadian yang pernah dipakai di ruang tidak bisa dihapus, hanya diarsipkan, agar statistik tetap utuh. Draf yang belum pernah terbit boleh dihapus.
- Bila teks sebuah rujukan diubah, statusnya kembali `belum`, dan kejadian yang memakainya tidak bisa dipakai untuk ruang baru sampai rujukan itu diverifikasi ulang.

### 10.6 Pustaka rujukan

- Setiap rujukan punya id `JR-xx`, teks, sumber JDIH, status, dan catatan. Kolom `kode_sehari` mencatat padanannya di `docs/sehari-setara/Verifikasi_Rujukan.md` (misalnya `R-03`) sebagai bantuan pemeriksa.
- Bank awal disemai dengan semua rujukan berstatus `belum`. **Agen dan skrip tidak pernah menyemai status `terverifikasi`.**
- Hanya akun bertanda Peninjau yang dapat menandai `terverifikasi`; nama dan tanggal dicatat otomatis.
- Bank awal disemai sekali per basis data: `semai.mjs` menulis penanda `semai_bank_awal` di tabel `pengaturan`, dan setiap pernyataan hanya berlaku selama penanda belum ada, sehingga semai ulang tidak menimpa suntingan konsol, tanda Terverifikasi, atau kejadian yang dihapus (JS-05).
- Id kejadian, versi `kerja`, dan paket bank awal berupa UUID versi 5 tetap, dihitung dari `DASAR_ID` di `semai.mjs` bersama kode kejadian atau nama paket (spesifikasi JS-05 P-40, D-6). `DASAR_ID` tidak boleh diubah sesudah semai pertama, karena data yang sudah disemai, ruang coba (Paket inti 16, JS-08), dan baris `jawaban` merujuk id itu.
- **Semai tambahan** (lanjutan JS-05, dikerjakan Sesi B; spesifikasi `JS-05-semai-tambahan.md`; Permintaan A-16, 22 November 2026): `server/jejak-setara/seed/bank-tambahan-1.json` (K-17 sampai K-40, JR-24 sampai JR-43, Paket lanjutan 24, dan Paket lengkap 40) disemai lewat langkah semai yang sama, sekali per basis data, dengan penanda `semai_tambahan_1`. Semai ini hanya berjalan sesudah bank awal disemai (penanda `semai_bank_awal` ada), dan tidak menulis apa pun bila salah satu kode K-17 sampai K-40, nomor JR-24 sampai JR-43, atau nama paket tambahannya sudah ada di basis data itu; penanda tidak dipasang, jadi deploy berikutnya mencoba lagi. Id memakai `DASAR_ID` yang sama, dengan nama `kejadian/K-xx`, `kejadian_versi/K-xx/1`, dan `paket/<nama>`. Rujukannya juga disemai berstatus `belum`. Server uji lokal (`server-lokal.mjs`) memasang `JEJAK_SEMAI_TANPA_TAMBAHAN=1`, sehingga D1 untuk uji server, uji ujung ke ujung, dan `sim:beban` hanya berisi bank awal; langkah semai di alur kerja dan `db:semai:lokal` tidak memasangnya (Permintaan A-18).
- **Semai tambahan kedua** (lanjutan JS-05, dikerjakan Sesi B; spesifikasi `JS-05-semai-tambahan-2.md`, Selesai 15 Desember 2026, commit `81f03b6`; Permintaan A-19): `server/jejak-setara/seed/bank-tambahan-2.json` (K-41 sampai K-56 dengan Langkah 1 berbentuk JS-27, JR-44 sampai JR-57, dan "Paket variasi 8") disemai lewat langkah semai yang sama, sekali per basis data, dengan penanda `semai_tambahan_2`. `semai.mjs` membaca daftar bank tambahan berurutan (`DAFTAR_TAMBAHAN`) dan menjalankan SQL bank awal, bank tambahan pertama, lalu bank tambahan kedua dalam satu berkas, sehingga basis data kosong mendapat ketiganya dalam satu kali jalan.
  - **Syarat urutan:** semai kedua hanya berjalan bila penanda `semai_bank_awal` dan `semai_tambahan_1` sudah ada di basis data itu. Bila salah satunya belum ada, tidak ada baris bank kedua yang ditulis, ringkasan alur kerja memuat peringatan berjudul "Semai tambahan kedua", dan deploy berikutnya mencoba lagi.
  - **Semua atau tidak sama sekali**, seperti semai tambahan pertama: izin sementara `semai_tambahan_2_izin` hanya ditulis bila penanda `semai_tambahan_2` belum ada, kedua penanda sebelumnya ada, dan basis data belum memuat satu pun dari K-41 sampai K-56, JR-44 sampai JR-57, atau "Paket variasi 8". Setiap sisipan hanya berlaku selama izin ada dan penanda belum ada; sesudahnya penanda ditulis (`{"versi":1,"rujukan":14,"kejadian":16,"paket":1}`) dan izin dihapus. Akibatnya bank kedua tidak pernah menulis sebagian, tidak menimpa suntingan konsol, dan tidak mengubah baris bank awal atau bank tambahan pertama. Semai yang terputus dilengkapi di jalan berikutnya, dan satu kode yang bentrok menunda ke-16 kejadian sampai baris itu dihapus.
  - Nilai yang ditulis sama dengan semai tambahan pertama: id dari `DASAR_ID` yang sama, kejadian berstatus `tinjau` (Siap tinjau) dengan satu versi `kerja`, rujukan berstatus `belum`, dan paket aktif. SQL bank awal dan bank tambahan pertama tidak berubah byte demi byte, dan `JEJAK_SEMAI_TANPA_TAMBAHAN=1` melewati kedua bank tambahan.
  - Di "Jejak: produksi", langkah "Semai bank" berjalan sesudah "Migrasi D1 produksi" dan sebelum "Deploy Worker produksi" (bagian 4.4), jadi basis data produksi menerima bank kedua saat rilis v1.3, sebelum Worker v1.3 terpasang. Karena kejadiannya Siap tinjau, ruang biasa baru bisa memakai "Paket variasi 8" sesudah Peninjau memverifikasi JR-44 sampai JR-57 dan K-41 sampai K-56 diterbitkan di konsol (`rilis/v1.3.md`).
- **Semai tambahan ketiga** (lanjutan JS-05, dikerjakan Sesi B; Plan PB-3; spesifikasi `JS-05-semai-tambahan-3.md`, Selesai 18 Desember 2026, commit `64cbcaa`; Permintaan A-20): `server/jejak-setara/seed/bank-tambahan-3.json` (K-57 sampai K-75, JR-58 sampai JR-73, dan "Paket variasi 40": 40 kejadian, lima per zona dan lima per bentuk Langkah 1, berisi K-01, K-07, K-09, K-14, K-16, dan K-41 sampai K-75) disemai lewat langkah semai yang sama, sekali per basis data, dengan penanda `semai_tambahan_3`. Entri ketiga `DAFTAR_TAMBAHAN` dibaca sesudah bank tambahan kedua, jadi basis data kosong mendapat keempat bank dalam satu kali jalan.
  - **Syarat urutan:** semai ketiga hanya berjalan bila penanda `semai_bank_awal`, `semai_tambahan_1`, dan `semai_tambahan_2` sudah ada di basis data itu, karena paketnya memakai kejadian bank awal dan bank kedua. Kueri status bank ketiga membaca kolom `sebelum` (penanda tambahan pertama) dan `sebelum_2` (penanda tambahan kedua), sehingga pesannya menyebut bank mana yang belum disemai; kueri bank kedua tidak berubah. Bila salah satu penanda belum ada, tidak ada baris bank ketiga yang ditulis, ringkasan alur kerja memuat peringatan berjudul "Semai tambahan ketiga", dan deploy berikutnya mencoba lagi.
  - **Semua atau tidak sama sekali**, seperti dua semai tambahan sebelumnya: izin sementara `semai_tambahan_3_izin` hanya ditulis bila penanda `semai_tambahan_3` belum ada, ketiga penanda sebelumnya ada, dan basis data belum memuat satu pun dari K-57 sampai K-75, JR-58 sampai JR-73, atau "Paket variasi 40". Sesudah semua sisipan, penanda ditulis (`{"versi":1,"rujukan":16,"kejadian":19,"paket":1}`) dan izin dihapus. Bank ketiga tidak pernah menulis sebagian, tidak menimpa suntingan konsol, dan tidak mengubah baris ketiga bank lama; satu kode yang bentrok menunda ke-19 kejadian sampai baris itu dihapus.
  - Nilai yang ditulis sama dengan semai tambahan kedua (kejadian Siap tinjau dengan satu versi `kerja`, rujukan `belum`, paket aktif). SQL dan kueri status ketiga bank lama tetap sama byte demi byte, dan `JEJAK_SEMAI_TANPA_TAMBAHAN=1` melewati ketiga bank tambahan.
  - Lingkungan uji menerimanya lewat "Jejak: uji" sesudah push 18 Desember 2026. Produksi tidak menerimanya bersama v1.4, karena "Jejak: produksi" v1.4 berjalan sebelum bank ketiga ada di `main`; produksi menerimanya di rilis isi v1.4.1 (`rilis/v1.4.1.md`), lewat langkah "Semai bank" yang sama. Ruang biasa baru bisa memakai "Paket variasi 40" sesudah Peninjau memverifikasi JR-58 sampai JR-73 dan menerbitkan K-57 sampai K-75, serta menyelesaikan JR-44 sampai JR-57 dan K-41 sampai K-56 bila belum.

### 10.7 Statistik

Statistik per kejadian lintas ruang (JS-13; spesifikasi `specs/JS-13-statistik.md`):

- **Ruang yang dihitung:** bukan ruang uji, status `selesai`, `pembahasan`, atau `ditutup`, dan rondenya sempat dimainkan (`mulai_pada` dan `selesai_pada` terisi). Guru hanya ruang miliknya. **Jawaban yang dihitung:** Langkah 1 dikunci, pemain tidak dikeluarkan, dan versi terbit.
- **Kueri hemat** (`server/jejak-setara/src/db/statistik.ts`): ruang yang memenuhi saringan dipilih lebih dulu dalam CTE yang dimaterialisasi lewat indeks `ruang_dibuat` (atau `ruang_pemilik` bila ada guru), dengan batas tanggal selalu tertulis. Jawabannya lalu dibaca lewat `jawaban_ruang` dalam satu pernyataan, yang menghasilkan jumlah per versi dan pilihan serta jumlah per versi dan detik waktu menjawab. Satu `batch` memuat statistik, cakupan, dan pilihan paket; isi versi diambil sesudahnya dengan satu parameter JSON. Bentuk lama yang memakai `(?n IS NULL OR …)` membuat SQLite memindai seluruh jawaban (percobaan Plan JS-13: 7,9 juta baris untuk data setahun).
- **Penyusun murni** `susunStatistik` di `app/jejak-setara/inti/statistik.ts` menghitung angka PRD 11.2 dari hasil kueri dan isi versi. Sejak JS-27, "Langkah 1 benar" dihitung dengan `poinLangkah1` per bentuk, pilihan Langkah 1 berjumlah 2 sampai 6, dan kejadian berbentuk baru mendapat `bentuk1` dan `poin1Rata`. Pilih beberapa menghitung pemilih setiap pilihan dan `terlewatTerbanyak`; Kelompokkan, Urutkan, dan Pasangkan menghitung pemain yang benar per pernyataan, langkah, atau butir kiri (dengan `tepat`) dan `salahTerbanyak`; Susun kata menghitung pemain yang menaruh setiap kepingan di posisi susunan benar terdekatnya, dan `susunanKeliru` (kalimat jawaban keliru yang paling sering). **Median** dihitung dari jumlah per detik (selisih dengan median tepat paling besar setengah detik), tanpa mengirim semua durasi ke Worker.
- **Saringan:** rentang tanggal pembuatan ruang, label kelas (sebagian), guru (admin), dan paket. Rentang bawaan 30 hari diatur konsol, bukan server. Statistik per label kelas, topik, tren, dan per siswa (`label_kelas` dinormalkan dan `nomor_absen`, hanya ruang dengan mode nomor absen) menyusul di JS-20.
- **Dasbor** menjumlahkan `ruang.ringkasan_json.hasil` (JS-11, P-14) untuk ringkasan 30 hari, tanpa membaca `jawaban`. Daftar sesi terakhir dan riwayat ruang memilih dan memotong ruang lebih dulu, lalu menghitung peserta hanya untuk ruang yang tampil.
- **Ukuran pada data tiruan** (pengukuran Test JS-13, D1 lokal): saringan bawaan 30 hari untuk 300 ruang membaca sekitar 65 ribu baris dalam 21 ms; untuk 1.200 ruang (sekitar setahun dengan 100 sesi per bulan) sekitar 0,32 juta baris dalam 0,1 detik; semua waktu untuk 1.200 ruang sekitar 3,9 juta baris dalam 1,4 detik. Bila data bertambah jauh, tabel ringkasan per ruang dan versi bisa ditambah kemudian (usulan 2b Plan JS-13).

### 10.8 Ekspor

- CSV memakai **titik koma** sebagai pemisah, koma sebagai tanda desimal, akhir baris CRLF, dan diawali BOM UTF-8, agar langsung rapi di Excel berbahasa Indonesia. Sel teks dikutip menurut RFC 4180, dan sel yang diawali `=`, `+`, `-`, `@`, tab, atau CR diberi tanda kutip tunggal agar tidak dibaca sebagai rumus. Waktu ditulis dalam WITA (JS-11).
- Nama berkas: `jejak-setara_{label-kelas}_{tanggal}_{jenis}.csv`; label dalam huruf kecil dengan karakter selain `a`–`z` dan `0`–`9` menjadi tanda minus, paling panjang 40 karakter, atau `ruang` bila kosong; tanggal ruang dibuat dalam WITA (JS-11).
- CSV peserta berisi 16 kolom dan CSV jawaban 17 kolom (spesifikasi JS-11, P-28 dan P-29). Pemain yang dikeluarkan ikut dengan keterangan "Dikeluarkan". Ruang yang tidak dimainkan menghasilkan baris judul saja. Sejak JS-14, judul kolom nama di kedua CSV adalah "Nama pemain". Sejak JS-25 kedua CSV mendapat kolom terakhir "Durasi (menit)": CSV peserta 17 kolom dan CSV jawaban 19 kolom. Sejak JS-27, CSV jawaban mendapat dua kolom terakhir "Langkah 1: bentuk" (termasuk "Pilih satu") dan "Langkah 1: poin" (0–40), sehingga berisi 21 kolom. Untuk Pilih beberapa, "Langkah 1: huruf" berisi huruf terpilih ("A, C") dan "Langkah 1: pilihan" teksnya dipisah " · "; untuk Kelompokkan "A=Hak, B=Kewajiban, …" menurut huruf yang dilihat pemain. Urutkan: huruf langkah menurut urutan jawaban pemain ("C, A, B, D") dan teks menurut urutan itu; Pasangkan: "A-2, B-1, C-4" (huruf butir kiri dan nomor butir kanan yang dilihat pemain) dan "{kiri} = {kanan}" dipisah " · ".
- Ringkasan ruang dicetak lewat fitur cetak peramban dengan gaya `@media print` di `kelas.css`: A4 tegak, ringkasan dan tabel peringkat saja (JS-11).

### 10.9 Layar kelas

- Dibuka dari halaman detail ruang (`#/ruang/{id}`) dengan tautan "Buka layar kelas" di tab baru. Layar kelas meminta tiket sendiri, lalu tersambung ke Durable Object; bila terputus, ia meminta tiket baru dan menyambung lagi dengan jeda 1, 2, 4, 8, lalu 15 detik, dan berhenti saat ruang ditutup (4000), dibuka di tab lain (4001), atau sesudah 10 menit gagal (JS-10).
- Satu ruang hanya punya satu layar kelas aktif. Sejak JS-14, guru bisa mengganti nama atau mengeluarkan pemain dari layar kelas lewat menu nama di lobi dan panel "Pemain", tanpa skor dan tanpa menulis nama lama lagi, selain dari halaman detail ruang.
- Pintasan keyboard: `Spasi` mulai atau jeda/lanjut, `T` tambah 2 menit, `A` akhiri (dengan konfirmasi), `L` kunci ruang, `←` `→` berpindah kejadian di pembahasan, `F` layar penuh, `M` suara, `P` panel Pemain (JS-14), `Q` Perbesar QR di lobi (JS-16b), dan `U` musik (JS-21).
- Musik latar (JS-21): `suara-kelas.ts` mengimpor `musik_kelas.wav` langsung dan memutarnya berulang di lobi dan selama ronde, dengan tombol "Musik" di samping tombol suara; rinciannya di spesifikasi JS-21.
- Peta kelas (JS-23): `PetaKelas.tsx` mengimpor `peta_medan_4.png` langsung (P-35 JS-10) dan menggambarnya di bawah ikon zona dan titik pemain; gambar dimuat sejak layar kelas terbuka di lobi. Sejak JS-18, titik pemain yang melompat (pindah halte) berpindah tanpa transisi.
- Halaman ini tidak menampilkan lokasi kejadian selama ronde (JFR-28).

## 11. Peta, aset, dan anggaran

### 11.1 Peta

- Ukuran: sekitar 160 × 100 ubin (2.560 × 1.600 piksel logis; keputusan pemilik proyek 6 Nov 2026, Permintaan C-7).
- Sumber: `scripts/jejak-setara/peta/kampung.txt` (satu karakter per ubin untuk tanah dan tabrakan) dan `objek.json` (bangunan, pohon, titik kejadian per zona, kotak, halte, gerbang lobi, dan titik munculnya pemain).
- `build_peta.py` menghasilkan dua berkas dan pratinjau di `docs/jejak-setara/preview/` (Permintaan C-9, usulan JS-06 nomor 1a, disetujui 8 Nov 2026):
  - `app/jejak-setara/peta/kampung.json`: lapisan bahan, grid tabrakan, daftar objek, zona, titik, gerbang lobi, dan titik muncul (bagian 11.1.1). Dipakai server dan layar pemain.
  - `app/jejak-setara/peta/kampung_gambar.json`: nomor ubin lembar per sel untuk lapisan tanah, tumpang, dan bayangan (bagian 11.1.1). Hanya dipakai layar pemain untuk menggambar.
- Uji peta (`content:check:jejak`, rinciannya di spesifikasi JS-06 P-25 sampai P-27): semua titik kejadian, kotak, dan halte bisa dicapai dari titik muncul (pencarian lebar); setiap titik punya ruang kosong 3 × 3 ubin; jarak antartitik kejadian ≥ 6 ubin; setiap zona punya sedikitnya 12 titik kejadian (keputusan 6 Nov 2026); jumlah titik cukup untuk Paket inti; setiap sel terjangkau termasuk blok 2 × 2 sel bebas (lebar jalan 2 ubin, Design System 7 aturan 1); dari setiap sel terjangkau, kamera 320 × 180 melihat sedikitnya satu ubin objek penanda zona (Design System 7 aturan 3); dan kedua berkas peta bersama-sama ≤ 60 KB gzip.

#### 11.1.1 Bentuk `kampung.json` (ditetapkan JS-02)

`build_peta.py` menghasilkan `app/jejak-setara/peta/kampung.json` berbentuk `PetaJejak<string>` (bagian 5.1), yaitu `PetaJejak` dengan lapisan `ubin` dan `tabrakan` berupa teks RLE. `bacaPeta` di `inti/peta.ts` adalah pemeriksa resminya: isi yang tidak cocok ditolak dengan galat `PETA_CACAT`, dan isi yang sah dikembalikan sebagai `PetaJejak` dengan kedua lapisan terurai (satu byte per sel, baris demi baris dari kiri-atas). Kunci lain selain yang tertulis di sini ditolak.

- `versi` = 1; `lebar`, `tinggi` dalam ubin (1–512); `ukuranUbin` = 16.
- `ubin` dan `tabrakan` berupa teks RLE `"<nilai>x<jumlah>;"` berulang, misalnya `"0x5;1x2;"`; `ubin` 0–63, `tabrakan` 0 (kosong) atau 1 (padat); jumlah sel tepat `lebar × tinggi`. Di peta JS-06, `ubin` berisi kode bahan: 0 rumput, 1 tanah setapak, 2 paving, 3 semen, 4 pasir, 5 aspal, 6 air, 7 air dalam (C-9).
- Koordinat `x`, `y` dalam ubin, bilangan bulat mulai 0 di kiri-atas dan selalu di dalam peta; pusat piksel logis ubin = `n × 16 + 8`.
- `objek`: `id` unik, `jenis` (huruf kecil, angka, dan `_`; Sesi C bebas menambah jenis), `x`, `y`, dan `arah` bila perlu.
- `zona`: `id` z1–z8 tanpa ganda, `nama` (1–32 karakter), dan batas `kiri`, `atas`, `kanan`, `bawah` (ubin, inklusif).
- `titikKejadian`: `id`, `zona`, `x`, `y`. `kotak`: `id`, `jenis` (`sepatu` | `kompas` | `buku` | `teropong` | `karcis`), `zona`, `x`, `y`. `halte`: seperti titik kejadian. Id ketiganya unik bersama, dan `zona` harus ada di daftar `zona`.
- `gerbangLobi`: batas ubin gerbang lobi `{ kiri, atas, kanan, bawah }` (inklusif). `titikMuncul`: daftar `{ x, y }`, sedikitnya satu.

**Berkas kedua, `kampung_gambar.json` (C-9; bentuk lengkapnya di spesifikasi JS-06 P-20 sampai P-24).** Satu objek JSON dengan kunci tepat `versi` (1), `lebar`, `tinggi`, `kolom` (16, kolom lembar ubin), `jumlahUbin` (jumlah ubin di lembar), `sumber` (SHA-256 sumber peta, agar uji gagal bila sumber diubah tanpa `peta:build`), `daftar`, `tanah`, `tumpang`, dan `bayangan`. `daftar[0]` bernilai `null` (kosong), dan unsur lain adalah nomor ubin di lembar, unik dan urut naik, paling banyak 256. Ketiga lapisan berisi nomor urut dalam `daftar` untuk setiap sel, dalam RLE yang sama, sehingga bisa diurai `uraiRle`. Ubin nomor n berada di kolom n mod 16 dan baris n div 16 lembar `ubin_{masa}.png`. Layar pemain menggambar setiap sel dengan urutan tanah, tumpang, lalu bayangan.

### 11.2 Manifest aset

`app/jejak-setara/assets/manifest.ts` menjadi satu-satunya pintu masuk aset, dengan pola Sehari Setara. Kelompoknya: `ubin` (per masa), `objek`, `avatar`, `npc`, `ikon`, `tanda`, `suara`, dan `peta` (C-20). Aset selalu menjadi berkas berhash, bukan data URI.

Manifest dibuat otomatis oleh `build_jejak.py` (Sesi C) hanya untuk aset Disetujui, dan tidak disunting manual. Bentuknya mengikuti usulan Sesi C di `Daftar_Aset.md` (Permintaan C-6, disetujui di Gerbang 1 JS-03), dengan tiga ketentuan:

1. `AVATAR` berupa larik delapan butir berurutan A1–A8, sehingga nomor avatar di protokol (0–7) langsung menjadi indeks. Nama berkas tetap `ava_1` sampai `ava_8`.
2. Kunci `WARNA_TAS` sama dengan tipe `WarnaTas` di `inti/tipe.ts`.
3. Manifest tidak mengimpor apa pun dari `inti/`, karena hanya dipakai klien.

Bentuk lengkap semua kelompok (usulan 11a JS-07, disetujui 8 Nov 2026). `Gambar` adalah satu strip mendatar: `url`, ukuran satu bingkai (`lebar`, `tinggi`, piksel), dan jumlah `bingkai`.

```ts
type Gambar = { url: string; lebar: number; tinggi: number; bingkai: number };
export const UBIN = { ukuran: 16, kolom: 16, jumlah: 377, pagi: url, siang: url, sore: url };
export const TOKOH = { lebar: 16, tinggi: 24, kakiX: 8, kakiY: 21 };
export const AVATAR: { bawah: { diam: Gambar; jalan: Gambar }; atas: { diam: Gambar; jalan: Gambar };
                       kanan: { diam: Gambar; jalan: Gambar }; ikon: Gambar }[];   // 8 butir, A1–A8
export const KUNCI_TAS = { dasar: "#FFD23F", bayangan: "#FF9F1C" };
export const WARNA_TAS: Record<WarnaTas, [dasar: string, bayangan: string]>;      // tabel Design System 8
export const OBJEK: Record<string, { bawah: Gambar; atas: Gambar | null; lebar: number; tinggi: number }>;
export const NPC: Record<string, Gambar & { kakiX: number; kakiY: number }>;
export const IKON: Record<string, Gambar>;
export const TANDA: Record<string, Gambar>;
export const SUARA: Record<NamaSuara, string>;     // C-15: URL WAV berhash, hanya bunyi Disetujui
export const PETA = { medan1: url, medan2: url, medan4: url };   // C-20: gambar medan n piksel per ubin, hanya bila Disetujui
```

- `OBJEK` berkunci `jenis` di `kampung.json` (tanpa awalan `obj_`); `lebar` dan `tinggi` adalah jejak kaki dalam ubin.
- `NPC`, `IKON`, dan `TANDA` berkunci nama berkas tanpa `.png`, misalnya `npc_bayu_bawah_diam`, `ikon_menyambung`, dan `tanda_diri`. Kunci `setTokoh` kejadian (Sesi B) dicocokkan langsung ke `NPC`, dan ke `OBJEK` tanpa awalan `obj_`.
- Kelompok `SUARA` (Permintaan C-15; ditulis `build_jejak.py` sejak 21 November 2026) berisi URL berkas berhash untuk bunyi Disetujui, dengan tipe `NamaSuara` dan kunci `akhir`, `hitung`, `kejadian`, `klik`, `kotak`, `lembut`, `peringatan`, `skill`, `teks`, dan `tepat`. `klik` dan `teks` adalah salinan identik byte dari Sehari Setara. Layar pemain memakai `SUARA` (JS-14). Layar kelas dan konsol tidak mengimpor `manifest.ts` (P-35 JS-10), jadi layar kelas mengimpor WAV langsung dari `assets/sfx/`, termasuk musik latar `musik_kelas.wav` (M-01), yang sengaja tidak masuk `SUARA` (JS-21).
- Kelompok `PETA` (Permintaan C-20; ditulis `build_jejak.py` sejak penutup PC-1, 26 November 2026) berisi URL berkas berhash ketiga gambar medan di `assets/peta/`: `medan1` (`peta_medan_1.png`, 160 × 100 px), `medan2` (`peta_medan_2.png`, 320 × 200 px), dan `medan4` (`peta_medan_4.png`, 640 × 400 px), yaitu kampung masa siang dengan n piksel per ubin. Ubin (x, y) menempati piksel x·n sampai (x+1)·n − 1 dan y·n sampai (y+1)·n − 1, jadi ukuran gambar tidak perlu disimpan di manifest. Gambar dibangun `peta:build` dari sumber peta, dengan sidik `sumber` yang sama dengan `kampung_gambar.json` (Design System 14). Layar kelas tidak memakai `PETA`, tetapi mengimpor `peta_medan_4.png` langsung (P-35 JS-10). Pemakaiannya ditetapkan JS-23: peta mini memakai `medan1` atau `medan2` menurut rasio layar, peta besar memakai `medan4`, dan layar kelas memakai `peta_medan_4.png`.

### 11.3 Anggaran

| Item | Anggaran |
|---|---|
| Kode layar pemain (gzip) | ≤ 200 KB |
| Kode konsol admin (gzip, dimuat terpisah) | ≤ 350 KB |
| Seluruh aset layar pemain | ≤ 2 MB |
| Satu lembar ubin per masa | ≤ 60 KB |
| Satu strip avatar atau tokoh | ≤ 6 KB |
| Kedua berkas peta JSON bersama, `kampung.json` dan `kampung_gambar.json` (gzip) | ≤ 60 KB |
| Satu efek suara pendek (WAV PCM mono 16 bit 22.050 Hz, paling lama 0,65 detik) | ≤ 30 KB |
| Jingle akhir `sfx_akhir.wav`, hanya layar kelas (C-14) | ≤ 160 KB |
| Musik latar `musik_kelas.wav`, hanya layar kelas (WAV 11.025 Hz, C-16) | ≤ 1 MB |
| Gambar medan `peta_medan_1.png`, `peta_medan_2.png`, dan `peta_medan_4.png` (C-20) | ≤ 4 KB, ≤ 8 KB, dan ≤ 20 KB; bertiga ≤ 32 KB |

Jingle akhir dan musik latar tidak dihitung dalam "Seluruh aset layar pemain", karena HP pemain tidak memuatnya. Sejak JS-15, `scripts/jejak-setara/anggaran.mjs` memeriksa semua butir ini sesudah `build:jejak` di "Jejak: uji" dan membuat run merah bila ada yang terlampaui (P-20 sampai P-22). Baris musik latar baru tampil sejak JS-21, saat `musik_kelas.wav` mulai diimpor layar kelas. Per 21 November 2026, aset layar pemain 205,3 KB dan aset khusus layar kelas 967,4 KB (`Daftar_Aset.md`, bagian "Efek suara"). Anggaran gambar medan diperiksa `build_jejak.py` dan uji `peta-medan` Sesi C, bukan `anggaran.mjs`. Begitu layar pemain memakai ketiganya (JS-23), "Seluruh aset layar pemain" bertambah sekitar 15,6 KB, walaupun satu HP hanya mengunduh gambar peta mini sesuai rasio layarnya dan `peta_medan_4.png`.

## 12. Keamanan dan privasi

Sejak JS-22, lingkungan uji menetapkan `observability` di `wrangler.jsonc`: Workers Logs menyala dengan `invocation_logs: false` dan traces mati, sehingga hanya log galat buatan aplikasi yang tersimpan (tanpa header, cookie, alamat IP, atau URL). Untuk diagnosis CPU per permintaan, invocation log dinyalakan sementara di dasbor, dan deploy berikutnya mematikannya lagi.

### 12.1 Ancaman dan penanganan

| Ancaman | Penanganan |
|---|---|
| Menebak kode ruang | 5 karakter dari 31 huruf dan angka (±28 juta kemungkinan); `GET /api/publik/ruang` dan sambungan dibatasi frekuensinya; guru bisa mengunci ruang |
| Menyamar sebagai layar kelas | Tiket HMAC 60 detik, sekali pakai, dan hanya diberikan kepada pemilik ruang atau admin yang sudah masuk |
| Kecurangan gerak | Pemeriksaan kecepatan dan tabrakan di server (bagian 8.2) |
| Membaca semua lokasi kejadian dari klien | Lokasi dikirim hanya saat kejadian masuk pandangan atau lewat skill (bagian 8.3) |
| Mengintip kunci jawaban | Kunci dan umpan balik dikirim sesudah jawaban dikunci (JA-05). Bank awal di repositori publik adalah risiko yang diterima |
| Menjawab dua kali atau jawaban ulang | Kunci sekali per langkah; id jawaban unik per pemain per kejadian |
| Membanjiri server | Batas ukuran dan frekuensi pesan (bagian 6.6); batas pemain per ruang; satu ruang aktif per guru (bisa diubah admin) |
| XSS lewat isi kejadian | Konten teks polos; React menolak HTML; CSP ketat |
| CSRF | `SameSite=Lax`, tajuk `X-Jejak`, dan pemeriksaan `Origin` |
| Menebak sandi | Pembatas percobaan, sandi minimal 12 karakter, hash berkunci tambahan |
| Kebocoran basis data | Hanya hash sandi dan hash token yang tersimpan; nama lengkap siswa tidak diminta |
| Kode latihan bocor atau dipakai untuk membanjiri server (JS-28) | Batas sesi per kode per hari, batas harian dan serentak per lingkungan, `Origin`, pembatas `BATAS_LATIHAN`, masa hidup sesi, dan anggaran alarm JS-22; guru mencabut kode dari konsol; tidak ada data siswa yang tersimpan sehingga kebocoran tidak membuka data |
| Nama tidak pantas atau nama asli di ruang nama buatan siswa | Penyaring di server dengan daftar kata yang tidak dikirim ke HP, jawaban galat yang umum, batas lima penolakan, sidik nama yang diganti guru, Ganti nama dan Ganti semua nama dari konsol dan layar kelas, pemberitahuan privasi, dan penghapusan otomatis sesudah 365 hari (JS-14) |

### 12.2 Tajuk keamanan

Halaman statis mendapat tajuk dari `web/jejak-setara/public/_headers` (aturan `/*`), karena aset disajikan langsung tanpa melewati Worker: `Content-Security-Policy` (`default-src 'self'`; `connect-src 'self'`, yang juga mencakup WebSocket ke alamat sendiri; `img-src 'self' data: blob:`; `frame-ancestors 'self'`; `base-uri 'self'`; `form-action 'self'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: same-origin`, dan `Permissions-Policy` yang menolak kamera, mikrofon, dan lokasi. Sejak JS-12, `frame-ancestors 'self'` membolehkan bingkai pratinjau penyunting konsol memuat layar pemain dari asal yang sama; situs lain tetap tidak bisa membingkai halaman Jejak Setara.

Tajuk `_headers` tidak berlaku untuk jawaban buatan Worker (dokumentasi Cloudflare). Karena itu setiap jawaban API membawa tajuknya sendiri: `Content-Type: application/json; charset=utf-8`, `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: same-origin`, dan `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'`. Saat `vite` dev, `_headers` tidak dipakai, sehingga muat ulang otomatis tidak terhalang.

### 12.3 Data yang disimpan

Rincian di PRD bagian 13. Ketentuan teknisnya:

- Tidak ada analitik, pelacak, CDN pihak ketiga, atau huruf dari luar. Huruf dari `@fontsource` ikut terbit bersama halaman.
- Alamat IP tidak disimpan. Pembatas percobaan memakai hash IP dengan garam yang berganti setiap hari.
- Log Workers hanya mencatat galat dan hitungan, tanpa token, sandi, atau isi jawaban.
- Rekap pribadi (JS-11) hanya dikirim lewat sambungan pemain itu dan hanya disimpan di memori tab; HP tidak menyimpannya di `localStorage`. Kalimat refleksi ditulis siswa di buku, tidak di HP. CSV dibuat saat diminta dan tidak disimpan di server.
- Pemicu harian menghapus ruang, peserta, dan jawaban yang melewati masa simpan (365 hari, dibangun di JS-14; bisa diatur di JS-19), juga sesi dan catatan pembatas yang kedaluwarsa.
- Pengaturan pemain di `sessionStorage` (JS-14) tidak memuat data pribadi dan hilang saat tab ditutup.
- Latihan sendiri (JS-28) tidak menyimpan hasil, nama, atau avatar. D1 hanya menyimpan kode latihan dan satu baris per sesi tanpa data pemain, yang dihapus pemicu harian 30 hari sesudah kodenya berakhir atau dicabut. Pemicu yang sama menandai sesi yang lebih tua dari 1 jam dan belum ditutup sebagai ditutup.
- Latihan tanpa kode (JS-28 T-1) memakai tabel yang sama: satu baris `latihan` khusus dan baris `latihan_sesi` tanpa data pemain. Pemicu harian menghapus sesi tanpa kode yang lebih dari 30 hari, tanpa menghapus baris khusus dan penandanya.

## 13. Kinerja, kapasitas, dan biaya

Sejak JS-22, admin melihat pemakaian setiap ronde di halaman detail ruang (permintaan Durable Object, baris D1 dan baris penyimpanan ruang yang ditulis, sambungan, dan alarm, dengan persen kuota bulanan Workers Paid sejak JS-15, serta median, p95, dan sampel waktu pulang-pergi HP yang hanya disimpan di memori ruang). Workers Paid aktif sejak 23 November 2026 (JS-15). Di hari yang sama, sebelum uji apa pun, pemilik proyek memasang: (1) **Manage Account → Billing → Billable Usage → Create budget alert** 3 USD, yang hanya tersedia untuk akun berbayar sehingga baru bisa sesudah Workers Paid aktif; (2) **Billing → Spend Management**: batas pakai Workers dan Durable Objects masing-masing 5 USD, pastikan **On**. Batas yang dibuat di dasbor tidak mengirim email; pemberitahuan datang dari peringatan anggaran. Batas pakai kembali ke nol di tanggal langganan, pemblokirannya tidak seketika, dan masih beta (dokumentasi Cloudflare, 13 November 2026). Batas Workers berlaku untuk semua Worker di akun dan menghentikan pemanggilan baru sampai periode tagihan berikutnya atau sampai batas diubah; biaya langganan tidak dihitung, dan pemblokiran tidak seketika.

### 13.1 Sasaran

| Ukuran | Sasaran |
|---|---|
| Pemain per ruang | 40 bawaan, paling banyak 100 (C-8, Gerbang 1 JS-03) |
| Ruang serentak | ≥ 10 tanpa penurunan layanan |
| Waktu pulang-pergi pesan p95 | ≤ 250 ms di wifi sekolah |
| Waktu tangani satu `gerak` di server | ≤ 1 ms |
| Satu putaran kirim 100 ms untuk 50 pemain | ≤ 5 ms waktu CPU |
| Layar pemain | ≥ 30 fps di HP kelas bawah; sasaran 60 fps |

### 13.2 Perkiraan pemakaian dan biaya

Bagian ini berlaku sesudah paket berbayar aktif (JA-14); masa paket gratis ada di bagian 13.4. Paket Workers Paid berharga US$5 per bulan dan sudah termasuk: 10 juta permintaan Worker; 1 juta permintaan dan 400.000 GB-detik durasi Durable Objects; serta 25 miliar baris baca, 50 juta baris tulis, dan 5 GB penyimpanan D1. Permintaan aset statis gratis. Pesan WebSocket masuk ke Durable Object ditagih dengan rasio 20 : 1, sedangkan pesan keluar tidak ditagih.

Perkiraan satu sesi (40 pemain, ronde 15 menit, sekitar 20 menit objek aktif):

| Pemakaian | Hitungan | Hasil |
|---|---|---|
| Pesan masuk | 40 pemain × ±6,3 pesan/detik × 900 detik ≈ 225.000 pesan | ±11.300 permintaan Durable Object |
| Durasi Durable Object | 1.200 detik × ±0,125 GB | ±150 GB-detik |
| Baris tulis D1 | ±700 baris data, termasuk indeks ±2.100 | Sangat kecil |

| Pemakaian per bulan | 100 sesi | 1.000 sesi |
|---|---|---|
| Permintaan Durable Object | ±1,13 juta (lebih ±0,13 juta, sekitar US$0,02) | ±11,3 juta (lebih ±10,3 juta, sekitar US$1,55) |
| Durasi Durable Object | ±15.000 GB-detik (dalam kuota) | ±150.000 GB-detik (dalam kuota) |
| D1 | Dalam kuota | Dalam kuota |
| **Perkiraan tagihan** | **±US$5 (±Rp 91.000)** | **±US$6,6 (±Rp 120.000)** |

Kurs yang dipakai sekitar Rp 18.150 per dolar AS (3 November 2026). Pajak dan biaya kartu belum termasuk. Kedua angka masih jauh di bawah anggaran Rp 500.000 per bulan. Angka ini diperiksa ulang dengan hasil simulasi beban (bagian 14).

### 13.3 Alternatif yang ditimbang

| Pilihan | Mengapa tidak dipilih |
|---|---|
| VPS (Jakarta atau Singapura) dengan Node.js dan basis data sendiri | Perlu pemeliharaan server (pembaruan keamanan, sertifikat, cadangan, pemantauan) yang berat untuk pemilik proyek yang bukan programmer |
| Supabase (Realtime + Postgres + Auth) | Pesan *broadcast* dihitung per penerima, sehingga posisi 40 pemain 10 kali per detik cepat menghabiskan kuota; logika skor yang berwenang tetap butuh fungsi server terpisah |
| Firebase | Aturan keamanan basis datanya sulit menjamin skor tidak dimanipulasi, sehingga logika skor berwenang tetap perlu Cloud Functions; biaya mengikuti lalu lintas unduh |
| Cloudflare paket gratis saja | Dipakai untuk pengembangan JS-03 sampai JS-14 (bagian 13.4), tetapi kuota hariannya (100.000 permintaan Durable Object per hari) habis bila beberapa kelas bermain pada hari yang sama, dan permintaan yang melewati kuota gagal |

### 13.4 Masa paket gratis (JS-03 sampai JS-14)

Diperiksa terhadap dokumentasi resmi Cloudflare (halaman *Pricing* dan *Limits* Durable Objects, D1, dan Workers) pada 7 November 2026.

| Layanan | Batas paket gratis | Akibat untuk Jejak Setara |
|---|---|---|
| Workers | 100.000 permintaan per hari; CPU 10 ms per permintaan | Aset statis tidak dihitung. Hash sandi JS-04 harus muat dalam 10 ms (bagian 10.3). Di lingkungan uji, permintaan yang sudah hangat memakai 0–6 ms, tetapi permintaan pertama di isolat yang baru dimulai bisa 10–23 ms; startup 5–7 ms tidak dihitung ke permintaan, dan kelebihan sesekali ditanggung kelonggaran CPU (penutupan JS-04) |
| Durable Objects: permintaan | 100.000 per hari. Satu sambungan WebSocket dihitung 1 permintaan, pesan masuk dihitung 20 : 1, setiap alarm dihitung 1 permintaan, sedangkan pesan keluar dan ping protokol gratis | Sekitar 13.600 permintaan per sesi 40 pemain dan 33.500 per sesi 100 pemain (percobaan Plan JS-03) |
| Durable Objects: CPU | Sama dengan Workers: 10 ms per peristiwa (permintaan, pesan WebSocket, atau alarm). Sisa CPU dihitung ulang setiap ada pesan masuk | Pekerjaan berkala di antara dua pesan masuk harus jauh di bawah 10 ms. Satu putaran 100 ms untuk 100 pemain sekitar 0,16 ms di Node (percobaan Plan JS-03) |
| Durable Objects: durasi | 13.000 GB-detik per hari | Sekitar 150 GB-detik per sesi; bukan hambatan bila lobi dan jeda bisa beristirahat (*hibernate*) |
| Durable Objects: penyimpanan SQLite | 5 juta baris dibaca dan 100.000 baris ditulis per hari, 5 GB per akun; setiap `setAlarm()` dihitung 1 baris ditulis | Posisi pemain tidak ditulis ke SQLite pada setiap `gerak`; yang ditulis hanya perubahan penting (bagian 8.6). Putaran 100 ms memakai pengatur waktu, bukan alarm berulang |
| Durable Objects: jenis | Hanya kelas SQLite (`new_sqlite_classes`) | Sudah sesuai bagian 4.2 |
| D1 | 5 juta baris dibaca dan 100.000 baris ditulis per hari; 5 GB per akun, 500 MB per basis data, 10 basis data; 50 kueri per permintaan; *Time Travel* 7 hari | Sekitar 2.100 baris ditulis per sesi 40 pemain (bagian 13.2) |

- Bila salah satu batas terlampaui, operasi jenis itu gagal dengan galat sampai kuota pulih pukul 00.00 UTC (08.00 WITA). Tidak ada tagihan.
- Dengan kuota 100.000 permintaan Durable Objects per hari, sekitar tujuh sesi 40 pemain atau tiga sesi 100 pemain muat dalam sehari. Cukup untuk pengembangan dan percobaan pemilik proyek, tetapi tidak cukup untuk beberapa kelas sehari.
- Dokumentasi menyebut rasio 20 : 1 untuk penagihan pesan masuk. Bila batas harian gratis ternyata menghitung pesan tanpa rasio itu, satu sesi 40 pemain sudah melewatinya. Karena itu percobaan dengan banyak perangkat di lingkungan uji ditunda sampai paket berbayar aktif.
- `sim:beban` dijalankan terhadap Worker lokal (`vite preview`), yang tidak memakai kuota Cloudflare. Uji beban penuh di lingkungan uji (bagian 14) menunggu paket berbayar: satu kali uji 10 ruang × 50 bot selama 15 menit memakai sekitar 170.000 permintaan, melebihi kuota harian.
- Ukuran Build JS-03 (`sim:beban` lokal, 50 detik, jeda acak 50 ms): ruang 50 pemain sekitar 7,0 pesan naik per pemain per detik, 1,7 MB turun per 15 menit, dan sekitar 15.900 permintaan Durable Object per sesi; ruang 100 pemain dengan `gerak` 6 per detik sekitar 4,1 pesan naik, 1,9 MB, dan sekitar 18.400 permintaan per sesi (sekitar lima sesi 100 pemain per hari di paket gratis).
- Ukuran Build JS-08 (`sim:beban` lokal, 120 detik menjelajah dengan bot yang menjawab kejadian): ruang 50 pemain sekitar 8,0 pesan naik per pemain per detik, 1,7 MB turun per 15 menit, `pribadi` 0,18 per pemain per detik, dan sekitar 18.100 permintaan per sesi; ruang 100 pemain sekitar 4,9 pesan naik, 1,8 MB, `pribadi` 0,38, dan sekitar 22.200 permintaan per sesi. Baris tulis SQLite ruang bertambah karena jawaban, titik terlihat, dan antrean (sekitar 6.800 baris dalam 2,5 menit untuk 100 bot yang terus menjawab).
- Satu Durable Object punya batas lunak sekitar 1.000 permintaan per detik. Ruang 100 pemain yang banyak bergerak mendekati batas itu (sekitar 740 pesan per detik di percobaan Plan JS-03).
- Saat pindah ke paket berbayar, kode dan data tidak berubah; yang berubah hanya kuota (bagian 18, langkah 2).

### 13.5 Paket berbayar (sejak JS-15)

Diperiksa terhadap dokumentasi resmi Cloudflare (halaman *Pricing* Workers 18 November 2026; *Spending limits and alerts* dan *Budget alerts* 13 November 2026) pada 23 November 2026.

- Workers Paid minimal US$5 per bulan per akun. Kuota bulanan: 10 juta permintaan Worker dan 30 juta milidetik CPU; Durable Objects 1 juta permintaan dan 400.000 GB-detik; baris SQLite Durable Object dan D1 masing-masing 25 miliar dibaca dan 50 juta ditulis. Pesan WebSocket masuk ditagih 20 : 1, pesan keluar gratis, dan permintaan aset statis gratis.
- Kelebihan dibulatkan ke unit berikutnya: permintaan Durable Object US$0,15 per juta, baris tulis US$1,00 per juta, dan durasi US$12,50 per juta GB-detik. Workers Logs termasuk 20 juta catatan per bulan; tarifnya beralih ke harga Cloudflare Observability mulai 1 Desember 2026, tetapi lingkungan uji hanya mencatat galat.
- Lingkungan uji (`wrangler.jsonc`, `env.uji`) memakai `limits.cpu_ms` 1.000 untuk Worker dan setiap peristiwa Durable Object, `RUANG_AKTIF_MAKS` 12, dan `ITERASI_SANDI` 100.000 (JS-15, P-1). Anggaran CPU Durable Object diisi ulang setiap ada pesan masuk, dan HP mengirim `ping` setiap 5 detik.
- Uji beban jarak jauh berjalan di mesin GitHub lewat alur kerja "Jejak: uji beban" (gratis untuk repositori publik), dengan perkiraan biaya dari `scripts/jejak-setara/biaya-beban.mjs`: satu putaran lengkap (uji singkat, 1 × 50, 10 × 50 serentak, dan 1 × 100 bot, masing-masing 15 menit) sekitar 25% kuota permintaan Durable Object sebulan, tanpa biaya di luar langganan selama kuota belum habis. Hasil 23 November 2026 ([laporan JS-15](tests/JS-15-hasil.md)): satu ruang 50 pemain sekitar 21.500 permintaan per sesi 15 menit, satu ruang 100 pemain sekitar 29.000, dan 10 ruang × 50 pemain sekitar 214.000–219.000; Errors 0, CPU tertinggi sekitar 48 ms dari batas 1.000 ms, dan Billable usage US$0,00 sesudah sekitar 57% kuota permintaan Durable Object bulan itu terpakai.
- Cadangan lonjakan pesan per sambungan 200 (D-7 a): jaringan yang tersendat bisa mengirim belasan detik gerak sekaligus, dan cadangan 40 memutus HP yang jujur dengan kode 1008.

### 13.6 Latihan sendiri (JS-28)

Diukur di Plan JS-28 (14 Desember 2026) dengan satu bot di Worker lokal: 8,48 pesan naik per detik, 0,06 MB turun per 15 menit, dan Durable Object aktif selama ronde ditambah sekitar 20 detik.

| Sesi | Permintaan Durable Object | Durasi |
|---|---|---|
| 5 menit | ±132 | ±40 GB-detik |
| 10 menit | ±259 | ±78 GB-detik |
| 10 menit dengan jeda terpanjang 5 menit | ±262 | ±115 GB-detik (jeda dengan HP tersambung ikut dihitung karena `ping` setiap 5 detik) |

- Di luar kuota, satu sesi 10 menit sekitar US$0,001 (±Rp 18). Sesudah perkiraan 100 sesi kelas, kuota durasi bulanan masih cukup untuk sekitar 4.900 latihan 10 menit.
- Hitungan terburuk dengan `LATIHAN_HARIAN_MAKS` produksi 120: 3.600 sesi sebulan, semuanya 10 menit dengan jeda terpanjang, menambah sekitar US$0,5. Di atas sekitar 180 sesi per hari, hitungan terburuk melewati peringatan anggaran 3 USD.
- Latihan tanpa kode (T-1) memakai bagian dari batas yang sama: paling banyak 60 sesi per hari dan 20 serentak di produksi, sehingga kode guru selalu punya sedikitnya 60 dan 20. Bila hanya latihan tanpa kode yang penuh setiap hari (1.800 sesi sebulan), tambahannya sekitar US$0,07; hitungan terburuk seluruh batas tetap sekitar US$0,5. Sisipan sesi memeriksa keempat batas (lingkungan dan tanpa kode, harian dan serentak) dalam satu pernyataan `INSERT … SELECT … WHERE`.
- Ringkasan admin di halaman Latihan (JS-28, P-11) menjumlahkan `pemakaian_json` sesi 30 hari terakhir untuk memantau angka ini.

## 14. Pengujian

| Lapisan | Alat | Cakupan |
|---|---|---|
| Unit | Vitest | `inti/` (skor, peringkat dan seri, skill, kotak, masa, gerak dan tabrakan, pemeriksaan kecepatan, pengacakan berbenih, skema protokol), inti ruang dengan jam tiruan (siklus ruang, jeda, sambung ulang, kunci sekali, batas pesan, penempatan kejadian), klien (kamera, skala, interpolasi) |
| Konten dan peta | Vitest + zod | Bank awal (bagian 5.4), kecocokan rujukan dengan pustaka awal, keterjangkauan peta, jarak antartitik, kecukupan titik per zona |
| Worker dan D1 | Vitest di Node terhadap Worker hasil build yang dijalankan `vite preview` (`test:jejak:server`; Gerbang 1 JS-03, usulan 3a) | Rute API, izin per peran, autentikasi, pembatas percobaan, migrasi, versi dan status kejadian, statistik, CSV |
| Ujung ke ujung | Playwright, beberapa konteks peramban, terhadap `vite preview` (berkas `e2e/jejak-setara/*.uji.ts`) | Guru masuk, membuat ruang, dan membuka layar kelas; tiga pemain bergabung (satu dengan emulasi HP Android dan sentuhan); mulai; bergerak lewat kait uji; memeriksa dan menjawab kejadian; papan skor berubah; jeda dan lanjut; sambungan diputus lalu tersambung kembali; dikeluarkan; ronde berakhir; podium; pembahasan; rekap pribadi; ekspor CSV |
| Jaringan | Playwright + pembatas jaringan | Jaringan lambat dan terputus-putus; latensi 300 ms; sambung ulang Sejak JS-15: `scripts/jejak-setara/proksi-jaringan.mjs` (latensi, jitter, dan putus 30 detik atau 2 menit) dengan `e2e/jejak-setara/jaringan.uji.ts`; waktu muat dengan `ukur-muat.mjs` |
| Beban | `sim:beban` (Node 22, WebSocket bawaan) | 50 bot per ruang dan 10 ruang serentak, serta 1 ruang × 100 bot, selama 15 menit: CPU per putaran, ukuran dan jumlah pesan, lalu lintas per pemain, p95 waktu pulang-pergi, dan perkiraan biaya. Selama paket gratis, hanya terhadap Worker lokal (bagian 13.4) Sejak JS-15 ke lingkungan uji lewat alur kerja "Jejak: uji beban" (skenario `singkat`, `s1`, `s2`, `s3`, `lokal-10x50`), dengan ambang lulus di `gabung-beban.mjs` |
| Manual | Daftar periksa AGENTS | HP kelas bawah, proyektor dari 8 m, wifi sekolah, kurangi gerak, keyboard saja, uji coba kelas |

Tangkapan layar uji: HP 731 × 411 (emulasi Android), laptop 1280 × 720, dan layar kelas 1024 × 768 serta 1920 × 1080.

Ambang kinerja otomatis sejak JS-08 (AC-19), dari histogram waktu gambar di ukuran HP dengan 40 pemain tiruan: CPU normal p95 ≤ 4 ms, bingkai terlama ≤ 25 ms, dan sedikitnya 50 bingkai per detik; CPU 6× lebih lambat p95 ≤ 50 ms, bingkai 50 ms ke atas paling banyak 1%, dan tanpa bingkai 100 ms ke atas. Penentunya tetap ≥ 30 fps di HP Android kelas bawah (uji manual).

## 15. Operasional

- **Rilis:** push ke `main` memperbarui lingkungan **uji** secara otomatis. Sesudah dicoba, pemilik proyek menekan "Run workflow" pada `jejak-produksi.yml`. Alur itu meminta nomor rilis yang catatan rilisnya ada, menguji ulang kode, dan menolak berjalan bila ada ruang produksi yang belum `ditutup`, kecuali kotak darurat dicentang (JS-16a).
- **Migrasi D1:** hanya maju dan tidak merusak. Perubahan yang menghapus kolom dilakukan dalam dua rilis (berhenti memakai dulu, baru menghapus).
- **Kembali ke versi sebelumnya:** versi Worker sebelumnya dipulihkan dengan fitur *rollback* Workers. Data D1 dapat dipulihkan ke titik waktu sampai 7 hari ke belakang di paket gratis dan 30 hari di paket berbayar (*Time Travel*).
- **Cadangan konten:** admin mengunduh ekspor bank (JSON) setiap akhir bulan; agen juga boleh menyimpannya ke repositori atas permintaan pemilik proyek.
- **Pemulihan akun admin:** isi rahasia `JEJAK_ADMIN_SANDI_SEMENTARA` dengan sandi baru, jalankan `jejak-admin-awal.yml` dengan lingkungan yang sesuai, masuk, lalu ganti sandi. Alur kerja itu juga mengaktifkan kembali akun tersebut sebagai admin dan mengeluarkannya dari semua perangkat (JS-04).
- **Pemantauan:** selama paket gratis, pemakaian harian dicek di dasbor Cloudflare sesudah percobaan dengan banyak perangkat. Sesudah paket berbayar aktif, pemakaian dan tagihan dicek setiap bulan, dan pemberitahuan penagihan diaktifkan bila tersedia di akun.
- **Sebelum kelas:** buat ruang uji, masuk dengan satu HP lewat wifi sekolah, lalu tutup ruang uji.

## 16. Integrasi dengan Ruang Setara

- Rencana awal: galeri mendapat satu tautan "Main Jejak Setara" ke alamat Jejak Setara (KT-08 PRD). Rencana ini tidak dikerjakan, karena JS-16d dibatalkan pemilik proyek pada 13 Desember 2026; kode galeri tidak berubah.
- Karena alamat Jejak Setara berbeda situs, tautan dari Sehari Setara menjadi pengecualian dari aturan "path relatif" Sehari Setara. Alamatnya disimpan di satu konstanta.
- Sejak JS-16c, layar judul Sehari Setara punya tautan "Main bersama kelas di Jejak Setara" di bawah kalimat pengantar, dengan alamat dari konstanta `ALAMAT_JEJAK_SETARA` di `app/tautan-jejak-setara.ts` (Architecture Sehari Setara 11). Tautan galeri semula direncanakan di JS-16d dan memakai konstanta yang sama, tetapi JS-16d dibatalkan pemilik proyek pada 13 Desember 2026, sehingga galeri tidak diubah.

## 17. Konvensi kode

- TypeScript mode ketat, komponen fungsi, tanpa `any`.
- `inti/` murni: tanpa DOM, React, `Date.now()` langsung, atau API Workers. Waktu dan acak selalu masuk sebagai parameter.
- Semua teks yang tampil ke pengguna berasal dari berkas teks (`app/jejak-setara/teks.ts`) atau dari konten, bukan ditulis langsung di komponen. Teks konsol ada di `teks-konsol.ts`, yang tidak diimpor layar pemain: modul yang diimpor kedua halaman masuk ke potongan kode bersama yang juga dimuat layar pemain (Build JS-04). Karena alasan yang sama, konsol tidak mengimpor `assets/manifest.ts`; keempat ikon konsol diimpor langsung dari berkas PNG yang sama. Potongan yang dimuat dinamis (`lazy`): layar kelas (JS-15), layar pratinjau penyunting di halaman pemain (`?pratinjau=1`), dan isian Susun kata di penyunting (keduanya sejak JS-27d), sehingga HP pemain dan konsol awal tidak mengunduhnya.
- Semua akses D1 lewat `server/jejak-setara/src/db/` dengan kueri berparameter, tanpa menyambung string SQL. Pengecualiannya hanya SQL semai bank awal (`scripts/jejak-setara/semai.mjs`), yang seperti berkas migrasi disusun sebagai teks dari berkas repositori lewat satu fungsi pengutip yang diuji (JS-05).
- Setiap pesan protokol baru menambah skema di `inti/protokol.ts` dan ujinya.
- Dependensi baru memerlukan izin tertulis pemilik proyek dan dicatat sebagai keputusan baru di bagian 1.

## 18. Panduan penyiapan server untuk pemilik proyek

Langkah ini dikerjakan pemilik proyek, dengan pendampingan agen dalam bahasa sederhana. Sejak keputusan 7 November 2026 (JA-14), penyiapan dimulai dengan **paket gratis**. Nomor langkah tetap, tetapi waktunya mengikuti tabel ini.

| Kapan | Langkah |
|---|---|
| Sebelum Build JS-03 | 1; 3 (hanya basis data uji); 4; 5; 6 (dua rahasia Cloudflare) |
| Sesudah hasil Build JS-03 di-push | 8 |
| Sebelum Build JS-04 | 6 (dua rahasia admin) |
| Sesudah hasil JS-04 di-push | 9 |
| Sebelum Build JS-15 (dikerjakan 23 Nov 2026) | 2, lalu peringatan anggaran dan batas pakai di hari yang sama (bagian 13) |
| Sebelum Build JS-16a (dikerjakan 24 Nov 2026) | 3 (basis data produksi) |
| Sesudah rilis produksi pertama (`Rilis: v0.9`) | 9 untuk produksi |
| Sebelum uji coba kelas (disarankan) | 7 |
| Saat rilis | 10 |

1. **Buat akun Cloudflare** di cloudflare.com dengan email Anda. Akun baru langsung memakai paket gratis (Workers Free), tanpa kartu.
2. **(Dikerjakan 23 November 2026, sebelum Build JS-15) Aktifkan paket Workers Paid** (US$5 per bulan) di menu Workers & Pages → Plans. Siapkan kartu yang bisa dipakai untuk pembayaran internasional, atau metode lain yang ditawarkan Cloudflare. Kode dan data tidak berubah; yang berubah hanya kuota (bagian 13.4).
3. **Buat basis data D1** di menu Storage & databases → D1 SQLite Database → Create Database (nama menu di dasbor per 24 November 2026). `jejak-setara-uji` dibuat sebelum Build JS-03; `jejak-setara` (produksi, lokasi Asia-Pacific) dibuat 24 November 2026, sebelum Build JS-16a. Salin **Database ID** dan kirimkan kepada agen. ID ini bukan rahasia.
4. **Buat token API** di My Profile → API Tokens → Create Token. Pakai templat "Edit Cloudflare Workers", lalu tambahkan izin D1 Edit. Salin tokennya; token hanya tampil sekali. **Jangan kirim token ke chat**; token hanya disimpan di GitHub (langkah 6).
5. **Catat Account ID** yang tampil di halaman Workers & Pages.
6. **Simpan rahasia di GitHub:** buka repositori `ruang-setara` → Settings → Secrets and variables → Actions → New repository secret. Sebelum Build JS-03: `CLOUDFLARE_API_TOKEN` dan `CLOUDFLARE_ACCOUNT_ID`. Sebelum Build JS-04: `JEJAK_ADMIN_EMAIL` dan `JEJAK_ADMIN_SANDI_SEMENTARA` (minimal 12 karakter).
7. **(Disarankan) Domain sendiri:** beli domain, tambahkan ke Cloudflare (paket gratis cukup untuk DNS), ganti *nameserver* di tempat membeli domain, lalu sambungkan domain ke Worker `jejak-setara` lewat Settings → Domains & Routes.
8. **Deploy pertama** ke lingkungan uji terjadi otomatis sesudah perubahan fitur server di-push ke `main`. Bila deploy pertama gagal karena akun belum punya subdomain `workers.dev`, buka Workers & Pages, pilih nama subdomain, lalu jalankan ulang alur kerja; agen memberi langkahnya. Agen memberi tahu alamat lingkungan uji.
9. **Buat akun admin pertama:** buka tab Actions di GitHub → "Jejak: admin awal" → Run workflow, isi "Nama tampilan", lalu klik tombol hijau Run workflow. Buka alamat konsol di ringkasan alur kerja, masuk dengan email `JEJAK_ADMIN_EMAIL` dan sandi sementara, lalu buat sandi baru. Untuk produksi (JS-16a): ganti isi `JEJAK_ADMIN_SANDI_SEMENTARA` lebih dulu, pilih lingkungan `produksi` di formulir, lalu sesudah masuk centang **Peninjau** pada akun Anda di menu Akun.
10. **Terbitkan ke produksi:** sesudah membalas `Rilis: vX.Y`, buka Actions → "Jejak: produksi" → Run workflow, isi nomor rilis (misalnya `v0.9`), lalu klik Run workflow. Kotak darurat hanya dicentang untuk perbaikan mendesak saat ada kelas yang sedang berjalan (JS-16a).

Kunci rahasia Worker (`KUNCI_TIKET`, `KUNCI_SANDI`, `KUNCI_IP`) dibuat oleh alur kerja deploy dengan nilai acak, sehingga pemilik proyek tidak perlu mengetiknya (bagian 4.5).
