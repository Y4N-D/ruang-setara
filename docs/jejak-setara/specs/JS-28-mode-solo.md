# JS-28 — Mode solo ("Latihan sendiri")

Status: **Disetujui (16 Des 2026, `Spesifikasi disetujui: JS-28`; D-1 sampai D-8 = a)**. Spesifikasi ditulis 14 Des 2026. Dasarnya Plan JS-28 yang disetujui 14 Des 2026 (`Setuju: JS-28`, jadi usulan 1 sampai 14 = a), ditambah jawaban awal pemilik proyek `1a 2b 3a 4a 5a 6a` (KT-21). Build dimulai sesudah v1.3 dirilis (terpasang di produksi 17 Des 2026). JS-28a (server, protokol, dan konsol) dibangun dan diuji 17 Des 2026 di atas `main` commit `1d976b2` ([laporan](../tests/JS-28a-hasil.md); bagian "Catatan Build JS-28a" di akhir dokumen ini). JS-28b (layar pemain) menyusul. JS-28a diterima 18 Des 2026 (`Diterima: JS-28a`). **Tambahan T-1** (beranda dan latihan tanpa kode, di akhir dokumen ini) ditulis 18 Des 2026 dan menunggu `Spesifikasi disetujui: JS-28 T-1`; JS-28b dibangun bersama T-1. T-1 disetujui 18 Des 2026 (`Spesifikasi disetujui: JS-28 T-1`; D-9 sampai D-26 = a). JS-28b dan T-1 dibangun dan diuji 18 Des 2026 dalam mode folder lokal di atas `main` commit `fce0def` ([laporan](../tests/JS-28b-hasil.md); bagian "Catatan Build JS-28b dan T-1" di akhir dokumen ini) dan diterima 18 Des 2026 (`Diterima: JS-28b`; commit `db97b54`).

## Ringkasan

Siswa bisa berlatih sendiri di luar sesi kelas, misalnya di rumah sebelum atau sesudah pelajaran, atau saat tidak masuk dan tertinggal. Di layar, mode ini disebut **"Latihan sendiri"**; di kode dan dokumen disebut **latihan**.

- Guru atau admin membuat **kode latihan** 6 huruf atau angka di halaman konsol baru "Latihan": label, paket, masa berlaku, dan batas sesi per hari. Guru membagikan kodenya, tautannya (`{alamat}/?latihan={KODE}`), atau kode QR-nya.
- Siswa membuka tautan atau mengetik kode di layar Kode lewat "Latihan sendiri", memilih lama latihan (5 atau 10 menit) dan avatar, lalu mengetuk "Mulai latihan". Siswa tidak perlu akun dan tidak memilih nama.
- Satu sesi latihan adalah satu Durable Object `RuangJejak` dalam **mode latihan**: satu pemain, peta, kejadian, ketujuh bentuk Langkah 1, skill, kotak, dan aturan skor yang sama dengan ruang kelas, tanpa pemain lain, peringkat, layar kelas, atau pembahasan kelas. Server tetap berwenang atas waktu, kunci jawaban, skor, skill, dan kotak (aturan wajib 2).
- Siswa bisa menjeda dan melanjutkan. Latihan dijeda otomatis bila sambungan putus. Total jeda paling lama 5 menit.
- Di akhir, rekap latihan menampilkan skor tanpa peringkat, pembahasan setiap kejadian yang dijawab beserta kartu dampak, daftar kejadian yang belum dijawab tanpa kunci, refleksi, dan "Latihan lagi".
- **Hasil latihan tidak disimpan** dan tidak masuk statistik. D1 hanya menyimpan baris kode latihan dan satu baris per sesi tanpa data pemain, untuk batas biaya dan hitungan sesi yang dilihat guru.
- Pengaman biaya: batas sesi per kode per hari, batas sesi latihan per hari dan serentak per lingkungan (terpisah dari batas ruang kelas), pembatas per alamat, dan masa hidup sesi.
- Migrasi `0003_latihan.sql`. `PROTOKOL_VERSI` tetap 6; `PROTOKOL_TAMBAHAN` naik ke 3, dan hanya rute latihan yang memerlukannya.
- Dibangun dalam dua bagian berurutan yang dirilis bersama sebagai v1.4: **JS-28a** (server, migrasi, konsol, pengaman) lalu **JS-28b** (layar pemain).

## Kaitan PRD

- Kebutuhan baru JFR-58 sampai JFR-62 (P1, v1.4), ditulis di PRD 7 bagian K.
- PRD 4 (pemakaian di luar kelas), 6 (alur latihan), 13 (privasi), 14 (biaya), 16 (catatan ukuran ketepatan Langkah 1), 17 (v1.4), 19 (M5 tanpa tautan galeri), dan 20 (KT-08 dan KT-21).
- Architecture 4.2 dan 4.5 (variabel dan pembatas), 5.2 dan 5.3 (data), 6.1 sampai 6.3 dan 6.7 (protokol), 7 (siklus sesi latihan), 10.2 (API), 12.1 dan 12.3 (keamanan dan data), 13 (biaya), dan 16 (integrasi).
- Design System 3.3 dan 10 (layar latihan, jeda, rekap, halaman Latihan konsol).
- Spesifikasi yang dipakai ulang: JS-03 (sambungan, halo, sambung ulang), JS-08 (kejadian), JS-09 dan JS-18 (skill dan kotak), JS-11 (rekap), JS-14 (Menu dan Privasi), JS-22 (pengaman biaya dan penghitung pemakaian), JS-25 (tambahan protokol), dan JS-27 (bentuk Langkah 1).

## Berkas

| Berkas | Jenis | Isi | Bagian |
|---|---|---|---|
| `server/jejak-setara/migrations/0003_latihan.sql` | Baru | Tabel `latihan` dan `latihan_sesi` (bagian "Data, protokol, API, dan migrasi") | a |
| `app/jejak-setara/inti/latihan.ts` | Baru | Konstanta, pola kode, skema isi API, kode galat, `hariWita`, dan aturan batas murni (P-1 sampai P-12) | a |
| `app/jejak-setara/inti/protokol.ts`, `versi.ts`, `ruang.ts`, `tipe.ts` | Diubah | Pesan `latihan`, isian latihan di `selamat_datang`, `status_ruang`, dan `selesai`; `PROTOKOL_TAMBAHAN` 3; `tambahanDiperlukan` untuk latihan | a |
| `server/jejak-setara/src/api/latihan.ts` | Baru | Rute konsol dan publik latihan, serta sambungan `/ws/latihan/{sesiId}` | a |
| `server/jejak-setara/src/db/latihan.ts` | Baru | Kueri D1 latihan, termasuk sisipan sesi yang atomik | a |
| `server/jejak-setara/src/index.ts`, `env.ts`, `auth/izin.ts` | Diubah | Rute baru, variabel dan pembatas baru, izin `latihan.kelola`, pembersihan harian | a |
| `server/jejak-setara/wrangler.jsonc` | Diubah | `LATIHAN_HARIAN_MAKS`, `LATIHAN_AKTIF_MAKS`, dan pembatas `BATAS_LATIHAN` di ketiga lingkungan | a |
| `server/jejak-setara/src/ruang/inti-ruang.ts`, `RuangJejak.ts`, `rekap-ruang.ts`, `pengaman.ts` | Diubah | Mode latihan (P-20 sampai P-38) | a |
| `app/jejak-setara/admin/halaman/Latihan.tsx`, `admin/rute.ts`, `admin/Kerangka.tsx`, `admin/api.ts`, `teks-konsol.ts` | Baru dan diubah | Halaman Latihan di konsol (P-50 sampai P-58) | a |
| `app/jejak-setara/pemain/LayarLatihan.tsx` | Baru, dimuat dinamis | Isian kode latihan, layar masuk latihan, dan rekap latihan (P-60 sampai P-75) | b |
| `app/jejak-setara/pemain/App.tsx`, `Gabung.tsx`, `BilahAtas.tsx`, `PanelPengaturan.tsx`, `LayarRonde.tsx`, `jaringan.ts`, `teks.ts`, `styles/jejak.css` | Diubah | Tautan "Latihan sendiri", jeda latihan, bilah atas tanpa peringkat, dan panel Privasi latihan | b |
| `scripts/jejak-setara/simulasi-beban.mjs` | Diubah | Pilihan `--latihan {n}` (P-90) | a |
| Uji unit, server, dan ujung ke ujung (`e2e/jejak-setara/latihan.uji.ts`) | Baru dan diubah | Rencana uji | a dan b |
| `docs/jejak-setara/tests/JS-28a-hasil.md`, `JS-28b-hasil.md`, `rilis/v1.4.md` | Baru | Laporan uji dan catatan rilis | a dan b |

Tidak disentuh: berkas Sesi B dan Sesi C, Sehari Setara, galeri, `deploy-pages.yml`, dan alur kerja GitHub. Alur kerja "Jejak: uji" dan "Jejak: produksi" sudah menjalankan migrasi D1 baru, jadi tidak perlu diubah.

## Perilaku

### A. Kode latihan (konsol dan D1) — bagian a

- **P-1. Bentuk kode.** Kode latihan terdiri dari 6 karakter dari `ABJAD_KODE` yang sama dengan kode ruang (31 huruf dan angka tanpa huruf dan angka yang mirip). Pola: `POLA_KODE_LATIHAN = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/`. Isian siswa dinormalkan dengan cara yang sama dengan kode ruang (spasi dibuang, huruf kecil menjadi kapital) sebelum diperiksa.
- **P-2. Membuat kode.** Diberikan guru atau admin yang sudah masuk, ketika ia mengirim `POST /api/latihan` dengan label, paket, masa berlaku, dan batas harian yang sah, maka server membuat kode acak yang belum dipakai kode latihan lain yang belum dicabut (paling banyak 5 kali mencoba), menyimpan barisnya dengan `berlaku_sampai` = waktu buat + masa berlaku, lalu menjawab 201.
- **P-3. Isian.**
  - Label: 1–40 karakter (titik kode) sesudah dipangkas, tanpa karakter kendali.
  - Paket: paket aktif yang **siap untuk ruang biasa** (`paketSiapRuangBiasa`, sama dengan JS-10): semua kejadiannya terbit dengan semua rujukan terverifikasi.
  - Masa berlaku: 1, 3, 7, atau 14 hari (bawaan 7; D-8).
  - Batas sesi per hari: bilangan bulat 10–200 (bawaan 60).
- **P-4. Batas kode aktif.** Guru paling banyak punya 5 kode aktif (belum dicabut dan belum lewat `berlaku_sampai`). Kode keenam ditolak `LATIHAN_TERLALU_BANYAK` (409). Admin tidak dibatasi.
- **P-5. Melihat kode.** `GET /api/latihan` menjawab kode milik guru itu, atau semua kode untuk admin (dengan nama tampilan guru pemiliknya), yang masih aktif atau berakhir dan dicabut kurang dari 30 hari lalu. Urutannya: aktif dulu, lalu yang terbaru dibuat. Setiap kode membawa hitungan hari ini dan 7 hari terakhir (P-10).
- **P-6. Mencabut kode.** Guru pemilik atau admin mengirim `POST /api/latihan/{id}/cabut`. Server mengisi `dicabut_pada`. Sesudah itu kode itu ditolak untuk sesi baru (`LATIHAN_TIDAK_ADA`), sedangkan sesi yang sedang berjalan tetap sampai selesai. Mencabut kode yang sudah dicabut menjawab 200 tanpa mengubah apa pun. Kode milik guru lain menjawab 404 bagi guru.
- **P-7. Kode berakhir.** Kode dengan `berlaku_sampai` yang sudah lewat diperlakukan seperti kode yang dicabut untuk siswa, dan tampil "Berakhir" di konsol.
- **P-8. Hari (D-3).** Hitungan harian memakai tanggal WITA (UTC+8). `hariWita(ms)` mengembalikan `YYYY-MM-DD` dari `ms + 8 jam` dalam UTC. Hari baru mulai pukul 00.00 WITA.
- **P-9. Baris sesi.** Setiap sesi latihan yang berhasil dibuat punya satu baris `latihan_sesi`: id sesi (UUID), id kode latihan, id Durable Object, lama latihan, `dibuat_pada`, `hari`, lalu `selesai_pada`, `ditutup_pada`, dan `pemakaian_json` yang diisi Durable Object (P-37). Tidak ada nama, avatar, skor, jawaban, alamat IP, atau token.
- **P-10. Hitungan untuk guru.** Untuk setiap kode: `hariIni` = jumlah sesi dengan `hari` hari ini; `tujuhHari` = jumlah sesi dimulai dan jumlah sesi selesai (`selesai_pada` terisi) dengan `hari` dalam 7 hari terakhir, termasuk hari ini.
- **P-11. Ringkasan admin (D-4).** Untuk admin, `GET /api/latihan` juga menjawab `ringkasan`: jumlah sesi 30 hari terakhir, jumlah perkiraan permintaan Durable Object dan GB-detik dari `pemakaian_json` (P-37), jumlah sesi hari ini di seluruh lingkungan, dan `harianMaks` dari variabel lingkungan.
- **P-12. Pembersihan harian.** Pemicu harian 03.00 WITA yang sudah ada:
  - menandai sesi dengan `ditutup_pada` kosong yang dibuat lebih dari 1 jam lalu sebagai ditutup (jaring pengaman bila Durable Object gagal melapor);
  - menghapus kode latihan yang berakhir atau dicabut lebih dari 30 hari lalu (D-7), beserta baris sesinya.

### B. Memulai sesi latihan (API publik dan Worker) — bagian a

- **P-13. Memeriksa kode.** `GET /api/publik/latihan/{KODE}` (pembatas `BATAS_PUBLIK` yang sudah ada):
  - kode tidak berbentuk sah, tidak ada, dicabut, atau berakhir: 404 `LATIHAN_TIDAK_ADA`;
  - `LATIHAN_HARIAN_MAKS` bernilai 0: 503 `LATIHAN_MATI`;
  - paket tidak lagi siap atau tidak ada satu pun kejadian yang sah (P-15): 409 `LATIHAN_BELUM_SIAP`;
  - selain itu 200 `{ ada: true, label, paket: { nama, jumlahKejadian }, durasi: [5, 10] }`.
- **P-14. Memulai.** `POST /api/publik/latihan/{KODE}/mulai` dengan isi `{ durasiMenit: 5 | 10, avatar: 0–7 }` (lebih dari 200 byte ditolak):
  1. Tajuk `Origin` harus alamat Jejak Setara sendiri (`asalDiizinkan`, sama dengan sambungan WebSocket). Selain itu 403 `ASAL_DITOLAK`.
  2. Pembatas `BATAS_LATIHAN` per alamat (30 per 60 detik). Bila habis: 429 `TERLALU_SERING`.
  3. Kode dan paket diperiksa seperti P-13.
  4. Isi kejadian dimuat (P-15).
  5. Baris sesi disisipkan secara atomik (P-16). Bila ditolak, jawabannya menurut urutan pemeriksaan P-17.
  6. Durable Object baru dibuat dengan `newUniqueId()` dan petunjuk lokasi `apac`, lalu `/inisialisasi` dipanggil dengan data ruang mode latihan (P-20). Bila gagal: baris sesi ditandai ditutup dan jawabannya 503 `LATIHAN_GAGAL`.
  7. Jawaban 201 `{ sesiId, tambahan: 3 }`.
- **P-15. Isi kejadian.** Diambil saat sesi dimulai dengan aturan ruang biasa (`muatKejadian` dengan `uji = false`): versi terbit terbaru setiap kejadian paket yang semua rujukannya terverifikasi. Kejadian yang diarsipkan atau rujukannya tidak lagi terverifikasi dilewati. Penempatan memakai satu titik per kejadian (batas pemain 1). Bila tidak ada kejadian yang tersisa: `LATIHAN_BELUM_SIAP`.
- **P-16. Sisipan atomik.** Satu pernyataan `INSERT … SELECT … WHERE` menyisipkan baris sesi hanya bila ketiga syarat ini benar pada saat yang sama:
  - jumlah sesi kode itu dengan `hari` hari ini < `batas_harian` kode;
  - jumlah semua sesi dengan `hari` hari ini < `LATIHAN_HARIAN_MAKS`;
  - jumlah sesi aktif (`ditutup_pada` kosong dan `dibuat_pada` ≥ sekarang − 30 menit) < `LATIHAN_AKTIF_MAKS`.
  
  Dua permintaan yang datang bersamaan saat sisa kuota tinggal satu tidak bisa sama-sama berhasil.
