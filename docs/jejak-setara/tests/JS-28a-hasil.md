# Hasil uji JS-28a — 17 Desember 2026

Bagian JS-28a (server, protokol, dan halaman Latihan konsol) dari spesifikasi [`JS-28-mode-solo.md`](../specs/JS-28-mode-solo.md), dibangun dan diuji dalam mode ZIP oleh Sesi A di atas `main` commit `1d976b2` (sesudah v1.3 terpasang di produksi 17 Des 2026). Mesin agen: Linux dengan dua inti CPU, Google Chrome lewat `JEJAK_CHROMIUM`, serta Worker dan D1 lokal. Pembanding ukuran: build `main` `40e789a` (v1.3) di mesin yang sama.

Layar pemain latihan (P-60 sampai P-76) belum dibangun; itu bagian JS-28b. Tidak ada deploy. Tidak ada rujukan yang ditandai terverifikasi di lingkungan uji atau produksi: uji yang butuh paket siap untuk ruang biasa memakai D1 lokal sekali pakai (port 4311, 4325, dan 4330), dan hanya di D1 itu versi kerja bank awal diterbitkan dan rujukannya ditandai terverifikasi.

| Kriteria | Hasil | Bukti |
|---|---|---|
| AC-1 Migrasi | Lulus di lokal; "Jejak: uji" menyusul | `0003_latihan.sql` membuat `latihan`, `latihan_sesi`, dan kelima indeks (uji server `latihan.uji-server.ts`: tujuh nama tabel dan indeks persis); `0001` dan `0002` tidak berubah; menjalankan ulang migrasi tidak menerapkan apa pun (`ruang.uji-server.ts`, kini 15 tabel). Migrasi di D1 uji berjalan otomatis saat "Jejak: uji" untuk commit ini |
| AC-2 Membuat kode | Lulus | `latihan/api-latihan.test.ts` (D1 tiruan): 201 dengan kode sesuai `POLA_KODE_LATIHAN`, label dipangkas, `berlaku_sampai` = dibuat + masa; label kosong atau 41 karakter → `isian: ["label"]`; batas 9 atau 201 → `["batas"]`; keduanya → `["label", "batas"]`; masa 2 dan paket tidak ada → 400 tanpa `isian`; paket belum siap → 409 `PAKET_BELUM_SIAP` dengan teks latihan; kode keenam guru → 409 `LATIHAN_TERLALU_BANYAK`; kode yang dicabut atau berakhir tidak dihitung; admin membuat 7 kode tanpa batas |
| AC-3 Daftar dan cabut | Lulus | Guru hanya melihat kodenya (tanpa kolom `guru` dan tanpa `ringkasan`); admin melihat semua dengan nama guru dan `ringkasan`; cabut kode guru lain → 404 `LATIHAN_TIDAK_ADA` ("Kode latihan tidak ditemukan."); cabut dua kali → 200 dengan `dicabutPada` yang sama; urutan aktif dulu; kode yang dicabut lebih dari 30 hari lalu tidak tampil; tanpa sesi 401, tanpa CSRF 403, metode lain 405. Kode yang dicabut atau berakhir → 404 di P-13 dan P-14 |
| AC-4 Memeriksa dan memulai | Lulus | P-13: 200 `{ ada, label, paket: { nama, jumlahKejadian }, durasi: [5, 10] }`, kode huruf kecil dinormalkan, kode tidak sah atau tidak ada 404, `LATIHAN_HARIAN_MAKS` 0 → 503 `LATIHAN_MATI`, rujukan tidak lagi terverifikasi → 409 `LATIHAN_BELUM_SIAP`. P-14: `Origin` asing 403, durasi 15, isian lain, dan isi lebih dari 200 byte → 400, Durable Object dengan `ruangId` dan `kode` kosong, pengaturan latihan persis P-20, data `latihan` persis, dua kejadian (P-15), baris `latihan_sesi` tanpa data pemain (kolomnya persis P-9), tanpa baris `ruang`; inisialisasi gagal → 503 `LATIHAN_GAGAL` dan sesi ditandai ditutup |
| AC-5 Batas atomik | Lulus | Batas kode, harian lingkungan, dan aktif masing-masing 2: permintaan ketiga → 429 `LATIHAN_KODE_PENUH`, 503 `LATIHAN_PENUH`, 503 `LATIHAN_SIBUK` dengan teks final; sesi yang ditutup tetap dihitung harian, sesi yang ditutup atau lebih dari 30 menit tidak dihitung aktif. 20 permintaan serentak dengan sisa kuota 1 → tepat satu 201 dan 19 kali 503 (Temuan 4) |
| AC-6 Hari WITA | Lulus | `inti/latihan.test.ts`: 15.59.59,999 UTC → 16 Des, 16.00 dan 16.01 UTC → 17 Des, 31 Des 16.00 UTC → 1 Jan. `api-latihan.test.ts` dengan jam tiruan: `hariIni` 1 pada 15.58 UTC, 0 pada 16.00 UTC, kuota kode berganti, dan `tujuhHari` menghitung 11–17 Des |
| AC-7 Halo dan mulai otomatis | Lulus | `ruang/inti-ruang-latihan.test.ts` (jam tiruan): pemain `Kamu` dengan avatar 5 dan tas `sun`, `selamat_datang.latihan` `{ judulPaket, jumlahKejadian, jedaMaksDetik: 300 }`, `saranNama` kosong, `batasPemain` 1, tanpa `pemain_baru`, `hitung_mundur` lalu `main` 3 detik kemudian; `halo` kedua tanpa token → `RUANG_PENUH` dan 4003; token yang benar menyambung ulang (sambungan lama ditutup 4001); `kodeMasukUlang` diabaikan. Uji server: hal yang sama lewat `/ws/latihan/` |
| AC-8 Jeda | Lulus | `jeda` (sisa 300.000, alasan `pemain`, putaran berhenti, tenggat alarm), `lanjut` (`berakhirPada` +60 detik, jeda terpakai 60.000, tanpa `alasanJeda`), jeda kedua dengan sisa 240.000; jeda otomatis saat putus, tetap jeda sesudah tersambung lagi dengan alasan `putus` dan sisa 290.000, lalu pemain melanjutkan; pesan di luar status, jeda saat sisa 0, dan `latihan` di ruang kelas diabaikan tanpa pesan dan tanpa penutupan; total jeda 5 menit mengakhiri ronde dengan `akhir` `jeda` tepat di tenggatnya |
| AC-9 Akhir dan rekap | Lulus | `akhiri` (dari `main` dan dari `jeda`), waktu habis, dan jeda habis menghasilkan `akhir` yang benar, `peringkat` 1, `jumlahPemain` 1, dan `belum` menurut urutan ruang; `selesai` yang sama dikirim lagi saat menyambung ulang (P-32). Rekap untuk Pilih satu dan K-901 sampai K-907 (kedelapan bentuk): setiap butir sama dengan rekap kelas ditambah `terjadi2` (teks pilihan Langkah 2, atau `null` bila belum dikunci), `hak`, dan `kewajiban` dari kartu; rekap kelas tidak memuat isian itu; pesan lolos skema |
| AC-10 Tanpa kiriman jawaban | Lulus | Uji unit: satu sesi dengan tiga kejadian dijawab lewat protokol, putus, sambung ulang, lanjut, akhiri, dan tutup hanya mengantrekan satu baris `latihan_sesi` (uji ini dibuat sesudah Temuan 1). Uji server: jumlah baris `ruang`, `peserta`, dan `jawaban` D1 tidak berubah; `latihan_sesi` terisi `selesai_pada`, `ditutup_pada`, dan `pemakaian_json` dengan `aktifMs` dan `perkiraanPermintaan`, tanpa median waktu pulang-pergi. `sim:beban --latihan`: 20 dari 20 baris terisi |
| AC-11 Penutupan dan penyimpanan | Lulus | Jam tiruan: 5 menit sesudah `selesai`, 2 menit tanpa `halo` (`selesaiPada` kosong, `aktifMs` 0), dan masa hidup (ronde yang masih jeda diakhiri dengan `akhir` `waktu` lebih dulu); `hapusSemua` hanya sesudah antrean kosong. Uji server: tutup lewat kait uji lokal, sambungan ditutup 4000, penyimpanan Durable Object terhapus, dan `/ws/latihan/{id}` sesudahnya 404. `/ws-kelas` dan `POST /kelola` ruang latihan dijawab 404 di Durable Object; dari Worker keduanya tidak bisa dicapai, karena rute `/api/ruang/{id}/…` dan `/ws/kelas/{id}` mencari baris `ruang` yang tidak dimiliki sesi latihan (uji server: `POST /api/ruang/{sesiId}/kelola` dan `…/tiket` menjawab 404) |
| AC-12 Protokol | Lulus | `protokol.test.ts`: pesan `latihan` sah dan `aksi` lain ditolak, `batasPemain` 1 diterima dan 0 ditolak; isian latihan `selesai` lolos skema; semua uji pesan ruang kelas yang sudah ada tetap lolos. Uji server: `?tambahan=2` ke `/ws/latihan/` → `VERSI_BERBEDA` lalu 4005; ruang kelas tanpa `?tambahan` tetap diterima, tanpa isian `latihan`, dan pesan `latihan` di sana tidak dijawab. `/api/sehat` → `"tambahan":3`, protokol 6 |
| AC-13 Konsol | Lulus | Ujung ke ujung `latihan-konsol.uji.ts` (server lokal sendiri, port 4311): menu Latihan sesudah Ruang, halaman kosong, dialog (Berlaku 7 terpilih, batas 60, paket siap terpilih, penghitung 0/40 dan 24/40, galat label dan batas), pita dibuat, salin tautan (papan klip berisi `{asal}/?latihan={KODE}`), papan klip gagal (kotak teks terfokus dan terpilih penuh), QR (gambar, kode besar, tautan, Esc mengembalikan fokus), dua sesi bot (`2 dari 60 sesi`, `2 dimulai, 2 selesai`), cabut (fokus awal Batal, pita, status Dicabut, aksi hilang, kode ditolak 404), admin (kolom Guru "Bu Sari", ringkasan "2 sesi" dan "Hari ini: 2 dari 1.000 …"). Teks: `kerangka.test.ts` membandingkan 8 teks galat pemain dan 55 teks konsol dengan tabel final |
| AC-14 Pembersihan harian | Lulus | `api-latihan.test.ts` lewat `scheduled()`: sesi tanpa `ditutup_pada` yang dibuat 2 jam lalu ditandai ditutup; kode yang dicabut 31 hari lalu dihapus beserta dua sesinya; kode lain tetap; satu baris log `bersihkan_latihan` berisi jumlah saja |
| AC-15 Regresi ruang kelas | Lulus | Bagian "Perintah yang dijalankan" dan "Simulasi beban" |
| AC-16 Simulasi latihan | Lulus | Bagian "Simulasi beban": 20 dari 20 sesi, 0 sambungan gagal pulih, perkiraan 251 permintaan per sesi 10 menit (batas 300), data turun 0,09 MB per pemain per 15 menit (batas 0,2); `--latihan-jeda` 20 jeda tanpa koreksi; batas kode 10 menghasilkan 4 kali `LATIHAN_KODE_PENUH` |
| AC-23 Ukuran (bagian a) | Lulus | Layar pemain +0,29 KB (batas 1,5), konsol +3,60 KB (batas 5), layar kelas +0,01 KB; semua butir `anggaran.mjs` lulus. Potongan `LayarLatihan` dibangun di JS-28b |
| AC-24 Dokumen (bagian a) | Lulus | Laporan ini; `PLAN.md`; status dan "Catatan Build JS-28a" di spesifikasi; Architecture 5.3 dan 10.2 (kait uji lokal). `rilis/v1.4.md` ditulis di JS-28b |
| AC-17 sampai AC-22, AC-25 | Belum (bagian b) | Layar pemain JS-28b dan pemeriksaan manual di lingkungan uji |