- **P-17. Galat batas.** Bila sisipan ditolak, server membaca ulang hitungan lalu menjawab yang pertama cocok: 503 `LATIHAN_PENUH` (harian lingkungan), 429 `LATIHAN_KODE_PENUH` (harian kode), atau 503 `LATIHAN_SIBUK` (serentak).
- **P-18. Variabel.** `LATIHAN_HARIAN_MAKS` dan `LATIHAN_AKTIF_MAKS` adalah bilangan bulat 0–10.000. Bila kosong atau tidak sah, bawaannya 30 dan 10. Nilai di `wrangler.jsonc`: lokal 1.000 dan 1.000; uji 30 dan 10; produksi 120 dan 40. Keduanya tidak terkait `RUANG_AKTIF_MAKS`, sehingga sesi latihan tidak pernah mengurangi jatah ruang kelas, dan sebaliknya.
- **P-19. Sambungan.** `wss://{host}/ws/latihan/{sesiId}?tambahan={n}`: Worker memeriksa `Origin` dan `BATAS_WS` seperti `/ws/ruang/`, mencari baris sesi yang `ditutup_pada`-nya kosong, lalu meneruskan permintaan ke Durable Object dengan `X-Jejak-Peran: pemain`. Sesi yang tidak ada atau sudah ditutup: 404 `LATIHAN_BERAKHIR`.

### C. Durable Object dalam mode latihan — bagian a

- **P-20. Data ruang latihan.** `DataRuang` mendapat isian pilihan `latihan`:

  ```ts
  { sesiId: string; latihanId: string; judulPaket: string; avatar: number }
  ```

  Pengaturan latihan:
  - `durasiMenit` 5 atau 10;
  - `batasPemain` 1, `batasTerlambatMenit` 0;
  - kelima skill aktif;
  - `modeNomorAbsen` false, `uji` false, `modeNama` `daftar`.
  
  Tidak ada kode ruang dan tidak ada baris `ruang` di D1.
- **P-21. Halo pertama.** Diberikan ruang latihan berstatus `lobi` tanpa pemain, ketika `halo` tanpa `token` diterima, maka server langsung membuat pemain berkeidentitas tanpa `pilih_identitas`:
  - nama internal tetap `Kamu`, yang tidak pernah tampil;
  - avatar dari `DataRuang.latihan.avatar`;
  - warna tas `sun`.
  
  Lalu server mengirim `selamat_datang` dengan isian `latihan` (P-40), dan status langsung berpindah ke `hitung_mundur` (3 detik), lalu `main`, seperti tombol Mulai layar kelas.
- **P-22. Hanya satu pemain.**
  - `halo` tanpa token sesudah pemain dibuat dijawab `galat` `RUANG_PENUH`, lalu sambungan ditutup 4003.
  - `halo` dengan token yang cocok menyambung ulang seperti JS-03.
  - `kodeMasukUlang` dan `nomorAbsen` diabaikan di ruang latihan.
- **P-23. Tanpa layar kelas.** `/ws-kelas` dan semua aksi `kelola` (kunci, keluarkan, ganti nama, kode masuk ulang, dan tutup dari konsol) dijawab 404 untuk ruang latihan. `GET /kelola` tetap menjawab keadaan, untuk uji.
- **P-24. Jeda oleh pemain.** Diberikan status `main`, ketika pesan `latihan` `{ aksi: "jeda" }` diterima, maka status menjadi `jeda` seperti jeda guru (jam ronde dan jam cerita berhenti, putaran berhenti), dengan `alasanJeda` `pemain`.
- **P-25. Lanjut.** Diberikan status `jeda` dan pemain tersambung, ketika `latihan` `{ aksi: "lanjut" }` diterima, maka status kembali `main`, `berakhirPada` digeser sebesar lama jeda, dan lama jeda ditambahkan ke `jedaTerpakaiMs`.
- **P-26. Jeda otomatis.** Diberikan status `main`, ketika sambungan pemain satu-satunya putus (`sambunganPutus`), maka ruang dijeda dengan `alasanJeda` `putus`. Saat pemain tersambung lagi, status tetap `jeda`, dan pemain harus mengirim `lanjut` sendiri.
- **P-27. Batas jeda.** Total jeda satu sesi paling lama 5 menit (`JEDA_LATIHAN_MAKS_MS = 300_000`), dijumlahkan dari semua jeda, baik karena tombol maupun karena putus. Selama jeda, `sisaJedaMs` = 300.000 − `jedaTerpakaiMs` − (sekarang − `jedaSejak`), paling kecil 0. Tenggat "jeda habis" ikut dihitung dalam satu alarm ruang (Architecture 7). Saat sisa mencapai 0, ronde berakhir dengan `akhir` `jeda` (P-30).
- **P-28. Jeda yang ditolak.**
  - `jeda` saat sisa jeda 0 diabaikan.
  - `jeda` selain di status `main`, dan `lanjut` selain di status `jeda`, diabaikan tanpa dihitung pelanggaran.
  - `latihan` di ruang kelas biasa juga diabaikan tanpa dihitung pelanggaran.
- **P-29. Mengakhiri.** Diberikan status `main` atau `jeda`, ketika `latihan` `{ aksi: "akhiri" }` diterima, maka dialog yang terbuka ditutup dan ronde berakhir dengan `akhir` `pemain`.
- **P-30. Akhir ronde.** Ronde latihan berakhir karena waktu habis (`akhir` `waktu`), pemain (`pemain`), atau jeda habis (`jeda`). Server lalu:
  1. menghitung skor akhir (peringkat 1 dari 1);
  2. mengirim `selesai` dengan rekap latihan (P-41);
  3. mengubah status menjadi `selesai`.
  
  Tidak ada `ringkasan_json`, `peserta`, atau `jawaban` yang dikirim ke D1.
- **P-31. Ditutup.** Ruang latihan berstatus `ditutup` (sambungan pemain ditutup 4000):
  - 5 menit sesudah `selesai` (D-5);
  - 2 menit sesudah dibuat bila belum pernah ada `halo` yang diterima;
  - saat **masa hidup** habis: `dibuatPada` + 2 menit + lama latihan + 5 menit jeda + 5 menit. Bila ronde belum berakhir saat itu, ronde diakhiri lebih dulu dengan `akhir` `waktu`.
  
  Tutup otomatis 3 jam tanpa sambungan dan 6 jam sejak dibuat (ruang kelas) tidak dipakai di ruang latihan.
- **P-32. Menyambung ulang sesudah selesai.** Pemain yang menyambung ulang saat status `selesai` menerima `selesai` yang sama lagi.
- **P-33. Tanpa kiriman jawaban.** Di mode latihan, inti ruang tidak mengantrekan baris `peserta` atau `jawaban`. Statistik per kejadian (JFR-50), hasil ruang (JFR-49), riwayat ruang, dasbor, dan CSV tidak pernah memuat latihan.
- **P-34. Penyimpanan.** Sesudah status `ditutup`, satu baris kiriman `latihan_sesi` (P-37) dikirim lewat antrean kiriman dan percobaan ulang JS-22. Penyimpanan Durable Object dihapus begitu kiriman itu berhasil, atau paling lambat 24 jam sesudah kegagalan pertama (`KIRIMAN_BERHENTI_MS`). Batas 7 hari (`HAPUS_PAKSA_MS`) dan anggaran 200 alarm tetap berlaku.
- **P-35. Aturan permainan sama.** Gerak, kejadian, Langkah 1 dalam kedelapan bentuk, Langkah 2, Petunjuk, Lari cepat, Kompas, Teropong, Angkot, kotak, skor, dan batas pesan bekerja persis seperti ruang kelas (JS-07 sampai JS-27). Tidak ada `dunia_kelas`, `papan`, `kemajuan`, `pemain_baru`, atau `pemain_pergi`.
- **P-36. Peringkat.** `pribadi.peringkat` dan `selesai.peringkat` selalu 1, dan `selesai.jumlahPemain` 1. Layar pemain latihan tidak menampilkan peringkat (P-66).
- **P-37. Baris akhir sesi.** Kiriman `latihan_sesi` mengisi:
  - `selesai_pada` (waktu `selesai`, atau kosong bila ronde tidak pernah berakhir);
  - `ditutup_pada`;
  - `pemakaian_json`, berisi penghitung pemakaian JS-22 (sambungan, pesan masuk, alarm, baris SQLite ruang, dan perkiraan permintaan) ditambah `aktifMs`, yaitu jumlah waktu status `hitung_mundur`, `main`, `jeda`, dan `selesai` sampai ditutup. `aktifMs` dipakai untuk perkiraan GB-detik di ringkasan admin (`aktifMs` ÷ 1.000 × 0,125).
  
  Median dan sampel waktu pulang-pergi tidak disimpan.
- **P-38. Tambahan protokol.** `tambahanDiperlukan` bernilai 3 untuk ruang latihan. Sambungan dengan `?tambahan` di bawah 3 menerima `galat` `VERSI_BERBEDA` lalu ditutup 4005 sebelum `halo` (JS-25). Aturan ruang kelas tidak berubah: 2, 1, atau 0.

### D. Protokol — bagian a

- **P-40. `selamat_datang` latihan.** Isian pilihan `latihan: { judulPaket, jumlahKejadian, jedaMaksDetik: 300 }`. `saranNama` kosong, dan `pengaturan.batasPemain` 1. Isian ini hanya dikirim di ruang latihan.
- **P-41. `selesai` latihan.** Isian pilihan tingkat atas:
  - `akhir`: `waktu`, `pemain`, atau `jeda`;
  - `belum`: judul kejadian yang Langkah 1-nya belum dikunci, menurut urutan ruang, paling banyak 64.
  
  Setiap butir `rekap` latihan juga membawa:
  - `terjadi2`: teks "yang terjadi" untuk pilihan Langkah 2 pemain, atau `null` bila Langkah 2 belum dikunci;
  - `hak` dan `kewajiban` dari kartu dampak.
  
  Ruang kelas tidak mengirim isian ini, jadi pesannya sama persis dengan v1.3.
- **P-42. `status_ruang` latihan.** Selama `jeda` di ruang latihan, pesan ini membawa `sisaJedaMs` dan `alasanJeda` (`pemain` atau `putus`). Pesan dikirim saat jeda dimulai, saat pemain tersambung lagi, dan saat lanjut.
- **P-43. Pesan pemain `latihan`.** `{ aksi: "jeda" | "lanjut" | "akhiri" }`, dihitung dalam batas pesan per sambungan yang sudah ada.
- **P-44. `/api/sehat`.** Menjawab `"tambahan":3`. `PROTOKOL_VERSI` tetap 6.

### E. Halaman Latihan di konsol — bagian a

- **P-50. Menu.** Rute `#/latihan` dengan butir menu "Latihan" sesudah "Ruang", untuk guru dan admin.
- **P-51. Isi halaman.** Judul, kalimat pengantar, tombol "Kode latihan baru", lalu tabel kode (P-5) dengan kolom Kode, Label, Paket, Guru (hanya admin), Berlaku sampai, Hari ini, 7 hari terakhir, Status, dan Aksi. Bila belum ada kode: "Belum ada kode latihan.".
- **P-52. Dialog kode baru.**
  - Label: isian teks dengan penghitung "n/40".
  - Paket: pilihan dari `GET /api/ruang/pilihan` (sudah ada). Paket yang belum siap tampil nonaktif dengan "(belum siap)".
  - Berlaku: kelompok tombol 1, 3, 7, dan 14 hari, dengan 7 terpilih.
  - Batas sesi per hari: isian angka, bawaan 60.
  - Tombol "Buat kode" dan "Batal".
  
  Galat isian tampil di bawah isiannya. Sesudah berhasil, dialog tertutup, pita "Kode latihan {kode} dibuat." tampil, dan tabel dimuat ulang.
- **P-53. Salin tautan.** Menyalin `{asal}/?latihan={KODE}` ke papan klip, lalu menampilkan pita "Tautan disalin.". Bila papan klip tidak bisa dipakai, sebuah kotak teks berisi tautan yang sudah terpilih tampil dengan "Tautan belum tersalin. Salin dari kotak ini.".
- **P-54. Tampilkan QR.** Dialog berisi kode QR tautan (pembuat QR JS-16b, dimuat dinamis dari potongan layar kelas), kode dalam huruf judul besar, tautan, dan tombol "Tutup".
- **P-55. Cabut.** Dialog konfirmasi, lalu `POST …/cabut`, lalu pita "Kode latihan {kode} dicabut.". Tombol Salin, QR, dan Cabut hanya tampil untuk kode yang aktif.
- **P-56. Ringkasan admin (D-4).** Untuk admin, sebuah kotak di bawah tabel menampilkan ringkasan P-11.
- **P-57. Status.** Aktif (`leaf`), Berakhir (`mist`), dan Dicabut (`mist`), selalu bertulisan.
- **P-58. Akses.** Rute API latihan konsol memakai izin baru `latihan.kelola` (admin dan guru) dan pemeriksaan CSRF yang sama dengan rute ruang. Guru hanya melihat dan mencabut kodenya sendiri.

### F. Layar pemain — bagian b

- **P-60. Tautan di layar Kode.** Di bawah tombol "Masuk" dan di samping "Masuk dengan kode dari guru" ada tautan "Latihan sendiri". Mengetuknya membuka layar kode latihan.
- **P-61. Layar kode latihan.** Judul "Latihan sendiri", isian "Kode latihan" (6 karakter, huruf kapital otomatis, `inputmode="text"`, `autocapitalize="characters"`), petunjuk, tombol "Lanjut", dan tautan "Kembali". Isian yang tidak 6 karakter dari `ABJAD_KODE` menampilkan galat format tanpa menghubungi server.
- **P-62. Tautan langsung.** Halaman yang dibuka dengan `?latihan={KODE}` langsung memeriksa kode itu (P-13) tanpa layar Kode. Bila kodenya tidak sah, layar kode latihan tampil berisi kode itu beserta galatnya. Parameter itu dihapus dari alamat dengan `history.replaceState` begitu terbaca, agar memuat ulang tidak memeriksa ulang dengan diam-diam.
- **P-63. Layar masuk latihan (maket Plan JS-28).** Judul, nama paket dan jumlah kejadian, label dari guru, kelompok "Lama latihan" (5 menit terpilih; D-2), kelompok Avatar (8 avatar, belum ada yang terpilih), kalimat privasi, lalu baris kaki berisi Menu, suara, dan "Mulai latihan". "Mulai latihan" `aria-disabled` sampai avatar dipilih. Di layar setinggi 500 px atau kurang, keterangan paket dan label menjadi satu baris.
- **P-64. Memulai.** Mengetuk "Mulai latihan" menampilkan "Memulai latihan…", mengirim P-14, lalu menyambung ke `/ws/latihan/{sesiId}?tambahan=3` dengan `halo`. Token dari `selamat_datang` disimpan di `sessionStorage` tab itu di kunci khusus latihan, seperti token ruang. Galat P-13, P-14, dan P-17 tampil di layar masuk latihan dengan pita galat; pilihan siswa tetap.
- **P-65. Hitung mundur dan bermain.** Sama dengan ruang kelas, tanpa lobi. Peta mini, peta besar, dialog, skill, Kompas, dan pita bekerja seperti di kelas.
- **P-66. Bilah atas.** Skor tampil tanpa peringkat, dengan label pembaca layar "Skor {skor}".
- **P-67. Menu.** Panel Menu latihan menambah dua tombol di baris kaki, di kiri "Tutup": "Jeda latihan" (di laptop dengan tanda `P`) dan "Akhiri latihan". Tombol `P` di laptop menjeda dari dunia saat tidak ada dialog atau panel yang terbuka. **Diubah saat Build:** tombolnya `J`, karena `P` sudah membuka peta besar sejak JS-07 (Catatan Build JS-28b dan T-1, butir 1).
- **P-68. Akhiri.** "Akhiri latihan" membuka dialog konfirmasi. "Akhiri latihan" mengirim `latihan` `akhiri`, sedangkan "Lanjut berlatih" menutup dialog.
- **P-69. Lapisan jeda.** Saat `status_ruang` `jeda` diterima di latihan, lapisan `ink` 70% menampilkan:
  - judul "Latihan dijeda";
  - kalimat menurut `alasanJeda`;
  - "Sisa waktu jeda {m:ss}", berkurang setiap detik dari `sisaJedaMs` dan jam server;
  - kalimat akibat jeda habis;
  - tombol "Lanjutkan" (fokus awal) dan "Akhiri latihan".
  
  Pembaca layar mengumumkan judul dan kalimat alasan sekali saat jeda dimulai, bukan setiap detik. Menu dan suara tetap di atas lapisan seperti jeda guru.
- **P-70. Menyambung ulang.** Lapisan "Menyambung ulang…" yang sudah ada tampil di atas lapisan jeda. Sesudah tersambung lagi, lapisan jeda tampil dengan alasan `putus`.
- **P-71. Rekap latihan (maket Plan JS-28).**
  - Judul "Latihan selesai", lalu satu kalimat menurut `akhir`.
  - "Skormu {skor}", lalu "Dijawab {n} dari {jumlah} kejadian" dan "Langkah 1 tepat: {n}". Tanpa peringkat.
  - Tautan "Langsung ke refleksi".
  - Bagian "Pembahasan kejadian yang kamu jawab ({n})": setiap butir memakai susunan rekap JS-11 dan JS-27 (Langkah 1, Pilihanmu atau baris per butir, Jawaban tepat, Langkah 2, Pilihanmu, Pilihan yang tepat), ditambah "Yang terjadi" (bila Langkah 2 dikunci), "Hak yang terdampak", dan "Kewajiban terkait" sebelum "Rujukan".
  - Bagian "Belum kamu jawab ({n})" dengan kalimat ajakan dan daftar judul bernomor (dua kolom bila muat), tanpa kunci. Bagian ini tidak tampil bila `belum` kosong.
  - Refleksi JS-11.
  - Tombol "Latihan lagi" dan "Selesai".
  
  Menu dan suara berada di kanan judul seperti rekap kelas.
- **P-72. Latihan lagi.** Memeriksa ulang kode yang sama (P-13), lalu menampilkan layar masuk latihan dengan pilihan lama latihan dan avatar sebelumnya sudah terpilih (D-6). Siswa tetap mengetuk "Mulai latihan", dan sesi baru dihitung sebagai sesi baru (P-16).
- **P-73. Selesai.** Kembali ke layar Kode. Rekap dibuang dari memori.
- **P-74. Berakhir.** Bila sambungan ke sesi berakhir (404 `LATIHAN_BERAKHIR`, kode tutup 4000, atau gagal menyambung lebih dari 2 menit):
  - sebelum rekap: layar "Latihan sudah berakhir" dengan tombol "Kembali" ke layar Kode;
  - sesudah rekap: rekap tetap tampil dengan pita `mist` "Latihan sudah berakhir. Rekapmu tetap tampil sampai halaman ini ditutup.".
- **P-75. Privasi.** Panel Privasi dari Menu memakai teks latihan selama latihan berlangsung atau saat rekap latihan tampil.
- **P-76. Muatan dinamis.** Layar kode latihan, layar masuk latihan, dan rekap latihan berada di satu potongan `LayarLatihan` yang dimuat saat tautan "Latihan sendiri" diketuk, saat halaman dibuka dengan `?latihan=`, atau saat ronde latihan berakhir. Bila potongan gagal dimuat, layar Kode menampilkan galat jaringan yang sudah ada.

### G. Simulasi — bagian a

- **P-90.** `simulasi-beban.mjs --latihan {n} --detik {d}` membuat satu kode latihan lewat API konsol lokal, lalu menjalankan `n` bot yang masing-masing memulai sesi latihannya sendiri dengan jeda 0,5–1,5 detik dan bermain seperti bot ruang. Ringkasan mencatat:
  - pesan naik per pemain per detik;
  - perkiraan permintaan Durable Object per sesi 10 menit;
  - sesi yang ditolak per kode galat;
  - pemakaian dari `latihan_sesi.pemakaian_json`.
  
  Dengan `--latihan-jeda`, setiap bot menjeda 20 detik sekali.

## Beberapa pemain sekaligus

- Banyak siswa dengan satu kode latihan masing-masing mendapat sesi dan Durable Object sendiri. Mereka tidak saling melihat dan tidak saling memengaruhi, selain lewat batas P-16.
- Satu siswa yang membuka dua tab mendapat dua sesi terpisah, yang dihitung dua kali dalam batas.
- Sesi latihan dan ruang kelas berjalan bersamaan tanpa saling mengurangi batas (P-18). Satu siswa bisa berada di ruang kelas di satu tab dan latihan di tab lain.
- Dua permintaan mulai yang bersamaan pada sisa kuota terakhir: hanya satu yang berhasil (P-16).

## Status antarmuka

| Layar | Status |
|---|---|
| Layar Kode | Biasa dengan tautan baru "Latihan sendiri"; fokus mengikuti urutan Tab (isian kode ruang, Masuk, Masuk dengan kode dari guru, Latihan sendiri) |
| Kode latihan | Kosong (Lanjut nonaktif), terisi, galat format, memeriksa ("Memeriksa kode…", tombol nonaktif), galat server (P-13), galat jaringan, terlalu sering |
| Masuk latihan | Biasa, avatar belum dipilih (Mulai latihan `aria-disabled`), siap, memulai ("Memulai latihan…"), galat (P-14, P-17) dengan pilihan tetap, layanan berhenti (JS-22) |
| Menghubungkan | "Menghubungkan ke latihan…", lalu hitung mundur "Bersiap" |
| Bermain | Seperti ruang kelas; bilah atas tanpa peringkat; Menu dengan "Jeda latihan" dan "Akhiri latihan" |
| Dijeda | Lapisan jeda (P-69) dengan alasan `pemain` atau `putus`; sisa jeda berkurang; pada 0:00 rekap menyusul dari server |
| Terputus | "Menyambung ulang…" di atas dunia; server menjeda (P-26) |
| Menyambung ulang berhasil | Lapisan jeda dengan alasan `putus` |
| Konfirmasi akhiri | Dialog dengan dua tombol; fokus awal "Lanjut berlatih" |
| Rekap | Biasa; tanpa jawaban (`rekap` kosong): "Belum ada kejadian yang kamu jawab di latihan ini.", lalu bagian belum dijawab dan refleksi; berakhir (pita `mist`) |
| Berakhir sebelum rekap | Layar "Latihan sudah berakhir" dengan tombol "Kembali" |
| Versi lama | "Ada pembaruan. Muat ulang halaman." (JS-25) |
| Konsol: halaman Latihan | Memuat, kosong, daftar, galat muat ("Daftar kode latihan gagal dimuat. Coba lagi." dengan tombol "Coba lagi") |
| Konsol: dialog kode baru | Biasa, galat isian, menyimpan (tombol nonaktif), galat server (pita di dialog) |
| Konsol: QR dan cabut | Dialog terbuka; mencabut (tombol nonaktif); galat |

## Teks yang tampil (final)

**Layar pemain (`teks.ts`)**

| Kunci | Teks |
|---|---|
| `kode.latihan` | Latihan sendiri |
| `latihan.judul` | Latihan sendiri |
| `latihan.labelKode` | Kode latihan |
| `latihan.petunjukKode` | Ketik 6 huruf atau angka dari gurumu. |
| `latihan.lanjut` | Lanjut |
| `latihan.kembali` | Kembali |
| `latihan.memeriksa` | Memeriksa kode… |
| `latihan.galatFormat` | Kode latihan berisi 6 huruf atau angka. |
| `latihan.infoPaket` | {paket} · {n} kejadian |
| `latihan.dariGuru` | Dari gurumu: {label} |
| `latihan.kelompokLama` | Lama latihan |
| `latihan.lama` | {n} menit |
| `latihan.privasiSingkat` | Latihan tidak menyimpan nama, skor, atau jawabanmu. |
| `latihan.mulai` | Mulai latihan |
| `latihan.memulai` | Memulai latihan… |
| `latihan.menghubungkan` | Menghubungkan ke latihan… |
| `latihan.skor` | Skor {skor} |
| `latihan.menuJeda` | Jeda latihan |
| `latihan.menuAkhiri` | Akhiri latihan |
| `latihan.akhiriJudul` | Akhiri latihan? |
| `latihan.akhiriIsi` | Kejadian yang belum kamu jawab tidak dihitung. Rekap langsung tampil. |
| `latihan.akhiriYa` | Akhiri latihan |
| `latihan.akhiriTidak` | Lanjut berlatih |
| `latihan.jedaJudul` | Latihan dijeda |
| `latihan.jedaPemain` | Jam latihan berhenti. |
| `latihan.jedaPutus` | Latihan dijeda karena sambungan terputus. |
| `latihan.jedaSisa` | Sisa waktu jeda {waktu} |
| `latihan.jedaHabisKet` | Bila waktu jeda habis, latihan berakhir dan rekap tampil. |
| `latihan.lanjutkan` | Lanjutkan |
| `latihan.selesaiJudul` | Latihan selesai |
| `latihan.akhirWaktu` | Waktu latihan habis. |
| `latihan.akhirPemain` | Kamu mengakhiri latihan. |
| `latihan.akhirJeda` | Waktu jeda habis, jadi latihan berakhir. |
| `latihan.ringkasJawab` | Dijawab {n} dari {jumlah} kejadian |
| `latihan.ringkasTepat` | Langkah 1 tepat: {n} |
| `latihan.pembahasanJudul` | Pembahasan kejadian yang kamu jawab ({n}) |
| `latihan.belumJudul` | Belum kamu jawab ({n}) |
| `latihan.belumIsi` | Coba di latihan berikutnya. Letaknya diacak lagi. |
| `latihan.tanpaJawaban` | Belum ada kejadian yang kamu jawab di latihan ini. |
| `latihan.lagi` | Latihan lagi |
| `latihan.selesai` | Selesai |
| `latihan.pitaBerakhir` | Latihan sudah berakhir. Rekapmu tetap tampil sampai halaman ini ditutup. |
| `latihan.berakhirJudul` | Latihan sudah berakhir |
| `latihan.berakhirIsi` | Mulai latihan baru dengan kode dari gurumu. |

Rekap latihan memakai ulang `kartu.terjadi` ("Yang terjadi"), `kartu.hak` ("Hak yang terdampak"), dan `kartu.kewajiban` ("Kewajiban terkait"). Label Avatar, tombol Kembali, refleksi, dan "Langsung ke refleksi" memakai teks yang sudah ada.

**Galat latihan untuk pemain (`teks.ts`, `latihan.galat`)**

| Kode | Teks |
|---|---|
| `LATIHAN_TIDAK_ADA` | Kode latihan tidak ditemukan atau sudah tidak berlaku. Tanyakan kepada gurumu. |
| `LATIHAN_BELUM_SIAP` | Latihan ini belum bisa dipakai. Beri tahu gurumu. |
| `LATIHAN_KODE_PENUH` | Kode latihan ini sudah mencapai batas hari ini. Coba lagi besok. |
| `LATIHAN_PENUH` | Latihan sedang penuh hari ini. Coba lagi besok. |
| `LATIHAN_SIBUK` | Sedang banyak yang berlatih. Coba lagi beberapa menit lagi. |
| `LATIHAN_MATI` | Latihan sendiri sedang tidak tersedia. Coba lagi nanti. |
| `LATIHAN_GAGAL` | Latihan gagal dimulai. Coba lagi. |
| `LATIHAN_BERAKHIR` | Latihan ini sudah berakhir. |
| `TERLALU_SERING` | Terlalu banyak percobaan. Tunggu sebentar. (sudah ada) |
| Galat jaringan | Tidak bisa menghubungi server. Periksa wifi atau data selulermu. (sudah ada) |

**Panel Privasi selama latihan (`teks.ts`, `privasiLatihan`)**

| Bagian | Teks |
|---|---|
| Yang disimpan | Tidak ada. Nama, skor, dan jawabanmu tidak disimpan. |
| Untuk apa | Rekap untukmu sendiri. Gurumu hanya melihat berapa kali kode latihannya dipakai. |
| Siapa yang melihat | Hanya kamu, di layar ini. |
| Berapa lama | Rekap hilang saat halaman ditutup. |
| Yang tidak disimpan | Foto, lokasi, obrolan, dan alamat IP. Nama lengkap juga tidak diminta. |
| Di perangkat ini | Hanya tanda masuk dan pengaturan di tab ini. Keduanya hilang saat tab ditutup. (sudah ada) |

**Konsol (`teks-konsol.ts`)**

| Kunci | Teks |
|---|---|
| `menu.latihan` | Latihan |
| `latihan.judul` | Latihan sendiri |
| `latihan.pengantar` | Bagikan kode atau tautan latihan kepada siswa untuk berlatih sendiri di luar kelas. Hasil latihan tidak disimpan; di sini hanya tampil berapa kali kode dipakai. |
| `latihan.baru` | Kode latihan baru |
| `latihan.kosong` | Belum ada kode latihan. |
| `latihan.gagalMuat` | Daftar kode latihan gagal dimuat. Coba lagi. |
| `latihan.cobaLagi` | Coba lagi |
| Kolom | Kode · Label · Paket · Guru · Berlaku sampai · Hari ini · 7 hari terakhir · Status · Aksi |
| `latihan.hariIni` | {n} dari {batas} sesi |
| `latihan.tujuhHari` | {mulai} dimulai, {selesai} selesai |
| `latihan.status` | Aktif · Berakhir · Dicabut |
| `latihan.salin` | Salin tautan |
| `latihan.disalin` | Tautan disalin. |
| `latihan.gagalSalin` | Tautan belum tersalin. Salin dari kotak ini. |
| `latihan.qr` | Tampilkan QR |
| `latihan.cabut` | Cabut |
| `latihan.dialogJudul` | Kode latihan baru |
| `latihan.label` | Label |
| `latihan.labelKet` | Contoh: IX B, latihan minggu ini. Paling banyak 40 karakter. |
| `latihan.paket` | Paket |
| `latihan.paketBelum` | {nama} (belum siap) |
| `latihan.berlaku` | Berlaku |
| `latihan.hari` | {n} hari |
| `latihan.batas` | Batas sesi per hari |
| `latihan.batasKet` | 10 sampai 200. Satu siswa yang berlatih dua kali dihitung dua sesi. |
| `latihan.buat` | Buat kode |
| `latihan.dibuat` | Kode latihan {kode} dibuat. |
| `latihan.qrJudul` | Kode latihan {kode} |
| `latihan.qrIsi` | Pindai untuk membuka latihan, atau ketik kodenya lewat "Latihan sendiri" di halaman Jejak Setara. |
| `latihan.tutup` | Tutup |
| `latihan.cabutJudul` | Cabut kode {kode}? |
| `latihan.cabutIsi` | Siswa tidak bisa memulai latihan baru dengan kode ini. Latihan yang sedang berjalan tetap sampai selesai. |
| `latihan.cabutYa` | Cabut kode |
| `latihan.dicabut` | Kode latihan {kode} dicabut. |
| `latihan.ringkasanJudul` | Pemakaian latihan 30 hari |
| `latihan.ringkasanSesi` | {n} sesi |
| `latihan.ringkasanPermintaan` | Perkiraan permintaan Durable Object: {n} |
| `latihan.ringkasanDurasi` | Perkiraan durasi: {n} GB-detik |
| `latihan.ringkasanHariIni` | Hari ini: {n} dari {maks} sesi untuk seluruh lingkungan. |

**Galat konsol (`teks-konsol.ts`, `latihan.galat`)**

| Kode | Teks |
|---|---|
| `LABEL` (isian) | Label harus 1 sampai 40 karakter. |
| `BATAS` (isian) | Batas sesi per hari harus 10 sampai 200. |
| `PAKET_BELUM_SIAP` | Paket ini belum siap: semua kejadiannya harus terbit dengan rujukan terverifikasi. |
| `LATIHAN_TERLALU_BANYAK` | Kamu sudah punya 5 kode latihan aktif. Cabut salah satu dulu. |
| `KODE_HABIS` | Gagal membuat kode latihan. Coba lagi. |
| `LATIHAN_TIDAK_ADA` | Kode latihan tidak ditemukan. |

## Data, protokol, API, dan migrasi

### Migrasi `0003_latihan.sql`

```sql
-- JS-28: kode latihan dan sesi latihan, tanpa data pemain.
CREATE TABLE latihan (
  id TEXT PRIMARY KEY,
  kode TEXT NOT NULL,
  pemilik_id TEXT NOT NULL REFERENCES pengguna(id),
  label TEXT NOT NULL,
  paket_id TEXT NOT NULL REFERENCES paket(id),
  batas_harian INTEGER NOT NULL,
  dibuat_pada INTEGER NOT NULL,
  berlaku_sampai INTEGER NOT NULL,
  dicabut_pada INTEGER
);
CREATE UNIQUE INDEX latihan_kode_belum_dicabut ON latihan(kode) WHERE dicabut_pada IS NULL;
CREATE INDEX latihan_pemilik ON latihan(pemilik_id, berlaku_sampai);

CREATE TABLE latihan_sesi (
  id TEXT PRIMARY KEY,
  latihan_id TEXT NOT NULL REFERENCES latihan(id) ON DELETE CASCADE,
  do_id TEXT NOT NULL,
  durasi_menit INTEGER NOT NULL,
  dibuat_pada INTEGER NOT NULL,
  hari TEXT NOT NULL,
  selesai_pada INTEGER,
  ditutup_pada INTEGER,
  pemakaian_json TEXT
);
CREATE INDEX latihan_sesi_hari ON latihan_sesi(hari);
CREATE INDEX latihan_sesi_kode_hari ON latihan_sesi(latihan_id, hari);
CREATE INDEX latihan_sesi_aktif ON latihan_sesi(ditutup_pada, dibuat_pada);
```