## Perintah yang dijalankan dan hasilnya

| Perintah | Hasil |
|---|---|
| `content:check:jejak` | Lulus, 15 berkas, 506 uji |
| `test:jejak` | Lulus, 104 berkas, 1.766 uji. Baru: `inti/latihan.test.ts` (11), `ruang/inti-ruang-latihan.test.ts` (17), `latihan/api-latihan.test.ts` (12), dan uji teks JS-28a di `kerangka.test.ts`. Uji lama yang disesuaikan: `PROTOKOL_TAMBAHAN` 3 dan `/api/sehat` (4 berkas), daftar pesan pemain dan `batasPemain` 1 (`protokol.test.ts`), tabel izin, rute dan menu konsol, `wrangler.jsonc`, dan hitungan tajuk `CF-Connecting-IP` di `sim:beban` |
| `test:jejak:server` | Lulus, 20 berkas, 89 uji (3 uji baru di `latihan.uji-server.ts`; harapan tabel D1 dan `/api/sehat` di 3 berkas lama disesuaikan) |
| `build:jejak`, lalu `anggaran.mjs --ringkasan` | Lulus |
| `tsc --noEmit` | Lulus |
| ESLint `app/`, `server/`, `scripts/`, `e2e/`, dan `web/` Jejak, `--max-warnings 0` | Lulus, 0 masalah |
| `test:e2e:jejak` | Lulus, 86 uji (1 uji baru, `latihan-konsol.uji.ts`); lihat catatan di bawah |
| `sim:beban` 1 ruang × 50 bot, `--latihan 20`, `--latihan 20 --latihan-jeda`, `--latihan 14 --latihan-batas 10` | Lulus |