Migrasi hanya menambah tabel, jadi v1.3 tetap berjalan di atasnya bila rilis dikembalikan. Kode latihan yang berakhir tetap mencegah kode yang sama dibuat ulang sampai dicabut atau dihapus (31⁶ ≈ 887 juta kemungkinan, sehingga bentrokan sangat jarang).

### Skema `zod` baru (`inti/latihan.ts` dan `inti/protokol.ts`)

```ts
export const POLA_KODE_LATIHAN = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/;
export const LABEL_LATIHAN_MAKS = 40;
export const MASA_LATIHAN_HARI = [1, 3, 7, 14] as const; // bawaan 7
export const BATAS_HARIAN_LATIHAN = { min: 10, maks: 200, bawaan: 60 } as const;
export const KODE_AKTIF_GURU_MAKS = 5;
export const DURASI_LATIHAN = [5, 10] as const;
export const JEDA_LATIHAN_MAKS_MS = 300_000;
export const LATIHAN_AKTIF_DIHITUNG_MS = 30 * 60_000;
export const KODE_GALAT_LATIHAN = [
  "LATIHAN_TIDAK_ADA", "LATIHAN_BELUM_SIAP", "LATIHAN_KODE_PENUH", "LATIHAN_PENUH",
  "LATIHAN_SIBUK", "LATIHAN_MATI", "LATIHAN_GAGAL", "LATIHAN_BERAKHIR", "LATIHAN_TERLALU_BANYAK",
] as const;

export const skemaLatihanBaru = z.object({
  label: z.string().max(200),          // dipangkas, lalu 1–40 titik kode tanpa karakter kendali
  paketId: z.string().uuid(),
  masaHari: z.union([z.literal(1), z.literal(3), z.literal(7), z.literal(14)]),
  batasHarian: z.number().int().min(10).max(200),
}).strict();

export const skemaMulaiLatihan = z.object({
  durasiMenit: z.union([z.literal(5), z.literal(10)]),
  avatar: z.number().int().min(0).max(7),
}).strict();

// Pemain → server (tambahan 3)
const pLatihan = pesan("latihan", () => ({ aksi: z.enum(["jeda", "lanjut", "akhiri"]) }));

// Server → pemain (isian pilihan, hanya di ruang latihan)
// selamat_datang:
latihan: z.object({
  judulPaket: teks(40),
  jumlahKejadian: angkaBulat(1, BATAS_PESAN.kejadianMaks),
  jedaMaksDetik: angkaBulat(0, 600),
}).strict().optional(),
// pengaturan.batasPemain: angkaBulat(1, BATAS_PESAN.pemainMaks)   (semula min 2; 1 hanya di latihan)
// status_ruang:
sisaJedaMs: angkaBulat(0, 600_000).optional(),
alasanJeda: z.enum(["pemain", "putus"]).optional(),
// selesai (tingkat atas):
akhir: z.enum(["waktu", "pemain", "jeda"]).optional(),
belum: z.array(teks(PANJANG_TEKS.judul)).max(BATAS_PESAN.kejadianMaks).optional(),
// selesai.rekap[] (per butir):
terjadi2: teks(PANJANG_TEKS.terjadi).nullable().optional(),
hak: teks(PANJANG_TEKS.hak).optional(),
kewajiban: teks(PANJANG_TEKS.kewajiban).optional(),
```

`PROTOKOL_TAMBAHAN` = 3, dengan komentar di `versi.ts`: "Tambahan 3 sejak JS-28: rute latihan, pesan `latihan`, dan isian latihan di `selamat_datang`, `status_ruang`, dan `selesai`. Hanya ruang latihan yang memerlukan tambahan 3."

### Rute API

| Metode dan jalur | Siapa | Isi dan jawaban |
|---|---|---|
| `GET /api/latihan` | Guru dan admin (`latihan.kelola`) | `{ latihan: [{ id, kode, label, paket: { id, nama }, guru?, batasHarian, dibuatPada, berlakuSampai, dicabutPada, status, hariIni, tujuhHari: { mulai, selesai } }], ringkasan? }`; `ringkasan` hanya untuk admin (P-11) |
| `POST /api/latihan` | Guru dan admin; CSRF | `skemaLatihanBaru` → 201 `{ latihan }`; 400 `ISI_SALAH` (dengan `isian`), 409 `PAKET_BELUM_SIAP`, 409 `LATIHAN_TERLALU_BANYAK`, 503 `KODE_HABIS` |
| `POST /api/latihan/{id}/cabut` | Pemilik atau admin; CSRF | 200 `{ latihan }`; 404 `LATIHAN_TIDAK_ADA` |
| `GET /api/publik/latihan/{KODE}` | Siapa saja; `BATAS_PUBLIK` | P-13 |
| `POST /api/publik/latihan/{KODE}/mulai` | Siapa saja; `Origin` dan `BATAS_LATIHAN` | `skemaMulaiLatihan` → P-14 |
| `wss://{host}/ws/latihan/{sesiId}?tambahan=3` | Pemain | P-19 |

Semua jawaban API membawa tajuk keamanan yang sudah ada (Architecture 12.2). Jalur `/api/latihan*` dan `/ws/latihan/*` dijawab 503 saat `DARURAT` (JS-22).

### `wrangler.jsonc`

- `vars`: `LATIHAN_HARIAN_MAKS` dan `LATIHAN_AKTIF_MAKS` (P-18).
- `ratelimits`: `{ "name": "BATAS_LATIHAN", "namespace_id": "3004" | "3104" | "3204", "simple": { "limit": 300 | 30 | 30, "period": 60 } }` untuk lokal, uji, dan produksi.

## Aset

Tidak ada aset baru. Yang dipakai ulang: ikon avatar A-09, `ikon_suara_*`, ikon emosi rekap, dan pembuat QR JS-16b. `manifest.ts` dan `CREDITS.md` tidak berubah, dan tidak ada permintaan untuk Sesi B (PB-3) atau Sesi C (PC-3).

## Keamanan dan privasi

- **Tidak ada data pemain yang disimpan** (KT-21, jawaban 6a). Durable Object latihan menyimpan keadaan permainan di SQLite-nya sendiri hanya sampai ditutup (P-34). D1 hanya menyimpan kode latihan (milik akun guru) dan baris sesi tanpa nama, avatar, skor, jawaban, alamat IP, atau token (P-9). Baris itu dihapus 30 hari sesudah kodenya berakhir atau dicabut (P-12).
- **Tanpa nama.** Siswa tidak memilih atau mengetik nama, jadi penyaring nama tidak dipakai.
- **Server tetap berwenang** atas waktu, kunci jawaban, skor, skill, dan kotak. Kunci dan umpan balik tetap dikirim sesudah jawaban dikunci (JA-05), sehingga kejadian buatan guru tidak terbaca dari lalu lintas latihan.
- **Kode latihan yang bocor.** Siapa pun yang memegang tautan bisa berlatih sampai batas kodenya (P-3, P-16) dan batas lingkungan. Guru mencabutnya dari konsol (P-6). Kebocoran tidak membuka data siswa, karena tidak ada yang disimpan.
- **Menebak kode.** 31⁶ kemungkinan, ditambah pembatas `BATAS_PUBLIK` dan `BATAS_LATIHAN`.
- **Membanjiri server.** `Origin`, pembatas per alamat, batas harian dan serentak, masa hidup sesi, dan anggaran alarm JS-22. `LATIHAN_HARIAN_MAKS` 0 mematikan latihan tanpa deploy kode, cukup dengan deploy variabel lewat "Jejak: produksi".
- **Alamat IP** hanya dipakai sesaat oleh pembatas laju Cloudflare dan tidak disimpan.
- **Biaya.** Hitungan terburuk dengan batas produksi 120 per hari: tambahan sekitar US$0,5 per bulan (Plan JS-28). Peringatan anggaran 3 USD dan batas pakai 5 USD tetap terpasang.
- **Anak di bawah umur.** Pemberitahuan privasi latihan (P-75) menyebut apa yang tidak disimpan. Guru tidak perlu meminta izin tambahan dari sekolah untuk latihan, karena tidak ada data siswa yang dikumpulkan. Kalimat ini masuk PRD 13.

## Di luar cakupan

- Hasil atau skor latihan yang dilihat guru, statistik latihan per kejadian, dan riwayat latihan siswa (KT-21, jawaban 6a).
- Papan peringkat latihan antarsiswa, rekor pribadi, dan penyimpanan apa pun di HP selain `sessionStorage` tab (jawaban 5a).
- Latihan tanpa kode guru atau tautan bebas untuk umum (jawaban 2b).
- Kejadian berstatus draf atau rujukan yang belum terverifikasi di latihan. Kebutuhan itu tetap ruang uji JFR-47 (JS-19).
- Lama latihan selain 5 dan 10 menit, mematikan skill per kode, dan memilih kejadian per kode di luar paket.
- Bantuan gerak dan daftar "Kejadian terdekat" (JS-26), juga di latihan.
- Latihan berkelompok di satu HP, mode tim, dan latihan tanpa jaringan.
- Mengubah ruang kelas, layar kelas, statistik, hasil, CSV, dan dasbor, selain pengecualian ruang latihan dari semuanya.
- Tautan galeri (JS-16d dibatalkan).

## DRAF untuk ditinjau pemilik proyek

Keputusan (16 Des 2026): semua DRAF memakai pilihan (a).


| Kode | Pertanyaan | (a, saran) | Alternatif |
|---|---|---|---|
| D-1 | Nama di layar | "Latihan sendiri" | (b) "Latihan mandiri"; (c) "Main sendiri" |
| D-2 | Lama latihan di layar masuk | 5 menit sudah terpilih, seperti maket | (b) Belum ada yang terpilih; siswa wajib memilih |
| D-3 | Batas hari untuk hitungan | 00.00 WITA (P-8), cocok dengan tanggal yang dilihat guru | (b) 00.00 UTC (08.00 WITA), sama dengan pergantian kuota harian Cloudflare |
| D-4 | Ringkasan pemakaian latihan untuk admin | Ada (P-11, P-56), agar biaya latihan bisa dipantau dari konsol | (b) Tidak ada; pemakaian dilihat di dasbor Cloudflare saja |
| D-5 | Kapan ruang latihan ditutup sesudah rekap | 5 menit sesudah `selesai`, agar HP yang menyambung ulang masih menerima rekap | (b) 1 menit; (c) segera sesudah `selesai` terkirim |
| D-6 | "Latihan lagi" | Pilihan lama latihan dan avatar sebelumnya sudah terpilih | (b) Siswa memilih ulang dari awal |
| D-7 | Masa simpan baris kode dan sesi | 30 hari sesudah kode berakhir atau dicabut | (b) 7 hari; (c) 12 bulan, sama dengan data ruang |
| D-8 | Pilihan masa berlaku | Tombol 1, 3, 7, dan 14 hari | (b) Isian angka 1–14 |

## Kriteria penerimaan

Tanda [a] atau [b] menunjukkan bagian yang membuktikannya.

- [ ] AC-1 [a] **Migrasi.** `0003_latihan.sql` membuat kedua tabel dan kelima indeks di D1 lokal. Migrasi `0001` dan `0002` tidak berubah. `db:migrasi:lokal` dan "Jejak: uji" menjalankan migrasi itu tanpa galat.
- [ ] AC-2 [a] **Membuat kode.** Uji server: isian sah menghasilkan 201 dengan kode yang cocok dengan `POLA_KODE_LATIHAN` dan `berlaku_sampai` sesuai masa; setiap isian tidak sah di P-3 menghasilkan 400 dengan `isian` yang tepat; paket belum siap menghasilkan 409; kode keenam guru menghasilkan 409 `LATIHAN_TERLALU_BANYAK`; admin tidak dibatasi.
- [ ] AC-3 [a] **Daftar dan cabut.** Guru hanya melihat dan mencabut kodenya sendiri (kode guru lain: 404); admin melihat semua dengan nama guru dan `ringkasan`; mencabut dua kali menjawab 200; kode yang dicabut atau berakhir ditolak `LATIHAN_TIDAK_ADA` oleh P-13 dan P-14.
- [ ] AC-4 [a] **Memeriksa dan memulai.** P-13 dan P-14 menjawab sesuai setiap cabangnya, termasuk `Origin` asing (403), `LATIHAN_MATI` saat harian 0, dan kejadian yang dilewati (P-15).
- [ ] AC-5 [a] **Batas atomik.** Uji server: dengan batas kode, batas harian lingkungan, dan batas aktif masing-masing disetel 2, permintaan ketiga ditolak dengan kode P-17 yang tepat. Dua puluh permintaan serentak dengan sisa kuota 1 menghasilkan tepat satu sesi.
- [ ] AC-6 [a] **Hari WITA.** `hariWita` mengembalikan tanggal yang benar di sekitar 15.59, 16.00, dan 16.01 UTC (23.59, 00.00, dan 00.01 WITA), dan hitungan `hariIni` berganti pada 00.00 WITA.
- [ ] AC-7 [a] **Halo dan mulai otomatis.** Uji inti ruang dengan jam tiruan: `halo` pertama membuat pemain berkeidentitas dengan avatar dari data ruang, `selamat_datang` membawa `latihan` dan `saranNama` kosong, lalu status `hitung_mundur` dan 3 detik kemudian `main`; `halo` kedua tanpa token ditolak 4003; token yang benar menyambung ulang.
- [ ] AC-8 [a] **Jeda.** `jeda`, `lanjut`, jeda otomatis saat putus, jeda yang tetap sesudah tersambung lagi, `sisaJedaMs` dan `alasanJeda` di `status_ruang`, `berakhirPada` yang bergeser, jeda total 5 menit yang mengakhiri ronde dengan `akhir` `jeda`, serta pesan yang diabaikan di P-28 (tanpa pelanggaran).
- [ ] AC-9 [a] **Akhir dan rekap.** Waktu habis, `akhiri`, dan jeda habis masing-masing menghasilkan `selesai` dengan `akhir` yang benar, `peringkat` 1, `jumlahPemain` 1, `belum` sesuai urutan ruang, dan setiap butir dengan `terjadi2`, `hak`, dan `kewajiban` yang cocok dengan isi kejadian, untuk Pilih satu dan sedikitnya satu kejadian dari setiap bentuk JS-27 (memakai kejadian uji K-901 sampai K-907).
- [ ] AC-10 [a] **Tanpa kiriman jawaban.** Sesudah satu sesi latihan dengan jawaban, tabel `ruang`, `peserta`, dan `jawaban` di D1 tidak bertambah; statistik, riwayat, dasbor, dan hasil tidak berubah; baris `latihan_sesi` terisi `selesai_pada`, `ditutup_pada`, dan `pemakaian_json` dengan `aktifMs`.
- [ ] AC-11 [a] **Penutupan dan penyimpanan.** Ruang latihan ditutup pada setiap tenggat P-31 (jam tiruan), dan penyimpanannya dihapus sesudah kiriman P-34 berhasil. `/ws-kelas` dan aksi kelola ruang latihan menjawab 404.
- [ ] AC-12 [a] **Protokol.** Skema menerima semua isian baru hanya dalam bentuk P-40 sampai P-43; pesan ruang kelas di uji yang sudah ada tetap lolos dan sama persis; sambungan latihan dengan `?tambahan=2` ditolak 4005; ruang kelas tetap menerima tambahan 0, 1, dan 2 menurut isinya; `/api/sehat` menjawab `"tambahan":3` dan protokol 6.
- [ ] AC-13 [a] **Konsol.** Uji ujung ke ujung: guru membuat kode, menyalin tautan, membuka QR, dan mencabut; tabel menampilkan hitungan hari ini dan 7 hari sesudah dua sesi bot; admin melihat kolom Guru dan ringkasan 30 hari; semua teks konsol sesuai bagian "Teks yang tampil (final)".
- [ ] AC-14 [a] **Pembersihan harian.** Uji server: pemicu harian menandai sesi yang lebih tua dari 1 jam sebagai ditutup, dan menghapus kode beserta sesinya 30 hari sesudah berakhir atau dicabut.
- [ ] AC-15 [a] **Regresi ruang kelas.** `content:check:jejak`, `test:jejak`, `test:jejak:server`, `build:jejak`, dan `test:e2e:jejak` lulus. `sim:beban` 1 ruang × 50 bot lulus dengan angka yang sebanding dengan laporan JS-27d.
- [ ] AC-16 [a] **Simulasi latihan.** `sim:beban --latihan 20 --detik 120` lokal: semua sesi berhasil, tanpa sambungan yang gagal pulih; perkiraan permintaan Durable Object per sesi 10 menit ≤ 300; data turun per pemain per 15 menit ≤ 0,2 MB. `--latihan-jeda` menunjukkan jeda dan lanjut tanpa koreksi gerak. Batas lokal yang disetel kecil menghasilkan galat P-17 yang dihitung di ringkasan.
- [ ] AC-17 [b] **Masuk latihan.** Uji ujung ke ujung di HP 640 × 360 dan laptop 1280 × 720: layar Kode → "Latihan sendiri" → kode → layar masuk (avatar wajib) → mulai → hitung mundur → bermain; tautan `?latihan=` langsung membuka layar masuk dan parameternya hilang dari alamat; setiap galat P-13 dan P-17 tampil dengan teks final.
- [ ] AC-18 [b] **Bermain, jeda, dan akhir.** Bilah atas tanpa peringkat; Menu memuat "Jeda latihan" dan "Akhiri latihan"; `P` menjeda di laptop; lapisan jeda menampilkan sisa waktu yang berkurang; wifi dimatikan 10 detik (proksi uji) lalu kembali menampilkan jeda dengan alasan putus; "Lanjutkan" melanjutkan; konfirmasi akhiri; jeda habis menghasilkan rekap.
- [ ] AC-19 [b] **Rekap.** Rekap sesuai P-71 untuk ketiga `akhir`, dengan kartu dampak dan bagian belum dijawab; "Latihan lagi" kembali ke layar masuk dengan pilihan sebelumnya; "Selesai" kembali ke layar Kode; pita berakhir tampil sesudah ruang ditutup.
- [ ] AC-20 [b] **Tampilan.** Tangkapan layar layar masuk, lapisan jeda, dan rekap di HP 731 × 411, 640 × 360, 610 × 343, laptop 1280 × 720, dan 1024 × 768: tanpa gulir mendatar; layar masuk bergulir paling banyak 8 px lebih banyak daripada layar identitas ruang kelas di ukuran yang sama; semua tombol ≥ 44 px; huruf dan warna sesuai Design System.
- [ ] AC-21 [b] **Aksesibilitas.** Seluruh latihan bisa dijalankan dengan papan ketik di laptop; fokus terlihat; lapisan jeda dan dialog akhiri menjebak fokus dan mengembalikannya; pengumuman jeda hanya sekali; semua tombol punya nama yang terbaca pembaca layar, dan makna status tidak hanya lewat warna.
- [ ] AC-22 [b] **Privasi.** Panel Privasi di latihan memakai teks latihan; `sessionStorage` hanya memuat token latihan dan pengaturan; `localStorage` tidak dipakai; tidak ada permintaan jaringan selain ke asal Jejak Setara.
- [ ] AC-23 [a, b] **Ukuran.** Muatan awal layar pemain naik ≤ 1,5 KB gzip dibanding v1.3; potongan `LayarLatihan` ≤ 3 KB gzip; konsol naik ≤ 5 KB gzip; layar kelas tidak naik. Semua butir `anggaran.mjs` lulus.
- [ ] AC-24 [a, b] **Dokumen.** Laporan `tests/JS-28a-hasil.md` dan `tests/JS-28b-hasil.md` (templat 12.3); `rilis/v1.4.md` (templat 12.4) dengan migrasi `0003`, variabel dan pembatas baru, `PROTOKOL_TAMBAHAN` 3, dan cara kembali ke v1.3 (P-18: `LATIHAN_HARIAN_MAKS` 0, tabel tidak dihapus).
- [ ] AC-25 [b] **Manual di lingkungan uji.** Butir "Manual di lingkungan uji" diperiksa pemilik proyek di HP sungguhan sesudah "Jejak: uji" hijau, dengan merek, tipe, dan peramban HP dicatat.

## Rencana uji

### Unit (`test:jejak`)

- `inti/latihan.test.ts`: pola kode, normalisasi, skema isian (semua batas P-3), `hariWita` (AC-6), dan perhitungan sisa jeda.
- `inti/protokol.test.ts`: isian latihan diterima dan ditolak sesuai P-40 sampai P-43; pesan ruang kelas lama tetap lolos.
- `inti/ruang.test.ts`: `tambahanDiperlukan` 3 untuk ruang latihan dan tetap untuk ruang kelas.
- Inti ruang mode latihan dengan jam tiruan (`inti-ruang.latihan.test.ts`): AC-7, AC-8, AC-9, P-31, P-33, dan P-36.
- `kerangka.test.ts`: teks final JS-28, `/api/sehat`, variabel dan pembatas di `wrangler.jsonc`, dan rute konsol.

### Server (`test:jejak:server`)

- Rute konsol dan publik latihan: AC-2 sampai AC-5, `DARURAT`, dan tajuk keamanan.
- Sisipan atomik dengan 20 permintaan serentak (AC-5).
- Durable Object latihan lewat `/ws/latihan/`: sambungan, `halo`, jeda, akhir, penutupan, kiriman `latihan_sesi`, dan penghapusan penyimpanan (AC-10, AC-11).
- Pemicu harian (AC-14).

### Ujung ke ujung (`test:e2e:jejak`), berkas `latihan.uji.ts` dan uji konsol

- Konsol: AC-13.
- Pemain: AC-17 sampai AC-22, dengan proksi jaringan yang sudah ada untuk putus 10 detik.
- Uji yang sudah ada dijalankan seluruhnya (AC-15).

### Beban

- `sim:beban` 1 ruang × 50 bot (regresi, wajib karena inti ruang berubah) dan `sim:beban --latihan 20` serta `--latihan-jeda` (AC-16). Uji beban jarak jauh tidak dijalankan kecuali pemilik proyek memintanya lewat "Jejak: uji beban".

### Manual di lingkungan uji

Sesudah "Jejak: uji" hijau untuk ZIP JS-28b:

1. Di konsol uji, buat kode latihan dengan paket yang siap, lalu salin tautannya dan kirim ke HP (misalnya lewat pesan ke diri sendiri).
2. Buka tautan di HP. Layar masuk latihan tampil. Pilih avatar dan 5 menit, lalu ketuk "Mulai latihan".
3. Jawab sedikitnya dua kejadian, satu di antaranya berbentuk baru JS-27. Pakai Petunjuk dan satu skill lain.
4. Ketuk Menu → "Jeda latihan", tunggu sisa jeda berkurang, lalu "Lanjutkan".
5. Matikan wifi HP sekitar 10 detik, lalu nyalakan lagi. Latihan tampil dijeda karena sambungan terputus. Ketuk "Lanjutkan".
6. Ketuk Menu → "Akhiri latihan" → "Akhiri latihan". Rekap tampil dengan kartu dampak dan daftar yang belum dijawab.
7. Ketuk "Latihan lagi", lalu mulai lagi dan biarkan waktu habis.
8. Di konsol, hitungan kode itu menunjukkan 2 sesi dimulai dan 2 selesai. Cabut kodenya, lalu buka tautan lagi di HP: tampil "Kode latihan tidak ditemukan atau sudah tidak berlaku. Tanyakan kepada gurumu."
9. Catat merek, tipe, dan peramban HP.

## Catatan Build JS-28a (17 Des 2026)

Penafsiran dan tambahan kecil saat membangun bagian a. Rinciannya di [laporan JS-28a](../tests/JS-28a-hasil.md), bagian "Temuan".

1. `skemaLatihanBaru` memeriksa `batasHarian` hanya sebagai bilangan bulat, dan `paketId` sebagai teks 1–64 karakter seperti `skemaRuangBaru`. Batas 10–200 dan label diperiksa `periksaLatihanBaru`, sehingga isian yang tidak sah dijawab 400 dengan `isian` yang tepat (AC-2), bukan 400 tanpa `isian`.
2. "Jeda terpakai" (`jedaTerpakaiMs` di P-25 dan P-27) memakai `WaktuRuang.jedaMs` yang sudah ada. Meta `waktu` menyimpan juga `alasanJeda` dan `akhirLatihan`.
3. Jeda otomatis saat putus (P-26) hanya terjadi bila sisa jeda masih ada, sama dengan P-28 untuk jeda oleh pemain. Bila sisa jeda 0, ronde berjalan terus sampai waktu habis.
4. `sisaJedaMs` dan `alasanJeda` hanya dikirim selama status `jeda` (P-42).
5. Isi `POST …/mulai` yang tidak sah atau lebih dari 200 byte dijawab 400 `PESAN_SALAH` ("Pesan tidak sah."), kode galat yang sudah ada.
6. Kait uji lokal baru `/api/uji/latihan/{sesiId}/statistik`, `/kejadian`, `/putuskan`, `/pindahkan`, dan `/tutup` (rute internal Durable Object `/tutup-uji`), hanya di `lokal`, untuk uji server, uji ujung ke ujung, dan `sim:beban --latihan`.
7. Pembuat QR dimuat dari potongan `LayarKelas` (ekspor ulang `GambarQr`), sehingga layar kelas tetap satu potongan dan ukurannya tidak naik (P-54, AC-23).
8. Baris akhir `latihan_sesi` tidak menimpa `ditutup_pada` yang sudah diisi pemicu harian. Penyimpanan Durable Object latihan juga dihapus bila kiriman sudah berhenti 24 jam sesudah kegagalan pertama (P-34).
9. `sim:beban --latihan-jeda` menafsirkan "menjeda 20 detik sekali" sebagai satu jeda 20 detik per bot pada saat acak di paruh pertama. Pilihan baru `--latihan-batas` mengatur batas sesi per hari kode latihan simulasi, agar galat P-17 bisa dihitung.
10. Uji yang membutuhkan paket siap untuk ruang biasa memakai D1 lokal sekali pakai (port 4311, 4325, dan 4330): versi kerja bank awal diterbitkan dan rujukannya ditandai terverifikasi hanya di D1 itu. D1 lingkungan uji dan produksi tidak tersentuh.


## Tambahan T-1. Beranda dan latihan tanpa kode (18 Des 2026)

Status: **DRAF, menunggu `Spesifikasi disetujui: JS-28 T-1`** (boleh dengan pilihan lain, misalnya `Spesifikasi disetujui: JS-28 T-1, D-9b`). Asal: permintaan pemilik proyek 18 Des 2026 sesudah `Diterima: JS-28a`, yaitu A (beranda layar pemain) dan B (siswa berlatih tanpa kode dari guru). Ditulis Sesi A di atas `main` commit `fce0def`. Permintaan B mengubah jawaban KT-21 nomor 2 (2b, "kode latihan dari guru") dan butir "Latihan tanpa kode guru" di "Di luar cakupan". T-1 dibangun bersama JS-28b, dan bagian a yang berubah diuji ulang.

Maket di balasan Gerbang 2 T-1 dibuat dengan CSS dan huruf hasil `build:jejak` di salinan `fce0def`. Latar maket memakai potongan gambar pratinjau Sesi C `preview/peta_pagi.png` sebagai pengganti potret dunia (T-1.4). Tangkapan layar maket tidak disimpan di repositori.

### Ringkasan

- **Beranda.** Halaman pemain tanpa parameter (`/`) kini membuka beranda bergaya layar judul Sehari Setara: latar dunia kampung, nama game, kalimat pengantar, dan lima tombol bertumpuk: "Mulai latihan", "Mode kompetitif", "Cara bermain", "Tentang", dan "Kembali ke Neraca Warga". Alamat dengan `?kode=` (QR dan tautan ruang) dan `?latihan=` (tautan kode latihan) tetap langsung ke layarnya tanpa beranda.
- **Latihan tanpa kode (saran D-9 a, campuran).** Admin memilih satu paket "latihan tanpa kode" di halaman Latihan konsol dan bisa mematikannya kapan saja. "Mulai latihan" langsung membuka layar masuk latihan dengan paket itu. Kode dari guru tetap ada lewat tautan "Punya kode dari guru?". Batas harian dan serentak lingkungan dibagi, sehingga latihan tanpa kode paling banyak memakai setengahnya dan kode guru selalu punya jatah sisanya.
- **Tanpa migrasi baru** (D-10 a): penanda latihan tanpa kode disimpan di tabel `pengaturan` yang sudah ada (migrasi `0001`) dan memakai satu baris `latihan` khusus. Migrasi `0003` tidak berubah. Protokol tidak berubah: `PROTOKOL_VERSI` tetap 6 dan `PROTOKOL_TAMBAHAN` tetap 3. Durable Object tidak berubah.
- Hitungan biaya terburuk tidak berubah (sekitar US$0,5 per bulan di produksi), karena batas lingkungan `LATIHAN_HARIAN_MAKS` 120 tetap.

### Perbandingan permintaan B (D-9)

| | (a, saran) Campuran | (b) Tanpa kode sama sekali |
|---|---|---|
| Siswa | "Mulai latihan" langsung ke layar masuk latihan dengan paket pilihan admin. Kode guru lewat "Punya kode dari guru?" dan tautan `?latihan=` | "Mulai latihan" langsung ke layar masuk latihan. Tidak ada isian kode latihan dan tautan `?latihan=` |
| Guru | Tetap membuat kode untuk paket kelasnya (misalnya paket yang berbeda dari paket ruang kelas, Risiko 4 Plan JS-28), membagikan tautan dan QR, mencabut, dan melihat hitungan per kode | Tidak bisa memilih paket untuk kelasnya dan tidak melihat hitungan per kelas. Halaman Latihan konsol menjadi halaman admin saja (paket dan nyala atau mati), dan bagian kode di konsol dihapus |
| Kode JS-28a yang berubah | Rute publik `…/latihan/umum` dan rute konsol `…/latihan/umum` baru di `api/latihan.ts`; sisipan atomik dengan syarat bagian tanpa kode; daftar kode tanpa baris khusus; pembersihan harian; kotak baru di halaman Latihan; dua variabel baru di `wrangler.jsonc`. Durable Object, protokol, dan uji yang ada tetap | Semua perubahan (a), ditambah: rute kode publik dan rute kode konsol dimatikan (404) atau dihapus, uji AC-2, AC-3, AC-5, dan AC-13 JS-28a ditulis ulang, dan sebagian halaman Latihan dibuang. Tabel `latihan` dan `latihan_sesi` tetap, karena migrasi hanya maju |
| Migrasi | Tidak perlu (D-10) | Tidak perlu |
| Batas biaya | Sama (batas lingkungan 120 per hari di produksi) | Sama |
| Penyalahgunaan | Siapa pun yang membuka Jejak Setara bisa berlatih. Bila bagian tanpa kode dihabiskan, kode guru tetap jalan dengan setengah batas lain, dan admin bisa mematikan latihan tanpa kode dari konsol tanpa deploy | Satu pihak bisa menghabiskan seluruh batas harian lingkungan untuk semua siswa. Satu-satunya rem adalah mematikan seluruh latihan (`LATIHAN_HARIAN_MAKS` 0, lewat deploy) |
| Privasi | Sama: tanpa nama, tanpa hasil, tanpa alamat IP tersimpan | Sama |

Saran: **(a)**. Siswa tetap bisa berlatih tanpa kode, sedangkan guru tidak kehilangan pilihan paket per kelas dan rem per kelas yang sudah dibangun di JS-28a. Perubahan pada bagian a kecil dan tidak menyentuh Durable Object.

Bila D-9 = b, bagian berikut tetap berlaku kecuali P-T11, P-T23, P-T24, baris guru di P-T19, dan pembagian kuota (D-11): latihan tanpa kode memakai seluruh batas lingkungan, rute kode publik dan `?latihan=` menjawab "Kode latihan tidak ditemukan…", bagian kode di halaman Latihan dihapus, dan AC-30 sampai AC-32 serta uji ulang JS-28a disesuaikan dalam tambahan spesifikasi sebelum Build.

### Perilaku

#### G. Beranda — bagian b