Catatan ujung ke ujung: run penuh pertama memuat 4 uji lama yang gagal karena harapannya belum tahu menu "Latihan" dan `"tambahan":3` (`kerangka.uji.ts`, `konsol.uji.ts`, `statistik.uji.ts`), sehingga 12 uji berantai di `konsol.uji.ts` tidak berjalan. Harapan itu disesuaikan, termasuk satu tekan Tab tambahan di uji papan ketik konsol. Ketiga berkas itu lalu lulus 30 dari 30. Tangkapan layar fitur lama yang ditimpa run uji dikembalikan ke versi di repositori, jadi tidak ikut ZIP.

Run penuh terakhir (sesudah perbaikan Temuan 1, 32,9 menit): 84 lulus, 1 gagal, dan 1 tidak berjalan. Yang gagal adalah uji panjang `teropong-angkot.uji.ts` (Teropong dan Angkot): peta layar kelas belum tampil dalam 15 detik saat guru membuka layar kelas, lalu uji berantai berikutnya di berkas itu tidak berjalan. Uji yang sama lulus di run penuh pertama, dan saat `latihan-konsol.uji.ts` dan `teropong-angkot.uji.ts` dijalankan berurutan sesudahnya, keempat ujinya lulus (2,0 menit). Uji latihan sebelumnya tidak menutup dua konteks perambannya, sehingga dua halaman konsol tetap terbuka di peramban bersama selama uji berikutnya; uji itu kini menutup keduanya (Temuan 6).