- **P-T1. Kapan tampil.** Diberikan halaman pemain dibuka tanpa parameter `kode` dan tanpa parameter `latihan`, maka beranda tampil sebagai layar pertama. Diberikan alamat dengan `?kode=`, maka layar Kode (P-T27) tampil dan memeriksa kode itu seperti sekarang (JS-03 P-50). Diberikan alamat dengan `?latihan=`, maka P-62 berlaku tanpa beranda. Bila kedua parameter ada, `latihan` yang dipakai dan parameter `kode` diabaikan.
- **P-T2. Isi.** Dari atas ke bawah: latar (P-T4), lalu satu panel bingkai piksel berisi judul "Jejak Setara" (huruf judul), kalimat pengantar, dan lima tombol bertumpuk dengan lebar sama, setinggi sedikitnya 48 px:
  1. "Mulai latihan" (tombol utama `sun`) → P-T12;
  2. "Mode kompetitif" → layar Kode (P-T27);
  3. "Cara bermain" → dialog Cara bermain (P-T30);
  4. "Tentang" → panel Tentang (P-T31);
  5. "Kembali ke Neraca Warga" → tautan `<a>` bergaya tombol ke `ALAMAT_NERACA_WARGA` di tab yang sama (tanpa `target`).
  
  Beranda tidak memuat penanda server, kalimat privasi singkat, Menu, atau tombol suara. Ketiganya tetap di layar Kode dan layar latihan.
- **P-T3. Tata letak (D-17).**
  - Tinggi layar lebih dari 500 px: satu kolom di tengah layar, panel selebar paling banyak 440 px. Judul 36 px, pengantar 20 px (17 px bila lebar 600 px atau kurang).
  - Tinggi layar 500 px atau kurang (HP mendatar): panel selebar paling banyak 600 px dengan dua kolom sama lebar, judul dan pengantar di kiri (rata tengah), lima tombol di kanan dengan jarak 6 px. Judul 28 px, pengantar 17 px.
  - Hasil maket: tanpa gulir dan tanpa gulir mendatar di HP 731 × 411, 640 × 360, dan 610 × 343, laptop 1280 × 720 dan 1024 × 768, serta HP tegak 360 × 640.
- **P-T4. Latar (D-16).** Potret dunia kampung yang digambar sekali oleh mesin dunia dari aset yang sudah dimuat layar pemain: pandangan 320 × 180 piksel logis yang berpusat di titik tengah gerbang lobi (`ID_GERBANG`), digeser 40 piksel logis ke atas agar gedung sekolah tampak, dengan lembar ubin masa pagi, objek peta, dan gerbang tertutup. Tidak ada pemain, penanda kejadian, kotak, label, atau garis pindai. Gambar diperbesar dengan skala bilangan bulat terkecil yang menutupi seluruh layar (dalam piksel perangkat), tanpa penghalusan, dan dipotong di tengah. Gambar digambar ulang hanya saat ukuran layar berubah, tanpa loop animasi. Tidak ada aset baru dari Sesi C.
- **P-T5. Latar sebelum aset siap.** Selama aset dunia belum termuat (`asetSiap` salah, JS-07), latar berwarna `mist`. Begitu aset siap, potret langsung tampil tanpa transisi. Bila aset gagal dimuat, latar tetap `mist`, dan beranda tetap bisa dipakai. Tombol beranda tidak menunggu aset; tombol "Masuk" di layar Kode tetap menunggu aset seperti sekarang.
- **P-T6. Fokus (D-26).** Saat halaman dibuka, fokus tidak dipindahkan (pembaca layar mulai dari judul). Saat kembali ke beranda dari layar lain, fokus pindah ke tombol beranda yang membuka alur itu ("Mulai latihan" atau "Mode kompetitif"). Panel Tentang dan dialog Cara bermain mengembalikan fokus ke tombolnya saat ditutup.
- **P-T7. HP tegak (D-25).** Beranda, layar Kode, dan layar latihan tidak menampilkan ajakan memutar HP; ajakan "Putar HP ke posisi mendatar" tetap hanya di layar dunia (JS-07 P-42).
- **P-T8. Tautan Neraca Warga.** Konstanta `ALAMAT_NERACA_WARGA = "https://y4n-d.github.io/neraca-warga/"` di berkas baru `app/jejak-setara/tautan-neraca-warga.ts`, satu-satunya tempat alamat itu ditulis. Tautan membawa teks pembaca layar " (situs lain)". Ini navigasi biasa, bukan permintaan jaringan halaman, jadi tidak menambah layanan pihak ketiga.

#### H. Latihan tanpa kode: server dan konsol — bagian a (diubah di T-1)

- **P-T10. Penanda.** Baris `pengaturan` dengan `kunci` = `latihan_umum` dan `nilai_json` = `{ "latihanId": "<uuid>", "nyala": true | false }`. Baris itu menunjuk **satu baris `latihan` khusus** ("baris tanpa kode") yang dibuat saat admin pertama kali menyalakan latihan tanpa kode:
  - `pemilik_id` = admin itu, `label` = "Latihan tanpa kode", `paket_id` = paket pilihan, `kode` = kode acak 6 karakter yang tidak pernah ditampilkan, `batas_harian` = nilai `LATIHAN_UMUM_HARIAN_MAKS` saat dibuat (hanya pengisi kolom; batas sebenarnya dari variabel, P-T14);
  - `berlaku_sampai` = waktu buat + 100 tahun, dan `dicabut_pada` selalu kosong. Mematikan hanya mengubah `nyala`, sehingga hitungan hari itu tetap terbawa bila dinyalakan lagi.
  - Mengganti paket mengubah `paket_id` baris yang sama.
- **P-T11. Baris tanpa kode di jalur kode.** Baris tanpa kode tidak tampil di tabel kode (P-5), tidak bisa dicabut lewat `…/cabut` (404 `LATIHAN_TIDAK_ADA`), tidak dihitung dalam 5 kode aktif guru (P-4), dan kodenya ditolak `LATIHAN_TIDAK_ADA` di P-13 dan P-14.
- **P-T12. Memeriksa latihan tanpa kode.** `GET /api/publik/latihan/umum` (pembatas `BATAS_PUBLIK`). Kata `umum` tidak pernah cocok dengan `POLA_KODE_LATIHAN` (4 huruf kecil), jadi tidak bentrok dengan kode. Jawaban:
  - `LATIHAN_HARIAN_MAKS` bernilai 0: 503 `LATIHAN_MATI`;
  - tidak ada penanda, `nyala` salah, baris tanpa kode tidak ada, atau `LATIHAN_UMUM_HARIAN_MAKS` efektif 0: 404 `LATIHAN_UMUM_MATI`;
  - paket tidak lagi siap atau tidak ada kejadian yang sah (P-15): 409 `LATIHAN_BELUM_SIAP`;
  - selain itu 200 `{ ada: true, umum: true, label: "", paket: { nama, jumlahKejadian }, durasi: [5, 10] }`.
- **P-T13. Memulai latihan tanpa kode.** `POST /api/publik/latihan/umum/mulai` dengan isi P-14. Urutannya sama dengan P-14 (`Origin`, `BATAS_LATIHAN`, isi, P-T12, kejadian, sisipan, Durable Object, 201 `{ sesiId, tambahan: 3 }`), dengan sisipan P-T14. Durable Object menerima `DataRuang.latihan` yang sama dengan P-20 (`latihanId` = id baris tanpa kode), jadi permainan, rekap, dan kiriman `latihan_sesi` sama persis dengan latihan berkode.
- **P-T14. Pembagian kuota (D-11).** Satu pernyataan `INSERT … SELECT … WHERE` menyisipkan sesi tanpa kode hanya bila keempat syarat ini benar sekaligus:
  - sesi hari ini di seluruh lingkungan < `LATIHAN_HARIAN_MAKS`;
  - sesi aktif di seluruh lingkungan < `LATIHAN_AKTIF_MAKS`;
  - sesi tanpa kode hari ini < `LATIHAN_UMUM_HARIAN_MAKS` efektif;
  - sesi tanpa kode yang aktif < `LATIHAN_UMUM_AKTIF_MAKS` efektif.
  
  "Efektif" berarti nilai variabel dijepit ke batas lingkungan yang sepadan (`min`). Sesi berkode tetap memakai P-16 tanpa perubahan, jadi kode guru selalu bisa memakai sisa batas lingkungan sesudah bagian tanpa kode. Bila sisipan ditolak, galat yang pertama cocok: 503 `LATIHAN_PENUH` (harian lingkungan), 503 `LATIHAN_UMUM_PENUH` (harian tanpa kode), lalu 503 `LATIHAN_SIBUK` (serentak).
- **P-T15. Variabel.** `LATIHAN_UMUM_HARIAN_MAKS` dan `LATIHAN_UMUM_AKTIF_MAKS`, bilangan bulat 0–10.000; bila kosong atau tidak sah, bawaannya 0 (latihan tanpa kode tidak bisa dipakai). Nilai di `wrangler.jsonc`: lokal 1.000 dan 1.000; uji 15 dan 5; produksi 60 dan 20 (setengah dari 30 dan 10, serta 120 dan 40). Variabel ini ikut deploy otomatis "Jejak: uji" dan "Jejak: produksi"; tidak ada langkah manual di Cloudflare.
- **P-T16. Konsol: membaca.** `GET /api/latihan` menambah isian `umum` untuk guru dan admin: `{ nyala, paket: { id, nama, siap } | null, harianMaks, aktifMaks }`, dan untuk admin juga `hariIni` dan `tujuhHari: { mulai, selesai }` (hitungan P-10 untuk baris tanpa kode). `harianMaks` dan `aktifMaks` adalah nilai efektif P-T14.
- **P-T17. Konsol: menyalakan dan mengganti paket.** `PUT /api/latihan/umum` dengan isi `{ paketId }` (admin saja, izin baru `latihan.umum`, CSRF):
  - paket tidak aktif: 400 `ISI_SALAH`; paket belum siap: 409 `PAKET_BELUM_SIAP`; `LATIHAN_UMUM_HARIAN_MAKS` efektif 0: 409 `LATIHAN_UMUM_TIDAK_BISA`;
  - belum ada baris tanpa kode: baris dibuat (P-T10), penanda ditulis dengan `nyala` benar, log audit `latihan.umum_nyala`;
  - sudah ada: `paket_id` diganti bila berbeda (log `latihan.umum_paket`) dan `nyala` menjadi benar (log `latihan.umum_nyala` bila sebelumnya mati);
  - jawaban 200 berisi `umum` (P-T16).
- **P-T18. Konsol: mematikan.** `POST /api/latihan/umum/matikan` (admin, `latihan.umum`, CSRF): `nyala` menjadi salah, log `latihan.umum_mati`, jawaban 200 berisi `umum`. Mematikan yang sudah mati menjawab 200 tanpa log. Sesi yang sedang berjalan tetap sampai selesai. Log audit hanya memuat id paket, tanpa data siswa.
- **P-T19. Halaman Latihan konsol.** Di bawah kalimat pengantar dan di atas tombol "Kode latihan baru":
  - **Admin:** kotak "Latihan tanpa kode" (gaya kotak ringkasan admin: panel `cream` bergaris kiri `sky-d` 4 px) berisi label status Nyala (`leaf`) atau Mati (`mist`) yang bertulisan, kalimat keterangan, pilihan Paket (paket belum siap nonaktif dengan "(belum siap)"), tombol "Nyalakan" (saat mati) atau "Simpan paket" (saat nyala, aktif bila paket berubah), tombol "Matikan" (saat nyala, bergaris `coral`, dengan dialog konfirmasi), dan dua baris hitungan. Bila paket yang dipakai tidak lagi siap, tampil peringatan `mango` berikon. Bila batas server 0, tombol "Nyalakan" `aria-disabled` dengan keterangannya.
  - **Guru:** satu baris keterangan tanpa tombol: nyala dengan nama paket, atau mati.
  - Pita sesudah aksi: dinyalakan, paket diganti, atau dimatikan.
- **P-T20. Pembersihan harian.** Pemicu harian P-12 juga menghapus baris `latihan_sesi` milik baris tanpa kode yang `dibuat_pada`-nya lebih dari 30 hari lalu (D-7 diterapkan per sesi, karena baris tanpa kode tidak pernah berakhir). Baris tanpa kode dan penandanya tidak pernah dihapus pemicu.
- **P-T21. Darurat dan pemeliharaan.** Rute baru ikut jalur `/api/latihan*` dan `/api/publik/latihan/*`, jadi dijawab 503 saat `DARURAT` (JS-22).

#### I. Alur layar pemain — bagian b (mengubah P-60 sampai P-76)

- **P-T22. "Mulai latihan".** Mengetuk tombol ini memuat potongan `LayarLatihan` (P-76) bila belum termuat, menampilkan layar sementara "Menyiapkan latihan…", lalu memeriksa P-T12:
  - 200: layar masuk latihan (P-63) dengan paket itu, **tanpa** baris "Dari gurumu: {label}", ditambah tautan "Punya kode dari guru?" (P-T23);
  - `LATIHAN_UMUM_MATI`: layar kode latihan (P-61) dengan pita `mist` "Latihan tanpa kode sedang tidak tersedia. Pakai kode latihan dari gurumu.";
  - `LATIHAN_MATI`, `LATIHAN_BELUM_SIAP`, `TERLALU_SERING`, atau galat jaringan: layar kode latihan dengan teks galat itu di pita galat;
  - potongan gagal dimuat: beranda tetap, dengan pita galat "Tidak bisa menghubungi server. Periksa wifi atau data selulermu." di bawah tombol.
- **P-T23. "Punya kode dari guru?"** Tombol teks bergaris bawah, sedikitnya 44 px tinggi, di kanan judul layar masuk latihan tanpa kode (judul dan tautan satu baris, membungkus bila tidak muat). Mengetuknya membuka layar kode latihan (P-61) dengan isian kosong. Pilihan lama latihan dan avatar dibuang.
- **P-T24. Galat saat memulai tanpa kode.** `LATIHAN_UMUM_PENUH`, `LATIHAN_PENUH`, `LATIHAN_SIBUK`, dan galat P-14 lain tampil di pita galat layar masuk latihan, dengan pilihan tetap (P-64), dan tautan "Punya kode dari guru?" tetap terlihat.
- **P-T25. Latihan lagi.** "Latihan lagi" (P-72) memeriksa ulang sumber yang sama: P-T12 untuk latihan tanpa kode, P-13 untuk latihan berkode. Bila latihan tanpa kode sudah dimatikan, P-T22 butir 2 berlaku.
- **P-T26. Nasib P-60 dan P-61 (D-19).** Tautan "Latihan sendiri" di layar Kode (P-60) **dihapus**, karena latihan kini dibuka dari beranda. Layar kode latihan (P-61) tetap, dan dicapai dari P-T22 butir 2 dan 3, P-T23, serta P-62 (`?latihan=` yang kodenya tidak sah).
- **P-T27. Layar Kode (D-18).** Judulnya menjadi "Mode kompetitif". Di bawah tombol "Masuk", tombol "Masuk dengan kode dari guru" dan tombol baru "Kembali" berbaris berdampingan (membungkus ke baris berikutnya bila tidak muat), agar tinggi layar Kode tidak bertambah. "Kembali" membuka beranda.
- **P-T28. Tujuan tombol kembali (D-20).**

  | Layar | Tombol | Tujuan |
  |---|---|---|
  | Layar Kode | Kembali | Beranda |
  | Layar kode latihan (P-61) | Kembali | Beranda |
  | Layar masuk latihan (P-63) | Kembali (baru, paling kiri di baris kaki, sebelum Menu dan suara) | Beranda |
  | Rekap latihan (P-73) | Selesai | Beranda |
  | Latihan sudah berakhir (P-74) | Kembali | Beranda |
  | Masuk dengan kode dari guru (JS-16b) | Kembali | Layar Kode (tidak berubah) |
  | Rekap kelas, Ruang ditutup, layar galat ruang | Kembali | Layar Kode (tidak berubah) |
  
  Kembali ke beranda menghentikan sambungan yang masih ada dan membuang rekap dari memori, seperti `kembali()` sekarang.
- **P-T29. Privasi dan pengaturan.** Panel Privasi latihan (P-75) dipakai juga untuk latihan tanpa kode. Kalimat "Gurumu hanya melihat berapa kali kode latihannya dipakai." tetap benar untuk kode guru; untuk latihan tanpa kode, admin hanya melihat jumlah sesi, jadi kalimatnya menjadi "Gurumu atau admin hanya melihat berapa kali latihan dipakai." untuk kedua sumber (lihat teks).

#### J. Dialog Cara bermain dan panel Tentang — bagian b