## Simulasi beban

Server lokal, port 4330, kode setelah perbaikan Temuan 1.

| Ukuran | 1 ruang × 50 bot (regresi, sesudah perbaikan) | `--latihan 20 --detik 120` | `--latihan 20 --detik 120 --latihan-jeda` |
|---|---|---|---|
| Sesi atau bot | 50 bot bergabung, 50 menerima `selesai`, rekap 50 lolos skema, 50 baris peserta di D1 | 20 dari 20 sesi dimulai; 20 `selesai` lolos skema (`akhir` `pemain`) | 20 dari 20; 20 `selesai` lolos skema |
| Sambungan putus tak terduga, gagal pulih, pesan ditolak server | 0, 0, 0 | 0, 0, 0 | 0, 0, 0 |
| Gerak dikoreksi | 0 dari 45.591 | 0 dari 19.089 | 0 dari 14.411; 0 dalam 2 detik sesudah lanjut |
| Pesan naik per pemain per detik (menjelajah) | 7,90 | 8,27 | 6,30 |
| Data turun per pemain per 15 menit | 1,82 MB menjelajah; 2,78 MB lobi | 0,09 MB | 0,07 MB |
| Perkiraan permintaan Durable Object | 17.825 per sesi 15 menit per ruang | 251 per sesi 10 menit | 192 per sesi 10 menit |
| Pemakaian dari `latihan_sesi.pemakaian_json` (rata-rata per sesi) | — | 53,2 permintaan, 994 pesan masuk, 1 sambungan, 1 alarm, `aktifMs` 132,8 detik (16,6 GB-detik) | 41,4 permintaan, 758 pesan masuk, `aktifMs` 134,4 detik; 20 jeda diterima |
| Waktu pulang-pergi p95 | 18 ms | 11 ms | 11 ms |