- **P-T30. Cara bermain (D-21, D-22).** Dialog dengan pola lembar JS-14 (judul, jebakan Tab, `Esc`, fokus kembali ke pembuka), selebar paling banyak 800 px. Isinya bagian-bagian berjudul kecil (huruf judul 13 px, `dusk`) dengan teks 16 px. Di layar selebar 760 px atau lebih dan setinggi 600 px atau lebih, bagian-bagian itu tersusun dua kolom, dan bagian "Kontrol" selebar dua kolom. Isi digulir di dalam wilayah isi (`tabindex="0"`, `role="region"`, berlabel "Isi cara bermain"), sedangkan judul dan tombol "Tutup" selalu terlihat. Komponennya berada di potongan dinamis `CaraBermain` yang dimuat saat tombolnya diketuk; bila gagal dimuat, pita galat jaringan tampil di beranda. Teks tombol keyboard memakai `<kbd>` bergaya tanda tombol laptop (huruf judul 13 px, garis `ink` 2 px, latar `sun`), dengan nama lengkap untuk pembaca layar.
- **P-T31. Tentang (D-23).** Panel Tentang JS-14 diperluas dan dipakai dari beranda maupun dari Menu: bagian Tujuan, Privasi, Versi, dan Kredit, lalu baris kaki "Privasi" (membuka panel Privasi sesuai keadaan: teks latihan selama latihan atau rekap latihan, selain itu teks kelas) dan "Tutup". Isi digulir di wilayah isi seperti P-T30. Versi diambil dari konstanta baru `VERSI_RILIS` di `inti/versi.ts` ("1.4"), yang dinaikkan di setiap catatan rilis; uji `kerangka.test.ts` memastikan nilainya sama dengan nomor berkas `rilis/vX.Y.md` terbaru.

### Teks yang tampil

Teks bertanda **DRAF** ditinjau pemilik proyek (D-14, D-15, D-22 sampai D-24). Yang lain final.

**Layar pemain (`teks.ts`)**

| Kunci | Teks |
|---|---|
| `beranda.pengantar` | **DRAF** Jelajahi kampung, periksa kejadian, dan pilih tindakan yang menghormati hak dan kewajiban. |
| `beranda.latihan` | **DRAF** Mulai latihan |
| `beranda.kompetitif` | **DRAF** Mode kompetitif |
| `beranda.cara` | Cara bermain |
| `beranda.tentang` | Tentang |
| `beranda.neraca` | Kembali ke Neraca Warga |
| `beranda.situsLain` | (situs lain) — hanya pembaca layar |
| `kode.judul` | Mode kompetitif |
| `kode.kembali` | Kembali |
| `latihan.menyiapkan` | Menyiapkan latihan… |
| `latihan.punyaKode` | Punya kode dari guru? |
| `latihan.umumMati` | **DRAF** Latihan tanpa kode sedang tidak tersedia. Pakai kode latihan dari gurumu. |
| `latihan.galat.LATIHAN_UMUM_MATI` | **DRAF** Latihan tanpa kode sedang tidak tersedia. Pakai kode latihan dari gurumu. |
| `latihan.galat.LATIHAN_UMUM_PENUH` | **DRAF** Latihan tanpa kode sudah penuh hari ini. Coba lagi besok, atau pakai kode latihan dari gurumu. |
| `privasiLatihan.untuk` (diubah) | Rekap untukmu sendiri. Gurumu atau admin hanya melihat berapa kali latihan dipakai. |
| `kode.latihan` (P-60) | Dihapus |

**Cara bermain (`teks.ts`, `cara`; DRAF D-22)**

| Bagian | Teks |
|---|---|
| Judul | Cara bermain |
| Tujuan | Jelajahi kampung dan cari penanda kejadian. Di setiap kejadian, kenali hak dan kewajiban yang terlibat, lalu pilih tindakan yang paling adil. |
| Kontrol: Di HP (posisi mendatar) | Jempol kiri: sentuh separuh kiri layar lalu geser untuk berjalan. Jempol kanan: ketuk Periksa dan tombol skill. |
| Kontrol: Di laptop | `W` `A` `S` `D`: berjalan (atau tombol panah). `E`: Periksa (atau Enter). `1`–`5`: skill. `M`: suara. `Esc`: menu. |
| Periksa | Dekati penanda kejadian sampai tombol Periksa menyala kuning, lalu ketuk Periksa. |
| Dua langkah menjawab | 1. Langkah 1: tunjukkan hak atau kewajiban yang terlibat. Bentuknya berganti-ganti, misalnya memilih, mengelompokkan, atau menyusun kata. 2. Langkah 2: pilih tindakanmu, lalu baca kartu dampaknya. Setiap langkah baru dihitung sesudah kamu mengetuk Kunci jawaban. |
| Skill dan kotak bantuan | Lewati kotak di peta untuk mengisi skill: Lari cepat, Kompas kejadian, Petunjuk, Teropong, dan Angkot. Ketuk tombol skill untuk memakainya. Gurumu bisa mematikan sebagian skill. |
| Peta | Ketuk peta kecil di kanan atas untuk membuka peta besar. Peta menunjukkan letakmu, halte, dan kejadian yang sudah terlihat. |
| Latihan dan mode kompetitif | Latihan: bermain sendiri kapan saja, tanpa nama dan tanpa peringkat. Hasilnya tidak disimpan. Mode kompetitif: bermain bersama kelas di ruang yang dibuat gurumu. Masuk dengan kode ruang dari layar guru, dan skormu bisa tampil di papan 10 besar. |
| Tutup | Tutup |
| Label wilayah isi | Isi cara bermain |

**Tentang (`teks.ts`, `tentang`; DRAF D-23)**

| Bagian | Teks |
|---|---|
| Tujuan | Jejak Setara melatih siswa mengenali hak dan kewajiban warga negara dalam kejadian sehari-hari, lalu memilih tindakan yang adil. Permainan ini bagian dari Ruang Setara untuk Pendidikan Pancasila kelas IX. |
| Privasi | Jejak Setara tidak meminta nama lengkap, foto, atau lokasimu. Latihan tidak menyimpan nama, skor, atau jawaban. Di mode kompetitif, nama pemain, avatar, jawaban, dan skormu disimpan untuk gurumu paling lama 12 bulan. |
| Versi | Versi {versi} |
| Kredit | Tiga baris kredit JS-14 yang sudah ada, tanpa perubahan |
| Kaki | Privasi · Tutup |
| Label wilayah isi | Isi tentang |

**Konsol (`teks-konsol.ts`; nama di layar D-15)**

| Kunci | Teks |
|---|---|
| `latihan.umumJudul` | Latihan tanpa kode |
| `latihan.umumKet` | Siswa bisa berlatih lewat tombol "Mulai latihan" di halaman Jejak Setara tanpa kode. Kode dari guru tetap bisa dipakai. |
| `latihan.umumNyala` · `latihan.umumMatiStatus` | Nyala · Mati |
| `latihan.umumPaket` | Paket |
| `latihan.umumNyalakan` | Nyalakan |
| `latihan.umumSimpan` | Simpan paket |
| `latihan.umumMatikan` | Matikan |
| `latihan.umumHariIni` | Hari ini: {n} dari {maks} sesi tanpa kode. Serentak paling banyak {aktif}. |
| `latihan.umumTujuh` | 7 hari terakhir: {mulai} dimulai, {selesai} selesai. |
| `latihan.umumBelumSiap` | Paket ini belum siap, jadi siswa belum bisa berlatih tanpa kode. Pilih paket lain. |
| `latihan.umumServer0` | Batas latihan tanpa kode di server bernilai 0, jadi latihan tanpa kode tidak bisa dinyalakan. |
| `latihan.umumGuruNyala` | Latihan tanpa kode sedang nyala dengan paket {paket}. |
| `latihan.umumGuruMati` | Latihan tanpa kode sedang mati. |
| `latihan.umumMatikanJudul` | Matikan latihan tanpa kode? |
| `latihan.umumMatikanIsi` | Siswa tidak bisa memulai latihan tanpa kode. Latihan yang sedang berjalan tetap sampai selesai. Kode dari guru tetap bisa dipakai. |
| `latihan.umumDinyalakan` | Latihan tanpa kode dinyalakan. |
| `latihan.umumDiganti` | Paket latihan tanpa kode diganti. |
| `latihan.umumDimatikan` | Latihan tanpa kode dimatikan. |
| `latihan.galat.LATIHAN_UMUM_TIDAK_BISA` | Batas latihan tanpa kode di server bernilai 0, jadi latihan tanpa kode tidak bisa dinyalakan. |

### Data, API, dan konfigurasi

- **Migrasi:** tidak ada (D-10 a). Tabel `pengaturan` (migrasi `0001`) menyimpan penanda P-T10, dan baris tanpa kode memakai tabel `latihan` (migrasi `0003`) tanpa kolom baru. Rilis v1.4 tetap hanya menerapkan `0003_latihan.sql` ke D1 produksi.
- **`inti/latihan.ts`:** `KODE_GALAT_LATIHAN` mendapat `LATIHAN_UMUM_MATI`, `LATIHAN_UMUM_PENUH`, dan `LATIHAN_UMUM_TIDAK_BISA`; skema `skemaLatihanUmum = z.object({ paketId: z.string().min(1).max(64) }).strict()`; konstanta `JALUR_UMUM = "umum"`, `KUNCI_PENGATURAN_UMUM = "latihan_umum"`, dan `LABEL_LATIHAN_UMUM = "Latihan tanpa kode"`; aturan murni `batasUmumEfektif(umum, lingkungan)`.
- **Rute:**

  | Metode dan jalur | Siapa | Isi dan jawaban |
  |---|---|---|
  | `GET /api/publik/latihan/umum` | Siapa saja; `BATAS_PUBLIK` | P-T12 |
  | `POST /api/publik/latihan/umum/mulai` | Siapa saja; `Origin` dan `BATAS_LATIHAN` | `skemaMulaiLatihan` → P-T13, P-T14 |
  | `GET /api/latihan` | Guru dan admin | Ditambah `umum` (P-T16) |
  | `PUT /api/latihan/umum` | Admin (`latihan.umum`); CSRF | `skemaLatihanUmum` → P-T17 |
  | `POST /api/latihan/umum/matikan` | Admin (`latihan.umum`); CSRF | P-T18 |

- **Izin:** aksi baru `latihan.umum` untuk admin saja di `auth/izin.ts` (matriks PRD 11.1).
- **`wrangler.jsonc`:** dua variabel P-T15 di ketiga lingkungan. Tidak ada pembatas laju baru (D-12 a).
- **Protokol dan Durable Object:** tidak berubah.

### Pengaman biaya dan penyalahgunaan

- **Batas lingkungan tetap:** `LATIHAN_HARIAN_MAKS` 120 dan `LATIHAN_AKTIF_MAKS` 40 di produksi (30 dan 10 di uji). Latihan tanpa kode paling banyak 60 sesi per hari dan 20 sesi serentak di produksi (15 dan 5 di uji), sehingga kode guru selalu punya sedikitnya 60 sesi per hari dan 20 sesi serentak.
- **Hitungan terburuk** (rumus Plan JS-28 usulan 4: setiap sesi 10 menit dengan jeda terpanjang, 115 GB-detik dan ±262 permintaan; kuota 400.000 GB-detik per bulan, dikurangi 15.000 GB-detik ruang kelas):

  | Keadaan per bulan (30 hari) | GB-detik | Di atas kuota | Permintaan | Perkiraan tambahan |
  |---|---|---|---|---|
  | Hanya latihan tanpa kode penuh, 60 sesi per hari (1.800 sesi) | ±207.000 | 0 | ±472.000 | ±US$0,07 |
  | Seluruh batas lingkungan penuh, 120 sesi per hari (3.600 sesi) | ±414.000 | ±29.000 (±US$0,36) | ±943.000 (±US$0,14) | **±US$0,50** (sama dengan JS-28) |
  | Bila batas lingkungan dinaikkan ke 180 sesi per hari | ±621.000 | ±236.000 (±US$2,95) | ±1,4 juta (±US$0,21) | ±US$3,2, di atas peringatan anggaran 3 USD |

  Jadi `LATIHAN_HARIAN_MAKS` produksi tetap 120. Peringatan anggaran 3 USD dan batas pakai 5 USD tetap terpasang.
- **Pembatas per alamat (D-12 a):** latihan tanpa kode memakai `BATAS_LATIHAN` yang sama (30 sesi baru per menit per alamat), karena satu wifi sekolah bisa membuat puluhan siswa tampil sebagai satu alamat. Pembatas yang lebih ketat akan menolak kelas yang berlatih bersama.
- **Bila bagian tanpa kode dihabiskan pihak lain:** siswa melihat `LATIHAN_UMUM_PENUH` sampai 00.00 WITA, dan kode guru tetap berjalan. Admin bisa mematikan latihan tanpa kode dari konsol seketika, tanpa deploy. Rem lama tetap berlaku: `LATIHAN_UMUM_HARIAN_MAKS` atau `LATIHAN_HARIAN_MAKS` 0 lewat deploy, dan "Jejak: hentikan" (JS-22).
- **Biaya membaca:** `GET …/latihan/umum` membaca D1 seperti P-13 (beberapa kueri kecil) dan dibatasi `BATAS_PUBLIK`. Tidak ada Durable Object yang dibuat sebelum `…/mulai`.
- **Simulasi:** `sim:beban --latihan-umum {n}` menjalankan bot yang memulai latihan tanpa kode, untuk mengukur pembagian kuota di lokal dengan batas kecil (`--latihan-umum-batas`).

### Privasi

- Tidak ada data baru tentang siswa. Sesi tanpa kode menulis baris `latihan_sesi` yang sama (P-9): tanpa nama, avatar, skor, jawaban, alamat IP, atau token, dan dihapus 30 hari sesudah dibuat (P-T20).
- Penanda di `pengaturan` hanya berisi id baris dan `nyala`. Log audit admin hanya berisi id paket.
- Beranda tidak meminta atau menyimpan apa pun, tidak memakai `localStorage`, dan tidak mengirim permintaan ke pihak ketiga. Tautan Neraca Warga adalah perpindahan halaman biasa atas ketukan siswa.
- Kalimat PRD 13 untuk latihan tetap benar; ditambah satu kalimat bahwa latihan tanpa kode juga tidak menyimpan data siswa.

### Aksesibilitas dan tampilan

- Beranda: `<main aria-labelledby>` dengan `<h1>`; latar `aria-hidden="true"`; lima tombol dalam daftar dengan urutan Tab sesuai urutan tampil; fokus terlihat (latar `sun`, sama dengan tombol lain); tautan Neraca Warga terbaca "Kembali ke Neraca Warga (situs lain)"; tanpa pintasan papan ketik baru.
- Dialog Cara bermain dan panel Tentang: pola lembar JS-14; wilayah isi bisa digulir dengan papan ketik; `Esc` menutup; makna tombol keyboard juga ditulis dengan kata.
- Layar masuk latihan tanpa kode: tautan "Punya kode dari guru?" sedikitnya 44 px tinggi, bergaris bawah, dengan fokus terlihat. Maket: gulir 13 px (731 × 411), 64 px (640 × 360), dan 81 px (610 × 343), sedangkan layar identitas ruang kelas yang dibuat ulang dengan cara sama bergulir 1, 52, dan 69 px; selisihnya 12 px. AC-20 untuk layar ini dilonggarkan dari +8 px menjadi +16 px.
- Tampilan diperiksa di HP 731 × 411, 640 × 360, 610 × 343, laptop 1280 × 720 dan 1024 × 768, serta HP tegak 360 × 640 (beranda dan dialog).

### Ukuran kode (mengubah AC-23)

| Butir | Batas JS-28 (AC-23) | Batas sesudah T-1 |
|---|---|---|
| Muatan awal layar pemain dibanding v1.3 | ≤ +1,5 KB gzip | ≤ **+3,0 KB** gzip (D-21 a; perkiraan: beranda, CSS, dan potret ±0,9 KB, Tentang ±0,2 KB, layar latihan di bundel utama ±1,0 KB, JS-28a +0,29 KB) |
| Potongan `LayarLatihan` | ≤ 3 KB gzip | ≤ **3,5 KB** gzip (alur tanpa kode) |
| Potongan `CaraBermain` (baru) | — | ≤ 1,5 KB gzip |
| Kode konsol dibanding v1.3 | ≤ +5 KB gzip | ≤ **+5,5 KB** gzip (kotak latihan tanpa kode ±0,8 KB; JS-28a +3,60 KB) |
| Layar kelas | Tidak naik | Tidak naik |

Bila D-21 = b (Cara bermain di bundel utama), batas muatan awal menjadi ≤ +4,0 KB gzip. Semua butir `anggaran.mjs` tetap harus lulus (kode layar pemain jauh di bawah 200 KB).

### Perubahan dokumen saat Build T-1

- PRD: bagian 4 (latihan tanpa kode), 6 (alur beranda dan latihan), 7 K (JFR-58 dan JFR-59 diubah, JFR-62 ditambah pembagian kuota, JFR-63 baru untuk beranda), 13, 14, 17 (v1.4 memuat beranda), 20 (KT-21 jawaban 2 menjadi "campuran", T-1), dan 21 (catatan keputusan).
- Architecture: 4.2 dan 4.5 (dua variabel), 5.2 (`pengaturan` `latihan_umum`), 9 (beranda dan potret dunia), 10.2 (rute), 10.4 (izin `latihan.umum`), 12.3, dan 13.6 (pembagian kuota dan tabel biaya di atas).
- Design System: 3.3 (beranda, layar Kode, tautan "Punya kode dari guru?") dan 10 (komponen beranda, dialog Cara bermain, kotak latihan tanpa kode di konsol).
- AGENTS tidak berubah.

### Di luar cakupan

- Aset baru dari Sesi C, musik atau bunyi di beranda, dan animasi latar.
- Memilih lebih dari satu paket tanpa kode, jadwal nyala otomatis, dan batas tanpa kode yang diisi admin di konsol (D-11 c).
- Batas per alamat per hari, tantangan anti-bot, atau layanan pemeriksa manusia pihak ketiga.
- Mengubah Sehari Setara (tautan JS-16c tetap ke alamat Jejak Setara, yang kini membuka beranda) dan galeri.
- Mengubah alur ruang kelas selain judul dan tombol "Kembali" di layar Kode.

### DRAF untuk ditinjau pemilik proyek (T-1)

| Kode | Pertanyaan | (a, saran) | Alternatif |
|---|---|---|---|
| D-9 | Latihan tanpa kode | Campuran: latihan tanpa kode dengan paket pilihan admin, kode guru tetap | (b) Tanpa kode sama sekali (perbandingan di atas) |
| D-10 | Penyimpanan penanda | Baris `pengaturan` dan satu baris `latihan` khusus, tanpa migrasi | (b) Migrasi `0004` yang menambah kolom `latihan.jenis`; rilis v1.4 lalu menerapkan dua migrasi |
| D-11 | Pembagian kuota | Variabel `LATIHAN_UMUM_HARIAN_MAKS` dan `LATIHAN_UMUM_AKTIF_MAKS`, setengah batas lingkungan (produksi 60 dan 20) | (b) Tanpa pembagian: latihan tanpa kode bisa memakai seluruh batas; (c) admin mengisi batas tanpa kode di konsol |
| D-12 | Pembatas per alamat | Sama dengan latihan berkode (30 per menit), karena wifi sekolah | (b) Pembatas baru 5 per menit per alamat untuk latihan tanpa kode |
| D-13 | Keadaan sesudah rilis v1.4 | Mati; admin menyalakannya di konsol produksi sesudah rilis (langkah di `rilis/v1.4.md`) | (b) Langsung nyala dengan paket pertama yang siap |
| D-14 | Tulisan dua tombol pertama | "Mulai latihan" dan "Mode kompetitif" (huruf kapital hanya di awal, aturan menulis Design System) | (b) "Mulai Latihan" dan "Mode Kompetitif" persis seperti permintaan |
| D-15 | Nama di konsol dan pesan siswa | "Latihan tanpa kode" | (b) "Latihan umum" |
| D-16 | Latar beranda | Potret dunia kampung (halaman sekolah, masa pagi) dari aset yang sudah dimuat | (b) Gambar medan `peta_medan_4.png` diperbesar; (c) warna `mist` saja |
| D-17 | Tata letak beranda | Satu kolom di layar tinggi; dua kolom di layar setinggi 500 px atau kurang (tanpa gulir di semua ukuran) | (b) Satu kolom di semua ukuran (HP mendatar perlu gulir) |
| D-18 | Judul layar Kode | "Mode kompetitif" | (b) Tetap "Jejak Setara" |
| D-19 | Tautan "Latihan sendiri" di layar Kode (P-60) | Dihapus | (b) Tetap ada, membuka layar kode latihan |
| D-20 | Tujuan tombol kembali | Tabel P-T28: alur latihan dan layar Kode ke beranda; alur ruang kelas tetap ke layar Kode | (b) Semua tombol kembali ke beranda |
| D-21 | Cara bermain | Potongan dinamis | (b) Di bundel utama (muatan awal ≤ +4,0 KB) |
| D-22 | Isi Cara bermain | Tabel "Cara bermain" di atas | Tulis perubahan kalimat yang diinginkan |
| D-23 | Isi Tentang | Tabel "Tentang" di atas, dengan "Versi 1.4" | Tulis perubahan kalimat yang diinginkan |
| D-24 | Kalimat pengantar beranda dan pesan latihan tanpa kode | Teks bertanda DRAF di tabel layar pemain | Tulis perubahan kalimat yang diinginkan |
| D-25 | Ajakan memutar HP | Tidak tampil di beranda dan layar formulir; tetap di dunia | (b) Juga tampil di beranda saat HP tegak |
| D-26 | Fokus beranda | Tanpa fokus paksa saat dibuka; fokus ke tombol pembuka saat kembali | (b) Fokus selalu ke "Mulai latihan", seperti layar judul Sehari Setara |

### Kriteria penerimaan (T-1)

- [ ] AC-26 [T-1] **Beranda tampil.** Uji ujung ke ujung: `/` menampilkan beranda dengan judul, pengantar, dan kelima tombol berteks final; "Kembali ke Neraca Warga" bertujuan `ALAMAT_NERACA_WARGA` tanpa `target`; `/?kode=…` dan `/?latihan=…` tidak menampilkan beranda; `kerangka.test.ts` memastikan alamat Neraca Warga hanya ditulis di satu konstanta.
- [ ] AC-27 [T-1] **Tampilan beranda.** Tangkapan layar di keenam ukuran (termasuk 360 × 640): tanpa gulir dan tanpa gulir mendatar, tombol ≥ 48 px, tata letak sesuai P-T3, latar potret sesudah aset siap dan `mist` sebelumnya, tanpa ajakan memutar HP.
- [ ] AC-28 [T-1] **Navigasi.** Setiap baris tabel P-T28 menuju layar yang benar, dan fokus sesuai P-T6. Layar Kode berjudul "Mode kompetitif", tanpa tautan "Latihan sendiri", dan tingginya di HP 610 × 343 tidak bertambah lebih dari 8 px dibanding v1.3.
- [ ] AC-29 [T-1] **Latihan tanpa kode di layar pemain.** "Mulai latihan" → layar masuk dengan paket tanpa kode dan "Punya kode dari guru?" → mulai → bermain → rekap → "Latihan lagi" memakai latihan tanpa kode lagi. Latihan tanpa kode mati → layar kode latihan dengan pita `mist`. `LATIHAN_UMUM_PENUH` tampil dengan teks final dan pilihan tetap. "Punya kode dari guru?" membuka layar kode latihan.
- [ ] AC-30 [T-1, a] **Server tanpa kode.** Uji server (D1 tiruan dan Worker lokal): setiap cabang P-T12 dan P-T13; P-T14 dengan batas tanpa kode harian dan serentak 2 sementara batas lingkungan 4: sesi tanpa kode ketiga ditolak `LATIHAN_UMUM_PENUH` atau `LATIHAN_SIBUK`, sedangkan kode guru masih bisa memulai dua sesi; 20 permintaan serentak dengan sisa kuota tanpa kode 1 menghasilkan tepat satu sesi; nilai variabel di atas batas lingkungan dijepit; kode internal baris tanpa kode ditolak di P-13 dan P-14; `DARURAT` menjawab 503.
- [ ] AC-31 [T-1, a] **Konsol tanpa kode.** Admin menyalakan, mengganti paket, dan mematikan (dengan konfirmasi); hitungan sesudah dua sesi bot; peringatan paket belum siap; tombol nonaktif saat batas server 0; guru hanya melihat satu baris tanpa tombol, dan `PUT …/umum` serta `POST …/umum/matikan` dari guru menjawab 403; tanpa CSRF 403; log audit berisi id paket saja; baris tanpa kode tidak tampil di tabel kode dan tidak bisa dicabut.
- [ ] AC-32 [T-1, a] **Pembersihan.** Pemicu harian menghapus sesi tanpa kode yang lebih dari 30 hari, tanpa menghapus baris tanpa kode dan penandanya; sesi berkode tetap mengikuti P-12.
- [ ] AC-33 [T-1] **Cara bermain dan Tentang.** Teks sesuai tabel (sesudah D-22 dan D-23 diputuskan); pola lembar (jebakan Tab, `Esc`, fokus kembali); wilayah isi bisa digulir dengan papan ketik; judul dan "Tutup" tetap terlihat di 610 × 343; "Privasi" di Tentang membuka panel yang sesuai; versi sama dengan berkas rilis terbaru.
- [ ] AC-34 [T-1] **Aksesibilitas.** Beranda, layar latihan tanpa kode, dan kedua dialog bisa dijalankan dengan papan ketik saja; nama tombol dan tautan terbaca pembaca layar; tidak ada makna yang hanya lewat warna (status Nyala dan Mati bertulisan).
- [ ] AC-35 [T-1] **Ukuran.** Tabel "Ukuran kode" terpenuhi, dan semua butir `anggaran.mjs` lulus.
- [ ] AC-36 [T-1] **Regresi dan uji ulang JS-28a.** Uji AC-2 sampai AC-5, AC-13, dan AC-14 JS-28a lulus tanpa perubahan harapan, kecuali uji konsol yang ditambah kotak tanpa kode. Uji ujung ke ujung lama yang membuka `/` mendapat satu langkah pembuka "Mode kompetitif" tanpa mengubah isi ujinya; yang membuka `/?kode=` tidak berubah. `sim:beban` 1 ruang × 50 bot, `--latihan 20`, dan `--latihan-umum 20` (dengan batas tanpa kode kecil) lulus, tanpa koreksi gerak dan dengan galat P-T14 yang terhitung.
- [ ] AC-37 [T-1] **Dokumen.** Laporan `tests/JS-28b-hasil.md` memuat T-1; `rilis/v1.4.md` memuat variabel baru, langkah menyalakan latihan tanpa kode di konsol produksi sesudah rilis (D-13), dan cara kembali ke v1.3; perubahan PRD, Architecture, dan Design System di atas.
- AC-25 (manual di lingkungan uji) ditambah butir T-1 di "Rencana uji" bagian manual.

### Rencana uji (T-1)

- **Unit (`test:jejak`):** `inti/latihan.test.ts` (kode galat baru, `skemaLatihanUmum`, `batasUmumEfektif`); `api-latihan.test.ts` (P-T10 sampai P-T21 dengan D1 tiruan, termasuk sisipan serentak); `kerangka.test.ts` (teks final T-1, konstanta Neraca Warga, `VERSI_RILIS`, variabel `wrangler.jsonc`, izin `latihan.umum`); uji komponen beranda (urutan tombol, fokus kembali).
- **Server (`test:jejak:server`):** `latihan.uji-server.ts` ditambah satu sesi tanpa kode lewat Worker lokal sampai baris `latihan_sesi` terisi.
- **Ujung ke ujung (`test:e2e:jejak`):** `beranda.uji.ts` baru (AC-26 sampai AC-28, AC-33, AC-34, dengan tangkapan layar di `tests/JS-28b/`); `latihan.uji.ts` (AC-17 sampai AC-22 dan AC-29); `latihan-konsol.uji.ts` ditambah AC-31; uji lama sesuai AC-36.
- **Beban:** AC-36.
- **Manual di lingkungan uji (tambahan untuk AC-25):**
  1. Buka alamat Jejak Setara uji tanpa kode. Beranda tampil dengan latar kampung. Coba "Cara bermain" dan "Tentang", lalu tutup.
  2. Di konsol uji sebagai admin, nyalakan latihan tanpa kode dengan paket yang siap.
  3. Di HP, ketuk "Mulai latihan", pilih avatar, lalu mulai. Mainkan sebentar dan akhiri. "Selesai" kembali ke beranda.
  4. Ketuk "Mulai latihan" lagi, lalu "Punya kode dari guru?", dan masuk dengan kode latihan dari konsol.
  5. Matikan latihan tanpa kode di konsol. Di HP, ketuk "Mulai latihan": layar kode latihan tampil dengan pita "Latihan tanpa kode sedang tidak tersedia…".
  6. Ketuk "Mode kompetitif": layar Kode berjudul "Mode kompetitif" dengan tombol "Kembali".
  7. Ketuk "Kembali ke Neraca Warga": halaman Neraca Warga terbuka di tab yang sama.

## Catatan Build JS-28b dan T-1 (18 Des 2026)

Penafsiran, keputusan, dan penyimpangan saat membangun layar pemain (P-60 sampai P-76) bersama Tambahan T-1. Rinciannya di [laporan JS-28b](../tests/JS-28b-hasil.md), bagian "Temuan".

1. **Tombol jeda `J`, bukan `P` (keputusan pemilik proyek, 18 Des 2026).** P-67 meminta `P` untuk menjeda, padahal `P` membuka peta besar sejak JS-07 (Plan JS-07), sehingga satu tekanan menjalankan keduanya. Pemilik proyek memilih `J`: di latihan, `J` menjeda dari dunia saat tidak ada dialog, panel, atau peta besar yang terbuka, dan `P` tetap membuka peta seperti di mode kompetitif. Tombol "Jeda latihan" di Menu bertanda `J` dengan `aria-keyshortcuts="J"`. Dialog Cara bermain tidak memuat `J` (tabel D-22 tidak berubah).
2. **Potret beranda (P-T4).** Pusat potret adalah pusat halaman lobi (`tengahLobi`) yang digeser 144 px ke atas, bukan pusat gerbang yang digeser 40 px, agar gedung sekolah tampak seperti di maket. Potret menggambar ubin pagi, objek, dan gerbang tertutup, tanpa tokoh.
3. **Letak teks dan gaya.** Teks yang hanya dipakai potongan dinamis ada di `teks-latihan.ts` (`TEKS_LATIHAN`, layar latihan) dan `teks-cara.ts` (`TEKS_CARA`), bukan di `teks.ts`, agar tidak ikut bundel utama layar pemain dan konsol. Gayanya di `styles/latihan.css` dan `styles/cara.css`, ikut potongannya. Isi teksnya persis tabel final; `kerangka.test.ts` membandingkan ketiga berkas dengan tabel.
4. **Alur sebelum bermain di potongan `LayarLatihan`.** Pemeriksaan kode, latihan tanpa kode, dan memulai sesi (`AlurLatihan`) ikut potongan dinamis. `App.tsx` hanya menyimpan keadaan sesi, sambungan, jeda, dan rekap.
5. **Teks QR di konsol (P-54) diubah** karena tautan "Latihan sendiri" di layar Kode dihapus (P-T26): dari `Pindai untuk membuka latihan, atau ketik kodenya lewat "Latihan sendiri" di halaman Jejak Setara.` menjadi `Pindai untuk membuka latihan. Bisa juga lewat halaman Jejak Setara: ketuk "Mulai latihan", lalu "Punya kode dari guru?", dan ketik kodenya.` Diterima apa adanya bersama `Diterima: JS-28b` (18 Des 2026).
6. **Layar galat di alur latihan.** Tombol "Kembali" di layar galat sambungan selama latihan menuju beranda (tabel P-T28 tidak menyebutnya).
7. **`LayarMenghubungkan` memakai `role="status"`,** agar "Menghubungkan…" dibacakan pembaca layar.
8. **`sim:beban --latihan-umum-batas n`** menyalakan latihan tanpa kode dengan batas tanpa kode harian dan serentak `n`. Server lokal diberi nilai itu lewat pilihan baru `server-lokal.mjs --var NAMA=NILAI`, yang menulis `dist-jejak/worker/.dev.vars` selama server berjalan dan menghapusnya saat berhenti.
9. **Uji ujung ke ujung.** Uji beranda (AC-26, AC-27, AC-33, AC-34) ada di `latihan.uji.ts` bersama uji latihan, bukan di `beranda.uji.ts`, karena memakai server lokal yang sama (port 4312). Kotak latihan tanpa kode di konsol diuji di `latihan.uji.ts` (admin) dan `latihan-konsol.uji.ts` (guru dan admin).
10. **Ukuran kode di atas batas T-1** (Temuan 1 laporan): layar pemain +5,28 KB dibanding v1.3 (batas +3,0), konsol +6,21 KB (batas +5,5), potongan `LayarLatihan` 3,75 KB (batas 3,5). Potongan `CaraBermain` 1,47 KB (batas 1,5). Semua butir `anggaran.mjs` lulus. Diterima apa adanya bersama `Diterima: JS-28b` (18 Des 2026): ukuran terukur ini menjadi acuan v1.4.
11. **Teks "Latihan sudah berakhir" (P-74).** Isinya tetap `Mulai latihan baru dengan kode dari gurumu.` sesuai tabel final, termasuk untuk sesi tanpa kode (Temuan 4 laporan; tetap, diterima bersama `Diterima: JS-28b`).