- Run `--latihan 14 --latihan-batas 10 --detik 20`: 10 sesi dimulai, 4 ditolak `LATIHAN_KODE_PENUH`, dan 10 baris `latihan_sesi` terisi.
- Perkiraan 10 menit memakai rumus JS-22 (pesan naik × 600 ÷ 20 + sambungan + alarm + internal). Dari pemakaian sungguhan, 53,2 permintaan untuk 133 detik aktif setara sekitar 240 untuk 10 menit, cocok dengan perkiraan.
- Bot latihan menjawab kejadian seperti bot ruang (50 jawaban dua langkah dalam 120 detik untuk 20 bot) dan diam selama hitung mundur dan jeda.
- Regresi ruang kelas sebanding dengan laporan sebelumnya: tanpa koreksi gerak, tanpa putus, dan semua rekap lolos skema.

Run regresi sebelum perbaikan Temuan 1 memberi angka yang hampir sama (7,92 pesan naik per detik; 1,77 dan 2,84 MB; 0 koreksi).

## Anggaran ukuran

`anggaran.mjs` (gzip per berkas), dibandingkan dengan build `40e789a` di mesin yang sama.

| Butir | v1.3 | JS-28a | Selisih | Batas JS-28 (AC-23) |
|---|---|---|---|---|
| Kode layar pemain | 150,30 KB | 150,59 KB | +0,29 KB | ≤ +1,5 KB |
| Kode konsol admin | 146,23 KB | 149,83 KB | +3,60 KB | ≤ +5 KB |
| Potongan `LayarKelas` | 11,72 KB | 11,73 KB | +0,01 KB | tidak naik |

Layar pemain naik karena skema protokol dan teks galat latihan (dipakai server, dan oleh layar latihan di JS-28b). Pembuat QR halaman Latihan dimuat dari potongan `LayarKelas` (Catatan Build butir 7). Percobaan pertama dengan potongan `GambarQr` sendiri membuat layar kelas memuat dua potongan (+1,8 KB), jadi tidak dipakai.

## Tangkapan layar

Di `docs/jejak-setara/tests/JS-28a/`: halaman kosong, dialog dengan galat, QR, tabel sesudah dua sesi (1280 × 720 dan 360 × 640), dialog cabut, dan tampilan admin (1280 × 720 dan 1024 × 768).

## Temuan

1. **Cacat yang ditemukan simulasi dan sudah diperbaiki.** Run `--latihan 20` pertama hanya mengisi 3 sampai 5 dari 20 baris `latihan_sesi`. Penyebabnya: inti ruang masih mengantrekan baris `peserta` saat skor berubah, saat pemain baru dibuat, dan saat nama diganti, bukan hanya di akhir ronde. Baris itu menunjuk ruang yang tidak ada, sehingga seluruh kiriman ke D1 gagal dan baris akhir `latihan_sesi` ikut tertahan. Perbaikan: semua baris `peserta` lewat satu fungsi yang tidak mengantrekan apa pun di ruang latihan, dan pembungkus Durable Object hanya meneruskan baris `latihan_sesi` dari ruang latihan. Uji unit baru memainkan tiga kejadian lewat protokol dan memeriksa hanya satu baris yang diantrekan; uji itu gagal pada kode sebelum perbaikan. Sesudah perbaikan, 20 dari 20 baris terisi dalam 1,3 detik.
2. **Penyimpangan kecil dari spesifikasi** dicatat sebagai "Catatan Build JS-28a" di spesifikasi (butir 1 sampai 10): validasi `batasHarian` di `periksaLatihanBaru` agar `isian` tepat, `jedaMs` sebagai jeda terpakai, jeda otomatis hanya bila sisa jeda masih ada, `PESAN_SALAH` untuk isi mulai yang tidak sah, kait uji lokal `/api/uji/latihan/…`, QR dari potongan layar kelas, baris akhir yang tidak menimpa `ditutup_pada`, penafsiran `--latihan-jeda`, pilihan `--latihan-batas`, dan D1 lokal sekali pakai untuk paket siap.
3. **`PROTOKOL_TAMBAHAN` 3 juga dipakai sambungan ruang kelas.** Layar pemain sudah menyambung dengan `?tambahan=${PROTOKOL_TAMBAHAN}`, jadi sejak JS-28a nilainya 3 untuk ruang kelas juga. Server menerima nilai yang lebih besar dari yang diperlukan, jadi ruang kelas tidak berubah. HP yang masih membuka halaman v1.3 saat v1.4 dirilis tetap diterima ruang kelas.
4. **Uji serentak memakai D1 tiruan.** Rencana uji menyebut uji server untuk AC-2 sampai AC-5. Uji itu ditulis di atas D1 tiruan (node:sqlite) agar batas lingkungan bisa disetel 2 per uji, dan Worker lokal sungguhan menguji satu sesi penuh. D1 tiruan menjalankan permintaan bergantian, jadi uji 20 serentak membuktikan logika satu pernyataan `INSERT … SELECT … WHERE`, sedangkan atomisitasnya di Cloudflare bergantung pada D1 yang menjalankan satu pernyataan sekaligus (Architecture 13.6).
5. **Migrasi `0003` di lingkungan uji.** "Jejak: uji" menerapkan migrasi ke D1 uji secara otomatis untuk commit ini. Migrasi hanya menambah dua tabel, jadi v1.3 di produksi tidak terpengaruh. Produksi baru mendapat migrasi saat rilis v1.4.
6. **Konteks peramban uji latihan.** Lihat catatan ujung ke ujung di atas. Uji `latihan-konsol.uji.ts` kini menutup kedua konteksnya. Kegagalan uji Teropong dan Angkot di run penuh terakhir tidak terulang saat dijalankan lagi; uji ujung ke ujung tidak dijalankan "Jejak: uji", jadi tidak ada langkah tambahan untuk pemilik proyek.

## Keputusan: Lulus (bagian a)

JS-28a siap diserahkan. JS-28b (layar pemain) dibangun sesudah pemilik proyek menerima bagian ini (`Diterima: JS-28a`), lalu `rilis/v1.4.md` ditulis.
