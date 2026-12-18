# PLAN — Jejak Setara

Status fitur dari backlog di `docs/jejak-setara/AGENTS.md` bagian 5. Setiap fitur melewati Plan → Specify → Build → Test (AGENTS bagian 4) dan memakai templat 12.1. Dokumen ini dibuat di Plan JS-01 (5 November 2026) dan hanya diubah oleh Sesi A (lihat "Pembagian kerja tiga sesi").

| Fitur | Status | Spesifikasi | Laporan uji |
|---|---|---|---|
| JS-01 | Selesai (5 Nov 2026) | [JS-01-kerangka.md](specs/JS-01-kerangka.md) | [JS-01-hasil.md](tests/JS-01-hasil.md), lulus |
| JS-02 | Selesai (7 Nov 2026) | [JS-02-inti-bersama.md](specs/JS-02-inti-bersama.md) | [JS-02-hasil.md](tests/JS-02-hasil.md), lulus (diuji ulang dengan dependensi terpasang di Plan JS-03) |
| JS-03 | Selesai (8 Nov 2026) | [JS-03-server-ruang.md](specs/JS-03-server-ruang.md) | [JS-03-hasil.md](tests/JS-03-hasil.md), lulus dengan catatan AC-20 (diterima pemilik proyek; skenario 10 ruang × 50 bot diulang di JS-15) |
| JS-04 | Selesai (14 Nov 2026) | [JS-04-akun.md](specs/JS-04-akun.md) | [JS-04-hasil.md](tests/JS-04-hasil.md), lulus; AC-20 ditutup dengan kriteria yang diperjelas (keputusan pemilik proyek 14 Nov 2026) |
| JS-05 | Selesai (10 Nov 2026), dikerjakan Sesi B; Revisi 1 disetujui 8 Nov 2026; riwayat di `naskah/STATUS.md` | [JS-05-konten.md](specs/JS-05-konten.md) | [JS-05-hasil.md](tests/JS-05-hasil.md), lulus Revisi 1 (pemeriksaan pengganti; perintah resmi lulus di pemeriksaan penutup 10 Nov 2026, dan "Jejak: uji" hijau) |
| JS-06 | Selesai (8 Nov 2026), dikerjakan Sesi C; riwayat di `Daftar_Aset.md` | [JS-06-peta.md](specs/JS-06-peta.md) | [JS-06-hasil.md](tests/JS-06-hasil.md), lulus |
| JS-07 | Selesai (9 Nov 2026) | [JS-07-penjelajah.md](specs/JS-07-penjelajah.md) | [JS-07-hasil.md](tests/JS-07-hasil.md), lulus dengan catatan AC-19 (diterima pemilik proyek; uji HP Android kelas bawah saat uji coba kelas) |
| JS-08 | Selesai (13 Nov 2026); dibangun dan diuji 11 Nov 2026, "Jejak: uji" hijau, dan percobaan pemilik proyek di lingkungan uji berhasil | [JS-08-kejadian.md](specs/JS-08-kejadian.md) | [JS-08-hasil.md](tests/JS-08-hasil.md), lulus dengan catatan AC-24 (satu uji Sesi B diubah atas keputusan pemilik proyek); uji server yang kadang gagal diperbaiki 13 Nov 2026 |
| JS-09 | Selesai (21 Nov 2026); "Jejak: uji" hijau untuk commit `9b0edec` dan percobaan pemilik proyek di lingkungan uji berhasil | [JS-09-skill.md](specs/JS-09-skill.md) | [JS-09-hasil.md](tests/JS-09-hasil.md), lulus (AC-23 diterima: kode layar pemain +4,64 KB) |
| JS-10 | Selesai (15 Nov 2026) | [JS-10-kelas.md](specs/JS-10-kelas.md) | [JS-10-hasil.md](tests/JS-10-hasil.md), lulus (AC-19 dengan catatan) |
| JS-11 | Selesai (20 Nov 2026); "Jejak: uji" hijau untuk commit `e2e2a43` dan langkah pemilik proyek di lingkungan uji berhasil | [JS-11-akhir-ronde.md](specs/JS-11-akhir-ronde.md) | [JS-11-hasil.md](tests/JS-11-hasil.md), lulus (AC-22 diterima: kode layar pemain +1,33 KB) |
| JS-12 | Selesai (16 Nov 2026) | [JS-12-bank.md](specs/JS-12-bank.md) | [JS-12-hasil.md](tests/JS-12-hasil.md), lulus (AC-8 diterima) |
| JS-13 | Selesai (22 Nov 2026; `Diterima: JS-13`) | [JS-13-statistik.md](specs/JS-13-statistik.md) | [JS-13-hasil.md](tests/JS-13-hasil.md) |
| JS-14 | Selesai (22 Nov 2026; `Diterima: JS-14`) | [JS-14-pengaturan.md](specs/JS-14-pengaturan.md) | [JS-14-hasil.md](tests/JS-14-hasil.md) |
| JS-15 | Selesai (24 Nov 2026; `Diterima: JS-15`) | [JS-15-beban.md](specs/JS-15-beban.md) | [JS-15-hasil.md](tests/JS-15-hasil.md) |
| JS-16 | Disetujui (24 Nov 2026; `Setuju: JS-16, 8d`). JS-16a: Selesai (25 Nov 2026; `Diterima: JS-16a`; produksi v0.9 terpasang 24 Nov 2026). JS-16b: Selesai (25 Nov 2026; `Diterima: JS-16b`, penyimpangan 1a dan 2a). JS-16c (dipersempit: tautan layar judul Sehari Setara dan rilis v1.0): Selesai (25 Nov 2026; `Diterima: JS-16c`, penyimpangan 1a; produksi v1.0 terpasang 25 Nov 2026). JS-16d (panduan guru, tautan galeri, catatan uji coba): **dibatalkan** (13 Des 2026, keputusan pemilik proyek: tidak terlalu dibutuhkan saat ini). Uji coba kelas tetap berjalan dengan v1.2 produksi pada 4 Des 2026. JS-16 ditutup dengan JS-16a sampai JS-16c Selesai dan JS-16d dibatalkan (bagian "Pencatatan keputusan pemilik proyek (13 Des 2026)" di akhir dokumen ini) | [JS-16a-produksi.md](specs/JS-16a-produksi.md), [JS-16b-tampilan.md](specs/JS-16b-tampilan.md), [JS-16c-tautan-judul.md](specs/JS-16c-tautan-judul.md) | [JS-16a-hasil.md](tests/JS-16a-hasil.md), lulus; [JS-16b-hasil.md](tests/JS-16b-hasil.md), lulus; [JS-16c-hasil.md](tests/JS-16c-hasil.md), lulus |
| JS-18 | Selesai (27 Nov 2026); "Jejak: uji" hijau untuk commit `69f5e57`, dan percobaan pemilik proyek di lingkungan uji berhasil (AC-18). Dibangun dan diuji 27 Nov 2026 (`Spesifikasi disetujui: JS-18`, D-1 sampai D-3 = a; isi `PC-2-kotak.zip` masuk ZIP Build). Masuk rilis v1.1, terpasang di produksi 27 Nov 2026 (protokol 6) | [JS-18-teropong-angkot.md](specs/JS-18-teropong-angkot.md) | [JS-18-hasil.md](tests/JS-18-hasil.md), lulus; Temuan 1 (konsol awal +0,64 KB, batas +0,3 KB) diterima pemilik proyek (pilihan a) |
| JS-21 | Selesai (26 Nov 2026, dinyatakan pemilik proyek di awal Plan lanjutan JS-23; dibangun dan diuji 25 Nov 2026). Masuk rilis v1.1, terpasang di produksi 27 Nov 2026 | [JS-21-musik.md](specs/JS-21-musik.md) | [JS-21-hasil.md](tests/JS-21-hasil.md) |
| JS-22 | Selesai (16 Nov 2026) | [JS-22-biaya.md](specs/JS-22-biaya.md) | [JS-22-hasil.md](tests/JS-22-hasil.md), lulus (AC-18 diterima) |
| JS-23 | Selesai (26 Nov 2026); pemeriksaan manual AC-17 oleh pemilik proyek di lingkungan uji. Masuk rilis v1.1, terpasang di produksi 27 Nov 2026 | [JS-23-peta-medan.md](specs/JS-23-peta-medan.md) | [JS-23-hasil.md](tests/JS-23-hasil.md) |
| JS-24 | Selesai (12 Des 2026). "Jejak: uji" hijau untuk commit `77f083d` dan `2c19ebf`; AC-15 berhasil di HP sungguhan pemilik proyek (iQOO 15R, Google Chrome; dilaporkan 13 Des 2026). Temuan 1 (lapisan jeda) diterima pemilik proyek (28 Nov 2026, pilihan a). Masuk rilis v1.2, terpasang di produksi 28 Nov 2026 (dilaporkan 13 Des 2026; `/api/sehat` produksi menjawab `"tambahan":1` pada 12 Des 2026) | [JS-24-kontrol-sentuh.md](specs/JS-24-kontrol-sentuh.md) | [JS-24-hasil.md](tests/JS-24-hasil.md), lulus; Temuan 1 (lapisan jeda) diterima pemilik proyek (pilihan a), Temuan 2 (uji waktu di mesin agen) dicatat |
| JS-25 | Selesai (12 Des 2026). "Jejak: uji" hijau untuk commit `77f083d` dan `2c19ebf`; AC-15 (ronde 5 menit dari konsol sampai rekap) berhasil. Temuan 1 (rekap sekitar 1 detik sesudah 00:00) dicatat sebagai pilihan a, karena JS-25 diterima tanpa permintaan perubahan. Masuk rilis v1.2, terpasang di produksi 28 Nov 2026 (dilaporkan 13 Des 2026), dan dipakai di uji coba kelas 4 Des 2026 | [JS-25-ronde-5-menit.md](specs/JS-25-ronde-5-menit.md) | [JS-25-hasil.md](tests/JS-25-hasil.md), lulus |
| JS-27 | **Selesai (13 Des 2026; `Diterima: JS-27`)**: "Jejak: uji" hijau untuk commit `4523af8`, dan AC-19 untuk ketujuh bentuk serta T-1 berhasil di HP iQOO 15R dengan Google Chrome (dilaporkan pemilik proyek 13 Des 2026). PB-2 dari Sesi B **Selesai (15 Des 2026)**: naskah K-41 sampai K-56, rujukan JR-44 sampai JR-57, dan "Paket variasi 8" disemai di lingkungan uji (`Diterima: semai tambahan kedua`, commit `81f03b6`), dan syarat uji coba kelas sudah terpenuhi (uji coba 4 Des 2026). Permintaan A-19 diterapkan 16 Des 2026. Tambahan T-2 (bingkai fokus Kelompokkan) disetujui, dibangun, dan diuji 16 Des 2026 (`Spesifikasi disetujui: JS-27 T-2`, D-6 = a; [laporan](tests/JS-27-T2-hasil.md), Lulus) dan diterima 16 Des 2026 (`Diterima: JS-27 T-2`, commit `8da1690`). Pemilik proyek membalas `Rilis: v1.3` pada 17 Des 2026 (cara a untuk ronde "Paket variasi 8"), dan **v1.3 terpasang di produksi 17 Des 2026** (`/api/sehat` produksi: protokol 6, tambahan 2; [`rilis/v1.3.md`](rilis/v1.3.md); bagian "PB-2 selesai dan Permintaan A-19" di akhir Plan JS-27). Sebelumnya: Disetujui (12 Des 2026, `Setuju: JS-27` dengan semua usulan a dan KT-20 a); dua perubahan Plan disetujui 12 Des 2026 (`Setuju: perubahan JS-27`, usulan 16–19 dan 22–28 = a: tujuh bentuk, dibangun sebagai JS-27a sampai JS-27d). Spesifikasi [`specs/JS-27-variasi-jawaban.md`](specs/JS-27-variasi-jawaban.md) disetujui 12 Des 2026 (`Spesifikasi disetujui: JS-27`, D-1 sampai D-4 = a). JS-27a (Dua pilihan dan Pilih kalimat) dibangun dan diuji 12 Des 2026; JS-27b (Pilih beberapa dan Kelompokkan) dan JS-27c (Urutkan dan Pasangkan) dibangun dan diuji 13 Des 2026. Temuan ketiganya diterima 13 Des 2026 (`Diterima: JS-27a, JS-27b, JS-27c`, semua saran a). Ketiganya menunggu "Jejak: uji" dan AC-19. Tambahan T-1 (teks urutan pilihan untuk bentuk yang tidak diacak) disetujui 13 Des 2026 (D-5 = a). JS-27d (Susun kata) dibangun dan diuji bersama T-1 pada 13 Des 2026; temuannya diterima 13 Des 2026 (`Diterima: JS-27d`, semua saran a). Keempat bagian menunggu "Jejak: uji" dan AC-19. Keempat bagian kini sudah dibangun; rilis v1.3 sesudah uji coba kelas ([`rilis/v1.3.md`](rilis/v1.3.md)). Rencana di bagian "Plan JS-27", "Build dan Test JS-27a" sampai "Build dan Test JS-27d" di akhir dokumen ini | [JS-27-variasi-jawaban.md](specs/JS-27-variasi-jawaban.md) | [JS-27a-hasil.md](tests/JS-27a-hasil.md), [JS-27b-hasil.md](tests/JS-27b-hasil.md), [JS-27c-hasil.md](tests/JS-27c-hasil.md), dan [JS-27d-hasil.md](tests/JS-27d-hasil.md), lulus dengan catatan; AC-19 lulus 13 Des 2026 |
| JS-28 | **JS-28a diterima (18 Des 2026, `Diterima: JS-28a`)**: server, protokol (tambahan 3), migrasi `0003_latihan.sql` (sudah diterapkan ke D1 uji, belum ke produksi), dan halaman Latihan konsol; `/api/sehat` uji menjawab protokol 6 dan tambahan 3. **Tambahan T-1** (beranda layar pemain dan latihan tanpa kode) disetujui 18 Des 2026 (`Spesifikasi disetujui: JS-28 T-1`, D-9 sampai D-26 = a). **JS-28b dan T-1 diterima (18 Des 2026, `Diterima: JS-28b`; commit `db97b54`)**; pemilik proyek membalas `Rilis: v1.4` pada 18 Des 2026 (`main` commit `8d3ffed`), dan **v1.4 terpasang di produksi 18 Des 2026** (`/api/sehat` produksi: protokol 6, tambahan 3; [`rilis/v1.4.md`](rilis/v1.4.md)). Run v1.4 berjalan sebelum semai tambahan ketiga ada di `main`, jadi "Paket variasi 40" masuk produksi lewat rilis isi [`rilis/v1.4.1.md`](rilis/v1.4.1.md) (Permintaan A-20; `Rilis: v1.4.1` dibalas 18 Des 2026, menunggu "Jejak: produksi"). Dibangun dan diuji 17 Des 2026. Sebelumnya: disetujui (14 Des 2026, `Setuju: JS-28`, usulan 1 sampai 14 = a; KT-21 dijawab `1a 2b 3a 4a 5a 6a`); spesifikasi disetujui 16 Des 2026 (`Spesifikasi disetujui: JS-28`, D-1 sampai D-8 = a); syarat Build (v1.3 dirilis) terpenuhi 17 Des 2026. Rencana di bagian "Plan JS-28", "Specify JS-28", dan "Build dan Test JS-28a" di akhir dokumen ini | [JS-28-mode-solo.md](specs/JS-28-mode-solo.md) | [JS-28a-hasil.md](tests/JS-28a-hasil.md), lulus (bagian a); [JS-28b-hasil.md](tests/JS-28b-hasil.md), lulus dengan temuan, diterima (bagian b dan T-1) |

## Backlog

Salinan backlog AGENTS bagian 5 (versi 0.1, 4 November 2026), ditambah kolom sesi sesuai pembagian kerja di bawah.

| ID | Fitur | Memenuhi | Ukuran | Bergantung pada | Dikerjakan |
|---|---|---|---|---|---|
| JS-01 | Kerangka: folder, `vite.jejak.config.ts`, halaman pemain dan konsol kosong, Worker sederhana di lingkungan lokal, skrip, alur kerja uji tanpa deploy, dan satu paragraf penunjuk ke `docs/jejak-setara/AGENTS.md` di `AGENTS.md` akar | JA-01, JA-07 | S | F-11 Sehari Setara | Sesi A |
| JS-02 | Inti bersama: tipe, protokol, aturan skor, peringkat, skill, kotak, dan masa, gerak dan tabrakan, acak berbenih, beserta uji unit | PRD bagian 8 | M | JS-01 | Sesi A |
| JS-03 | Server ruang: Worker, Durable Object, migrasi D1 awal, siklus ruang, bergabung dengan kode, nama samaran, halaman gabung dan lobi sederhana, sambung ulang, batas pesan, deploy ke lingkungan uji | JFR-01, 02, 04, 05, 06, 08 | L | JS-02 dan penyiapan server (Architecture bagian 18) | Sesi A |
| JS-04 | Akun dan autentikasi: masuk, keluar, sesi, sandi, peran, pembatas percobaan, admin awal, kelola akun guru, kerangka konsol | JFR-34, 35, 36, 37 (kerangka) | M | JS-03 | Sesi A |
| JS-05 | Konten: skema, pustaka rujukan, naskah final 16 kejadian (disetujui pemilik proyek), semai ke D1, `content:check:jejak` | JFR-15, 16, 43, 45 (data) | M | JS-02 | Sesi B |
| JS-06 | Peta: `kampung.txt`, `objek.json`, `build_peta.py`, uji keterjangkauan, pratinjau, ubin dan objek dasar (*placeholder* lebih dulu) | JFR-09, 12 (peta) | M | JS-02 | Sesi C |
| JS-07 | Penjelajah: kanvas dan skala, kamera, gerak keyboard dan joystick, pemain lain, peta mini, langit sehari, layar menyambung, layar tetap menyala | JFR-09, 10, 11, 12, 14 | L | JS-03, JS-06 | Sesi A |
| JS-08 | Kejadian: penanda, periksa, dialog dua langkah, kunci jawaban, kartu dampak, skor dan peringkat pribadi | JFR-15 sampai JFR-22 | M | JS-05, JS-07 | Sesi A (jalur utama) |
| JS-09 | Skill dan kotak bantuan: Lari cepat, Kompas kejadian, Petunjuk, HUD skill, skill per ruang | JFR-23, 24, 26 | M | JS-08 | Sesi A (jalur utama) |
| JS-10 | Layar kelas: buat ruang dari konsol, tiket, lobi, papan langsung, kontrol guru, podium, pembahasan | JFR-01, 06, 27 sampai JFR-31 | L | JS-04, JS-08 | Sesi A (jalur utama) |
| JS-11 | Akhir ronde: rekap pribadi, kiriman ke D1, riwayat ruang, hasil per ruang, ekspor CSV | JFR-32, 38, 49, 53 | M | JS-10 | Sesi A (jalur utama) |
| JS-12 | Bank kejadian di konsol: daftar, penyunting dan pratinjau, status dan versi, paket, pustaka rujukan dan verifikasi | JFR-41 sampai JFR-46 | L | JS-04, JS-05 | Sesi A (jalur utama) |
| JS-13 | Statistik per kejadian lintas ruang dan isi dasbor | JFR-37, 50 | M | JS-11, JS-12 | Sesi A (jalur utama) |
| JS-14 | Pengaturan pemain, aksesibilitas, privasi, dan suara, ditambah nama buatan siswa, kelola nama oleh guru, dan penghapusan otomatis sesudah masa simpan (Gerbang 1 JS-14) | JFR-55, 56, 57; JFR-01, 04, 06 (diubah); PRD 13 | L | JS-09 | Sesi A (jalur utama) |
| JS-15 | Uji beban dan ketahanan jaringan, anggaran ukuran, perbaikan kinerja | PRD bagian 12 | M | JS-11 | Sesi A (jalur utama) |
| JS-16 | Tautan dari galeri, panduan guru satu halaman, uji coba kelas, rilis 1.0; sejak Gerbang 1 JS-16 juga lingkungan produksi, huruf VT323, kode QR, dan kode masuk ulang, dipecah JS-16a, JS-16b, JS-16c, dan JS-16d; JS-16d (panduan guru, tautan galeri, catatan uji coba) dibatalkan 13 Des 2026 | KT-06, KT-07, KT-08; PRD bagian 16 dan 17; JFR-03, JFR-07 | L | JS-13, JS-14, JS-15 | Sesi A (jalur utama) |
| JS-22 | Pengaman biaya: pengaman alarm dan percobaan ulang, alur kerja "Jejak: hentikan", penghitung pemakaian per ruang, serta peringatan anggaran dan batas biaya (ditambahkan 14 Nov 2026, usulan 14a JS-10) | Architecture 12.1 dan 13 | M | JS-10 | Sesi A (sesudah JS-10) |
| JS-27 | Variasi cara menjawab di Langkah 1: Dua pilihan (termasuk Benar atau salah dan "Siapa yang benar?"), Pilih kalimat, Pilih beberapa, Kelompokkan, Urutkan, Pasangkan, dan Susun kata (Gerbang 1, perubahannya, dan spesifikasi disetujui 12 Des 2026; dibangun sebagai JS-27a sampai JS-27d; rilis v1.3) | JFR-16, 17, 19, 21, 31, 32, 42, 50 (diubah) | L | JS-24 dan JS-25 (Selesai 12 Des 2026) | Sesi A (jalur utama) |
| JS-28 | Mode solo ("Latihan sendiri"): siswa berlatih sendiri di luar sesi kelas dengan kode latihan dari guru, tanpa akun, tanpa nama, tanpa peringkat, dan tanpa hasil yang disimpan; rekap berisi pembahasan per kejadian. Plan JS-28 disetujui 14 Des 2026 (`Setuju: JS-28`, semua usulan a) dan spesifikasinya ditulis hari itu; Plan dan spesifikasi dikerjakan di chat terpisah (keputusan pemilik proyek, 13 Des 2026); Build sesudah v1.3 dirilis | JFR-58 sampai JFR-62 (baru); PRD 4, 6, 13, 14, 16, 17, 19, dan 20 (diubah) | L (usulan 11a: JS-28a M dan JS-28b M) | JS-27 (rilis v1.3) | Sesi A (Plan dan spesifikasi: chat JS-28) |

**Versi 1.1 (P1):** ~~JS-17 kode QR dan kode masuk ulang (JFR-03, 07)~~, dikerjakan di JS-16b untuk rilis 1.0 (Gerbang 1 JS-16, 24 Nov 2026); JS-18 Teropong, Angkot, dan bantuan gerak (JFR-13, 25); JS-19 log audit, pengaturan umum, ruang uji, impor dan ekspor bank (JFR-39, 40, 47, 48); JS-20 statistik kelas dan per siswa serta cetak ringkasan (JFR-51, 52, 54); JS-21 musik latar (berkas M-01 `app/jejak-setara/assets/sfx/musik_kelas.wav` sudah Disetujui 21 Nov 2026; JS-21 memutarnya di layar kelas dan menghentikannya saat jeda, hitung mundur, dan jingle akhir; Permintaan C-16). **Rencana v1.1 (disetujui 25 Nov 2026, `Setuju: JS-21`):** atas permintaan pemilik proyek, v1.1 berisi JS-21, fitur baru JS-23 (peta bermedan), dan JS-18 (Teropong dan Angkot), dan dirilis sebelum uji coba kelas; bantuan gerak pindah ke JS-24 di v1.2 bersama JS-19 dan JS-20 (KT-15 a) (entri "Rencana v1.1" di akhir dokumen ini).

**Rencana v1.2 (disetujui 28 Nov 2026, `Setuju: JS-24, JS-25` dengan semua usulan a dan KT-19 a):** atas permintaan pemilik proyek sesudah rilis v1.1, v1.2 berisi fitur baru JS-24 (kontrol sentuh dan tombol layar penuh) dan JS-25 (waktu main 5 menit), dan dirilis sebelum uji coba kelas. Bantuan gerak dan daftar "Kejadian terdekat" (JFR-13) mendapat nomor **JS-26** di v1.3 bersama JS-19 dan JS-20 (KT-19 a; entri "Rencana v1.2" di akhir dokumen ini).

**Rencana v1.4 (disetujui 14 Des 2026, `Setuju: JS-28`, usulan 12a):** v1.4 hanya berisi JS-28 (latihan sendiri), dibangun sebagai JS-28a lalu JS-28b dan dirilis sesudah v1.3. JS-26, JS-19, dan JS-20 bergeser ke v1.5 (entri "Plan JS-28" di akhir dokumen ini).

**Rilis isi v1.4.1 (18 Des 2026, Permintaan A-20):** tanpa fitur baru (AGENTS 4.5 butir 6); membawa semai tambahan ketiga dari Sesi B (PB-3: K-57 sampai K-75, JR-58 sampai JR-73, dan "Paket variasi 40") ke produksi, dan menaikkan `VERSI_RILIS` ke 1.4.1. v1.5 tetap untuk JS-26, JS-19, dan JS-20 (bagian "Rilis v1.4 terpasang dan Permintaan A-20" di akhir dokumen ini).

**Rencana v1.3 (disetujui 12 Des 2026, `Setuju: JS-27` dengan semua usulan a dan KT-20 a):** v1.3 hanya berisi JS-27 (variasi cara menjawab), dibangun dalam dua bagian, JS-27a (Benar atau salah) lalu JS-27b (Pilih beberapa), dan dirilis **sesudah** uji coba kelas; uji coba memakai v1.2. JS-26, JS-19, dan JS-20 bergeser ke v1.4. Tempat JS-28 (mode solo) ditetapkan di Plan JS-28, yang Build-nya menunggu rilis JS-27 (entri "Plan JS-27" di akhir dokumen ini).

- Pembuatan aset gambar (Sesi C) dan penulisan naskah kejadian (Sesi B) berjalan paralel dengan backlog ini. Selama aset belum "Disetujui", fitur memakai *placeholder* berupa kotak warna palet dengan label kunci aset. *Placeholder* wajib diganti sebelum rilis 1.0.
- Sebelum Build JS-03, pemilik proyek menyelesaikan langkah 1 dan 3–6 Architecture bagian 18 dengan paket gratis. Langkah 2 (Workers Paid) dikerjakan sebelum JS-15 atau uji coba kelas pertama (bagian "Keputusan server" di bawah). Sesi A mengingatkannya di Plan JS-03 dan Plan JS-15.
- Pembagian JS-08 dan sesudahnya ke Sesi A mengikuti kalimat pemilik proyek "JS-07 dan fitur jalur utama berikutnya", dan bisa diubah pemilik proyek.

## Pembagian kerja tiga sesi

Keputusan pemilik proyek, 5 November 2026. Tiga sesi Claude bekerja bersamaan. Setiap sesi menyebut tahap, fitur, dan sesinya di awal balasan, misalnya `Tahap: Plan · Fitur: JS-01 · Sesi A (Mesin)`.

| Sesi | Pekerjaan | Status dicatat di |
|---|---|---|
| Sesi A (mesin) | JS-01, JS-02, JS-03, lalu JS-07, JS-08, dan JS-04 (urutan 8 Nov 2026), lalu JS-10, JS-22, JS-12, JS-11, dan JS-09 (urutan 14 Nov 2026; JS-22 dari usulan 14a JS-10), lalu JS-13, JS-14, JS-15, dan JS-16 (urutan 21 Nov 2026), lalu JS-21, JS-23, dan JS-18 sebelum JS-16d (rencana v1.1, 25 Nov 2026), lalu JS-24 dan JS-25 sebelum JS-16d (rencana v1.2, ditulis 27 Nov 2026) | Dokumen ini |
| Sesi B (naskah) | Naskah 16 kejadian dan rujukan, lalu JS-05, lalu naskah tambahan K-17 sampai K-40 dan semai tambahan sebagai lanjutan JS-05 (Permintaan A-16, 23 Nov 2026), lalu PB-2: naskah K-41 sampai K-56 dan semai tambahan kedua (Plan PB-2 13 Des 2026, Selesai 15 Des 2026; Permintaan A-19), lalu PB-3: naskah K-57 sampai K-75, "Paket variasi 40", dan semai tambahan ketiga (Plan PB-3 18 Des 2026, Selesai 18 Des 2026; Permintaan A-20) | `docs/jejak-setara/naskah/STATUS.md` |
| Sesi C (aset dan peta) | Aset gambar tampak atas, lalu peta JS-06 | `docs/jejak-setara/Daftar_Aset.md` |

- Hanya Sesi A yang mengubah berkas berikut: `package.json`, `pnpm-lock.yaml`, `.gitignore`, `AGENTS.md` akar, dokumen ini (`docs/jejak-setara/PLAN.md`), keempat dokumen utama di `docs/jejak-setara/` (`PRD.md`, `Design_System.md`, `Architecture.md`, dan `AGENTS.md`), `vite.jejak.config.ts`, isi `.github/workflows/`, dan `server/jejak-setara/wrangler.jsonc` (ditegaskan pemilik proyek, 9 Nov 2026).
- `naskah/STATUS.md` dibuat dan diisi Sesi B; `Daftar_Aset.md` dibuat dan diisi Sesi C. Sesi A membaca keduanya dari ZIP repositori terbaru, atau dari folder repositori dalam mode folder lokal (AGENTS 11.5), di setiap Plan, tetapi tidak mengubahnya.
- Sesi B dan C menulis entri Plan JS-05 dan JS-06 (templat 12.1), status, serta tautan spesifikasi dan laporan ujinya di berkas statusnya sendiri. Permintaan perubahan pada berkas Sesi A ditulis di berkas yang sama di bawah judul "Permintaan untuk Sesi A". Sesi A membaca kedua berkas di setiap Plan dari ZIP terbaru, lalu mengerjakan atau menjawabnya di dokumen ini (keputusan Gerbang 1 JS-01, usulan 12a; AGENTS bagian 4.1).
- Migrasi D1 (`server/jejak-setara/migrations/`) hanya ditulis Sesi A. `0001_awal.sql` (JS-03) memuat seluruh skema Architecture 5.2. Sesi lain yang butuh perubahan skema menulis permintaan di berkas statusnya (keputusan Gerbang 1 JS-03, usulan 4a).

## Keputusan server: paket gratis dulu

Keputusan pemilik proyek, 7 November 2026 (Plan JS-03):

- JS-03 sampai JS-14 memakai paket gratis Cloudflare (Workers Free). Workers Paid diaktifkan sebelum JS-15 atau uji coba kelas pertama, mana yang lebih dulu. Langkah 2 Architecture bagian 18 ditunda sampai saat itu.
- Rancangan menghormati batas paket gratis (Architecture bagian 13.4): CPU 10 ms per permintaan, terutama untuk hash sandi JS-04; 100.000 permintaan Durable Object per hari; dan 100.000 baris tulis per hari, masing-masing untuk SQLite Durable Object dan D1.
- `sim:beban` tidak dijalankan penuh di lingkungan uji sebelum paket berbayar aktif. Uji beban berjalan terhadap Worker lokal.
- Keputusan ini dicatat di PRD bagian 14, 18, dan 21; Architecture JA-03, JA-14, bagian 10.3, 13.2–13.4, 14, 15, dan 18; serta AGENTS bagian 0, 5, 6, dan 7.

## Keputusan urutan fitur

Keputusan pemilik proyek, 8 November 2026: sesudah JS-03, Sesi A mengerjakan **JS-07 (penjelajah), lalu JS-08 (kejadian), baru JS-04 (akun)**.

- Dependensi tetap terpenuhi: JS-07 bergantung pada JS-03 dan JS-06 (keduanya Selesai), JS-08 pada JS-05 dan JS-07, dan JS-04 hanya pada JS-03. JS-10 tetap menunggu JS-04 dan JS-08.
- Sampai JS-04 selesai, lingkungan uji belum punya akun guru. Ruang tetap dibuat lewat "Jejak: ruang coba", yang dipensiunkan di JS-10.
- Catatan hash sandi untuk JS-04 (di bawah) tetap berlaku.

Keputusan pemilik proyek, 14 November 2026: sesudah JS-04, Sesi A mengerjakan **JS-10 (layar kelas), lalu JS-12 (bank kejadian di konsol), JS-11 (akhir ronde), dan JS-09 (skill)**, agar guru bisa membuat ruang dari konsol dan menjalankan ronde di kelas secepatnya.

- Dependensi tetap terpenuhi: JS-10 bergantung pada JS-04 dan JS-08, JS-12 pada JS-04 dan JS-05, JS-11 pada JS-10, dan JS-09 pada JS-08. JS-13 tetap menunggu JS-11 dan JS-12, dan JS-14 menunggu JS-09.
- Sampai JS-09 dibangun, ruang menyimpan ketiga skill P0 sebagai aktif tanpa efek di permainan (`pribadi.muatan` masih nol), dan formulir ruang baru belum memuat pilihan skill (usulan 3 JS-10).
- Kelas sungguhan tetap menunggu Workers Paid (bagian "Keputusan server: paket gratis dulu").
- Usulan 14a JS-10 (14 Nov 2026) menyisipkan **JS-22 Pengaman biaya** tepat sesudah JS-10, sehingga urutan Sesi A menjadi JS-10, JS-22, JS-12, JS-11, lalu JS-09.

Keputusan pemilik proyek, 21 November 2026 (awal Plan JS-13): sesudah JS-09, Sesi A mengerjakan **JS-13 (statistik dan dasbor), lalu JS-14 (pengaturan pemain, aksesibilitas, privasi, dan suara), JS-15 (uji beban, ketahanan jaringan, dan kinerja), dan JS-16 (tautan galeri, panduan guru, uji coba kelas, dan rilis 1.0)**.

- Dependensi tetap terpenuhi: JS-13 bergantung pada JS-11 dan JS-12, JS-14 pada JS-09, JS-15 pada JS-11, dan JS-16 pada JS-13, JS-14, dan JS-15.
- Workers Paid tetap diaktifkan sebelum JS-15 atau uji coba kelas pertama, mana yang lebih dulu (bagian "Keputusan server: paket gratis dulu"); Sesi A mengingatkannya di Plan JS-15.

Keputusan pemilik proyek, 25 November 2026 (Gerbang 1 rencana v1.1, `Setuju: JS-21`): sebelum JS-16d dan uji coba kelas, Sesi A mengerjakan **JS-21 (musik latar), lalu JS-23 (peta bermedan), lalu JS-18 (Teropong dan Angkot)**, lalu menulis catatan rilis v1.1.

- Dependensi: JS-21 hanya bergantung pada JS-14 (Selesai); JS-23 menunggu PC-1 Sesi C Disetujui; JS-18 menunggu JS-23 Selesai dan PC-2 Disetujui.
- Bantuan gerak (JFR-13) pindah ke JS-24 di v1.2, bersama JS-19 dan JS-20 (KT-15 a).

## Catatan untuk Plan berikutnya

- Plan JS-03 dan sesudahnya: semua teks yang tampil berasal dari `app/jejak-setara/teks.ts` (Architecture bagian 17). JS-01 membuat berkas itu dengan teks halaman kosong saja, dan JS-02 tidak mengubahnya.
- Semua fitur klien: di repositori ini, tipe `fetch` dan `Response` di kode klien ikut berasal dari `@cloudflare/workers-types` (lewat `tsconfig.json` akar), sehingga hasil `response.json()` bertipe `unknown`. Jawaban server selalu diperiksa dulu, sejalan dengan aturan wajib 3 (`zod`). Ditemukan di percobaan Plan JS-01.
- Plan JS-03: ingatkan langkah 1–6 Architecture bagian 18 (backlog di atas). Putuskan alat uji Worker dan D1 untuk `test:jejak:server` (kemungkinan `@cloudflare/vitest-pool-workers`, perlu izin dependensi; KT-07). **Dijawab di Plan JS-03 (usulan 3):** versi 0.23.0 hanya cocok dengan Vitest 4, sedangkan repositori memakai Vitest 5.
- Plan JS-03: tambahkan lingkungan `uji` dan `produksi` di `server/jejak-setara/wrangler.jsonc`. Karena usulan 1a JS-01 dipakai, lingkungan dipilih saat build lewat `CLOUDFLARE_ENV`, bukan dengan `--env` saat deploy, sehingga langkah Architecture 4.4 berubah menjadi "build dengan `CLOUDFLARE_ENV=uji`, lalu `wrangler deploy`" (dokumentasi Cloudflare, halaman "Cloudflare Environments" plugin Vite).
- Plan JS-03: uji yang memerlukan runtime Workers (`test:jejak:server`) diberi nama atau folder yang tidak cocok dengan pola `test:jejak` (`server/jejak-setara/**/*.test.ts`), atau pola itu disesuaikan, agar `test:jejak` tetap berjalan di Node tanpa runtime Workers.
- Plan JS-03: tanggal kompatibilitas hanya bisa setinggi runtime `workerd` yang terpasang (kini 1.20260515, batas 22 Mei 2026). Fitur Cloudflare yang lebih baru memerlukan kenaikan `wrangler` dan plugin Vite, dengan izin dependensi dan uji ulang versi Vinext yang memakai paket yang sama.
- Plan JS-03: gema WebSocket lewat Worker lokal sudah lulus di Plan JS-01 (kedua cara pengembangan, juga dari halaman di bawah CSP). Durable Object, WebSocket Hibernation, dan D1 lokal belum dicoba.
- Semua fitur, semua sesi: Tailwind galeri membaca seluruh repositori yang tidak diabaikan git, termasuk dokumen, kode, dan skrip Python Jejak Setara (catatan "Semua fitur" di `docs/sehari-setara/PLAN.md`). Diputuskan di Gerbang 1 JS-01 (usulan 13a): setiap ZIP dari sesi mana pun yang menambah atau mengubah berkas teks dicek dengan `build:pages`, dan ke-178 berkas `dist-pages/` harus identik byte dengan build `main`. Bila ada yang berubah, kata pemicunya di berkas baru diganti. Sesi A mengulang pemeriksaan ini di setiap Plan.
- Semua fitur: uji ujung ke ujung Jejak Setara terpisah dari Sehari Setara. Berkas `*.spec.ts` di `e2e/jejak-setara/` ikut terbaca `playwright.config.ts` Sehari Setara, karena folder `e2e/` dibaca beserta subfoldernya (usulan 4).
- Lingkungan agen: `@playwright/test` 1.56.1 mencari Chromium 141, sedangkan yang tersedia Chromium 153 di `/opt/pw-browsers/chromium-1243/`. Satu perintah dibatasi sekitar 300 detik, dan proses latar belakang berhenti di akhir perintah, jadi server uji dinyalakan dan dimatikan di perintah yang sama.
- Lingkungan agen: jangan mematikan proses dengan `pkill -f` atau pencarian pola yang juga tertulis di perintah yang sedang berjalan, karena perintah itu ikut berhenti tanpa keluaran. Server dev dimatikan lewat skrip berkas, dan server uji Playwright lewat `webServer` (laporan JS-01, Temuan 2).
- Plan JS-03 dan JS-04: halaman kosong JS-01 (`bersama/HalamanKerangka.tsx`) diganti halaman gabung dan lobi (JS-03) serta kerangka konsol (JS-04). Penanda server bisa dipertahankan sebagai alat cek lingkungan uji. **Bagian JS-04 masuk rencana JS-04 (bagian File): `PenandaServer.tsx` tetap di halaman masuk konsol.**
- Lingkungan agen: di salinan percobaan yang `node_modules`-nya berupa tautan ke luar folder, `vite` dev menolak berkas huruf (403, "outside of Vite serving allow list"). Di repositori asli `node_modules` berada di dalam folder, jadi hal ini tidak muncul.

- Plan JS-03: skema pesan v1 sudah ada di `app/jejak-setara/inti/protokol.ts`; server memakai skema yang sama, sedangkan pemeriksaan ukuran 2 KB dan batas 20 pesan per detik (Architecture 6.6) ditambahkan di luar `inti/`, di tingkat sambungan.
- Plan JS-03: angka 1 ms per `gerak` diukur di Node pada Plan JS-02 (0,08 mikrodetik) dan Test JS-02 (0,56 mikrodetik, termasuk penelusuran jalur); ulangi dengan alat uji Worker sebelum uji beban.
- Plan JS-05 (Sesi B): skema konten di `app/jejak-setara/inti/konten/skema.ts` mengikuti Architecture 5.4 dan memakai tipe dari `inti/tipe.ts`; skema pesan di `inti/protokol.ts` tidak diubah tanpa permintaan tertulis di `naskah/STATUS.md`.
- Plan JS-06 (Sesi C): `app/jejak-setara/peta/kampung.json` mengikuti bentuk Architecture 11.1 yang ditetapkan JS-02 (lapisan `ubin` dan `tabrakan` berupa teks RLE); bila bentuk itu tidak cukup, tulis permintaan di `Daftar_Aset.md`.
- Plan JS-02 Build (sudah): ukuran diukur ulang di Test JS-02 dengan esbuild. Klien yang memakai `safeParse` membawa zod dan semua skema, sekitar 15,8 KB gzip; klien yang hanya memakai gerak, peta (`uraiRle`, `selPadat`), dan aturan sekitar 1,3 KB gzip tanpa zod; `bacaPeta` membawa zod (sekitar 15,4 KB gzip). Ukur lagi dengan `build:jejak` (Vite 8 dan Rolldown) saat klien pertama memakainya.
- **Plan JS-03, langkah pertama (selesai 7 Nov 2026: semua lulus; laporan JS-02, bagian "Uji ulang dengan dependensi terpasang"):** Test JS-02 dijalankan di lingkungan agen yang tidak bisa memasang paket (jaringan mati, 7 Nov 2026), sehingga beberapa perintah diganti pemeriksaan setara (laporan JS-02). Sebelum Plan JS-03, jalankan ulang dengan dependensi terpasang: `install --frozen-lockfile`, `test:jejak`, `test`, `RILIS=1 content:check`, `build:jejak` beserta ukuran gzip halaman, `test:e2e:jejak`, `build:pages` dengan perbandingan SHA-256 ke-178 berkas, `tsc --noEmit` seluruh repositori, dan ESLint. Catat hasilnya di laporan JS-02, lalu ubah status JS-02 menjadi Selesai (atau kembali ke Build bila ada yang gagal).
- Plan JS-03: periksa di hasil `build:jejak` bahwa halaman `/` dan `/admin/` tetap tanpa zod. Skema `protokol.ts` dibuat lewat fungsi dan ditandai `/* @__PURE__ */`; esbuild sudah membuangnya, Rolldown belum dicoba. **Diperiksa di Plan JS-03:** Rolldown juga membuangnya; potongan bersama halaman 191.705 B, sama dengan JS-01.
- Plan JS-03: Permintaan A-1 sampai A-4 di `naskah/STATUS.md` (Sesi B: tokoh di Design System 8 dan PRD 15, serta teks dan tambahan rujukan di PRD 10) sudah dibaca dari ZIP 7 Nov 2026, tetapi belum dikerjakan karena JS-02 sudah melewati Plan. Kerjakan atau jawab di Plan JS-03. A-3 dan A-4 sudah disetujui pemilik proyek (5 Nov 2026). **Dijawab di entri JS-03** (bagian "Tanggapan permintaan Sesi B dan C").
- Plan JS-03: `periksaGerak` menerima `dtMs` = selang jam server sejak laporan terakhir yang diterima. Laporan yang tiba berdempet karena jaringan memampatkan selang itu, sehingga gerak jujur dari laporan yang dikirim setiap 100 ms bisa ditolak bila selangnya tiba kurang dari sekitar 36 ms (berjalan) atau 52 ms (Lari cepat). Ukur di uji jaringan, dan pertimbangkan anggaran jarak yang terkumpul bila koreksi terlalu sering.
- Plan JS-03: kirim `koreksi` (posisi sah terakhir) juga untuk `periksa` yang ditolak karena `BUKAN_JANGKAUAN` (Architecture 6.7). `koreksi(hasil)` di `gerak.ts` hanya untuk laporan `gerak`.
- Plan JS-03: token pemain 43 karakter base64url (32 byte acak, `halo` dan `selamat_datang`); Architecture 6.8 sudah disesuaikan di Build JS-02.
- Plan JS-06 (Sesi C): bentuk lengkap `kampung.json` ada di Architecture 11.1.1, dan contoh peta kecil yang lolos `bacaPeta` ada di `app/jejak-setara/__tests__/inti/peta.test.ts`. Lapisan `ubin` yang sangat bervariasi membesar sebelum gzip (anggaran 60 KB dihitung sesudah gzip).
- Plan JS-08: Langkah 2 boleh punya lebih dari satu pilihan tepat, jadi `hasil_2.opsiTepat` berupa daftar; `hasil_1.umpanBalikBenar` hanya dikirim bila pemain keliru. **Dipakai di rencana JS-08.**
- Lingkungan agen (7 Nov 2026): pemasangan paket tertutup (jaringan mati). Uji memakai pengganti: penjalan Vitest kecil di atas `tsx`, TypeScript 6.0.3, aturan inti ESLint 10, esbuild 0.28.2, Playwright 1.63 dengan Chromium 153, dan API `compile` tailwindcss 4.3.3 (laporan JS-02). Pemilik proyek bisa membuka akses pemasangan paket di pengaturan jaringan; sesi chat baru membaca pengaturan itu. **Sejak Plan JS-03 (7 Nov 2026) pemasangan paket terbuka:** `install --frozen-lockfile` 26 detik; Chromium 153 ada di `/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`.

- Plan JS-04: hash sandi harus muat dalam CPU 10 ms paket gratis. Percobaan Plan JS-03 di Node 22 (Xeon 2,1 GHz): PBKDF2-SHA256 10.000 iterasi 1,5 ms CPU, 20.000 iterasi 3,1 ms, 50.000 iterasi 7,8 ms, dan 100.000 iterasi 15,2 ms. `workerd` lokal menerima 600.000 iterasi, jadi batas 100.000 yang disebut sumber komunitas diperiksa di lingkungan uji. Ukur CPU sebenarnya di lingkungan uji, simpan iterasi per akun, dan perbarui hash saat pengguna masuk sesudah paket berbayar aktif (Architecture 10.3). **Diukur ulang di Plan JS-04 (14 Nov 2026): entri JS-04, usulan 2 dan 10, serta bagian "Pengukuran hash sandi".**
- Plan JS-07: lobi tempat pemain berjalan (JFR-05) berbenturan dengan Architecture 7 (lobi tanpa pengatur waktu agar Durable Object bisa beristirahat). Usul: posisi di lobi dikirim hanya saat ada pemain yang bergerak, mengikuti pesan masuk tanpa putaran 100 ms, sehingga ruang tetap bisa beristirahat saat semua diam. **Dijawab di entri JS-07 (usulan 6, Permintaan C-10).**
- Plan JS-07 (C-7): peta 160 × 100 ubin berarti sekitar 70 potongan 256 × 256 per masa, atau sekitar 17,5 MB memori gambar per masa bila semuanya disiapkan. Siapkan hanya potongan di sekitar kamera dan lepaskan yang jauh. **Diukur di Plan JS-07:** 5 sampai 9 potongan di sekitar kamera, sekitar 4,7 MB untuk dua lapis.
- Plan JS-08 (bila usulan 11a JS-03 disetujui): `tempatkanKejadian` (JS-02) diperluas agar satu kejadian mendapat dua titik aktif di ruang lebih dari 50 pemain; `periksa`, `kejadian_terlihat`, dan Kompas memakai titik terdekat. **Masuk rencana JS-08 (usulan 5).**
- Plan JS-15: aktifkan paket berbayar lebih dulu (Architecture 18 langkah 2), lalu jalankan `sim:beban` penuh di lingkungan uji. **Ditanggapi di rencana JS-15 (tabel "Catatan Plan JS-15 yang ditanggapi").**
- Semua fitur sejak JS-03: `wrangler` terpasang 4.92.0, sedangkan versi terbaru 4.158.0 (pesan `wrangler deploy --dry-run`, 7 Nov 2026). Kenaikan versi tetap memerlukan izin dependensi dan uji ulang Vinext.
- Plan JS-05 (Sesi B): semai bank awal menulis ke tabel `rujukan`, `kejadian`, `kejadian_versi`, `paket`, dan `paket_kejadian` dari `0001_awal.sql` (JS-03), dengan semua rujukan berstatus `belum`. Jangan menulis migrasi sendiri; kekurangan skema ditulis sebagai permintaan di `naskah/STATUS.md`.
- Plan JS-06 (Sesi C): `manifest.ts` mengikuti Architecture 11.2 (C-6): `AVATAR` berupa larik A1–A8 yang langsung diindeks nomor avatar protokol (0–7). Uji peta meminta sedikitnya 12 titik kejadian per zona (Architecture 11.1).
- Sesudah JS-03 di-push: pemilik proyek mengirim Database ID `jejak-setara-uji`, lalu Sesi A mengganti `ISI_DATABASE_ID_UJI` di `wrangler.jsonc` lewat commit kecil, sehingga deploy pertama berjalan (Architecture 18 langkah 8). Sesudah itu pemilik proyek mencoba "Jejak: ruang coba" dari HP dan butir manual AGENTS 9 (wifi HP dimatikan 30 detik), dan Sesi A memastikan kode 4002 dan 4000 dari alarm sampai ke klien (runtime lokal tidak meneruskannya). **Selesai 8 Nov 2026** (laporan JS-03, bagian "Pemeriksaan di lingkungan uji"): kode 4002 dari alarm sampai ke klien, dan 4000 memakai jalur alarm yang sama.
- Plan JS-07: klien jangan mengantrekan `gerak` saat `bufferedAmount` > 0, cukup kirim posisi terbaru. Pesan yang berdempet sesudah jaringan tersendat bisa melewati ember token (40) dan ditutup 1008; klien sudah menyambung ulang sesudah 1008. Server belum mengirim posisi awal pemain ke klien (bot `sim:beban` menyelaraskan lewat `koreksi`). Ikon avatar pindah ke `manifest.ts` (C-6) bila sudah ada. **Masuk rencana JS-07 (bagian File dan usulan 6).**
- Plan JS-10: rute `/ws/kelas/` dengan tiket memakai `terimaKelas` dan `pesanLobi` yang sudah ada. Pensiunkan `POST /api/ruang-coba`, ketiga kait uji lokal (`kelas`, `statistik`, `putuskan`), dan alur kerja "Jejak: ruang coba". **Dipakai di rencana JS-10 (usulan 8 dan 12).**
- Plan JS-15: ulangi `sim:beban` 10 ruang × 50 bot di mesin yang lebih kuat atau lewat alur kerja di mesin GitHub (usulan JS-03 10b), lalu di lingkungan uji sesudah paket berbayar aktif. Mesin agen 1 vCPU kewalahan menjalankan 500 bot dan 10 ruang sekaligus. Pembatas 300 sambungan per menit per alamat (D-5) membuat sekolah yang memasukkan lebih dari 300 siswa dalam semenit menunggu sebentar; tinjau bila uji coba kelas menunjukkannya. **Ditanggapi di rencana JS-15 (tabel "Catatan Plan JS-15 yang ditanggapi").**
- Plan JS-08 (urutan 8 Nov 2026): JS-05 (Sesi B) harus berstatus Selesai lebih dulu; per 8 Nov 2026 JS-05 masih Revisi 1 di `naskah/STATUS.md`. Penanda kejadian di peta mini dan peta besar JS-07 baru diisi di JS-08. Kunci `setTokoh` Sesi B berupa nama berkas (`npc_…`, `obj_…`) dan dicocokkan ke `NPC` dan `OBJEK` di manifest (usulan 11 JS-07). **Per Plan JS-08 (9 Nov 2026) JS-05 masih Revisi 1, jadi Build JS-08 menunggu JS-05 Selesai (entri JS-08).**
- Plan JS-04 (urutan 8 Nov 2026): dikerjakan sesudah JS-08. Rahasia `JEJAK_ADMIN_EMAIL` dan `JEJAK_ADMIN_SANDI_SEMENTARA` sudah diisi pemilik proyek di GitHub (8 Nov 2026), jadi langkah 6 Architecture 18 untuk JS-04 sudah selesai. **Dipakai di rencana JS-04 (usulan 3 dan bagian "Langkah pemilik proyek").**
- Semua fitur sejak 8 Nov 2026: alamat lingkungan uji `https://jejak-setara-uji.ruangsetara.workers.dev` (subdomain `workers.dev` pemilik proyek: `ruangsetara`).
- Plan JS-08 (dari Build JS-07): jawab permintaan Sesi B A-5 sampai A-10 di `naskah/STATUS.md` dan sisa C-8 (PRD JFR-01, 8.3, 12, dan 21 masih menulis paling banyak 50 pemain). **Dijawab di entri JS-08, bagian "Tanggapan permintaan".**
- Plan JS-08 dan JS-15 (dari Test JS-07): AC-19 memakai ambang yang tidak tercapai di Chromium tanpa GPU dengan CPU 6× dan 40 pemain bergerak (p95 ≤ 12 ms, median sekitar 3 ms, bingkai terlama ≤ 25 ms). Tetapkan ulang ambang otomatis kinerja, misalnya p95 per kelompok bingkai dari histogram `data-histogram` kanvas dunia, dan pastikan pemeriksaan manual ≥ 30 fps di HP Android kelas bawah tercatat. **Ambang baru di usulan 10 JS-08; pemeriksaan manual pemilik proyek dicatat di laporan JS-07 (9 Nov 2026), dan uji HP kelas bawah dijadwalkan saat uji coba kelas.** **Ditanggapi di rencana JS-15 (tabel "Catatan Plan JS-15 yang ditanggapi").**
- Plan JS-15 (dari Test JS-07): di halaman lobi yang sempit, bila semua pemain terus berjalan, `dunia` lobi mencapai 12–15 kiriman per detik (laporan berhenti langsung dikirim, P-47) dan setara 5–6 MB per pemain per 15 menit. Selama ronde 1,5–1,6 MB per 15 menit. Bila lobi di kelas berlangsung lama, pertimbangkan batas kiriman untuk laporan berhenti. **Ditanggapi di rencana JS-15 (tabel "Catatan Plan JS-15 yang ditanggapi").**
- Semua fitur sejak JS-07: alur kerja "Jejak: kendali ruang coba" menyimpan ulang rahasia `KUNCI_COBA`, yang membuat versi Worker baru. Ruang yang sedang berjalan (punya pengatur waktu putaran) pindah ke versi itu paling lama sekitar 5 menit kemudian, dan pemain menyambung ulang sebentar (changelog Cloudflare 30 Okt 2026, "Durable Objects now defer code updates by default").
- Plan JS-10 (Permintaan A-9): selama rujukan bank awal belum diverifikasi, uji layar kelas memakai ruang uji dengan versi `kerja`, seperti ruang coba JS-08 (usulan 2). **Dipakai di rencana JS-10 (usulan 2).**
- Plan rilis (alur kerja `jejak-produksi.yml`): tambahkan langkah semai bank awal sesudah migrasi produksi, dengan `--remote --env produksi` (Permintaan A-5 butir 3). **Masuk rencana JS-16 (usulan 6a).**
- Semua sesi (9 Nov 2026): menyalin isi ZIP di Windows tidak pernah menghapus berkas. Bila sebuah perubahan menghapus berkas, langkah serah terimanya menyebut penghapusan itu sebagai langkah tersendiri. Ditemukan di Plan JS-08: `server/jejak-setara/seed/kontrak-d1.sql`, yang dihapus di Revisi 1 JS-05, masih ada di `main`.
- Uji coba kelas atau Plan JS-15: uji ≥ 30 fps di HP Android kelas bawah selama satu ronde penuh, bersama dialog JS-08 (laporan JS-07, bagian "Pemeriksaan manual di lingkungan uji"). Sejak JS-09, termasuk saat berlari dan saat panah Kompas tampil (spesifikasi JS-09, butir AGENTS 9 yang relevan). **Ditanggapi di rencana JS-15 (tabel "Catatan Plan JS-15 yang ditanggapi").** Uji manualnya masuk persiapan uji coba kelas JS-16 (butir 1).
- Build JS-08: lengkapi merek dan tipe HP serta butir yang dicek pemilik proyek di laporan JS-07 (belum dikirim per Gerbang 2). **Masih menunggu (Build JS-08, 11 Nov 2026):** diminta lagi bersama percobaan JS-08 di HP. **Selesai 13 Nov 2026:** iQOO 15R, dicatat di laporan JS-07 dan JS-08; HP itu bukan kelas bawah, jadi uji HP kelas bawah tetap saat uji coba kelas.
- Build JS-08 (spesifikasi disetujui 9 Nov 2026): mulai dari ZIP repositori terbaru sesudah JS-05 Selesai. Periksa dulu bahwa `naskah/STATUS.md` mencatat JS-05 Selesai, `server/jejak-setara/seed/kontrak-d1.sql` sudah dihapus, dan "Jejak: uji" hijau, lalu ubah baris JS-05 di tabel status menjadi Selesai. Langkah "Semai bank awal" berjalan pertama kali di lingkungan uji saat ZIP Build JS-08 di-push. **Dikerjakan 11 Nov 2026 (Permintaan A-11 butir 2):** `naskah/STATUS.md` mencatat JS-05 Selesai, dan menurut pemilik proyek "Jejak: uji" hijau, jadi Build JS-08 dimulai dari ZIP `main` 10 Nov 2026 dan baris JS-05 di tabel status sudah diubah. `kontrak-d1.sql` ternyata masih ada di ZIP itu (tidak dipakai kode mana pun), jadi penghapusannya menjadi langkah tersendiri di serah terima Build JS-08.
- Semua fitur (9 Nov 2026): uji yang memakai ambang peluang (misalnya chi²) memakai sumber acak berbenih, agar hasilnya sama di setiap jalan. Angka acak sungguhan hanya dipakai untuk pemeriksaan yang tidak bergantung pada peluang, misalnya pola kode.
- Semua fitur (9 Nov 2026): batas waktu bawaan uji unit Jejak 20 detik (`vitest.jejak.config.ts`). Uji yang butuh lebih dari sekitar 2 detik di mesin agen menulis batas waktunya sendiri, karena mesin GitHub kadang lebih lambat. Contohnya uji potongan JS-07, sekitar 5 detik.
- Semua fitur: alur kerja galeri "Terbitkan ke GitHub Pages" bisa gagal dengan "Timeout reached, aborting!" bila layanan GitHub Pages lambat (9 Nov 2026: #78 butuh 8 menit 49 detik, #79 gagal sesudah 10 menit 54 detik). Isi galeri tidak berubah oleh ZIP Jejak Setara (178 berkas identik), jadi cukup jalankan ulang job yang gagal. `deploy-pages.yml` tidak diubah.
- Semua fitur sejak JS-08: amplop pesan memakai `PROTOKOL_VERSI` (kini 2), bukan angka tetap. `kerangka.test.ts` memeriksa pesan alur kerja "Jejak: kendali ruang coba" terhadap `PROTOKOL_VERSI`, dan `sim:beban` membaca versi dari `/api/sehat`. Bila protokol naik lagi, pesan alur kerja itu diperbarui di ZIP yang sama.
- Sesi B (dari Build JS-08): `__tests__/konten/bank-protokol.test.ts` kini memakai `PROTOKOL_VERSI` (enam amplop), diubah Sesi A atas keputusan pemilik proyek 11 Nov 2026 (jawaban "Lanjutkan" atas saran a), karena protokol versi 2 menolak amplop versi 1. Isi uji lainnya tidak berubah.
- Plan JS-09: `pribadi.muatan` masih nol dan `aktifSampai` kosong. Ruang kosong di atas tombol Periksa sudah disisakan untuk tombol skill, dan Kompas memakai titik terdekat bila kejadian punya dua titik aktif. **Dijawab di rencana JS-09 (usulan 5 dan 8):** Kompas memakai titik aktif terdekat, dan tombol skill di HP disusun melengkung di sekitar Periksa, karena maket menunjukkan kolom di atas Periksa menabrak peta mini di HP yang pendek.
- Plan JS-10: pensiunkan juga kait uji lokal `kejadian` dan `pindahkan` (JS-08), selain `kelas`, `statistik`, dan `putuskan`. **Dipakai di rencana JS-10 (usulan 12).**
- Plan JS-11: `selesai.rekap` masih kosong. Rekap pribadi dibangun dari tabel `jawaban` SQLite ruang, yang sudah menyimpan urutan dan id pilihan setiap pemain (`urutan_json`).
- Plan JS-15 (dari Test JS-08): baris tulis SQLite ruang bertambah karena jawaban, titik terlihat, dan antrean. `sim:beban` 1 × 100 bot yang terus menjawab menulis sekitar 6.800 baris dalam sekitar 2,5 menit. Perkirakan baris tulis per sesi kelas dan bandingkan dengan kuota sebelum uji banyak perangkat. **Ditanggapi di rencana JS-15 (tabel "Catatan Plan JS-15 yang ditanggapi").**
- Semua fitur (dari push Build JS-08): uji server yang mematikan server di tengah ronde jangan bergantung pada posisi pemain, karena posisi hanya tersimpan saat ruang memproses sambungan putus, dan di mesin GitHub server bisa mati lebih dulu. Tunggu sebentar sesudah menutup sambungan, lalu atur ulang posisi lewat kait uji bila perlu.
- Semua fitur (dari Test JS-08): layar pemain juga berganti bila status ruang berubah selama HP terputus (misalnya ronde selesai), karena `selamat_datang` sesudah sambung ulang sudah membawa status baru. Sebelumnya layar tetap di dunia tanpa bilah atas.
- Semua fitur (dari penutupan JS-08, 13 Nov 2026): uji server tidak boleh mengosongkan `masuk` lalu menunggu pesan yang dikirim server sekali saja (misalnya `kejadian_terlihat`), karena pesan itu bisa sudah datang lebih awal. Cari pesan seperti itu dengan `tungguRiwayat` di `uji/bantuan.ts`. Hasil yang ditulis tanpa pesan penanda (misalnya baris D1 dari antrean kiriman) ditunggu dengan `tungguSampai`, bukan jeda tetap. Uji ujung ke ujung yang menghitung tokoh atau penanda satu kejadian memakai `ruangKejadianSendiri` (`e2e/jejak-setara/ruang-kejadian.ts`), karena letak kejadian diacak per ruang.
- Semua sesi (13 Nov 2026): selain ZIP, pemilik proyek kini bisa bekerja dalam mode folder lokal (AGENTS 11.5). Dalam mode itu Sesi A membaca `naskah/STATUS.md` dan `Daftar_Aset.md` langsung dari folder, dan daftar berkas yang berubah sama dengan tab Changes di GitHub Desktop.
- Plan JS-15 dan sebelum uji coba kelas (dari Plan JS-04, bila usulan 2a disetujui): sesudah paket berbayar aktif, naikkan variabel Worker `ITERASI_SANDI` ke 100.000 (batas PBKDF2 di Cloudflare) di lingkungan uji dan produksi. Hash lama diperbarui saat pemiliknya berhasil masuk. Jangan menaikkannya selama paket gratis, karena ganti sandi sukarela (dua hash) akan melewati CPU 10 ms. Sejak penutupan JS-04, nilai selama paket gratis 4.000; dengan angka penutupan itu, satu hash 100.000 iterasi sekitar 40 ms di Cloudflare, jauh di bawah batas CPU paket berbayar. **Ditanggapi di rencana JS-15 (tabel "Catatan Plan JS-15 yang ditanggapi").**
- Plan JS-10 (dari Plan JS-04, bila usulan 4a disetujui): tambahkan `KUNCI_TIKET` ke langkah "Siapkan kunci Worker" di job "Deploy uji". **Dipakai di rencana JS-10 (usulan 8).**
- Plan rilis (dari Plan JS-04, bila usulan 3a dan 4a disetujui): `jejak-admin-awal.yml` mendapat pilihan lingkungan produksi saat `jejak-produksi.yml` dibuat, dan langkah "Siapkan kunci Worker" ikut ke job produksi. **Masuk rencana JS-16 (usulan 5a).**
- Semua fitur konsol (dari Build JS-04): modul yang diimpor layar pemain dan konsol sekaligus masuk ke potongan kode bersama, yang juga dimuat layar pemain. Teks konsol ada di `teks-konsol.ts`, dan konsol tidak mengimpor `assets/manifest.ts` (ikon diimpor langsung dari berkas PNG-nya). Fitur konsol berikutnya (JS-10, JS-12, JS-13) menjaga aturan ini dan membandingkan ukuran kode layar pemain dengan garis dasar. **Diukur di Plan JS-10 (usulan 13).** Diukur lagi di Plan JS-13 (percobaan 7): layar pemain tidak berubah.
- Semua fitur konsol (dari Build JS-04): halaman baru memakai `useMuat` (`admin/api.ts`) untuk memuat data, bagian formulir di `admin/Formulir.tsx`, dan `Dialog.tsx` untuk dialog. Jawaban 401 `PERLU_MASUK`, 403 `WAJIB_GANTI_SANDI`, dan 403 `TIDAK_BERWENANG` diteruskan ke `galatSesi` di `admin/App.tsx` (P-48). Rute API baru memanggil `jagaRute` dan menambah barisnya sendiri di tabel `IZIN` (`auth/izin.ts`).
- Plan JS-19 (dari Build JS-04): rincian log audit akun berbentuk JSON: `admin_awal` `{"hasil":…}`, `akun.buat` `{"peran":…,"peninjau":…}`, `akun.ubah` berisi nama kolom D1 yang berubah (`nama_tampilan`, `peran`, `peninjau`, `aktif`) beserta nilai barunya, `akun.atur_ulang_sandi` `{}`, dan `sandi.ganti` `{"wajib":…}`.
- Semua fitur server (dari penutupan JS-04, diperbaiki sesudah data Cloudflare 14 Nov 2026): di lingkungan uji, permintaan yang sudah hangat memakai 0–6 ms CPU, tetapi permintaan pertama di isolat yang baru dimulai bisa 10–23 ms, sedangkan startup tiap versi (5–7 ms) tidak dihitung ke permintaan. Rancang rute agar tetap jauh di bawah 10 ms saat hangat, dan anggap puncak pada permintaan pertama sebagai hal biasa selama paket gratis (ditanggung kelonggaran CPU Cloudflare; 0 galat di semua pengukuran). CPU per permintaan dibaca dari Workers Logs (Workers & Pages → `jejak-setara-uji` → Observability) atau data GraphQL per menit.
- Plan JS-22 (dari penutupan JS-04): Workers Logs dan traces di lingkungan uji dinyalakan pemilik proyek di dasbor pada 14 Nov 2026 pukul 09.50.52 UTC, tanpa deploy. Sebelum ada guru atau siswa lain di lingkungan uji, periksa apakah log menyimpan header `cookie` atau `cf-connecting-ip`; bila ya, matikan log, atau atur lewat `wrangler.jsonc` agar hanya data yang perlu tercatat. Deploy lewat Wrangler mungkin mematikan setelan dasbor, jadi periksa sesudah push.
- Plan JS-11 (dari Build JS-10): halaman `#/ruang/{id}` sudah ada sebagai detail ruang (pemain, kunci, keluarkan, tutup); hasil per ruang, peringkat lengkap, dan ekspor CSV ditambahkan di halaman yang sama. Podium layar kelas hanya menampilkan pemain berskor. **Dipakai di spesifikasi JS-11 (P-20).**
- Plan JS-11 (dari lingkungan uji JS-10): tanda ✓ (`kelas.selesaiJumlah`) tampil seperti √ di peramban Windows karena Pixelify Sans tidak punya glif itu; ganti dengan ikon `ikon_centang` di 10 besar layar kelas saat papan dan peringkat dikerjakan. **Dipakai di spesifikasi JS-11 (P-34), termasuk label "✓ Jawaban tepat" di pembahasan.**
- Plan JS-15 (dari Plan JS-22, usulan 10a dan 6a): sesudah Workers Paid aktif, pasang `limits.cpu_ms` 1.000 ms untuk Worker uji dan produksi; sebelum mengaktifkannya, jalankan langkah Spend Management di spesifikasi JS-22 (P-19): peringatan anggaran 3 USD, lalu batas pakai Workers dan Durable Objects masing-masing 5 USD. Tambahkan pilihan `produksi` ke "Jejak: hentikan". **Ditanggapi di rencana JS-15 (tabel "Catatan Plan JS-15 yang ditanggapi").**
- Semua sesi (dari Build JS-22): repositori tidak memakai Prettier (tidak ada konfigurasi maupun dependensinya). Jangan menjalankan `prettier --write`; ikuti gaya berkas yang ada, karena memformat ulang mengubah ratusan baris tanpa perubahan isi.
- Plan JS-12 (dari Build JS-10): kesiapan paket untuk ruang biasa dihitung `paketSiapRuangBiasa` di `db/konten.ts` (semua kejadian terbit dan semua rujukan versi terbitnya terverifikasi). Penerbitan dan verifikasi di bank kejadian langsung membuka ruang biasa di dialog "Ruang baru".
- Plan JS-22 (dari Build JS-10): `sim:beban` di lingkungan uji butuh akun konsol di `JEJAK_UJI_EMAIL` dan `JEJAK_UJI_SANDI`. Penghitung pemakaian per ruang bisa memakai statistik Durable Object yang sudah ada (`keluarKelas`, `byteKelas`, `barisDitulis`).
- Semua fitur konsol (dari Build JS-10): gaya khusus konsol ditaruh di `styles/kelas.css` (diimpor `web/jejak-setara/admin/main.tsx`), bukan `jejak.css`, agar CSS layar pemain tidak membesar; uji ujung ke ujung membuat ruang lewat `e2e/jejak-setara/ruang-uji.ts`.
- Semua sesi (dari penutupan JS-04): dalam mode folder lokal, berkas alur kerja mungkin harus diganti manual oleh pemilik proyek (AGENTS 11.5 butir 8), dan folder `Claude outputs/` diabaikan git.
- Semua fitur (dari push Build JS-22, 15 Nov 2026): `package.json` memuat `"packageManager": "pnpm@11.25.0"`, sedangkan alur kerja memanggil pnpm lewat `npx`. Setiap langkah `actions/setup-node@v5` di alur kerja yang mengambil repositori memakai `package-manager-cache: false`, termasuk alur kerja produksi di JS-15. `kerangka.test.ts` memeriksa semua berkas `jejak-*.yml`, tetapi uji di mesin agen tidak menjalankan aksi GitHub, jadi perubahan versi aksi baru terbukti di "Jejak: uji" sesudah push.
- Plan JS-16 atau rilis pertama (dari Specify JS-11, 20 Nov 2026; pertanyaan pemilik proyek): **isi bank di basis data produksi.** Verifikasi rujukan dan penerbitan kejadian tersimpan di D1 lingkungan uji (`jejak-setara-uji`), sedangkan D1 produksi `jejak-setara` mulai kosong. Deploy produksi pertama menjalankan migrasi, lalu menyemai bank awal sekali (Permintaan A-5 butir 3): 23 rujukan berstatus `belum` dan 16 kejadian berstatus Siap tinjau tanpa versi terbit. Jadi verifikasi dan penerbitan memang perlu diulang di produksi. Pilihan untuk Plan JS-16:
  - (a, saran) Ulangi di konsol produksi: (1) deploy produksi pertama; (2) "Jejak: admin awal" untuk produksi (pilihan lingkungan produksi ditambahkan bersama `jejak-produksi.yml`); (3) centang Peninjau pada akun pemilik proyek; (4) verifikasi rujukan dengan konsol uji terbuka di tab lain sebagai pembanding; (5) terbitkan 16 kejadian dengan catatan "Terbit pertama"; (6) buat satu ruang biasa dan coba dengan satu HP. Perkiraannya 30–45 menit. Cara ini mengikuti AGENTS 7 butir 7, AGENTS 8, dan Architecture 10.6 (hanya akun bertanda Peninjau yang menandai rujukan terverifikasi), tidak membawa ruang uji ke statistik produksi, dan tidak memerlukan kode baru. Sesi A menuliskan langkahnya di catatan rilis JS-16.
  - (b) Majukan impor dan ekspor bank (JFR-48, JS-19). Rujukan hasil impor tetap berstatus `belum` dan kejadian hasil impor belum terbit, jadi cara ini hanya menghemat pengetikan ulang suntingan isi; verifikasi dan penerbitan tetap diulang.
  - (c, tidak disarankan) Salin tabel D1 dengan `wrangler d1 export` dan `wrangler d1 execute`. Salinan itu menulis status `terverifikasi` lewat skrip, yang dilarang aturan di atas, dan kolom `diverifikasi_oleh` serta `dibuat_oleh` menunjuk akun lingkungan uji yang tidak ada di produksi.

  Satu hal perlu diperiksa sebelum deploy produksi pertama. Di `bank-awal.json`, ke-23 rujukan dipakai Paket inti 16 (JR-19 hanya oleh K-06 dan JR-22 hanya oleh K-11; keduanya rujukan yang menurut `naskah/STATUS.md` masih perlu dibaca langsung di naskah resmi), sedangkan catatan lingkungan uji JS-12 menulis 21 rujukan terverifikasi, 16 kejadian terbit, dan dua rujukan yang belum diverifikasi tidak dipakai Paket inti 16. Penerbitan mensyaratkan semua rujukan versi kerja terverifikasi, jadi kemungkinan rujukan K-06 dan K-11 sudah disunting di konsol uji, atau hitungannya perlu diperiksa ulang. Pemeriksaannya cukup di konsol uji: halaman Rujukan dengan saringan "Belum", serta kartu dampak K-06 dan K-11. Suntingan di konsol uji tidak ikut ke produksi, sehingga suntingan itu diulang di konsol produksi, atau Sesi B memperbarui `bank-awal.json` **sebelum deploy produksi pertama**, karena semai hanya berjalan sekali per basis data. Basis data uji tetap seperti sekarang.
  **Hasil pemeriksaan pemilik proyek di konsol uji (penutupan JS-11, 20 Nov 2026):** K-06 dan K-11 berstatus Terbit. Kode rujukan yang tampil di saringan "Belum" belum tercatat, karena pesan pemilik proyek masih memuat teks contoh "[kode rujukan, misalnya JR-xx dan JR-yy]"; Sesi A meminta kodenya lagi dan tidak menebaknya. Karena penerbitan mensyaratkan semua rujukan versi kerja terverifikasi, versi terbit K-06 dan K-11 di lingkungan uji tidak memakai rujukan yang masih "Belum". Bila kedua kode itu JR-19 dan JR-22, rujukan K-06 dan K-11 sudah disunting di konsol uji, sehingga suntingan itu diulang di konsol produksi atau dimasukkan Sesi B ke `bank-awal.json` sebelum deploy produksi pertama. Bila kodenya lain, hitungan pemakaian rujukan di `bank-awal.json` diperiksa ulang di Plan JS-16 dengan membandingkan rujukan versi terbit K-06 dan K-11 di konsol uji. **Ditanggapi di rencana JS-16 (usulan 6a dan bagian "Verifikasi rujukan dan penerbitan di konsol produksi").**
- Plan JS-16 (dari Specify JS-11, 20 Nov 2026; Permintaan A-13 Sesi B): **panduan guru satu halaman.** Bahannya `naskah/panduan-guru.md` (draf Sesi B, 20 Nov 2026). Plan JS-16 menetapkan tempat dan bentuknya, mengisi bagian [menyusul] dari JS-11 (rekap dan refleksi, riwayat, hasil, CSV, dan urutan menutup ruang sesuai D-2 spesifikasi JS-11) serta dari JS-09, dan memeriksa ulang tujuh butir yang dicatat Sesi B: domain (KT-06), kuota sesudah Workers Paid, pilihan produksi untuk "Jejak: hentikan", urutan menutup ruang, batas pemain untuk siswa yang berganti HP, data per HP, dan panjang satu halaman. **Ditanggapi di rencana JS-16 (usulan 12 dan tabel tanggapan Sesi B).**
- Plan JS-13 (dari Specify JS-11, 20 Nov 2026, bila spesifikasinya disetujui): statistik lintas ruang memakai `peserta.dikeluarkan` (migrasi `0002`) dan tidak memasukkan ruang uji; dasbor bisa membaca salinan ringkas `ruang.ringkasan_json.hasil` (spesifikasi JS-11 P-14) tanpa menghitung ulang baris `jawaban`. **Dipakai di rencana JS-13 (usulan 3 dan 10).**
- Plan JS-09 (dari Specify JS-11, 20 Nov 2026): kolom "Petunjuk dipakai" ditambahkan di ujung kanan CSV jawaban JS-11, agar urutan kolom yang sudah dipakai guru tidak bergeser. **Masuk rencana JS-09 (usulan 13).**
- Plan JS-15 (dari Build JS-11, 20 Nov 2026): ekspor CSV jawaban untuk 100 pemain × 64 kejadian memakan sekitar 18 ms CPU di mesin agen (rincian dan CSV), di atas batas 10 ms paket gratis; Paket inti 16 (sekitar 4 ms untuk 100 pemain) aman. Ukur ulang di Workers Paid dan pertimbangkan batas jumlah kejadian per ekspor bila perlu. **Ditanggapi di rencana JS-15 (tabel "Catatan Plan JS-15 yang ditanggapi").**
- Plan berikutnya yang menyentuh dasbor atau uji (dari Build JS-11, 20 Nov 2026): tautan ruang di kartu dasbor "Ruang yang sedang berjalan" (JS-10) setinggi 44 px, di bawah target 48 px yang diperiksa uji JS-04. Uji itu gagal bila semua uji ujung ke ujung dijalankan dalam satu perintah, karena ruang yang ditinggalkan uji lain tampil di dasbor admin. Perbaiki tinggi tautannya, dan tutup ruang uji di akhir setiap uji yang membuatnya. **Dikerjakan di Build JS-09 (21 Nov 2026, P-48 dan P-49):** tautan setinggi 48 px, ruang uji ditutup di `test.afterAll`, dan `konsol.uji.ts` menghitung jumlah akun dari keadaan awal; seluruh uji ujung ke ujung lulus dalam satu perintah.
- Plan JS-14 (dari Plan JS-09, 20 Nov 2026): efek suara `sfx_kotak` (kotak terambil) dan `sfx_skill` (skill aktif) dari Design System 12 belum ada; JS-09 hanya memakai pita dan pengumuman pembaca layar. **Sejak 21 Nov 2026 ada:** S-02 dan S-03 Disetujui dan masuk kelompok `SUARA` di `manifest.ts` (Sesi C; tanggapan Plan JS-13).
- Plan JS-18 (dari Plan JS-09, 20 Nov 2026): kotak teropong dan karcis belum ada di `kampung.json` (usulan KT-C14a JS-06). JS-18 meminta Sesi C menambahkannya, lalu membuka `skillAktif` untuk Teropong dan Angkot, yang di JS-09 ditolak `POST /api/ruang`. **Ditanggapi di rencana v1.1 (PC-2 dan garis besar JS-18).**
- Plan JS-18 (dari Specify JS-09, 21 Nov 2026): lengkung tombol skill di perangkat sentuh (spesifikasi JS-09 P-34) hanya punya tiga tempat di sekitar tombol Periksa, dan kotak aman panah Kompas (P-26) menyisakan 160 px di kanan. Teropong dan Angkot memerlukan susunan HUD baru yang diukur ulang dengan maket di ketiga ukuran HP, dan daftar skill yang diterima `POST /api/ruang` (`SKILL_P0`) diperluas. **Ditanggapi di rencana v1.1 (percobaan 5 dan usulan 7).** **Diukur ulang di Plan lanjutan JS-18 (percobaan 1, usulan 1 sampai 3).**
- Plan JS-18 dan Plan lain yang mengukur HUD (dari Build JS-09, 21 Nov 2026): HP 731 × 411 dengan rasio 2,625 menampilkan dunia skala 6 (731 × 411), bukan 610 × 343. Dunia 610 × 343 tampil di HP 640 × 360 dengan rasio 2,625 dan di HP dengan bilah peramban 915 × 356, dan dunia 640 × 360 di HP 640 × 360 dengan rasio 3. Maket dan uji ukuran HUD memakai keempat pasangan itu (laporan JS-09, Temuan 2). **Dipakai di percobaan 5 rencana v1.1 dan percobaan 1 Plan lanjutan JS-18.**
- Plan JS-13 (dari Specify JS-09, 21 Nov 2026): `jawaban.petunjuk_dipakai` di D1 baru terisi sejak JS-09. Jawaban dari ruang yang dimainkan sebelum JS-09 di-deploy bernilai 0, jadi statistik pemakaian Petunjuk lintas ruang hanya menghitung ruang sesudah tanggal itu, atau menyebut batas itu di tampilannya. **Tanggal itu (penutupan JS-09):** JS-09 terpasang di lingkungan uji lewat "Jejak: uji" untuk commit `9b0edec` pada 21 Nov 2026. Alur kerja produksi belum ada, jadi batas ini hanya berlaku untuk basis data uji. **Dipakai di rencana JS-13 (usulan 9).**
- Plan JS-14 (dari Specify JS-09, 21 Nov 2026): titik pemicu `sfx_kotak` adalah `pemberitahuan` `kotak_lari`, `kotak_kompas`, dan `kotak_petunjuk`, dan titik pemicu `sfx_skill` adalah `pribadi` yang memulai masa aktif Lari cepat atau Kompas serta `petunjuk` (spesifikasi JS-09 P-16, P-19, P-24, dan P-28).
- Plan JS-16 (dari Specify JS-09, 21 Nov 2026; Permintaan A-13 Sesi B): bagian [menyusul] panduan guru tentang skill memakai teks final spesifikasi JS-09: nama skill dan keterangan di dialog Ruang baru (P-7 dan bagian "Teks yang tampil (final)"), kotak bantuan dan batas 2 muatan (P-16), serta Petunjuk yang tidak mengurangi skor (P-31). **Masuk rencana JS-16 (usulan 12).**
- Plan berikutnya (dari penutupan JS-09, 21 Nov 2026): ZIP `main` sesudah commit `9b0edec` memuat Permintaan C-14, C-15, dan C-16 Sesi C di `Daftar_Aset.md` (Diajukan 21 Nov 2026): format, aturan volume, dan kredit efek suara S-01 sampai S-08; kelompok `SUARA` di `manifest.ts`; dan musik latar layar kelas M-01. Ketiganya meminta perubahan Design System, Architecture, AGENTS, dan catatan JS-21 di dokumen ini, dan ditanggapi di Plan JS-13 bersama pembacaan berkas status Sesi B dan C (AGENTS 4.1). Berkas suaranya sudah ada di `app/jejak-setara/assets/sfx/`, tetapi belum diputar kode game; catatan Plan JS-14 tentang `sfx_kotak` dan `sfx_skill` (dari Plan dan Specify JS-09) dibaca bersama C-15. **Ditanggapi di Plan JS-13 (21 Nov 2026):** ketiganya diterapkan di Design System 12, 14, dan 15, Architecture 3, 11.2, dan 11.3, AGENTS 6 dan 9, serta catatan JS-21 (entri JS-13, bagian "Tanggapan permintaan Sesi B dan C").

- Plan JS-14 (dari Plan JS-13, 21 Nov 2026; Permintaan C-14 dan C-15): efek suara layar pemain diputar dari kelompok `SUARA` di `manifest.ts`, sedangkan layar kelas mengimpor WAV langsung dari `assets/sfx/` (P-35 JS-10). Keras-pelan sudah seimbang di berkasnya, jadi cukup satu pengatur volume (60% di layar kelas, Design System 12). Semua bunyi mulai dan berakhir di sampel 0. Kredit suara di layar "Tentang" memakai kalimat Design System 15. Titik pemicu `sfx_kotak` dan `sfx_skill` ada di catatan Plan JS-14 dari Specify JS-09 di atas. WAV menjadi berkas berhash (C-13), jadi tidak menambah kode layar pemain; yang diukur hanya kode pemutarnya.
- Plan JS-21 (dari Plan JS-13, 21 Nov 2026; Permintaan C-16): musik latar M-01 `assets/sfx/musik_kelas.wav` sudah Disetujui. Layar kelas mengimpornya langsung, memutarnya berulang di bawah efek, dan menghentikannya saat jeda, hitung mundur, dan jingle akhir (Design System 12). Berkasnya sekitar 0,8 MB dan hanya dimuat layar kelas. **Masuk rencana rinci JS-21 (rencana v1.1).**
- Semua fitur server (dari Plan JS-13, 21 Nov 2026): kueri D1 dengan saringan pilihan berbentuk `(?n IS NULL OR kolom = ?n)` membuat SQLite tidak memakai indeks, sehingga seluruh tabel dibaca walaupun saringannya sempit (percobaan Plan JS-13: statistik dengan saringan 30 hari tetap membaca semua baris `jawaban`). Kueri yang membaca banyak baris memilih baris induk lebih dulu lewat indeks, dan jumlah baris yang dibacanya diukur dengan `meta.rows_read` pada data tiruan. Subkueri di daftar kolom dengan `ORDER BY … LIMIT` dihitung untuk semua baris yang cocok sebelum dipotong, jadi pilih dan potong barisnya lebih dulu.
- Plan JS-15 (dari Plan JS-13, bila usulan 11b JS-13 dipilih): kueri riwayat JS-11 (`GET /api/ruang/riwayat`) menghitung jumlah pemain dan rata-rata skor untuk semua ruang yang cocok sebelum dipotong 50; pada data tiruan setahun sekitar 100 ribu baris per halaman. Perbaiki dengan memilih dan memotong ruang lebih dulu. **Ditanggapi di rencana JS-15 (tabel "Catatan Plan JS-15 yang ditanggapi").**
- Semua fitur konsol (dari Plan JS-13, 21 Nov 2026): teks pembaca layar (`.js-sr`, posisi mutlak) di dalam tabel yang digulir menyamping bisa meluapkan seluruh halaman bila wadah gulungnya tidak berposisi. Maket Plan JS-13 di 1024 × 768 meluap 160 px sampai wadahnya diberi `position: relative`. Periksa pola ini di tabel lain yang memuat `.js-sr`.
- Plan JS-16 (dari Plan JS-13, 21 Nov 2026): panduan guru (Permintaan A-13) bisa menyebut halaman Statistik dan kartu dasbor sesudah JS-13 Selesai. **Masuk rencana JS-16 (usulan 12).**
- Semua Plan (dari Plan JS-13, 21 Nov 2026; instruksi pemilik proyek): bila ZIP memuat `docs/jejak-setara/audit/` (laporan audit independen), Plan membaca isinya, memasukkan temuan "perlu sebelum uji coba kelas" yang menyentuh fitur yang direncanakan, dan mencatat sisanya di bagian ini. ZIP `676b821` (Plan JS-13) belum memuat folder itu.

- Plan JS-16 (dari Plan JS-14, 22 Nov 2026): panduan guru (Permintaan A-13) juga menyebut Menu dan Pengaturan pemain, suara (mati di HP, nyala di layar kelas, tombol `M`), pemberitahuan privasi, serta mode nama dan cara mengganti nama sesuai pilihan Gerbang 1 JS-14. Permintaan A-14 Sesi B (peringatan bila satu paket memuat lebih dari 6 kejadian di satu zona) dikerjakan di JS-16, kecuali pemilik proyek memintanya lebih awal. **Dikerjakan lebih awal atas permintaan pemilik proyek (23 Nov 2026): bagian "Permintaan Sesi B A-14 sampai A-18" di akhir dokumen ini.** **Bagian panduan guru masuk rencana JS-16 (usulan 12).**
- Plan JS-19 (dari Plan JS-14, bila usulan 12a dipilih): pemicu harian sudah menghapus data ruang yang lebih tua dari 12 bulan, jadi JS-19 cukup menambah pengaturan masa simpan 3–24 bulan (KT-09) dan memakai nilai itu di pemicu yang sama.
- Lingkungan agen (dari Plan JS-14, 22 Nov 2026): Chromium tanpa tampilan di mesin agen menjalankan konteks audio tanpa ketukan, jadi aturan suara peramban (konteks tertahan sampai ada ketukan) hanya bisa dibuktikan secara manual di HP dan laptop sungguhan.
- Uji coba kelas atau Plan JS-16 (dari maket Plan JS-14): tombol "Kunci ruang" dan "Mulai" di lobi layar kelas setinggi 40 px di 1024 × 768, di bawah 48 px. Layar kelas dipakai dengan tetikus dan papan ketik, tetapi perhatikan laptop guru yang berlayar sentuh. **Masuk rencana JS-16 (usulan 15a).**

- Plan JS-15 (dari Test JS-14, 22 Nov 2026): kode konsol naik 4,40 KB di JS-14, melewati batas 3 KB spesifikasinya, dan penyimpangan itu diterima (saran a). Bila konsol perlu dihemat, JS-15 bisa memuat layar kelas hanya saat dibuka (impor dinamis), sehingga konsol tidak memuat kode layar kelas. **Ditanggapi di rencana JS-15 (tabel "Catatan Plan JS-15 yang ditanggapi").**
- Plan JS-15 dan JS-16 (dari uji manual JS-14, 22 Nov 2026): halaman konsol yang terbuka saat deploy tetap memakai kode lama sampai dimuat ulang; pemilik proyek sempat tidak melihat pilihan "Nama buatan siswa" karena itu. Panduan guru JS-16 menyebut "muat ulang halaman konsol sesudah pembaruan", dan JS-15 bisa menimbang penanda versi di konsol seperti `VERSI_BERBEDA` di layar pemain. **Ditanggapi di rencana JS-15 (tabel "Catatan Plan JS-15 yang ditanggapi").** Bagian JS-16 masuk usulan 12 (kalimat muat ulang konsol di panduan guru).
- Lingkungan agen (dari Test JS-14): Playwright terkunci meminta Chromium 1194, sedangkan mesin agen punya Chromium 1243, jadi uji ujung ke ujung dijalankan dengan `JEJAK_CHROMIUM=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`. Satu perintah dibatasi 300 detik, jadi `test:jejak:server` dan `test:e2e:jejak` dijalankan per kelompok berkas, dan uji kinerja dunia (sekitar 4 menit) dijalankan di latar belakang. Playwright mengosongkan `test-results-jejak` di setiap jalan, jadi tangkapan layar disalin segera sesudah ujinya.
- Semua Plan (dari Test JS-14): `pnpm lint` seluruh repositori gagal di berkas galeri (`app/*.tsx`), `public/stories/draco/draco_decoder.js`, dan folder hasil build lokal. Itu bukan berkas Jejak Setara; pemeriksaan Jejak Setara memakai ESLint untuk `app/jejak-setara`, `server/jejak-setara`, `e2e/jejak-setara`, dan `scripts/jejak-setara`.

- Sesudah aset K-32 dan K-33 Disetujui Sesi C (dari permintaan A-14 sampai A-18, 23 Nov 2026): kerjakan **Permintaan A-17**. Kunci prasasti (K-32) serta kukang dalam kandang dan penjualnya (K-33), dengan nama berkas final dari `CREDITS.md`, ditambahkan ke `KUNCI_ASET_DISETUJUI` di `inti/konten/kunci-aset.ts`; `manifest.ts` ditulis `build_jejak.py` Sesi C, jadi Sesi A cukup memastikan kuncinya ada di sana. Uji `aturan-bank.test.ts` membandingkan daftar itu dengan berkas dan kredit Disetujui, sehingga ZIP aset Sesi C yang di-push tanpa A-17 membuat "Jejak: uji" merah. Karena itu ZIP aset Sesi C dan ZIP A-17 Sesi A disalin bersama lalu di-commit sekali. Sesudahnya Sesi B mencatat kunci final di naskah (P-24 spesifikasi semai tambahan) dan menyerahkan ZIP Build semai tambahan. **Selesai (22–23 Nov 2026):** A-17 diterapkan Sesi C atas izin pemilik proyek (commit 409ceab dan 50ea0d2), dan Sesi B mencatat kunci final di naskah (commit e3e24a5). Commit 409ceab sempat masuk sendiri dan membuat "Jejak: uji" #105 merah, persis seperti yang diperingatkan catatan ini.
- Plan JS-15 (dari permintaan A-14 sampai A-18, 23 Nov 2026): `build:jejak` tidak sepenuhnya sama di setiap build. Beberapa PNG berisi sama persis (misalnya `obj_rambu_halte.png` dan `obj_tiang_kamera.png`, serta `obj_rumah_a_atas.png` dan `obj_rumah_nara_atas.png`) digabung menjadi satu berkas, dan nama yang dipakai bisa bertukar antar-build, sehingga `pemain-*.js` dan `admin-*.js` kadang berbeda beberapa byte walaupun kodenya sama. Ini terjadi juga pada build ZIP `main` tanpa perubahan (tiga build berturut-turut menghasilkan tiga isi `pemain-*.js`). Pemeriksaan anggaran ukuran membandingkan beberapa build, atau mengabaikan selisih nama aset kembar. **Ditanggapi di rencana JS-15 (tabel "Catatan Plan JS-15 yang ditanggapi").**

- Plan JS-16 (dari JS-15, usulan 9a, 23 Nov 2026): lingkungan produksi dikerjakan di JS-16 bersama rilis 1.0: `env.produksi` di `wrangler.jsonc`, langkah 3 Architecture 18 (D1 produksi), `jejak-produksi.yml` yang menolak berjalan saat ada ruang produksi aktif, semai produksi (A-5), pilihan produksi di "Jejak: admin awal" dan "Jejak: hentikan", serta `limits.cpu_ms` produksi. Setiap `actions/setup-node@v5` di alur kerja produksi memakai `package-manager-cache: false`. **Masuk rencana JS-16 (JS-16a, usulan 3 sampai 6).**

- Plan JS-16 (dari Test JS-15, 23 Nov 2026): pemilik proyek berencana menguji satu ruang dengan banyak pemain dan memakai hasil JS-15 sebagai acuan batas pemain per ruang (50 pemain lulus semua ambang; 100, batas aplikasi, lulus ambang kapasitas). Saat uji coba kelas: ambil tangkapan layar "Pemakaian ronde ini" sesudah ronde (waktu pulang-pergi HP sungguhan), unduh CSV dari halaman Hasil (penyimpangan 1 laporan JS-15), dan catat jumlah pemain serta jaringan sekolah. Kenaikan waktu pulang-pergi di 100 pemain (95 ms dari mesin GitHub) baru bisa disimpulkan dengan data kelas sungguhan. **Masuk rencana JS-16 (usulan 13 dan 14, serta persiapan uji coba kelas).**
- Plan JS-16 (dari Test JS-15): tinjau `MUAT_SERENTAK` (6) dengan data uji coba kelas, karena bergabung lewat `?kode=` menunggu gambar dunia, dan lewat latensi tinggi pemuatan 6 sekaligus bisa memperlambat masuk lobi. **Masuk rencana JS-16 (usulan 15a).**
- Semua fitur (dari Test JS-15): "Jejak: uji" tidak menjalankan `tsc --noEmit`, sehingga satu kesalahan tipe di perbaikan-8 lolos sampai Test. Usulkan langkah pemeriksaan tipe di alur kerja itu pada Plan berikutnya. Dua uji ujung ke ujung peka beban mesin (jarak "Lari cepat" di `skill.uji.ts`, bingkai CPU 6× di `dunia.uji.ts`) sebaiknya dijalankan terpisah atau cara ukurnya dilonggarkan. **Masuk rencana JS-16 (usulan 7a).**
- Uji beban berikutnya (dari Test JS-15): mesin GitHub berada di Amerika, jadi angka jaringan tidak mewakili wifi sekolah (D-10). Bila perlu uji ulang, jalankan `s1` atau `s3` saja (sekitar 2–3% kuota bulanan per run), dan jangan membuka layar kelas ruang "Uji beban" selama run.
- Plan lanjutan JS-16b (dari Gerbang 1 JS-16, 24 Nov 2026): huruf VT323 untuk `--js-huruf-judul` dan `--js-huruf-teks` (usulan 8d), dengan tinggi huruf kapital disamakan (`cap-height 1` untuk judul, `cap-height 0.7` untuk teks; varian v2 di percobaan 4), dan izin `@fontsource/vt323 5.3.0` sudah diberikan. Keterbacaan kode ruang dan skor dari 8 m menjadi butir wajib uji coba kelas, karena garis VT323 sekitar separuh ketebalan Press Start 2P. Kode QR ditulis sendiri tanpa dependensi dengan tombol "Perbesar QR" (9a); kode masuk ulang dibuat dari konsol dan hanya tampil di laptop guru (10a); tombol "Kunci ruang" dan "Mulai" menjadi 48 px (15a).
- Plan lanjutan JS-16c (dari Gerbang 1 JS-16, 24 Nov 2026): tautan galeri dan tautan teks kecil di layar judul Sehari Setara (11a), dengan izin mengubah AGENTS butir 12, `AGENTS.md` akar butir 4, serta Architecture bagian 11 dan `PLAN.md` Sehari Setara; di-push sesudah uji coba kelas lulus (2a). Panduan guru menjadi halaman konsol yang bisa dicetak satu halaman A4 (12a), uji coba dua sesi di kelas yang sama dengan dua guru (13a), dan CSV ruang kelas sungguhan (14a).
- Test JS-16b (dari Test JS-16a, 24 Nov 2026): jalankan ulang `skill.uji.ts` utuh di awal Test (`:405` gagal di pemeriksaan kinerja mesin agen, juga di kode asli; `:970` dan `:1065` bergantung padanya karena mode serial), dan selidiki `gabung.uji.ts:130` "ruang penuh dan mode nomor absen", yang peka waktu: saat gagal, pemain ketiga masuk lobi berisi 2 pemain. JS-16b mengubah alur masuk (kode masuk ulang), jadi uji ini wajib stabil di sana. Playwright di mesin agen memakai `JEJAK_CHROMIUM` (Chromium 1243).
- Plan lanjutan JS-16b atau perbaikan alur kerja (dari penerimaan JS-16a, 25 Nov 2026): pemilik proyek sempat mencoba masuk ke konsol produksi sebelum "Jejak: admin awal" dijalankan dengan lingkungan produksi (3 percobaan gagal). Pertimbangkan pilihan `lingkungan` tanpa nilai bawaan, dan satu kalimat di ringkasan "Jejak: produksi" yang mengingatkan langkah admin awal produksi.
- Plan lanjutan JS-16c (dari Test JS-16b, 25 Nov 2026): panduan guru menjelaskan kode QR di lobi (tombol "Perbesar QR" atau `Q` untuk siswa yang duduk jauh) dan kode masuk ulang (tombol di halaman detail ruang, berlaku 10 menit dan sekali pakai, hanya tampil di laptop; HP lama berhenti sendiri). Tangkapan layar panduan memakai huruf VT323. Penyimpangan 1 JS-16b diterima, jadi ukuran teks 0,64 tetap dipakai. **Ditutup 13 Des 2026: JS-16d dibatalkan atas keputusan pemilik proyek.**

- Specify JS-21 (dari Plan v1.1, 25 Nov 2026): Architecture 6.2 masih menulis `PROTOKOL_VERSI` 4 dan amplop `{ "v": 4, … }`, padahal `inti/versi.ts` bernilai 5 sejak JS-16b. Diperbaiki bersama dokumen JS-21. **Diperbaiki di Specify JS-21 (Architecture 6.2).**
- Plan lanjutan JS-16d (dari Plan v1.1, 25 Nov 2026): panduan guru memuat fitur v1.1 (peta bermedan, Teropong, Angkot, dan tombol Musik), dan tangkapan layarnya diambil sesudah rilis v1.1. **Ditutup 13 Des 2026: JS-16d dibatalkan atas keputusan pemilik proyek.**
- Specify JS-23 dan JS-18 (dari Gerbang 1 rencana v1.1, 25 Nov 2026): JFR-11 dan JFR-28 ditulis ulang untuk peta bermedan di Specify JS-23, dan aturan KT-16 serta KT-17 masuk PRD 8.5 dan JFR-25 di Specify JS-18. PC-1 dan PC-2 sudah final (semua saran a), jadi Sesi C bisa mulai sebelum JS-21 selesai.
- Plan lanjutan JS-23 (dari Test JS-21, 25 Nov 2026): perbaiki dua galat ESLint lama `react-hooks/set-state-in-effect` yang sudah ada sejak v1.0, di `admin/halaman/DetailRuang.tsx` (baris 65) dan di efek Perbesar QR `admin/kelas/LayarKelas.tsx`. "Jejak: uji" tidak menjalankan ESLint, jadi keduanya tidak membuat run merah. **Masuk rencana JS-23 (usulan 8).**
- Specify berikutnya (dari Test JS-21, 25 Nov 2026): kriteria ukuran kode konsol ditulis sebagai batas kenaikan, bukan "tidak berubah", karena teks baru di `TEKS_KONSOL` selalu ikut dimuat konsol awal. **Dipakai di usulan 9 JS-23.**
- Test berikutnya (dari Test JS-21, 25 Nov 2026): `test:e2e:jejak` dijalankan dalam kelompok kecil (sekitar tiga berkas ringan, dengan `jaringan.uji.ts` dan `skill.uji.ts` masing-masing sendiri), karena satu perintah dibatasi sekitar 5 menit dan proses di latar belakang ikut berhenti. Uji `jaringan.uji.ts` "layar kelas ditutup 60 detik" pernah gagal sekali saat berjalan sesudah uji berproksi, lalu lulus saat diulang. **Dipakai di usulan 9 JS-23.**

- Build JS-18 (dari Plan lanjutan JS-23, 26 Nov 2026; Permintaan C-19): isi `PC-2-kotak.zip` disalin sesudah commit JS-23 dan masuk commit JS-18 bersama perubahan uji Sesi A. ZIP itu juga membawa `build_peta.py`, kedua berkas peta, dan ketiga gambar medan bersidik baru (piksel sama), jadi uji JS-23 tidak memeriksa nilai sidik atau jumlah kotak. Di Build JS-18: `skill-ruang.test.ts` menjadi 31 kotak (9 sepatu, 6 kompas, 9 buku, 3 teropong, dan 4 karcis), `KOTAK_MENUNGGU_MAKS` (kini 24, di `server/jejak-setara/src/ruang/skill-ruang.ts`) diperiksa, komentar "ke-24 kotak" di `peta-kampung.ts` dan `pemain/dunia/petaKampung.ts` diperbarui, dan uji ujung ke ujung yang menghitung kotak tampak (misalnya `skill.uji.ts`) menyaring kotak yang skillnya tidak aktif. **Masuk Plan lanjutan JS-18 (usulan 14).** **Dikerjakan di Build JS-18 (27 Nov 2026).**
- Plan JS-18 (dari Plan lanjutan JS-23, 26 Nov 2026): lingkaran Teropong (KT-16) dan mode "Pilih halte tujuan" (KT-17) digambar di atas gambar medan dan mengikuti urutan lapisan JS-23, dengan halte dan penanda di atas label zona. **Dipakai di Plan lanjutan JS-18 (usulan 5 dan 10).**

- Plan JS-18 (dari Build JS-23, 26 Nov 2026): di peta mini, lingkaran Teropong digambar sesudah kanvas simpanan medan dan sebelum halte di `gambarPetaMini`; di peta besar, lingkaran dan mode "Pilih halte tujuan" ditaruh di antara label zona (lapisan 1) dan halte serta penanda (lapisan 2). `MEDAN` di `pemain/dunia/medan.ts` sudah memuat `medan4` sejak lobi, jadi peta besar mode pilih halte tidak memuat gambar lagi. **Dipakai di Plan lanjutan JS-18 (usulan 5 dan 10).**
- Uji coba kelas (dari Test JS-23, 26 Nov 2026): AC-17 JS-23 diperiksa juga di kelas, yaitu titik pemain peta kelas terlihat dari sekitar 8 m dan peta mini terbaca di HP Android kelas bawah. **Tidak diperiksa khusus pada uji coba kelas 4 Des 2026; masuk catatan uji manual yang tertunda (13 Des 2026, di bawah).**
- Plan lanjutan JS-16d (dari Test JS-23, 26 Nov 2026): tangkapan layar panduan guru memakai peta bermedan; contohnya ada di `tests/JS-23/`. **Ditutup 13 Des 2026: JS-16d dibatalkan atas keputusan pemilik proyek.**

- Rilis v1.1 (dari Test JS-18, 27 Nov 2026): sebelum `Rilis: v1.1`, pemilik proyek mencatat AC-18 JS-18 (dua HP di lingkungan uji), AC-15 JS-21, dan AC-17 JS-23. Langkah rilis, pemeriksaan sesudahnya, dan cara kembali ada di `rilis/v1.1.md`.
- Specify berikutnya (dari Test JS-18, Temuan 1): kode konsol awal ikut memuat potongan bersama `protokol.js` (seluruh `TEKS` layar pemain dan `inti/aturan.ts`) dan gaya layar pemain `protokol.css`. Batas kenaikan konsol perlu menghitung kedua potongan itu, atau Plan memisahkannya dari konsol.
- Specify berikutnya yang menyentuh pemain lain (dari Test JS-18, Temuan 2): `melompat` di P-24 memakai selisih `w` butir terakhir. Butir yang berumur 3,5 sampai 7 detik atau lebih (pemain yang lama tersembunyi) membuat avatar di halte tujuan meluncur paling jauh sekitar 40 px selama tunda tampil. Pertimbangkan syarat tambahan: butir baru juga mengganti penyangga bila pemain itu sedang tersembunyi (P-22 JS-07).
- Pekerjaan berikutnya pada `simulasi-beban.mjs` (dari Test JS-18, Temuan 3): antrean tunda bot bisa menukar urutan dua pesan yang dijadwalkan pada waktu yang sama, karena `setTimeout` membulatkan waktu tunggu. Antrean dibuat FIFO dengan satu pewaktu agar urutan terjaga seperti TCP. Satu run dengan tunda mencatat 34 koreksi di luar 1 detik sesudah pindah (0,051%), sedangkan dua run ulang mencatat 0.
- Plan lanjutan JS-16d (dari Test JS-18, 27 Nov 2026): tangkapan layar panduan guru untuk Teropong, Angkot, dan mode "Pilih halte tujuan" bisa diambil dari `tests/JS-18/`. **Ditutup 13 Des 2026: JS-16d dibatalkan atas keputusan pemilik proyek.**
- Plan lanjutan JS-16d (dari penutupan JS-18 dan rilis v1.1, 27 Nov 2026; instruksi pemilik proyek): panduan guru memuat fitur v1.1 (peta bermedan, Teropong, Angkot, dan tombol Musik) dan fitur JS-24 (tombol layar penuh di HUD dan di Menu, tombol HUD yang bisa diketuk sambil memegang analog, dan pilihan waktu main 5 menit). Tangkapan layarnya diambil sesudah rilis v1.2. **Ditutup 13 Des 2026: JS-16d dibatalkan atas keputusan pemilik proyek.**
- Uji manual yang tertunda (dari uji coba kelas 4 Des 2026; keputusan pemilik proyek 13 Des 2026, pilihan a): pada uji coba itu hanya dua butir "Persiapan uji coba kelas" yang terlihat berhasil: bergabung lewat wifi kampus (butir 2, sebagian), serta kode, skor, dan teks layar kelas yang terbaca dari belakang ruangan (butir 3; jarak tidak dicatat). Butir berikut belum diperiksa dan dipindah ke sini. Butir ini tidak menahan rilis v1.3, dan bisa diperiksa saat ada kesempatan, misalnya di pemeriksaan sesudah rilis v1.3 atau di Test JS-28:
  1. ≥ 30 fps di HP Android kelas bawah selama satu ronde penuh, termasuk dialog, Lari cepat, dan panah Kompas (JS-07, JS-09, JS-15), serta peta mini yang terbaca di HP kelas bawah (AC-17 JS-23). HP pemilik proyek (iQOO 15R) bukan HP kelas bawah.
  2. Bergabung lewat data seluler (wifi kampus sudah berhasil).
  3. Titik pemain di peta kelas terlihat dari sekitar 8 m (AC-17 JS-23).
  4. Bisa dimainkan sampai akhir hanya dengan keyboard di laptop.
  5. Kurangi gerak mematikan animasi penanda, pop, dan sprite.
  6. Suara mati secara bawaan di HP; layar kelas berbunyi.
  7. Tidak ada nama lengkap siswa di layar, ekspor, maupun log; penyaring nama menolak contoh kata kasar; guru bisa mengganti nama.
  8. Pemain kembali dengan skor yang sama sesudah wifi HP dimatikan 30 detik.
  9. Banner versi konsol muncul sesudah deploy, dan layar Kode di HP terasa langsung tampil (JS-15).
  10. Tangkapan layar "Pemakaian ronde ini" sesudah ronde (waktu pulang-pergi HP di wifi sekolah atau kampus).
  11. CSV peserta dan jawaban diunduh dari halaman Hasil dan dibuka di Excel (usulan 14 JS-16; penyimpangan 1 JS-15).
  12. Kode QR terbaca dari bangku, dan kode masuk ulang berhasil untuk siswa yang berganti HP.
  13. Waktu sejak kode tampil sampai semua bergabung, untuk tinjauan `MUAT_SERENTAK` (usulan 15 JS-16) dan ukuran keberhasilan PRD 16 (≤ 3 menit).
- Peninjauan sesudah uji coba kelas (dari uji coba kelas 4 Des 2026): ukuran keberhasilan PRD 16 (waktu bergabung, pemain terputus, median kejadian per siswa, ketepatan Langkah 1), dan lama setiap tahap untuk KT-12 tidak dicatat dengan angka di uji coba itu, dan nilai skill PRD 8.5 belum ditimbang ulang. Pemilik proyek melaporkan semuanya aman. Bila angka ini diperlukan, ambil dari halaman Hasil ruang uji coba selama masih dalam masa simpan, atau dari uji coba berikutnya.

## JS-01 — Kerangka

- Status: Selesai (5 Nov 2026). Riwayat 5 Nov 2026: direncanakan; disetujui (balasan `Setuju: JS-01`; saran setiap usulan diterima, yaitu 1a sampai 13a, dan KT-01 dijawab "Jejak Setara"); spesifikasi ditulis dan disetujui ([JS-01-kerangka.md](specs/JS-01-kerangka.md); balasan `Spesifikasi disetujui: JS-01`; saran D-1 sampai D-4 dipakai); dibangun di cabang `fitur/JS-01-kerangka` tanpa perubahan dari spesifikasi; diuji, keputusan Lulus ([laporan](tests/JS-01-hasil.md)). Sesuai usulan 11a dan 12a, ZIP Gerbang 2 sudah memuat perubahan AGENTS bagian 4.1, 6, dan 11.4. Diperiksa sebelum Plan: F-10 dan F-11 Sehari Setara berstatus Selesai di `docs/sehari-setara/PLAN.md`, dan `tests/F-10-hasil.md` serta kedua bagian `tests/F-11-hasil.md` berkeputusan Lulus (ZIP `main` yang diterima 5 Nov 2026, sesudah rilis 1.0; `RILIS=1 content:check` melaporkan "Verifikasi rujukan: 14 dari 14 terverifikasi."). Satu catatan untuk pemilik proyek: tabel status `docs/sehari-setara/PLAN.md` menulis F-11 "bagian A lulus", sedangkan entrinya menyebut bagian A dan B lulus. Itu dokumen Sehari Setara, jadi tidak diubah di sini.
- Memenuhi: JA-01 (halaman, API, dan WebSocket di satu Worker dengan satu alamat) dan JA-07 (kode bersama di `app/jejak-setara/inti/` dipakai klien dan server, dimulai dari `PROTOKOL_VERSI`). Belum ada JFR yang selesai di fitur ini. Ditambah tiga permintaan pemilik proyek (5 Nov 2026): semua nama skrip AGENTS bagian 6 terdaftar di `package.json` agar Sesi B dan C tidak perlu menyentuhnya (usulan 5); dokumen ini menyebut tempat status Sesi B dan C (bagian "Pembagian kerja tiga sesi"); dan istilah Windows di AGENTS bagian 11.4 (usulan 11).
- Bergantung pada: F-11 Sehari Setara (Selesai, 5 Nov 2026).
- File yang dibuat/diubah:
  - Baru, konfigurasi: `vite.jejak.config.ts`, `vitest.jejak.config.ts` (uji unit Jejak, terpisah dari `vitest.config.ts` Sehari Setara), `playwright.jejak.config.ts` (usulan 4), `server/jejak-setara/wrangler.jsonc`.
  - Baru, halaman: `web/jejak-setara/index.html` dan `main.tsx` (pemain di `/`), `web/jejak-setara/admin/index.html` dan `main.tsx` (konsol di `/admin/`), `web/jejak-setara/public/_headers` (usulan 7).
  - Baru, kode bersama: `app/jejak-setara/inti/protokol.ts` (hanya `PROTOKOL_VERSI = 1`), `app/jejak-setara/teks.ts`, `app/jejak-setara/styles/jejak.css` (token `--js-` Design System bagian 4 dan bingkai piksel), `app/jejak-setara/bersama/HalamanKerangka.tsx`, `app/jejak-setara/pemain/App.tsx`, `app/jejak-setara/admin/App.tsx`.
  - Baru, server: `server/jejak-setara/src/index.ts` (Worker: `GET /api/sehat`, jalur `/api/*` dan `/ws/*` lain menjawab 404 `BELUM_TERSEDIA`, selebihnya aset).
  - Baru, uji dan skrip: `app/jejak-setara/__tests__/kerangka.test.ts`, `e2e/jejak-setara/kerangka.uji.ts`, `scripts/jejak-setara/bila-ada.mjs` (usulan 5), `.github/workflows/jejak-uji.yml` (usulan 9).
  - Baru, dokumen: `docs/jejak-setara/specs/JS-01-kerangka.md`, `docs/jejak-setara/tests/JS-01-hasil.md`, dan tangkapan layar di `docs/jejak-setara/tests/JS-01/`.
  - Diubah: `package.json` (hanya bagian `scripts`: 10 skrip baru; dependensi tidak berubah, jadi `pnpm-lock.yaml` juga tidak); `.gitignore` (usulan 8); `AGENTS.md` akar (satu paragraf penunjuk, usulan 10); `docs/jejak-setara/AGENTS.md` (bagian 11.4, butir terakhir bagian 0, dan nama skrip di bagian 6; usulan 11); `docs/jejak-setara/Architecture.md` (keputusan baru JA-15, bagian 3, 4.1–4.5, 12.2, dan catatan perbedaan dengan dokumentasi Cloudflare); dokumen ini.
  - Ditambahkan saat Specify: `docs/jejak-setara/PRD.md`, satu baris catatan keputusan KT-01 di bagian 21.
  - Tidak disentuh: kode dan dokumen Sehari Setara, galeri (usulan 13b tidak dipilih), `deploy-pages.yml`, `playwright.config.ts`, `vitest.config.ts`, `tsconfig.json`, dan lockfile.
- Migrasi D1: tidak ada (D1 mulai di JS-03).
- Pesan protokol baru/berubah: tidak ada. Hanya konstanta `PROTOKOL_VERSI = 1` sebagai titik awal; skema `zod` pesan dibuat di JS-02.
- Aset yang dibutuhkan: tidak ada aset gambar atau suara. Huruf Press Start 2P dan Pixelify Sans (subset latin, bobot 400) dari paket `@fontsource` yang sudah terpasang, seperti Sehari Setara (keputusan A11). Ikon tab dibuat kosong (`<link rel="icon" href="data:,">`), agar peramban tidak meminta `favicon.ico` yang tidak ada; ikon sungguhan menunggu aset Sesi C.
- Hasil percobaan risiko (5 Nov 2026, di salinan di luar repositori; Node 22.23.4, pnpm 11.25.0):
  - Salinan dasar dari ZIP `main`: `install --frozen-lockfile` lulus dalam 21 detik; `test` lulus (14 berkas, 296 uji, 1 dilewati); `RILIS=1 content:check` lulus (43 uji); `build:pages` menghasilkan 178 berkas, dengan CSS galeri `main-Bp-7VtNx.css` yang sama dengan laporan Sehari Setara sebelumnya. Artinya keempat dokumen Jejak Setara yang sudah ada tidak mengubah galeri.
  - Prototipe kerangka dibuat dengan berkas yang sama dengan daftar di atas. Pilihan A (plugin Cloudflare untuk Vite): build 4,2 detik, menghasilkan `dist-jejak/client/` (12 berkas: 2 halaman, 1 CSS, 3 JS, 4 huruf, `_headers`, dan `.assetsignore`), `dist-jejak/worker/` (Worker 1,3 KB dan `wrangler.json`), serta `web/jejak-setara/.wrangler/deploy/config.json`. `vite` dev siap dalam 2,6 detik dan `vite preview` dalam 5,6 detik. Pilihan B (`wrangler dev` menyajikan `dist-jejak/`): build halaman 0,8 detik dan server siap dalam 1,6 detik.
  - Ukuran bundel: halaman pemain 61,3 KB gzip (React dan komponen bersama 60,4 KB, titik masuk 0,2 KB, CSS 0,7 KB), atau 31% dari anggaran 200 KB. Konsol memakai potongan bersama yang sama (18% dari 350 KB). Huruf woff2 20,2 KB (Press Start 2P 12,5 KB, Pixelify Sans 7,7 KB).
  - Halaman: kedua halaman dibuka di empat ukuran (731 × 411, 1280 × 720, 1024 × 768, 1920 × 1080) lewat ketiga cara (A preview, A dev, dan B), 24 kali muat. Hasilnya 0 galat konsol, 0 respons 4xx atau 5xx, 0 pelanggaran CSP, dan 0 permintaan `favicon`. Kedua huruf termuat, dan "✓ Server siap" tampil 0,7–1,2 detik sesudah halaman dibuka. `/admin` dialihkan (307) ke `/admin/`. `/api/sehat` menjawab `{"ok":true,"protokol":1,"lingkungan":"lokal"}`; `/api/ruang` dan `/ws/apa` menjawab 404 JSON; jalur yang tidak dikenal menjawab 404.
  - Jaringan: gema WebSocket lewat Worker lokal, 100 pesan berurutan, p95 1,03 ms (A preview), 1,11–1,16 ms (A dev), dan 0,50 ms (B). WebSocket yang dibuka dari halaman tetap tersambung di bawah CSP `connect-src 'self'`. Simulasi beban belum relevan karena belum ada ruang; dimulai di JS-03.
  - Uji: `test:jejak` prototipe lulus (3 uji Worker dijalankan di Node tanpa runtime Workers). `test` Sehari Setara tetap 14 berkas, 296 uji, 1 dilewati. Uji Playwright Jejak lulus (2 uji dalam 6,4 detik, termasuk build dan `vite preview`). Satu `*.spec.ts` contoh di `e2e/jejak-setara/` ikut terhitung uji Sehari Setara (161 uji di 10 berkas, biasanya 160 di 9); berkas `*.uji.ts` tidak.
  - Kode: `tsc --noEmit` seluruh repositori 0 galat (19 detik), sesudah jawaban `fetch` di klien diperiksa sebagai `unknown`; ESLint 0 masalah pada berkas Jejak.
  - Galeri: dengan semua berkas prototipe, rancangan perubahan dokumen (paragraf penunjuk, langkah Windows, skrip, `.gitignore`, alur kerja), dan dokumen ini, `build:pages` diulang tiga kali: dengan hasil build Jejak di `dist-jejak/` yang belum diabaikan git, dengan `.gitignore` baru, dan tanpa hasil build. Ketiganya menghasilkan 178 berkas `dist-pages/` yang identik byte dengan build dasar.
  - Skrip dan lockfile: dengan kesepuluh skrip usulan 5 di `package.json`, `pnpm install --frozen-lockfile` tetap lulus dan `pnpm-lock.yaml` tidak berubah. Penjalan `bila-ada.mjs` mencetak "Belum tersedia: app/jejak-setara/__tests__/konten belum ada (dibuat di JS-05)." dan selesai dengan kode 0; begitu folder itu berisi satu uji contoh, `content:check:jejak` langsung menjalankannya.
  - Dokumentasi Cloudflare (developers.cloudflare.com, 5 Nov 2026) dibandingkan dengan Architecture dan versi di `package.json` (`wrangler` 4.92.0, `@cloudflare/vite-plugin` 1.37.1): (1) `run_worker_first` berupa daftar jalur didukung sejak Wrangler 4.20 dan plugin 1.7, sama dengan Architecture 4.2; (2) tajuk dari `_headers` hanya berlaku untuk aset statis, tidak untuk jawaban buatan Worker, sehingga Architecture 12.2 ("Worker menambahkan pada setiap halaman") perlu disesuaikan (usulan 7); (3) dengan plugin Vite, lingkungan dipilih saat build lewat `CLOUDFLARE_ENV`, dan `--env` saat deploy tidak berpengaruh (Architecture 4.4; usulan 1); (4) `compatibility_date` `2026-11-01` di Architecture 4.2 membuat `wrangler dev` berhenti dengan galat "newest date supported by this server binary is 2026-05-22" (usulan 2); (5) rahasia lokal Worker disimpan di `.dev.vars` atau `.env` di folder konfigurasi Worker, dan dokumentasi menyarankan `.dev.vars*` serta `.env*` masuk `.gitignore` (usulan 8); (6) plugin Vite mengabaikan `assets.directory` dan memakai hasil build halaman.
  - Maket: tangkapan layar prototipe di empat ukuran diperlihatkan di balasan Gerbang 1 dan tidak disimpan di repositori.
- Usulan:
  1. **Cara menjalankan Worker dan halaman (Architecture 4.1; menjadi keputusan baru JA-15).** — (a, saran) plugin Cloudflare untuk Vite yang sudah terpasang. `dev:jejak` menjalankan halaman (dengan muat ulang otomatis) dan Worker dalam satu perintah di satu alamat, seperti di server sungguhan. `build:jejak` membangun halaman ke `dist-jejak/client/` dan Worker ke `dist-jejak/worker/`. Uji ujung ke ujung memakai `vite preview`, yang menjalankan hasil build di runtime Workers lokal. Akibatnya, lingkungan Cloudflare dipilih saat build, sehingga Architecture 4.1, 4.2, dan 4.4 disesuaikan (dokumen di JS-01, alur kerja deploy di JS-03). Ini juga cara yang dianjurkan dokumentasi Cloudflare untuk proyek yang sudah memakai Vite. (b) `wrangler dev` dan Vite terpisah, seperti contoh Architecture 4.2: Vite membangun halaman ke `dist-jejak/`, lalu `wrangler dev` menyajikannya bersama Worker. Build dan nyala lebih cepat, dan `--env` tetap dipakai saat deploy. Namun setiap perubahan halaman perlu build ulang, atau dua proses sekaligus (Vite dan `wrangler dev`) lewat skrip tambahan.
  2. **Tanggal kompatibilitas Worker.** — (a, saran) `2026-05-15`, sama dengan runtime `workerd` 1.20260515 yang terpasang bersama `wrangler` 4.92.0 dan tipe `@cloudflare/workers-types` 4.20260515, sehingga uji lokal dan Cloudflare memakai aturan runtime yang sama. Tanggal dinaikkan bersama `wrangler` (dengan izin dependensi) di fitur yang membutuhkannya. (b) `2026-11-01` seperti Architecture 4.2: tidak bisa dipakai, karena `wrangler dev` dan uji lokal berhenti dengan galat. (c) Naikkan `wrangler` dan plugin Vite sekarang: perlu izin dependensi dan uji ulang versi Vinext yang memakai kedua paket itu.
  3. **Lingkungan di `server/jejak-setara/wrangler.jsonc`.** — (a, saran) di JS-01 hanya ada lingkungan teratas untuk pengembangan lokal, dengan nama Worker `jejak-setara-lokal` dan `LINGKUNGAN` bernilai `lokal`. Lingkungan `uji` dan `produksi` ditambahkan di JS-03 sebagai lingkungan bernama, sehingga build atau deploy yang lupa memilih lingkungan tidak pernah menyentuh Worker produksi. Architecture 4.2 dan 4.5 ditambah nilai `lokal`. (b) Seperti contoh Architecture 4.2: lingkungan teratas adalah produksi (`jejak-setara`, `LINGKUNGAN` bernilai `produksi`), dan pengembangan lokal ikut memakainya.
  4. **Uji ujung ke ujung Jejak terpisah dari Sehari Setara.** — (a, saran) berkas uji Jejak bernama `*.uji.ts` di `e2e/jejak-setara/` dan dijalankan `playwright.jejak.config.ts` sendiri, dengan server `vite preview` dan folder hasil `test-results-jejak/`. `playwright.config.ts` Sehari Setara tidak disentuh. Jalur Chromium lingkungan agen bisa diberikan lewat variabel `JEJAK_CHROMIUM`, tanpa berkas konfigurasi pengganti. (b) Berkas `*.spec.ts` seperti Sehari Setara, ditambah satu baris `testIgnore` di `playwright.config.ts` Sehari Setara. Ini menyentuh berkas Sehari Setara, jadi perlu izin.
  5. **Skrip untuk fitur yang belum ada.** — (a, saran) kesepuluh skrip didaftarkan sekarang: kedelapan nama di AGENTS bagian 6, ditambah `peta:build` dan `assets:build:jejak` (Architecture 4.3) untuk kedua perintah Python. Skrip milik Sesi B dan C langsung menunjuk ke berkas finalnya lewat penjalan kecil `scripts/jejak-setara/bila-ada.mjs`. Bila berkas atau foldernya sudah ada, perintah dijalankan; bila belum, tercetak "Belum tersedia: (jalur) belum ada (dibuat di JS-06)." dan skrip selesai tanpa galat, sehingga alur kerja tetap hijau. Sesi B dan C cukup membuat berkas di jalur ini, tanpa menyentuh `package.json`:
     - `content:check:jejak` menjalankan semua uji di `app/jejak-setara/__tests__/konten/` (Sesi B di JS-05 untuk bank dan rujukan; Sesi C di JS-06 untuk peta).
     - `peta:build` menjalankan `scripts/jejak-setara/peta/build_peta.py` (Sesi C, JS-06).
     - `assets:build:jejak` menjalankan `scripts/game/art/build_jejak.py` (Sesi C).
     - `test:jejak` menjalankan semua uji unit Jejak (`app/jejak-setara/**/*.test.ts(x)` dan `server/jejak-setara/**/*.test.ts`), termasuk uji konten yang ditambahkan Sesi B dan C.
     - `dev:jejak`, `build:jejak`, `test:jejak`, dan `test:e2e:jejak` langsung bekerja sejak JS-01.
     - `test:jejak:server`, `db:migrasi:lokal`, dan `sim:beban` milik Sesi A mencetak "Belum tersedia (dibuat di JS-03)." dan diisi Sesi A di JS-03.
     
     (b) Skrip menunjuk ke berkas sementara di jalur final yang mencetak "belum tersedia", lalu Sesi B dan C menimpanya. Risikonya, dua sesi menulis berkas yang sama.
  6. **Isi halaman kosong.** — (a, saran) setiap halaman berisi judul (Press Start 2P), satu kalimat, dan penanda server dari `GET /api/sehat`: "✓ Server siap" berlatar `leaf`, atau "! Server belum tersambung" berlatar `mango`, dengan teks `ink` dan tanda di depannya, agar makna tidak hanya lewat warna. Pemain: "Jejak Setara" dan "Permainan sedang disiapkan."; konsol: "Jejak Setara", "Konsol admin", dan "Konsol sedang disiapkan." Dengan penanda ini, pemilik proyek bisa melihat sendiri bahwa server hidup, kelak juga di lingkungan uji. (b) Judul dan satu kalimat saja, tanpa memanggil server.
  7. **Tajuk keamanan sejak JS-01 (Architecture 12.2).** — (a, saran) `web/jejak-setara/public/_headers` memberi kedua halaman tajuk Architecture 12.2 (CSP `default-src 'self'`, `connect-src 'self'`, `img-src 'self' data: blob:`, `frame-ancestors 'none'`, `X-Content-Type-Options`, `Referrer-Policy`, dan `Permissions-Policy` yang menolak kamera, mikrofon, dan lokasi), dan Worker menambahkan tajuk yang berlaku untuk JSON pada jawaban API. Uji ujung ke ujung menangkap pelanggaran CSP sejak fitur pertama. Architecture 12.2 disesuaikan: halaman mendapat tajuk dari `_headers`, jawaban API dari Worker. Saat `vite` dev, `_headers` tidak dipakai, jadi muat ulang otomatis tidak terhalang. (b) Ditunda ke JS-03.
  8. **`.gitignore`.** — (a, saran) tambah `/dist-jejak/`, `.wrangler/` di folder mana pun (plugin menulis `web/jejak-setara/.wrangler/`, yang tidak tertangkap pola `/.wrangler/` yang sudah ada), `.dev.vars*` (rahasia lokal Worker), dan `/test-results-jejak/`. Pola `.env*` sudah ada. (b) Hanya `/dist-jejak/`; pola lain ditambahkan saat dibutuhkan.
  9. **Alur kerja "Jejak: uji", tanpa deploy.** — (a, saran) `.github/workflows/jejak-uji.yml` berjalan saat push ke `main` mengubah berkas Jejak Setara (folder `jejak-setara` di `app/`, `web/`, `server/`, `scripts/`, `e2e/`, dan `docs/`; `scripts/game/art/`; ketiga konfigurasi Jejak; `package.json`; lockfile; dan alur kerja itu sendiri), dan juga lewat tombol **Run workflow**. Langkahnya: pasang dependensi → `content:check:jejak` → `test:jejak` → `build:jejak`. Uji ujung ke ujung tidak dijalankan di CI, seperti Sehari Setara. Migrasi dan deploy ke lingkungan uji ditambahkan di JS-03. `deploy-pages.yml` tidak diubah. (b) Tanpa saringan folder: berjalan di setiap push, termasuk push Sehari Setara. (c) Seperti (a), ditambah `test:e2e:jejak` di CI, yang perlu mengunduh Chromium di setiap jalan (sekitar 1–2 menit).
  10. **Paragraf penunjuk di `AGENTS.md` akar.** Teks usulan: "**Jejak Setara.** Repositori ini juga memuat game kedua, Jejak Setara. Panduan agennya ada di `docs/jejak-setara/AGENTS.md`, dan saat mengerjakan Jejak Setara panduan itu menggantikan dokumen ini. Dokumen ini tetap berlaku penuh untuk Sehari Setara dan galeri. Bila satu pekerjaan menyentuh keduanya, kedua panduan berlaku; bila bertentangan, berhenti dan tanyakan." — (a, saran) diletakkan tepat sesudah kalimat pembuka di baris 3, sebelum catatan versi, agar terbaca lebih dulu. Butir terakhir bagian 0 AGENTS Jejak Setara diganti menjadi "Sejak JS-01, `AGENTS.md` akar memuat penunjuk ke dokumen ini." (b) Sebagai butir terakhir bagian 1 "Konteks singkat" `AGENTS.md` akar.
  11. **Istilah Windows di AGENTS bagian 11.4.** Hanya langkah 1, 3, dan 4 yang menyebut Finder atau klik dua kali. Teks usulan: langkah 1 "Di folder **Downloads** (Unduhan), klik kanan `JS-xx-nama.zip`, pilih **Extract All…**, lalu klik **Extract**. Folder `JS-xx-nama` muncul."; langkah 3 "Klik **Repository → Show in Explorer** untuk membuka folder repositori."; langkah 4 "Buka folder `JS-xx-nama`, tekan `Ctrl+A` lalu `Ctrl+C`. Pindah ke folder repositori, lalu tekan `Ctrl+V`. Windows menggabungkan folder yang bernama sama dan hanya mengganti berkas yang bernama sama, jadi berkas lain di repositori tidak terhapus. Bila muncul kotak **Replace or Skip Files** (Ganti atau Lewati), pilih **Replace the files in the destination** (Ganti berkas di tujuan). Jangan menyalin folder `JS-xx-nama` itu sendiri ke dalam repositori." Bagian 6 juga diperbarui dengan nama skrip final. — (a, saran) ikut ZIP Gerbang 2 bersama spesifikasi JS-01, karena isinya hanya dokumen dan sudah ditetapkan pemilik proyek, sehingga Sesi B dan C lebih cepat memakai langkah Windows. (b) Ikut ZIP akhir sesudah Build dan Test JS-01.
  12. **Rencana dan permintaan Sesi B dan C.** AGENTS bagian 4.1 meminta setiap Plan menulis entri di dokumen ini, padahal dokumen ini hanya boleh diubah Sesi A. — (a, saran) Sesi B dan C menulis entri Plan JS-05 dan JS-06 (templat 12.1), status, dan tautan spesifikasi serta laporan ujinya di berkas statusnya sendiri. Tabel status di atas cukup menunjuk ke berkas itu. Permintaan perubahan pada berkas Sesi A (misalnya PRD bagian 10, Architecture 5.4, Design System bagian 4, atau skrip baru) ditulis di berkas yang sama di bawah judul "Permintaan untuk Sesi A". Sesi A membaca kedua berkas di setiap Plan dari ZIP terbaru, lalu mengerjakan atau menjawab permintaan itu di dokumen ini. AGENTS bagian 4.1 diberi satu kalimat tentang hal ini. (b) Sesi B dan C menyerahkan entri dan permintaannya kepada pemilik proyek, yang meneruskannya kepada Sesi A untuk ditulis di dokumen ini.
  13. **Menjaga galeri dari Tailwind, untuk semua sesi.** — (a, saran) cara Sehari Setara: setiap ZIP dari sesi mana pun yang menambah atau mengubah berkas teks dicek dengan `build:pages`, dan ke-178 berkas `dist-pages/` harus identik byte dengan build `main`. Bila ada yang berubah, kata pemicunya di berkas baru diganti. Sesi A mengulang pemeriksaan ini di setiap Plan. (b) Izinkan satu perubahan galeri: baris `@source not` untuk folder Jejak Setara di `app/globals.css`, agar Tailwind galeri tidak membaca berkas Jejak Setara. Sudah dicoba di salinan dan **tidak disarankan**: dengan enam baris itu, CSS galeri kehilangan 242 aturan (203 KB menjadi 179 KB), termasuk animasi dialog galeri. Penyebabnya belum diselidiki, karena itu wilayah galeri.
- Keputusan terbuka yang perlu dijawab: KT-01 (nama produk). Saran PRD: "Jejak Setara"; alternatifnya "Jelajah Setara" atau "Peta Setara". Nama ini dipakai sejak JS-01 untuk folder, nama Worker, nama alur kerja, dan judul halaman, sehingga sebaiknya diputuskan sekarang. Mengganti nama sesudahnya berarti memindahkan banyak folder. KT lain belum dibutuhkan JS-01. Dijawab di Gerbang 1 (5 Nov 2026): "Jejak Setara"; dicatat di PRD bagian 21 saat Build.
- Dependensi baru: tidak ada. Semua dari paket yang sudah terpasang: `@cloudflare/vite-plugin`, `wrangler`, `vite`, `@vitejs/plugin-react`, `vitest`, `@playwright/test`, `@fontsource/press-start-2p`, `@fontsource/pixelify-sans`, `react`, dan `react-dom`.
- Risiko:
  - Galeri ikut berubah lewat Tailwind bila kata tertentu muncul di berkas Jejak Setara dari sesi mana pun (usulan 13). Di percobaan ini galeri tetap identik byte.
  - Dengan usulan 1a, lingkungan dipilih saat build. Ini mengubah cara deploy yang tertulis di Architecture 4.4 dan dikerjakan di JS-03.
  - Versi Cloudflare terpasang berhenti di Mei 2026 (usulan 2). Fitur Cloudflare yang lebih baru menunggu kenaikan `wrangler`, yang juga dipakai versi Vinext.
  - Kerja paralel: uji konten Sesi B dan C baru bisa dijalankan lewat `content:check:jejak` sesudah ZIP akhir JS-01 di-commit. Tidak ada berkas JS-01 yang sama dengan berkas Sesi B atau C.
  - Lingkungan agen memakai Chromium 153 dan batas sekitar 300 detik per perintah (catatan di atas).
- Ukuran: S

## JS-02 — Inti bersama

- Status: Selesai (7 Nov 2026), lulus ([laporan](tests/JS-02-hasil.md)). Pemeriksaan pengganti tahap Test diganti perintah resmi di awal Plan JS-03: pemilik proyek menjalankan `test:jejak`, `test`, `RILIS=1 content:check`, `build:jejak`, dan `build:pages` dengan dependensi terpasang, lalu Sesi A menjalankan `tsc --noEmit`, ESLint, dan `test:e2e:jejak` serta mengulang sisanya; semuanya lulus. Riwayat 6 Nov 2026: direncanakan; disetujui (balasan `Setuju: JS-02`); spesifikasi ditulis ([JS-02-inti-bersama.md](specs/JS-02-inti-bersama.md)) dan Architecture bagian 5.1 serta 11.1 diperbarui. Riwayat 7 Nov 2026: pemilik proyek menyatakan Gerbang 1 dan 2 selesai dan meminta lanjut, diperlakukan sebagai `Spesifikasi disetujui: JS-02` dengan saran D-1 sampai D-6; dibangun di cabang `fitur/JS-02-inti-bersama` dengan 14 catatan Build di spesifikasi (B-1 sampai B-14); diuji. Fitur sebelumnya, JS-01, berstatus Selesai dengan laporan Lulus.
- Memenuhi: PRD bagian 8 (8.1 masa dan langit sehari, 8.2 gerak, 8.3 kejadian pada tingkat aturan, 8.4 skor dan peringkat, 8.5 skill dan kotak) dan JFR-19, JFR-20, JFR-21 (urutan pilihan), JFR-23, JFR-24; Architecture JA-07 (satu sumber tipe dan skema untuk klien dan server) dan JA-11 (inti ruang murni).
- Bergantung pada: JS-01 (Selesai, 5 Nov 2026).
- File yang dibuat/diubah:
  - Baru, inti murni: `app/jejak-setara/inti/tipe.ts` (tipe bersama, termasuk `Pemain`, `IsiKejadian`, `PengaturanRuang`, `PetaJejak`), `app/jejak-setara/inti/acak.ts` (hash benih dan pembangkit acak berbenih), `app/jejak-setara/inti/aturan.ts` (skor, peringkat, skill, kotak, masa, batas), `app/jejak-setara/inti/gerak.ts` (gerak, tabrakan, pemeriksaan kecepatan), `app/jejak-setara/inti/peta.ts` (pembaca dan pemeriksa `kampung.json`).
  - Diubah: `app/jejak-setara/inti/protokol.ts` (ditambah skema `zod` semua pesan v1 dari Architecture 6.3 dan 6.4; `PROTOKOL_VERSI` tetap 1).
  - Baru, uji: `app/jejak-setara/__tests__/inti/acak.test.ts`, `aturan.test.ts`, `gerak.test.ts`, `peta.test.ts`, `protokol.test.ts`, dan `kemurnian.test.ts` (memindai impor dan panggilan terlarang di `inti/`).
  - Baru, dokumen: `docs/jejak-setara/specs/JS-02-inti-bersama.md` (Specify) dan `docs/jejak-setara/tests/JS-02-hasil.md` (Test).
  - Diubah, dokumen: `docs/jejak-setara/Architecture.md` bagian 11.1 (bentuk `kampung.json` yang dihasilkan `build_peta.py`, agar Sesi C membangun ke bentuk yang sama) dan bagian 5.1 (daftar tipe baru di `tipe.ts`), ditambah saat Build bagian 6.8 (panjang token), 8.2 (jalur gerak), dan 8.4 (tipe pembanding); dokumen ini.
  - Tidak disentuh: `app/jejak-setara/teks.ts` (JS-02 tidak menambah teks yang tampil), `package.json`, `pnpm-lock.yaml`, `.gitignore`, alur kerja, `app/jejak-setara/inti/konten/` (milik JS-05), kode dan dokumen Sehari Setara, serta galeri.
- Migrasi D1: tidak ada.
- Pesan protokol baru/berubah: JS-02 **menetapkan** bentuk semua pesan v1 di Architecture 6.3 dan 6.4 (pemain dan layar kelas) sebagai skema `zod` dengan `PROTOKOL_VERSI = 1`. Belum ada server, WebSocket, atau perilaku yang memakainya; itu JS-03.
- Aset yang dibutuhkan: tidak ada.
- Hasil percobaan risiko (6 Nov 2026, di luar repositori; Node 22.23.4; `zod` 3.25.76 dan `esbuild` 0.25.0 dipasang di folder percobaan terpisah):
  - **Acak berbenih.** Hash FNV-1a 32 bit atas kode unit string gabungan, lalu pembangkit mulberry32: 97,3 juta angka per detik; uji sebaran chi² 16,5 (df = 15, batas p = 0,05 sekitar 25); 0 tabrakan dari 100.000 benih gabungan `ruang:pemain:kejadian`; benih sama menghasilkan urutan sama dan benih pemain berbeda menghasilkan urutan berbeda; sebaran posisi opsi benar untuk 1.000 pemain adalah 224/250/262/264 dari 250 yang diharapkan.
  - **Gerak dan tabrakan.** Prototipe kotak kaki 10 × 8 px, pemisahan sumbu, dan pemeriksaan kecepatan Architecture 8.2 pada peta sintetis 120 × 80 ubin: 450.000 pesan `gerak` (50 pemain × 10 per detik × 900 detik) selesai dalam 38,2 ms, yaitu **0,08 mikrodetik per pesan**, atau 0,008% dari anggaran 1 ms per pesan (Architecture 13.1). Satu juta pesan tanpa tabrakan memakan 0,04 mikrodetik per pesan. Pada pola gerak realistis, 96% pesan diterima; sisanya ditolak karena menabrak, sesuai harapan.
  - **Skor dan peringkat.** Pengurutan 40 pemain dengan pembanding empat tingkat (Architecture 8.4) memakan 0,0088 ms per hitung (1.000 kali pengulangan).
  - **Protokol dan `zod`.** Prototipe 12 pesan (termasuk `discriminatedUnion` dan `.strict()`): bundel klien 61.102 B sebelum gzip dan **14.647 B gzip**; `safeParse` pesan `gerak` 1,91 mikrodetik; `safeParse` `dunia` berisi 40 pemain 33,85 mikrodetik (pada 10 pesan per detik berarti 0,34 ms per detik). Kunci tambahan ditolak `.strict()`. Ukuran JSON contoh: `gerak` 76 B, `dunia` tiga pemain 98 B, `kunci_1` 57 B, jauh di bawah batas 2 KB.
  - **Bentuk peta.** Grid tabrakan 120 × 80 sebagai larik JSON 19.201 B, sebagai teks RLE 1.526 B pada peta sintetis dengan 2,7% sel padat (anggaran peta gzip 60 KB). RLE dipilih agar `kampung.json` tetap kecil, dengan angka ini sebagai pembanding awal; ukuran sebenarnya diukur di JS-06.
  - **Uji yang ada.** `test:jejak` JS-01 (23 uji) dan `test` Sehari Setara (296 uji) belum dijalankan ulang di Plan; salinan repositori belum memasang dependensi. Pemeriksaan penuh dilakukan di Test JS-02.
- Usulan:
  1. **Batas kerja JS-02.** — (a, saran) JS-02 menulis keenam berkas `inti/` (kecuali `inti/konten/`), menambah skema pesan di `protokol.ts`, dan menulis uji unitnya. Skema konten (batas panjang Architecture 5.4) tetap milik JS-05 (Sesi B) di `inti/konten/skema.ts`, dan bentuk `kampung.json` ditetapkan di JS-02 lalu dihasilkan Sesi C di JS-06. `tipe.ts` hanya berisi tipe, tanpa nilai yang bisa berubah. (b) JS-02 juga menulis skema konten dan pembaca peta lengkap: lebih cepat untuk Sesi B, tetapi menyerobot berkas yang menjadi tanggung jawab sesi lain dan memperbesar risiko tabrakan kerja paralel. (c) Peta ditunda seluruhnya ke JS-06: JS-02 hanya menulis gerak, tetapi tabrakan tidak bisa diuji tanpa grid, sehingga JS-02 akan menunggu Sesi C.
  2. **Bentuk `kampung.json` dan pembaca `inti/peta.ts`.** — (a, saran) satu JSON berversi: `versi`, `lebar`, `tinggi`, `ukuranUbin`, `ubin` dan `tabrakan` sebagai string RLE (`"0x12;1x5;…"`), daftar `objek`, batas `zona` (z1–z8), `titikKejadian` per zona (dengan id), `kotak`, `halte`, `gerbangLobi`, dan `titikMuncul`. `bacaPeta` memeriksa isi dengan `zod` dan menolak berkas yang tidak cocok; `ubin` disimpan untuk JS-07, `tabrakan` dipakai `gerak.ts`. Architecture 11.1 diberi bentuk ini agar Sesi C membangun ke bentuk yang sama. (b) Larik angka untuk setiap lapisan: mudah dibaca manusia, tetapi 19 KB per lapisan dan mendekati anggaran peta. (c) Bitmask base64: paling kecil, tetapi sulit ditinjau dalam *diff* dan sulit dibuat `build_peta.py`.
  3. **Tabrakan.** — (a, saran) kotak kaki 10 × 8 px logis di posisi pemain (titik kaki), diperiksa per ubin 16 px, dengan pemisahan sumbu (gerak X lalu Y) agar avatar meluncur di dinding dan tidak tersangkut di sudut. Batas peta padat. Pemain saling tembus (PRD 8.2). (b) Tabrakan titik: paling sederhana, tetapi avatar setengah masuk dinding dan terasa kasar. (c) Lingkaran radius 5 px: sudut lebih halus, tetapi perhitungan lebih mahal dan kotak kaki lebih sesuai gaya piksel.
  4. **Pemeriksaan gerak di server.** — (a, saran) fungsi murni `periksaGerak` yang menerima posisi terakhir yang sah, laporan baru, selang waktu, kecepatan saat itu (72 px/detik atau 115,2 saat Lari cepat), dan grid tabrakan; tolak bila jarak melebihi kecepatan × selang × 1,25 + 4 px, atau posisi menabrak, atau status bukan `main`, atau dialog terbuka. Diagonal dinormalisasi. `seq` yang lebih kecil dari yang terakhir diabaikan. Hasilnya `{ diterima, posisi }` untuk dikirim sebagai `koreksi`. (b) Tanpa toleransi 1,25 + 4 px: lebih ketat, tetapi klien di jaringan lambat akan sering dikoreksi dan terasa tersentak. (c) Pemeriksaan di klien saja: tidak memenuhi aturan wajib 2.
  5. **Acak berbenih.** — (a, saran) `benih(...bagian)` = FNV-1a 32 bit atas string bagian yang disambung dengan `;`, lalu `acakBerbenih(benih)` = mulberry32; disediakan `kocok`, `pilih`, dan `bulat` yang semuanya memakai pembangkit itu. Benih ruang, id pemain, dan id kejadian disusun dengan urutan tetap; tidak ada `Math.random` di `inti/`. Angka percobaan di atas menunjukkan sebaran baik dan hasil sama di mesin mana pun. (b) `xorshift128+`: periode lebih panjang, tetapi lebih banyak kode dan keadaan yang harus disimpan bila urutan perlu dilanjutkan. (c) `crypto.getRandomValues`: tidak bisa diulang, sehingga penempatan tidak sama antarpemain dan tidak bisa diuji.
  6. **Skor dan peringkat.** — (a, saran) `hitungPoin(langkah1Benar, tingkat)` memakai konstanta `POIN` (40/60/25/0); `bandingkanPeringkat` mengikuti empat tingkat Architecture 8.4; `hitungPeringkat` mengembalikan larik berurut dan nomor peringkat 1..n. Karena tingkat keempat (urutan bergabung) selalu berbeda, tidak ada peringkat kembar. (b) Peringkat kembar untuk skor sama: lebih mudah dibaca, tetapi bertentangan dengan aturan "lebih dulu mencapai skor itu". (c) Hitung peringkat di klien: bertentangan dengan server berwenang.
  7. **Skill dan kotak.** — (a, saran) tabel `SKILL` di `aturan.ts` (muatan maks 2, kecuali Teropong dan Angkot 1; lama Lari cepat 6 detik, Kompas 20 detik; jeda pemakaian skill yang sama 2 detik; Petunjuk hanya di Langkah 1) dan fungsi murni `bolehPakaiSkill`, `pakaiSkill`, `tambahMuatanKompas` (batas 2, dipanggil pada jawaban "tepat"), `kotakSiap` (muncul lagi 90 detik per pemain, jangkauan ambil 12 px). Skill yang dimatikan guru datang dari `PengaturanRuang.skillAktif`. (b) Tabel di D1/pengaturan: bisa diubah tanpa deploy, tetapi menambah kueri dan versi; nilai PRD 8.5 masih akan ditimbang ulang sesudah uji coba kelas. (c) Angka tersebar di kode: sulit diuji dan diubah.
  8. **Masa dan jam cerita.** — (a, saran) pemetaan lurus: menit cerita = 360 + 720 × kemajuan (0 → 06.00, 1 → 18.00), dibulatkan ke bawah; masa ditentukan dari ambang 30% dan 65%, dengan batas bawah inklusif dan batas atas eksklusif (0 ≤ p < 0,3 pagi; 0,3 ≤ p < 0,65 siang; 0,65 ≤ p ≤ 1 sore). Kemajuan dihitung dari waktu ronde tanpa lama jeda. "Dua menit terakhir" bila sisa ≤ 120 detik. Malam bukan hasil pemetaan; itu status layar akhir. Rumus lurus menghasilkan 09.36 dan 13.48 persis seperti tabel PRD 8.1. (b) Tabel potongan tiga baris: sama hasilnya di dalam potongan, tetapi jam di dalam potongan tidak bergerak mulus. (c) Jam dinding sungguhan: tidak sesuai "langit sehari".
  9. **Skema protokol dan `zod`.** — (a, saran) semua pesan v1 memakai amplop `{ v: 1, t: "…" }` dengan `discriminatedUnion` pada `t`, `.strict()` agar kunci tambahan ditolak, dan batas angka/teks yang sama dengan Architecture 6.6 (misalnya `nomorAbsen` 1–50, `seq` bilangan bulat, token 43 karakter base64url). Server memakai skema yang sama di JS-03; klien memakai `safeParse` untuk pesan yang diterimanya. Biaya terukur 14,6 KB gzip dan 1,9–33,9 mikrodetik per pesan, sehingga layar pemain menjadi sekitar 76 KB dari anggaran 200 KB. (b) Klien hanya memakai tipe tanpa `zod`: hemat 14,6 KB, tetapi pesan server yang cacat bisa merusak tampilan tanpa pesan galat yang jelas. (c) Skema ditulis di server saja: klien dan server bisa berbeda paham, bertentangan dengan JA-07.
  10. **Uji kemurnian `inti/`.** — (a, saran) satu uji Vitest yang membaca semua berkas `inti/**/*.ts` dan gagal bila menemukan impor `react`, `next`, `node:*`, `@cloudflare/*`, atau `server/`; atau panggilan `Date.now`, `Math.random`, `performance.now`, `crypto`, `fetch`, dan `localStorage`. Ditambah `tsc` mode ketat dan ESLint tanpa `any`. (b) Aturan ESLint `no-restricted-imports` khusus folder: lebih kuat saat menulis, tetapi mengubah `eslint.config.mjs` yang dipakai bersama Sehari Setara. (c) Hanya `tsc`: tidak menangkap `Date.now` dan `Math.random`.
  11. **Teks yang tampil.** — (a, saran) JS-02 tidak mengubah `app/jejak-setara/teks.ts`, karena inti tidak menampilkan teks; kode galat protokol (Architecture 6.7) adalah konstanta, dan kalimatnya dipakai JS-03. (b) Salin kalimat galat sekarang: lebih awal, tetapi belum ada layar yang memakainya dan teks itu ditetapkan di spesifikasi JS-03.
  12. **Dokumen.** — (a, saran) Architecture 11.1 ditambah bentuk `kampung.json` (usulan 2) dan Architecture 5.1 ditambah daftar tipe baru; PRD dan Design System tidak berubah. Perubahan dokumen ikut ZIP Gerbang 2 bersama spesifikasi, agar Sesi C memakai bentuk peta yang sama sedini mungkin. (b) Bentuk peta hanya ditulis di spesifikasi JS-02: Sesi C kemungkinan tidak membacanya, karena panduannya `Daftar_Aset.md` dan Architecture.
- Keputusan terbuka yang perlu dijawab: tidak ada KT baru. KT-07 tidak terpakai karena tidak ada dependensi baru (`zod` 3.25.76 sudah terpasang). KT-13 (Langkah 2 sesudah dialog ditutup) baru dibutuhkan di JS-08. Satu hal untuk pemilik proyek: JS-02 menetapkan bentuk `kampung.json` yang akan dipakai Sesi C di JS-06; bila Sesi C sudah memulai peta dengan bentuk lain, permintaannya ditulis di `Daftar_Aset.md` dan dibaca Sesi A di Plan berikutnya.
- Dependensi baru: tidak ada. `zod` 3.25.76, `vitest`, `typescript`, dan `eslint` sudah terpasang; `esbuild` hanya dipakai di percobaan Plan di luar repositori.
- Risiko:
  - Kerja paralel: `naskah/STATUS.md` dan `Daftar_Aset.md` belum ada di ZIP 6 Nov 2026, jadi belum ada "Permintaan untuk Sesi A"; bentuk peta JS-02 bisa bertabrakan dengan pekerjaan Sesi C bila keduanya berjalan sebelum ZIP ini di-commit.
  - `zod` ikut terbundel ke layar pemain bila klien memakai `safeParse` (usulan 9a). Tambahan 14,6 KB gzip terukur, masih di dalam anggaran, tetapi diukur ulang di Test bersama bundel sebenarnya.
  - Uji kemurnian berbasis pemindaian teks bisa melewatkan pelanggaran tidak langsung (misalnya modul lain yang mengimpor DOM). Ditutup sebagian oleh `tsc` dan peninjauan Build.
  - Galeri: berkas teks baru bisa mengubah hasil Tailwind galeri. Di setiap penyerahan, `build:pages` dijalankan dan ke-178 berkas `dist-pages/` harus identik byte dengan `main` (keputusan 13a JS-01).
  - Angka kinerja berasal dari prototipe di Node 22, bukan runtime Workers. Batas 1 ms per `gerak` diukur ulang di JS-03 dengan alat uji Worker.
- Ukuran: M

## JS-03 — Server ruang

- Status: Disetujui (7 Nov 2026): balasan `Setuju: JS-03`, yaitu saran semua usulan diterima (1a sampai 12a), KT-02 dijawab sesuai saran (disediakan, mati secara bawaan, hanya untuk ruang sampai 50 pemain), KT-07 tidak diperlukan (3a), dan kapasitas ruang mengikuti usulan 11a. Direncanakan 7 Nov 2026. Spesifikasi ditulis 7 Nov 2026 ([JS-03-server-ruang.md](specs/JS-03-server-ruang.md)) bersama perubahan PRD dan Architecture untuk C-8 dan keputusan Gerbang 1; menunggu `Spesifikasi disetujui: JS-03` beserta pilihan DRAF D-1 sampai D-7. Spesifikasi disetujui 7 Nov 2026 dengan semua saran DRAF. Build dan Test 7 Nov 2026: lulus dengan catatan ([laporan](tests/JS-03-hasil.md)); skenario beban 10 ruang × 50 bot belum sah di mesin agen 1 vCPU (AC-20). Diperiksa sebelum Plan: JS-02 berstatus Selesai dan laporannya Lulus (uji ulang dengan dependensi terpasang, 7 Nov 2026). Server memakai paket gratis Cloudflare (bagian "Keputusan server" di atas). **Selesai 8 Nov 2026:** Database ID uji diisi lewat commit kecil `JS-03: isi Database ID lingkungan uji` (bersama perbaikan satu galat tipe lama di `kerangka.test.ts`), deploy pertama dan pemeriksaan lingkungan uji berhasil (laporan, bagian "Pemeriksaan di lingkungan uji"), dan pemilik proyek menerima catatan AC-20 (skenario 10 ruang × 50 bot diulang di JS-15). **Perbaikan uji 9 Nov 2026:** uji sebaran kode ruang di `kode.test.ts` kini memakai pemeriksaan pasti dan sumber byte berbenih, karena dengan angka acak sungguhan uji itu gagal kira-kira 1 dari 100 kali walaupun kodenya benar ("Jejak: uji" merah sesudah push ZIP JS-08; laporan, bagian "Perbaikan uji sesudah Selesai").
- Memenuhi: JFR-02 (kode 5 karakter tanpa huruf dan angka yang mirip), JFR-04 (masuk tanpa akun: kode, nomor absen bila mode aktif, tiga saran nama samaran yang bisa diacak ulang, dan delapan avatar), JFR-08 (sambung ulang dengan skor dan progres utuh), serta bagian server JFR-01 (membuat ruang beserta pengaturannya), JFR-05 (daftar pemain di lobi; berjalan di halaman lobi menunggu JS-07, dan tampilan layar kelas menunggu JS-10), dan JFR-06 (mengunci ruang dan mengeluarkan pemain di inti ruang; tombolnya di JS-10). Architecture JA-02, JA-03, JA-04 (pemeriksaan gerak di server), JA-11, JA-12 (lingkungan uji), JA-13, bagian 6.1–6.8, 7, dan 8.6 (kiriman peserta ke D1). PRD bagian 12: koneksi yang putus sampai 2 menit tersambung kembali.
- Bergantung pada: JS-02 (Selesai, 7 Nov 2026) dan penyiapan server dengan paket gratis (langkah 1 dan 3–6 Architecture bagian 18; bagian "Yang perlu disiapkan pemilik proyek" di bawah). Tidak menunggu JS-05 dan JS-06: JS-03 belum memakai kejadian, dan gerak diperiksa dengan peta uji sampai `kampung.json` Sesi C tersedia.
- File yang dibuat/diubah (rencana; dipastikan di Specify):
  - Baru, server: `server/jejak-setara/src/ruang/RuangJejak.ts` (Durable Object, pembungkus tipis), `server/jejak-setara/src/ruang/inti-ruang.ts` (logika ruang murni, JA-11), `server/jejak-setara/src/ruang/sambungan.ts` (batas ukuran dan frekuensi per sambungan), `server/jejak-setara/src/ruang/nama-samaran.ts` (daftar bawaan), `server/jejak-setara/src/api/ruang.ts` (ruang coba dan pemeriksaan kode), `server/jejak-setara/src/db/ruang.ts` (kueri D1 berparameter), `server/jejak-setara/src/keamanan.ts` (tajuk dan pemeriksaan `Origin`), dan `server/jejak-setara/migrations/0001_awal.sql`.
  - Diubah, server: `server/jejak-setara/src/index.ts` (rute `/ws/ruang/{KODE}`, `/api/publik/ruang/{KODE}`, dan `/api/ruang-coba`) dan `server/jejak-setara/wrangler.jsonc` (Durable Object `RuangJejak` dengan migrasi `v1` kelas SQLite, D1, lingkungan `uji`, dan pemicu harian).
  - Baru, klien: `app/jejak-setara/pemain/Gabung.tsx`, `app/jejak-setara/pemain/Lobi.tsx`, `app/jejak-setara/pemain/jaringan.ts` (klien WebSocket, sambung ulang, sinkron jam), dan layar menyambung ulang.
  - Diubah, klien: `app/jejak-setara/pemain/App.tsx` (halaman kosong diganti alur gabung), `app/jejak-setara/teks.ts`, dan `app/jejak-setara/styles/jejak.css`.
  - Diubah, inti (usulan 7a dan 11a): `app/jejak-setara/inti/protokol.ts` (pesan `minta_nama` dan `saran_nama`; `BATAS_PESAN.pemainMaks` 100; `dunia.n` memakai batas pemain, bukan `duniaMaks`), `app/jejak-setara/inti/aturan.ts` (`BATAS.pemainMaks` 100), komentar `tipe.ts`, dan ujinya.
  - Baru, uji dan skrip: `app/jejak-setara/__tests__/ruang/` (inti ruang, sambungan, dan klien jaringan; ikut `test:jejak`), `server/jejak-setara/uji/` (uji Worker dan D1 untuk `test:jejak:server`, tidak cocok pola `test:jejak`), `e2e/jejak-setara/gabung.uji.ts`, dan `scripts/jejak-setara/simulasi-beban.mjs`.
  - Diubah, konfigurasi milik Sesi A: `package.json` (hanya isi skrip `test:jejak:server`, `sim:beban`, dan `db:migrasi:lokal`; dependensi tidak berubah bila usulan 3a dipilih), `.github/workflows/jejak-uji.yml` (pekerjaan deploy ke lingkungan uji), dan baru `.github/workflows/jejak-ruang-coba.yml` (usulan 1a).
  - Dokumen: `specs/JS-03-server-ruang.md` (Specify), `tests/JS-03-hasil.md` dan tangkapan layar (Test), Architecture bagian 4.2–4.5, 5.2, 6, 7, dan 8.6 sesuai keputusan Specify, PRD untuk C-8, dan dokumen ini.
  - Tidak disentuh: kode dan dokumen Sehari Setara, galeri, `deploy-pages.yml`, berkas Sesi B (`naskah/`, `inti/konten/`, `__tests__/konten/`), dan berkas Sesi C (`Daftar_Aset.md`, `assets/`, `scripts/game/art/`, kedua folder `peta/`).
- Migrasi D1: `0001_awal.sql` (usulan 4).
- Pesan protokol baru/berubah: dua pesan baru bila usulan 7a disetujui (`minta_nama` dari pemain dan `saran_nama` dari server). Pesan v1 yang mulai dipakai: `halo`, `pilih_identitas`, `gerak`, dan `ping` dari pemain; `selamat_datang`, `status_ruang`, `dunia`, `pemain_baru`, `pemain_pergi`, `koreksi`, `galat`, dan `pong` dari server. Pesan layar kelas diproses inti ruang dan diuji, tetapi rutenya baru dibuat di JS-10. Bila usulan 11a disetujui, batas pemain di skema naik dari 50 ke 100. Kedua perubahan dilakukan sebelum deploy pertama tanpa menaikkan `PROTOKOL_VERSI`, karena belum ada klien yang terpasang di mana pun (aturan wajib 14 tetap berlaku sesudah deploy pertama).
- Aset yang dibutuhkan: ikon kepala avatar `ikon_ava_1.png` sampai `ikon_ava_8.png` (A-09, Disetujui) untuk memilih avatar, lewat `manifest.ts` yang dibuat `build_jejak.py` sesudah C-6 dijawab; bila manifest belum ada saat Build, *placeholder* kotak warna berlabel. `ikon_menyambung.png` (I-15, Disetujui) untuk layar menyambung ulang, dan `ikon_jejak.png` (I-17, Disetujui) untuk ikon tab. Warna tas belum diganti di JS-03; penggantian warna kunci dibuat di JS-07.
- Hasil percobaan risiko (7 Nov 2026, di luar repositori; Node 22.23.4, pnpm 11.25.0, `wrangler` 4.92.0, `@cloudflare/vite-plugin` 1.37.1; mesin agen 1 vCPU Xeon 2,1 GHz):
  - **Pemeriksaan JS-02 (langkah pertama Plan).** Semua perintah resmi lulus: `tsc --noEmit` 0 galat, ESLint 0 masalah, dan `test:e2e:jejak` 18 dari 18, ditambah ulangan `test:jejak` (294), `test` (296, 1 dilewati), `RILIS=1 content:check` (43), `build:jejak` tanpa zod di halaman, dan `build:pages` (178 berkas). Rincian di laporan JS-02.
  - **Dokumentasi Cloudflare untuk paket gratis.** (1) Durable Objects tersedia di paket gratis, hanya untuk kelas SQLite; Architecture 4.2 sudah memakai `new_sqlite_classes`. (2) Batas harian: 100.000 permintaan Workers, 100.000 permintaan Durable Objects, 13.000 GB-detik, serta 5 juta baris dibaca dan 100.000 baris ditulis, masing-masing untuk SQLite Durable Object dan D1. Kuota pulih pukul 00.00 UTC, dan operasi yang melewatinya gagal dengan galat. (3) CPU 10 ms per peristiwa, termasuk setiap pesan WebSocket dan alarm Durable Object; sisa CPU dihitung ulang setiap ada pesan masuk. (4) Setiap `setAlarm()` dihitung satu baris tulis. (5) *Time Travel* D1 hanya 7 hari di paket gratis (Architecture JA-03 menulis 30 hari, yang berlaku untuk paket berbayar). (6) Satu Durable Object punya batas lunak sekitar 1.000 permintaan per detik. Semuanya dimasukkan ke Architecture bagian 13.4, JA-03, JA-14, 10.3, 15, dan 18.
  - **Prototipe ruang.** Worker, Durable Object SQLite dengan WebSocket Hibernation API, D1, dan `skemaPemain` dari `inti/protokol.ts`, dijalankan `vite preview`. Build 5,2 detik. `wrangler d1 migrations apply --local --persist-to` menerapkan migrasi ke basis data yang sama dengan yang dibaca `vite preview` (5,6 detik), jadi `db:migrasi:lokal` bisa memakai cara ini. `acceptWebSocket`, `serializeAttachment`, dan `getWebSockets` berjalan dengan tanggal kompatibilitas `2026-05-15`. Worker yang berisi zod berukuran 109.858 B, atau 20.663 B gzip.
  - **Beban lokal.** Setiap bot berjalan ke salah satu dari 16 titik, diam 4–10 detik, lalu berjalan lagi, dengan `ping` setiap 5 detik; 40 detik per ukuran. 40 bot: 7,6 pesan naik per pemain per detik, 1.622 B turun per pemain per detik (sekitar 1,5 MB per 15 menit), dan 0 pesan ditolak skema. 100 bot: 7,4 pesan naik, 2.802 B turun (sekitar 2,5 MB per 15 menit), larik `dunia` mencapai batas 24 pemain terdekat, dan ruang menerima sekitar 740 pesan per detik. Semua bot tersambung dalam 0,25 detik (40) dan 0,6 detik (100). Waktu pulang-pergi lokal p95 14 ms dan 26 ms; angka ini tidak mewakili wifi sekolah.
  - **Kuota per sesi 15 menit** (angka di atas, rasio 20 : 1, ditambah satu permintaan per sambungan): 40 pemain sekitar 13.600 permintaan Durable Object (14% kuota harian gratis); 100 pemain sekitar 33.500 (34%). Paket berbayar memuat 1 juta permintaan per bulan; kelebihannya US$0,15 per juta, atau sekitar US$0,005 untuk satu sesi 100 pemain.
  - **CPU di Node** (pengganti, karena jam `workerd` lokal tidak bergerak selama kode berjalan): satu putaran 100 ms (memilih pemain terdekat yang berubah dan menyusun `dunia`) 0,031 ms untuk 40 pemain, 0,043 ms untuk 50, dan 0,158 ms untuk 100. `JSON.parse` ditambah `safeParse` satu `gerak` 1,6 mikrodetik. Ruang 100 pemain memakai sekitar 4 ms CPU per detik, tersebar di sekitar 750 peristiwa, jauh di bawah 10 ms per peristiwa.
  - **Hash sandi (untuk JS-04).** PBKDF2-SHA256 di Node: 10.000 iterasi 1,5 ms CPU, 20.000 iterasi 3,1 ms, 50.000 iterasi 7,8 ms, dan 100.000 iterasi 15,2 ms. `workerd` lokal menerima 100.001 dan 600.000 iterasi.
  - **Deploy.** Build dengan `CLOUDFLARE_ENV=uji` menghasilkan konfigurasi lingkungan uji yang benar: nama Worker, D1 uji, Durable Object, migrasi `v1`, dan pemicu harian ikut terbawa. `wrangler deploy --dry-run` dari folder akar Vite membaca konfigurasi hasil build lewat `.wrangler/deploy/config.json` dan menampilkan keempat binding.
  - **Alat uji Worker.** `@cloudflare/vitest-pool-workers` 0.23.0 (terbaru, 7 Okt 2026) mensyaratkan Vitest `^4.1.0`, sedangkan repositori memakai Vitest 5.0.4. `wrangler` 4.92.0 mengekspor `unstable_startWorker`, `unstable_dev`, dan `getPlatformProxy`.
  - **Protokol untuk 100 pemain.** `BATAS_PESAN.pemainMaks` (50) membatasi `lobi`, `dunia_kelas`, `papan`, nilai `peringkat`, dan `pengaturan.batasPemain`, sedangkan `dunia.n` (jumlah pemain) dibatasi `duniaMaks` (64). Ruang lebih dari 50 pemain memerlukan perubahan skema (usulan 11).
  - **Galeri.** `build:pages` sesudah semua perubahan dokumen Plan ini: 178 berkas, identik byte dengan garis dasar sebelum perubahan.
- Usulan:
  1. **Membuat ruang sebelum ada akun (JFR-01).** Akun dan konsol baru dibuat di JS-04, dan tombol "Buat ruang" di JS-10. — (a, saran) tombol alur kerja **"Jejak: ruang coba"** di tab Actions. Pemilik proyek menekan **Run workflow**, lalu ringkasan alur kerja menampilkan kode ruang dan tautannya. Di balik layar, alur kerja membuat kunci acak sekali pakai, menyimpannya sebagai rahasia Worker `KUNCI_COBA`, lalu memanggil `POST /api/ruang-coba` dengan kunci itu. Rute ini hanya hidup di lingkungan `lokal` dan `uji` (produksi menjawab 404). Ruangnya memakai pengaturan bawaan dengan label "Ruang coba" dan tanpa pemilik; masukan tombolnya batas pemain dan mode nomor absen, agar ruang penuh dan isian nomor absen bisa dicoba. Rute ini dipensiunkan di JS-10. (b) Ruang hanya dibuat uji otomatis di lingkungan lokal; di lingkungan uji pemilik proyek baru bisa mencoba bergabung sesudah JS-10. (c) `POST /api/ruang` tanpa pelindung di lingkungan uji: tidak disarankan, karena siapa pun bisa membuat ruang dan menghabiskan kuota harian gratis.
  2. **Batas JS-03.** — (a, saran) satu fitur L dengan urutan kerja inti ruang, lalu Worker dan D1, lalu deploy, lalu halaman. Inti ruang menangani semua pesan layar kelas (mulai, jeda, lanjut, tambah waktu, akhiri, kunci, keluarkan, tutup) dan diuji di uji unit dan uji server, tetapi rute `/ws/kelas/` dengan tiket dan tampilan layar kelas tetap di JS-10, karena tiket butuh akun guru (JS-04). Lobi pemain berupa layar HTML: kode ruang, nama samaran, avatar, jumlah pemain, dan "Menunggu guru memulai…". Berjalan di halaman lobi dibuat di JS-07 bersama kanvas. Pemberitahuan privasi (JFR-56) tetap di JS-14, karena lingkungan uji hanya dipakai pemilik proyek. (b) Dipecah dua: JS-03 untuk server dan deploy, lalu JS-03b untuk halaman gabung, lobi, dan sambung ulang di klien. Setiap bagian lebih kecil, tetapi menambah dua gerbang. (c) Rute layar kelas sederhana ikut JS-03: memajukan sebagian JS-10 tanpa akun guru.
  3. **Alat uji Worker dan D1 (`test:jejak:server`, KT-07).** — (a, saran) tanpa dependensi baru: uji server ditulis dengan Vitest di Node, menjalankan Worker hasil build lewat `vite preview` (terbukti di percobaan ini, termasuk Durable Object, D1, dan WebSocket) atau lewat `unstable_startWorker` dari `wrangler` bila lebih cepat (dipilih di Specify), lalu menguji lewat HTTP dan WebSocket seperti klien sungguhan. Isi D1 lokal diperiksa dengan `wrangler d1 execute --local`. Berkasnya di `server/jejak-setara/uji/`, agar tidak ikut `test:jejak`. (b) `@cloudflare/vitest-pool-workers` dengan Vitest 4 tersendiri untuk uji server: perlu izin dua dependensi dan menjaga dua versi Vitest. (c) Hanya uji ujung ke ujung Playwright: lebih lambat, dan kasus galat server sulit diuji satu per satu.
  4. **Migrasi D1 awal.** — (a, saran) `0001_awal.sql` memuat seluruh skema Architecture 5.2 (13 tabel), dengan kolom, kunci, dan indeks yang ditulis lengkap di Specify, termasuk indeks unik kode ruang yang belum `ditutup`. Dengan begitu JS-04 (akun) dan JS-05 (semai bank awal oleh Sesi B) tidak perlu menulis migrasi sendiri, dan nomor migrasi tidak bertabrakan antarsesi. Kekurangan yang ditemukan kemudian ditambah lewat migrasi baru milik Sesi A, berdasarkan permintaan di berkas status sesi. (b) `0001` hanya tabel yang dipakai JS-03 (`ruang` dan `peserta`); setiap fitur menambah migrasinya sendiri, dan Sesi B meminta migrasi konten lewat "Permintaan untuk Sesi A". (c) Nomor migrasi dibagi per sesi (misalnya `01xx` untuk Sesi A dan `02xx` untuk Sesi B): tidak bertabrakan, tetapi urutan penerapannya sulit dibaca.
  5. **Lingkungan dan deploy (Architecture 4.2 dan 4.4).** — (a, saran) `wrangler.jsonc` tetap berlingkungan teratas lokal, ditambah `env.uji` (Worker `jejak-setara-uji` dan D1 `jejak-setara-uji`). `env.produksi` dan basis data produksi ditambahkan menjelang rilis. `jejak-uji.yml` mendapat pekerjaan kedua "Deploy uji", yang hanya berjalan pada push ke `main` sesudah uji lulus: build dengan `CLOUDFLARE_ENV=uji`, `wrangler d1 migrations apply jejak-setara-uji --remote`, lalu `wrangler deploy` dari folder akar Vite. Bila rahasia Cloudflare belum diisi, deploy dilewati dengan pesan jelas, sehingga alur kerja tetap hijau. (b) Deploy di alur kerja terpisah yang dijalankan dengan tombol: lebih terkendali, tetapi lingkungan uji tidak otomatis mengikuti `main` (JA-12). (c) `env.produksi` dan alur kerja produksi dibuat sekarang: belum diperlukan.
  6. **Penyimpanan Durable Object dengan kuota gratis.** Baris tulis SQLite Durable Object dibatasi 100.000 per hari. — (a, saran) yang ditulis ke SQLite hanya perubahan penting: bergabung, identitas, dan status ruang, lalu kelak jawaban, skor, skill, dan kotak. Posisi pemain hanya disimpan di memori, lalu ditulis saat pemain terputus dan bersama kiriman berkala setiap 30 detik. Di JS-03, satu sesi 40 pemain menulis kurang dari 500 baris. Putaran 100 ms memakai pengatur waktu di dalam ruang yang sedang `main`, bukan alarm berulang, karena setiap `setAlarm()` dihitung satu permintaan dan satu baris tulis. (b) Posisi ditulis pada setiap `gerak`: sekitar 270.000 baris per sesi 40 pemain, jauh melewati kuota harian.
  7. **Nama samaran dan acak ulang (JFR-04).** Protokol v1 hanya mengirim tiga saran di `selamat_datang` dan belum punya pesan untuk meminta saran baru. — (a, saran) daftar bawaan "hewan Nusantara + warna" seperti contoh Design System 3.6 ("Kancil Jingga", "Jalak Biru"), paling sedikit 200 nama, ditulis Sesi A sebagai DRAF di spesifikasi untuk Anda tinjau. Tanpa warna kulit (hitam, putih, cokelat, sawo matang) dan tanpa hewan yang biasa dipakai mengejek (misalnya babi, monyet, anjing, tikus, buaya, kerbau, keledai). Ditambah dua pesan kecil, `minta_nama` dari pemain dan `saran_nama` dari server, yang juga dipakai untuk galat `NAMA_DIPAKAI`. Server hanya menyarankan nama yang belum dipakai di ruang itu. (b) `selamat_datang` membawa sembilan saran, dan tombol acak ulang menggilir tiga saran berikutnya di HP tanpa pesan baru: perubahan protokol lebih kecil, tetapi acak ulang hanya dua kali. (c) Sesi B menulis daftar nama: sesuai keahliannya, tetapi menambah pekerjaan Sesi B yang sedang memulai JS-05.
  8. **Kode ruang dan percobaan menebak.** — (a, saran) kode 5 karakter dari 31 huruf dan angka (tanpa 0, O, 1, I, dan L), dibuat dengan `crypto.getRandomValues` tanpa bias modulo, unik di antara ruang yang belum `ditutup`, dan tidak peka huruf besar-kecil saat diketik. Percobaan menebak dibatasi per alamat IP tanpa menyimpannya, dengan binding *Rate Limiting* Workers bila tersedia di paket gratis (diperiksa di Specify), atau hitungan sederhana di memori Worker sebagai cadangan. (b) Kode 6 karakter (sekitar 887 juta kemungkinan): lebih sulit ditebak, tetapi lebih lama diketik siswa.
  9. **Sambung ulang, batas pesan, dan jaringan lambat.** — (a, saran) mengikuti Architecture 6.6 dan 6.8 apa adanya: token 256 bit di `sessionStorage`, jeda percobaan 0,5–8 detik (paling lama 10 detik), layar "Menyambung ulang…" dengan tambahan kalimat sesudah 30 detik, dan status pemain disimpan sampai ruang ditutup. Ukuran pesan diperiksa sebelum `JSON.parse` dan `zod`; batasnya 20 pesan per detik dengan lonjakan 40, galat sesudah 3 pelanggaran dalam 10 detik, dan sambungan ditutup sesudah 10 pelanggaran. Untuk laporan gerak yang tiba berdempet (catatan JS-02), `sim:beban` diberi jeda acak; bila lebih dari 1% gerak jujur ditolak, pembungkus ruang memakai anggaran jarak yang terkumpul. (b) Token di `localStorage` agar tetap ada sesudah tab ditutup: bertentangan dengan PRD bagian 13.
  10. **Uji beban selama paket gratis.** — (a, saran) `sim:beban` selalu menyasar Worker lokal (`vite preview`), yang tidak memakai kuota Cloudflare. Lingkungan uji hanya bisa disasar dengan pilihan tertulis (`--sasaran uji`), dan skrip mencetak perkiraan permintaan Durable Object sebelum mulai. Di Test JS-03, beban dijalankan dalam potongan sampai 4 menit (batas satu perintah di lingkungan agen), lalu diekstrapolasi ke 15 menit: 1 ruang × 50 bot, 1 ruang × 100 bot, dan 10 ruang × 50 bot. Uji 15 menit penuh di lingkungan uji dikerjakan di JS-15, sesudah paket berbayar aktif. (b) Uji 15 menit penuh lewat tombol alur kerja yang menjalankan Worker lokal di mesin GitHub: tanpa kuota Cloudflare, tetapi menambah satu alur kerja; bisa ditambahkan di JS-15.
  11. **Kapasitas ruang (Permintaan C-8).** Angkanya di bagian "Rincian C-8" di bawah. — (a, saran) batas pemain bawaan tetap 40, dan maksimumnya naik dari 50 menjadi 100. Syaratnya: batas protokol dinaikkan di Build JS-03 sebelum deploy pertama; `dunia` hanya memuat paling banyak 24 pemain terdekat yang berubah; ruang lebih dari 50 pemain mengirim `gerak` paling banyak 6 kali per detik, agar tetap jauh di bawah batas lunak 1.000 permintaan per detik; `sim:beban` mencakup 1 ruang × 100 bot; mode nomor absen hanya untuk ruang sampai 50 pemain (satu kelas); kejadian mendapat dua titik aktif di ruang lebih dari 50 pemain (dibangun di JS-08); dan Paket inti tetap 16 kejadian untuk rilis 1.0. (b) Tetap 50 per ruang; kelas gabungan memakai dua ruang dengan dua kode dan dua layar kelas: paling aman untuk kuota dan lalu lintas, tetapi papan skornya terpisah. (c) 100 per ruang tanpa batas pemain terdekat dan tanpa menurunkan frekuensi `gerak`: paling sederhana, tetapi lalu lintas di kerumunan bisa melewati 3 MB per pemain, dan ruang mendekati batas lunak Durable Object.
  12. **Kapan tanggapan Sesi B dan C diterapkan.** — (a, saran) perubahan dokumen untuk permintaan yang Anda setujui (A-1 sampai A-4 dan C-1 sampai C-7) diserahkan dalam satu ZIP dokumen kecil segera sesudah `Setuju: JS-03`, sebelum spesifikasi, agar Sesi B (JS-05) dan Sesi C (JS-06 dan `manifest.ts`) langsung memakainya. C-8 masuk PRD, Architecture, dan protokol bersama spesifikasi JS-03, karena mengubah batas protokol. (b) Semua ikut ZIP Gerbang 2 JS-03.
- Keputusan terbuka yang perlu dijawab:
  - KT-02 (mode nomor absen): JS-03 membangun isian nomor absen di layar gabung. Saran PRD: disediakan, mati secara bawaan, dan dinyalakan guru per ruang; dengan usulan 11a, hanya untuk ruang sampai 50 pemain.
  - KT-07 (dependensi alat uji Workers): tidak diperlukan bila usulan 3a dipilih.
  - Kapasitas ruang (C-8): usulan 11.
- Dependensi baru: tidak ada bila usulan 3a dipilih. Semua dari paket yang sudah terpasang: `wrangler` 4.92.0 (termasuk `wrangler d1` dan `unstable_startWorker`), `@cloudflare/vite-plugin` 1.37.1, `@cloudflare/workers-types`, `zod`, `react`, `vitest`, dan `@playwright/test`. Bot `sim:beban` memakai WebSocket bawaan Node 22.
- Risiko:
  - Kuota harian gratis: dokumentasi menyebut rasio 20 : 1 untuk penagihan pesan masuk. Bila batas harian gratis menghitung pesan tanpa rasio itu, satu sesi 40 pemain sudah melewatinya. Percobaan di lingkungan uji dibatasi beberapa perangkat sampai paket berbayar aktif.
  - Hibernasi tidak bisa diamati di runtime lokal. API-nya berjalan di percobaan, tetapi perilaku beristirahat lalu bangun kembali baru teruji di lingkungan uji.
  - Batas CPU 10 ms tidak bisa diukur langsung di runtime lokal. Angka CPU berasal dari Node dan dipastikan lewat metrik Cloudflare di lingkungan uji.
  - Rute ruang coba (usulan 1a) adalah pintu sementara. Ia dijaga kunci sekali pakai, mati di produksi, dan dipensiunkan di JS-10.
  - Kerja paralel: Sesi B (JS-05) dan Sesi C (JS-06) berjalan bersamaan. JS-03 tidak menyentuh berkas mereka, dan migrasi tunggal (usulan 4a) mencegah tabrakan nomor migrasi.
  - `wrangler` terpasang 4.92.0, sedangkan versi terbaru 4.158.0. Fitur Cloudflare yang lebih baru menunggu izin dependensi.
  - Galeri: setiap ZIP dicek dengan `build:pages`, dan ke-178 berkas harus identik.
- Ukuran: L

### Tanggapan permintaan Sesi B dan C (disetujui 7 Nov 2026)

A-1 sampai A-4 dan C-1 sampai C-7 diterapkan di ZIP dokumen `JS-03-dokumen-bc.zip` segera sesudah persetujuan (usulan 12a). C-8 diterapkan bersama spesifikasi JS-03.

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan yang diusulkan |
|---|---|---|---|
| A-1 | Tokoh Raka, Wayan, dan siswa umum di Design System 8 dan PRD 15 | Setuju. Ciri yang sudah Anda setujui di kelompok N2 (N-17 sampai N-20, `Daftar_Aset.md`) disalin apa adanya | Design System 8, "Tokoh bukan pemain": butir baru tokoh Jejak Setara, yaitu Raka (teman sekelas berkursi roda, K-04), Wayan (teman sekelas, K-14), dan siswa umum S1–S6 tanpa tas punggung (K-03, K-10, K-11, K-12, K-13, K-16), masing-masing dengan cirinya. PRD 15: daftar tokoh ditambah Raka, Wayan, dan siswa SMP umum tanpa tas punggung |
| A-2 | Samakan teks rujukan di PRD 10 | Setuju (KT-B4 sudah dijawab a) | Baris K-05 dan K-06 memakai "UU No. 22 Tahun 2009 tentang LLAJ, …"; baris K-07 memakai "UU No. 48 Tahun 2009, Pasal 8 ayat (1) (asas praduga tak bersalah) (R-12)" |
| A-3 | Tambah rujukan di K-04 | Sudah Anda setujui 5 Nov 2026; tinggal diterapkan | Baris K-04 ditambah "Pasal 28J ayat (1) UUD NRI 1945 (R-08)" |
| A-4 | Tambah rujukan di K-05 | Sudah Anda setujui 5 Nov 2026; tinggal diterapkan | Baris K-05 ditambah "Pasal 28G ayat (1) UUD NRI 1945 (R-03)" |
| C-1 | PRD 15: tiga masa | Setuju | "Lembar ubin kampung dalam tiga masa (pagi, siang, sore) lewat tukar palet"; layar akhir bernuansa malam memakai warna antarmuka `#4A4F9C` |
| C-2 | Design System 4: aturan tukar palet dan bahan baru | Setuju | Tiga aturan (hanya lembar ubin yang berganti per masa; bayangan objek berupa ubin tumpang lapisan 10; objek, tokoh, dan ikon satu berkas untuk semua masa) dan empat baris bahan yang tidak berganti per masa: tanah setapak, paving gang, semen, dan pinggir aspal |
| C-3 | Warna tas | Setuju | Design System 8: warna kunci `sun` dan `mango`, tabel delapan pasangan warna, dan penggantian serentak saat memuat. Architecture 9: butir "Warna tas" yang dikerjakan JS-07 |
| C-4 | Siluet pemain bergaris ganda | Setuju. Ini mengubah tampilan, jadi ikut keputusan Anda di gerbang ini | Design System 7, lapisan 60: "garis dalam `ink` 1 piksel, lalu garis luar `sun` 1 piksel" |
| C-5 | Pola nama berkas | Setuju | Design System 14: `obj_{nama}_atas.png`, `ikon_ava_{n}.png`, `tanda_debu.png`, dan `tanda_kilau.png`; arah tokoh `bawah`, `atas`, dan `kanan`, tanpa berkas arah kiri (dicerminkan antarmuka) |
| C-6 | Bentuk `manifest.ts` | Setuju: dibuat otomatis oleh `build_jejak.py` dengan bentuk usulan Sesi C, ditambah tiga penyesuaian | (1) `AVATAR` berupa daftar delapan butir berurutan A1–A8, sehingga nomor avatar di protokol (0–7) langsung menjadi indeks; nama berkas tetap `ava_1` sampai `ava_8`. (2) Kunci `WARNA_TAS` sama dengan tipe `WarnaTas` di `inti/tipe.ts` (sudah sama). (3) Manifest tidak mengimpor apa pun dari `inti/`, karena hanya dipakai klien. Architecture 11.2 diberi bentuk ini |
| C-7 | Peta 160 × 100 ubin | Setuju | PRD JFR-09 dan Design System 3.2: "sekitar 160 × 100 ubin (2.560 × 1.600 piksel logis, sekitar 8 × 9 layar)". Architecture 11.1: uji peta meminta sedikitnya 12 titik kejadian per zona (keputusan 6 Nov 2026). Architecture 9: sekitar 70 potongan 256 × 256 per masa, dan hanya potongan di sekitar kamera yang disiapkan (JS-07). Anggaran peta JSON tetap 60 KB gzip. Inti dan protokol sudah mendukung ukuran ini (peta sampai 512 ubin, posisi sampai 8.192 piksel) |
| C-8 | Kapasitas sampai 100 pemain | Lihat usulan 11 dan rincian di bawah | PRD JFR-01, 8.3, dan 12; Architecture 5.1, 6.5, dan 13; skema protokol (bersama spesifikasi JS-03) |

### Rincian C-8 (kapasitas 100 pemain per ruang)

Angka dari percobaan Plan JS-03 di atas. Lalu lintas dan kuota memakai batas 24 pemain terdekat di `dunia`.

| Ukuran | 40 pemain | 100 pemain | Batas atau anggaran |
|---|---|---|---|
| Pesan masuk ke ruang | sekitar 300 per detik | sekitar 740 per detik, sampai sekitar 1.000 bila semua bergerak | Batas lunak sekitar 1.000 per detik per Durable Object |
| Lalu lintas turun per pemain dalam 15 menit | sekitar 1,5 MB | sekitar 2,5 MB | 3 MB (PRD 12) |
| CPU satu putaran 100 ms (Node) | 0,03 ms | 0,16 ms | 10 ms per peristiwa (paket gratis) |
| Permintaan Durable Object per sesi | sekitar 13.600 | sekitar 33.500 | Gratis 100.000 per hari; berbayar 1 juta per bulan termasuk |
| Sesi per hari di paket gratis | sekitar 7 | sekitar 3, tepat di batas | — |
| Tagihan di paket berbayar | Tetap US$5 sampai sekitar 70 sesi per bulan | Tetap US$5 sampai sekitar 30 sesi per bulan, lalu sekitar US$0,005 per sesi | Anggaran Rp 500.000 per bulan |

- Secara teknis satu ruang muat untuk 100 pemain, asalkan syarat usulan 11a dipenuhi: batas 24 pemain terdekat di `dunia`, `gerak` paling banyak 6 kali per detik di ruang besar, dan batas protokol 100.
- Peta 160 × 100 menyediakan 96 titik kejadian (12 per zona). Dengan dua titik aktif per kejadian, satu paket bisa memuat sampai 48 kejadian (6 per zona). Dua titik aktif mengurangi kerumunan dan memperpendek jalan, tetapi peta terasa lebih mudah dijelajahi; karena itu hanya untuk ruang lebih dari 50 pemain.
- Kejadian lebih banyak per ronde berarti naskah dan rujukan baru (Sesi B) yang juga harus diverifikasi. Disarankan diputuskan sesudah uji coba kelas, dengan Paket inti 16 tetap untuk rilis 1.0. Guru juga bisa menambah kejadian lewat konsol (JS-12).
- Ruang 100 pemain biasanya gabungan beberapa kelas, sehingga nomor absen bisa kembar. Karena itu mode nomor absen hanya untuk ruang sampai 50 pemain.
- Di paket gratis, satu percobaan 100 pemain di lingkungan uji memakai sekitar sepertiga kuota harian, jadi percobaan seperti itu menunggu paket berbayar.

### Yang perlu disiapkan pemilik proyek sebelum Build JS-03

Langkah lengkapnya di Architecture bagian 18. Semua dengan paket gratis.

1. Buat akun Cloudflare di cloudflare.com (langkah 1). Tidak perlu kartu.
2. Buat basis data D1 bernama `jejak-setara-uji` di menu Storage & Databases → D1, lalu kirim **Database ID**-nya kepada Sesi A (langkah 3). ID ini bukan rahasia.
3. Buat token API di My Profile → API Tokens → Create Token, dengan templat "Edit Cloudflare Workers" ditambah izin D1 Edit (langkah 4). Jangan kirim token ke chat.
4. Catat Account ID di halaman Workers & Pages (langkah 5).
5. Simpan `CLOUDFLARE_API_TOKEN` dan `CLOUDFLARE_ACCOUNT_ID` di GitHub → Settings → Secrets and variables → Actions → New repository secret (langkah 6).
6. Lewati langkah 2 (Workers Paid) sampai sebelum JS-15 atau uji coba kelas pertama.

Bila nomor 2 sampai 5 belum selesai saat Build dimulai, Build dan uji lokal tetap berjalan, dan deploy ke lingkungan uji menyusul begitu ID dan rahasia tersedia (usulan 5a).

## JS-07 — Penjelajah

- Status: Disetujui (8 Nov 2026): balasan `Setuju: JS-07`, yaitu saran semua usulan diterima (1a sampai 11a). Spesifikasi ditulis 8 Nov 2026 ([JS-07-penjelajah.md](specs/JS-07-penjelajah.md)) bersama perubahan Architecture 6.5, 7, 8.2, 9, dan 11.2 serta Design System 3.2; menunggu `Spesifikasi disetujui: JS-07` beserta pilihan DRAF D-1 sampai D-5. Sesudah persetujuan Gerbang 1, Sesi C membuat `manifest.ts` dengan bentuk usulan 11a sebelum Build. **Spesifikasi disetujui 8 Nov 2026** (balasan `Spesifikasi disetujui: JS-07`) dengan semua saran DRAF, yaitu D-1 sampai D-5 pilihan (a). Build dimulai sesudah `manifest.ts` Sesi C di-commit, dari ZIP repositori terbaru. Urutan mengikuti keputusan pemilik proyek 8 Nov 2026 (bagian "Keputusan urutan fitur"). Diperiksa sebelum Plan: JS-03 berstatus Selesai dengan laporan Lulus (catatan AC-20 diterima; pemeriksaan lingkungan uji 8 Nov 2026), dan JS-06 berstatus Selesai dengan laporan Lulus (Sesi C, 8 Nov 2026). Server tetap memakai paket gratis Cloudflare. **Build dan Test 9 Nov 2026 (Sesi A): Lulus dengan satu catatan** ([laporan](tests/JS-07-hasil.md)). AC-19 (kinerja) tidak mencapai p95 ≤ 4 ms pada CPU 6× dengan 40 pemain yang terus berjalan di lingkungan agen (p95 ≤ 12 ms; tidak ada bingkai di atas 50 ms). Sesi A menyarankan pilihan (a): angka itu diterima sebagai batas lingkungan agen dan pemeriksaan manual "≥ 30 fps di HP Android kelas bawah" menjadi penentu; pemilik proyek menjawab "Lanjutkan". Menunggu pemeriksaan manual itu di lingkungan uji sesudah ZIP di-commit. **Selesai 9 Nov 2026:** pemilik proyek mengulang perintah resmi (semua lulus) dan mencoba lingkungan uji di HP dan laptop dengan hasil lancar (laporan, bagian "Pemeriksaan manual di lingkungan uji"; tipe HP dilengkapi di Gerbang 2 JS-08). Uji di HP Android kelas bawah dijadwalkan saat uji coba kelas, dan ambang otomatis AC-19 ditetapkan ulang di JS-08 (usulan 10). **Perbaikan uji 9 Nov 2026:** uji persiapan bertahap di `potongan.test.ts` (sekitar 5 detik) mendapat batas waktu 30 detik, dan batas bawaan uji unit Jejak menjadi 20 detik, karena "Jejak: uji" #49 gagal oleh batas waktu bawaan 5 detik (laporan, bagian "Perbaikan uji sesudah Selesai").
- Memenuhi: JFR-09 (peta 160 × 100 ubin, keyboard WASD atau panah, joystick sentuh), JFR-10 (pemain lain dengan nama samaran, saling tembus), JFR-11 (peta mini pribadi: posisi sendiri, zona, dan halte; penanda kejadian yang sudah terlihat diisi di JS-08), JFR-12 (langit sehari: tiga masa, tukar lembar ubin, busur hari di bilah atas), dan JFR-14 (layar tetap menyala), ditambah bagian pemain JFR-05 (berjalan di halaman lobi; Permintaan C-10). Design System 3.2–3.4, 7, 8, 10 (bilah atas, joystick, peta mini, layar menyambung, layar jeda, lobi), 11, dan 13; Architecture 9.
- Bergantung pada: JS-03 (Selesai) dan JS-06 (Selesai), ditambah `manifest.ts` dari Sesi C (usulan 11) sebelum Build.
- File yang dibuat/diubah (rencana; dipastikan di Specify):
  - Baru, klien (`app/jejak-setara/pemain/dunia/`): `penggambar.ts` (kanvas logis, urutan lapisan, siluet pemain sendiri), `potongan.ts` (potongan peta 256 × 256 dua lapis, persiapan di sekitar kamera, ganti masa), `kamera.ts` (skala bulat, zona mati 24 × 16, jepit ke tepi peta), `masukan.ts` (keyboard dan joystick), `pemainLain.ts` (penyangga `dunia` dan interpolasi), `aset.ts` (memuat dari manifest dan salinan warna tas), dan `layarMenyala.ts`; komponen `LayarDunia.tsx` (kanvas dunia, kanvas label nama, HUD), `BilahAtas.tsx`, `PetaMini.tsx` (beserta peta besar), `Joystick.tsx`, dan `AjakanPutar.tsx`.
  - Diubah, klien: `pemain/App.tsx` (lobi dan ronde memakai dunia), `Lobi.tsx` (keterangan lobi di atas dunia), `LayarMenyambung.tsx` (lapisan `ink` 70% di atas dunia), `LayarRonde.tsx` (hitung mundur dan jeda di atas dunia), `jaringan.ts` (posisi awal dari `koreksi`, kirim `gerak` terbaru saja saat `bufferedAmount` > 0), `avatar.ts` (ikon dari manifest), `teks.ts`, dan `styles/jejak.css`.
  - Diubah, inti: `inti/gerak.ts` (gerak di status `lobi` dan `hitung_mundur`, dengan sel `gerbangLobi` padat).
  - Diubah, server: `ruang/inti-ruang.ts` (gerak di lobi, kiriman `dunia` di lobi tanpa putaran, posisi awal dari `titikMuncul`), `ruang/RuangJejak.ts` (peta kampung, usulan 7), `ruang/peta-uji.ts` (hanya untuk uji), dan `api/ruang.ts` (kendali ruang coba di lingkungan uji, usulan 8).
  - Baru, alur kerja milik Sesi A (usulan 8a): `.github/workflows/jejak-kendali-coba.yml`.
  - Uji: `app/jejak-setara/__tests__/dunia/` (kamera, skala, masukan, interpolasi, potongan, warna tas, layar menyala), tambahan di `__tests__/ruang/` dan `server/jejak-setara/uji/` (gerak di lobi, peta kampung, kendali), `e2e/jejak-setara/dunia.uji.ts` (dua pemain saling melihat, keyboard, joystick sentuh, ganti masa dengan jam tiruan, lapisan menyambung, ajakan putar HP, empat ukuran layar), dan `scripts/jejak-setara/simulasi-beban.mjs` (bot berjalan di halaman lobi). `sim:beban` wajib, karena JS-07 menyentuh inti ruang.
  - Dokumen: `specs/JS-07-penjelajah.md` (Specify), `tests/JS-07-hasil.md` dan tangkapan layar (Test), Architecture 7, 8.2, 9, dan 11.2, Design System 3.2 bila usulan 3a dipilih, dan dokumen ini.
  - Tidak disentuh: kode dan dokumen Sehari Setara, galeri, `deploy-pages.yml`, berkas Sesi B, dan berkas Sesi C (`manifest.ts` dibuat `build_jejak.py`; peta tidak diubah).
- Migrasi D1: tidak ada.
- Pesan protokol baru/berubah: tidak ada, sehingga `PROTOKOL_VERSI` tetap 1. Posisi awal pemain dikirim lewat `koreksi` dengan `seq` 0, dan gerak di lobi memakai `gerak` serta `dunia` yang sudah ada. Nilai `versiPeta` di `selamat_datang` berganti dari peta uji ke peta kampung (cara menghitungnya ditetapkan di Specify).
- Aset yang dibutuhkan, semuanya Disetujui: lembar `ubin_pagi`, `ubin_siang`, dan `ubin_sore`; 59 jenis objek yang dipakai `kampung.json` ditambah `obj_gerbang_tutup`; 48 strip avatar dan `ikon_ava_1` sampai `ikon_ava_8`; `tanda_diri` (panah diri di peta mini), `ikon_mini_halte`, `ikon_matahari` (busur hari), `ikon_menyambung`, `ikon_putar_hp`, dan `ikon_layar_penuh`. Tokoh bukan pemain, penanda kejadian, dan kotak dipakai mulai JS-08 dan JS-09. Tidak ada aset baru.
- Hasil percobaan risiko (8 Nov 2026, di luar repositori; prototipe penggambar dengan peta, lembar ubin, objek, dan strip avatar asli dari ZIP 8 Nov 2026; Chromium 153 *headless* tanpa GPU, mesin agen 1 vCPU):
  - **Ukuran.** `kampung.json` 9.135 B dan `kampung_gambar.json` 4.747 B gzip, bersama 13,9 KB (23% dari 60 KB). Ke-239 PNG Jejak Setara bersama 100.670 B (5% dari 2 MB); setiap lembar ubin sekitar 5,9 KB (10% dari 60 KB).
  - **Skala bulat.** HP 731 × 411 px CSS dengan rasio 2,625 mendapat ×5 (1.600 × 900 piksel perangkat), karena tingginya 1.078,9 piksel perangkat, kurang 1,1 piksel dari 1.080 yang dibutuhkan ×6. Dalam layar penuh (412 px CSS) skalanya ×6. Laptop 1280 × 720 ×4, layar 1024 × 768 ×3, dan 1920 × 1080 ×6 (usulan 3).
  - **Biaya menggambar** (40 avatar, kamera mengikuti satu avatar, 4 detik per ukuran). Kecepatan CPU normal: keempat ukuran 60 fps; kode gambar median 0,1–0,4 ms per bingkai dan p95 paling tinggi 1,7 ms. CPU diperlambat 6× sebagai pengganti HP kelas bawah, di ukuran HP: cara A (gambar di kanvas logis 320 × 180, lalu diperbesar sekali) 34 fps dengan kode gambar median 2,4 ms; cara B (gambar langsung di resolusi perangkat) 25 fps dengan median 1,0 ms. Sisa waktu bingkai dipakai *rasterizer* perangkat lunak, karena Chromium *headless* tanpa GPU; HP sungguhan memakai GPU, jadi angka ini perlu dipastikan di HP kelas bawah saat Test (usulan 2).
  - **Potongan peta.** Pandangan 320 × 180 menyentuh 5 sampai 9 potongan 256 × 256. Dua lapis per potongan (bawah dan atas) berarti sekitar 4,7 MB memori gambar, dibanding sekitar 36 MB bila ke-70 potongan per lapis disiapkan. Satu potongan disiapkan dalam 1,9–3,1 ms pada CPU normal dan 14,6–16,5 ms pada CPU 6× lebih lambat, cukup untuk satu bingkai tersendat bila disiapkan tepat saat terlihat. Ganti masa (membangun ulang potongan yang ada) memakan 5–26 ms pada CPU normal dan 45–53 ms pada CPU 6× lebih lambat (usulan 4). Maket dari prototipe diperlihatkan di balasan Gerbang 1 dan tidak disimpan di repositori.
  - **Peta di server.** `JSON.parse` ditambah `bacaPeta` atas `kampung.json` di Node: panggilan pertama 28,7 ms, median 4,4 ms, di atas batas CPU 10 ms per peristiwa paket gratis bila dikerjakan saat ruang dibangunkan. Mengurai lapisan `tabrakan` saja memakan 0,36 ms (usulan 7).
  - **Interpolasi pemain lain.** Simulasi `dunia` 10 kali per detik dengan latensi 80 ms ditambah jitter acak (sebaran eksponensial), dihitung bagian bingkai yang belum punya data baru sehingga perlu ekstrapolasi. Jitter rata-rata 20 ms: 7,4% pada tunda 120 ms, 1,6% pada 150 ms, dan 0,1% pada 200 ms. Jitter 40 ms: 22,1%, 9,8%, dan 1,6%. Jitter 80 ms: 43,5%, 27,9%, dan 10,6%. Tunda tetap 120 ms (Architecture 9) hanya mulus bila jaringan sangat tenang (usulan 5).
  - **Halaman lobi.** Bagian dalamnya 28 × 17 ubin (448 × 272 piksel logis), lebih besar dari pandangan, jadi kamera ikut bergerak di lobi. Ada 18 titik muncul. Perkiraan kuota bila 40 pemain berjalan separuh waktu selama 3 menit di lobi dengan 10 `gerak` per detik: 36.000 pesan masuk, atau sekitar 1.800 permintaan Durable Object dengan rasio 20 : 1 (sekitar 2% kuota harian gratis).
  - **Layar tetap menyala.** Screen Wake Lock API tersedia di Chrome Android sejak versi 84 dan Safari iOS sejak 16.4, hanya di halaman HTTPS (lingkungan uji sudah HTTPS). Kunci dilepas peramban saat tab tersembunyi, jadi harus diminta lagi saat tab kembali terlihat.
  - **Galeri.** `build:pages` sesudah semua perubahan dokumen Plan ini: 178 berkas, identik byte dengan garis dasar.
- Usulan:
  1. **Batas JS-07.** — (a, saran) satu fitur L: dunia (kanvas, skala, kamera, potongan peta), gerak dengan keyboard dan joystick, pemain lain (interpolasi, label nama paling banyak 8, warna tas), peta mini dan peta besar (dibuka dengan mengetuk peta mini atau tombol `P`; permainan tetap berjalan), langit sehari (bilah atas, busur hari, tukar lembar ubin), lapisan menyambung dan jeda di atas dunia, layar tetap menyala, ajakan putar HP dan tombol layar penuh di lobi, berjalan di halaman lobi (C-10), dan server memakai peta kampung. Tidak termasuk: penanda kejadian dan tombol Periksa (JS-08), skill dan kotak beserta tombolnya (JS-09), suara dan pengaturan pemain (JS-14), serta Teropong, Angkot, dan bantuan gerak (JS-18). (b) Dipecah dua: JS-07a (dunia, gerak, kamera, pemain lain, lobi) dan JS-07b (peta mini, langit, lapisan menyambung, layar menyala). Setiap bagian lebih kecil, tetapi menambah dua gerbang.
  2. **Cara menggambar dunia.** — (a, saran) cara A: semua digambar di kanvas logis 320 × 180, lalu diperbesar sekali ke kanvas layar berukuran 320k × 180k piksel perangkat tanpa penghalusan. Peta berasal dari potongan 256 × 256 dua lapis: lapis bawah berisi tanah, tumpang, bayangan, dan bagian bawah objek; lapis atas berisi bagian atas objek. Tokoh digambar di antara kedua lapis, diurutkan menurut y kaki, lalu siluet pemain sendiri di atas lapis atas. Gerbang lobi digambar terpisah, karena berganti saat ronde dimulai. Potongan disiapkan satu per bingkai untuk pandangan dan satu potongan di setiap sisinya, lalu dilepas bila jauh. Label nama digambar di kanvas kedua beresolusi perangkat (Architecture 9). (b) Cara B: digambar langsung di resolusi perangkat; 25 fps pada CPU 6× lebih lambat di percobaan. (c) Tanpa potongan: setiap bingkai menggambar ubin satu per satu, sekitar 800 gambar kecil per bingkai.
  3. **Skala di HP.** — (a, saran) skala bulat terbesar yang muat bila pandangan boleh terpotong paling banyak 2 piksel logis di setiap sisi (pandangan sedikitnya 316 × 176). HP 731 × 411 lalu memakai ×6 dengan pandangan 319,8 × 179,8, bukan ×5 dengan bingkai `ink` lebar. Design System 3.2 ditambah satu kalimat tentang ini. (b) Design System 3.2 apa adanya: HP dengan bilah alamat peramban sering mendapat ×5, dan dunia tampil sekitar 17% lebih kecil.
  4. **Ganti masa.** — (a, saran) lembar masa berikutnya dimuat di latar sejak awal ronde, lalu mulai 10 detik sebelum masa berganti, potongan di sekitar kamera untuk masa berikutnya disiapkan satu per bingkai. Saat masa berganti, lembar dan potongan langsung ditukar tanpa sapuan (Design System 11). (b) Semua potongan dibangun ulang tepat saat masa berganti: satu kali tersendat 45–53 ms di HP lambat, tiga kali per ronde.
  5. **Pemain lain.** — (a, saran) tunda interpolasi menyesuaikan jaringan: 100 ms ditambah dua kali jitter yang terukur dari jarak antarkiriman `dunia`, dibatasi 120–250 ms. Bila data baru belum tiba, posisi diteruskan paling lama 100 ms dengan arah terakhir, lalu avatar berhenti di tempat. Architecture 9 disesuaikan. (b) Tetap 120 ms seperti Architecture 9, dengan ekstrapolasi yang sama: paling sederhana, tetapi 22% bingkai perlu ekstrapolasi pada jitter 40 ms. (c) Tetap 200 ms: hampir selalu mulus, tetapi pemain lain selalu tampil 0,2 detik di belakang.
  6. **Berjalan di halaman lobi (Permintaan C-10).** — (a, saran) pada status `lobi` dan `hitung_mundur`, `gerak` diterima dengan sel `gerbangLobi` diperlakukan padat, di server dan di layar pemain. Lobi tetap tanpa putaran 100 ms: setiap `gerak` yang masuk boleh memicu kiriman `dunia` ke semua pemain paling banyak 10 kali per detik, dan pemain yang berhenti langsung dikirim, sehingga ruang tetap bisa beristirahat saat semua diam (Architecture 7). Posisi awal diambil dari `titikMuncul` menurut urutan bergabung dan dikirim lewat `koreksi` dengan `seq` 0. Gerbang digambar `obj_gerbang_tutup` selama lobi dan hitung mundur, lalu `obj_gerbang_buka` sejak ronde berjalan. Klien mengirim `gerak` hanya saat bergerak, ditambah satu laporan saat berhenti, dan hanya posisi terbaru bila `bufferedAmount` > 0. (b) Putaran 100 ms juga berjalan di lobi: lebih sederhana, tetapi ruang tidak pernah beristirahat selama lobi terbuka. (c) Lobi tetap layar HTML sampai JS-10: tidak memenuhi JFR-05.
  7. **Peta di server.** — (a, saran) server memakai `kampung.json` yang sama, diimpor saat build. Di lingkup modul Worker (sekali saat Worker dimuat, bukan saat menangani pesan), server hanya mengurai lapisan `tabrakan` dan mengambil `titikMuncul` serta `gerbangLobi` (0,36 ms). Pemeriksaan penuh `bacaPeta` tetap dijalankan uji (`content:check:jejak` dan `test:jejak:server`). `peta-uji.ts` hanya dipakai uji. (b) `bacaPeta` dijalankan saat ruang dibangunkan: 4–29 ms CPU, bisa melewati batas 10 ms per peristiwa paket gratis.
  8. **Mencoba penjelajah di lingkungan uji sebelum JS-10.** Dengan urutan baru, tombol Mulai guru baru ada di JS-10, sehingga di lingkungan uji pemain hanya bisa berjalan di halaman lobi. — (a, saran) alur kerja baru **"Jejak: kendali ruang coba"** dengan masukan kode ruang dan aksi (mulai 10, 15, atau 20 menit; jeda; lanjut; tambah 1 menit; akhiri; tutup). Seperti "Jejak: ruang coba", alur kerja membuat kunci sekali pakai baru, lalu memanggil kait pesan layar kelas yang sudah ada di inti ruang, yang di JS-07 juga dihidupkan di lingkungan uji dengan kunci itu (produksi tetap 404). Pemilik proyek bisa mencoba seluruh peta, ganti masa, layar jeda, akhir ronde, dan penutupan ruang (kode 4000) dari HP. Dipensiunkan di JS-10 bersama ruang coba. (b) Tanpa kendali: penjelajahan seluruh peta baru bisa dicoba di lingkungan uji sesudah JS-10; Test JS-07 hanya memakai lingkungan lokal. (c) Masukan "mulai otomatis sesudah N menit" di "Jejak: ruang coba": tanpa alur kerja baru, tetapi jeda, akhir, dan tutup tidak bisa dicoba.
  9. **Layar tetap menyala (JFR-14).** — (a, saran) Screen Wake Lock API diminta sejak pemain masuk lobi dan diminta lagi setiap tab kembali terlihat, lalu dilepas di layar akhir. Bila peramban tidak mendukung, permainan berjalan biasa tanpa pemberitahuan ("bila perangkat mendukung", PRD JFR-14). (b) Seperti (a), ditambah satu kalimat di lobi bila tidak didukung, misalnya "Atur layar HP agar tidak cepat mati." (c) Cadangan video senyap berulang untuk peramban lama: menambah berkas dan rapuh; tidak disarankan.
  10. **Lalu lintas `gerak` dan pemeriksaan kecepatan.** Catatan JS-02: laporan `gerak` yang tiba berdempet bisa ditolak walaupun jujur. — (a, saran) Test JS-07 mengukur penolakan gerak jujur di uji jaringan lokal dengan jeda dan jitter buatan. Bila lebih dari 1% ditolak, pemeriksaan di server memakai anggaran jarak yang terkumpul sejak posisi sah terakhir, ditetapkan di Specify. (b) Anggaran jarak langsung dipakai tanpa menunggu angka.
  11. **Manifest aset (Permintaan C-6).** Bentuk dasar sudah disetujui di Gerbang 1 JS-03 (Architecture 11.2), tetapi kelompok selain avatar belum dirinci, dan Sesi B serta Sesi C masih menunggu. — (a, saran) bentuk lengkap berikut. Sesi C membuat `manifest.ts` dengan `build_jejak.py` segera sesudah `Setuju: JS-07`, sebelum Build JS-07; Architecture 11.2 diperbarui bersama spesifikasi.

     ```ts
     type Gambar = { url: string; lebar: number; tinggi: number; bingkai: number }; // ukuran satu bingkai; strip mendatar
     export const UBIN = { ukuran: 16, kolom: 16, jumlah: 377, pagi: Url, siang: Url, sore: Url };
     export const TOKOH = { lebar: 16, tinggi: 24, kakiX: 8, kakiY: 21 };
     export const AVATAR: { bawah: { diam: Gambar; jalan: Gambar }; atas: {…}; kanan: {…}; ikon: Gambar }[]; // 8 butir, A1–A8
     export const KUNCI_TAS = { dasar: "#FFD23F", bayangan: "#FF9F1C" }; export const WARNA_TAS = { … }; // usulan Sesi C
     export const OBJEK: Record<string, { bawah: Gambar; atas: Gambar | null; lebar: number; tinggi: number }>; // kunci = jenis di kampung.json; lebar dan tinggi = jejak kaki dalam ubin
     export const NPC: Record<string, Gambar & { kakiX: number; kakiY: number }>; // kunci = nama berkas tanpa .png, misalnya npc_bayu_bawah_diam
     export const IKON: Record<string, Gambar>; export const TANDA: Record<string, Gambar>; // kunci = nama berkas tanpa .png
     ```

     Kunci `setTokoh` Sesi B (`npc_…` dan `obj_…`) dicocokkan langsung ke `NPC`, dan ke `OBJEK` tanpa awalan `obj_`. (b) Layar pemain memuat PNG lewat `import.meta.glob` Vite tanpa manifest: tidak perlu menunggu Sesi C, tetapi melangkahi Architecture 11.2 (manifest satu-satunya pintu masuk aset) dan ikut memuat aset yang belum Disetujui.
- Keputusan terbuka yang perlu dijawab: tidak ada KT baru dari PRD bagian 20 (KT-04 tidak diperlukan, karena peta selesai dengan 36 warna). Pilihan Gerbang 1 cukup di usulan 1 sampai 11.
- Dependensi baru: tidak ada. Semua dari paket yang sudah terpasang: `react`, `zod`, `vitest`, `@playwright/test`, `wrangler`, dan `@cloudflare/vite-plugin`. Screen Wake Lock API dan Pointer Events adalah API bawaan peramban.
- Risiko:
  - Angka kinerja berasal dari Chromium *headless* tanpa GPU. Butir manual "≥ 30 fps di HP Android kelas bawah" dicek pemilik proyek di lingkungan uji saat Test, dengan HP kelas bawah bila ada.
  - `manifest.ts` adalah berkas Sesi C. Bila belum ada saat Build dimulai, Build JS-07 menunggu (usulan 11a).
  - Berjalan di lobi menambah pesan masuk. Percobaan di lingkungan uji tetap kecil (beberapa perangkat) sampai paket berbayar aktif (aturan wajib 16).
  - Jitter wifi sekolah belum diketahui. Tunda adaptif (usulan 5a) dipastikan di uji jaringan lokal dan percobaan dua perangkat di lingkungan uji.
  - Kait kendali di lingkungan uji (usulan 8a) adalah pintu sementara, dijaga kunci sekali pakai seperti ruang coba, mati di produksi, dan dipensiunkan di JS-10.
  - Safari iOS di bawah 16.4 tidak mendukung Screen Wake Lock, jadi HP bisa terkunci; sambung ulang JS-03 tetap menjaga skor.
  - Galeri: setiap ZIP dicek dengan `build:pages`, dan ke-178 berkas harus identik.
- Ukuran: L

### Tanggapan permintaan Sesi C (Plan JS-07, 8 Nov 2026)

Dibaca dari `Daftar_Aset.md` di ZIP 8 Nov 2026. Permintaan yang sudah disetujui pemilik proyek (C-9, C-11, C-12) langsung diterapkan di ZIP Gerbang 1 ini.

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| C-1 sampai C-5, C-8 | Tiga masa, aturan tukar palet, warna tas, siluet ganda, pola nama berkas, kapasitas 100 | Sudah disetujui dan diterapkan di Plan dan Specify JS-03 | Tidak ada perubahan baru; Sesi C bisa mengubah statusnya menjadi Diterapkan |
| C-6 | Bentuk `manifest.ts` | Bentuk dasar sudah disetujui di Gerbang 1 JS-03 dan tercatat di Architecture 11.2. Rincian semua kelompok ada di usulan 11 JS-07 | Sesudah `Setuju: JS-07`, Sesi C membuat `manifest.ts`; Architecture 11.2 diperbarui bersama spesifikasi JS-07 |
| C-7 | Peta 160 × 100 ubin | Sudah diterapkan di `JS-03-dokumen-bc.zip` (PRD JFR-09, Design System 3.2, Architecture 9 dan 11.1). Angka potongan diukur di Plan ini: 5 sampai 9 potongan di sekitar kamera, sekitar 4,7 MB untuk dua lapis; kedua berkas peta 13,9 KB gzip | Tidak ada perubahan baru; Sesi C bisa mengubah statusnya menjadi Diterapkan |
| C-9 | Berkas `kampung_gambar.json`, arti kode bahan, anggaran, dan daftar uji peta | Setuju (usulan JS-06 nomor 1a, disetujui 8 Nov 2026) | Diterapkan di ZIP ini: Architecture 3, 11.1, 11.1.1, dan 11.3 |
| C-10 | Berjalan di halaman lobi, gerbang padat, posisi awal dari `titikMuncul` | Setuju, dengan rincian usulan 6 JS-07 | Architecture 7 dan 8.2 diubah bersama spesifikasi JS-07 |
| C-11 | Design System 7 aturan 3: objek khas zona | Setuju (usulan JS-06 nomor 5a, disetujui 8 Nov 2026) | Diterapkan di ZIP ini: Design System 7 aturan 3 |
| C-12 | Status JS-06 di tabel `PLAN.md` | Setuju | Diterapkan di ZIP ini: tabel status di atas |

### Hasil Build dan Test JS-07 (9 Nov 2026)

- **Uji:** `content:check:jejak` 254 uji, `test:jejak` 33 berkas dan 703 uji, `test:jejak:server` 19 uji, uji ujung ke ujung JS-01, JS-03, dan JS-07 (perintah dijalankan per bagian karena batas 300 detik per perintah di lingkungan agen), `sim:beban` 1 × 50 dan 1 × 100 bot, uji jaringan lokal, dan galeri 178 berkas identik byte. Angka lengkap di [laporan uji](tests/JS-07-hasil.md).
- **Anggaran jarak (P-52, usulan 10a):** dipakai. Dengan batas per selang JS-02, 16,25% `gerak` jujur ditolak (latensi 80 ms, jitter rata-rata 40 ms) dan 2,51% pada jitter 20 ms; dengan anggaran jarak, 0 dari 14.512. Architecture 8.2 diperbarui.
- **AC-19:** lihat status di atas. Persiapan potongan dibuat bertahap (satu irisan per bingkai) dan gambar label nama disimpan, sehingga bingkai terlama turun dari 50 ms ke 25 ms; Architecture 9 diperbarui.
- **Tambahan kecil di luar daftar berkas spesifikasi:** `pemain/dunia/petaKampung.ts` (data peta untuk layar pemain), `pemain/dunia/mesin.ts` (keadaan dunia di luar React, agar pesan `dunia` dan `koreksi` tidak hilang sebelum layar dunia terpasang), `pemain/PetaBesar.tsx` (dipisah dari `PetaMini.tsx`), dan `pemain/PanelLobi.tsx` menampilkan nama samaran dan avatar sendiri, karena Design System 10 ("Lobi pemain") memintanya. Kait statistik lokal menghitung `duniaLobi`, `pewaktuPutaran`, dan alasan `koreksi`; kanvas dunia menulis ringkasan kecil di atribut `data-` untuk uji.

### Tanggapan permintaan (Build JS-07, 9 Nov 2026)

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| C-13 (Sesi C) | `build.assetsInlineLimit` agar aset `app/jejak-setara/assets/` selalu berkas berhash | Setuju; diperlukan Architecture 11.2 dan AC-22 | Diterapkan di `vite.jejak.config.ts`; build tidak lagi menyelipkan data URI PNG |
| C-8 (sisa, Sesi C) | PRD JFR-01, 8.3, 12, dan 21 masih menulis paling banyak 50 pemain | Dijawab di Plan JS-08 (entri JS-08, bagian "Tanggapan permintaan") | Lihat entri JS-08 |
| A-5 sampai A-10 (Sesi B) | Skrip dan langkah semai, kunci manifest, dan lainnya di `naskah/STATUS.md` | Belum; A-5 bergantung pada JS-05 yang masih menunggu persetujuan Revisi 1. Dijawab di Plan JS-08 (entri JS-08, bagian "Tanggapan permintaan") | Lihat entri JS-08 |

## JS-08 — Kejadian

- Status: **Selesai (13 Nov 2026)**: ZIP Build JS-08 di-push 11 Nov 2026, "Jejak: uji" hijau (termasuk "Semai bank awal" yang pertama), dan percobaan pemilik proyek di lingkungan uji berhasil (bagian "Penutupan JS-08" di bawah). Sebelumnya: **Dibangun dan diuji (11 Nov 2026)**: laporan Lulus dengan catatan AC-24 ([JS-08-hasil.md](tests/JS-08-hasil.md)). Sebelumnya: Disetujui (9 Nov 2026): balasan `Setuju: JS-08`, yaitu saran semua usulan diterima (1a sampai 10a) dan KT-13 dijawab sesuai usulan 7a. Spesifikasi ditulis 9 Nov 2026 ([JS-08-kejadian.md](specs/JS-08-kejadian.md)) bersama perubahan Architecture, Design System, dan PRD; **Spesifikasi disetujui 9 Nov 2026** (balasan `Spesifikasi disetujui: JS-08`) dengan semua saran DRAF, yaitu D-1 sampai D-6 pilihan (a). Build dimulai sesudah JS-05 berstatus Selesai di `naskah/STATUS.md`, dari ZIP repositori terbaru. Direncanakan 9 Nov 2026. Maket dialog diperlihatkan di balasan Gerbang 1 dan tidak disimpan di repositori. Diperiksa sebelum Plan: JS-07 berstatus Selesai dengan laporan Lulus dengan catatan AC-19 (diterima pemilik proyek; pemeriksaan manual di lingkungan uji lancar, 9 Nov 2026). **JS-05 belum Selesai:** `naskah/STATUS.md` masih menulis Revisi 1 menunggu `Spesifikasi disetujui: JS-05`. Karena JS-08 bergantung pada JS-05, Plan dan Specify JS-08 boleh berjalan, tetapi **Build JS-08 menunggu JS-05 Selesai**, seperti Build JS-07 yang menunggu `manifest.ts`. Server tetap memakai paket gratis Cloudflare.
- Memenuhi: JFR-15 (kejadian di titik per zona, diacak sekali per ruang dan sama untuk semua pemain; penanda "!" saat tampak di layar; periksa bila cukup dekat), JFR-16 (dialog dua langkah dan kartu dampak), JFR-17 (pilih lalu kunci dengan tombol "Kunci jawaban" atau `Enter`), JFR-18 (sekali per pemain, jawaban pertama yang dihitung, tanda ✓ di peta), JFR-19 (skor dihitung server: 40, 60, 25, dan 0), JFR-20 (peringkat; setiap pemain melihat skor dan peringkatnya sendiri), JFR-21 (urutan pilihan diacak per pemain), dan JFR-22 (jam ronde tetap berjalan selama dialog, tanpa batas waktu per kejadian). Ditambah bagian kejadian JFR-11 (penanda kejadian yang sudah terlihat di peta mini dan peta besar; lapisannya disiapkan JS-07), PRD 8.3 (termasuk dua titik aktif di ruang lebih dari 50 pemain, keputusan Gerbang 1 JS-03 usulan 11a) dan 8.4, Design System 3.3–3.5, 9, 10, 11, dan 13, Architecture 6.3, 6.9, 8.3, 8.4, dan 8.6, serta Permintaan A-5, A-6, dan A-9 Sesi B.
- Bergantung pada: JS-07 (Selesai, 9 Nov 2026) dan JS-05 (Sesi B; Revisi 1 belum disetujui, jadi Build menunggu). **JS-05 Selesai 10 Nov 2026 (A-11), jadi Build dimulai.** Bank awal juga harus disemai di D1 lokal dan D1 lingkungan uji (usulan 2, Permintaan A-5).
- File yang dibuat/diubah (rencana; dipastikan di Specify):
  - Diubah, inti: `inti/versi.ts` (`PROTOKOL_VERSI` 2, usulan 3), `inti/protokol.ts` (`setTokoh` di `kejadian_terlihat`; unsur `dialog` di butir `dunia`), `inti/aturan.ts` (`tempatkanKejadian` dengan satu atau dua titik per kejadian, usulan 5), `inti/tipe.ts` (salinan kejadian di ruang), dan ujinya.
  - Baru, server: `src/ruang/kejadian-ruang.ts` (logika murni: penempatan, keterlihatan, urutan dan id pilihan per pemain, kunci sekali, poin, peringkat, dan isi pesan) dan `src/db/konten.ts` (membaca paket beserta teks rujukannya dari D1).
  - Diubah, server: `src/ruang/inti-ruang.ts` (`periksa`, `kunci_1`, `kunci_2`, `tutup_dialog`, `kejadian_terlihat` di putaran, `pribadi`, `selesai`, dan sambung ulang), `src/ruang/RuangJejak.ts` (tabel `kejadian` dan `jawaban` di SQLite ruang, isi kejadian saat inisialisasi, pemulihan), `src/api/ruang.ts` (ruang coba memuat Paket inti 16), dan `src/db/ruang.ts` (kiriman `jawaban` dan skor peserta).
  - Baru, klien: `bersama/BingkaiPiksel.tsx`, `bersama/TombolPilihan.tsx`, `bersama/DialogKejadian.tsx`, dan `bersama/KartuDampak.tsx` (dipakai lagi pratinjau konsol di JS-12), `pemain/TombolPeriksa.tsx`, dan `pemain/dunia/kejadian.ts` (titik yang terlihat, status, dan tokoh di klien).
  - Diubah, klien: `pemain/dunia/penggambar.ts` (penanda, tokoh dan properti kejadian, gelembung "…"), `aset.ts`, `mesin.ts`, `pemainLain.ts` (tanda dialog), `pemain/jaringan.ts`, `LayarDunia.tsx` (tombol Periksa, ajakan `E`, dialog, kelompok histogram 100 ms), `BilahAtas.tsx` (skor dan peringkat), `PetaMini.tsx` dan `PetaBesar.tsx` (penanda kejadian), `LayarRonde.tsx` (skor dan peringkat akhir), `teks.ts`, dan `styles/jejak.css`.
  - Uji: `__tests__/inti/` (protokol v2 dan penempatan dua titik), `__tests__/ruang/kejadian-ruang.test.ts` dan `inti-ruang.test.ts`, `__tests__/dunia/` (penanda dan tokoh), uji komponen dialog, `server/jejak-setara/uji/kejadian.uji-server.ts`, `e2e/jejak-setara/kejadian.uji.ts`, ambang baru uji kinerja di `dunia.uji.ts` (usulan 10), dan `scripts/jejak-setara/simulasi-beban.mjs` (bot memeriksa dan menjawab). `sim:beban` wajib, karena JS-08 mengubah protokol dan inti ruang.
  - Konfigurasi milik Sesi A (Permintaan A-5): `package.json` (hanya skrip `db:semai:lokal`; dependensi dan lockfile tidak berubah), `.github/workflows/jejak-uji.yml` (langkah "Semai bank awal" di job "Deploy uji"), dan `scripts/jejak-setara/server-lokal.mjs` (semai sesudah migrasi untuk uji lokal).
  - Dokumen: `specs/JS-08-kejadian.md` (Specify), `tests/JS-08-hasil.md` dan tangkapan layar (Test); Architecture 3, 5.3, 6.3, 6.5, 7, 8.3, 8.6, dan 9; Design System 3.3 dan 3.5 sesuai pilihan usulan 6 dan 8; PRD 20 dan 21 (KT-13); dan dokumen ini.
  - Tidak disentuh: kode dan dokumen Sehari Setara, galeri, `deploy-pages.yml`, `server/jejak-setara/wrangler.jsonc`, migrasi D1, berkas Sesi B (`naskah/`, `inti/konten/`, `seed/`, `semai.mjs`, dan uji `bank-` serta `naskah-`), dan berkas Sesi C (aset, `manifest.ts`, dan peta).
- Migrasi D1: tidak ada. Tabel `jawaban` dan `peserta` serta kolom `ruang.paket_id` sudah ada di `0001_awal.sql`.
- Pesan protokol baru/berubah: bila usulan 3a dipilih, `PROTOKOL_VERSI` naik dari 1 ke 2: `kejadian_terlihat` mendapat `setTokoh`, dan setiap butir `dunia` mendapat unsur keenam `dialog`. Pesan v1 yang mulai dipakai: `periksa`, `kunci_1`, `kunci_2`, dan `tutup_dialog` dari pemain; `kejadian_terlihat`, `kejadian_terbuka`, `hasil_1`, `hasil_2`, `pribadi`, dan `selesai` (tanpa rekap, usulan 8) dari server. Membuka lagi kejadian yang Langkah 1-nya sudah dikunci (KT-13) memakai `kejadian_terbuka` dengan `langkah` 2 yang diikuti ulangan `hasil_1`, tanpa pesan baru. Tab dengan halaman lama mendapat "Ada pembaruan. Muat ulang halaman." (JS-03).
- Aset yang dibutuhkan, semuanya Disetujui dan sudah ada di `manifest.ts`: `tanda_kejadian`, `tanda_dibuka`, dan `tanda_selesai` (T-01 sampai T-03); `ikon_mini_kejadian` dan `ikon_mini_selesai` (I-14); `ikon_zona_1` sampai `ikon_zona_8` untuk kepala dialog; ikon emosi hati, tanda tanya, tetes keringat, dan tanda seru untuk pita umpan balik dan kepala kartu dampak, seperti Sehari Setara; `ikon_bintang` untuk skor; serta 26 strip tokoh dan 11 objek properti dari `setTokoh` bank awal. Tidak ada aset baru.
- Hasil percobaan risiko (9 Nov 2026, di luar repositori; ZIP repositori 9 Nov 2026 dengan dependensi terpasang; Chromium 153 tanpa GPU, mesin agen 1 vCPU):
  - **Garis dasar.** Perintah resmi sama dengan uji ulang pemilik proyek: `content:check:jejak` 254 uji, `test:jejak` 703, `test:jejak:server` 19, `build:jejak` berhasil (layar pemain 117,6 KB gzip: `pemain` 52,7 KB, potongan bersama 61,9 KB, CSS 3,0 KB; Worker 40,4 KB gzip), dan `build:pages` 178 berkas.
  - **Aset dan titik.** Ke-37 kunci `setTokoh` bank awal ada di `manifest.ts`, dan semua penanda serta ikon di atas berstatus Disetujui. Peta punya 12 titik di setiap zona, jadi 16 kejadian memakai 2 titik per zona (satu titik per kejadian) atau 4 (dua titik).
  - **Isi kejadian dari D1 (usulan 2, A-5).** Sesudah migrasi lokal, `node scripts/jejak-setara/semai.mjs --jalankan -- --local --persist-to <folder>` menjalankan 73 perintah dalam 1,4 detik, dan semai kedua juga lulus tanpa mengubah apa pun. Kueri Paket inti 16 (paket, isi paket, kejadian, lalu versi `kerja`) mengembalikan 16 baris berurutan dengan `isi_json` total 41.278 karakter (terpanjang 2.716), dan id versi K-01 sama dengan P-40 JS-05. Satu ruang menyalin sekitar 45 KB isi ke Durable Object saat dibuat.
  - **Hitungan server di Node.** Penempatan 16 kejadian dengan dua titik: 0,011 ms; jarak dua titik satu kejadian paling dekat 6,1 ubin dan median 22,4 ubin (1.000 benih). Pemeriksaan keterlihatan 100 pemain × 32 titik per putaran 100 ms: 0,047 ms. Peringkat 100 pemain: 0,009 ms. Urutan dan id pilihan per `periksa`: 2,5 mikrodetik. Semuanya jauh di bawah CPU 10 ms per peristiwa paket gratis.
  - **Ukuran pesan dari bank awal.** Terbesar: `kejadian_terbuka` 918 B, `hasil_1` 813 B, `hasil_2` 669 B, `kejadian_terlihat` dengan `setTokoh` 177 B, dan `pribadi` 180–498 B. Semua pesan v1 dari ke-16 kejadian lolos skema `protokol.ts`. Unsur `dialog` menambah 5 B per butir `dunia`.
  - **Lalu lintas dan kuota (perkiraan, dipastikan `sim:beban`).** Per pemain per 15 menit: sekitar 50 KB untuk 16 kejadian, sekitar 6 KB `kejadian_terlihat`, dan paling banyak sekitar 0,22 MB `pribadi` bila peringkat berubah setiap 2 detik (usulan 8). Bersama angka ronde JS-07 (1,54–1,6 MB), totalnya tetap di bawah 3 MB. Pesan masuk bertambah paling banyak sekitar 70 per pemain per ronde, dibanding sekitar 5.700 `gerak`, jadi kuota permintaan Durable Object hampir tidak berubah. Tulisan SQLite ruang sekitar 5.000–9.000 baris dan tulisan D1 sekitar 5.000 baris (termasuk indeks) per sesi 40 pemain, di bawah 100.000 per hari.
  - **Kinerja menggambar.** Uji sementara di ukuran HP (731 × 411, r 2,625) dengan 40 bot berjalan, lalu 52 bot sebagai pengganti kasus terburuk penanda, tokoh, dan properti kejadian yang tampak bersamaan. CPU normal: 61 dan 60 fps, kode gambar p95 ≤ 3 ms dan ≤ 2 ms, bingkai terlama ≤ 16 ms dan ≤ 8 ms. CPU 6×: lobi 16,8 dan 15,6 fps (p95 ≤ 12 ms, terlama ≤ 25 ms); berjalan melintasi peta 17,1 dan 16,6 fps (p95 ≤ 25 ms, terlama ≤ 50 ms, tanpa bingkai 50 ms ke atas). Tambahan 12 sprite menurunkan kecepatan bingkai sekitar 3–7% tanpa menggeser kelompok p95. Dengan kode yang sama, Test JS-07 mengukur p95 ≤ 12 ms dan 23,6 fps saat berjalan: angka CPU 6× di mesin agen tanpa GPU berubah-ubah antarsesi (usulan 10).
  - **Maket dialog.** Dialog Design System 3.5 dengan huruf Design System 5 (HP: judul 13 px, situasi 17 px, pilihan 16 px; laptop 16, 20, dan 18 px), isi ke-16 kejadian, dan bilah atas yang tetap tampil. HP 731 × 411: satu tampilan tidak pernah muat; Langkah 1 kelebihan 59 px (median) sampai 82 px, umpan balik 190–213 px, Langkah 2 93–116 px, dan kartu dampak muat 10 dari 16 (kelebihan paling banyak 46 px). Laptop 1024 × 768 (dunia 960 × 540): Langkah 1 kelebihan 37–61 px, umpan balik 197–224 px, Langkah 2 42–69 px, dan kartu muat. Laptop 1280 × 720: keempat tampilan muat 16 dari 16. Tata letak ringkas usulan 6a: keempat tampilan muat 16 dari 16 di HP dan di 1024 × 768.
  - **Galeri.** `build:pages` sesudah semua perubahan dokumen Plan ini: 178 berkas, identik byte dengan garis dasar.
- Usulan:
  1. **Batas JS-08.** — (a, saran) satu fitur L. Backlog memperkirakan M, tetapi JS-08 kini juga mencakup perubahan protokol, isi ruang coba, semai, dan dua titik aktif. Isinya: penempatan kejadian; keterlihatan dan penanda di dunia, peta mini, dan peta besar; tokoh dan properti di titik kejadian; tombol Periksa dan ajakan `E`; dialog dua langkah dengan kunci jawaban; kartu dampak dan angka poin; skor dan peringkat pribadi; skor dan peringkat akhir di layar "Ronde selesai"; jawaban di Durable Object dan D1; ruang coba yang memuat Paket inti 16; dan semai bank awal di D1 lokal dan uji. Tidak termasuk: Petunjuk dan tombolnya, Kompas, tombol skill, dan kotak bantuan (JS-09); papan 10 besar, kemajuan kelas, dan pembahasan (JS-10); rekap berisi daftar kejadian (JS-11); pratinjau konsol (JS-12); serta suara (JS-14). (b) Dipecah dua: JS-08a (protokol, server, isi ruang coba, dan semai, diuji dengan bot) dan JS-08b (layar pemain). Setiap bagian lebih kecil, tetapi menambah dua gerbang, dan JS-08a belum bisa dicoba pemilik proyek di HP.
  2. **Isi kejadian di ruang coba (Permintaan A-5 dan A-9).** Akun guru (JS-04) dan bank di konsol (JS-12) belum ada, dan semua rujukan bank awal masih `belum`, jadi belum ada kejadian yang terbit. — (a, saran) ruang coba adalah ruang uji (`uji` bernilai benar), yang menurut Architecture 7 dan JFR-47 boleh memakai kejadian yang belum terbit. Saat dibuat, ruang coba membaca Paket inti 16 dari D1 lingkungannya dengan versi `kerja` setiap kejadian, mengisi `ruang.paket_id`, lalu menyalin isi dan teks rujukannya ke Durable Object. Bila bank awal belum disemai, ruang tetap dibuat tanpa kejadian, dan ringkasan alur kerja "Jejak: ruang coba" menulis "Bank awal belum disemai." Semai lokal menjadi skrip `db:semai:lokal` dan ikut skrip server uji, sedangkan semai lingkungan uji menjadi langkah "Semai bank awal" di job "Deploy uji" sesudah migrasi. Ruang kelas sungguhan (JS-10) tetap hanya memakai versi terbit. (b) Bank awal dibundel ke Worker: tanpa semai, tetapi Worker bertambah sekitar 13 KB gzip, jawaban tidak punya `kejadian_versi_id` di D1, dan menyimpang dari JA-10. (c) Menunggu JS-12: JS-08 tidak bisa dicoba di lingkungan uji.
  3. **Protokol versi 2.** Protokol v1 belum bisa mengirim tokoh kejadian sebelum dialog dibuka, dan belum bisa menandai pemain lain yang sedang membuka dialog (gelembung "…", PRD 8.3). — (a, saran) `PROTOKOL_VERSI` naik ke 2 dengan dua perubahan kecil: `kejadian_terlihat` membawa `setTokoh`, dan setiap butir `dunia` membawa unsur keenam `dialog`. Tab dengan halaman lama ditolak dengan "Ada pembaruan. Muat ulang halaman." Gelembung hanya tampil pada pemain yang ada di layar, dan titik kejadian dalam jangkauan periksanya hampir selalu ikut tampak, jadi gelembung tidak membuka letak kejadian. (b) Tetap versi 1: tokoh baru muncul sesudah dialog pertama kali dibuka, dan gelembung hanya ada di avatar sendiri. (c) Dua pesan baru (`isi_peta` di awal ronde dan `dialog_pemain`): lebih banyak pesan, dan daftar semua kejadian terkirim sebelum terlihat.
  4. **Tokoh dan properti di titik kejadian.** `setTokoh` berisi 1–4 kunci. Properti berjejak 1 × 1 sampai 3 × 1 ubin (bangku antrean), ditambah tiang kamera 1 × 2. — (a, saran) tata letak otomatis menurut urutan kunci di ruang kosong 3 × 3 sekitar titik (dijamin uji peta JS-06): properti di baris atas titik, tokoh di kiri dan kanan titik lalu di baris atas, sehingga ubin titik dan baris di bawahnya tetap kosong untuk pemain. Tokoh diam 2 bingkai menghadap bawah. Semuanya **bisa dilewati** (tidak masuk grid tabrakan), sama seperti pemain saling tembus, dan tetap ada sesudah kejadian selesai. Aturan tata letaknya dirinci di Specify. (b) Tata letak per kejadian ditulis Sesi B di bank (`tataLetak`): paling rapi, tetapi mengubah `IsiKejadian`, skema JS-05, dan penyunting JS-12. (c) Hanya penanda, tanpa tokoh: paling sederhana, tetapi kampung terasa kosong, padahal JS-06 sudah menyiapkan ruang 3 × 3 untuk tokoh.
  5. **Dua titik aktif di ruang lebih dari 50 pemain** (disetujui di Gerbang 1 JS-03, usulan 11a; rinciannya di sini). — (a, saran) `tempatkanKejadian` memberi setiap kejadian dua titik berbeda di zonanya bila batas pemain lebih dari 50, dan satu titik untuk ruang sampai 50, dengan pengacakan berbenih yang sama bagi semua pemain. Setiap titik terlihat sendiri-sendiri, sehingga peta mini bisa menampilkan keduanya. `periksa` diterima di titik mana pun, jawaban tetap sekali per pemain, dan sesudah selesai kedua penanda berganti ✓. Kompas (JS-09) memakai titik terdekat. (b) Satu titik untuk semua ukuran ruang: lebih sederhana, tetapi berlawanan dengan keputusan 11a, dan pemain menumpuk di ruang 100 pemain.
  6. **Dialog di HP dan laptop berlayar kecil.** Maket menunjukkan satu tampilan Design System 3.5 tidak muat di HP, juga di laptop yang dunianya 960 × 540 (1024 × 768, atau 1366 × 768 dengan bilah peramban), sehingga pilihan C dan D atau tombol "Lanjut" tersembunyi di bawah. — (a, saran) **tampilan ringkas** bila tinggi area dialog kurang dari 560 px CSS. Kepala dan kaki dialog tetap. Langkah 1 dibagi dua tampilan: situasi dan pertanyaan dengan tombol "Lihat pilihan", lalu pertanyaan dan keempat pilihan dengan tombol "Situasi" untuk membaca ulang. Umpan balik hanya menampilkan pita, pilihanmu, dan jawaban tepat. Langkah 2 menampilkan pertanyaan dan ketiga pilihan, juga dengan tombol "Situasi". Kartu dampak boleh digulir, dengan tombol "Lanjut menjelajah" tetap terlihat. Bilah atas tetap tampil agar sisa waktu terlihat (JFR-22). Layar yang lebih tinggi memakai satu tampilan seperti Design System, dan Design System 3.5 mendapat satu butir tentang tampilan ringkas. (b) Satu tampilan di semua layar, dengan isi yang bisa digulir dan tanda "Gulir untuk melihat semua pilihan": paling dekat dengan Design System, tetapi siswa bisa mengunci jawaban sebelum melihat semua pilihan. (c) Huruf diperkecil di HP: menyalahi skala huruf Design System 5 dan menurunkan keterbacaan.
  7. **Langkah 2 sesudah dialog ditutup (KT-13).** — (a, saran, sesuai saran PRD) jawaban Langkah 1 yang sudah dikunci tersimpan. Bila dialog ditutup, pemeriksaan berikutnya langsung membuka Langkah 2 tanpa pengurangan skor, dan penanda tetap "!" sampai Langkah 2 dikunci. Poin Langkah 1 masuk saat dikunci, jadi tetap dihitung walaupun ronde berakhir sebelum Langkah 2. (b) Dialog tidak bisa ditutup sesudah Langkah 1 dikunci: tidak ada kejadian setengah jadi, tetapi pemain bisa tertahan lama di satu dialog. (c) Menutup dialog sesudah Langkah 1 berarti Langkah 2 tidak dijawab (0 poin): tegas, tetapi menghukum sentuhan tak sengaja.
  8. **Skor dan peringkat pribadi.** — (a, saran) bilah atas menampilkan ikon bintang, skor, dan "#n" (Design System 3.3). Selama skor pemain masih 0, peringkat tampil "#–", karena di antara skor 0 peringkat hanya ditentukan urutan bergabung (PRD 8.4) dan bisa menyesatkan, misalnya "#1" padahal belum menjawab. `pribadi` dikirim langsung sesudah jawaban pemain itu sendiri, sedangkan perubahan peringkat karena pemain lain dikirim paling sering sekali per 2 detik. Angka "+60" melayang sesudah Langkah 2 (langsung tanpa gerak bila kurangi gerak), dan hanya perubahan skor sendiri yang diumumkan ke pembaca layar. Layar "Ronde selesai" menampilkan skor dan peringkat akhir dari pesan `selesai`; rekap berisi daftar kejadian tetap di JS-11. (b) Peringkat selalu tampil sejak awal, termasuk saat skor 0. (c) Peringkat hanya tampil di akhir ronde: lebih menenangkan bagi pemain yang tertinggal, tetapi mengubah JFR-20.
  9. **Jawaban di Durable Object dan D1.** — (a, saran) setiap pembukaan dan kunci ditulis ke tabel `jawaban` SQLite ruang, termasuk urutan pilihan pemain, lalu dikirim ke tabel `jawaban` D1 bersama skor peserta lewat antrean kiriman JS-03, dengan satu baris antrean per jawaban yang diperbarui di tempat. Skor dihitung ulang dari `jawaban` saat ruang dipulihkan, jadi baris pemain tidak ditulis di setiap perubahan skor. Data ini dipakai hasil per ruang (JS-11) dan statistik (JS-13). (b) Jawaban hanya di Durable Object, dan kiriman ke D1 di JS-11: JS-08 lebih kecil, tetapi ruang coba di lingkungan uji belum menghasilkan data untuk membangun JS-11 dan JS-13.
  10. **Ambang kinerja otomatis (AC-19, dari Test JS-07).** Dengan kode yang sama, p95 pada CPU 6× berbeda dua kelompok antarsesi agen (≤ 12 ms di Test JS-07, ≤ 25 ms di Plan ini), karena Chromium tanpa GPU menggambar dengan CPU di mesin 1 vCPU yang juga menjalankan server dan bot. — (a, saran) ambang per kelompok bingkai dari histogram `data-histogram`, dengan kelompok baru 100 ms: (1) CPU normal, 40 pemain berjalan, ukuran HP: p95 ≤ 4 ms, bingkai terlama ≤ 25 ms, dan sedikitnya 50 bingkai per detik; (2) CPU 6× saat lobi penuh, berjalan, dan ganti masa: p95 ≤ 50 ms, bingkai 50 ms ke atas paling banyak 1%, dan tanpa bingkai 100 ms ke atas; (3) angka setiap kelompok dicatat di laporan dan dibandingkan dengan laporan fitur sebelumnya, dan kenaikan dua kelompok atau lebih menjadi temuan. Uji kinerja JS-07 di `dunia.uji.ts` ikut memakai ambang ini, sehingga `test:e2e:jejak` kembali hijau. Penentu tetap pemeriksaan manual ≥ 30 fps di HP Android kelas bawah; untuk memudahkannya, layar pemain menampilkan angka fps kecil bila alamat diakhiri `#fps`. (b) Ambang relatif terhadap pengukuran tanpa bot di uji yang sama: tidak bergantung pada kecepatan mesin, tetapi angka 1–3 ms mudah berayun dan kelompok histogram terlalu kasar. (c) Tetap p95 ≤ 4 ms pada CPU 6× seperti spesifikasi JS-07: tidak pernah tercapai di lingkungan agen, sehingga uji itu selalu merah.
- Keputusan terbuka yang perlu dijawab: KT-13 (usulan 7). Tidak ada KT lain dari PRD 20 yang dibutuhkan JS-08; KT-06 (domain sendiri) tetap untuk sebelum uji coba kelas.
- Dependensi baru: tidak ada. Semua dari paket yang sudah terpasang: `react`, `zod`, `vitest`, `@playwright/test`, `wrangler`, dan `@cloudflare/vite-plugin`.
- Risiko:
  - JS-05 belum Selesai, jadi Build menunggu. Semai hanya berlaku sekali per basis data, sehingga bank yang masih bisa berubah tidak boleh disemai ke D1 lingkungan uji. Karena itu langkah semai di alur kerja baru dibuat di Build, sesudah JS-05 Selesai.
  - Semai pertama ke D1 lingkungan uji berjalan lewat alur kerja dan tidak dicoba agen (aturan wajib 15; P-34 JS-05). Percobaan lokal lulus. Bila gagal, job "Deploy uji" merah dengan pesan `wrangler`, dan semai aman diulang.
  - Protokol versi 2 membuat tab lama diminta memuat ulang. Saat ini hanya perangkat percobaan pemilik proyek yang terdampak.
  - Keterbacaan dialog di HP sungguhan baru dinilai di lingkungan uji. Maket sudah memakai ukuran huruf Design System dan isi bank yang sebenarnya.
  - Angka kinerja berasal dari Chromium tanpa GPU. Uji di HP Android kelas bawah menunggu uji coba kelas (laporan JS-07).
  - Kuota paket gratis: percobaan di lingkungan uji tetap 1–3 perangkat (aturan wajib 16).
  - Bank awal di repositori publik bisa dibaca siswa (risiko yang sudah diterima, PRD 18). JS-08 tetap tidak mengirim kunci jawaban sebelum pemain mengunci (JA-05).
  - Galeri: setiap ZIP dicek dengan `build:pages`, dan ke-178 berkas harus identik.
- Ukuran: L

### Tanggapan permintaan Sesi B dan C (Plan JS-08, 9 Nov 2026)

Dibaca dari `naskah/STATUS.md` dan `Daftar_Aset.md` di ZIP 9 Nov 2026. Permintaan yang isinya sudah disetujui pemilik proyek (A-7, A-8, A-10, dan sisa C-8) langsung diterapkan di ZIP Gerbang 1 ini. A-5 berupa perubahan skrip dan alur kerja, jadi dikerjakan di Build JS-08.

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| A-1 sampai A-4 | Tokoh baru di Design System 8 dan PRD 15; teks dan tambahan rujukan di PRD 10 | Sudah diterapkan 7 Nov 2026 di `JS-03-dokumen-bc.zip` (entri JS-03) | Tidak ada; Sesi B bisa mengubah statusnya menjadi Diterapkan |
| A-5 | Skrip `db:semai:lokal` dan langkah semai di alur kerja | Setuju (usulan 2). Perintah lokalnya dicoba di Plan ini dan lulus: 73 perintah dalam 1,4 detik, aman diulang | Build JS-08, sesudah JS-05 Selesai: skrip `db:semai:lokal` di `package.json`, semai sesudah migrasi di `scripts/jejak-setara/server-lokal.mjs` (uji ujung ke ujung), dan langkah "Semai bank awal" di job "Deploy uji" sesudah "Migrasi D1 uji" dengan syarat yang sama. Langkah produksi ditambahkan saat `jejak-produksi.yml` dibuat menjelang rilis (catatan di atas). Binding `DB` dan nama lingkungan tidak berubah |
| A-6 | Pencarian tokoh dan properti dengan kunci nama berkas | Sudah dipenuhi `manifest.ts` (usulan 11a JS-07): `npc_…` ke `NPC`, `obj_…` ke `OBJEK` tanpa awalan. Ke-37 kunci bank awal ada (diperiksa di Plan ini) | Tidak ada. Sesi B menambah pemeriksaan ke manifest di uji `bank-aset` (catatan JS-05 di `STATUS.md`) |
| A-7 | Architecture 3, 5.4, 10.6, dan 17 sesuai spesifikasi JS-05 | Setuju untuk bagian yang disetujui di Gerbang 2 JS-05: batas D-5, semai sekali per basis data, dan pengecualian SQL semai. `kontrak-d1.sql` tidak dicatat karena dihapus Revisi 1, dan id UUID versi 5 dicatat sesudah Revisi 1 disetujui | Diterapkan di ZIP ini: Architecture 3, 5.4, 10.6, dan 17 |
| A-8 | PRD: KT-10 dan aturan latar | Setuju; keduanya sudah diputuskan pemilik proyek 7 Nov 2026 | Diterapkan di ZIP ini: PRD 10 ("Aturan menulis kejadian"), 20 (KT-10), dan 21 |
| A-9 | Uji kejadian dengan ruang uji atau data uji | Setuju: ruang coba adalah ruang uji dan memakai versi `kerja` Paket inti 16 (usulan 2). Untuk JS-10, aturan yang sama berlaku sampai rujukan diverifikasi | Catatan untuk Plan JS-10 di atas |
| A-10 | Status JS-05 di `PLAN.md` | Setuju. `STATUS.md` masih menulis Revisi 1 menunggu `Spesifikasi disetujui: JS-05`, jadi baris JS-05 belum Selesai. Uji konten dengan Vitest sungguhan lulus di Plan ini (254 uji) | Diterapkan di ZIP ini: tabel status di atas |
| C-8 (sisa, Sesi C) | PRD JFR-01, 8.3, 12, dan 21 masih menulis paling banyak 50 pemain | Setuju; keputusannya sudah diambil di Gerbang 1 JS-03 (usulan 11a) | Diterapkan di ZIP ini: PRD JFR-01, 8.3, 12, dan 21. Sesi C bisa mengubah statusnya menjadi Diterapkan |

**Temuan untuk Sesi B dan pemilik proyek.** Kode Revisi 1 JS-05 sudah ada di `main` (`semai.mjs` memuat `DASAR_ID`, dan uji `bank-semai` lulus), tetapi `server/jejak-setara/seed/kontrak-d1.sql`, yang dihapus Revisi 1, masih ada, karena menyalin isi ZIP tidak menghapus berkas. Berkas itu tidak dipakai kode apa pun. Pemilik proyek menghapusnya sekali lewat File Explorer, sebaiknya saat menutup JS-05.

### Hasil Build dan Test JS-08 (11 Nov 2026)

- Dibangun dari ZIP `main` 10 Nov 2026 dan diuji di lingkungan agen. Laporan: [tests/JS-08-hasil.md](tests/JS-08-hasil.md), **Lulus dengan catatan AC-24**. Tangkapan layar: [tests/JS-08/](tests/JS-08/).
- Perintah resmi: `content:check:jejak` 254 uji; `test:jejak` 38 berkas, 766 uji (garis dasar 705); `test:jejak:server` 24 uji (19 lama dan 5 baru); `test:e2e:jejak` 28 uji (4 baru, termasuk ambang kinerja P-69 di keempat keadaan); `sim:beban` 1 × 50 dan 1 × 100 bot yang menjawab, tanpa pesan ditolak; `build:jejak` berhasil (layar pemain 126,6 KB gzip, naik 9,0 KB); `build:pages` 178 berkas identik; `tsc` dan ESLint 0 galat. Lockfile dan dependensi tidak berubah.
- Keputusan pemilik proyek selama Build: `bank-protokol.test.ts` (Sesi B) memakai amplop versi 1 secara tertulis, sehingga 17 ujinya merah sesudah protokol naik ke versi 2 (P-64), padahal AC-24 meminta berkas Sesi B tidak diubah. Sesi A menyarankan (a) mengganti hanya angka versi itu dengan `PROTOKOL_VERSI`; pemilik proyek menjawab "Lanjutkan" (sama seperti di JS-07).
- Berkas di luar daftar spesifikasi: `server/jejak-setara/src/ruang/antrean.ts` (SQL antrean dipisah agar teruji dengan `node:sqlite`), `__tests__/ruang/bankUji.ts` dan `__tests__/ruang/inti-ruang-kejadian.test.ts` (uji inti ruang JS-08 dipisah dari uji JS-03), `.github/workflows/jejak-kendali-coba.yml` (pesan versi 2; tanpa itu ronde ruang coba tidak bisa dimulai), serta uji lama yang menulis versi 1 atau butir `dunia` lima unsur.
- Sesudah push (11 Nov 2026): "Jejak: uji" merah di mesin GitHub pada satu uji server (pemulihan sesudah server dimatikan), karena uji mematikan server sebelum ruang sempat menyimpan posisi pemain saat sambungan putus. Kode JS-08 tidak berubah; uji menunggu 300 ms dan memindahkan pemain lagi sebelum memeriksa (laporan, bagian "Perbaikan uji sesudah push").
- Temuan dan perbaikan: layar tidak berganti ke "Ronde selesai" bila ronde berakhir saat HP terputus (sudah ada sejak JS-03, diperbaiki dan diuji); dialog semula tertahan lebar 560 px gaya panel HTML (diperbaiki: lembar penuh dan panel 70%); bot `sim:beban` mula-mula tidak pernah memeriksa karena jalur ke titik dihitung ulang tanpa henti (diperbaiki di skrip).

### Tanggapan permintaan (Build JS-08, 11 Nov 2026)

Dibaca dari `naskah/STATUS.md` di ZIP `main` 10 Nov 2026.

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| A-5 | Skrip `db:semai:lokal` dan langkah semai di alur kerja | Selesai | `package.json` (skrip `db:semai:lokal`), `scripts/jejak-setara/server-lokal.mjs` (semai sesudah migrasi; `--tanpa-semai` untuk uji ruang tanpa kejadian), dan `.github/workflows/jejak-uji.yml` (langkah "Semai bank awal" sesudah "Migrasi D1 uji"). Semai pertama ke D1 uji berjalan saat ZIP ini di-push. Langkah produksi tetap di catatan rilis di atas. Sesi B bisa mengubah statusnya menjadi Diterapkan |
| A-9 | Uji kejadian dengan ruang uji atau data uji | Dipakai: ruang coba adalah ruang uji dan memuat versi `kerja` Paket inti 16; uji lokal memakai ruang coba yang sama, dan kartu dampak di ruang uji menulis catatan rujukan (D-4) | Tidak ada perubahan baru |
| A-11 | `PLAN.md` dan Architecture sesudah JS-05 Selesai | Setuju | (1) Baris JS-05 di tabel status, sesuai kalimat permintaan. (2) Entri JS-08 dan catatan "Build JS-08": JS-05 Selesai; `kontrak-d1.sql` ternyata masih ada di `main`, jadi dihapus lewat langkah tersendiri di serah terima Build JS-08. (3) Architecture 10.6: id bank awal berupa UUID versi 5 tetap dari `DASAR_ID`. Sesi B bisa mengubah statusnya menjadi Diterapkan |

### Penutupan JS-08 (13 Nov 2026)

Dikerjakan dalam mode folder lokal (AGENTS 11.5). Sambungan ke folder pemilik proyek terputus di awal sesi, jadi Sesi A bekerja dari salinan `main` di GitHub (commit `bec0fe0`, sama dengan folder pemilik proyek yang sudah di-Pull dan tab Changes-nya kosong), sesuai pilihan pemilik proyek "Tunggu sambungan pulih". Alat penghubung ke laptop tetap gagal dimuat di sesi itu, jadi hasilnya diserahkan sebagai satu ZIP, sebagai pengecualian sekali atas pilihan pemilik proyek.

- **Lingkungan uji.** "Jejak: uji" untuk push 11 Nov 2026 pukul 22.02 hijau, termasuk "Semai bank awal" yang pertama, dan `/api/sehat` menjawab `{"ok":true,"protokol":2,"lingkungan":"uji"}`.
- **Percobaan pemilik proyek** dengan HP iQOO 15R: bergabung dari HP, menemukan penanda kejadian dan membuka dialog, Langkah 1, Langkah 2, kartu dampak, serta skor dan peringkat, semuanya berhasil, tanpa catatan lain. iQOO 15R bukan HP kelas bawah, jadi uji ≥ 30 fps di HP Android kelas bawah tetap saat uji coba kelas (laporan JS-07 dan JS-08 sudah dilengkapi).
- **Uji ulang pemilik proyek (12 Nov 2026):** `content:check:jejak` 254/254, `test:jejak` 766/766, `build:jejak` berhasil, dan `test:jejak:server` 24/24 dalam 3 dari 4 percobaan.
- **Uji server yang kadang gagal** (kelompok "periksa, dua langkah, skor, dan kiriman D1"): uji mengosongkan daftar pesan lalu menunggu `kejadian_terlihat` K-02, padahal pesan itu dikirim sekali per titik dan sudah datang bila titik K-02 tampak dari titik K-01 (7 dari 132 pasangan titik zona 1, sekitar 5% per jalan). Diperbaiki hanya di berkas uji (`uji/bantuan.ts` dan `uji/kejadian.uji-server.ts`); kode game tidak berubah. Sesudahnya `test:jejak:server` lulus 6 kali berturut-turut. Rinciannya di laporan JS-08, bagian "Perbaikan uji server yang kadang gagal".
- **Uji ujung ke ujung yang kadang gagal**, ditemukan saat pemeriksaan ulang: uji laptop kejadian dan uji kinerja menganggap hanya 4 tokoh K-13 yang tampak, padahal pada sekitar 17% ruang titik kejadian lain (paling sering K-14) ikut tampak. Berkas uji baru `e2e/jejak-setara/ruang-kejadian.ts` memilih ruang yang titik K-13-nya tidak berdekatan dengan titik lain. Sesudahnya uji laptop lulus 5 kali berturut-turut dan `test:e2e:jejak` 28 dari 28. Perintah lain: `content:check:jejak` 254, `test:jejak` 766, `build:jejak` berhasil (sama dengan `main` kecuali jalur folder di `wrangler.json` hasil build), `build:pages` 178 berkas identik, serta `tsc` dan ESLint 0 galat.
- **Temuan:** `server/jejak-setara/seed/kontrak-d1.sql` masih ada di `main` per 13 Nov 2026, walaupun serah terima Build JS-08 memuat langkah penghapusannya. Berkas itu tetap tidak dipakai kode mana pun. Penghapusannya kembali diusulkan sebagai langkah tersendiri di serah terima penutupan ini.
- **AGENTS 0.4:** mode folder lokal (aplikasi Claude desktop) ditambahkan di AGENTS bagian 11.5, berdampingan dengan mode ZIP.

## JS-04 — Akun dan autentikasi

- Status: **Selesai (14 Nov 2026)**: AC-20 ditutup dengan kriteria yang diperjelas, dan iterasi sandi tetap 4.000 selama paket gratis (keputusan pemilik proyek 14 Nov 2026: `AC-20: a. Iterasi: a.`; bagian "Penutupan JS-04" di bawah). Sebelumnya: **Kembali ke Build untuk AC-20, sudah diperbaiki (penutupan, 14 Nov 2026)**: langkah pemilik proyek di lingkungan uji berhasil tanpa galat, tetapi CPU permintaan dua hash melewati batas, jadi `ITERASI_SANDI` diturunkan ke 4.000. Perbaikan di-push 14 Nov 2026 pukul 12.43 WITA; ukur ulang pertama belum bisa memisahkan permintaan yang masih memakai hash lama, jadi AC-20 menunggu satu percobaan bersih. Percobaan bersih 14 Nov 2026 pukul 13.30 menunjukkan bahwa puncak CPU berasal dari isolat Worker yang baru dimulai, bukan dari hash; penutupan AC-20 menunggu keputusan pemilik proyek (bagian "Penutupan JS-04" di bawah). Sebelumnya: **Dibangun dan diuji (14 Nov 2026)**: spesifikasi disetujui 14 Nov 2026 (`Spesifikasi disetujui: JS-04`) dengan saran D-1a sampai D-4a, lalu dibangun dan diuji di hari yang sama (bagian "Hasil Build dan Test JS-04" di bawah). Riwayat sebelumnya: **Disetujui (14 Nov 2026)**: balasan `Setuju: JS-04`, yaitu saran semua usulan diterima (1a sampai 10a) dan KT-05 dijawab sesuai saran PRD (ya). Spesifikasi ditulis 14 Nov 2026 ([JS-04-akun.md](specs/JS-04-akun.md)) bersama perubahan Architecture, Design System, dan PRD; menunggu `Spesifikasi disetujui: JS-04` beserta pilihan DRAF D-1 sampai D-4. Rincian yang ditetapkan di Specify dan berbeda dari rencana: ganti sandi wajib juga memakai dua hash (memastikan sandi baru berbeda dari sandi sementara), `server-lokal.mjs` tidak berubah karena uji membuat admin sendiri lewat rute admin awal dengan kunci lokal, teks konsol menjadi ekspor terpisah `TEKS_KONSOL` agar layar pemain tidak membesar, kunci Worker ikut deploy lewat `--secrets-file` tanpa versi tambahan, dan `GET /api/saya` selalu menjawab 200. Direncanakan 14 Nov 2026. Diperiksa sebelum Plan: JS-08 berstatus Selesai (13 Nov 2026) dengan laporan Lulus dengan catatan AC-24, dan JS-03, satu-satunya dependensi JS-04, Selesai 8 Nov 2026. Server tetap memakai paket gratis Cloudflare. Rahasia `JEJAK_ADMIN_EMAIL` dan `JEJAK_ADMIN_SANDI_SEMENTARA` sudah diisi pemilik proyek di GitHub (8 Nov 2026). Dikerjakan dalam mode folder lokal (AGENTS 11.5). Maket konsol diperlihatkan di balasan Gerbang 1 dan tidak disimpan di repositori.
- Memenuhi: JFR-34 (masuk dengan email dan sandi, keluar, ganti sandi, dan sesi yang berakhir sendiri), JFR-35 (peran Admin dan Guru serta tanda Peninjau), JFR-36 (admin membuat akun guru dengan sandi sementara yang wajib diganti saat masuk pertama, menonaktifkan, dan mengatur ulang sandi), dan kerangka JFR-37 (dasbor). Ditambah Architecture JA-06, 10.1 sampai 10.4, 12.1 (CSRF dan menebak sandi), 12.3 (hash IP harian serta pembersihan sesi dan catatan pembatas), 15 (pemulihan akun admin), dan langkah 9 bagian 18, serta Design System 3.7, 10 ("Konsol admin"), dan 15 (kredit di halaman masuk konsol).
- Bergantung pada: JS-03 (Selesai, 8 Nov 2026). Tabel `pengguna`, `sesi`, `batas_masuk`, dan `log_audit` sudah ada di `0001_awal.sql`.
- File yang dibuat/diubah (rencana; dipastikan di Specify):
  - Baru, inti: `app/jejak-setara/inti/akun.ts` (skema `zod` isi permintaan dan jawaban API akun, aturan sandi, normalisasi email, dan daftar peran) beserta ujinya. Dipakai server dan konsol, seperti `protokol.ts`.
  - Baru, server: `server/jejak-setara/src/auth/sandi.ts` (hash, pencocokan waktu konstan, dan sandi sementara), `auth/sesi.ts` (token, cookie, dan masa berlaku), `auth/batas.ts` (pembatas percobaan masuk), `auth/izin.ts` (penjaga peran), `src/api/masuk.ts` (masuk, keluar, akun saat ini, dan ganti sandi), `src/api/akun.ts` (kelola akun dan admin awal), `src/api/dasbor.ts` (isi kerangka dasbor), dan `src/db/akun.ts` (kueri D1 akun, sesi, pembatas, dan log audit).
  - Diubah, server: `src/index.ts` (rute baru, serta pembersihan sesi dan catatan pembatas yang kedaluwarsa di pemicu harian), `src/env.ts` (kunci dan variabel baru), dan `src/keamanan.ts` (pemeriksaan `X-Jejak` dan `Origin` untuk permintaan yang mengubah data).
  - Konsol: `app/jejak-setara/admin/App.tsx` (diganti); baru `admin/rute.ts` (router *hash* kecil tanpa dependensi), `admin/api.ts` (pemanggil API yang memeriksa setiap jawaban, sesuai catatan "Semua fitur klien" di atas), `admin/Kerangka.tsx` (navigasi samping dan kepala), serta `admin/halaman/Masuk.tsx`, `GantiSandi.tsx`, `Dasbor.tsx`, dan `Akun.tsx`; diubah `app/jejak-setara/teks.ts` dan `styles/jejak.css`. `bersama/HalamanKerangka.tsx` tidak dipakai lagi sesudah konsol diganti; penghapusannya diputuskan di Specify dan disebut tersendiri di serah terima. `bersama/PenandaServer.tsx` tetap dipakai sebagai penanda lingkungan di halaman masuk.
  - Konfigurasi milik Sesi A: `server/jejak-setara/wrangler.jsonc` (variabel `ITERASI_SANDI` dan pembatas `BATAS_MASUK` di setiap lingkungan, serta kunci tiruan untuk lingkungan lokal; usulan 2, 4, dan 6), `.github/workflows/jejak-uji.yml` (langkah "Siapkan kunci Worker", usulan 4), baru `.github/workflows/jejak-admin-awal.yml` (usulan 3), dan `scripts/jejak-setara/server-lokal.mjs` (admin uji lokal untuk uji server dan ujung ke ujung). `package.json` dan lockfile tidak berubah.
  - Uji: `app/jejak-setara/__tests__/akun/` (uji unit hash, sandi sementara, pembatas, masa sesi, izin, dan skema; ikut `test:jejak`), `server/jejak-setara/uji/akun.uji-server.ts`, `e2e/jejak-setara/konsol.uji.ts`, dan penyesuaian `e2e/jejak-setara/kerangka.uji.ts`, karena halaman `/admin/` tidak lagi kosong. `sim:beban` tidak wajib, karena JS-04 tidak menyentuh protokol, inti ruang, atau kiriman ke D1 (AGENTS 4.4).
  - Dokumen: `specs/JS-04-akun.md` (Specify), `tests/JS-04-hasil.md` dan tangkapan layar (Test); Architecture 3, 4.4, 4.5, 10.1 sampai 10.3, 15, dan 18 sesuai keputusan Gerbang 1; Design System 3.7 dan 5 (KT-05); PRD 20 dan 21; dan dokumen ini.
  - Tidak disentuh: kode dan dokumen Sehari Setara, galeri, `deploy-pages.yml`, protokol dan inti ruang, migrasi D1 yang sudah ada, berkas Sesi B, dan berkas Sesi C.
- Migrasi D1: tidak ada. Keempat tabel yang dipakai sudah dibuat `0001_awal.sql` (JS-03) dengan kolom Architecture 5.2, termasuk `garam`, `iterasi`, `wajib_ganti_sandi`, `aktif`, dan `peninjau`.
- Pesan protokol baru/berubah: tidak ada; `PROTOKOL_VERSI` tetap 2. JS-04 hanya menambah rute API: `POST /api/masuk`, `POST /api/keluar`, `GET /api/saya`, `POST /api/sandi`, `GET` · `POST /api/akun`, `PATCH /api/akun/{id}`, `GET /api/dasbor`, dan `POST /api/admin-awal` (usulan 3).
- Aset yang dibutuhkan: tidak ada aset baru. Konsol memakai `ikon_jejak`, `ikon_peringatan`, `ikon_centang`, dan `ikon_arsip` yang sudah Disetujui dan ada di `manifest.ts`, serta huruf yang sudah terpasang.
- Hasil percobaan risiko (14 Nov 2026, di luar repositori; `main` `8b8c77f` dengan dependensi terpasang; Node 22.23.4, `wrangler` 4.92.0, dan `workerd` 1.20260515; mesin agen 2 vCPU Xeon 2,1 GHz dengan instruksi SHA):
  - **Batas CPU dan iterasi di Cloudflare.** Dokumentasi Cloudflare ("Limits", dibaca 14 Nov 2026): paket gratis memberi CPU 10 ms per permintaan HTTP; isolat punya sedikit kelonggaran untuk kelebihan sesekali, tetapi Worker yang terus melewatinya dihentikan dengan galat 1102. Paket berbayar: bawaan 30 detik. Runtime `workerd` lokal memuat pemeriksaan "iteration counts above … are not supported", tetapi batas itu tidak aktif di lokal (600.000 iterasi diterima di Plan JS-03). Menurut pengelola `workerd` (isu GitHub cloudflare/workerd #1346), Cloudflare tetap membatasi PBKDF2 pada 100.000 iterasi, karena hash tidak bisa dihentikan di tengah jalan. Jadi 100.000 adalah batas atas, juga sesudah paket berbayar aktif. OWASP (Password Storage Cheat Sheet, dibaca 14 Nov 2026) menyarankan 600.000 iterasi untuk PBKDF2-HMAC-SHA256, serta kunci tambahan (*pepper*) berupa HMAC sesudah hash yang disimpan terpisah dari basis data.
  - **PBKDF2-HMAC-SHA256 di Node** (WebCrypto, median CPU): 10.000 iterasi 2,1 ms; 25.000 iterasi 4,9 ms; 30.000 iterasi 6,4 ms; 50.000 iterasi 9,2 ms; dan 100.000 iterasi 19,3 ms. Mesin agen hari ini sekitar 30% lebih lambat daripada saat percobaan Plan JS-03 (10.000 iterasi 1,5 ms).
  - **Prototipe masuk di `workerd` lokal:** masuk memakai sekitar 3,3–3,5 ms CPU Worker dengan 15.000 iterasi, dan ganti sandi sukarela (dua hash) sekitar 6,2–6,5 ms. Angka semua jumlah iterasi dan cara mengukurnya ada di bagian "Pengukuran hash sandi" di bawah.
  - **Baris D1 per tindakan** (D1 lokal dengan `0001_awal.sql`): masuk berhasil 6 baris tulis (sesi, masuk terakhir, dan hapus hitungan email); masuk gagal 4 baris tulis pada percobaan pertama, lalu 2; pemeriksaan sesi 2 baris baca; membuat akun 3 baris tulis; dan satu baris log audit 3 baris tulis. Pemakaian konsol beberapa guru jauh di bawah 100.000 baris tulis per hari.
  - **Maket konsol** (HTML di luar repositori dengan token, huruf, dan ikon repositori; 1280 × 720 dan 1024 × 768): halaman masuk dengan kredit Design System 15, dasbor kerangka dengan dua pilihan menu (usulan 8), daftar akun dengan huruf sistem dan dengan Pixelify Sans (KT-05), serta dialog sandi sementara. Dengan Pixelify Sans, angka 5 di tabel mirip huruf S ("15.40" terbaca "1S.40") dan tanda @ di email kurang jelas. Dengan huruf sistem, tabel muat di kedua ukuran tanpa baris yang terlipat, kecuali label Peninjau yang turun ke baris kedua di 1024 × 768.
  - **Galeri.** `build:pages` sesudah perubahan dokumen Plan ini: 178 berkas, identik byte dengan build `main`.
- Usulan:
  1. **Batas JS-04.** — (a, saran) satu fitur M yang mencakup: masuk, keluar, akun saat ini, dan ganti sandi; sesi dan cookie; pembatas percobaan masuk; penjaga peran dan tanda Peninjau; kelola akun oleh admin; rute dan alur kerja admin awal (juga untuk pemulihan); kunci rahasia Worker; pembersihan harian sesi dan catatan pembatas; log audit untuk perubahan akun; dan kerangka konsol (halaman masuk, ganti sandi, dasbor kerangka, dan akun). Tidak termasuk: membuat ruang dari konsol dan tiket layar kelas (JS-10), riwayat ruang (JS-11), bank kejadian, paket, dan rujukan (JS-12), statistik (JS-13), halaman log audit dan pengaturan umum (JS-19), lupa sandi lewat surel (tidak ada layanan surel; guru meminta admin mengatur ulang sandi, dan admin memakai "Jejak: admin awal"), verifikasi dua langkah, dan Cloudflare Access. (b) Dipecah dua: JS-04a untuk server dan alur kerja (diuji lewat API), lalu JS-04b untuk konsol. Setiap bagian lebih kecil, tetapi menambah dua gerbang, dan JS-04a belum bisa dicoba pemilik proyek di peramban.
  2. **Hash sandi dalam batas CPU 10 ms.** — (a, saran) PBKDF2-HMAC-SHA256 lewat WebCrypto dengan garam acak 16 byte, lalu HMAC-SHA256 dengan kunci `KUNCI_SANDI` sesuai saran OWASP, sehingga salinan basis data saja tidak cukup untuk menebak sandi. Jumlah iterasi menjadi variabel Worker `ITERASI_SANDI` per lingkungan: **15.000** di lingkungan `lokal` dan `uji` selama paket gratis. Di mesin agen, masuk memakai sekitar 3,5 ms dan ganti sandi sukarela sekitar 6,5 ms, jadi ada cadangan sekitar 35% bila mesin Cloudflare lebih lambat. Satu permintaan paling banyak menghitung dua hash, yaitu ganti sandi sukarela (sandi lama dan sandi baru). Ganti sandi wajib sesudah masuk dengan sandi sementara cukup satu hash, karena sandi sementara baru saja dicocokkan saat masuk. Iterasi disimpan per akun. Sesudah paket berbayar aktif, nilainya dinaikkan ke 100.000 (batas Cloudflare), dan hash lama diperbarui saat pemiliknya berhasil masuk (Architecture 10.3). Angka ini dipastikan di lingkungan uji (usulan 10). (b) 25.000 iterasi dengan paling banyak satu hash per permintaan: ganti sandi sukarela dipecah dua langkah (periksa sandi lama, lalu simpan sandi baru dengan izin berumur pendek). Sekitar 1,7 kali lebih kuat selama paket gratis, tetapi alur dan ujinya lebih rumit. (c) 10.000 iterasi: cadangan paling besar (ganti sandi sekitar 4 ms), tetapi paling lemah. (d) Argon2id lewat pustaka WASM (Architecture 10.3): perlu izin dependensi, dan satu hash yang layak tidak muat dalam 10 ms.
  3. **Akun admin pertama lewat alur kerja "Jejak: admin awal".** — (a, saran) mengikuti pola "Jejak: ruang coba": rute `POST /api/admin-awal` hanya menerima kunci sekali pakai `KUNCI_ADMIN`, sehingga hash dihitung di Worker dengan `KUNCI_SANDI` yang tidak pernah keluar dari Cloudflare. Langkah alur kerja: (1) memeriksa rahasia GitHub `JEJAK_ADMIN_EMAIL` (berbentuk email) dan `JEJAK_ADMIN_SANDI_SEMENTARA` (12–128 karakter); (2) membuat kunci acak dan menyimpannya sebagai rahasia Worker `KUNCI_ADMIN`; (3) mengirim email, nama tampilan, dan sandi sementara ke rute itu lewat HTTPS, tanpa menampilkannya di log; (4) Worker membuat akun admin baru, atau bila email itu sudah ada, menjadikannya admin aktif lagi dengan sandi sementara tersebut, menghapus semua sesinya, dan mengosongkan hitungan pembatasnya; dalam kedua keadaan, ganti sandi wajib saat masuk berikutnya dan satu baris log audit `admin_awal` ditulis; (5) mengganti `KUNCI_ADMIN` dengan nilai acak baru yang tidak disimpan di mana pun, sehingga rute tertutup lagi; (6) menulis "Akun admin dibuat" atau "Akun admin dipulihkan" beserta alamat konsol di ringkasan, tanpa email dan sandi. Masukan tombol hanya nama tampilan (bawaan "Admin"). Alur kerja yang sama dipakai untuk memulihkan akun admin (Architecture 15). Pilihan lingkungan produksi ditambahkan saat `jejak-produksi.yml` dibuat menjelang rilis. Rancangannya di bagian "Rancangan alur kerja" di bawah. (b) Hash dihitung di mesin GitHub, lalu ditulis ke D1 dengan `wrangler d1 execute`: tanpa rute baru, tetapi `KUNCI_SANDI` harus juga Anda simpan sebagai rahasia GitHub, karena rahasia Worker tidak bisa dibaca kembali, sehingga ada dua salinan kunci yang harus dijaga sama. (c) Worker membuat admin sendiri dari rahasia Worker saat konsol pertama kali dibuka: tanpa tombol, tetapi email dan sandi sementara tersimpan permanen di Worker, dan pemulihan admin tetap membutuhkan cara lain.
  4. **Kunci rahasia Worker.** — (a, saran) langkah baru "Siapkan kunci Worker" di job "Deploy uji", tepat sebelum "Deploy Worker uji": membaca daftar rahasia Worker uji, lalu membuat `KUNCI_SANDI` dan `KUNCI_IP` berisi 32 byte acak hanya bila belum ada. Kunci yang sudah ada tidak pernah diganti otomatis (Architecture 4.5), dan nilainya tidak pernah tampil di log. `KUNCI_TIKET` ditambahkan di JS-10, yang memakainya. Bila kunci belum ada, rute akun menjawab 503 "Konsol belum siap" tanpa rincian. Lingkungan lokal memakai kunci tiruan di `vars` lingkungan teratas `wrangler.jsonc`, yang tidak diwariskan ke lingkungan `uji`. (b) Anda membuat kunci sendiri di dasbor Cloudflare: menambah langkah manual dan peluang salah ketik.
  5. **Sesi, cookie, dan CSRF.** — (a, saran) Architecture 10.3 apa adanya: token acak 32 byte di cookie `__Host-jejak_sesi` (`HttpOnly`, `Secure`, `SameSite=Lax`, `Path=/`), dan D1 hanya menyimpan hash SHA-256-nya; sesi berakhir sesudah 8 jam tidak dipakai, dan paling lama 7 hari. Permintaan yang mengubah data wajib membawa `X-Jejak: 1` dan `Origin` yang sama. Rinciannya: `terakhir_dipakai` hanya ditulis bila tulisan terakhir sudah lebih dari 5 menit, agar konsol yang terbuka tidak menulis D1 di setiap permintaan; keluar menghapus sesi itu; ganti sandi menghapus semua sesi akun lalu membuat sesi baru untuk perangkat yang sedang dipakai; menonaktifkan akun atau mengatur ulang sandinya menghapus semua sesi akun itu; selama ganti sandi wajib, hanya `GET /api/saya`, `POST /api/sandi`, dan `POST /api/keluar` yang dilayani; dan pemicu harian yang sudah ada (03.00 WITA) menghapus sesi serta catatan pembatas yang kedaluwarsa. (b) `terakhir_dipakai` ditulis di setiap permintaan: batas 8 jam lebih tepat, tetapi setiap permintaan konsol menulis satu baris D1.
  6. **Pembatas percobaan masuk.** — (a, saran) Architecture 10.3: tabel `batas_masuk` dengan kunci hash email dan hash IP harian (alamat IP ditambah `KUNCI_IP` dan tanggal, tanpa menyimpan alamatnya). Lima kali gagal dalam 15 menit untuk satu email, atau 20 kali gagal dalam sehari dari satu alamat, mengunci percobaan selama 15 menit. Email yang tidak terdaftar dihitung dengan cara yang sama dan tetap melewati satu hash tiruan, sehingga waktu jawaban dan penguncian tidak membedakan email terdaftar. Selama terkunci, Worker tidak menghitung hash dan menjawab "Terlalu banyak percobaan masuk. Coba lagi 15 menit lagi." Pesan ini berbeda dari "Email atau sandi salah", tetapi tidak membocorkan email mana yang terdaftar. Masuk berhasil mengosongkan hitungan email. Ditambah binding pembatas Workers `BATAS_MASUK` (10 permintaan per menit per alamat) sebelum D1 disentuh, seperti `BATAS_PUBLIK` JS-03. (b) Seperti (a) tanpa `BATAS_MASUK`: satu binding lebih sedikit, tetapi setiap percobaan beruntun tetap menulis D1. (c) Pesan tetap "Email atau sandi salah" saat terkunci, sesuai bacaan harfiah Architecture 10.3: guru tidak tahu dirinya sedang dikunci dan terus mencoba.
  7. **Kelola akun (JFR-36).** — (a, saran) halaman Akun hanya untuk admin: daftar akun (nama, email, peran, tanda Peninjau, status, dan masuk terakhir) dan tombol "+ Akun baru" (email, nama tampilan, peran Guru atau Admin, dan tanda Peninjau). Server membuat sandi sementara acak 16 karakter dari abjad kode ruang (tanpa 0, O, 1, I, dan L), ditulis dalam empat kelompok, misalnya `K7QM-4TZP-H2XC-9RWE`, lalu menampilkannya **sekali** dengan tombol "Salin sandi" dan pesan agar diberikan langsung kepada pemilik akun (maket 6). Ubah akun: nama tampilan, peran, tanda Peninjau, aktif atau nonaktif, dan "Atur ulang sandi" (sandi sementara baru, juga tampil sekali). Email tidak bisa diubah, dan akun tidak bisa dihapus, hanya dinonaktifkan, agar pemilik ruang dan log audit tetap utuh. Admin tidak bisa menonaktifkan dirinya atau menurunkan perannya sendiri, dan sedikitnya satu admin aktif selalu ada. Setiap perubahan akun dicatat di `log_audit` tanpa sandi dan token (Architecture 10.4); halaman log audit tetap di JS-19. (b) Admin mengetik sendiri sandi sementara: lebih sederhana, tetapi sandi sementara bisa lemah atau dipakai berulang. (c) Akun boleh dihapus: riwayat pemilik ruang dan log audit kehilangan rujukannya.
  8. **Kerangka konsol (kerangka JFR-37; Design System 3.7).** — (a, saran) navigasi samping 240 px (diciutkan di lebar 768–1279 px), dan kepala berisi judul halaman, "Nama · Peran", serta tombol "Keluar". Menu hanya memuat halaman yang sudah ada: Dasbor, Akun (admin), dan Sandi saya; halaman lain muncul saat fiturnya dibangun. Dasbor kerangka berisi salam, kartu "Peringatan" dengan jumlah rujukan yang belum diverifikasi (data sungguhan dari D1; 23 di lingkungan uji), serta kartu "Ruang yang sedang berjalan" dan "Sesi terakhir" dengan keadaan kosong, yang diisi JS-10 dan JS-11. Halaman masuk memuat kredit Design System 15 dan penanda server. Lihat maket 1, 2, 4, dan 6. (b) Semua menu Design System 3.7 tampil sejak sekarang, dan yang belum ada bertanda "Segera" dan nonaktif (maket 3): struktur lengkap terlihat, tetapi guru yang mencoba di lingkungan uji bisa bingung. (c) Dasbor hanya berisi salam, tanpa kartu.
  9. **Peran dan tanda Peninjau (JFR-35).** — (a, saran) satu fungsi penjaga di `auth/izin.ts` dengan tabel aksi per peran dari PRD 11.1, dipanggil setiap rute (Architecture 10.4). JS-04 mengisi aksi yang dipakainya: melihat dasbor dan mengganti sandi sendiri (semua akun), serta mengelola akun (admin); fitur berikutnya menambah barisnya sendiri. Tanda Peninjau hanya diubah admin di halaman Akun. Admin awal dibuat **tanpa** tanda Peninjau. Bila Anda juga yang memverifikasi rujukan di JDIH, Anda menyalakannya sendiri di halaman Akun dengan satu klik. (b) Admin awal langsung bertanda Peninjau.
  10. **Memastikan CPU di lingkungan uji.** — (a, saran) sesudah hasil Build JS-04 di-push, Anda menjalankan "Jejak: admin awal", masuk, mengganti sandi wajib, lalu mengganti sandi sekali lagi lewat "Sandi saya" (permintaan dua hash). Sesudah itu Anda membuka dasbor Cloudflare, Worker `jejak-setara-uji`, grafik CPU time, dan mengirim tangkapan layarnya. Sesi A mencatat angkanya di laporan JS-04. Bila persentil tertinggi lebih dari 7 ms, `ITERASI_SANDI` diturunkan lewat commit kecil tanpa mengganggu akun yang sudah ada, karena iterasi tersimpan per akun. (b) Workers Logs dinyalakan untuk Worker uji: CPU setiap permintaan terlihat, tetapi log menyimpan rincian permintaan termasuk alamat IP, berlawanan dengan Architecture 12.3. (c) Alur kerja yang membaca angka CPU lewat API analitik Cloudflare: otomatis, tetapi token API perlu izin tambahan "Account Analytics: Read".
- Keputusan terbuka yang perlu dijawab: KT-05 (huruf sistem untuk tabel dan formulir konsol admin). Saran PRD: ya, sedangkan judul dan tombol tetap Pixelify Sans. Maket 4 dan 5 membandingkan keduanya: dengan Pixelify Sans, angka 5 mirip huruf S dan tanda @ kurang jelas di ukuran tabel. Di Windows, huruf sistemnya Segoe UI. Tidak ada KT lain di PRD 20 yang dibutuhkan JS-04.
- Dependensi baru: tidak ada. Semua dari yang sudah ada: WebCrypto bawaan runtime Workers, `zod`, `react`, `vitest`, `@playwright/test`, dan `wrangler`.
- Risiko:
  - Angka CPU berasal dari mesin agen. Mesin Cloudflare bisa lebih cepat atau lebih lambat, jadi angka 15.000 dipastikan di lingkungan uji (usulan 10) dan bisa diubah lewat satu variabel. Menaikkan `ITERASI_SANDI` sebelum paket berbayar aktif membuat ganti sandi melewati 10 ms (catatan Plan JS-15 di atas).
  - Kekuatan hash: 15.000 iterasi, juga 100.000 sesudah paket berbayar, masih di bawah saran OWASP 600.000. Penebakan dari salinan basis data dicegah kunci tambahan `KUNCI_SANDI` yang tersimpan terpisah, penebakan lewat halaman masuk dicegah pembatas, dan sandi minimal 12 karakter. Selama paket gratis, akun hanya ada di lingkungan uji.
  - `KUNCI_SANDI` yang hilang atau diganti membuat semua sandi tidak berlaku. Pemulihannya: "Jejak: admin awal", lalu admin mengatur ulang sandi semua guru (Architecture 4.5). Kunci tidak pernah diganti otomatis.
  - Setiap penyimpanan rahasia Worker membuat versi Worker baru. Ruang coba yang sedang berjalan pindah ke versi itu beberapa menit kemudian, dan pemainnya menyambung ulang sebentar (catatan "Semua fitur sejak JS-07" di atas).
  - Sekolah yang memakai satu alamat IP bersama bisa terkunci 15 menit bila dalam sehari ada 20 percobaan masuk gagal dari sekolah itu. Penguncian ini hanya untuk masuk konsol, bukan untuk pemain. Ditinjau sesudah uji coba kelas.
  - Cookie berawalan `__Host-` dengan `Secure` di lingkungan lokal (`http://localhost`): Chromium menganggap localhost aman, jadi uji ujung ke ujung diharapkan berjalan. Dipastikan di Build; bila tidak, lingkungan lokal memakai nama cookie tanpa awalan itu (diputuskan di Specify).
  - Repositori publik: log alur kerja bisa dibaca siapa saja. Email dan sandi hanya lewat rahasia GitHub, yang otomatis disamarkan di log, dan ringkasan tidak menulis email.
  - Kuota paket gratis: masuk dan kelola akun menulis beberapa baris D1 per tindakan, jauh di bawah kuota harian.
  - Galeri: setiap perubahan dicek dengan `build:pages`, dan ke-178 berkas harus identik.
- Ukuran: M

### Pengukuran hash sandi (Plan JS-04, 14 Nov 2026)

Worker kecil di luar repositori menjalankan alur masuk yang diusulkan: hash PBKDF2-HMAC-SHA256 dengan garam 16 byte, HMAC dengan kunci tambahan, pembatas dan akun di D1, lalu sesi baru di D1. Worker itu dijalankan `workerd` lokal lewat Miniflare dari `wrangler` 4.92.0, dan CPU proses `workerd` diukur per permintaan dari `/proc` (median 25–41 ulangan, dua kali jalan). Di Cloudflare, D1 berjalan di mesin lain dan CPU-nya tidak dihitung, jadi permintaan juga dijalankan dengan D1 tiruan di memori, lalu dikurangi CPU permintaan kosong. Angka di tabel adalah bagian Worker saja.

| Iterasi | Masuk (satu hash) | Ganti sandi sukarela (dua hash) |
|---|---|---|
| 10.000 | 2,1–2,2 ms | 3,7–4,1 ms |
| 15.000 | 3,3–3,5 ms | 6,2–6,5 ms |
| 20.000 | 3,8–4,4 ms | 7,6–8,2 ms |
| 25.000 | 5,0–5,5 ms | 9,7–10,0 ms |
| 50.000 | 11,3 ms | 22,7 ms |
| 100.000 | 18,9 ms | 36,1 ms |

- Pekerjaan di luar hash (membaca JSON, hash email dan IP, token, dan cookie) sekitar 0,3–0,5 ms. Masuk dengan email yang tidak terdaftar (hash tiruan) memakan CPU yang hampir sama dengan masuk biasa.
- Dengan D1 lokal, satu masuk tanpa hash memakan sekitar 4 ms CPU proses, tetapi bagian itu dikerjakan D1 lokal di proses yang sama, bukan oleh Worker.
- Angka 20.000 ke atas tidak menyisakan cadangan yang cukup untuk ganti sandi sukarela (dua hash), dan 50.000 ke atas sudah melewati 10 ms untuk satu hash.

### Tanggapan permintaan Sesi B dan C (Plan JS-04, 14 Nov 2026)

Dibaca langsung dari folder repositori (mode folder lokal): `naskah/STATUS.md` (terakhir diubah 10 Nov 2026) dan `Daftar_Aset.md` (8 Nov 2026). Tidak ada permintaan baru. JS-04 tidak menyentuh berkas Sesi B dan C, dan tidak membutuhkan aset atau naskah baru.

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| A-5, sisa A-7, dan A-11 (Sesi B) | Skrip dan langkah semai; id UUID versi 5 di Architecture; baris JS-05 di tabel status | Sudah diterapkan di Build JS-08 (bagian "Tanggapan permintaan (Build JS-08, 11 Nov 2026)") | Tidak ada perubahan baru. Sesi B bisa mengubah statusnya menjadi Diterapkan |
| A-6 (Sesi B) | Pencarian tokoh dan properti lewat manifest | Dipenuhi `manifest.ts`. Pemeriksaan kunci ke manifest di uji `bank-aset` tetap pekerjaan Sesi B bila pemilik proyek memintanya | Tidak ada |
| C-8 dan C-13 (Sesi C) | Kapasitas 100 pemain di PRD; `assetsInlineLimit` | Sudah diterapkan: PRD di Plan JS-08, `vite.jejak.config.ts` di Build JS-07 | Tidak ada perubahan baru. Sesi C bisa mengubah statusnya menjadi Diterapkan |

**Temuan (diulang dari penutupan JS-08).** `server/jejak-setara/seed/kontrak-d1.sql` masih ada di `main` per 14 Nov 2026 dan tetap tidak dipakai kode mana pun. Penghapusannya kembali diusulkan sebagai langkah tersendiri di serah terima Gerbang 1 ini.

### Rancangan alur kerja "Jejak: admin awal" (usulan 3a)

| | |
|---|---|
| Berkas | `.github/workflows/jejak-admin-awal.yml` (Architecture 4.4) |
| Pemicu | Tombol **Run workflow** di tab Actions, dengan masukan "Nama tampilan" (bawaan "Admin") |
| Rahasia yang dibaca | `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `JEJAK_ADMIN_EMAIL`, dan `JEJAK_ADMIN_SANDI_SEMENTARA` |
| Antrean | Kelompok `jejak-cloudflare-uji`, sama dengan deploy dan ruang coba, agar tidak berjalan bersamaan |
| Hasil | Ringkasan "Akun admin dibuat" atau "Akun admin dipulihkan", beserta alamat konsol. Email dan sandi tidak pernah tampil |
| Bila gagal | Pesan jelas di log: rahasia kosong, email tidak berbentuk email, sandi sementara kurang dari 12 karakter, atau konsol belum siap (jalankan ulang "Jejak: uji" lebih dulu) |
| Dipakai lagi | Pemulihan akun admin: ganti rahasia `JEJAK_ADMIN_SANDI_SEMENTARA`, lalu jalankan alur kerja ini lagi (Architecture 15) |

### Langkah pemilik proyek

Sebelum Build JS-04:

1. Pastikan `JEJAK_ADMIN_SANDI_SEMENTARA` berisi sedikitnya 12 karakter. Isi rahasia tidak bisa dilihat lagi di GitHub, jadi bila ragu, isi ulang: buka repositori `ruang-setara` → **Settings** → **Secrets and variables** → **Actions**, klik ikon pensil di samping `JEJAK_ADMIN_SANDI_SEMENTARA`, ketik sandi sementara baru (12 karakter atau lebih), lalu klik **Update secret**.
2. Pastikan `JEJAK_ADMIN_EMAIL` adalah email yang akan Anda pakai untuk masuk ke konsol. Email ini hanya menjadi nama akun; konsol tidak mengirim surel.

Sesudah hasil Build JS-04 di-push (final, 14 Nov 2026; sama dengan serah terima Build):

1. Buka tab **Actions** dan pastikan "Jejak: uji" berwarna hijau. Di job "Deploy uji", langkah baru "Siapkan kunci Worker" menulis "Kunci Worker baru: KUNCI_SANDI, KUNCI_IP." pada push pertama, dan "Kunci Worker sudah lengkap." pada push berikutnya.
2. Masih di tab **Actions**, pilih **Jejak: admin awal** → **Run workflow**, isi "Nama tampilan admin" (misalnya `YAN`), lalu klik tombol hijau **Run workflow**.
3. Tunggu sampai berwarna hijau, buka hasilnya, lalu klik alamat konsol di ringkasan (`https://jejak-setara-uji.ruangsetara.workers.dev/admin/`).
4. Masuk dengan email `JEJAK_ADMIN_EMAIL` dan sandi sementara. Konsol langsung meminta sandi baru; buat sandi 12 karakter atau lebih dan simpan baik-baik.
5. Buka **Akun**, buat satu akun guru percobaan, lalu salin sandi sementaranya. Coba masuk dengan akun itu di jendela penyamaran (InPrivate di Edge, Incognito di Chrome) atau di HP, ganti sandinya, lalu kembali ke akun admin dan nonaktifkan akun percobaan itu.
6. Untuk usulan 10a: buka **Sandi saya** dan ganti sandi admin sekali lagi. Sesudah itu buka dasbor Cloudflare → **Workers & Pages** → `jejak-setara-uji`, cari grafik **CPU time**, lalu kirim tangkapan layarnya kepada Sesi A.
7. Lupa sandi admin di kemudian hari: isi ulang rahasia `JEJAK_ADMIN_SANDI_SEMENTARA` (langkah 1 di atas), lalu jalankan lagi **Jejak: admin awal**. Akun admin dipulihkan dengan sandi sementara itu, dan semua sesi lamanya keluar.

### Hasil Build dan Test JS-04 (14 Nov 2026)

- Dibangun dari folder repositori pemilik proyek pada commit `5f9030a` (mode folder lokal) dan diuji di salinan lingkungan agen. Laporan: [tests/JS-04-hasil.md](tests/JS-04-hasil.md), **Lulus dengan catatan AC-20** (CPU di lingkungan uji diperiksa pemilik proyek sesudah push). Tangkapan layar: [tests/JS-04/](tests/JS-04/).
- Perintah resmi: `content:check:jejak` 254 uji; `test:jejak` 45 berkas, 879 uji (garis dasar 38 berkas, 766 uji); `test:jejak:server` 47 uji (24 lama dan 23 baru); `test:e2e:jejak` 41 uji (13 baru di `konsol.uji.ts`); `build:jejak` berhasil (kode layar pemain naik 0,18 KB gzip, kode konsol 82,15 KB gzip); `build:pages` 178 berkas identik; `tsc` dan ESLint 0 galat. `sim:beban` tidak wajib. Lockfile dan dependensi tidak berubah.
- Penyesuaian terhadap rincian spesifikasi (laporan, bagian "Temuan"): `TEKS_KONSOL` ada di berkas baru `app/jejak-setara/teks-konsol.ts`, karena `teks.ts` juga dimuat layar pemain; konsol mengimpor keempat ikon langsung dari berkas PNG-nya, karena mengimpor `manifest.ts` menambah 0,55 KB gzip pada kode layar pemain; dan bagian formulir konsol dikumpulkan di berkas baru `admin/Formulir.tsx`.
- Berkas yang dihapus: `app/jejak-setara/bersama/HalamanKerangka.tsx` (sesuai spesifikasi), serta aturan `.js-kerangka` dan `.js-atas` di `jejak.css`.
- Temuan lama yang masih berlaku: `server/jejak-setara/seed/kontrak-d1.sql` (berkas Sesi B) masih ada dan tidak dipakai kode mana pun. Penghapusannya disebut lagi sebagai langkah pilihan di serah terima Build JS-04.

### Penutupan JS-04 (14 Nov 2026)

Dikerjakan dalam mode ZIP dari ZIP `main` 14 Nov 2026, yang sudah memuat commit "perbaikan JS-04". Rinciannya di laporan JS-04, bagian "Penutupan".

- **Alur kerja.** `jejak-admin-awal.yml` dan `jejak-uji.yml`, yang diganti manual pemilik proyek karena Build berjalan dalam mode folder lokal, sesuai P-29 dan P-32 dan sama persis dengan isi yang diserahkan. Berkas kosong `.uji-tulis` sudah dihapus.
- **Uji ulang pemilik proyek:** `content:check:jejak` 254/254, `test:jejak` 879/879, `test:jejak:server` 47/47, dan `build:jejak` berhasil.
- **Langkah pemilik proyek di lingkungan uji:** "Jejak: uji" hijau; "Jejak: admin awal", masuk dan ganti sandi sementara, serta akun guru percobaan (buat, masuk, ganti sandi, dan nonaktifkan) berhasil. Grafik Errors by version: 0 galat dalam 24 jam.
- **AC-20 gagal pada pengukuran pertama.** Di selang sekitar pukul 11.45 WITA (22 pemanggilan, saat pemilik proyek mencoba akun), P999 sekitar 14,8 ms, P90 sekitar 12,7 ms, dan P50 sekitar 2,3 ms. Permintaan dua hash melewati batas AC-20 (7 ms) dan CPU 10 ms paket gratis. Permintaan itu tidak gagal karena kelonggaran CPU Cloudflare, tetapi Worker yang terus melewati batas dihentikan dengan Error 1102.
- **Perbaikan (usulan 10a):** `ITERASI_SANDI` 4.000 di `lokal` dan `uji`, dengan perkiraan permintaan dua hash sekitar 5–6 ms. Uji yang memeriksa nilai itu ikut disesuaikan, dan dokumen diperbarui: Architecture (bagian awal, 4.2, 4.5, 10.3, dan 13.4), PRD 21, dan catatan penutupan spesifikasi. Semua perintah lulus di lingkungan agen.
- **AGENTS 0.5:** bagian 11.5 butir 8 mencatat bahwa dalam mode folder lokal agen mungkin tidak bisa menulis ke `.github/workflows/`, sehingga isi berkas alur kerja ditulis lengkap di balasan untuk diganti manual oleh pemilik proyek. `.gitignore` kini mengabaikan folder `Claude outputs/`.
- **Temuan:** folder `Claude outputs/` (enam gambar maket Gerbang 1 dan salinan kedua alur kerja) ter-commit di akar repositori, tanpa mengubah galeri. `server/jejak-setara/seed/kontrak-d1.sql` masih ada. Penghapusan keduanya menjadi langkah tersendiri di serah terima penutupan.
- **Ukur ulang pertama (14 Nov 2026).** ZIP penutupan di-push pukul 12.43 WITA (versi `838a9989`), lalu "Jejak: admin awal" membuat versi `a88860e8` dan `ab5cd37f` (12.46). Errors by version: 0 galat di kesembilan versi. Di selang 15 menit pukul 12.45 (data lengkap), P50 sekitar 3,4 ms, tetapi P90 sampai P999 sekitar 10,35 ms. Selang 12.15, sebelum push (versi `0a335c5e`, 15.000 iterasi), juga mencapai sekitar 10,4 ms. Kedua puncak 10,4 ms itu cocok dengan satu kali masuk yang menghitung hash 15.000 iterasi di isolat dingin (sekitar 2–3 ms awal isolat, 1–2 ms pekerjaan rute, dan 6 ms hash), misalnya masuk dengan sandi lama sebelum admin awal memulihkan akun. Dengan 4.000 iterasi, perkiraan paling berat sekitar 6–7,7 ms. Tooltip dasbor untuk selang 11.45 memastikan angka pengukuran pertama: P99 dan P999 14,87 ms, P90 12,76 ms, dan P50 2,45 ms.
- **Percobaan bersih (14 Nov 2026 pukul 13.30 WITA).** Pemilik proyek masuk dengan sandi admin (hash 4.000 iterasi), mengganti sandi lewat "Sandi saya", keluar, lalu masuk lagi; semuanya berhasil. Tangkapan layar pertama, tepat sesudahnya (data belum lengkap): P90 sampai P999 7,2 ms dan P50 1,81 ms. Tangkapan layar kedua, puluhan menit kemudian (di antaranya ZIP Plan JS-10 di-push dan Worker uji dideploy ulang): P99 dan P999 14,46 ms, P90 10,08 ms, dan P50 1,81 ms. Errors: 0.
- **Penjelasan.** Puncak 10–15 ms muncul dengan 15.000 iterasi (14,87 ms) dan juga dengan 4.000 iterasi (14,46 ms), jadi penyebabnya bukan hash. Percobaan lokal 14 Nov 2026 (Node dengan D1 tiruan di proses yang sama, sehingga angka mutlaknya lebih besar daripada Worker saja):
  - Permintaan pertama sesudah proses dimulai memakai 29–32 ms CPU walaupun rutenya hanya `/api/sehat`; permintaan kedua 0,3 ms. Evaluasi modul Worker (lingkup global) sendiri 19 ms.
  - Permintaan pertama tiap rute akun menambah beberapa milidetik: admin awal 7,4 ms, masuk 3,9 ms, dan ganti sandi 3,0–3,9 ms (4.000 iterasi); dengan 15.000 iterasi 9,5 ms, 5,6 ms, dan 7,2–7,5 ms.
  - Sesudah hangat (median 12 ulangan): `/api/saya` 0,3 ms; masuk 1,75 ms (4.000) dan 3,60 ms (15.000); ganti sandi 2,75 ms (4.000) dan 6,36 ms (15.000).
  - Di Cloudflare, permintaan bisa jatuh ke isolat baru di server mana pun, jadi Worker yang jarang dipakai sering membayar biaya awal ini, terutama sesudah deploy dan sesudah sepi beberapa saat. Itulah puncak 10–15 ms di grafik. Penurunan iterasi tetap berguna untuk permintaan hangat (ganti sandi lokal 6,36 ms menjadi 2,75 ms).
- **Usulan penutupan AC-20 (menunggu jawaban pemilik proyek):**
  - (a, saran) Tutup AC-20 dengan kriteria yang diperjelas: puncak CPU di lingkungan uji tidak berubah walau iterasi turun hampir empat kali, permintaan hash yang sudah hangat ≤ 7 ms (ganti sandi lokal 2,75 ms), dan tidak ada galat CPU. Puncak dari isolat baru dicatat sebagai temuan: selama paket gratis ditanggung kelonggaran CPU Cloudflare (0 galat di semua percobaan), dan di paket berbayar batas CPU 30 detik. Pengurangan kerja awal isolat masuk usulan 14 JS-10 (JS-22). JS-04 menjadi Selesai.
  - (b) Kerja awal isolat dikurangi dulu di JS-04 (penguraian peta dan pembuatan skema zod di lingkup modul dibuat malas), lalu diukur ulang. AC-20 mungkin lulus apa adanya, tetapi Build JS-10 tertunda satu putaran, dan hasilnya belum pasti karena tidak jelas seberapa banyak kerja awal itu dihitung Cloudflare.
  - (c) Diagnosis dulu dengan Workers Logs di lingkungan uji (dinyalakan sebentar di tab Observability, percobaan bersih diulang, lalu dimatikan). CPU tiap permintaan terlihat pasti, tetapi log menyimpan rincian permintaan, termasuk kemungkinan alamat IP pemilik proyek, dan JS-04 tertunda satu putaran.
- **Data Cloudflare (diambil lewat Claude yang terhubung ke akun pemilik proyek, 14 Nov 2026).** (1) GraphQL per menit dan per versi, tanpa sampel, 13 Nov 12.00 sampai 14 Nov 08.00 UTC: 66 pemanggilan, 0 galat, dan tidak ada `exceededCpu`. Startup tiap versi 5–7 ms, tetapi permintaan pertama sesudah setiap deploy (cek kesehatan) hanya 0,34–0,57 ms, jadi startup tidak dihitung ke permintaan. Admin awal (satu hash) 6,77 ms dengan 15.000 iterasi dan 10,35 ms dengan 4.000 iterasi; menit yang berisi masuk 10,38–14,87 ms (15.000) dan 7,20–14,46 ms (4.000); ganti sandi saat hangat 3,77 ms (4.000). (2) Workers Logs, dinyalakan pemilik proyek pukul 09.50.52 UTC: `POST /api/sandi` 23 ms sebagai permintaan pertama sesudah pengaturan berubah, lalu `POST /api/keluar` 1 ms, `GET /api/sehat` 0 ms, `POST /api/masuk` 6 ms, dan `GET /api/dasbor` 3 ms. Kesimpulan: lonjakan berasal dari permintaan pertama di isolat yang baru dimulai (kode yang baru pertama kali dijalankan), bukan dari hash atau startup. Pembacaan per selang 15 menit sebelumnya (puncak pukul 12.15 dan 12.45 dari hash 15.000) terbantah oleh data ini.
- **Keputusan pemilik proyek (14 Nov 2026): AC-20 (a) dan iterasi (a).** AC-20 ditutup dengan kriteria yang diperjelas: hash sandi bukan penyebab lonjakan, permintaan hash yang sudah hangat 1–6 ms, dan tidak ada galat. `ITERASI_SANDI` tetap 4.000 selama paket gratis dan naik ke 100.000 saat paket berbayar aktif. Pengurangan biaya permintaan pertama di isolat baru masuk JS-22.
- **Status:** Selesai (14 Nov 2026).

**Ukur ulang AC-20 (pemilik proyek, sesudah ZIP penutupan di-push; sudah dijalankan 14 Nov 2026 pukul 12.46):**

1. Pastikan "Jejak: uji" untuk push itu hijau.
2. Jalankan **Jejak: admin awal** dengan Nama tampilan `YAN`. Akun admin dipulihkan dengan sandi sementara di rahasia `JEJAK_ADMIN_SANDI_SEMENTARA`, dan hash-nya langsung memakai 4.000 iterasi. Bila sandi sementara itu sudah lupa, isi ulang rahasianya lebih dulu (langkah 1 "Sebelum Build JS-04" di atas).
3. Masuk ke konsol dengan email `JEJAK_ADMIN_EMAIL` dan sandi sementara itu, lalu buat sandi baru.
4. Buka **Sandi saya** dan ganti sandi sekali lagi. Catat jamnya.
5. Tunggu sekitar 15 menit, lalu buka dasbor Cloudflare → **Workers & Pages** → `jejak-setara-uji` → **Metrics**, dan kirim tangkapan layar **CPU Time** dan **Errors by version** dengan rentang **Last 24 hours**.

**Percobaan bersih AC-20 (pemilik proyek, sesudah ukur ulang pertama):**

1. Tanpa menjalankan alur kerja apa pun, buka konsol dan masuk dengan sandi admin yang sekarang.
2. Buka **Sandi saya** dan ganti sandi sekali. Catat jamnya, lalu klik **Keluar**.
3. Tunggu sekitar 20 menit, buka dasbor Cloudflare → **Workers & Pages** → `jejak-setara-uji` → **Metrics** → **CPU Time** (rentang **Last 24 hours**), arahkan tetikus ke titik selang jam percobaan sampai kotak angkanya tampil, lalu kirim tangkapan layarnya.

## JS-10 — Layar kelas

- Status: **Selesai (15 Nov 2026)**: di-push dan dicoba pemilik proyek di lingkungan uji (bagian "Lingkungan uji" di bawah). Sebelumnya: **Dibangun dan diuji (14 Nov 2026)**; spesifikasi disetujui 14 Nov 2026 (D-1 sampai D-4 = a); laporan [JS-10-hasil.md](tests/JS-10-hasil.md) lulus. Sebelumnya: **Spesifikasi ditulis (14 Nov 2026)**. Plan disetujui: usulan 1a–13a (`Setuju: JS-10 (usulan 1a sampai 13a)`) dan usulan 14a (`Usulan 14: a`), 14 Nov 2026. JS-04 Selesai 14 Nov 2026, jadi Build bisa dimulai sesudah spesifikasi disetujui. Sebelumnya: **Plan disetujui untuk usulan 1–13**, usulan 14 menunggu jawaban. Semula: **Direncanakan (14 Nov 2026)**, menunggu `Setuju: JS-10`. Diperiksa sebelum Plan: JS-08 Selesai (13 Nov 2026) dengan laporan Lulus dengan catatan AC-24. JS-04, dependensi kedua, belum Selesai: perbaikan AC-20 sudah di-push, tetapi ukur ulang CPU belum lengkap (bagian "Penutupan JS-04"). Plan ini tetap dijalankan atas instruksi pemilik proyek (Bagian 2 sesi 14 Nov 2026), dan Build JS-10 baru dimulai sesudah JS-04 Selesai. Urutan JS-10, JS-12, JS-11, lalu JS-09 ditetapkan pemilik proyek 14 Nov 2026 (bagian "Keputusan urutan fitur"). Dikerjakan dalam mode ZIP. Maket diperlihatkan di balasan Gerbang 1 dan tidak disimpan di repositori. Server tetap memakai paket gratis Cloudflare.
- Memenuhi: JFR-01 (guru atau admin membuat ruang dari konsol), JFR-02 (kode dan tautan tampil di lobi; kodenya sudah dari JS-03), JFR-05 (layar kelas menampilkan jumlah dan nama samaran pemain), JFR-06 (mengunci ruang dan mengeluarkan pemain dengan konfirmasi), JFR-27 (lobi), JFR-28 (saat bermain), JFR-29 (kontrol guru), JFR-30 (podium), JFR-31 (pembahasan), dan kartu "Ruang yang sedang berjalan" di dasbor (bagian JFR-37). Ditambah Architecture 6.1 (`/ws/kelas/` dan tiket), 6.4, 7 (siklus sampai pembahasan dan ditutup), 10.1 (`#/ruang`, `#/ruang/{id}`, `#/kelas/{id}`), 10.2 (rute ruang), 10.9, dan 12.1 (tiket), serta Design System 3.6 dan 10 ("Layar kelas").
- Bergantung pada: JS-04 (perbaikan AC-20 di-push 14 Nov 2026, menunggu ukur ulang) dan JS-08 (Selesai, 13 Nov 2026).
- File yang dibuat/diubah (rencana; dipastikan di Specify):
  - Baru, inti: `app/jejak-setara/inti/protokol-kelas.ts` (skema pesan layar kelas, dipindah dari `protokol.ts`; usulan 6 dan 13) dan `app/jejak-setara/inti/ruang.ts` (skema isi permintaan dan jawaban API ruang, batas label kelas), beserta ujinya.
  - Server: `server/jejak-setara/src/api/ruang.ts` (`POST` dan `GET /api/ruang`, `GET /api/ruang/{id}`, tiket, kelola, sambungan `/ws/kelas/`, dan pensiun ruang coba), baru `src/auth/tiket.ts` (tiket HMAC), `src/auth/izin.ts` (aksi `ruang.buat` dan `ruang.kelola`), `src/db/ruang.ts` (sisip, daftar, dan detail ruang), `src/ruang/RuangJejak.ts` (sambungan layar kelas, tabel `tiket_terpakai`, dan rute internal kelola), `src/ruang/inti-ruang.ts` (`info_kelas`, `papan`, `kemajuan`, `dunia_kelas`, pembahasan, dan tutup dari lobi), `src/index.ts`, `src/env.ts` (`KUNCI_TIKET`), dan `src/api/dasbor.ts` (ruang yang sedang berjalan).
  - Konsol: `admin/rute.ts` (rute dengan id), `admin/App.tsx`, `admin/Kerangka.tsx` (menu Ruang), baru `admin/halaman/Ruang.tsx` (daftar dan dialog ruang baru) dan `admin/halaman/DetailRuang.tsx` (pemain, kunci, keluarkan, tutup, dan tombol "Buka layar kelas"), baru folder `admin/kelas/` (layar kelas: lobi, langsung, podium, pembahasan, peta kelas, dan sambungan), `admin/halaman/Dasbor.tsx`, `teks-konsol.ts`, dan `styles/jejak.css` (gaya `js-kelas` dan token `--js-wood`).
  - Konfigurasi milik Sesi A: `.github/workflows/jejak-uji.yml` (`KUNCI_TIKET` di langkah "Siapkan kunci Worker"), penghapusan `jejak-ruang-coba.yml` dan `jejak-kendali-coba.yml` (usulan 12), dan `server/jejak-setara/wrangler.jsonc` (kunci tiruan `KUNCI_TIKET` untuk lingkungan lokal). `package.json` dan lockfile tidak berubah.
  - Uji: baru `app/jejak-setara/__tests__/kelas/` (rute, tiket, papan, pembahasan, dan komponen murni), uji inti ruang untuk pesan kelas, baru `server/jejak-setara/uji/kelas.uji-server.ts`, dan baru `e2e/jejak-setara/kelas.uji.ts`. Uji lama yang membuat ruang lewat ruang coba ikut disesuaikan: `uji/bantuan.ts`, `uji/ruang.uji-server.ts`, `uji/kejadian.uji-server.ts`, `e2e/jejak-setara/gabung.uji.ts`, `dunia.uji.ts`, `kejadian.uji.ts`, `ruang-kejadian.ts`, `scripts/jejak-setara/simulasi-beban.mjs`, dan `__tests__/kerangka.test.ts`.
  - Dokumen: `specs/JS-10-kelas.md` (Specify), `tests/JS-10-hasil.md` dan tangkapan layar (Test); Architecture 3, 4.4, 4.5, 5.3, 6.1, 6.4, 6.5, 7, 10.1, 10.2, dan 10.9; Design System 3.6, 4 (token `--js-wood`), dan 10; PRD 21; dan dokumen ini.
  - Tidak disentuh: kode dan dokumen Sehari Setara, galeri, `deploy-pages.yml`, pesan protokol pemain (`PROTOKOL_VERSI` tetap 2; usulan 6), migrasi D1 yang sudah ada, berkas Sesi B, dan berkas Sesi C.
- Migrasi D1: tidak ada. Tabel `ruang` di `0001_awal.sql` sudah punya `pemilik_id`, `label_kelas`, `paket_id`, `pengaturan_json`, `uji`, dan `do_id`. Tabel SQLite ruang `tiket_terpakai` (Architecture 5.3) dibuat dengan `CREATE TABLE IF NOT EXISTS`, sehingga ruang lama tetap jalan.
- Pesan protokol baru/berubah: hanya pesan layar kelas, yang belum pernah dipakai klien mana pun: `info_kelas` baru, `papan` menjadi 10 besar beserta jumlah kejadian selesai dan jumlah pemain, dan frekuensi `dunia_kelas` (usulan 6 dan 7). Pesan pemain tidak berubah. Rute baru: `POST` dan `GET /api/ruang`, `GET /api/ruang/{id}`, `POST /api/ruang/{id}/tiket`, `POST /api/ruang/{id}/kelola` (kunci, buka kunci, keluarkan, dan tutup), dan WebSocket `/ws/kelas/{ruangId}?tiket=…`.
- Aset yang dibutuhkan: tidak ada aset gambar baru. Layar kelas memakai `ikon_ava_1` sampai `ikon_ava_8`, `ikon_zona_1` sampai `ikon_zona_8`, `ikon_matahari`, `ikon_bulan`, `ikon_emosi_hati`, `ikon_emosi_tanya`, `ikon_emosi_seru`, dan `ikon_layar_penuh`, semuanya Disetujui. Satu token CSS baru: `--js-wood` (#C98B4F), warna palet `wood` yang sudah ditetapkan Design System 3.6 untuk balok podium ke-3 (kontras `ink` di atasnya 5,0 : 1). Suara layar kelas menunggu JS-14, karena efek suara belum ada.
- Hasil percobaan risiko (14 Nov 2026, di luar repositori; `main` sesudah penutupan JS-04 dengan dependensi terpasang; Node 22.23.4, Chromium untuk Playwright, mesin agen 2 vCPU):
  - **Maket layar kelas** (HTML dengan token, huruf, dan ikon repositori): lobi, saat bermain, jeda, podium, dan pembahasan, masing-masing di 1024 × 768, 1280 × 720, dan 1920 × 1080. Tidak ada yang meluap. Dengan satuan `--u`, nama samaran (3,1u) 17,9 px, 22,3 px, dan 33,5 px; skor (2,8u) 16,1 px, 20,2 px, dan 30,2 px; kode ruang (10u) 57,6 px, 72 px, dan 108 px. Angka peringkat "10" bertumpuk dengan avatar bila kolomnya 4u, jadi kolom itu dibuat sedikitnya 5u.
  - **Daftar nama di lobi:** empat kolom dengan nama 3,1u memuat 32–40 nama. Lima kolom dengan nama 2,8u memuat 40 nama di ketiga ukuran, tetapi tiga nama terpanjang (22 karakter, misalnya "Cendrawasih Merah Muda") terpotong. Ruang 100 pemain hanya memuat 40–75 nama.
  - **Pembahasan:** ke-16 kejadian bank awal muat dalam satu layar di ketiga ukuran. Isi terpanjang yang diizinkan Architecture 5.4 (situasi 280 karakter, opsi Langkah 2 140 karakter, dan empat rujukan 160 karakter) muat di 1024 × 768, tetapi meluap di layar 16:9.
  - **Ukuran dan CPU pesan** (Node, median dan p99): `papan` berisi peringkat lengkap 4,3 KB untuk 40 pemain dan 10,8 KB untuk 100 pemain, sedangkan 10 besar 1,1 KB; `dunia_kelas` 1,1 KB untuk 40 pemain dan 2,7 KB untuk 100 pemain, atau sekitar 9,6 MB per ronde 15 menit pada 4 kali per detik dan 4,8 MB pada 2 kali per detik; `data_pembahasan` paling besar 3,2 KB. Menyusun `papan` lengkap 100 pemain 0,031 dan 0,104 ms, `dunia_kelas` 100 pemain 0,010 dan 0,030 ms, tiket HMAC 0,006 dan 0,023 ms, dan sebaran pilihan dari 1.600 jawaban 0,029 dan 0,044 ms. Dengan faktor CPU Cloudflare sekitar 2 (penutupan JS-04), semuanya jauh di bawah 10 ms.
  - **Ukuran kode** (`build:jejak` dengan prototipe layar kelas di konsol; kode layar pemain semula 121,65 KB gzip): memakai `KartuDampak` dan skema kelas dari `protokol.ts` menaikkan kode layar pemain 0,48 KB; tanpa skema kelas 0,35 KB; memuat layar kelas terpisah (*lazy*) 0,67 KB; skema kelas di modul sendiri tanpa komponen layar pemain 0,03 KB. Kode konsol naik 1,7–2,9 KB, jauh di bawah batas 350 KB.
  - **Kuota paket gratis:** satu sambungan layar kelas dihitung satu permintaan Durable Object, pesan kontrol guru yang jarang dihitung 20 : 1, dan pesan ke layar kelas tidak ditagih. Satu ronde dengan layar kelas menambah kurang dari 5 permintaan.
  - **Galeri.** `build:pages` sesudah perubahan dokumen Plan ini: 178 berkas, identik byte dengan build `main`.
- Usulan:
  1. **Batas JS-10.** — (a, saran) satu fitur L: membuat ruang dari konsol, daftar dan detail ruang, tiket dan sambungan layar kelas, lobi, saat bermain, kontrol guru, kunci dan keluarkan, podium, pembahasan, kartu dasbor, dan pensiun ruang coba (usulan 12). Tidak termasuk: rekap pribadi dan riwayat serta hasil per ruang dan ekspor CSV (JS-11), bank kejadian dan verifikasi rujukan (JS-12), skill per ruang (JS-09), kode QR dan kode masuk ulang (JS-17), dan suara (JS-14). (b) Dipecah: JS-10a (buat ruang, tiket, lobi, saat bermain, dan kontrol) dan JS-10b (podium dan pembahasan). Alur dasar lebih cepat dicoba, tetapi gerbangnya dua kali, dan kelas sungguhan tetap butuh podium dan pembahasan.
  2. **Isi ruang selama rujukan belum terverifikasi (Permintaan A-9).** — (a, saran) `POST /api/ruang` membuat ruang biasa hanya bila setiap kejadian di paket punya versi terbit yang semua rujukannya terverifikasi. Bila belum, kotak "Ruang uji (tidak masuk statistik)" tercentang dan terkunci dengan penjelasan, dan ruang memakai versi `kerja` seperti ruang coba JS-08. Sampai JS-12 dan verifikasi oleh Peninjau, semua ruang adalah ruang uji. Statistik (JS-13) tidak memakai ruang uji. (b) Ruang biasa juga memakai versi `kerja` sampai rujukan diverifikasi: guru bisa langsung "bermain sungguhan", tetapi bertentangan dengan JFR-43 dan AGENTS 8.
  3. **Formulir ruang baru (JFR-01).** — (a, saran) label kelas (1–20 karakter, misalnya "IX B"), paket (paket aktif di D1; kini hanya Paket inti 16), durasi 10, 15 (bawaan), atau 20 menit, batas pemain 2–100 (bawaan 40), batas bergabung terlambat 0–10 menit (bawaan 5), nomor absen (hanya untuk batas sampai 50 pemain), dan ruang uji (usulan 2). Pilihan skill belum tampil; ruang menyimpan ketiga skill P0 sebagai aktif, seperti ruang coba, dan pilihannya ditambahkan JS-09. Lihat maket "Ruang baru". (b) Pilihan skill tampil nonaktif dengan tanda "Segera".
  4. **Batas ruang per guru (Architecture 12.1).** — (a, saran) guru hanya punya satu ruang yang belum ditutup; admin tanpa batas. Bila guru mencoba membuat ruang kedua, pesannya menunjuk ruang yang masih terbuka dan tombol "Tutup ruang". (b) Tanpa batas di JS-10; batas diatur lewat pengaturan umum (JS-19).
  5. **Halaman konsol.** — (a, saran) menu baru "Ruang". `#/ruang` berisi daftar ruang yang belum ditutup (guru: miliknya; admin: semua), dengan kode, label kelas, status, jumlah pemain, guru, waktu dibuat, dan tombol "+ Ruang baru". `#/ruang/{id}` berisi kode, tautan, status, daftar pemain yang dimuat ulang setiap 10 detik selama halaman tampil, "Kunci ruang", "Keluarkan" (dengan konfirmasi), "Tutup ruang" (di lobi, sesudah ronde selesai, atau saat pembahasan), dan "Buka layar kelas" (tab baru). Mengeluarkan pemain dilakukan di sini, bukan di proyektor, agar siswa yang dikeluarkan tidak dipermalukan di depan kelas. Kartu dasbor "Ruang yang sedang berjalan" berisi daftar ruang yang sama. Riwayat dan hasil ruang tetap JS-11. (b) Mengeluarkan pemain lewat dialog di layar kelas: satu halaman lebih sedikit, tetapi nama siswa tampil besar di proyektor.
  6. **Protokol layar kelas.** — (a, saran) `PROTOKOL_VERSI` tetap 2, karena pesan kelas belum pernah dipakai klien dan pesan pemain tidak berubah. Perubahan: `info_kelas` baru, dikirim saat layar kelas tersambung (label kelas, kode, tautan, durasi, batas pemain, ruang uji, waktu server, dan daftar kejadian berisi id, judul, dan zona untuk pembahasan); `papan` hanya membawa 10 besar (nama samaran, avatar, warna tas, skor, peringkat, dan jumlah kejadian selesai) ditambah jumlah pemain, dikirim paling sering sekali per detik dan hanya bila berubah; peringkat lengkap tetap hanya di konsol (JFR-30), dan pesan menjadi 1,1 KB, bukan 10,8 KB. Skema kelas pindah ke `inti/protokol-kelas.ts` (usulan 13). (b) `PROTOKOL_VERSI` naik ke 3: semua HP pemain diminta memuat ulang, padahal pesan pemain tidak berubah.
  7. **Peta kelas dan `dunia_kelas` (JFR-28).** — (a, saran) peta kelas berupa delapan kotak zona berwarna dengan ikon zona, dan titik 3 × 3 berwarna tas bergaris `ink` untuk setiap pemain, tanpa letak kejadian dan tanpa memuat berkas peta ke konsol. `dunia_kelas` dikirim 2 kali per detik, dan titik bergerak halus di antara dua kiriman: sekitar 4,8 MB per ronde 15 menit untuk 100 pemain. Pemain yang terputus tampil pucat. (b) `dunia_kelas` 4 kali per detik sesuai Architecture 6.5: sekitar 9,6 MB per ronde untuk 100 pemain di laptop guru. (c) Peta ubin kecil sungguhan: lebih indah, tetapi konsol memuat kedua berkas peta dan lembar ubin.
  8. **Tiket dan sambungan layar kelas (Architecture 6.1 dan 12.1).** — (a, saran) `POST /api/ruang/{id}/tiket` (pemilik ruang atau admin) memberi tiket HMAC-SHA256 dengan kunci `KUNCI_TIKET`, berisi id ruang, kedaluwarsa 60 detik, dan nonce. Worker memeriksa tanda tangan dan masa berlakunya, dan Durable Object mencatat nonce di `tiket_terpakai` agar tiket hanya sekali pakai. Satu layar kelas aktif per ruang; sambungan baru menggantikan yang lama (kode 4001). Bila sambungan putus, layar kelas meminta tiket baru sendiri selama sesi konsol masih sah, sambil menampilkan "Menyambung ulang…". `KUNCI_TIKET` dibuat langkah "Siapkan kunci Worker". (b) Layar kelas memakai cookie sesi konsol langsung saat membuka WebSocket, tanpa tiket: lebih sederhana, tetapi menyimpang dari Architecture 6.1.
  9. **Tampilan layar kelas (Design System 3.6).** — (a, saran) sesuai maket. Lobi: kode 10u, alamat 3,6u, langkah bergabung di tempat kode QR (JS-17), dan daftar nama lima kolom 2,8u sampai 40 nama lalu "+n lainnya"; nama yang terlalu panjang untuk kolomnya mengecil sampai 2,5u. Saat bermain: busur hari, jam cerita, dan sisa waktu di bilah atas berwarna masa, peta kelas, 10 besar dengan tanda ✓ jumlah selesai, dan kemajuan kelas 12 blok dengan persen. Jeda: lapisan `ink` 70% dengan "Dijeda". Hitung mundur 3, 2, 1. Podium bernuansa malam dengan balok `sun`, `mist`, dan `wood`, serta daftar 4–10. Tanpa garis pindai. (b) Daftar nama lobi empat kolom 3,1u, tanpa batas jumlah: nama lebih besar, tetapi daftar terpotong di layar 16:9 mulai sekitar 33 pemain.
  10. **Kontrol guru (JFR-29 dan Architecture 10.9).** — (a, saran) tombol di layar kelas beserta pintasannya: `Spasi` (Mulai, Jeda, dan Lanjut), `T` (+2 menit), `A` (Akhiri, dengan konfirmasi), `L` (Kunci dan Buka kunci ruang), `←` dan `→` (pembahasan), dan `F` (layar penuh). `M` (suara) tidak aktif sampai JS-14. Konfirmasi Akhiri berupa dialog kecil tanpa nama siswa. (b) Kontrol hanya di halaman detail ruang di konsol: proyektor lebih bersih, tetapi guru harus berpindah tab di depan kelas.
  11. **Pembahasan (JFR-31).** — (a, saran) sesudah ronde selesai, tombol "Pembahasan ▶" mengubah status ruang ke `pembahasan`. Server menghitung sebaran dari tabel `jawaban` ruang (pilihan setiap pemain dipetakan ke opsi asli lewat `urutan_json`), dan opsi Langkah 1 tampil menurut urutan asli A–D. Satu kartu per kejadian: judul, situasi, grafik Langkah 1 dengan tanda "✓ Jawaban tepat", grafik Langkah 2 per tingkat dengan ikon dan tulisan, kartu dampak, dan jumlah pemain yang menjawab; kejadian yang belum dijawab tampil dengan 0%. Isi yang lebih tinggi dari layar digulir di dalam kartu dengan `↑` dan `↓`. (b) Dua tampilan per kejadian (Kenali, lalu Bertindak): huruf tetap besar untuk isi terpanjang, tetapi menyimpang dari Design System 3.6 dan langkah pembahasan menjadi dua kali lebih banyak.
  12. **Pensiun ruang coba (catatan Plan JS-10).** — (a, saran) hapus `POST /api/ruang-coba` (lokal dan uji), kait `kelas` di lingkungan uji, alur kerja "Jejak: ruang coba" dan "Jejak: kendali ruang coba", dan rahasia `KUNCI_COBA` (Anda menghapusnya di dasbor Cloudflare sesudah push). Kait uji lokal `statistik`, `putuskan`, `kejadian`, dan `pindahkan` pindah ke `/api/uji/ruang/{KODE}/…`, hanya di lingkungan lokal. Uji server, uji ujung ke ujung, dan `sim:beban` membuat ruang lewat `POST /api/ruang` dengan admin uji lokal (rute admin awal dengan kunci lokal, seperti JS-04). (b) Ruang coba dipertahankan sampai JS-15: perubahan uji lebih sedikit, tetapi ada dua cara membuat ruang dan satu rahasia tambahan.
  13. **Ukuran kode layar pemain.** — (a, saran) layar kelas di konsol tidak mengimpor komponen layar pemain (`bersama/KartuDampak` dan sejenisnya), dan skema kelas berada di `inti/protokol-kelas.ts`, sehingga kode layar pemain praktis tetap (percobaan: naik 0,03 KB). Batas di kriteria penerimaan: kode layar pemain naik paling banyak 0,5 KB gzip. Kartu dampak pembahasan ditulis untuk layar kelas dengan susunan yang sama. (b) Memakai ulang `KartuDampak`: satu komponen untuk dua tempat, tetapi kode layar pemain naik sekitar 0,35–0,48 KB.
  14. **Pengaman biaya (diminta pemilik proyek, 14 Nov 2026).** Paket berbayar tidak punya batas biaya bawaan, dan biaya membengkak biasanya datang dari alarm Durable Object yang memasang dirinya ulang terus, pengatur waktu yang tidak berhenti, percobaan ulang tanpa batas, atau klien yang terus menyambung ulang. Hasil audit kode server sekarang:
      - Satu alarm per ruang: `pasangAlarm` memilih tenggat paling awal dan tidak menulis alarm bila tenggatnya sama dengan yang terpasang. Pengatur waktu 100 ms hanya berjalan selama status `main` dan berhenti saat jeda, selesai, atau penyimpanan dihapus. Pengatur waktu kiriman 30 detik hanya berjalan selama antrean kiriman berisi.
      - Celah 1: kiriman ke D1 yang terus gagal dicoba ulang tanpa batas (jeda 30 detik sampai 8 menit, lalu setiap 8 menit), dan penyimpanan ruang tidak dihapus selama antrean belum kosong. Ruang seperti itu memasang alarm terus, sampai sekitar 180 kali sehari, tanpa akhir.
      - Celah 2: tidak ada batas bawah waktu alarm. Bila tenggat paling awal sudah lewat dan penyebabnya tidak hilang saat alarm berjalan, alarm langsung terpasang lagi dan bisa berputar tanpa jeda.
      - Celah 3: ingatan "alarm yang terpasang" hanya di memori, jadi sesudah Durable Object dibangunkan, alarm yang sama bisa ditulis ulang.
      - Celah 4: belum ada batas umur ruang yang mutlak, belum ada batas CPU per permintaan untuk paket berbayar (bawaannya 30 detik), dan belum ada cara menghentikan semuanya dengan cepat.
      - Diperiksa di Specify: perilaku sambung ulang HP pemain saat ruang ditutup atau pemain dikeluarkan. Ditambah temuan penutupan JS-04: permintaan pertama di isolat baru memakai CPU paling banyak.

      Pilihan:
      - (a, saran) Dibagi dua. JS-10 memuat bagian yang memang dibangunnya: batas ruang aktif sekaligus (butir 3) di `POST /api/ruang`, dan layar kelas yang berhenti menyambung ulang saat ruang ditutup serta memakai jeda yang makin panjang. Sisanya menjadi fitur kecil baru **JS-22 Pengaman biaya** (ukuran M), dikerjakan Sesi A tepat sesudah JS-10 dan sebelum JS-12, sehingga pengaman sudah ada sebelum uji coba kelas dan sebelum paket berbayar aktif:
        1. **Pengaman alarm dan percobaan ulang.** Alarm tidak pernah dipasang kurang dari 1 detik dari sekarang. Bila tenggat yang sama sudah lewat lima kali berturut-turut, alarm digeser 60 detik dan peristiwa itu dicatat sebagai galat. Setiap ruang punya anggaran 200 alarm (ruang normal memakai kurang dari 20); bila habis, ruang berhenti memasang alarm dan menutup sambungannya. Kiriman D1 dicoba ulang paling lama 24 jam dengan jeda sampai 1 jam, lalu berhenti, dan dasbor konsol menampilkan peringatan. Penyimpanan ruang dihapus paling lambat 7 hari sesudah dibuat. `getAlarm()` dibaca sebelum menulis alarm sesudah Durable Object bangun. HP pemain berhenti menyambung ulang pada kode penutupan akhir dan memperlambat percobaan sesudah 10 menit gagal. `limits.cpu_ms` diatur 1.000 ms untuk Worker sesudah paket berbayar aktif. Biaya permintaan pertama di isolat baru dikurangi berdasarkan profil CPU lokal, lalu diukur ulang dengan Workers Logs di lingkungan uji (ralat 14 Nov 2026: startup tidak dihitung ke permintaan, jadi pengurangan kerja di lingkup modul tidak membantu). Setiap pengaman punya uji.
        2. **Alur kerja darurat "Jejak: hentikan"** dengan pilihan lingkungan (uji; produksi sesudah Worker produksi ada) dan aksi (hentikan atau pulihkan). "Hentikan" menyimpan rahasia Worker `DARURAT` bernilai `1`. Worker langsung menjawab 503 dengan pesan ramah untuk semua `/api/*` dan `/ws/*`, dan setiap Durable Object yang bangun (oleh alarm atau pesan) menghapus alarmnya, menutup sambungan, dan tidak memasang alarm lagi. Durable Object yang sedang berjalan pindah ke versi baru dalam beberapa menit. "Pulihkan" menghapus rahasia itu. Halaman statis tetap tampil.
        3. **Batas ruang aktif sekaligus** (di JS-10), lewat variabel `RUANG_AKTIF_MAKS`: uji 3 dan produksi 20 (PRD 12 meminta sedikitnya 10 ruang serentak). Ruang dihitung aktif bila belum ditutup dan dibuat kurang dari 6 jam lalu. Pesan untuk guru: "Server sedang penuh. Tutup ruang yang tidak dipakai atau coba lagi nanti." Batas satu ruang per guru (usulan 4) tetap berlaku.
        4. **Penghitung pemakaian per ruang** di Durable Object: sambungan WebSocket, pesan masuk, alarm, baris SQLite yang ditulis, dan baris D1 yang ditulis (dari hasil `batch`), ditambah perkiraan permintaan Durable Object (sambungan, pesan masuk dibagi 20, dan alarm). Ringkasannya disimpan di `ruang.ringkasan_json` saat ruang ditutup, dan tampil di halaman detail ruang sebagai angka dan persentase kuota harian paket gratis. Angka itu dicocokkan sekali dengan grafik Durable Objects dan D1 di dasbor Cloudflare pada satu ronde uji.
        5. **Peringatan anggaran dan batas pakai** sebelum paket berbayar aktif (langkah bernomor di bawah). Batas pakai `usage_block` (API Spend Policies Cloudflare, per produk Workers dan Durable Objects) dibuat sekali lewat alur kerja "Jejak: batas biaya" dengan token API terpisah yang hanya punya izin tagihan; token itu dihapus sesudah dipakai. Nama izinnya dipastikan di Specify.
      - (b) Kelima butir masuk JS-10: satu kali gerbang, tetapi JS-10 menjadi sangat besar (XL) dan lebih lama selesai.
      - (c) JS-22 dikerjakan tepat sebelum JS-15: JS-12, JS-11, dan JS-09 lebih cepat, tetapi pengaman baru ada menjelang paket berbayar, padahal kelas uji bisa dimulai sesudah JS-10.
      - (d) Tanpa kode pengaman, hanya peringatan anggaran dan batas pakai di Cloudflare (butir 5): paling cepat, tetapi alarm yang berputar tetap menghabiskan kuota harian paket gratis, dan saat batas pakai tercapai, seluruh produk berhenti sampai akhir periode tagihan.

      Langkah memasang peringatan anggaran (dijalankan pemilik proyek tepat sebelum mengaktifkan Workers Paid; nama menu bisa sedikit berbeda):
        1. Masuk ke dasbor Cloudflare, lalu buka **Manage Account → Billing → Billable Usage**.
        2. Klik **Create budget alert**, isi ambang (saran: 3 USD), lalu simpan. Peringatan ini hanya mengirim email dan tidak menghentikan layanan.
        3. Akun pay-as-you-go juga mendapat peringatan bawaan 10 USD yang aktif mulai periode tagihan berikutnya. Biarkan, atau turunkan ke 3 USD.
        4. Jalankan **Jejak: batas biaya** (JS-22) untuk membuat batas pakai Workers dan Durable Objects (saran: 5 USD per produk). Bila batas tercapai, produk itu diblokir sampai akhir periode tagihan; menaikkan ambang, menonaktifkan, atau menghapus kebijakan membuka blokir lebih awal.
        5. Sesudah itu baru aktifkan Workers Paid, lalu periksa **Billable Usage** seminggu sekali selama bulan pertama.
- Keputusan terbuka yang perlu dijawab: tidak ada KT PRD 20 yang menahan JS-10. KT-06 (domain sendiri) terasa di lobi: alamat lingkungan uji 40 karakter (`jejak-setara-uji.ruangsetara.workers.dev`) panjang untuk diketik siswa. Domain tetap diputuskan sebelum uji coba kelas, dan kode QR (JS-17) membantu.
- Pengingat (AGENTS 5): JS-10 membuat konsol siap menjalankan ronde, tetapi kelas sungguhan menunggu **Workers Paid** (Architecture 18, langkah 2), karena kuota paket gratis hanya cukup sekitar tujuh sesi 40 pemain sehari dan uji beban penuh belum bisa dijalankan. Sesudah paket berbayar aktif, `ITERASI_SANDI` dinaikkan ke 100.000 (catatan Plan JS-15).
- Dependensi baru: tidak ada. Semua dari yang sudah ada: `react`, `zod`, WebCrypto, `vitest`, `@playwright/test`, dan `wrangler`.
- Risiko:
  - Pensiun ruang coba mengubah cara banyak uji lama membuat ruang (tiga uji server, empat berkas E2E, dan `sim:beban`). Pembantu uji dipusatkan di `uji/bantuan.ts` dan `e2e/jejak-setara/ruang-kejadian.ts`, dan seluruh uji JS-03, JS-07, dan JS-08 harus tetap lulus.
  - `sim:beban` wajib, karena JS-10 menyentuh inti ruang dan protokol: 1 ruang × 50 bot dan 1 ruang × 100 bot di Worker lokal dengan satu layar kelas tersambung, untuk CPU putaran, ukuran `dunia_kelas` dan `papan`, serta lalu lintas per pemain.
  - Satu putaran 100 ms kini juga menyusun `dunia_kelas` dan `papan`; percobaan memberi kurang dari 0,1 ms untuk 100 pemain di Node, dan tetap diukur di `sim:beban`.
  - Isi kejadian buatan guru yang sangat panjang meluap di layar 16:9 (usulan 11 memakai gulir di dalam kartu).
  - Layar kelas dibuka di tab baru, jadi peramban bisa memblokir jendela munculan; tombol "Buka layar kelas" berupa tautan biasa dengan `target="_blank"`, bukan `window.open` dari skrip.
  - Guru yang memakai mode cermin layar (*mirror*) memperlihatkan konsol ke kelas saat berpindah tab. Panduan guru (JS-16) menyarankan mode layar diperluas (*extend*) atau berpindah tab saat proyektor ditutup.
  - Kuota harian paket gratis: E2E dan percobaan pemilik proyek di lingkungan uji memakai sedikit permintaan, tetapi beberapa kelas sungguhan pada hari yang sama akan menghabiskannya (pengingat di atas).
  - Galeri: setiap perubahan dicek dengan `build:pages`, dan ke-178 berkas harus identik.
- Ukuran: L

### Tanggapan permintaan Sesi B dan C (Plan JS-10, 14 Nov 2026)

Dibaca dari ZIP `main` 14 Nov 2026: `naskah/STATUS.md` (terakhir diubah 10 Nov 2026) dan `Daftar_Aset.md` (8 Nov 2026). Tidak ada permintaan baru, dan JS-10 tidak membutuhkan naskah atau aset gambar baru.

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| A-9 (Sesi B) | Uji ruang kelas memakai ruang uji atau data uji selama rujukan belum diverifikasi | Dipakai di usulan 2: selama rujukan belum terverifikasi, semua ruang yang dibuat dari konsol adalah ruang uji dengan versi `kerja` | Tidak ada perubahan di berkas Sesi B |
| A-11 (Sesi B) | Baris JS-05, catatan Build JS-08, dan id UUID versi 5 di Architecture | Sudah diterapkan di Build JS-08; di `naskah/STATUS.md` statusnya masih "Diajukan" | Sesi B bisa mengubah statusnya menjadi Diterapkan |
| C-8 dan C-13 (Sesi C) | Kapasitas 100 pemain di PRD; `assetsInlineLimit` | Sudah diterapkan (PRD di Plan JS-08, `vite.jejak.config.ts` di Build JS-07); di `Daftar_Aset.md` masih tercatat menunggu | Sesi C bisa mengubah statusnya menjadi Diterapkan |

### Hasil Build dan Test JS-10 (14 Nov 2026)

Dibangun dalam mode ZIP. Rinciannya di [JS-10-hasil.md](tests/JS-10-hasil.md).

- **Perintah resmi:** `content:check:jejak` 254, `test:jejak` 911, `test:jejak:server` 52, dan `test:e2e:jejak` 42 uji lulus (dijalankan per kelompok); `build:jejak` berhasil; `build:pages` 178 berkas identik; `tsc` dan ESLint bersih.
- **Beban:** 1 ruang × 50 bot dan 1 ruang × 100 bot dengan layar kelas tersambung: 0 putus dan 0 pesan ditolak; `dunia_kelas` 2 kali per detik (±1,4 KB dan ±2,8 KB), `papan` hanya saat berubah (±1,1 KB).
- **Ukuran kode:** layar pemain naik 0,48 KB gzip (batas 0,5 KB); konsol 98 KB gzip.
- **Penyesuaian:** bagian "Catatan Build" spesifikasi JS-10.

**Langkah pemilik proyek sesudah ZIP Build JS-10 di-push:**

1. Pastikan "Jejak: uji" hijau, dan langkah "Siapkan kunci Worker" menulis "Kunci Worker baru: KUNCI_TIKET.".
2. Hapus rahasia `KUNCI_COBA` dari Worker uji: dasbor Cloudflare → **Workers & Pages** → `jejak-setara-uji` → **Settings** → **Variables and Secrets**.
3. Masuk ke konsol, buka **Ruang**, buat ruang, lalu klik **Buka layar kelas** di laptop yang tersambung ke proyektor atau layar lebar.
4. Gabung dengan dua atau tiga HP, jalankan satu ronde pendek sampai pembahasan, lalu tutup ruang.
5. Kirim foto layar kelas dan catatan bila ada yang aneh.

**Lingkungan uji (15 Nov 2026).** Push pertama gagal di "Uji Jejak" karena dua alur kerja ruang coba belum terhapus (uji kerangka memeriksanya); sesudah keduanya dan `seed/kontrak-d1.sql` dihapus, "Jejak: uji" hijau dan langkah "Siapkan kunci Worker" menulis "Kunci Worker baru: KUNCI_TIKET.". Pemilik proyek mencoba satu ruang dari konsol: lobi layar kelas menampilkan kode, alamat, dan nama pemain; HP pemain menunggu di lobi; saat bermain, layar kelas menampilkan sisa waktu, jam cerita, peta kelas dengan titik pemain, 10 besar, dan kemajuan. Penghapusan rahasia `KUNCI_COBA` belum dikonfirmasi; rahasia itu tidak dipakai kode mana pun. Di peramban Windows, tanda ✓ di 10 besar tampil seperti √ karena huruf cadangan (catatan Plan JS-11).

## JS-22 — Pengaman biaya

- Status: **Selesai (16 Nov 2026)**: ulangan pemeriksaan "Jejak: hentikan" lulus (jendela penyamaran: `/api/sehat` menjawab `"darurat":true`, dan layar pemain menampilkan "Layanan sedang dihentikan sementara. Coba lagi nanti." untuk kode ABCDE). Sebelumnya: **Dibangun dan diuji (15 Nov 2026)**: AC-18 diterima pemilik proyek (`(a) terima kenaikan 0,59 KB`, 15 Nov 2026). Lingkungan uji: "Jejak: uji" hijau sesudah perbaikan setup-node, "pulihkan" mengembalikan layar pemain, dan satu ronde 1 pemain berjalan; pesan layanan berhenti belum terlihat di layar pemain saat "hentikan", walaupun keempat run "Jejak: hentikan" hijau (pemeriksaan `/api/sehat` di run itu hanya lulus bila `darurat: true`), jadi pemeriksaan itu diulang dengan jendela penyamaran (laporan, bagian "Pemeriksaan manual"). Sebelumnya: laporan lulus dengan catatan AC-18; menunggu keputusan pemilik proyek, push, dan langkah di lingkungan uji. Spesifikasi disetujui 15 Nov 2026 (D-1 sampai D-3 = a). Sebelumnya: **Spesifikasi ditulis (15 Nov 2026)**. Plan disetujui 15 Nov 2026 (`Setuju: JS-22`, usulan 1a sampai 10a). Sebelumnya: **Direncanakan (15 Nov 2026)**. Dibuat lewat usulan 14a JS-10 (14 Nov 2026); dikerjakan Sesi A sebelum JS-12, sehingga pengaman sudah ada sebelum uji coba kelas dan sebelum paket berbayar aktif. **Perbaikan alur kerja 15 Nov 2026:** "Jejak: uji" sesudah push Build merah di langkah `actions/setup-node@v5` ("Unable to locate executable file: pnpm"), sebelum uji mana pun berjalan, karena setup-node v5 menyiapkan cache pnpm otomatis dari `packageManager` di `package.json`. Kedua langkah setup-node di `jejak-uji.yml` kini memakai `package-manager-cache: false`, dan `kerangka.test.ts` memeriksanya (laporan, bagian "Perbaikan alur kerja sesudah push").
- Memenuhi: usulan 14a JS-10 butir 1, 2, 4, dan 5; catatan penutupan JS-04 (biaya permintaan pertama di isolat baru) dan Plan JS-22 (Workers Logs); catatan Build JS-10 (`sim:beban` di lingkungan uji).
- Bergantung pada: JS-10 (Selesai 15 Nov 2026).
- Ukuran: M.
- Keputusan terbuka yang perlu dijawab: tidak ada KT PRD 20 yang menahan JS-22.

**Temuan baru sejak usulan 14 (riset 15 Nov 2026, dokumentasi Cloudflare):**

1. Sejak 13 Nov 2026 dasbor Cloudflare punya **Spend Management** (Billing → Spend Management): batas pakai yang memblokir pemakaian dan email peringatan, terpisah untuk Workers dan Durable Objects, tanpa token API. Batas Workers berlaku untuk seluruh akun dan menghentikan pemanggilan baru semua Worker; biaya langganan Workers Paid tidak dihitung; pemblokiran tidak seketika, jadi pemakaian tercatat bisa sedikit melewati batas; batas yang dibuat di dasbor tidak otomatis punya penerima email. Jadi butir 5 cukup berupa langkah dasbor, dan alur kerja "Jejak: batas biaya" tidak perlu.
2. `limits.cpu_ms` hanya ditegakkan di jaringan Cloudflare untuk usage model Standard; paket gratis tetap 10 ms per permintaan. Batas 1.000 ms baru berguna sesudah paket berbayar (bawaannya 30 detik).
3. Invocation log Workers Logs merekam rincian permintaan beserta header (kemungkinan termasuk cookie sesi dan alamat IP), dan URL lengkap termasuk query string. Tiket layar kelas ada di query string `/ws/kelas/…?tiket=`. Wrangler punya pilihan `invocation_logs: false` (hanya log buatan aplikasi) dan `redact_query_string`. Workers Logs dan traces di lingkungan uji masih menyala dari dasbor sejak 14 Nov 2026.
4. HP pemain berhenti menyambung ulang pada kode tutup akhir (4000, 4003, 4004, 4005; JS-03 P-29), tetapi bila ruang sudah dihapus atau Worker menolak sambungan, WebSocket hanya melihat kode 1006 dan mencoba lagi setiap 8 detik tanpa batas. Satu kelas yang membiarkan tab terbuka bisa menghasilkan sekitar 450 permintaan per jam per HP.
5. GitHub Actions memperingatkan bahwa `actions/checkout@v4` dan `actions/setup-node@v4` berjalan di Node.js 20 yang dipensiunkan, dan label `ubuntu-latest` akan pindah ke Ubuntu versi berikutnya.

**Usulan:**

1. **Cakupan.** (a, saran) Lima bagian: pengaman alarm dan percobaan ulang di server (usulan 2), sambung ulang HP pemain yang berhenti (usulan 3), alur kerja darurat "Jejak: hentikan" (usulan 4), penghitung pemakaian per ruang (usulan 5), dan langkah dasbor Spend Management (usulan 6); ditambah observability (usulan 7), biaya permintaan pertama (usulan 8), dan pembaruan alur kerja Jejak (usulan 9). (b) Hanya usulan 2, 3, dan 6; sisanya ditunda ke JS-15.
2. **Pengaman alarm dan percobaan ulang** (usulan 14a butir 1): alarm tidak pernah dipasang kurang dari 1 detik dari sekarang; tenggat yang sama lewat lima kali berturut-turut digeser 60 detik dan dicatat sebagai galat; anggaran 200 alarm per ruang (ruang normal memakai kurang dari 20), lewat dari itu ruang berhenti memasang alarm dan menutup sambungan; kiriman D1 dicoba ulang paling lama 24 jam dengan jeda sampai 1 jam, lalu berhenti dan dasbor konsol menampilkan peringatan; penyimpanan ruang dihapus paling lambat 7 hari sesudah dibuat; `getAlarm()` dibaca sebelum menulis alarm sesudah Durable Object bangun. (a, saran) Seperti itu, dengan uji untuk setiap pengaman memakai jam tiruan. (b) Tanpa anggaran alarm per ruang (hanya jeda minimum dan pergeseran).
3. **Sambung ulang HP pemain** (temuan 4): (a, saran) sesudah 10 percobaan gagal berturut-turut, HP memeriksa `GET /api/publik/ruang/{KODE}`; bila ruang tidak ada, HP berhenti dengan pesan "Ruang ini sudah ditutup."; bila ada, percobaan berlanjut dengan jeda 30 detik; sesudah 10 menit gagal, HP berhenti dan menampilkan tombol "Coba lagi". Teks final ditetapkan di Specify. (b) Hanya batas 10 menit.
4. **Alur kerja darurat "Jejak: hentikan"** (usulan 14a butir 2): pilihan lingkungan (uji; produksi sesudah JS-15) dan aksi (hentikan atau pulihkan). "Hentikan" menyimpan rahasia Worker `DARURAT=1`; Worker menjawab 503 dengan pesan ramah untuk semua `/api/*` dan `/ws/*` (kecuali `/api/sehat`), dan setiap Durable Object yang bangun menghapus alarmnya, menutup sambungan, dan tidak memasang alarm lagi. "Pulihkan" menghapus rahasia itu. Memakai rahasia GitHub `CLOUDFLARE_API_TOKEN` yang sudah ada. (a, saran) Seperti itu. (b) Tanpa alur kerja; langkah dasbor manual untuk menonaktifkan Worker.
5. **Penghitung pemakaian per ruang** (usulan 14a butir 4): Durable Object menghitung sambungan WebSocket, pesan masuk, alarm, baris SQLite ditulis, dan baris D1 ditulis (dari hasil `batch`), lalu perkiraan permintaan Durable Object. Ringkasannya disimpan di `ruang.ringkasan_json` saat ruang ditutup (kolom sudah ada, tanpa migrasi), dan tampil di detail ruang sebagai angka dan persen kuota harian paket gratis. (a, saran) Hanya untuk admin. (b) Untuk admin dan guru pemilik.
6. **Spend Management** (usulan 14a butir 5, temuan 1): langkah bernomor di laporan dan Architecture 13, dijalankan pemilik proyek tepat sebelum mengaktifkan Workers Paid: email peringatan anggaran 3 USD, lalu batas pakai Workers dan Durable Objects masing-masing 5 USD, dengan email peringatan. (a, saran) Langkah dasbor saja. (b) Alur kerja dengan `cf billing spend-policies`, yang butuh token API berizin tagihan.
7. **Observability lingkungan uji** (temuan 3): (a, saran) `wrangler.jsonc` lingkungan uji menetapkan Workers Logs menyala dengan `invocation_logs: false` (hanya log galat buatan aplikasi, tanpa header) dan traces mati, sehingga setelan dasbor tidak tertinggal sesudah deploy; untuk diagnosis CPU per permintaan, invocation log dinyalakan sementara lewat dasbor (deploy berikutnya mematikannya lagi), dengan `redact_query_string` agar tiket tidak tercatat. Produksi mengikuti di JS-15. (b) Invocation log tetap menyala di lingkungan uji dengan `redact_query_string`, sampai ada guru atau siswa lain.
8. **Biaya permintaan pertama di isolat baru** (penutupan JS-04): (a, saran) investigasi berbatas waktu: profil CPU lokal pada permintaan pertama rute akun dan ruang, perbaiki bagian yang paling berat bila ada, lalu ukur di lingkungan uji dengan invocation log sementara; perubahan hanya dipertahankan bila terukur membantu, dan hasilnya dilaporkan walau tidak ada perbaikan. (b) Ditunda sampai ada galat CPU.
9. **Alur kerja Jejak** (temuan 5): (a, saran) `jejak-uji.yml` dan `jejak-admin-awal.yml` memakai `actions/checkout@v5` dan `actions/setup-node@v5` (Node 24) serta runner `ubuntu-24.04` yang dipatok. `deploy-pages.yml` (galeri) tidak disentuh. (b) Hanya versi aksi, runner tetap `ubuntu-latest`.
10. **`limits.cpu_ms`** (temuan 2): (a, saran) tidak dipasang di JS-22; masuk daftar langkah JS-15 (1.000 ms untuk Worker produksi dan uji sesudah paket berbayar). (b) Dipasang sekarang di lingkungan uji.

**Di luar cakupan:** batas biaya untuk produk lain, domain sendiri, perubahan batas ruang aktif (sudah di JS-10), dan pemakaian AI.

**Risiko:** (1) Pengaman alarm yang terlalu ketat bisa menutup ruang yang sah; anggaran 200 jauh di atas pemakaian normal, dan ruang yang kena anggaran dicatat sebagai galat. (2) `DARURAT` baru dibaca Durable Object sesudah pindah ke versi baru (beberapa menit); 503 dari Worker berlaku segera untuk permintaan baru. (3) Profil CPU lokal tidak sama dengan Cloudflare; ukuran akhir diambil dari lingkungan uji.

**Langkah pemilik proyek sesudah Build** (ditetapkan di Specify): menjalankan "Jejak: hentikan" lalu "pulihkan" sekali di lingkungan uji; memeriksa pemakaian satu ronde di detail ruang; menyiapkan langkah Spend Management untuk saat paket berbayar.

### Hasil Build dan Test JS-22 (15 Nov 2026)

Dibangun dalam mode ZIP. Rinciannya di [JS-22-hasil.md](tests/JS-22-hasil.md).

- **Perintah resmi:** `test:jejak` 933 dan `test:jejak:server` 54 uji lulus; uji ujung ke ujung `kelas`, `gabung`, dan `kerangka` lulus; `build:pages` 178 berkas identik; `tsc` dan ESLint bersih.
- **Beban:** 1 ruang × 50 bot: 0 putus; penghitung pemakaian sejalan dengan perkiraan JS-10.
- **Permintaan pertama:** calon perbaikan diukur dan tidak dipertahankan (di bawah syarat 15%).
- **Catatan AC-18:** kode layar pemain naik 0,59 KB gzip (perkiraan 0,3 KB); perlu keputusan pemilik proyek.

**Langkah pemilik proyek sesudah ZIP Build JS-22 di-push:**

1. Pastikan "Jejak: uji" hijau.
2. Tab **Actions** → **Jejak: hentikan** → **Run workflow**, pilih aksi `hentikan`. Sesudah hijau, buka layar pemain, ketik kode ruang mana pun, dan pastikan muncul "Layanan sedang dihentikan sementara. Coba lagi nanti."
3. Jalankan **Jejak: hentikan** lagi dengan aksi `pulihkan`, lalu pastikan layar pemain kembali normal.
4. Jalankan satu ronde pendek dari konsol, tutup ruangnya, lalu buka detail ruang dan kirim tangkapan layar bagian "Pemakaian ronde ini".

**Perkiraan ronde per hari di paket gratis (15 Nov 2026).** Kuota harian paket gratis: 100.000 permintaan Durable Object dan 100.000 baris tulis SQLite Durable Object, direset pukul 00.00 UTC (08.00 WITA). Satu ronde 15 menit memakai sekitar 280–370 permintaan Durable Object per pemain (Architecture 13.2: ±6,3 pesan per detik; `sim:beban` JS-10 dan JS-22 dengan bot yang terus bergerak: ±8,2 pesan per detik) dan sekitar 310 baris tulis SQLite per pemain. Jadi kelas 30 pemain memakai ±8.500–11.000 permintaan per ronde (sekitar 9 ronde per hari), dan kelas 40 pemain ±11.300–14.700 (sekitar 6–7 ronde per hari). Dengan cadangan untuk percobaan guru dan sambung ulang, pakai patokan **5 ronde per hari untuk 40 siswa dan 7 ronde untuk 30 siswa**. Pindah ke Workers Paid (US$5 per bulan, 1 juta permintaan Durable Object termasuk, sekitar 70–90 ronde 40 pemain) sebelum kelas sungguhan rutin, atau sebelum hari dengan lebih dari 5 ronde: di paket gratis, kuota yang habis menghentikan permainan sampai pukul 08.00 WITA berikutnya, dan batas CPU 10 ms tetap berlaku.

## JS-12 — Bank kejadian di konsol

- Status: **Selesai (16 Nov 2026)**: AC-8 diterima pemilik proyek (`AC-8: a`, kenaikan 0,85 KB); di-push dan dicoba di lingkungan uji (bagian "Lingkungan uji JS-12" di bawah). Sebelumnya: **Dibangun dan diuji (16 Nov 2026)**: laporan [JS-12-hasil.md](tests/JS-12-hasil.md) lulus dengan catatan AC-8 (ukuran kode layar pemain); menunggu keputusan pemilik proyek, push, dan langkah di lingkungan uji. Spesifikasi disetujui 15 Nov 2026 (D-1 sampai D-4 = a); Plan disetujui 15 Nov 2026 (usulan 1a sampai 16a). Urutan pemilik proyek: JS-12, JS-11, lalu JS-09.
- Memenuhi: JFR-41 sampai JFR-46 (PRD 9); PRD 11.1; Architecture 5.4, 10.5, dan 10.6; Permintaan A-7 (kalimat temuan validasi di konsol); catatan Plan JS-12 dari Build JS-10 (`paketSiapRuangBiasa`).
- Bergantung pada: JS-04 (akun, peran, dan tanda Peninjau) dan JS-05 (skema dan aturan konten), keduanya Selesai.
- Ukuran: L.
- Keputusan terbuka: **KT-03** dijawab pemilik proyek (15 Nov 2026) dengan saran PRD: admin dan guru menyunting draf, hanya admin yang menerbitkan. Cakupan suntingan guru ditanyakan di usulan 2.

**Keadaan sekarang.** Bank awal (16 kejadian, 23 rujukan, Paket inti 16) disemai sekali per basis data (JS-05): kejadian berstatus `tinjau` dengan satu versi `kerja`, semua rujukan `belum`. Belum ada kejadian terbit, jadi semua ruang dari konsol masih ruang uji (JS-10 P-3). Skema `zod` dan 28 kode temuan validasi sudah ada di `inti/konten/` (JS-05; Plan semula menulis 48, diralat di Specify); kalimat konsol untuk setiap temuan belum ada (Permintaan A-7). Tabel `kejadian`, `kejadian_versi`, `rujukan`, `paket`, `paket_kejadian`, dan `log_audit` sudah ada; tidak perlu migrasi.

**Percobaan Plan (15 Nov 2026).** Pratinjau yang memakai `DialogKejadian` dan `KartuDampak` layar pemain lewat import dinamis dari konsol membuat potongan kode terpisah yang juga dimuat layar pemain: layar pemain naik 0,81 KB gzip (122,72 menjadi 123,53 KB) dan konsol 0,92 KB, karena kedua komponen keluar dari potongan kode pemain. `DialogKejadian` juga mengimpor `assets/manifest.ts` dan `TEKS`, yang selama ini dijauhkan dari konsol (JS-04 dan JS-10).

**Usulan:**

1. **Cakupan.** (a, saran) Satu fitur L: daftar kejadian dengan saringan dan pencarian (JFR-41), penyunting dengan validasi langsung dan pratinjau (JFR-42), status dan versi (JFR-43, JFR-44), paket (JFR-46), pustaka rujukan dan verifikasi (JFR-45), serta catatan audit untuk aksi bank. Di luar cakupan: impor dan ekspor JSON (JFR-48, P1), statistik per kejadian (JS-13), halaman log audit (JFR-39), dan pengaturan umum (JFR-40). (b) Dibagi dua: JS-12a (daftar, penyunting, status, versi) lalu JS-12b (paket, pustaka, verifikasi).
2. **Siapa menyunting apa (KT-03).** Admin menyunting semua kejadian; hanya admin yang menerbitkan, mengarsipkan, dan menyusun paket (PRD 11.1). (a, saran) Guru membuat kejadian baru dan menyunting draf miliknya; kejadian bank awal dan milik orang lain hanya bisa dibaca dan dipratinjau guru. (b) Guru menyunting semua draf, termasuk bank awal.
3. **Versi.** (a, saran) Sesuai Architecture 10.5: setiap kejadian punya satu versi `kerja` yang bisa diubah; **Terbitkan** menyalinnya menjadi versi `terbit` bernomor baru yang tidak pernah berubah, dengan catatan perubahan. Kejadian terbit yang disunting tetap terbit dengan versi lamanya (ruang baru tetap memakai versi terbit), dan daftar menandainya "Ada perubahan belum terbit" sampai diterbitkan lagi. Halaman kejadian menampilkan riwayat versi terbit (nomor, tanggal, penerbit, catatan) dan isi setiap versi. (b) Menyunting kejadian terbit mengembalikan statusnya ke Draf, sehingga ruang baru tidak bisa memakainya sampai terbit lagi.
4. **Status dan aksi.** Draf → Siap tinjau → Terbit → Arsip (JFR-43). (a, saran) Tombol: **Simpan** (versi kerja, sesudah validasi lulus); **Ajukan** (Draf → Siap tinjau, pemilik atau admin); **Kembalikan ke draf** (admin); **Terbitkan** (admin; validasi lulus dan semua rujukannya terverifikasi; bila belum, tombol nonaktif dengan daftar rujukan yang belum); **Arsipkan** (admin; keluar dari semua paket dan dari pilihan ruang baru); **Pulihkan dari arsip** (admin, kembali ke Draf); **Hapus** (hanya draf yang belum pernah terbit dan belum pernah dipakai ruang). Setiap aksi dicatat di `log_audit`. (b) Tanpa Pulihkan dari arsip.
5. **Daftar kejadian (JFR-41).** (a, saran) Tabel: kode, judul, zona (ikon), topik, status, "ada perubahan belum terbit", jumlah rujukan belum terverifikasi, dan diubah; saringan zona, topik, status, dan "milik saya"; pencarian judul; tombol "+ Kejadian baru". Kode baru berikutnya `K-17`, `K-18`, … (Architecture 10.5). Kartu bersusun di bawah 1024 px. (b) Tanpa saringan topik.
6. **Penyunting (JFR-42).** (a, saran) Satu halaman berbagian: identitas (judul, zona, topik, jenis), set tokoh dan properti (1–4 pilihan dari aset Disetujui, dengan gambar kecil), situasi, Langkah 1 (pertanyaan, 4 opsi, kunci, umpan balik per opsi), Langkah 2 (3 opsi, tingkat, "yang terjadi"), kartu dampak (hak, kewajiban, 1–4 rujukan dari pustaka), dan petunjuk. Hitungan karakter di setiap kolom. Perubahan yang belum disimpan diingatkan saat meninggalkan halaman. (b) Penyunting JSON polos.
7. **Validasi langsung (Permintaan A-7).** (a, saran) `periksa.ts` dijalankan di konsol sesudah berhenti mengetik 300 ms, dan diulang di server saat simpan (Architecture 5.4). Ke-28 kode temuan mendapat kalimat tetap di `teks-konsol.ts` (ditulis di Specify); galat tampil di bawah kolomnya dan menahan Simpan, peringatan (`KAPITAL_TENGAH`, `RUJUKAN_TIDAK_DIPAKAI`) tidak menahan. (b) Validasi hanya saat Simpan.
8. **Pratinjau "seperti di HP".** (a, saran) Bingkai `iframe` berisi layar pemain dalam mode pratinjau (`/?pratinjau`), seukuran HP tegak 360 × 640 dan mendatar 731 × 411. Konsol mengirim isi kejadian lewat `postMessage` dengan pemeriksaan asal yang sama, dan layar pemain menampilkan dialog kejadian, umpan balik, dan kartu dampak yang sungguhan tanpa menyambung ke ruang. Konsol tidak memuat kode layar pemain; layar pemain naik paling banyak 0,4 KB gzip (diukur di Build). (b) Pratinjau tiruan di konsol: tanpa dampak ke layar pemain, tetapi tampilannya bisa berbeda dari HP. (c) Import dinamis komponen layar pemain: tampilan sama, tetapi layar pemain naik 0,81 KB (percobaan Plan).
9. **Pustaka rujukan (JFR-45).** (a, saran) Halaman `#/rujukan`: daftar dengan pencarian dan saringan status, tambah dan ubah (teks, sumber JDIH 1–3 alamat `https://`, catatan, kode Sehari Setara), dan daftar kejadian yang memakai setiap rujukan. Mengubah teks mengembalikan status ke `belum` (Architecture 10.5). Hanya akun bertanda Peninjau yang melihat tombol **Tandai terverifikasi** dan **Batalkan verifikasi**; nama dan tanggal tercatat otomatis. Rujukan yang dipakai kejadian tidak bisa dihapus. (b) Tanpa Batalkan verifikasi.
10. **Paket (JFR-46).** (a, saran) Halaman `#/paket` (admin): daftar paket; penyusun dengan nama, deskripsi, aktif, dan kejadian terbit atau siap tinjau yang bisa ditambah, dibuang, dan diurutkan dengan tombol naik dan turun; validasi Architecture 5.4 (1–64 kejadian, per zona tidak melebihi titik zona); tanda "Siap untuk ruang biasa" dari `paketSiapRuangBiasa`. Guru melihat paket hanya di dialog ruang baru (sudah ada). (b) Penyusun dengan seret dan lepas.
11. **Menu dan rute.** (a, saran) Menu konsol: Dasbor, Ruang, **Kejadian** (`#/kejadian`, `#/kejadian/{kode}`), **Rujukan** (`#/rujukan`), **Paket** (`#/paket`, admin), Akun, Sandi saya. Kartu dasbor "Rujukan belum terverifikasi" menautkan ke Rujukan. (b) Satu menu "Bank" dengan tiga tab.
12. **Suntingan bersamaan.** (a, saran) Setiap simpan membawa waktu ubah versi kerja yang dibaca; bila sudah berubah di server, simpan ditolak 409 dengan pesan untuk memuat ulang, tanpa menimpa suntingan orang lain. (b) Suntingan terakhir yang menang.
13. **Semai dan naskah Sesi B.** (a, saran) Tidak berubah: semai bank awal tetap sekali per basis data, sehingga suntingan konsol tidak pernah tertimpa (Architecture 10.6). Sesudah JS-12, perbaikan naskah dilakukan di konsol (naskah/STATUS.md); berkas naskah di repositori menjadi catatan sejarah bank awal. (b) Alur kerja untuk menyalin naskah repositori ke D1 sesudah semai pertama.
14. **Ruang biasa sesudah verifikasi.** Begitu semua kejadian Paket inti 16 terbit dengan rujukan terverifikasi, dialog ruang baru JS-10 otomatis membolehkan ruang biasa (`paketSiapRuangBiasa`). (a, saran) Tidak ada perubahan JS-10; langkah pemilik proyek sesudah Build memuat verifikasi 23 rujukan bank awal oleh akun Peninjau dan penerbitan 16 kejadian. (b) Tambahan tombol "Terbitkan semua yang siap" untuk admin.
15. **Ukuran dan kinerja.** (a, saran) Konsol tetap di bawah 350 KB gzip; layar pemain naik paling banyak 0,4 KB (mode pratinjau); daftar kejadian dan rujukan dimuat sekali per halaman (puluhan baris), tanpa halaman bertingkat. (b) Daftar dengan halaman bertingkat sejak awal.
16. **Uji.** (a, saran) Uji unit (izin per peran dan Peninjau, aturan status dan versi, kalimat ke-28 temuan, pratinjau `postMessage`), uji server (alur penuh: guru membuat dan mengajukan, Peninjau memverifikasi, admin menerbitkan, paket, lalu ruang biasa bisa dibuat; 409 suntingan bersamaan), dan uji ujung ke ujung (penyunting dengan validasi langsung, pratinjau HP, penerbitan, dan tampilan di 1280 × 720 serta HP 360 × 640). (b) Tanpa uji ujung ke ujung untuk pratinjau.

**Risiko:** (1) Penyunting adalah halaman konsol terbesar sejauh ini; isiannya banyak, jadi Specify perlu teks dan susunan yang rinci. (2) Pratinjau `iframe` memuat layar pemain sekali (sekitar 128 KB gzip) saat pertama dibuka; sesudahnya isi dikirim tanpa memuat ulang. (3) Verifikasi 23 rujukan adalah pekerjaan pemilik proyek atau guru bertanda Peninjau di luar kode; ruang biasa baru bisa dipakai sesudahnya.

**Langkah pemilik proyek sesudah Build** (ditetapkan di Specify): masuk sebagai akun bertanda Peninjau, memeriksa dan menandai 23 rujukan bank awal; sebagai admin, menerbitkan 16 kejadian; lalu membuat satu ruang biasa dari dialog ruang baru.

### Hasil Build dan Test JS-12 (16 Nov 2026)

Dibangun dalam mode ZIP. Rinciannya di [JS-12-hasil.md](tests/JS-12-hasil.md).

- **Perintah resmi:** `test:jejak` 950, `test:jejak:server` 55, `content:check:jejak` 254, dan uji ujung ke ujung 43 lulus; `build:pages` 178 berkas identik; `tsc` dan ESLint bersih.
- **Alur utama di server lokal:** guru bertanda Peninjau membuat dan mengajukan kejadian serta memverifikasi rujukannya, admin menerbitkannya sebagai versi 1 dan menyusun paket, lalu paket itu boleh dipakai untuk ruang biasa.
- **Penyesuaian:** tajuk `frame-ancestors 'self'` untuk bingkai pratinjau; pratinjau berbentuk lembar; 27 kode temuan; catatan rujukan dan deskripsi paket wajib (Catatan Build spesifikasi).
- **Catatan AC-8:** kode layar pemain naik 0,85 KB gzip untuk mode pratinjau (perkiraan 0,4 KB); perlu keputusan pemilik proyek.

**Langkah pemilik proyek sesudah ZIP Build JS-12 di-push:**

1. Pastikan "Jejak: uji" hijau.
2. Masuk konsol sebagai admin, buka **Kejadian**, lalu buka satu kejadian dan lihat pratinjaunya (Tegak dan Mendatar).
3. Bila akun Anda belum bertanda Peninjau, buka **Akun** dan centang Peninjau untuk akun Anda; lalu di **Rujukan**, periksa teks dan sumber setiap rujukan bank awal dan tandai yang sudah benar sebagai Terverifikasi.
4. Sesudah semua rujukan sebuah kejadian terverifikasi, terbitkan kejadian itu dengan catatan "Terbit pertama". Bila 16 kejadian Paket inti 16 sudah terbit, dialog **Ruang baru** membolehkan ruang biasa (kotak "Ruang uji" boleh tidak dicentang).
5. Kirim tangkapan layar penyunting dengan pratinjau dan, bila sudah sampai, dialog ruang baru tanpa ruang uji.

**Lingkungan uji JS-12 (16 Nov 2026).** Pemilik proyek (akun YAN, bertanda Peninjau) mencoba penyunting dengan pratinjau (judul berubah di pratinjau saat diketik), memverifikasi 21 dari 23 rujukan bank awal, dan menerbitkan 16 kejadian Paket inti 16 (semua berstatus Terbit dengan rujukan Lengkap). Dialog Ruang baru dengan Paket inti 16 tidak lagi menampilkan peringatan paket belum siap, jadi kotak "Ruang uji" kini boleh tidak dicentang untuk ruang biasa. Dua rujukan yang belum diverifikasi tidak dipakai kejadian Paket inti 16.

## JS-11 — Akhir ronde: rekap pribadi, riwayat ruang, hasil per ruang, ekspor CSV

- Status: **Selesai (20 Nov 2026)**: AC-22 diterima pemilik proyek (pilihan a, kenaikan 1,33 KB dicatat di PRD 21), "Jejak: uji" hijau untuk commit `e2e2a43`, dan keenam langkah di lingkungan uji berhasil (bagian "Penutupan JS-11"). Sebelumnya: **Dibangun dan diuji (20 Nov 2026)**: laporan [JS-11-hasil.md](tests/JS-11-hasil.md) lulus dengan catatan AC-22 (kode layar pemain naik 1,33 KB gzip, batas 1 KB). Spesifikasi disetujui 20 Nov 2026 (`Spesifikasi disetujui: JS-11`, dibaca sebagai D-1 a, D-2 a, D-3 a, D-4 a). Sebelumnya: **Spesifikasi ditulis (20 Nov 2026)** ([JS-11-akhir-ronde.md](specs/JS-11-akhir-ronde.md)). Plan disetujui 20 Nov 2026 dengan `Setuju: JS-11 (usulan 1a sampai 12a)`. Sebelumnya: **Direncanakan (16 Nov 2026)**. Urutan pemilik proyek: JS-12 (Selesai), JS-11, lalu JS-09. Dikerjakan dalam mode ZIP.
- Memenuhi: JFR-32 (rekap pribadi), JFR-38 (riwayat ruang), JFR-49 (hasil per ruang), JFR-53 (ekspor CSV); PRD 11.1 (ekspor dan cetak ringkasan; hapus data ruang oleh admin, PRD 13); Architecture 10.2 (`GET /api/ruang/{id}/ekspor`) dan aturan CSV (titik koma, koma desimal, BOM UTF-8, nama berkas); catatan Plan JS-11 dari JS-08 dan JS-10.
- Bergantung pada: JS-10 (Selesai). JS-13 (statistik) menunggu JS-11 dan JS-12.
- Ukuran: M.

**Keadaan sekarang.** Pesan `selesai` sudah punya skema `rekap` (judul, pilihan dan kunci Langkah 1, pilihan, tingkat, dan pilihan tepat Langkah 2, poin, rujukan), tetapi server ruang masih mengirim daftar kosong. Jawaban setiap pemain sudah tersimpan di SQLite ruang (dengan urutan pilihan) dan dikirim ke tabel D1 `peserta` dan `jawaban` lewat antrean kiriman (JS-08); `ruang.ringkasan_json` berisi pemakaian (JS-22). Halaman Ruang di konsol hanya menampilkan ruang yang belum ditutup; detail ruang menampilkan pemain, kunci, keluarkan, tutup, dan pemakaian. Belum ada riwayat, hasil, ekspor, atau hapus data.

**Usulan:**

1. **Cakupan.** (a, saran) Rekap pribadi di layar pemain, kiriman akhir ke D1, riwayat ruang, hasil per ruang dengan rincian jawaban, ekspor CSV peserta dan jawaban, halaman hasil yang rapi dicetak, hapus data satu ruang (admin), dan ikon centang di 10 besar layar kelas (catatan JS-10). Di luar cakupan: statistik lintas ruang (JS-13), masa simpan otomatis (pengaturan, JFR-40), dan halaman log audit. (b) Tanpa hapus data ruang dan cetak.
2. **Rekap pribadi (JFR-32).** (a, saran) Server ruang mengisi `selesai.rekap` dari jawaban pemain itu dan isi kejadian yang dipakai ruang: setiap kejadian yang dibuka, dengan pilihan dan kunci Langkah 1, pilihan, tingkat, dan pilihan tepat Langkah 2, poin, dan teks rujukan. Layar akhir pemain menampilkan skor, peringkat, lalu daftar rekap yang bisa digulir. Rekap tetap tersedia bila pemain menyambung ulang sebelum ruang dihapus. (b) Rekap lewat rute API terpisah sesudah ronde.
3. **Dua kalimat refleksi (JFR-32).** (a, saran) Dua kalimat pemantik tetap yang sama untuk semua pemain, misalnya "Satu hak yang kupelajari hari ini adalah …" dan "Satu kewajiban yang akan kulakukan minggu ini adalah …"; teks final ditetapkan di Specify dan bisa ditinjau Sesi B. (b) Kalimat refleksi per kejadian di naskah, yang butuh pekerjaan Sesi B lebih dulu.
4. **Kiriman akhir ke D1.** (a, saran) Saat ronde selesai, server ruang menulis skor akhir, peringkat akhir, waktu skor, ketepatan Langkah 1, dan jumlah kejadian ke `peserta`, serta ringkasan ruang (jumlah pemain, rata-rata skor, sebaran tingkat) ke `ruang.ringkasan_json` di samping pemakaian; penghapusan penyimpanan ruang tetap menunggu antrean kosong (JS-08, JS-22). (b) Hasil dihitung dari `jawaban` setiap kali halaman hasil dibuka, tanpa kolom akhir.
5. **Riwayat ruang (JFR-38).** (a, saran) Halaman Ruang mendapat dua bagian: "Berjalan" (seperti sekarang) dan "Riwayat" (ruang yang sudah ditutup), dengan saringan rentang tanggal, label kelas, dan guru (admin saja), 50 baris per halaman dengan tombol "Muat lebih banyak", serta tautan ke hasil. Guru hanya melihat ruang miliknya. (b) Riwayat sebagai halaman `#/riwayat` tersendiri.
6. **Hasil per ruang (JFR-49).** (a, saran) Halaman `#/ruang/{id}` untuk ruang yang sudah selesai atau ditutup menampilkan ringkasan (tanggal, durasi, paket, jumlah pemain, rata-rata skor, ketepatan Langkah 1, tanda Ruang uji), peringkat lengkap (peringkat, nama samaran, nomor absen bila aktif, skor, jumlah kejadian, ketepatan Langkah 1, sebaran tingkat Langkah 2, waktu skor), dan rincian jawaban per pemain yang dibuka dari barisnya. (b) Rincian jawaban hanya lewat CSV.
7. **Ekspor CSV (JFR-53).** (a, saran) Dua tombol: "Unduh CSV peserta" dan "Unduh CSV jawaban", dari `GET /api/ruang/{id}/ekspor?jenis=…`, dengan titik koma, koma desimal, BOM UTF-8, dan nama berkas `jejak-setara_{label-kelas}_{tanggal}_{jenis}.csv` (Architecture). Sel yang diawali `=`, `+`, `-`, atau `@` diberi tanda kutip tunggal agar tidak dijalankan Excel sebagai rumus. Kolom final ditetapkan di Specify. (b) Satu CSV gabungan.
8. **Cetak ringkasan (PRD 11.1).** (a, saran) Tombol "Cetak" memakai cetak peramban dengan gaya cetak khusus (tanpa menu, tabel peringkat utuh, satu halaman A4 bila muat). (b) Tanpa cetak.
9. **Hapus data ruang (PRD 13).** (a, saran) Admin bisa menghapus data satu ruang yang sudah ditutup dari halaman hasil, dengan konfirmasi mengetik label kelas; peserta dan jawaban ikut terhapus, dan aksi dicatat di log audit. Guru tidak bisa menghapus. (b) Ditunda ke fitur pengaturan.
10. **Layar kelas: ikon centang.** (a, saran) Tanda ✓ di 10 besar diganti ikon `ikon_centang`, karena di peramban Windows tampil seperti √ (catatan JS-10). (b) Ditunda.
11. **Ukuran.** (a, saran) Layar pemain naik paling banyak 1 KB gzip untuk layar rekap; konsol tetap di bawah 350 KB. Pesan `selesai` dengan 16 kejadian berukuran sekitar 10 KB, di bawah batas pesan server. (b) Rekap dimuat terpisah sesudah ronde (usulan 2b).
12. **Uji.** (a, saran) Uji unit (penyusun rekap, ringkasan, CSV termasuk BOM, titik koma, koma desimal, dan perlindungan rumus), uji server (ronde penuh lalu hasil, ekspor, dan hapus), dan uji ujung ke ujung (rekap di HP, riwayat, hasil, unduh CSV, dan tampilan cetak). (b) Tanpa uji ujung ke ujung untuk cetak.

**Risiko:** (1) Rekap bergantung pada isi kejadian yang dipakai ruang; versi yang dipakai ruang disalin ke server ruang saat ruang dibuat, jadi rekap tetap benar walau kejadian diterbitkan ulang sesudahnya. (2) Ruang uji tetap tampil di riwayat dengan tanda "Ruang uji" dan tidak masuk statistik JS-13. (3) CSV dari ruang dengan nama samaran yang diawali tanda minus atau sama dengan harus tetap terbaca benar; uji memastikan perlindungan rumus tidak mengubah isi yang aman.

**Langkah pemilik proyek sesudah Build** (ditetapkan di Specify): satu ronde pendek dengan dua atau tiga HP sampai rekap tampil, lalu membuka riwayat dan hasil ruang di konsol, mengunduh kedua CSV dan membukanya di Excel, dan mencoba cetak. Rinciannya tujuh langkah di spesifikasi JS-11, bagian "Rencana uji", subbagian "Manual (AGENTS 9) dan lingkungan uji".

### Specify JS-11 (20 Nov 2026)

Dikerjakan dalam mode ZIP dari `main` sesudah commit 5edde25. Spesifikasinya [JS-11-akhir-ronde.md](specs/JS-11-akhir-ronde.md), dengan 35 butir perilaku dan 24 kriteria penerimaan.

- **Keputusan penting:**
  - Rekap memuat kejadian yang Langkah 1-nya sudah dikunci (menyempurnakan usulan 2a), karena skema `selesai` JS-02 mewajibkan pilihan Langkah 1; `PROTOKOL_VERSI` tetap 2 (P-1 dan P-2).
  - Migrasi `0002_peserta_dikeluarkan.sql` menambah kolom `peserta.dikeluarkan`, karena D1 belum bisa membedakan pemain yang dikeluarkan (P-10).
  - Peringkat akhir juga ditulis untuk ruang yang ditutup server di tengah ronde, dan dihitung ulang bila peringkat berubah sesudah ronde berakhir (P-12 dan P-13).
  - `ruang.ringkasan_json` mendapat kunci `hasil` sebagai salinan ringkas untuk JS-13 (P-14).
  - Ketepatan Langkah 1 memakai jawaban yang Langkah 1-nya dikunci sebagai penyebut (P-21).
  - Teks riwayat memakai kelompok `riwayatRuang`, karena kelompok `riwayat` sudah dipakai JS-12.
  - Label "✓ Jawaban tepat" di pembahasan ikut diganti ikon `ikon_centang`; dua teks JS-10 yang berubah dicatat di spesifikasi untuk uji AC-25 JS-10 (P-34).
- **Pengukuran di luar repositori:** pesan `selesai` Paket inti 16 berukuran sekitar 9,3–9,5 KB (sekitar 2,8 KB sesudah gzip) dan paling besar sekitar 92 KB untuk 64 kejadian; penyusun CSV jawaban di Node memakan 1,7 ms (40 pemain × 16 kejadian), 3,5 ms (100 × 16), dan 12,3 ms (100 × 64).
- **DRAF yang menunggu pemilik proyek:** D-1 kalimat refleksi (saran Pasangan 1 Sesi B), D-2 rekap sesudah ruang ditutup (saran: tetap tampil), D-3 hapus data ruang oleh guru (PRD 11.1 berbeda dengan usulan 9a; saran: admin saja), dan D-4 pemain yang dikeluarkan di hasil (saran: tabel terpisah).
- **Galeri:** `build:pages` tetap menghasilkan 178 berkas yang identik byte dengan `main`.

### Tanggapan permintaan Sesi B dan C (Specify JS-11, 20 Nov 2026)

Dibaca dari ZIP `main` sesudah commit 5edde25 (20 Nov 2026): `naskah/STATUS.md`, `naskah/refleksi.md`, `naskah/panduan-guru.md`, dan `Daftar_Aset.md`.

| Kode | Permintaan singkat | Tanggapan Sesi A | Status |
|---|---|---|---|
| A-12 (Sesi B) | Kalimat refleksi untuk rekap JS-11 (tiga pasangan di `refleksi.md`, saran Pasangan 1) dan urutan menutup ruang agar siswa sempat menyalin refleksi | Pasangan 1 dipakai sebagai DRAF D-1, dengan Pasangan 2 dan 3 sebagai alternatif; teks finalnya masuk `teks.ts` saat Build. Urutan menutup ruang dijawab di P-8 dan DRAF D-2: rekap tetap tampil sesudah ruang ditutup | **Diterapkan (Specify JS-11, 20 Nov 2026)**; Sesi B mengubah statusnya di `naskah/STATUS.md` |
| A-13 (Sesi B) | Draf panduan guru satu halaman untuk Plan JS-16 | Dicatat di "Catatan untuk Plan berikutnya" untuk Plan JS-16, beserta tujuh butir yang perlu diperiksa ulang | Diterima; dikerjakan di Plan JS-16 |
| Sesi C | Tidak ada permintaan baru | JS-11 tidak membutuhkan aset gambar baru. C-8 dan C-13 sudah diterapkan (tanggapan Plan JS-10) | Tidak ada perubahan di berkas Sesi C |

### Hasil Build dan Test JS-11 (20 Nov 2026)

Dibangun dalam mode ZIP dari `main` sesudah commit 5edde25. Rinciannya di [JS-11-hasil.md](tests/JS-11-hasil.md).

- **Perintah resmi:** `content:check:jejak` 254, `test:jejak` 1.005, `test:jejak:server` 57, dan uji ujung ke ujung 44 lulus (per kelompok seperti JS-10); `build:jejak` berhasil; `build:pages` 178 berkas identik; `tsc` dan ESLint berkas Jejak bersih.
- **Beban:** 1 ruang × 50 bot sampai ronde berakhir: 50 bot menerima `selesai` dan 50 rekap lolos skema; `selesai` rata-rata 1,3 KB; 50 baris peserta berperingkat di D1; 0 putus dan 0 pesan ditolak.
- **Kinerja CSV:** penyusun CSV jawaban 100 × 16 memakan 2,1 ms (4,3 ms bersama penyusun rincian); 100 × 64 memakan 17,9 ms bersama rincian.
- **Penyesuaian:** bagian "Catatan Build" spesifikasi JS-11.
- **Catatan AC-22:** kode layar pemain naik 1,33 KB gzip (layar rekap 0,88 KB, teks 0,27 KB, logika 0,21 KB), di atas batas 1 KB; konsol 130,4 KB gzip. Pilihan di laporan uji: (a, saran) terima; (b) kembali ke Specify untuk mengurangi isi rekap di HP.

**Langkah pemilik proyek sesudah ZIP Build JS-11 di-push** (dari spesifikasi, bagian "Rencana uji"):

1. Pastikan "Jejak: uji" hijau, termasuk langkah migrasi D1 yang menerapkan `0002`.
2. Jalankan satu ronde pendek dengan dua atau tiga HP sampai rekap tampil, salin satu kalimat refleksi, lalu tutup ruang dan pastikan rekap tetap tampil dengan pita.
3. Di konsol, buka **Ruang**, lalu tab **Riwayat**; coba saringan, buka hasil ruang tadi, dan buka satu rincian.
4. Unduh CSV peserta dan CSV jawaban, lalu buka keduanya di Excel: kolom terpisah, huruf Indonesia tampil benar, dan angka desimal memakai koma.
5. Klik **Cetak** dan periksa pratinjau cetaknya, atau simpan sebagai PDF.
6. Sebagai admin, hapus data satu ruang uji, lalu pastikan ruang itu hilang dari Riwayat.
7. Kirim tangkapan layar rekap di HP, hasil di konsol, dan CSV di Excel.

### Penutupan JS-11 (20 Nov 2026)

Dikerjakan dalam mode ZIP. Pemilik proyek mengirim keputusan AC-22 dan hasil langkah di lingkungan uji pada 20 Nov 2026:

- **Keputusan AC-22:** (a), kenaikan 1,33 KB gzip kode layar pemain diterima dan dicatat di PRD bagian 21. Layar pemain kini 122,24 KB dari anggaran 200 KB.
- **Lingkungan uji.** "Jejak: uji" hijau untuk commit `e2e2a43`, termasuk langkah migrasi D1 yang menerapkan `0002`.
- **Percobaan pemilik proyek:** ronde pendek dengan 5 HP (rekap tampil, refleksi disalin, lalu ruang ditutup dan rekap tetap tampil), tab Riwayat dengan saringan, hasil, dan rincian, serta hapus data ruang uji, semuanya berhasil. Kedua CSV terbuka benar di Excel (kolom, huruf, dan desimal koma), dan tampilan cetak atau PDF rapi.
- **Pemeriksaan rujukan di konsol uji** (catatan Specify JS-11 untuk Plan JS-16): K-06 dan K-11 berstatus Terbit; kode rujukan di saringan "Belum" masih ditunggu (catatan Plan JS-16 di "Catatan untuk Plan berikutnya").
- Laporan [JS-11-hasil.md](tests/JS-11-hasil.md) mendapat bagian "Pemeriksaan di lingkungan uji" dan keputusan pemilik proyek. Kode game tidak berubah sejak Build.

## JS-09 — Skill dan kotak bantuan

- Status: **Selesai (21 Nov 2026)**: AC-23 diterima pemilik proyek (pilihan a, kenaikan 4,64 KB dicatat di PRD 21), "Jejak: uji" hijau untuk commit `9b0edec`, dan percobaan di lingkungan uji berhasil (bagian "Penutupan JS-09"). Sebelumnya: **Dibangun dan diuji (21 Nov 2026)**: laporan [JS-09-hasil.md](tests/JS-09-hasil.md) lulus dengan catatan AC-23 (kode layar pemain naik 4,64 KB gzip, batas 4 KB). Spesifikasi disetujui 21 Nov 2026 (`Spesifikasi disetujui: JS-09`, dibaca sebagai D-1 a, D-2 a, D-3 a). Sebelumnya: **Spesifikasi ditulis (21 Nov 2026)** ([JS-09-skill.md](specs/JS-09-skill.md)). Plan disetujui 21 Nov 2026 dengan `Setuju: JS-09 (usulan 1a sampai 16a)`. Sebelumnya: **Direncanakan (20 Nov 2026)**. Diperiksa sebelum Plan (AGENTS 4.1 langkah 1): JS-11 Selesai 20 Nov 2026 dengan laporan Lulus (AC-22 diterima), dan JS-08, satu-satunya dependensi JS-09, Selesai 13 Nov 2026. Urutan JS-10, JS-22, JS-12, JS-11, lalu JS-09 ditetapkan pemilik proyek 14 Nov 2026 (bagian "Keputusan urutan fitur"). Dikerjakan dalam mode ZIP dari `main` sesudah commit `e2e2a43`. Maket diperlihatkan di balasan Gerbang 1 dan tidak disimpan di repositori. Server tetap memakai paket gratis Cloudflare.
- Memenuhi: JFR-23 (kotak bantuan di setiap zona, milik setiap pemain, muncul lagi 90 detik sesudah diambil), JFR-24 (Lari cepat, Kompas kejadian, dan Petunjuk; paling banyak 2 muatan per skill; +1 muatan Kompas untuk jawaban "tepat" di Langkah 2), dan JFR-26 (guru mematikan skill tertentu untuk satu ruang). Ditambah PRD 8.4 (Petunjuk tidak mengurangi skor) dan 8.5; Architecture 5.3, 6.3 (`pakai_skill`, `pribadi`, `kompas`, `petunjuk`), 8.2 (kecepatan Lari cepat), dan 8.5; Design System 3.3, 3.4, 9, 10, 11, dan 13; serta catatan Plan JS-09 dari JS-08 dan Specify JS-11.
- Bergantung pada: JS-08 (Selesai, 13 Nov 2026). Memakai juga JS-10 (dialog Ruang baru), JS-11 (CSV dan rincian hasil), dan JS-12 (pratinjau penyunting), semuanya Selesai.
- File yang dibuat/diubah (rencana; dipastikan di Specify):
  - Inti: `inti/aturan.ts` (kotak yang dilewati satu ruas gerak, toleransi akhir Lari cepat, dan sasaran Kompas di antara dua titik aktif) dan `inti/ruang.ts` (`skillAktif` di `skemaRuangBaru`), beserta ujinya. `inti/protokol.ts` tidak berubah.
  - Server: baru `src/ruang/skill-ruang.ts` (aturan skill ruang yang murni: pakai skill, ambil kotak, sasaran dan tiba Kompas, serta Petunjuk); diubah `src/ruang/inti-ruang.ts` (`pakai_skill`, deteksi kotak pada `gerak`, pemeriksaan tiba Kompas di putaran 100 ms, `pribadi` berisi muatan, dan +1 Kompas), `src/ruang/kejadian-ruang.ts` (Petunjuk di jawaban dan `petunjuk_dipakai` di baris D1, dikirim ulang saat dialog dibuka lagi), `src/ruang/RuangJejak.ts` (tabel `skill` dan `petunjuk`, serta pemulihan), `src/ruang/peta-kampung.ts` (daftar kotak), `src/api/ruang.ts` (`skillAktif` dari permintaan), serta `src/db/ruang.ts` dan `src/ekspor/csv.ts` (Petunjuk di rincian dan kolom CSV).
  - Layar pemain: baru `pemain/TombolSkill.tsx` dan `pemain/dunia/skill.ts`; diubah `pemain/App.tsx`, `pemain/LayarDunia.tsx`, `pemain/LayarPratinjau.tsx`, `pemain/dunia/mesin.ts`, `gerakDiri.ts`, `pemainLain.ts`, `penggambar.ts`, `petaKampung.ts`, `aset.ts`, `bersama/DialogKejadian.tsx`, `bersama/dialogKeadaan.ts`, `bersama/TombolPilihan.tsx`, `teks.ts`, dan `styles/jejak.css`.
  - Konsol: `admin/halaman/Ruang.tsx` (pilihan skill di dialog Ruang baru), `admin/halaman/DetailRuang.tsx` dan `admin/halaman/HasilRuang.tsx` (skill yang aktif dan tanda Petunjuk), `teks-konsol.ts`, dan `styles/kelas.css`; bila usulan 16a dipilih, juga kartu dasbor "Ruang yang sedang berjalan".
  - Uji: baru folder `app/jejak-setara/__tests__/skill/` (aturan, deteksi kotak, sasaran Kompas, dialog Petunjuk, HUD, dan formulir), baru `server/jejak-setara/uji/skill.uji-server.ts`, dan baru `e2e/jejak-setara/skill.uji.ts`; diubah `__tests__/kerangka.test.ts` (teks), uji CSV dan hasil JS-11, `scripts/jejak-setara/simulasi-beban.mjs` (bot yang mengambil kotak dan memakai skill), dan pembantu uji ruang.
  - Dokumen: `specs/JS-09-skill.md` (Specify), `tests/JS-09-hasil.md` dan tangkapan layar (Test); Architecture 5.3, 6.3, 8.2, dan 8.5; Design System 3.3, 3.4, 9, 10, dan 13; PRD 21; dan dokumen ini.
  - Tidak disentuh: `package.json`, lockfile, alur kerja, `server/jejak-setara/wrangler.jsonc`, migrasi D1, pesan protokol (`PROTOKOL_VERSI` tetap 2), kode dan dokumen Sehari Setara, galeri, berkas Sesi B, dan berkas Sesi C.
- Migrasi D1: tidak ada. Kolom `jawaban.petunjuk_dipakai` sudah ada sejak `0001_awal.sql` dan kini bernilai 1 bila Petunjuk dipakai. Penyimpanan ruang mendapat tabel `skill` dan `petunjuk` dengan `CREATE TABLE IF NOT EXISTS`, sehingga ruang lama tetap jalan (usulan 12).
- Pesan protokol baru/berubah: tidak ada. `pakai_skill`, `pribadi` (muatan, `aktifSampai`, dan `kotakMenunggu`), `kompas`, `petunjuk`, dan `pemberitahuan` sudah ada di skema JS-02 dan kini diisi server. `ambil_kotak` tetap di skema, tetapi tidak dikirim layar pemain (usulan 3). Rute API tidak bertambah; `POST /api/ruang` menerima `skillAktif`.
- Aset yang dibutuhkan: tidak ada aset baru. JS-09 memakai sembilan aset Disetujui (6 Nov 2026): `ikon_lari`, `ikon_kompas`, dan `ikon_petunjuk` (I-01 sampai I-03); `tanda_kotak_sepatu`, `tanda_kotak_kompas`, dan `tanda_kotak_buku` (T-04 sampai T-06); `tanda_kompas` (T-09); `tanda_debu` (T-11); dan `tanda_kilau` (T-12). Kotak teropong dan karcis (T-07 dan T-08) menunggu JS-18, dan efek suara `sfx_kotak` serta `sfx_skill` menunggu JS-14.
- Hasil percobaan risiko (20 Nov 2026, di luar repositori; `main` sesudah commit `e2e2a43` dengan dependensi terpasang; Node 22.23, Chromium, mesin agen):
  - **Maket di game sungguhan.** Server lokal yang sama dengan uji ujung ke ujung; tombol skill, kotak, panah Kompas, pita, dan Petunjuk disisipkan ke halaman yang sedang berjalan tanpa mengubah berkas repositori. Ukuran: HP 640 × 360, HP 731 × 411, HP dengan bilah peramban 915 × 356 (dunia 610 × 343 px), laptop 1366 × 657 (dunia 960 × 540 px), dan laptop 1280 × 720.
    - Kolom tiga tombol di atas Periksa (Design System 3.3) menabrak peta mini di HP 640 × 360 dan HP dengan bilah peramban, dan hanya muat di HP 731 × 411 (jarak 48 px). Susunan lengkung di sekitar Periksa berjarak sedikitnya 80 px dari peta mini di ketiga ukuran HP, 10 px antartombol, dan 20 px dari Periksa. Di laptop, kolom di kanan bawah dengan tanda tombol 1, 2, 3 muat.
    - Pita "Kotak sepatu: +1 Lari cepat" (Press Start 2P 13 px) selebar 387 px menabrak peta mini di HP dengan bilah peramban dan hanya berjarak 2 px dari peta mini di HP 640 × 360. Pita "+1 Lari cepat" selebar 205 px berjarak sedikitnya 78 px.
    - Panah Kompas 7 × 7 hanya 13–16 px di HP dan sulit terlihat; bila digambar dua kali lebih besar, 27–32 px. Peti kotak 14 × 12 tampak 27–32 × 23–27 px di HP.
    - Petunjuk di Langkah 1, dengan kalimat petunjuk K-13 (73 karakter), K-14 (94 karakter), dan kalimat 120 karakter (batas Architecture 5.4): tanpa petunjuk, isi dialog tidak meluap di semua ukuran. Kotak petunjuk di atas pilihan membuat isi meluap 20 px di HP 640 × 360 dan 37 px di HP dengan bilah peramban. Bila di tampilan ringkas kotak petunjuk menggantikan pertanyaan, luapannya 0 px di HP 640 × 360 dan 731 × 411, dan 10 px di HP dengan bilah peramban (isi bisa digulir). Kaki dialog dengan empat tombol (Tutup, Situasi, Petunjuk, dan Kunci jawaban) tetap satu baris di semua ukuran, dengan setiap tombol setinggi 48 px.
  - **Lari cepat dan pemeriksaan gerak.** `periksaGerak` asli dengan anggaran jarak JS-07; 3.000 percobaan per varian, lari 6 detik di tengah perjalanan lurus 11 detik, laporan setiap sekitar 100 ms. Jaringan baik (40 ms ditambah jitter rata-rata 20 ms): 0 laporan ditolak di semua varian. Jaringan buruk (80 ms ditambah jitter rata-rata 40 ms) tanpa toleransi akhir: paling banyak 30 dari 309.000 laporan (0,010%) ditolak saat lari berakhir; dengan toleransi 300 ms, paling banyak 4 (0,001%); dengan toleransi 500 ms, 0 di semua varian, termasuk galat taksiran jam ±100 ms dan lari yang dimulai saat tombol ditekan. Kontrol tanpa lari: 7 dari 18,5 juta laporan ditolak.
  - **Deteksi kotak.** 20.000 lintasan lurus per varian dengan sudut acak ±30°. Pemeriksaan ruas dari posisi sah sebelumnya ke posisi baru menangkap 100% lintasan yang lewat paling jauh 12 px dari pusat kotak, untuk berjalan dan berlari serta laporan setiap 100 ms dan 166 ms (ruang lebih dari 50 pemain), dan 0% lintasan yang lebih jauh. Pemeriksaan posisi laporan saja luput 10–50% di tepi jangkauan saat berlari atau dengan laporan 166 ms. `ambil_kotak` dari layar pemain yang diperiksa terhadap posisi sah terakhir di server: tanpa toleransi 0% tertangkap, dengan toleransi 8 px 40–100%, dan dengan toleransi 16 px 85–100%, tetapi lebih longgar dari aturan 12 px.
  - **CPU server** (Node): pemeriksaan 24 kotak untuk satu laporan gerak 0,14 µs, atau 0,14 ms per detik untuk 100 pemain yang terus bergerak; sasaran Kompas 0,13–0,47 µs untuk 16–128 titik; pemeriksaan tiba Kompas 0,29 µs per putaran untuk 100 pemain.
  - **Ukuran kode.** Prototipe HUD skill, kotak, panah, debu, Lari cepat, Petunjuk di dialog dan pratinjau, penanganan pesan, dan teks di salinan repositori (di luar repositori), lalu `build:jejak`: kode layar pemain 122,24 → 125,06 KB gzip (+2,82 KB), gaya 5,82 → 6,19 KB (+0,37 KB), dan kode konsol +0,40 KB karena teks bersama. Worker +0,24 KB tanpa logika server; logika server diperkirakan menambah 1–3 KB.
  - **Penyimpanan dan jaringan** (perkiraan): satu baris tulis per perubahan muatan atau Petunjuk, sekitar 2.000 baris penyimpanan ruang per ronde 40 pemain (20 ambil kotak, 20 pakai skill, dan 5 Petunjuk per pemain), jauh di bawah kuota harian paket gratis 100.000. `pribadi` tambahan sekitar 0,25 KB per perubahan, atau sekitar 12 KB per pemain per ronde. Baris D1 tidak bertambah, karena `petunjuk_dipakai` ikut baris jawaban yang sudah diantrekan.
  - **Galeri.** `build:pages` sesudah perubahan dokumen Plan ini: 178 berkas, identik byte dengan build `main`.

**Keadaan sekarang.** Aturan skill dan kotak sudah ada di `inti/aturan.ts` sejak JS-02 (muatan maksimum, lama aktif, jeda 2 detik, `bolehPakaiSkill`, `pakaiSkill`, `tambahMuatanKompas`, `kotakSiap`, dan `kejadianTerdekat`), dan skema pesannya sudah ada di `inti/protokol.ts`. Server mengabaikan `pakai_skill` dan `ambil_kotak`, dan `pribadi` selalu berisi muatan 0, `aktifSampai` kosong, dan `kotakMenunggu` kosong. Peta memuat 24 kotak (tiga per zona: sepatu di Z3, Z4, dan Z6; kompas di Z1 dan Z5; buku di Z2, Z7, dan Z8), tetapi layar pemain belum menggambarnya. Ruang menyimpan ketiga skill P0 sebagai aktif (`SKILL_P0` di `api/ruang.ts`), dan dialog Ruang baru belum memuat pilihan skill. `jawaban.petunjuk_dipakai` di D1 selalu 0.

**Usulan:**

1. **Cakupan.** (a, saran) Ketiga skill P0 dengan aturan PRD 8.5 yang sudah ada di `inti/aturan.ts`: muatan paling banyak 2, Lari cepat ×1,6 selama 6 detik, Kompas 20 detik, Petunjuk sekali pakai, jeda 2 detik untuk skill yang sama, dan skill tidak bisa dipakai selama dialog terbuka kecuali Petunjuk. Ditambah 24 kotak bantuan `kampung.json`, +1 Kompas untuk jawaban "tepat", tombol skill di HUD, pilihan skill di dialog Ruang baru, Petunjuk di CSV jawaban dan rincian hasil, dan pratinjau Petunjuk di penyunting kejadian. Skill hanya bisa dipakai selama status `main`. Di luar cakupan: Teropong dan Angkot (JS-18), efek suara (JS-14), statistik Petunjuk lintas ruang (JS-13), dan nilai bawaan skill di pengaturan umum (JS-19). (b) Tanpa pratinjau Petunjuk dan tanpa tanda di rincian hasil: sedikit lebih kecil, tetapi penulis kejadian tidak bisa melihat kalimat petunjuk seperti di HP.
2. **Muatan awal dan jeda ronde.** (a, saran) Setiap ronde mulai dengan 0 muatan, karena PRD 8.5 hanya menyebut kotak dan jawaban "tepat" sebagai sumber muatan. Saat ronde dilanjutkan sesudah jeda, waktu aktif skill dan waktu muncul lagi kotak digeser sebesar lama jeda, seperti `berakhirPada`, sehingga Kompas atau Lari cepat yang sedang aktif tidak habis selama dijeda. Muatan, waktu aktif, dan kotak yang sudah diambil tetap saat pemain menyambung ulang. (b) 1 muatan untuk setiap skill aktif saat ronde dimulai, agar siswa langsung mencoba skill; menyimpang dari PRD 8.5 dan dicatat di PRD 21. (c) Waktu skill tetap berjalan selama jeda: lebih sederhana, tetapi skill yang aktif saat guru menjeda terbuang.
3. **Mengambil kotak.** (a, saran) Server mendeteksi sendiri dari setiap laporan `gerak` yang diterima: kotak terambil bila ruas dari posisi sah sebelumnya ke posisi baru lewat paling jauh 12 piksel dari pusat ubin kotak, kotak itu sudah muncul lagi untuk pemain itu, skillnya aktif di ruang, dan muatannya belum penuh. Kotak yang muatannya penuh tidak terambil dan tetap tampak. Server lalu mengirim `pribadi` dan `pemberitahuan`, dan kotak itu muncul lagi bagi pemain itu 90 detik kemudian dengan pop tiga bingkai; saat diambil, kotak hilang dengan kilau dua bingkai. Layar pemain tidak mengirim `ambil_kotak`; pesan itu tetap di skema dan diabaikan server. Kotak yang skillnya dimatikan guru tidak digambar dan tidak bisa diambil. (b) Layar pemain mengirim `ambil_kotak` saat posisinya sendiri cukup dekat, dan server memeriksa posisi sah terakhir dengan toleransi: percobaan hanya menangkap 40–100% dengan toleransi 8 px, sedangkan toleransi 16 px lebih longgar dari aturan 12 px. (c) Server hanya memeriksa posisi laporan: luput 10–50% di tepi jangkauan saat berlari atau di ruang besar.
4. **Lari cepat.** (a, saran) Layar pemain mulai berlari saat `pribadi` dengan `aktifSampai.lari` tiba (sekitar 0,1–0,25 detik sesudah tombol ditekan), dan berhenti saat jam server mencapai `aktifSampai`. Pemeriksaan gerak server memakai kecepatan lari untuk laporan yang tiba sampai 500 ms sesudah `aktifSampai` (percobaan: 0 laporan ditolak di semua varian jaringan). Pemain lain melihat langkah 12 fps dan debu bila kecepatannya di atas kecepatan berjalan, dihitung dari posisi `dunia` tanpa perubahan protokol. (b) Lari mulai saat tombol ditekan, sebelum server menjawab: terasa lebih cepat dan hasil percobaannya sama, tetapi bila server menolak (misalnya muatan di server sudah habis), pemain dikoreksi mundur. (c) Tanda lari di butir `dunia` untuk pemain lain: `PROTOKOL_VERSI` naik ke 3 dan semua HP harus memuat ulang.
5. **Kompas kejadian.** (a, saran) Server memilih titik aktif terdekat (jarak lurus) dari kejadian yang belum selesai bagi pemain itu, termasuk kejadian yang belum terlihat, dengan `kejadianTerdekat` JS-02; di ruang lebih dari 50 pemain, kedua titik aktif ikut dihitung (catatan Plan JS-09 dari JS-08). Server mengirim `kompas` berisi ubin sasaran dan `berakhirPada`. Kompas berakhir sesudah 20 detik atau saat pemain tiba dalam jangkauan Periksa (32 piksel) dari sasaran, yang diperiksa server di putaran 100 ms. Sasaran dipilih ulang hanya bila kejadian itu selesai lebih dulu, misalnya dijawab di titik keduanya. Bila tidak ada lagi kejadian yang belum selesai, pemakaian ditolak tanpa mengurangi muatan, dengan pita "Semua kejadian sudah selesai." Panah tampil di tepi pandangan dalam 8 arah, berdenyut, dan disembunyikan selama titik sasaran tampak di layar. Sasaran yang belum terlihat tidak masuk peta mini sampai benar-benar terlihat. (b) Sasaran diperbarui terus menurut posisi pemain: lebih membantu saat pemain berbelok, tetapi `kompas` dikirim lebih sering dan panah bisa berbalik arah di tengah jalan.
6. **Ukuran panah Kompas.** (a, saran) Panah `tanda_kompas` 7 × 7 digambar dua kali lebih besar (14 × 14 piksel logis, skala bulat), sehingga 27–32 px di HP; Design System 9 dicatat. (b) Ukuran Design System, 13–16 px di HP. (c) Sesi C menggambar panah baru yang lebih besar: perlu pratinjau dan persetujuan aset baru sebelum Build.
7. **Petunjuk di dialog.** (a, saran) Tombol "Petunjuk (n)" di kaki dialog Langkah 1, di antara Tutup (dan Situasi di tampilan ringkas) dan Kunci jawaban. Tombol tampak nonaktif bila muatan 0, dan tidak tampil bila skill Petunjuk dimatikan. Petunjuk dipakai paling banyak sekali per kejadian; sesudahnya tombol berbunyi "Petunjuk dipakai". Server memilih satu pilihan keliru dengan acak berbenih (Architecture 8.5), menyimpannya, mengirim `petunjuk`, menandai `petunjuk_dipakai` di baris jawaban, dan mengirimnya lagi bila dialog dibuka ulang sebelum Langkah 1 dikunci. Kalimat petunjuk tampil dalam kotak berikon buku di atas pilihan; di tampilan ringkas, kotak itu menggantikan pertanyaan di tampilan pilihan, dan pertanyaan tetap ada di tampilan Situasi. Pilihan yang dicoret bergaris coret, berlatar `mist`, tidak bisa dipilih, dan dibacakan "dicoret Petunjuk"; bila pilihan itu sedang terpilih, pilihannya dilepas. Petunjuk tidak mengurangi skor (PRD 8.4). (b) Kotak petunjuk selalu di atas pilihan: susunannya sama di semua layar, tetapi isi meluap 20–37 px di HP kecil dan HP dengan bilah peramban.
8. **Tombol skill di HUD.** (a, saran) Di perangkat sentuh, tiga tombol bulat 48 px dalam lengkung di sekitar tombol Periksa: atas, serong kiri atas, dan kiri, untuk Lari cepat, Kompas kejadian, dan Petunjuk. Tanpa layar sentuh, kolom di kanan bawah dengan tanda tombol `1`, `2`, `3`. Hanya skill yang aktif di ruang yang tampil, hanya selama ronde berjalan, dan tidak selama dialog atau peta besar terbuka. Status mengikuti Design System 10: angka muatan di lencana sudut, `mist` tanpa muatan, cincin dalam `sun` saat aktif, dan blok `ink` yang menyusut dari atas selama jeda 2 detik. Tombol Petunjuk di luar dialog hanya menampilkan pita "Petunjuk dipakai di Langkah 1." Design System 3.3 dan 3.4 dicatat. (b) Kolom Design System 3.3 bila tinggi HUD sedikitnya 371 px dan lengkung bila kurang: dua susunan yang harus dibangun dan diuji. (c) Baris tiga tombol di kiri Periksa: rendah, tetapi memanjang ke tengah layar di HP sempit.
9. **Papan ketik dan aksesibilitas.** (a, saran) Di luar dialog, `1`, `2`, dan `3` memakai skill menurut urutan tombol. Di dalam dialog tidak ada pintasan baru, karena `1`–`4` sudah memilih jawaban dan `P` membuka peta besar di luar dialog, sehingga pintasan `P` di dalam dialog bisa menghabiskan muatan tanpa sengaja; tombol Petunjuk dicapai dengan `Tab` lalu `Enter`. Label pembaca layar setiap tombol memuat nama skill dan muatannya, dan kotak terambil, skill aktif, serta skill selesai diumumkan lewat antrean pengumuman yang sudah ada (jarak 2 detik). Kurangi gerak: panah dan kotak diam di bingkai biasa, tanpa debu, kilau, dan pop. (b) Pintasan `H` untuk Petunjuk di dalam dialog.
10. **Pemberitahuan.** (a, saran) Pita skill memakai teks pendek, misalnya "+1 Lari cepat", "+1 Kompas", dan "+1 Petunjuk", selebar paling banyak lebar HUD dikurangi dua kali lebar peta mini, dan teks yang lebih panjang boleh dua baris. Pita tidak tampil selama dialog terbuka. +1 Kompas dari jawaban "tepat" tampil di kepala kartu dampak di samping poin dan diumumkan ke pembaca layar. Contoh di Design System 10 diganti. (b) Teks contoh Design System ("Kotak sepatu: +1 Lari cepat") dengan huruf Pixelify Sans 16 px agar muat, tetapi gayanya berbeda dari pita "Dua menit lagi" yang memakai Press Start 2P.
11. **Skill per ruang (JFR-26).** (a, saran) Dialog Ruang baru mendapat kelompok "Skill" berisi tiga kotak centang (Lari cepat, Kompas kejadian, dan Petunjuk), bawaan semuanya tercentang, dan ruang boleh tanpa skill. Pilihan disimpan di `pengaturan_json.skillAktif` dan tetap selama ruang hidup. `POST /api/ruang` hanya menerima ketiga skill P0 (Teropong dan Angkot ditolak sampai JS-18), dan permintaan tanpa `skillAktif` tetap memakai ketiganya, sehingga pembantu uji lama tidak berubah. Detail ruang dan ringkasan hasil menulis skill yang aktif. Skill yang dimatikan tidak tampil di HUD dan dialog, kotaknya tidak digambar, dan +1 Kompas tidak diberikan. (b) Skill juga bisa diubah guru dari detail ruang selama lobi: lebih luwes, tetapi menambah aksi kelola dan uji.
12. **Penyimpanan ruang dan protokol.** (a, saran) `PROTOKOL_VERSI` tetap 2, karena semua pesan yang dibutuhkan sudah ada di skema JS-02. `pribadi` dikirim langsung kepada pemain yang muatan, skill aktif, atau kotaknya berubah. Penyimpanan ruang mendapat dua tabel baru dengan `IF NOT EXISTS`, seperti JS-08: `skill` (satu baris per pemain berisi muatan, waktu aktif, waktu pakai terakhir, dan waktu ambil setiap kotak) dan `petunjuk` (pemain, kejadian, dan pilihan yang dicoret). Satu perubahan menulis satu baris. Architecture 5.3 dicatat, karena tabel `kotak` dan kolom muatan di `pemain` yang direncanakan di sana digabung menjadi tabel `skill`. (b) Kolom baru di tabel `pemain` dan `jawaban`: perlu `ALTER TABLE` bersyarat untuk ruang yang dibuat sebelum JS-09.
13. **Hasil dan CSV.** (a, saran) CSV jawaban mendapat kolom "Petunjuk dipakai" (Ya atau Tidak) di ujung kanan, sehingga urutan kolom JS-11 tidak bergeser (catatan Plan JS-09 dari Specify JS-11), dan baris rincian jawaban di halaman hasil mendapat tanda "Petunjuk". Rekap pribadi di HP tidak berubah. (b) Hanya kolom CSV.
14. **Ukuran kode.** (a, saran) Batas di kriteria penerimaan: kode layar pemain naik paling banyak 4 KB gzip dan gaya paling banyak 0,6 KB. Angka ini berasal dari prototipe (+2,82 KB dan +0,37 KB) ditambah cadangan untuk bagian yang belum diprototipe: animasi lari pemain lain, pop dan kilau kotak, serta teks final. Layar pemain menjadi sekitar 126 KB dari anggaran 200 KB, dan konsol tetap jauh di bawah 350 KB. (b) Batas 3 KB: lebih ketat, tetapi berisiko terlampaui seperti AC-22 JS-11.
15. **Uji.** (a, saran) Uji unit (aturan skill dan kotak, deteksi ruas, sasaran dan tiba Kompas, toleransi Lari cepat, keadaan dialog Petunjuk, HUD, dan formulir Ruang baru); uji server (ambil kotak, setiap skill, +1 Kompas, Petunjuk dan dialog yang dibuka ulang, sambung ulang, jeda, ruang tanpa skill, dan `petunjuk_dipakai` di D1); uji ujung ke ujung (HP dan laptop: HUD, kotak, Lari cepat, Kompas, Petunjuk, ruang tanpa skill, dan kolom CSV); dan `sim:beban` 1 × 50 dengan bot yang mengambil kotak dan memakai skill, yang wajib karena JS-09 menyentuh inti ruang. Tangkapan layar di HP 731 × 411, HP 640 × 360, HP dengan bilah peramban, dan laptop 1280 × 720. (b) `sim:beban` tanpa bot skill.
16. **Perbaikan kecil dari Build JS-11** (catatan "Plan berikutnya yang menyentuh dasbor atau uji"). (a, saran) Dikerjakan di JS-09, karena JS-09 menambah uji ujung ke ujung: tautan di kartu dasbor "Ruang yang sedang berjalan" menjadi setinggi 48 px, dan uji ujung ke ujung yang membuat ruang menutupnya di akhir uji, sehingga semua uji bisa dijalankan dalam satu perintah. (b) Ditunda ke JS-13, yang mengisi dasbor.

- Keputusan terbuka yang perlu dijawab: tidak ada KT PRD 20 yang menahan JS-09. Nilai skill PRD 8.5 tetap nilai awal dan ditimbang ulang sesudah uji coba kelas (JS-16).
- Dependensi baru: tidak ada. Semua dari yang sudah ada: `react`, `zod`, `vitest`, `@playwright/test`, dan `wrangler`.
- Risiko:
  - Tombol skill, peti, dan panah menutupi sebagian dunia di HP kecil. Susunan lengkung dan pita pendek dipilih dari maket, dan tangkapan layar Test memakai tiga ukuran HP dan laptop.
  - Kompas memperlihatkan letak satu kejadian yang belum terlihat. Hal itu memang fungsi skill (PRD 8.5) dan sesuai Architecture 12.1 (lokasi dikirim hanya saat kejadian masuk pandangan atau lewat skill), dan hanya satu titik per pemakaian.
  - Lari cepat di jaringan yang buruk bisa memicu koreksi saat lari berakhir. Toleransi 500 ms berasal dari percobaan, dan `sim:beban` mengukurnya lagi.
  - Siswa bisa menunggu di dekat kotak sampai kotak muncul lagi. Muatan dibatasi 2, dan skill tidak menambah skor.
  - Kode layar pemain naik sekitar 3 KB (usulan 14).
  - Baris tulis penyimpanan ruang bertambah sekitar 2.000 per ronde 40 pemain; penghitung pemakaian JS-22 menampilkannya per ruang.
  - Kalimat petunjuk bank awal (Sesi B, 64–94 karakter) baru pertama kali tampil kepada siswa. Isinya sudah disetujui bersama naskah, dan pratinjau penyunting (usulan 1a) membantu guru memeriksa kalimat petunjuk kejadian buatannya sendiri.
  - Galeri: setiap perubahan dicek dengan `build:pages`, dan ke-178 berkas harus identik.
- Ukuran: M

**Langkah pemilik proyek sesudah Build** (ditetapkan di Specify): satu ronde pendek dengan dua atau tiga HP. Ambil kotak sepatu lalu pakai Lari cepat; ambil kotak kompas lalu pakai Kompas sampai tiba; jawab "tepat" di Langkah 2 untuk +1 Kompas; ambil kotak buku lalu pakai Petunjuk di Langkah 1. Buat juga satu ruang dengan Petunjuk dimatikan, lalu buka CSV jawaban dan periksa kolom "Petunjuk dipakai". Rinciannya sembilan langkah di spesifikasi JS-09, bagian "Rencana uji", subbagian "Manual (AGENTS 9) dan lingkungan uji".

### Tanggapan permintaan Sesi B dan C (Plan JS-09, 20 Nov 2026)

Dibaca dari `main` sesudah commit `e2e2a43` (20 Nov 2026): `naskah/STATUS.md` (terakhir diubah 20 Nov 2026), `naskah/panduan-guru.md`, dan `Daftar_Aset.md` (8 Nov 2026). Tidak ada permintaan baru, dan JS-09 tidak membutuhkan naskah atau aset gambar baru.

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| A-12 (Sesi B) | Kalimat refleksi untuk rekap JS-11 | Sudah diterapkan di Specify dan Build JS-11 (Pasangan 1); JS-11 Selesai 20 Nov 2026. Di `naskah/STATUS.md` statusnya masih "Diajukan" | Sesi B bisa mengubah statusnya menjadi Diterapkan |
| A-13 (Sesi B) | Draf panduan guru satu halaman | Tetap untuk Plan JS-16. Bagian [menyusul] tentang pilihan skill (bagian 2) dan skill serta kotak bantuan (bagian 4) memakai teks final dari spesifikasi JS-09 | Tidak ada perubahan di berkas Sesi B |
| "Yang masih ditunggu" no. 4 (Sesi B) | Kode dua rujukan yang belum diverifikasi | Pemeriksaan pemilik proyek di konsol uji, 20 Nov 2026: K-06 dan K-11 Terbit; kode di saringan "Belum" belum diterima (catatan Plan JS-16) | Sesi B bisa mencatat kodenya sesudah pemilik proyek mengirimnya |
| Sesi C | Tidak ada permintaan baru | JS-09 memakai sembilan aset Disetujui (bagian "Aset yang dibutuhkan"). Kotak teropong dan karcis menunggu JS-18 (catatan Plan JS-18). C-13 sudah diterapkan sejak Build JS-07, tetapi di `Daftar_Aset.md` masih "Diajukan" | Sesi C bisa mengubah status C-13 menjadi Diterapkan |

### Specify JS-09 (21 Nov 2026)

Dikerjakan dalam mode ZIP dari `main` sesudah commit 2c559b1. Spesifikasinya [JS-09-skill.md](specs/JS-09-skill.md), dengan 52 butir perilaku dan 26 kriteria penerimaan.

- **Keputusan penting:**
  - Waktu skill dan kotak di server disimpan dalam waktu ronde (milidetik ronde tanpa jeda), sehingga jeda menggeser semuanya sesuai usulan 2a tanpa menulis ulang baris. `pribadi` dan `kompas` mengubahnya ke jam server dengan `mulaiPada + jedaMs + t` (P-11 sampai P-13).
  - Keadaan skill satu pemain, termasuk sasaran Kompas, disimpan sebagai satu baris JSON di tabel `skill`, agar Kompas yang aktif tetap utuh sesudah Durable Object dibangunkan ulang (P-14).
  - Pemakaian skill yang ditolak tidak dijawab, kecuali Kompas tanpa sasaran, agar pesan berulang tidak memperbesar lalu lintas keluar (P-15).
  - Kode `pemberitahuan` yang dipakai: `kotak_lari`, `kotak_kompas`, `kotak_petunjuk`, `kompas_tepat`, dan `kompas_tanpa_sasaran` (P-42). Tulisan +1 Kompas tampil di kepala kartu dampak (P-32).
  - Panah Kompas diletakkan di tepi kotak aman yang tidak tertutup bilah atas, peta mini, tombol skill, tombol Periksa, dan ajakan "E Periksa" (P-26).
  - Pemain lain tampak berlari bila kecepatannya dalam 500 ms terakhir lebih dari 90 piksel per detik (P-23).
  - Lebar luar pita skill paling besar lebar HUD dikurangi 256 px dengan `box-sizing: border-box`, karena batas usulan 10a ("dua kali lebar peta mini") masih bertumpuk 4 px dengan peta mini. Pita tampil bergiliran dalam satu antrean bersama "Dua menit lagi" (P-41).
  - Teks memakai kelompok baru `skill` di `TEKS` dan `TEKS_KONSOL`, ditambah `csv.petunjuk`, agar uji teks fitur lain cukup mengecualikan satu kelompok.
  - Berkas yang ditambahkan ke daftar rencana: `bersama/KartuDampak.tsx` (+1 Kompas) dan `admin/kelas/ikon-kelas.ts` (ikon skill di konsol). `Dasbor.tsx` tidak berubah, karena tinggi tautan diatur di `kelas.css`.
- **Pengukuran di luar repositori** (server lokal dan pratinjau penyunting JS-12 di Chromium, dengan huruf yang sudah dimuat, 21 Nov 2026):
  - Kaki dialog dengan empat tombol, termasuk "Petunjuk dipakai" (168 px), tetap satu baris di dunia 610 × 343, 640 × 360, 960 × 540, dan 1280 × 720.
  - Kotak petunjuk di tampilan pilihan mode ringkas membuat isi melewati tinggi area paling banyak 25 px di dunia 610 × 343 (15 dari 16 kejadian bank awal), dan 0 px di ukuran lain. Angka ini lebih besar daripada hasil percobaan Plan (10 px), karena seluruh 16 kejadian diukur, dan dunia 610 × 343 juga dipakai HP 731 × 411 dengan rasio 2,625 (ukuran HP uji JS-08). Gaya kotak dengan garis kiri dipilih karena luapannya paling kecil di antara gaya bergaris yang dicoba (bingkai putus-putus 33 px). Isi tetap bisa digulir dan kaki tetap terlihat (AC-11).
  - Di HUD selebar 610 px, pita "+1 Lari cepat" selebar 205 px. Hanya "Semua kejadian sudah selesai." dan "Petunjuk dipakai di Langkah 1." yang terbungkus menjadi dua baris.
- **DRAF yang menunggu pemilik proyek:** D-1 memakai lagi skill yang sedang aktif (saran: tidak bisa sampai skill selesai), D-2 pita bantuan muatan (saran: "Cari kotak …" dan "… sudah penuh"), dan D-3 pilihan yang dicoret di pratinjau penyunting (saran: pilihan keliru pertama menurut urutan asli).
- **Galeri:** `build:pages` tetap menghasilkan 178 berkas yang identik byte dengan `main`.

### Tanggapan permintaan Sesi B dan C (Specify JS-09, 21 Nov 2026)

Dibaca dari ZIP `main` sesudah commit 2c559b1 (20 Nov 2026): `naskah/STATUS.md` (terakhir diubah 20 Nov 2026), `naskah/panduan-guru.md`, dan `Daftar_Aset.md` (8 Nov 2026). Tidak ada permintaan baru sejak Plan JS-09.

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| A-12 (Sesi B) | Kalimat refleksi untuk rekap JS-11 | Diterapkan di JS-11 (Selesai 20 Nov 2026); di `naskah/STATUS.md` statusnya masih "Diajukan" | Sesi B bisa mengubah statusnya menjadi Diterapkan |
| A-13 (Sesi B) | Draf panduan guru satu halaman | Tetap untuk Plan JS-16. Bagian [menyusul] tentang pilihan skill dan tentang skill serta kotak bantuan memakai teks final spesifikasi JS-09 (catatan Plan JS-16 dari Specify JS-09) | Tidak ada perubahan di berkas Sesi B |
| "Yang masih ditunggu" no. 4 (Sesi B) | Kode dua rujukan yang belum diverifikasi | Tidak berubah sejak Plan JS-09; kodenya masih ditunggu dari pemilik proyek (catatan Plan JS-16) | Tidak ada perubahan |
| "Yang masih ditunggu" no. 5 (Sesi B) | Pasangan kalimat refleksi | Sudah dijawab di Gerbang 2 JS-11 (D-1a, Pasangan 1) | Sesi B bisa menandainya selesai |
| Sesi C | Tidak ada permintaan baru | JS-09 memakai sembilan aset Disetujui tanpa aset baru (spesifikasi, bagian "Aset"); kotak teropong dan karcis tetap untuk JS-18. C-13 sudah diterapkan sejak Build JS-07, tetapi di `Daftar_Aset.md` masih "Diajukan" | Sesi C bisa mengubah status C-13 menjadi Diterapkan |

### Hasil Build dan Test JS-09 (21 Nov 2026)

- Laporan: [tests/JS-09-hasil.md](tests/JS-09-hasil.md). **Lulus dengan catatan AC-23**: JavaScript layar pemain naik 4,64 KB gzip (122,46 KB menjadi 127,10 KB), di atas batas 4 KB. CSS layar pemain +0,41 KB, konsol 132,11 KB, waktu server, kinerja HP saat berlari, dan simulasi beban lulus.
- Uji: `content:check:jejak` 254, `test:jejak` 1.092, `test:jejak:server` 61, dan `test:e2e:jejak` **48 uji dalam satu perintah** (pertama kali sejak JS-10), semuanya lulus. `build:pages` identik dengan galeri (178 berkas). Simulasi beban 1 ruang × 50 bot selama 180 detik, tanpa tunda dan dengan tunda 80 ms + jitter 40 ms: setiap jenis kotak dan setiap skill lebih dari 10 kali, tanpa koreksi dan tanpa pelanggaran.
- Penyesuaian saat Build ada di spesifikasi, bagian "Catatan Build": koreksi ukuran dunia HP 731 × 411, nama aksesibel pilihan yang dicoret, `tutupRuangBerkas` di uji ujung ke ujung, jumlah akun relatif di `konsol.uji.ts`, dan pengukuran jarak Lari cepat 3 detik.
- Tidak ada permintaan baru dari Sesi B dan C sejak Specify JS-09 (ZIP yang sama). Berkas Sesi B dan C tidak disentuh.

**Keputusan pemilik proyek yang ditunggu (AC-23).** Pilih salah satu (**dijawab 21 Nov 2026: (a)**, bagian "Penutupan JS-09"):

- (a) Terima kenaikan 4,64 KB dan catat di PRD 21 saat penutupan, seperti AC-22 JS-11. *Saran.*
- (b) Kembali ke Specify untuk mengurangi fitur yang sudah disetujui sampai kenaikan di bawah 4 KB (sekitar 0,7 KB), misalnya pita bantuan muatan D-2 atau tampilan berlari pemain lain (P-23).

**Langkah pemilik proyek sesudah commit** (seperti penutupan JS-11):

1. Pastikan "Jejak: uji" hijau di GitHub untuk commit JS-09.
2. Bila keputusan AC-23 adalah (a), tulis di chat: `Keputusan AC-23 JS-09: a`. Sesi A lalu mencatatnya di PRD 21 dan menandai JS-09 Selesai di PLAN.md.
3. Sesudah "Jejak: uji" hijau (alur kerja itu juga memasang versi baru di lingkungan uji), coba satu ronde singkat dengan dua HP: ambil kotak sepatu, kompas, dan buku; pakai ketiga skill; lalu periksa baris Skill dan tanda Petunjuk di hasil ruang.

### Penutupan JS-09 (21 Nov 2026)

Dikerjakan dalam mode ZIP dari `main` sesudah commit `9b0edec` (ZIP Build JS-09). Pemilik proyek mengirim keputusan AC-23 dan hasil percobaan di lingkungan uji pada 21 Nov 2026:

- **Keputusan AC-23:** (a), kenaikan 4,64 KB gzip kode layar pemain diterima dan dicatat di PRD bagian 21. Layar pemain menjadi 127,10 KB dari anggaran 200 KB.
- **Lingkungan uji.** "Jejak: uji" hijau untuk commit `9b0edec`, sehingga versi JS-09 terpasang di lingkungan uji.
- **Percobaan pemilik proyek:** ronde singkat dengan dua HP berhasil; kotak sepatu, kompas, dan buku terambil, dan Lari cepat, Kompas, serta Petunjuk berfungsi; baris Skill dan tanda Petunjuk tampil di hasil ruang. Tidak ada catatan lain.
- **Langkah spesifikasi di luar daftar singkat di atas:** "+1 Kompas" di kartu dampak, kolom "Petunjuk dipakai" di CSV yang dibuka di Excel, ruang dengan Petunjuk dimatikan, dan tangkapan layar dari HP (langkah 5, 7, 8, dan 9 di spesifikasi, bagian "Manual (AGENTS 9) dan lingkungan uji"). Tiga perilaku pertama dibuktikan uji otomatis (AC-12, AC-18, dan AC-19), dan tangkapan layar HUD serta dialog Petunjuk dari uji otomatis ada di `tests/JS-09/` (AC-25).
- Laporan [JS-09-hasil.md](tests/JS-09-hasil.md) mendapat bagian "Pemeriksaan di lingkungan uji" dan "Keputusan". Kode game tidak berubah sejak Build.
- **Berkas Sesi B dan C** (dibaca, tidak disentuh): ZIP ini memuat Permintaan C-14, C-15, dan C-16 di `Daftar_Aset.md` (Diajukan 21 Nov 2026; efek suara dan musik latar). Penutupan ini tidak menjawabnya; tanggapannya di Plan berikutnya (catatan "Plan berikutnya (dari penutupan JS-09)" di bagian "Catatan untuk Plan berikutnya"). `naskah/STATUS.md` tidak memuat permintaan baru.

## JS-13 — Statistik per kejadian lintas ruang dan isi dasbor

- Status: **Selesai (22 Nov 2026)**: diterima pemilik proyek dengan `Diterima: JS-13` sesudah uji manual. Dibangun dan diuji 21 Nov 2026 ([JS-13-hasil.md](tests/JS-13-hasil.md)). Spesifikasi disetujui 21 Nov 2026 dengan D-1, D-2, dan D-3 pilihan a ([JS-13-statistik.md](specs/JS-13-statistik.md)). Plan disetujui 21 Nov 2026 dengan `Setuju: JS-13`, dibaca sebagai usulan 1a sampai 13a. Sebelumnya: **Direncanakan (21 Nov 2026)**. Diperiksa sebelum Plan (AGENTS 4.1 langkah 1): JS-11 Selesai 20 Nov 2026 dengan laporan Lulus (AC-22 diterima) dan JS-12 Selesai 16 Nov 2026 dengan laporan Lulus (AC-8 diterima), keduanya dependensi JS-13. Urutan sisa JS-13, JS-14, JS-15, lalu JS-16 ditetapkan pemilik proyek 21 Nov 2026 (bagian "Keputusan urutan fitur"). Dikerjakan dalam mode ZIP dari `main` commit `676b821`. Maket diperlihatkan di balasan Gerbang 1 dan tidak disimpan di repositori. Server tetap memakai paket gratis Cloudflare. **Audit independen:** folder `docs/jejak-setara/audit/` tidak ada di ZIP itu, jadi tidak ada temuan audit yang dimasukkan (catatan "Semua Plan" di bagian "Catatan untuk Plan berikutnya").
- Memenuhi: JFR-50 (statistik per kejadian lintas ruang dengan saringan: jumlah dijawab, persentase Langkah 1 benar, sebaran pilihan Langkah 2, median waktu menjawab, indeks kesulitan, dan pilihan keliru yang paling sering diambil) dan JFR-37 (dasbor: ruang yang sedang berjalan, sesi terakhir, ringkasan statistik, dan peringatan; kartu ruang sudah ada sejak JS-10). Ditambah PRD 11.1 (admin melihat semua ruang, guru ruang miliknya), PRD 11.2 (definisi statistik; ruang uji tidak masuk statistik; statistik per versi), dan JFR-44 (statistik dicatat per versi); Architecture 10.1 (`#/statistik`), 10.2 (`GET /api/statistik/kejadian`), dan 10.7; Design System 3.7 dan 10 ("Konsol admin": tabel, grafik, dan keadaan kosong); serta catatan Plan JS-13 dari Specify JS-11 dan Specify JS-09.
- Bergantung pada: JS-11 dan JS-12 (keduanya Selesai). Memakai juga JS-09 (`jawaban.petunjuk_dipakai`).
- File yang dibuat/diubah (rencana; dipastikan di Specify):
  - Inti: baru `inti/statistik.ts` (skema `zod` saringan dan jawaban API, penyusun statistik dari baris agregat, median dari hitungan per detik, kategori indeks kesulitan, dan urutan tabel); diubah `inti/akun.ts` (`skemaDasbor`: kejadian Siap tinjau, sesi terakhir, dan ringkasan 30 hari).
  - Server: baru `src/api/statistik.ts` dan `src/db/statistik.ts` (kueri statistik dan isi versi); diubah `src/api/dasbor.ts`, `src/db/ruang.ts` (sesi terakhir, ringkasan 30 hari, dan kueri riwayat JS-11 bila usulan 11a dipilih), `src/db/akun.ts` (jumlah kejadian Siap tinjau), `src/auth/izin.ts` (aksi `statistik.lihat`), dan `src/index.ts` (rute).
  - Konsol: baru `admin/halaman/Statistik.tsx`; diubah `admin/halaman/Dasbor.tsx`, `admin/rute.ts` (rute `#/statistik` dan menu), `admin/App.tsx`, `admin/Kerangka.tsx` (judul halaman), `admin/api.ts`, `teks-konsol.ts`, dan `styles/kelas.css`.
  - Uji: baru folder `app/jejak-setara/__tests__/statistik/`, baru `server/jejak-setara/uji/statistik.uji-server.ts`, dan baru `e2e/jejak-setara/statistik.uji.ts`; diubah `__tests__/kerangka.test.ts` (teks dan tabel izin), `__tests__/akun/rute.test.ts` (rute dan menu), uji dasbor di `e2e/jejak-setara/konsol.uji.ts`, dan uji riwayat JS-11 bila usulan 11a dipilih.
  - Dokumen: `specs/JS-13-statistik.md` (Specify); `tests/JS-13-hasil.md` dan tangkapan layar (Test); Architecture 10.1, 10.2, dan 10.7; Design System 3.7 dan 10; PRD 11.2 (penegasan definisi) dan 21; dan dokumen ini.
  - Tidak disentuh: layar pemain, protokol (`PROTOKOL_VERSI` tetap 2), server ruang (Durable Object), migrasi D1, `package.json`, lockfile, alur kerja, `server/jejak-setara/wrangler.jsonc`, kode dan dokumen Sehari Setara, galeri, berkas Sesi B, dan berkas Sesi C.
- Migrasi D1: tidak ada (usulan 2a). Semua data sudah ada: `jawaban` menyimpan id pilihan asli (`1a`–`1d` dan `2a`–`2c`), tingkat, poin, `petunjuk_dipakai`, serta waktu dibuka dan dikunci; `peserta.dikeluarkan` (migrasi 0002); `ruang.uji`; dan `ruang.ringkasan_json.hasil` (JS-11 P-14). Indeks baru tidak mengurangi baris yang dibaca (percobaan 2).
- Pesan protokol baru/berubah: tidak ada. Rute API baru: `GET /api/statistik/kejadian` (sudah tercantum di Architecture 10.2). `GET /api/dasbor` mendapat tiga isian baru (usulan 10).
- Aset yang dibutuhkan: tidak ada aset baru. Memakai aset Disetujui yang sudah diimpor konsol dari berkas PNG: `ikon_centang`, `ikon_emosi_hati`, `ikon_emosi_keringat`, dan `ikon_emosi_seru` (tanda tingkat seperti hasil JS-11), `ikon_petunjuk` (JS-09), dan `ikon_peringatan`.
- Hasil percobaan risiko (21 Nov 2026, di luar repositori; `main` commit `676b821` dengan dependensi terpasang; Node 22.23, mesin agen):
  1. **Biaya kueri di D1 lokal.** D1 dijalankan Miniflare 4.20260515 (SQLite workerd yang sama dengan `dev:jejak` dan `vite preview`) dengan migrasi 0001 dan 0002, isi 16 kejadian bank awal (K-03 dan K-13 punya versi 2 untuk ruang paruh akhir), dan data tiruan berbenih: 15% ruang uji, 1,5% pemain dikeluarkan, 6% jawaban tanpa Langkah 2, dan Petunjuk aktif di 80% ruang. "Baris dibaca" diambil dari `meta.rows_read` dan "waktu D1" dari `meta.duration` (median beberapa kali jalan). Kuota baris dibaca D1: 5 juta per hari di paket gratis, dan 25 miliar per bulan sudah termasuk di Workers Paid.

     | Data tiruan | Cara langsung (Architecture 10.7), semua waktu | Cara langsung, 30 hari | Kueri hemat, semua waktu | Kueri hemat, 30 hari |
     |---|---|---|---|---|
     | 30 ruang, 6.000 jawaban (1,8 MB) | 68 ribu baris, 28 ms | — | — | — |
     | 300 ruang, 144 ribu jawaban (37,6 MB) | 1,53 juta baris, 0,79 detik | 0,65 juta baris, 0,38 detik | 0,76 juta baris, 0,25 detik | 63 ribu baris, 0,02 detik |
     | 1.200 ruang, 768 ribu jawaban (198 MB; sekitar setahun dengan 100 sesi per bulan) | 7,92 juta baris, 4,50 detik | 3,42 juta baris, 2,04 detik | 3,85 juta baris, 1,32 detik | 0,31 juta baris, 0,09 detik |

     Cara langsung terdiri atas kueri agregat dan median tepat dengan fungsi jendela. Kueri hemat adalah satu pernyataan: agregat per versi dan pilihan, ditambah hitungan per detik untuk median. Untuk guru dengan sepertiga ruang pada data setahun (semua waktu), cara langsung 4,8 juta baris dan 2,8 detik, sedangkan kueri hemat 1,41 juta baris dan 0,46 detik. Hasil agregat kueri hemat sama persis dengan cara langsung di setiap saringan yang dicoba.
  2. **Mengapa cara langsung boros.** SQLite menelusuri seluruh baris `jawaban` lewat indeks `jawaban_versi`, lalu mencari ruang dan peserta untuk setiap baris, karena saringan berbentuk `(?n IS NULL OR …)` tidak bisa memakai indeks ruang. Akibatnya saringan 30 hari tetap membaca hampir semua baris. Kueri hemat memilih ruang yang memenuhi saringan lebih dulu (indeks `ruang_dibuat` dengan batas tanggal tetap), lalu membaca jawaban ruang itu lewat indeks `jawaban_ruang`, dan mengecualikan pemain yang dikeluarkan lewat daftar kecil. Indeks pencakup baru di `jawaban` (perlu migrasi) tidak mengurangi baris dibaca (tetap 3,85 juta) dan hanya mempercepat 7%.
  3. **Median.** Median tepat dengan fungsi jendela membaca 4,9 juta baris dan 1,43 detik pada data setahun, walaupun ruang disaring lebih dulu. Median dari hitungan per detik (waktu menjawab dibulatkan ke detik) ikut kueri agregat, dan selisihnya dengan median tepat paling besar 0,49 detik pada 18 versi; tampilan memakai detik bulat. Median di Worker dari semua durasi perlu mengirim 3 MB JSON (144 ribu jawaban) sampai sekitar 16 MB (data setahun) per permintaan, jadi tidak dipakai.
  4. **CPU Worker.** Menyusun statistik dari hasil kueri (sekitar 300 baris agregat, 2.000 baris hitungan detik, dan isi 18 versi) memakan 0,4–0,5 ms di Node. Jawaban API untuk 18 versi sekitar 23 KB JSON.
  5. **Dasbor.** Ringkasan 30 hari dari `ruang.ringkasan_json.hasil` membaca paling banyak 1.200 baris (sekitar 1 ms) dan tidak menyentuh `jawaban`. Daftar sesi terakhir dengan pola kueri riwayat JS-11 (jumlah pemain dan rata-rata skor dihitung untuk setiap ruang yang sudah ditutup sebelum dipotong) membaca 25 ribu baris (300 ruang) dan 101 ribu baris (1.200 ruang); bila enam ruang terbaru dipilih lebih dulu, 1.090 dan 2.890 baris. `GET /api/ruang/riwayat` (JS-11) punya pola yang sama.
  6. **Maket di konsol sungguhan.** Prototipe halaman Statistik dan dasbor empat kartu di salinan repositori, dibangun dengan `build:jejak` dan disajikan dengan jawaban API tiruan dari data 300 ruang. Ukuran: 1280 × 720, 1024 × 768, 1920 × 1080, dan HP 360 × 640.
     - Tabel dengan sepuluh kolom sempat lebih lebar dari area isi di 1280 × 720, sehingga menekan Rincian menggulir tabel dan menyembunyikan kolom Kejadian. Sesudah Versi digabung ke kolom Kejadian dan jarak sel dirapatkan, tabel muat tepat (992 px). Di 1024–1279 px, kolom Langkah 2, Keliru terbanyak, dan Petunjuk disembunyikan (isinya tetap ada di Rincian), sehingga tabel muat (736 px). Di bawah 1024 px, setiap kejadian menjadi kartu berisi lima angka utama.
     - Teks pembaca layar di dalam tabel yang digulir menyamping membuat seluruh halaman meluap 160 px di 1024 × 768, sampai wadah tabel diberi `position: relative`.
     - Sesudah perbaikan: tidak ada luapan halaman di keempat ukuran, semua tombol, tautan, dan isian setinggi sedikitnya 48 px, dan dasbor rapi di semua ukuran. Di HP, halaman 18 kartu setinggi sekitar 6.400 px, dan rincian yang terbuka masih meluap 14 px di dalam wadah tabel (dirapikan di Specify).
  7. **Ukuran kode** (gzip tingkat 9 atas JS dan CSS yang dimuat halaman, tanpa HTML; angka laporan sebelumnya sedikit lebih besar karena ikut menghitung HTML). Layar pemain tidak berubah: JS 126,85 KB dan CSS 6,23 KB, dengan potongan bersama yang sama byte. Konsol naik 3,98 KB (JS +3,27 KB, CSS +0,71 KB), dari 131,83 KB menjadi 135,81 KB, jauh di bawah anggaran 350 KB.
  8. **Galeri.** `build:pages` sesudah perubahan dokumen Plan ini: 178 berkas, identik byte dengan build `main`.

**Keadaan sekarang.** Dasbor (JS-04, JS-10) berisi salam dan tiga kartu: "Peringatan" (jumlah rujukan yang belum diverifikasi), "Ruang yang sedang berjalan" (paling banyak 5), dan "Sesi terakhir", yang masih kosong ("Belum ada sesi kelas."). `GET /api/dasbor` menjawab `rujukanBelum`, `ruang`, dan `jumlahRuang`. Belum ada halaman, rute, atau API statistik. Menu konsol: Dasbor, Ruang, Kejadian, Rujukan, Paket (admin), Akun (admin), dan Sandi saya. Hasil per ruang dan CSV sudah ada (JS-11), dan setiap jawaban tersimpan di D1 dengan id pilihan asli.

**Usulan:**

1. **Cakupan.** (a, saran) Satu fitur M: halaman Statistik per kejadian lintas ruang dengan saringan dan rincian per kejadian (JFR-50), isi dasbor (JFR-37: sesi terakhir, ringkasan 30 hari, dan peringatan), menu dan rute `#/statistik`, serta perbaikan kueri riwayat (usulan 11). Di luar cakupan: statistik per label kelas, per topik, dan tren antarsesi (JFR-51, JS-20), statistik per siswa (JFR-52, JS-20), cetak ringkasan statistik (JFR-54, JS-20), ekspor CSV statistik, ruang uji di statistik (tetap dikecualikan; JFR-47, JS-19), dan masa simpan data (JFR-40, JS-19). (b) Dibagi dua: JS-13a halaman Statistik, lalu JS-13b dasbor.
2. **Cara menghitung.** (a, saran) Langsung dari baris `jawaban` D1 dengan kueri hemat (percobaan 1 dan 2): ruang yang memenuhi saringan dipilih lebih dulu, lalu jawaban ruang itu dihitung per versi kejadian, per pilihan Langkah 1, dan per pilihan Langkah 2, bersama hitungan per detik untuk median, dalam satu pernyataan. Tanpa migrasi, tanpa jalur tulis baru di server ruang, dan angkanya selalu cocok dengan hasil per ruang JS-11. Architecture 10.7 diperbarui di Build: median dari hitungan per detik, bukan dari semua durasi di Worker. (b) Tabel ringkasan per ruang dan versi (migrasi `0003`), ditulis saat ruang ditutup: semua waktu pada data setahun hanya sekitar 16–32 ribu baris, tetapi menambah jalur tulis di server ruang (`sim:beban` wajib), dan perlu menangani kiriman tertunda, pemain yang dikeluarkan sesudah ronde (JS-11 P-13), hapus data ruang, serta hitungan per detik per ruang agar median tetap tepat. (c, tidak disarankan) Cara langsung sesuai Architecture 10.7 sekarang: pada data setahun 7,9 juta baris dan 4,5 detik setiap kali halaman dibuka, melewati kuota harian paket gratis dalam satu kali buka.
3. **Ruang dan jawaban yang dihitung.** (a, saran) Ruang bukan uji yang rondenya sempat berjalan dan sudah berakhir (status `selesai`, `pembahasan`, atau `ditutup`, dengan definisi "dimainkan" JS-11 P-17), jawaban yang Langkah 1-nya dikunci, dan pemain yang tidak dikeluarkan (JS-11 D-4). Ruang yang sedang berjalan belum dihitung, agar angkanya tidak berubah-ubah selama ronde. Admin melihat semua ruang, guru hanya ruang miliknya (PRD 11.1), lewat aksi baru `statistik.lihat` untuk admin dan guru. (b) Ruang yang sedang berjalan ikut dihitung.
4. **Definisi (PRD 11.2).** (a, saran) Per versi kejadian:
   - Dijawab: jawaban yang Langkah 1-nya dikunci. Selesai: jawaban yang Langkah 2-nya juga dikunci.
   - Langkah 1 benar: jumlah benar ÷ dijawab, satu angka di belakang koma (penyebut sama dengan JS-11 P-21).
   - Sebaran Langkah 2: persentase setiap pilihan dan setiap tingkat dari jawaban yang selesai.
   - Indeks kesulitan: jawaban berpoin penuh (100) ÷ selesai, dua angka di belakang koma; makin kecil makin sulit.
   - Median waktu menjawab: dari dialog pertama dibuka sampai Langkah 2 dikunci, dalam detik bulat.
   - Pilihan keliru terbanyak: pilihan Langkah 1 keliru dengan jumlah terbesar (bila seri, menurut urutan asli).
   - Huruf A–D dan A–C mengikuti urutan asli di bank kejadian, dengan catatan bahwa di ronde urutan pilihan diacak untuk setiap pemain (seperti pratinjau JS-12, D-2).

   PRD 11.2 dipertegas di Build. (b) Indeks kesulitan dengan penyebut "dijawab": jawaban yang kehabisan waktu sebelum Langkah 2 ikut dihitung tidak penuh, sehingga kejadian yang sering dibuka menjelang akhir ronde tampak lebih sulit.
5. **Kategori indeks kesulitan.** Ini keputusan pedagogis yang belum tercakup PRD (AGENTS 13). (a, saran) Angka ditambah label yang lazim di analisis butir soal: Sulit (di bawah 0,30), Sedang (0,30 sampai 0,70), dan Mudah (di atas 0,70), dengan latar `coral`, `sun`, dan `leaf` serta tulisannya. (b) Angka saja.
6. **Satu baris per versi.** (a, saran) Setiap versi terbit yang punya jawaban menjadi satu baris (misalnya "K-13 v2" dan "K-13 v1"), agar perbaikan soal tidak mencampur data lama dan baru (PRD 11.2, JFR-44). Urutan bawaan: nomor kode, lalu versi terbaru. (b) Hanya versi terbaru setiap kejadian, dengan pilihan "Tampilkan versi lama".
7. **Saringan, rentang bawaan, dan urutan.** (a, saran) Dari tanggal dan Sampai tanggal, dengan bawaan 30 hari terakhir yang tertulis di bawah isian; Label kelas (sebagian, seperti riwayat JS-11); Guru (admin saja); dan Paket (pilihan dari jawaban API, termasuk paket nonaktif yang punya data). Tanggal dibaca menurut zona waktu peramban seperti riwayat JS-11. "Urutkan" berisi kode kejadian, paling sulit dulu, Langkah 1 benar terendah, dan paling banyak dijawab, dan dikerjakan di peramban tanpa memanggil API lagi. Versi dengan kurang dari 10 jawaban selesai bertanda "Data sedikit". (b) Bawaan semua waktu: pada data setahun, 1,3 detik dan 3,9 juta baris setiap kali halaman dibuka.
8. **Tampilan halaman Statistik.** (a, saran) Menu "Statistik" untuk admin (sesudah Paket) dan guru (sesudah Rujukan), lalu judul, kalimat pengantar, baris saringan, dan baris cakupan "Dari {ruang} ruang, {pemain} pemain, dan {jawaban} jawaban.". Tabel memakai huruf sistem (KT-05) dengan kolom:
   - Kejadian (kode, versi, dan judul), Dijawab, Langkah 1 benar, Indeks kesulitan, Median, dan tombol Rincian;
   - di layar 1280 px ke atas juga Langkah 2 (batang bertumpuk tiga tingkat dengan angka dan teks pembaca layar), Keliru terbanyak, dan Petunjuk (percobaan 6).

   Rincian membuka baris di bawahnya: grafik batang Langkah 1 (pilihan tepat `leaf` dengan ikon dan tulisan "Jawaban tepat", pilihan lain `sky-d`, dan tanda "Keliru terbanyak") dan Langkah 2 (warna, ikon, dan tulisan tingkat), dengan jumlah dan persen setiap pilihan, satu baris angka ringkas, catatan huruf, dan tautan "Buka di bank kejadian". Di bawah 1024 px, setiap kejadian menjadi kartu (pola riwayat JS-11). Keadaan kosong: "Belum ada jawaban yang cocok dengan saringan." (b) Rincian di halaman tersendiri (`#/statistik/{kode}`).
9. **Kolom Petunjuk.** (a, saran) "Petunjuk" adalah persentase jawaban yang memakai Petunjuk, dihitung hanya dari ruang yang Petunjuk-nya aktif, dan "–" bila tidak ada ruang seperti itu. Di basis data uji, ruang biasa yang dimainkan sebelum JS-09 terpasang (16–21 Nov 2026) tercatat tanpa Petunjuk (catatan Plan JS-13 dari Specify JS-09). Jumlahnya kecil, dan pemilik proyek bisa menghapus datanya lewat "Hapus data ruang" bila mengganggu. D1 produksi baru dimulai sesudah JS-09, jadi batas itu tidak berlaku di sana. (b) Batas tanggal 21 Nov 2026 ditulis di kode. (c) Tanpa kolom Petunjuk, ditunda ke JS-20.
10. **Dasbor (JFR-37).** (a, saran) Empat kartu dalam kisi dua kolom, satu kolom di bawah 1024 px:
    - "Peringatan": rujukan belum diverifikasi (sudah ada, kini menautkan ke Rujukan) dan, khusus admin, "{n} kejadian Siap tinjau menunggu diterbitkan." yang menautkan ke Kejadian.
    - "Ruang yang sedang berjalan": tidak berubah (JS-10).
    - "Sesi terakhir": lima ruang terakhir yang sudah ditutup (guru: miliknya), berisi tanggal, kelas, jumlah pemain, dan rata-rata skor, dengan label "Uji" untuk ruang uji, tautan ke hasilnya, dan "Lihat riwayat ruang".
    - "Ringkasan 30 hari terakhir": sesi kelas, pemain, rata-rata skor, ketepatan Langkah 1, dan sebaran tingkat Langkah 2 (batang dan tulisan), dengan tautan "Lihat statistik per kejadian". Angkanya dijumlahkan dari `ruang.ringkasan_json.hasil` ruang bukan uji, tanpa membaca baris jawaban. Ruang yang ditutup sebelum JS-11 tidak punya ringkasan dan tidak dihitung.

    (b) Tanpa peringatan Siap tinjau. (c) Ringkasan dasbor juga menampilkan tiga kejadian tersulit 30 hari terakhir: membaca baris jawaban setiap kali dasbor dibuka (data setahun: sekitar 0,3 juta baris).
11. **Perbaikan kueri riwayat JS-11.** (a, saran) `GET /api/ruang/riwayat` dan kartu "Sesi terakhir" memakai satu bentuk kueri: ruang dipilih dan dipotong lebih dulu, lalu jumlah pemain dan rata-rata skor dihitung hanya untuk ruang yang tampil. Jawaban API dan tampilan riwayat tidak berubah, dan uji JS-11 tetap berlaku. Data setahun: sekitar 101 ribu menjadi 2.900 baris (percobaan 5). (b) Hanya kartu dasbor; kueri riwayat menunggu JS-15.
12. **Ukuran dan kinerja.** (a, saran) Batas di kriteria penerimaan: kode layar pemain tidak naik (0 KB); konsol naik paling banyak 6 KB gzip (prototipe +3,98 KB); satu permintaan statistik dengan saringan bawaan pada data tiruan 300 ruang paling lama 100 ms waktu D1 lokal dan paling banyak 100 ribu baris dibaca (percobaan: 24 ms dan 63 ribu baris); dan `GET /api/dasbor` tidak membaca baris `jawaban`. Konsol tetap tidak mengimpor `assets/manifest.ts`, `bersama/`, atau `TEKS` selain `isiTeks`. (b) Tanpa batas waktu dan baris D1 di kriteria.
13. **Uji.** (a, saran)
    - Uji unit: penyusun statistik dengan data yang diketahui, median dari hitungan per detik (jumlah genap, ganjil, dan seri), kategori, urutan, saringan dan galat 400, izin `statistik.lihat`, rute dan menu, serta isi dasbor.
    - Uji server di Worker lokal dengan beberapa ronde: ruang uji, ruang biasa, pemain yang dikeluarkan, satu kejadian dengan dua versi, dan dua guru. Angka per versi dicocokkan dengan hasil per ruang dan CSV jawaban JS-11; guru hanya melihat ruangnya; `GET /api/dasbor` berisi sesi terakhir dan ringkasan.
    - Uji ujung ke ujung: halaman Statistik dengan saringan, urutan, rincian, dan papan ketik saja; dasbor; serta tampilan di 1280 × 720, 1024 × 768, 1920 × 1080, dan 360 × 640 tanpa luapan halaman.
    - Pengukuran kueri dengan data tiruan 300 ruang (`meta.rows_read` dan `meta.duration`) dicatat di laporan uji.

    `sim:beban` tidak wajib, karena JS-13 tidak menyentuh protokol, inti ruang, atau kiriman ke D1 (AGENTS 4.4). (b) Tanpa pengukuran kueri di laporan.

- Keputusan terbuka yang perlu dijawab: tidak ada KT PRD 20 yang menahan JS-13. Usulan 5 adalah keputusan pedagogis baru.
- Dependensi baru: tidak ada. Grafik memakai HTML dan CSS, dan kueri memakai D1 yang sudah ada.
- Risiko:
  - Persentase dari data yang sedikit mudah berubah. Jumlah jawaban selalu tampil, dan versi dengan kurang dari 10 jawaban selesai bertanda "Data sedikit".
  - Data bertambah setiap bulan. Dengan rentang bawaan 30 hari, satu permintaan pada data setahun sekitar 0,1 detik; rentang semua waktu tetap bisa dipilih (sekitar 1,3 detik untuk admin pada data setahun). Bila uji coba kelas menunjukkan perlu lebih cepat, tabel ringkasan (usulan 2b) bisa ditambahkan kemudian tanpa mengubah tampilan.
  - Selama paket gratis, kuota baca D1 5 juta baris per hari dipakai bersama. Data uji sekarang kecil (data tiruan seukuran 30 ruang dengan cara langsung: 68 ribu baris per buka halaman), dan kueri hemat jauh lebih kecil lagi.
  - Statistik menampilkan pola jawaban kelas, bukan nama siswa. Guru hanya melihat ruangnya sendiri, dan pemain yang dikeluarkan tidak dihitung.
  - Kolom tabel di layar 1024–1279 px lebih sedikit; isi yang disembunyikan tetap ada di Rincian. Susunan akhirnya ditetapkan di Specify dengan ukuran dari maket.
  - Galeri: setiap perubahan dicek dengan `build:pages`, dan ke-178 berkas harus identik.
- Ukuran: M

**Langkah pemilik proyek sesudah Build** (ditetapkan di Specify): di konsol lingkungan uji, buka Statistik dengan saringan bawaan dan dengan rentang yang lebih panjang, buka satu rincian, cocokkan satu kejadian dengan hasil ruang dan CSV jawaban dari ronde yang sama, lalu periksa keempat kartu dasbor sebagai admin dan sebagai guru.

### Tanggapan permintaan Sesi B dan C (Plan JS-13, 21 Nov 2026)

Dibaca dari ZIP `main` commit `676b821`: `naskah/STATUS.md` (terakhir diubah 20 Nov 2026) dan `Daftar_Aset.md` (versi 1.2, 21 Nov 2026). Isi C-14, C-15, dan C-16 sudah disetujui pemilik proyek (`Setuju: suara` dengan semua saran a, `Setuju: S-01 sampai S-07`, dan `Setuju: S-08, M-01`, 21 Nov 2026), jadi langsung diterapkan di ZIP Gerbang 1 ini, seperti tanggapan Plan JS-07 dan JS-08.

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| C-14 (Sesi C) | Format efek suara, aturan volume, pengecualian ukuran jingle akhir, kit suara, dan kalimat kredit layar "Tentang" | Setuju; isinya sudah diputuskan pemilik proyek (KT-C20 sampai KT-C23 a) | Diterapkan di ZIP ini: Design System 12 (format, volume, jingle 160 KB, dan kolom keras terdengar), 14 (kit suara `scripts/game/suara/` dan pratinjau suara), dan 15 (kalimat kredit); Architecture 3 (folder kit suara) dan 11.3 (batas efek pendek, jingle, dan musik) |
| C-15 (Sesi C) | Bentuk kelompok `SUARA` di `manifest.ts`, `assets:build:jejak` juga membangun suara, dan format kredit efek suara | Setuju (KT-C24 dan KT-C25 a) | Diterapkan di ZIP ini: Architecture 11.2 (`SUARA` dan `NamaSuara`; layar kelas mengimpor WAV langsung), serta AGENTS 6 dan 9 (AGENTS versi 0.7) |
| C-16 (Sesi C) | Musik latar layar kelas M-01: berkas, format, batas 1 MB, dan kapan musik berhenti | Setuju (KT-C26 a; M-01 Disetujui 21 Nov 2026) | Diterapkan di ZIP ini: Design System 12 dan 14 (pola nama `musik_{nama}.wav`), Architecture 11.3, dan catatan JS-21 di backlog dokumen ini serta di "Catatan untuk Plan berikutnya" |
| C-13 (Sesi C) | `assetsInlineLimit` | Sudah Diterapkan (Build JS-07); Sesi C memeriksanya ulang untuk WAV pada 21 Nov 2026 | Tidak ada |
| A-12 (Sesi B) | Kalimat refleksi untuk rekap JS-11 | Diterapkan di JS-11 (Selesai 20 Nov 2026); di `naskah/STATUS.md` statusnya masih "Diajukan" | Sesi B bisa mengubah statusnya menjadi Diterapkan |
| A-13 (Sesi B) | Draf panduan guru satu halaman | Tetap untuk Plan JS-16; halaman Statistik dan kartu dasbor bisa ikut disebut sesudah JS-13 Selesai | Tidak ada perubahan di berkas Sesi B |

Sesi C bisa mengubah status C-14, C-15, dan C-16 menjadi Diterapkan. Berkas Sesi B dan C tidak disentuh.

### Specify JS-13 (21 Nov 2026)

Dikerjakan dalam mode ZIP dari `main` commit `676b821`, ditambah isi ZIP Gerbang 1 JS-13. Spesifikasinya [JS-13-statistik.md](specs/JS-13-statistik.md), dengan 31 butir perilaku dan 16 kriteria penerimaan.

- **Keputusan penting:**
  - Server tidak menerapkan rentang bawaan. Konsol mengisi "Dari tanggal" dengan tanggal 29 hari lalu, dan mengosongkannya berarti semua waktu (P-11 dan P-17, DRAF D-2).
  - Kueri statistik punya dua bentuk, tanpa dan dengan guru, agar indeks `ruang_dibuat` atau `ruang_pemilik` terpakai, dengan batas tanggal selalu tertulis. Isi versi diambil dengan satu parameter JSON, karena D1 membatasi jumlah parameter (P-13).
  - Benar dan tingkat dibaca dari isi versi dengan id pilihan asli yang tersimpan di `jawaban`. Poin penuh berarti Langkah 1 benar dan Langkah 2 tepat (P-5).
  - Pilihan paket di halaman Statistik tidak bergantung pada saringan, agar pilihan yang sedang dipakai tidak hilang (P-12).
  - Kategori indeks kesulitan dihitung dari nilai yang sudah dibulatkan, agar label cocok dengan angka (P-9).
  - Di layar 1024–1279 px tiga kolom disembunyikan dan isinya ada di rincian, dan wadah tabel memakai `position: relative` (P-19, temuan maket Plan).
  - Kartu dasbor kini menautkan ke Rujukan: JS-12 P-3 menulis tautan itu, tetapi kode dasbor belum memuatnya (P-27).
  - `skemaDasbor` memberi bawaan untuk isian baru, sehingga konsol tetap membaca jawaban dasbor lama selama Worker belum diperbarui.
- **Pemeriksaan di luar repositori** (`EXPLAIN QUERY PLAN` di SQLite Node dengan migrasi repositori): kueri statistik admin memakai `SEARCH r USING INDEX ruang_dibuat (dibuat_pada>? AND dibuat_pada<?)` lalu `SEARCH j USING INDEX jawaban_ruang (ruang_id=?)`; kueri guru memakai `SEARCH r USING INDEX ruang_pemilik (pemilik_id=? AND dibuat_pada>? AND dibuat_pada<?)`; dan kueri riwayat baru memilih ruang lewat `ruang_dibuat` lalu menghitung peserta hanya untuk ruang yang terpilih.
- **DRAF yang menunggu pemilik proyek:** D-1 ruang yang tidak dimainkan di kartu "Sesi terakhir" (saran: dilewati), D-2 rentang bawaan dan cara memilih semua waktu (saran: "Dari tanggal" terisi, dikosongkan untuk semua waktu), dan D-3 nama guru di "Sesi terakhir" untuk admin (saran: ya).
- **Berkas Sesi B dan C:** tidak ada permintaan baru sejak Plan JS-13 (ZIP yang sama).
- **Galeri:** `build:pages` tetap menghasilkan 178 berkas yang identik byte dengan `main`.

### Build dan Test JS-13 (21 Nov 2026)

Dikerjakan dalam mode ZIP dari `main` commit `676b821`, ditambah isi ZIP Gerbang 1 dan 2. Laporan lengkap: [tests/JS-13-hasil.md](tests/JS-13-hasil.md).

- **Hasil uji:** `content:check:jejak` 259, `test:jejak` 1.121, `test:jejak:server` 62, dan `test:e2e:jejak` 50 uji lulus. Uji server dan ujung ke ujung dijalankan per kelompok berkas, karena satu perintah di lingkungan agen dibatasi sekitar 300 detik.
- **Ukuran:** kode layar pemain tidak naik (133,08 KB); konsol naik 4,44 KB gzip menjadi 136,27 KB.
- **Pengukuran:** saringan bawaan pada data tiruan 300 ruang membaca 64.595 baris dalam 21 ms waktu D1 lokal; pada 1.200 ruang 315 ribu baris dalam 99 ms; semua waktu pada 1.200 ruang 3,9 juta baris dalam 1,4 detik. Dasbor membaca paling banyak 523 baris tanpa tabel jawaban. Riwayat ruang turun dari sekitar 101 ribu menjadi 4.334 baris pada data 1.200 ruang.
- **Temuan:** kartu peringatan rujukan belum menautkan ke Rujukan walaupun JS-12 P-3 menyebutnya; JS-13 memasangnya.
- **Galeri:** `build:pages` tetap 178 berkas identik byte.
- **Catatan untuk Plan berikutnya:** catatan "GET /api/ruang/riwayat perlu diperbaiki" (Plan JS-13, usulan 11) sudah selesai di JS-13. Bila data setahun membuat rentang semua waktu terlalu berat, tabel ringkasan per ruang dan versi (usulan 2b) bisa dipertimbangkan di JS-20 bersama statistik per kelas dan tren.
- **Penerimaan (22 Nov 2026):** pemilik proyek membalas `Diterima: JS-13` sesudah uji manual, sehingga JS-13 Selesai. Fitur berikutnya menurut urutan pemilik proyek: JS-14.

## JS-14 — Pengaturan pemain, aksesibilitas, privasi, dan suara

- Status: **Selesai (22 Nov 2026)**: diterima pemilik proyek (`Diterima: JS-14`) sesudah mencoba di lingkungan uji ([JS-14-hasil.md](tests/JS-14-hasil.md)). Penyimpangan kode konsol di AC-24 (+4,40 KB, batas 3 KB) diterima dengan saran (a), karena pemilik proyek menerima tanpa memilih (b). Sebelumnya: **Diuji (22 Nov 2026)**. Spesifikasi disetujui 22 Nov 2026 dengan `Spesifikasi disetujui: JS-14` (D-1 sampai D-9 pilihan a). Sebelumnya: **Spesifikasi (22 Nov 2026)**. Plan disetujui 22 Nov 2026 dengan `Setuju: JS-14`, dibaca sebagai usulan 1a sampai 16a: nama buatan siswa sebagai pilihan guru (2a, KT-14), kelola nama dari konsol dan layar kelas dengan Ganti semua nama (3a), protokol versi 3 (4), dan penghapusan otomatis sesudah 12 bulan (12a). Sebelumnya: **Direncanakan (22 Nov 2026)**. Diperiksa sebelum Plan (AGENTS 4.1 langkah 1): JS-09, satu-satunya dependensi JS-14, Selesai 21 Nov 2026 dengan laporan Lulus (AC-23 diterima). JS-13 Selesai 22 Nov 2026 (`Diterima: JS-13`). Urutan sisa JS-14, JS-15, lalu JS-16 ditetapkan pemilik proyek 21 Nov 2026. Dikerjakan dalam mode ZIP dari `main` commit `9774512`. Maket diperlihatkan di balasan Gerbang 1 dan tidak disimpan di repositori. Server tetap memakai paket gratis Cloudflare. **Audit independen:** folder `docs/jejak-setara/audit/` tidak ada di ZIP itu. **Permintaan baru pemilik proyek (22 Nov 2026):** siswa bisa membuat nama pemainnya sendiri. Arah yang disukai pemilik proyek: "nama bebas" sebagai pilihan guru saat membuat ruang (bawaan tetap daftar nama samaran), penyaring kata kasar dan kata yang tidak pantas dalam bahasa Indonesia dan bahasa daerah yang umum, batas panjang, nama unik dalam ruang, pesan "jangan memakai nama lengkap", serta guru bisa mengganti nama atau mengeluarkan pemain dari konsol dan layar kelas (usulan 2 dan 3).
- Memenuhi: JFR-55 (pengaturan di layar pemain: suara bawaan mati, kurangi gerak, teks muncul per huruf, dan ukuran label nama), JFR-56 (pemberitahuan privasi sebelum masuk ruang), dan JFR-57 (papan ketik penuh di laptop dan dialog terbaca pembaca layar). Ditambah Design System 12 (efek suara layar pemain dan layar kelas, `M`, dan ikon suara), 13 (`Esc` untuk menu, `M` untuk suara, dan ukuran label nama), dan 15 (kredit di layar "Tentang" dan halaman masuk konsol); Architecture 9 (penyimpanan di klien), 10.9 (`M` di layar kelas), dan 11.2 (`SUARA`); PRD 13 (data yang melewati masa simpan dihapus otomatis, usulan 12); permintaan nama pemain (JFR-01, JFR-04, dan JFR-06 diubah menurut pilihan usulan 2 dan 3); serta catatan Plan JS-14 dari Plan dan Specify JS-09 dan dari Plan JS-13.
- Bergantung pada: JS-09 (Selesai). Memakai juga JS-10 (layar kelas dan kelola ruang), JS-11 (CSV dan pernyataan hapus data ruang), JS-12 (pratinjau penyunting memakai dialog layar pemain), dan efek suara Sesi C (S-01 sampai S-08, klik, dan bunyi teks, semuanya Disetujui 21 Nov 2026).
- File yang dibuat/diubah (rencana; dipastikan di Specify):
  - Inti: baru `inti/nama.ts` (bila usulan 2a atau 2b: bentuk dan panjang nama, normalisasi untuk keunikan, dan daftar kata nama rakitan bila 2b); diubah `inti/protokol.ts` dan `inti/protokol-kelas.ts` (usulan 4), `inti/ruang.ts` (mode nama di dialog Ruang baru), dan `inti/tipe.ts` (`PengaturanRuang.modeNama`).
  - Server: baru `server/jejak-setara/src/ruang/penyaring-nama.ts` (murni, bila 2a) beserta daftar katanya; diubah `ruang/inti-ruang.ts` (identitas menurut mode nama, ganti nama, dan ganti semua nama), `ruang/RuangJejak.ts` (aksi kelola), `ruang/nama-samaran.ts` (nama pengganti), `api/ruang.ts` dan `db/ruang.ts` (aksi kelola baru, `modeNama` di `GET /api/publik/ruang/{KODE}`, dan penghapusan otomatis bila usulan 12a), serta `index.ts` (pemicu harian).
  - Layar pemain: baru `pemain/pengaturan.ts`, `pemain/suara.ts`, `pemain/ketik.ts`, dan `pemain/PanelPengaturan.tsx` (Menu, Pengaturan, Privasi, dan Tentang); diubah `pemain/App.tsx`, `pemain/Gabung.tsx` (pemberitahuan privasi dan layar identitas menurut mode nama), `pemain/LayarDunia.tsx` (tombol Menu dan suara, `Esc`, `M`, ukuran label, dan kurangi gerak dari pengaturan), `pemain/jaringan.ts` (pemicu suara dan nama baru), `pemain/PanelLobi.tsx`, `pemain/Rekap.tsx`, `bersama/DialogKejadian.tsx` (teks situasi per huruf dan bunyi), `teks.ts`, dan `styles/jejak.css`.
  - Layar kelas dan konsol: diubah `admin/kelas/LayarKelas.tsx`, `Lobi.tsx`, `Langsung.tsx`, `Podium.tsx`, dan `sambungan-kelas.ts` (suara, `M`, nama sebagai tombol kelola, dan panel "Pemain"), `admin/halaman/Ruang.tsx` (mode nama di dialog Ruang baru), `admin/halaman/DetailRuang.tsx` (Ganti nama dan Ganti semua nama), `admin/halaman/Masuk.tsx` (kredit suara), `teks-konsol.ts`, dan `styles/kelas.css`.
  - Uji: folder baru `app/jejak-setara/__tests__/pengaturan/` (pengaturan, pemutar suara dengan konteks tiruan seperti `sound.test.ts` Sehari Setara, teks per huruf, aturan nama, dan penyaring), baru `server/jejak-setara/uji/nama.uji-server.ts`, serta baru `e2e/jejak-setara/pengaturan.uji.ts` dan `e2e/jejak-setara/nama.uji.ts`. Diubah: `__tests__/kerangka.test.ts` (teks, protokol, dan tabel izin), uji protokol dan inti ruang, uji ujung ke ujung yang memilih nama, dan `scripts/jejak-setara/simulasi-beban.mjs` (bot memilih nama menurut mode). `__tests__/konten/bank-protokol.test.ts` milik Sesi B sudah memakai `PROTOKOL_VERSI` sejak Build JS-08, jadi tidak perlu diubah bila protokol naik.
  - Dokumen: `specs/JS-14-pengaturan.md` (Specify); `tests/JS-14-hasil.md` dan tangkapan layar (Test); PRD dan AGENTS sesuai pilihan di Gerbang 1 (bagian "Usulan teks PRD dan AGENTS" di bawah), Design System 3.3, 3.6, 10, 11, 12, dan 13, Architecture 5.1, 5.2, 6.3, 6.4, 6.6, 6.7, 9, 10.2, 10.8, 10.9, 12.1, dan 12.3, serta dokumen ini.
  - Tidak disentuh: `package.json`, lockfile, alur kerja, `server/jejak-setara/wrangler.jsonc`, migrasi D1, kode dan dokumen Sehari Setara, galeri, berkas Sesi B (`naskah/`, `seed/`), dan berkas Sesi C (aset, `manifest.ts`, dan `CREDITS.md`).
- Migrasi D1: tidak ada. Mode nama disimpan di `ruang.pengaturan_json`, nama pemain tetap di kolom `peserta.nama_samaran` (namanya tidak diganti, karena Architecture 15 tidak mengganti kolom dalam satu rilis), dan penghapusan otomatis memakai tabel yang ada.
- Pesan protokol baru/berubah: bila usulan 2a, 2b, 3a, atau 3b dipilih, `PROTOKOL_VERSI` naik dari 2 ke 3 (usulan 4). Bila 2c dan 3c dipilih, tidak ada perubahan protokol. Rute API: aksi baru di `POST /api/ruang/{id}/kelola` dan isian `modeNama` di `GET /api/publik/ruang/{KODE}`.
- Aset yang dibutuhkan: tidak ada aset gambar baru. `ikon_suara_nyala` dan `ikon_suara_mati` (Disetujui, sudah ada di `manifest.ts`) dipakai tombol suara layar pemain dan, diimpor langsung dari berkas PNG, tombol suara layar kelas. Tombol Menu berupa tulisan. Efek suara S-01 sampai S-07, klik, dan bunyi teks diambil dari kelompok `SUARA`; layar kelas mengimpor `sfx_hitung.wav`, `sfx_peringatan.wav`, dan `sfx_akhir.wav` langsung (P-35 JS-10). Musik latar M-01 tetap untuk JS-21.
- Hasil percobaan risiko (22 Nov 2026, di luar repositori; salinan `main` commit `9774512` dengan dependensi terpasang; Node 22.23.5 dan Chromium 153 dari Playwright):
  1. **Ukuran kode.** Prototipe fitur dimasukkan ke halaman sungguhan di salinan percobaan, lalu dibangun dengan `build:jejak` dan diukur dengan gzip tingkat 9 atas JS dan CSS yang dimuat halaman. Garis dasar: layar pemain JS 126,85 KB dan CSS 6,23 KB; konsol 136,27 KB.

     | Bagian prototipe | JS layar pemain | CSS layar pemain | Konsol |
     |---|---|---|---|
     | Pengaturan, pemutar suara, teks per huruf, Privasi, Tentang, tombol HUD, dan teksnya | +3,27 KB | +0,81 KB | — |
     | Ditambah layar nama bebas | +3,93 KB | +0,81 KB | — |
     | Ditambah layar nama rakitan (daftar kata ikut dikirim ke HP) | +4,12 KB | +0,81 KB | — |
     | Kelola nama dan suara di layar kelas | — | — | +2,19 KB |

     Pemasangan ke `App.tsx`, dunia, dan sambungan belum termasuk, jadi perkiraan akhirnya sekitar +5 sampai +6 KB untuk JS layar pemain. Kedua angka masih jauh di bawah anggaran 200 KB dan 350 KB.
  2. **Maket di halaman sungguhan.** Komponen prototipe dibangun bersama gaya `jejak.css` dan `kelas.css`; latar HUD memakai tangkapan layar JS-09 dan JS-10. Ukuran: HP 731 × 411 (rasio 2,625), HP 640 × 360 (rasio 3), laptop 1280 × 720, serta layar kelas 1024 × 768, 1280 × 720, dan 1920 × 1080. Tidak ada luapan menyamping, dan semua tombol baru setinggi sedikitnya 48 px. Temuan:
     - Tombol "Menu" dan tombol suara di kiri atas dunia, tepat di bawah bilah atas, tidak bertabrakan dengan peta mini, pita, tombol skill, maupun Periksa.
     - Panel Pengaturan dengan empat pilihan dua kolom muat tanpa digulir, juga di HP 640 × 360.
     - Layar nama bebas 32 px lebih tinggi dari HP 731 × 411, atau 82 px bila pita galat tampil. Teks pesan perlu dipendekkan di Specify.
     - Layar nama rakitan dengan tiga pilihan sebaris terlalu sempit di HP: kata terpotong ("Kanci", "Ce"). Susunannya perlu dirancang ulang di Specify, misalnya satu pilihan per baris.
     - Panel Privasi lebih tinggi dari HP 731 × 411, dan fokus awal di tombol "Tutup" menggulir judulnya keluar layar. Fokus awal perlu dipindah ke judul panel.
     - Di layar kelas, nama di lobi sebagai tombol kelola tetap muat lima kolom di 1024 × 768 dan 1920 × 1080. Menu kelola menutupi baris nama di bawahnya selama terbuka.
  3. **Panjang nama.** Di lobi layar kelas (lima kolom), nama yang terpotong di 1024 × 768 maupun 1920 × 1080 adalah dua nama daftar terpanjang (22 dan 19 karakter, keadaan sejak JS-10), 14 huruf lebar ("MMMMMMMMMMMMMM", kasus terburuk), dan nama rakitan terpanjang (22 karakter). Nama biasa 14–16 karakter, misalnya "Ni Kadek Ayu W", "Ida Bagus Krisna", dan "Ni Luh Putu Sri", tidak terpotong. Label nama di dunia (Pixelify Sans 13 px) selebar 86–167 px, dan dengan ukuran Besar 17 px paling lebar 217 px. Jadi batas nama bebas 3–14 karakter aman untuk nama biasa.
  4. **Penyaring nama bebas.** Prototipe penyaring di Node dengan daftar contoh 66 kata kasar dan tidak pantas (bahasa Indonesia, Jawa, Sunda, dan Bali), ditambah 23 kata izin. Daftar contoh ini hanya untuk percobaan dan tidak masuk repositori. Kata dinormalkan lebih dulu: huruf kecil, angka diganti huruf (4 menjadi a, 1 menjadi i, dan seterusnya), huruf berulang dirapatkan, dan huruf yang dipisah spasi atau titik disatukan. Kumpulan uji: 216 samaran dari 18 kata (huruf besar, angka, huruf diulang, dipisah spasi atau titik, disambung nama, akhiran "-mu", dan huruf vokal dibuang), 84 nama dan kata biasa (termasuk nama Bali dan kata yang memuat potongan kata kasar, misalnya Basuki, Pantai, Santai, Cukup, Kasur, dan Gelora), dan 9 nama ejekan yang memakai kata di daftar.

     | Cara | Samaran tertangkap | Nama biasa tertolak | Ejekan dengan kata di daftar |
     |---|---|---|---|
     | S1 kata utuh | 126 dari 216 (58%) | 0 dari 84 | 9 dari 9 |
     | S2 potongan kata | 195 dari 216 (90%) | 19 dari 84 (23%), misalnya Basuki, Pantai Kuta, Cukup Keren, dan Taiwan | 9 dari 9 |
     | S3 gabungan: kata pendek harus utuh, kata panjang boleh potongan, ditambah kata izin | 174 dari 216 (81%) | 0 dari 84 | 9 dari 9 |

     Angka 0 dari 84 untuk S3 terlalu baik, karena kata izinnya disusun dari kumpulan uji yang sama; nama baru di kelas sungguhan akan memunculkan penolakan keliru lain. Samaran yang lolos S3 kebanyakan kata yang huruf vokalnya dibuang (17 dari 18) dan kata pendek yang disambung atau diberi awalan dan akhiran. Satu pemeriksaan S3 memakan sekitar 1,9 mikrodetik di Node, dan daftar contoh 402 bita gzip; daftar sungguhan beberapa ratus kata diperkirakan 2–4 KB, hanya di Worker.
  5. **Ejekan dengan kata biasa.** 12 nama ejekan yang memakai kata biasa, misalnya nama teman disambung tema kejadian Jejak Setara sendiri (kursi roda K-04, bekal K-03, logat K-10, dan berdagang K-14), lolos ketiga cara: 0 dari 12 tertangkap. Ejekan seperti ini hanya bisa ditangani guru (usulan 3).
  6. **Suara.** Kesepuluh WAV di `SUARA` terbaca `decodeAudioData` di Chromium 153 dengan lama yang sama dengan `Daftar_Aset.md`. Di Chromium tanpa tampilan milik mesin agen, konteks audio langsung berjalan tanpa ketukan, jadi aturan peramban sungguhan (konteks tertahan sampai ada ketukan) tidak bisa dibuktikan di sini dan diperiksa manual di Test; rancangan tetap melanjutkan konteks pada ketukan. Bunyi untuk HP (sembilan berkas tanpa jingle) berjumlah 107.602 bita. Bila diunduh saat halaman dimuat, 40 HP mengunduh sekitar 4,3 MB lewat wifi sekolah walaupun suaranya mati; bila baru diunduh saat suara dinyalakan, HP yang suaranya mati tidak mengunduh apa pun.
  7. **Masa simpan.** Penghapusan otomatis data yang melewati masa simpan belum ada. Pemicu harian hanya menandai ruang lama dan membersihkan sesi (JS-03 dan JS-04), dan JS-11 serta JS-13 menundanya ke JS-19. Padahal PRD 13 dan Architecture 12.3 menyebutnya, dan pemberitahuan privasi akan menyebut lamanya. Perkiraan biaya: satu ruang 40 pemain dengan 16 kejadian berisi sekitar 680 baris, dan 100 sesi per bulan berarti sekitar 3–4 ruang lama per malam, jauh di bawah 100.000 baris tulis per hari paket gratis.
  8. **Keadaan aksesibilitas yang ada.** Dialog kejadian sudah memakai `role="dialog"`, `aria-modal`, judul, jebakan Tab, `Esc` untuk menutup, `1`–`4`, dan `Enter` (JS-08). `Esc` di dunia hanya menutup peta besar, `M` belum ada, label nama tetap 13 px, kurangi gerak hanya mengikuti `prefers-reduced-motion`, dan pengaturan pemain belum ada. Layar Tentang belum ada, dan halaman masuk konsol baru memuat kredit aset dan huruf, belum kredit efek suara (C-14).
  9. **Galeri.** `build:pages` sesudah perubahan dokumen Plan ini: 178 berkas, identik byte dengan build `main`.

**Keadaan sekarang.** Layar pemain belum punya pengaturan atau suara: kelompok `SUARA` (10 bunyi) ada di `manifest.ts`, tetapi belum diputar. Pemberitahuan privasi dan layar Tentang belum ada. Layar kelas tanpa suara dan tanpa pintasan `M` (D-3 JS-10). Nama pemain hanya dari daftar 260 nama samaran (26 hewan × 10 warna) yang di JS-03 sengaja dipilih tanpa warna kulit dan tanpa hewan yang biasa dipakai mengejek. Mengeluarkan pemain hanya bisa dari detail ruang di konsol (usulan 5a JS-10), dan ganti nama belum ada. Pemicu harian belum menghapus data lama.

**Usulan:**

1. **Cakupan.** (a, saran) Satu fitur L yang memuat pengaturan pemain, suara layar pemain dan layar kelas, pemberitahuan privasi, layar Tentang dan kredit konsol, papan ketik dan pembaca layar, nama pemain (usulan 2), kelola nama oleh guru (usulan 3), dan penghapusan otomatis sesudah masa simpan (usulan 12). Di luar cakupan: musik latar (JS-21), daftar "Kejadian terdekat" dan bantuan gerak (JFR-13, JS-18), pengaturan umum, masa simpan yang bisa diatur, dan daftar nama samaran yang bisa disunting admin (JFR-40, JS-19), log audit (JS-19), serta rekap sebagai gambar (P2). (b) Dibagi dua: JS-14 tanpa nama pemain (M), lalu fitur baru JS-23 "Nama pemain buatan siswa" (M) yang direncanakan sesudah JS-14 dan sebelum JS-16. Setiap ZIP lebih kecil, tetapi pemberitahuan privasi dan layar identitas ditulis dua kali.
2. **Nama pemain buatan siswa (permintaan pemilik proyek; keputusan terbuka baru KT-14).** Nama pemain tampil di HP pemain lain (label di atas kepala), di lobi, 10 besar, dan podium layar kelas, di konsol, dan di kedua CSV, lalu disimpan sesuai masa simpan (bawaan 12 bulan).
   - (a, saran pemilik proyek) **Nama bebas sebagai pilihan guru.** Dialog Ruang baru mendapat pilihan "Nama pemain": "Daftar nama samaran" (bawaan) atau "Nama buatan siswa". Di ruang nama bebas, layar identitas memuat isian "Nama pemain" dengan pesan "Jangan memakai nama lengkap. Nama ini tampil di layar kelas dan di HP teman.", tombol "Pakai nama samaran" yang mengisi isian dengan saran dari daftar, dan avatar. Aturannya: 3–14 karakter berupa huruf A–Z, angka, dan spasi (percobaan 3); spasi ganda dirapatkan; unik di ruang tanpa membedakan huruf besar dan kecil; diperiksa server dengan penyaring cara S3 (percobaan 4) untuk bahasa Indonesia, Jawa, Sunda, Bali, dan bahasa gaul. Nama yang ditolak dijawab satu kalimat umum, "Nama itu tidak bisa dipakai. Coba nama lain.", tanpa menyebut kata yang tertangkap. Daftar kata hanya ada di Worker dan tidak dikirim ke HP. Drafnya disusun Sesi A di Specify sebagai DRAF untuk ditinjau pemilik proyek, dan bisa diperiksa Sesi B bila pemilik proyek meminta. Guru mengganti nama atau mengeluarkan pemain dari konsol dan layar kelas (usulan 3).
   - (b) **Nama rakitan.** Siswa merakit nama dari dua daftar kata dan angka: kata pertama dari 26 hewan daftar sekarang; kata kedua dari 9 warna (tanpa "Merah Muda", agar nama paling panjang 22 karakter) dan 20 sifat positif, misalnya Ceria, Gesit, Berani, Cerdik, dan Tenang; lalu angka 1–99. Jumlahnya 74.646 nama, dan tombol "Acak" mengisi ketiganya. Tidak ada huruf yang diketik bebas, jadi tidak perlu penyaring dan nama asli tidak bisa masuk. Daftar sifat ditulis lengkap sebagai DRAF di Specify, dan susunan di HP dirancang ulang (percobaan 2). Bisa menjadi cara bawaan semua ruang, atau pilihan guru seperti (a).
   - (c) **Tetap daftar.** JFR-04 dan AGENTS 7 butir 4 tidak berubah.

   Dampak setiap pilihan:

   | Hal | (a) Nama bebas | (b) Nama rakitan | (c) Tetap daftar |
   |---|---|---|---|
   | Privasi siswa | Siswa bisa mengetik nama asli, nama panggilan, atau nama teman. Pesan "jangan memakai nama lengkap" mengurangi nama lengkap, tetapi nama panggilan asli tetap mungkin. Nama itu tampil di proyektor dan HP teman, lalu disimpan di D1 sampai 12 bulan. Ini data pribadi anak. UU No. 27 Tahun 2022 memberi perlakuan khusus untuk data anak (pasal dan kewajibannya perlu dicek pihak sekolah), jadi sekolah sebaiknya dilibatkan sebelum mode ini dipakai, seperti mode nomor absen (PRD 13) | Tidak ada nama asli; semua nama berasal dari daftar kata yang ditinjau | Tidak berubah |
   | Isi CSV | Kolom nama di kedua CSV bisa memuat nama asli, dan judulnya diganti "Nama pemain" (usulan 4). Nama yang diganti guru tidak tersimpan, karena baris peserta di D1 ditimpa nama baru pada kiriman berikutnya (paling lama 30 detik) | Nama rakitan; judul kolom diganti "Nama pemain" | Tidak berubah |
   | Statistik | Statistik per kejadian (JS-13) tidak memuat nama, jadi tidak berubah. Statistik per siswa (JS-20) tetap memakai label kelas dan nomor absen, karena nama bisa berbeda di setiap sesi | Sama dengan (a) | Tidak berubah |
   | AGENTS 7 butir 4 dan 9 | Harus diubah: nama bebas adalah teks yang diketik siswa | Diubah sedikit: nama dari daftar kata | Tetap |
   | PRD | JFR-01, JFR-04, JFR-06, PRD 3, 4, 8.6, 13, 20, dan 21 | JFR-04, PRD 4, 8.6, 20, dan 21 | Tetap (JFR-06 bila usulan 3a) |
   | Protokol | Naik ke versi 3 | Naik ke versi 3 | Tetap, kecuali usulan 3a atau 3b |
   | Kode layar pemain (percobaan 1) | +0,66 KB gzip | +0,85 KB gzip | 0 |
   | Pekerjaan guru | Mengawasi nama di lobi dan mengganti nama yang tidak pantas | Tidak bertambah | Tidak bertambah |
   | Risiko yang tersisa | Penyaring menangkap sekitar 81% samaran kata kasar dan 0 dari 12 ejekan yang memakai kata biasa (percobaan 4 dan 5). Nama yang lolos langsung tampil di proyektor sampai guru menggantinya. Daftar kata kasar tersimpan di repositori publik | Daftar kata yang kurang baik; cukup ditinjau sekali | Tidak ada |

   **Pendapat Sesi A.** Saran (a) ditulis sesuai instruksi pemilik proyek, dan bisa dibangun seaman yang bisa dicapai penyaring dan tombol guru. Namun hasil percobaan perlu ditimbang. Penyaring apa pun tidak menangkap ejekan yang memakai kata biasa, dan nama seperti itu langsung tampil di proyektor di depan kelas. Pilihan (b) memberi siswa rasa "nama buatan sendiri" tanpa risiko itu dan tanpa data pribadi, dengan perubahan aturan yang kecil. Bila (a) dipilih, Sesi A menyarankan usulan 3a lengkap dengan "Ganti semua nama".
3. **Kelola nama oleh guru.** Mengeluarkan pemain dari layar kelas sengaja tidak dibuat di JS-10 (usulan 5a, Architecture 10.9), agar tindakan terhadap seorang siswa tidak tampil di proyektor. Usulan ini membalik keputusan itu bila (a) dipilih.
   - (a, saran) **Konsol dan layar kelas.** Detail ruang mendapat tombol "Ganti nama" di samping "Keluarkan" untuk setiap pemain, serta "Ganti semua nama" dengan konfirmasi, yang memberi semua pemain nama dari daftar sebagai rem darurat. Di layar kelas, setiap nama di lobi menjadi tombol yang membuka menu "Ganti nama", "Keluarkan", dan "Batal" (maket). Saat bermain, podium, dan pembahasan, tombol "Pemain" (pintasan `P`) membuka panel berisi semua nama, tanpa skor dan peringkat (JFR-30 tetap), dengan menu yang sama.
     - "Ganti nama" langsung berlaku tanpa konfirmasi: server memilih nama daftar yang belum dipakai, mengirim nama baru ke semua pemain dan layar kelas, dan pemain itu menerima pita "Gurumu mengganti namamu menjadi {nama}.".
     - "Keluarkan" memakai konfirmasi seperti JS-10.
     - Layar kelas tidak pernah menulis nama lama lagi: konfirmasinya "Keluarkan pemain ini?", dan pemberitahuannya "Nama pemain diganti." serta "Pemain dikeluarkan.".
     - Nama lama dihapus dari penyimpanan ruang, dan baris peserta di D1 ditimpa pada kiriman berikutnya. Pemain tidak bisa mengganti namanya sendiri sesudah bergabung. Berlaku di semua mode nama.
   - (b) **Hanya konsol.** "Ganti nama" dan "Ganti semua nama" di detail ruang; layar kelas tetap seperti JS-10. Guru harus berpindah tab dari proyektor, dan nama yang tidak pantas tetap tampil selama itu.
   - (c) **Tanpa ganti nama.** Mengeluarkan pemain tetap hanya dari konsol. Cocok bila usulan 2c dipilih.
4. **Protokol dan server (bila 2a, 2b, 3a, atau 3b).** `PROTOKOL_VERSI` naik dari 2 ke 3, sehingga tab lama menerima "Ada pembaruan. Muat ulang halaman." (aturan wajib 14):
   - `selamat_datang.pengaturan` dan `GET /api/publik/ruang/{KODE}` mendapat `modeNama` (`daftar`, `bebas`, atau `rakitan`), agar layar Kode dan pemberitahuan privasi tahu mode ruang sebelum menyambung;
   - `pilih_identitas` menerima nama dari saran (mode daftar), nama bebas (mode bebas; saran daftar tetap boleh), atau bagian nama rakitan (mode rakitan);
   - kode galat baru `NAMA_DITOLAK` untuk bentuk yang tidak sah atau nama yang tertangkap penyaring; `NAMA_DIPAKAI` tetap untuk nama kembar;
   - pesan baru layar kelas ke server `ganti_nama { pemainId }` dan `ganti_semua_nama`, server ke pemain `nama_baru { id, nama }` (ke semua pemain, termasuk pemain itu sendiri), serta aksi kelola konsol `ganti_nama` dan `ganti_semua_nama`;
   - `PANJANG_TEKS.nama` tetap 24. Bila 2a atau 2b, judul kolom "Nama samaran" di kedua CSV menjadi "Nama pemain", dan teks konsol ikut disesuaikan.

   Karena menyentuh protokol dan inti ruang, `sim:beban` wajib di Test, dengan bot yang memilih nama menurut mode dan guru yang mengganti nama selama ronde.
5. **Pengaturan pemain (JFR-55) dan tempatnya.** (a, saran) Tombol "Menu" (tulisan) dan tombol suara (ikon), masing-masing setinggi 48 px, di kiri atas dunia tepat di bawah bilah atas (maket), tampil di lobi dan selama ronde; di layar identitas dan rekap, keduanya di kaki panel. Di laptop bertanda `Esc` dan `M`.
   - Menu membuka panel "Pengaturan": Suara (Mati atau Nyala, bawaan Mati), Kurangi gerak (Mati atau Nyala, awalnya mengikuti perangkat), Teks muncul per huruf (Mati atau Nyala, bawaan Mati), dan Ukuran label nama (Biasa atau Besar), lalu tombol "Privasi", "Tentang", dan "Tutup".
   - Ronde tetap berjalan selama panel terbuka. Avatar diam, tombol skill dan Periksa disembunyikan seperti saat peta besar terbuka, dan dialog kejadian tidak bisa dibuka.
   - `Esc` membuka dan menutup Menu di luar dialog dan peta besar. `M` menyalakan atau mematikan suara di mana saja kecuali saat mengetik di isian, dan diumumkan "Suara dinyalakan." atau "Suara dimatikan.".
   - Kotak aman panah Kompas (JS-09 P-26) diperluas agar tidak menutupi kedua tombol.

   (b) Hanya ikon suara di HUD, dan panel Pengaturan hanya bisa dibuka di lobi dan layar identitas. HUD lebih lega, tetapi pemain yang baru sadar perlu kurangi gerak atau label besar harus menunggu ronde berikutnya. (c) Pengaturan hanya di layar identitas.
6. **Penyimpanan pengaturan.** (a, saran) `sessionStorage` tab itu dengan kunci `jejak:pengaturan`, seperti token: bertahan saat halaman dimuat ulang dan saat menyambung ulang, lalu hilang saat tab ditutup. Isinya hanya empat pilihan, bukan data pribadi. Architecture 9 dan tabel PRD 13 disesuaikan. (b) Hanya di memori, seperti Architecture 9 sekarang: hilang saat halaman dimuat ulang, termasuk lewat tombol "Muat ulang" di lapisan menyambung. (c) `localStorage`: bertahan di perangkat, tetapi laptop lab dipakai bergantian, sehingga pengaturan satu siswa terbawa ke siswa berikutnya.
7. **Suara di layar pemain.** (a, saran) Pemutar Web Audio dengan pola Sehari Setara (`app/sehari-setara/ui/sound.ts`): satu pengatur volume 60%, dan konteks dibuat atau dilanjutkan pada ketukan yang menyalakan suara. Berkas WAV baru diunduh saat suara dinyalakan, jadi HP yang suaranya mati tidak mengunduh apa pun (percobaan 6). Pemicunya:
   - S-01 `kejadian`: `kejadian_terlihat` yang baru, bukan kiriman ulang sesudah menyambung, paling sering sekali per detik;
   - S-02 `kotak`: `pemberitahuan` `kotak_lari`, `kotak_kompas`, dan `kotak_petunjuk` (JS-09 P-16);
   - S-03 `skill`: `pribadi` yang memulai masa aktif Lari cepat atau Kompas, dan `petunjuk` (JS-09 P-19, P-24, dan P-28);
   - S-04 `tepat`: `hasil_1` benar dan `hasil_2` tepat; S-05 `lembut`: `hasil_1` keliru dan `hasil_2` kurang tepat atau berisiko;
   - S-06 `hitung`: setiap angka hitung mundur; S-07 `peringatan`: `pemberitahuan` `dua_menit`;
   - `klik`: tekanan "Kunci jawaban" yang diterima; `teks`: setiap dua huruf saat teks muncul per huruf, dengan laju 1,2 seperti Sehari Setara.

   S-08 hanya diputar di layar kelas. (b) Semua berkas diunduh saat halaman dimuat. Bunyi pertama langsung siap, tetapi 40 HP mengunduh sekitar 4,3 MB walaupun suaranya mati.
8. **Suara di layar kelas.** (a, saran) Nyala 60% secara bawaan (Design System 12), dengan tombol ikon suara di kepala layar kelas dan pintasan `M`. Bunyinya S-06 setiap angka hitung mundur, S-07 saat dua menit terakhir, dan S-08 saat ronde berakhir. Konteks audio dibuat pada klik atau tombol pertama guru di layar kelas, biasanya Mulai. Bila layar kelas dimuat ulang di tengah ronde dan peramban menahan suara, tombol suara bertanda "Klik untuk menyalakan suara" sampai guru mengklik. Pilihan suara disimpan di `sessionStorage` tab itu. (b) Mati secara bawaan; guru menyalakannya.
9. **Teks muncul per huruf.** (a, saran) Bawaan mati, karena ronde berwaktu dan waktu menjawab masuk statistik. Bila nyala, hanya teks situasi dialog kejadian yang muncul 40 huruf per detik seperti Sehari Setara (situasi terpanjang, 280 karakter, sekitar 7 detik). Ketukan, `Enter`, atau `Spasi` di kotak situasi menampilkan semuanya. Pilihan tetap tampil dan bisa dikunci, bunyi teks hanya terdengar bila suara nyala, dan pembaca layar langsung menerima teks lengkap. (b) Bawaan nyala seperti Sehari Setara. (c) Pilihan baru tampil sesudah teks selesai.
10. **Ukuran label nama dan kurangi gerak.** (a, saran) Label "Biasa" 13 px dan "Besar" 17 px CSS, tetap paling banyak 8 label (percobaan 3: label terlebar 167 px menjadi 217 px). Kurangi gerak dari pengaturan menggantikan `prefers-reduced-motion` untuk tab itu, dengan efek Design System 11 yang sama. (b) Label Besar 20 px dengan paling banyak 6 label.
11. **Pemberitahuan privasi (JFR-56).** (a, saran) Satu kalimat di layar Kode, "Jejak Setara tidak meminta nama lengkap, foto, atau lokasimu.", dengan tombol "Privasi" yang membuka panel enam butir: yang disimpan, untuk apa, siapa yang melihat, berapa lama, yang tidak disimpan, dan yang ada di perangkat (teks maket di balasan Gerbang 1; teks final di Specify). Ditambah satu kalimat di layar Nomor absen ("Nomor absen dipakai gurumu untuk melihat hasilmu.") dan di layar identitas ruang nama bebas. Panel yang sama bisa dibuka dari Menu. Kalimat "Paling lama 12 bulan, lalu dihapus otomatis." hanya dipakai bila usulan 12a dipilih. (b) Layar tersendiri dengan tombol "Saya mengerti" sebelum layar identitas: satu ketukan lagi untuk setiap siswa, padahal sasarannya seluruh kelas bergabung dalam 3 menit (PRD 16). (c) Hanya di Menu.
12. **Penghapusan otomatis sesudah masa simpan.** (a, saran) Pemicu harian 03.00 WITA menghapus ruang yang sudah ditutup dan dibuat lebih dari 12 bulan lalu, beserta peserta dan jawabannya, dengan pernyataan hapus JS-11, paling banyak 50 ruang per malam. Jumlahnya dicatat di log Worker tanpa nama. Masa simpan yang bisa diatur 3–24 bulan tetap di JS-19 (KT-09). (b) Pemberitahuan privasi tidak menyebut lamanya sampai JS-19. (c) Pemberitahuan menyebut 12 bulan, dan penghapusan tetap di JS-19, yang harus selesai sebelum data pertama berumur 12 bulan (sekitar November 2027).
13. **Layar Tentang dan kredit konsol.** (a, saran) Menu → "Tentang" memuat "Jejak Setara, bagian dari Ruang Setara." dan ketiga kalimat kredit Design System 15. Halaman masuk konsol mendapat kalimat kredit efek suara yang belum ada (percobaan 8). (b) Kredit hanya di halaman masuk konsol.
14. **Papan ketik dan pembaca layar (JFR-57).** (a, saran) Lengkapi celah percobaan 8: `Esc` dan `M`; panel Pengaturan, Privasi, dan Tentang sebagai `role="dialog"` dengan judul dan jebakan Tab; fokus awal di judul panel yang bisa digulir; fokus kembali ke tombol pembuka sesudah panel ditutup; dan pengumuman pembaca layar untuk suara, nama yang diganti guru, dan nama yang ditolak. Uji ujung ke ujung baru memainkan satu ronde dari layar Kode sampai rekap hanya dengan papan ketik, termasuk Menu, dan memeriksa peran serta nama dialog dengan `toMatchAriaSnapshot` Playwright. Pemeriksaan manual: pemilik proyek mencoba dialog kejadian dan Menu sekali dengan Narator Windows (bawaan Windows, `Ctrl` + `Win` + `Enter`), tanpa memasang apa pun. (b) Hanya uji otomatis.
15. **Ukuran dan kinerja.** (a, saran) Batas di kriteria penerimaan: JS layar pemain naik paling banyak 6 KB gzip dan CSS paling banyak 1 KB; kode konsol naik paling banyak 3 KB; WAV tetap berkas berhash dan tidak menambah kode; ambang kinerja JS-08 P-69 tetap terpenuhi di HP 731 × 411 dengan 40 pemain saat bunyi diputar dan label Besar dipakai; dan penyaring paling lama 0,1 ms per nama. (b) Tanpa batas angka.
16. **Uji.** (a, saran)
    - Unit: pengaturan dan penyimpanannya, pemutar suara dengan konteks tiruan dan unduhan saat dinyalakan, pemicu suara per pesan, teks per huruf, aturan nama dan keunikan, penyaring dengan kumpulan uji percobaan 4 dan 5, ganti nama dan ganti semua nama di inti ruang, protokol versi 3, dan penghapusan otomatis dengan jam tiruan.
    - Server: mode nama di ruang sungguhan, `NAMA_DITOLAK` dan `NAMA_DIPAKAI`, ganti nama dari konsol, CSV berisi nama baru, dan penghapusan ruang lama di D1 lokal.
    - Ujung ke ujung: Menu dan Pengaturan di HP dan laptop, suara mati bawaan tanpa unduhan WAV, pemberitahuan privasi, layar identitas menurut mode nama, ganti nama dan keluarkan dari layar kelas dan konsol, `M` di layar kelas, dan satu ronde hanya dengan papan ketik.
    - `sim:beban` (wajib): 1 ruang × 50 bot dengan mode nama pilihan dan ganti nama selama ronde.
    - Manual (AGENTS 9): suara mati bawaan di HP dan layar kelas berbunyi, kurangi gerak, papan ketik saja, Narator, dan bunyi di Safari iPhone bila ada, karena aturan suara peramban tidak bisa diuji di mesin agen.

    (b) Tanpa pemeriksaan Narator.

**Usulan teks PRD dan AGENTS** (diterapkan Sesi A sesudah Gerbang 1 menurut pilihan usulan 2 dan 3; perubahan Design System dan Architecture menyusul di ZIP Gerbang 2):

- Bila **2a** dipilih:
  - AGENTS 7 butir 4: "**Data pribadi siswa seminimal mungkin:** nama pemain dari daftar nama samaran, atau nama yang diketik siswa di ruang yang gurunya memilih nama buatan siswa (tanpa nama lengkap, diperiksa penyaring di server, dan bisa diganti guru), serta nomor absen opsional. Tidak ada nama lengkap yang diminta, foto, lokasi, atau obrolan. Tidak ada analitik, pelacak, iklan, atau CDN pihak ketiga. Satu-satunya layanan luar adalah akun Cloudflare milik proyek."
  - AGENTS 9, daftar periksa manual: "Tidak ada nama asli siswa di layar, berkas ekspor, maupun log." menjadi "Tidak ada nama lengkap siswa di layar, berkas ekspor, maupun log. Di ruang nama buatan siswa, penyaring menolak contoh kata kasar, dan guru bisa mengganti nama dari layar kelas."
  - PRD 3 (non-tujuan): "Login siswa, nama lengkap siswa, foto, atau obrolan antarpemain."
  - PRD 4 (tabel, baris siswa): "**Pemain** tanpa akun: kode ruang, nama samaran dari daftar atau nama buatan sendiri bila guru memilihnya, dan avatar".
  - JFR-01: di akhir ditambah ", dan nama pemain: daftar nama samaran (bawaan) atau nama buatan siswa".
  - JFR-04: "Siswa masuk tanpa akun: buka tautan, ketik kode, isi nomor absen bila mode nomor absen aktif, lalu pilih satu dari tiga saran nama samaran (boleh acak ulang) atau, di ruang nama buatan siswa, ketik nama pemain 3–14 karakter yang unik di ruang itu dan lolos penyaring kata, lalu pilih satu dari 8 avatar".
  - PRD 8.6: "Tidak ada serangan dan tidak ada obrolan. Nama berasal dari daftar nama samaran, atau nama buatan siswa yang lolos penyaring bila guru memilihnya, dan guru bisa mengganti nama yang tidak pantas kapan saja."
  - PRD 13: baris tabel "Nama samaran, avatar, skor, dan jawaban" menjadi "Nama pemain (nama samaran, atau nama yang diketik siswa di ruang nama buatan siswa), avatar, skor, dan jawaban". Butir pertama menjadi "Tidak ada nama lengkap siswa yang diminta, foto, lokasi perangkat, atau obrolan. Di ruang nama buatan siswa, siswa bisa mengetik nama panggilannya, jadi pihak sekolah sebaiknya dilibatkan sebelum mode itu dipakai, seperti mode nomor absen."
  - PRD 20: baris baru KT-14 "Nama pemain buatan siswa" beserta jawabannya, dan PRD 21: catatan keputusan Gerbang 1 JS-14.
- Bila **2b** dipilih: AGENTS 7 butir 4 menjadi "**Tanpa data pribadi siswa:** hanya nama samaran dari daftar atau nama rakitan dari daftar kata dan angka, serta nomor absen opsional. …" (kalimat berikutnya tetap). JFR-04: "… lalu pilih satu dari tiga saran nama samaran (boleh acak ulang) atau rakit nama dari dua daftar kata dan angka 1–99, lalu pilih satu dari 8 avatar". PRD 8.6: "… dan nama hanya dari daftar nama samaran atau daftar kata nama rakitan." PRD 4, 20, dan 21 seperti di atas, tanpa perubahan PRD 3 dan 13.
- Bila **3a** atau **3b** dipilih: JFR-06 menjadi "Guru dapat mengunci ruang, mengganti nama pemain dengan nama dari daftar, dan mengeluarkan pemain dengan konfirmasi", ditambah "dari konsol dan layar kelas" bila 3a.
- Bila **6a** dipilih: tabel PRD 13 mendapat baris "Pengaturan pemain (suara, kurangi gerak, teks per huruf, dan ukuran label) · Perangkat pemain (`sessionStorage`) · Sampai tab ditutup · Tidak ada".
- Bila **12a** dipilih, PRD 13 tidak berubah, karena kalimat "data yang melewati masa simpan dihapus otomatis" sudah ada.

- Keputusan terbuka yang perlu dijawab: KT-14 baru (nama pemain buatan siswa, usulan 2) dan cara guru mengelola nama (usulan 3). Tidak ada KT lain yang menahan JS-14. KT-09 (masa simpan yang bisa diatur) tetap untuk JS-19, dan usulan 12a memakai nilai bawaannya, 12 bulan.
- Dependensi baru: tidak ada. Web Audio, `sessionStorage`, dan `toMatchAriaSnapshot` Playwright sudah tersedia.
- Risiko:
  - Nama bebas (2a): penyaring tidak pernah lengkap, ejekan dengan kata biasa lolos, nama asli siswa ikut tersimpan, dan guru perlu mengawasi lobi. Daftar kata kasar tersimpan di repositori publik, dan karena Tailwind galeri membaca seluruh repositori, berkasnya ikut diperiksa dengan `build:pages`.
  - Suara: aturan peramban (terutama Safari iPhone) bisa menahan bunyi sampai ada ketukan; dicek manual di Test. Bunyi kejadian dibatasi sekali per detik agar tidak bertumpuk.
  - Teks per huruf yang dinyalakan memperlama waktu menjawab pemain itu, dan median waktu di statistik JS-13 sedikit naik. Bawaannya mati, dan teks bisa dilewati.
  - Protokol versi 3: tab yang terbuka saat deploy harus dimuat ulang. Di lingkungan uji tidak ada kelas sungguhan.
  - Dua tombol baru di kiri atas HUD mengurangi ruang bebas di dunia. Joystick muncul di titik sentuhan pertama di separuh kiri, jadi Specify memastikan ketukan pada tombol tidak memulai joystick.
  - Penghapusan otomatis (12a) yang keliru bisa menghapus data yang belum waktunya. Penanganannya: uji dengan jam tiruan, batas 50 ruang per malam, dan *Time Travel* D1 (7 hari di paket gratis, 30 hari di paket berbayar).
  - Galeri: setiap perubahan dicek dengan `build:pages`, dan ke-178 berkas harus identik.
- Ukuran: L, kecuali bila 2c dan 3c dipilih (M).

**Langkah pemilik proyek sesudah Build** (ditetapkan di Specify): di lingkungan uji, coba satu ronde dengan dua HP dan satu laptop: Menu dan Pengaturan, suara mati lalu dinyalakan, pemberitahuan privasi, layar identitas menurut mode nama yang dipilih, ganti nama dan keluarkan dari layar kelas, suara dan `M` di layar kelas, serta Narator Windows pada dialog kejadian.

### Tanggapan permintaan Sesi B dan C (Plan JS-14, 22 Nov 2026)

Dibaca dari ZIP `main` commit `9774512`: `naskah/STATUS.md` (22 Nov 2026) dan `Daftar_Aset.md` (versi 1.2, 21 Nov 2026).

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| C-14, C-15, dan C-16 (Sesi C) | Format, volume, dan kredit efek suara; kelompok `SUARA`; musik latar M-01 | Sudah diterapkan di Plan JS-13 (tanggapan Plan JS-13 di atas), tetapi di `Daftar_Aset.md` masih tertulis "Diajukan". JS-14 memakai `SUARA` di layar pemain, dan layar kelas mengimpor WAV langsung | Sesi C bisa mengubah statusnya menjadi Diterapkan |
| A-14 (Sesi B) | Peringatan di konsol bila satu paket memuat lebih dari 6 kejadian di satu zona | Diterima, tetapi di luar tema JS-14. Paket yang direncanakan (inti 16, lanjutan 24, dan lengkap 40) paling banyak berisi 5 kejadian per zona, jadi belum ada paket yang terkena. Saran: dikerjakan Sesi A sebagai butir kecil di JS-16 sebelum rilis, atau lebih awal bila pemilik proyek meminta | Tidak ada perubahan sekarang |
| A-13 (Sesi B) | Panduan guru satu halaman | Tetap untuk Plan JS-16. Sesudah JS-14, panduan juga menyebut Menu, suara, pemberitahuan privasi, dan mode nama yang dipilih | Tidak ada |

Berkas Sesi B dan C tidak disentuh.

### Specify JS-14 (22 Nov 2026)

Dikerjakan dalam mode ZIP dari `main` commit `9774512`, ditambah isi ZIP Gerbang 1 JS-14. Spesifikasinya [JS-14-pengaturan.md](specs/JS-14-pengaturan.md), dengan 72 butir perilaku, 27 kriteria penerimaan, dan Lampiran A (daftar kata penyaring).

- **Keputusan Gerbang 1 yang diterapkan di dokumen utama:** AGENTS versi 0.8 (bagian 5, bagian 7 butir 4, dan daftar periksa bagian 9), PRD (bagian 3, 4, JFR-01, JFR-04, JFR-06, 8.6, 13, KT-14 di bagian 20, dan 21), Design System (3.3, 3.6, 3.7, 10, 11, 12, dan 13), serta Architecture (5.1 sampai 5.3, 6.2 sampai 6.7, 7, 9, 10.2, 10.8, 10.9, 12.1, dan 12.3).
- **Keputusan penting di spesifikasi:**
  - Tombol Menu dan suara di layar identitas berada di baris kaki di kiri "Gabung", dan layar identitas mode bebas memakai penghitung "n/14" serta satu kalimat pesan, agar panelnya tidak lebih tinggi dari mode daftar (temuan maket Plan; P-5 dan P-36).
  - Penyaring memeriksa potongan kata hanya di dalam satu kata, tidak melintasi spasi, kecuali dua kata yang masing-masing paling panjang 3 huruf (P-43). "Cok" tidak masuk daftar, karena juga sapaan nama bangsawan Bali (Cokorda).
  - Sesudah lima penolakan, pemain hanya bisa memakai nama samaran, dan nama yang diganti guru diblokir lewat sidik tanpa menyimpan tulisannya (P-44 dan P-50; DRAF D-4 dan D-6).
  - "Ganti semua nama" juga mengubah ruang menjadi mode daftar untuk pemain berikutnya (P-48; D-5).
  - Layar kelas tidak pernah menulis nama lama: konfirmasinya "Keluarkan pemain ini?", dan pitanya "Nama pemain diganti." serta "Pemain dikeluarkan." (P-54).
  - Tombol "Pemain" dan pintasan `P` di layar kelas, karena lobi hanya menampilkan 40 nama dan saat bermain hanya 10 besar yang tampil (P-55).
  - Penghapusan otomatis memakai 365 hari sejak ruang dibuat, paling banyak 50 ruang per malam, dengan log audit `ruang.hapus_otomatis` dan kait uji lokal `/api/uji/pembersihan` (P-62 sampai P-65; D-8).
- **Pemeriksaan di luar repositori:** aturan P-43 dengan 146 kata Lampiran A (dibaca langsung dari spesifikasi) menolak semua bentuk samaran AC-14, meloloskan ke-260 nama samaran dan 84 nama biasa (termasuk Cok Agung, Wayan Jingga, Basuki, Pantai Kuta, Ganjar, dan Dicky), dan memakan sekitar 2,2 mikrodetik per nama di Node. Pemeriksaan potongan yang melintasi spasi menolak Wayan Jingga, Sunda Lima, dan Ian Jingga, jadi tidak dipakai.
- **DRAF yang menunggu pemilik proyek:** D-1 daftar kata penyaring, D-2 kata identitas, D-3 karakter nama, D-4 batas penolakan, D-5 Ganti semua nama mengubah mode, D-6 blokir nama yang diganti guru, D-7 cakupan teks per huruf, D-8 arti 12 bulan, dan D-9 teks yang tampil.
- **Berkas Sesi B dan C:** tidak ada permintaan baru sejak Plan JS-14 (ZIP yang sama).
- **Galeri:** `build:pages` tetap 178 berkas identik byte dengan `main`.

### Build dan Test JS-14 (22 Nov 2026)

Dikerjakan dalam mode ZIP dari `main` commit `9774512` ditambah ZIP Gerbang 1 dan 2 JS-14. Laporan: [JS-14-hasil.md](tests/JS-14-hasil.md).

- **Hasil:** semua kriteria otomatis lulus, kecuali batas kode konsol di AC-24 (+4,40 KB, batas 3 KB); keputusan pemilik proyek diminta di laporan uji, dengan saran menerima seperti AC-23 JS-09. Kode layar pemain +5,53 KB JS dan +0,45 KB CSS. `test:jejak` 1.172 uji, `test:jejak:server` 65 uji, uji ujung ke ujung semua berkas, `sim:beban` mode bebas (10 nama diganti, 50 dari 50 bot menerima semuanya, 0 putus, 0 pesan ditolak), dan `build:pages` 178 berkas identik byte.
- **Berkas baru:** `inti/nama.ts`; `server/jejak-setara/src/ruang/penyaring-nama.ts`; `pemain/pengaturan.ts`, `pemain/suara.ts`, `pemain/ketik.ts`, dan `pemain/PanelPengaturan.tsx`; `admin/kelas/suara-kelas.ts` dan `admin/kelas/KelolaNama.tsx`; enam berkas uji di `__tests__/pengaturan/`; `server/jejak-setara/uji/nama.uji-server.ts`; `e2e/jejak-setara/pengaturan.uji.ts` dan `nama.uji.ts`; serta laporan dan 15 tangkapan layar di `tests/JS-14/`.
- **Keputusan penerapan:** `Esc` yang menutup dialog tidak ikut membuka Menu (`defaultPrevented`); tombol Menu di rekap berada di akhir urutan Tab agar tautan refleksi tetap pertama; tombol suara layar kelas di kiri tombol layar penuh; menu nama hanya terbuka di panel Pemain selama panel terbuka; `GET /api/ruang/{id}` membawa mode nama awal, sedangkan halaman ruang memakai mode yang berlaku dari keadaan langsung.
- **Perbaikan di luar JS-14:** tiga uji server yang bergantung pada urutan berkas (jumlah rujukan dan kesiapan paket) kini membaca keadaan saat uji berjalan; bantuan uji server memakai `PROTOKOL_VERSI`; `EMAIL` dan `SANDI` admin uji ujung ke ujung diekspor.
- **Berkas Sesi B dan C:** tidak disentuh, dan tidak ada permintaan baru di ZIP yang sama.

### Diterima JS-14 (22 Nov 2026)

- Pemilik proyek menerima JS-14 (`Diterima: JS-14`) sesudah mencoba di lingkungan uji. Masalah awal, isian nama buatan siswa tidak muncul, ternyata karena halaman konsol belum dimuat ulang sesudah pembaruan, jadi dialog Ruang baru masih versi lama tanpa kelompok "Nama pemain" (catatan untuk Plan JS-15 dan JS-16 di atas).
- Sesudah laporan uji, `e2e/jejak-setara/nama.uji.ts` mendapat satu pemeriksaan lagi: ruang yang dibuat lewat dialog Ruang baru dengan "Nama buatan siswa" menampilkan isian "Nama pemain" di HP (P-32 sampai P-36). Uji itu lulus; permainan tidak berubah.
- Penyimpangan kode konsol AC-24 diterima dengan saran (a).
- Fitur berikutnya menurut urutan pemilik proyek: JS-15.

## Permintaan Sesi B A-14 sampai A-18 (23 Nov 2026)

Dikerjakan dalam mode ZIP dari `main` commit `ef82f70` (ZIP 22 Nov 2026), sebelum Plan JS-15, atas instruksi pemilik proyek: A-14, A-15, A-16, dan A-18 diterapkan, sedangkan A-17 menunggu aset K-32 dan K-33 Disetujui Sesi C. Permintaannya dibaca dari `naskah/STATUS.md` (22 Nov 2026) dan spesifikasi [JS-05-semai-tambahan.md](specs/JS-05-semai-tambahan.md) (Revisi 1). Berkas Sesi B dan C tidak disentuh, kecuali angka nama diri di `bank-aturan.test.ts` yang diizinkan A-15.

| Kode | Permintaan singkat | Tanggapan Sesi A | Status |
|---|---|---|---|
| A-14 | Peringatan, tanpa menolak, bila satu paket memuat lebih dari 6 kejadian di satu zona | Penyusun paket di konsol (`admin/bank/PenyusunPaket.tsx`) menampilkan peringatan langsung di bawah daftar kejadian, satu kalimat per zona, begitu kejadian zona itu lebih dari separuh titiknya (6 dari 12). Hitungannya dari fungsi murni baru `zonaPadatRuangBesar` di `inti/konten/periksa.ts`; titik dan nama zona dibaca dari `GET /api/kejadian/pilihan`. Tidak ada kode temuan baru, karena uji Sesi B di `bank-aturan.test.ts` mengunci daftar `KODE_TEMUAN` (27 kode) dan `KODE_PERINGATAN`, dan berkas itu hanya boleh diubah angka nama dirinya. Server tidak berubah: paket berisi 7–12 kejadian per zona tetap tersimpan, dan lebih dari 12 tetap ditolak `PAKET_TITIK_KURANG`. Architecture 5.4 diperbarui | Diterapkan (23 Nov 2026), lebih awal dari rencana JS-16 atas permintaan pemilik proyek |
| A-15 | "Tuli" di `NAMA_DIRI`, dan angka nama diri 15 menjadi 16 di `bank-aturan.test.ts` | Ditambahkan, dengan komentar bahwa "Tuli" adalah sebutan identitas (K-35). Situasi K-35 kini tanpa peringatan `KAPITAL_TENGAH` (diperiksa dengan uji sementara yang tidak disimpan) | Diterapkan (23 Nov 2026) |
| A-16 | Catatan semai tambahan di Architecture 10.6, dan Sesi B di "Pembagian kerja tiga sesi" | Architecture 10.6 mendapat butir semai tambahan sesuai isi permintaan (penanda `semai_tambahan_1`, syarat bank awal, semua atau tidak sama sekali, dan nama id), ditambah catatan A-18; bagian 3 menyebut `bank-tambahan-1.json` dan semai tambahan. Baris Sesi B di tabel pembagian kerja diperbarui | Diterapkan (23 Nov 2026) |
| A-17 | Kunci aset prasasti, kukang dalam kandang, dan penjual di `KUNCI_ASET_DISETUJUI` dan manifest | Saat bagian ini ditulis, `Daftar_Aset.md` dan `CREDITS.md` belum memuat ketiga aset itu. Sesudahnya Sesi C menyelesaikan aset O-52, O-53, dan N-21 (Disetujui 22 Nov 2026) dan menerapkan A-17 atas izin pemilik proyek: `manifest.ts` ditulis `build_jejak.py` (commit 409ceab), dan `npc_penjual_bawah_diam`, `obj_kandang_kukang`, serta `obj_prasasti` ditambahkan ke `KUNCI_ASET_DISETUJUI` (commit 50ea0d2), dengan `obj_prasasti_atas` di manifest sebagai lapisan atas. Commit 409ceab masuk tanpa `kunci-aset.ts`, sehingga "Jejak: uji" #105 merah sampai commit 50ea0d2. Sesi B mencatat kunci finalnya di naskah (commit e3e24a5). Diperiksa Sesi A di ZIP `main` commit `e3e24a5` | Diterapkan (oleh Sesi C, 22–23 Nov 2026) |
| A-18 | `JEJAK_SEMAI_TANPA_TAMBAHAN: "1"` di `server-lokal.mjs` | Ditambahkan di objek `env`, dengan komentar penjelas di kepala berkas; baris lain tidak berubah. Menurut `STATUS.md`, A-18 berlaku sesudah Revisi 1 disetujui; perubahan ini diterapkan atas instruksi langsung pemilik proyek, dan aman masuk lebih dulu karena `semai.mjs` di `main` belum membaca variabel itu. Uji baru di `kerangka.test.ts` memastikan variabel itu ada di server uji lokal dan tidak ada di `db:semai:lokal` maupun `jejak-uji.yml` (P-17a) | Diterapkan (23 Nov 2026) |

- **Teks final A-14** (`TEKS_KONSOL.paket.zonaPadat`, didaftarkan di uji teks `kerangka.test.ts` karena permintaan ini tidak punya spesifikasi sendiri): "Zona {zona}: {n} kejadian. Di ruang berbatas lebih dari {pemain} pemain, kejadian ke-{ke} dan seterusnya di zona ini, menurut urutan paket, tidak akan tampil." `{pemain}` diisi `BATAS.ruangBesarLebihDari` (50), dan `{ke}` diisi jumlah kejadian yang masih tampil ditambah satu. Contoh: "Zona Rumah dan gang: 7 kejadian. Di ruang berbatas lebih dari 50 pemain, kejadian ke-7 dan seterusnya di zona ini, menurut urutan paket, tidak akan tampil." Peringatan tampil dengan gaya peringatan yang sudah ada di penyunting (`js-sunting-temuan`, abu-abu), di dalam wilayah `aria-live`, dan tombol "Simpan paket" tetap aktif.
- **Uji baru:** empat uji di `__tests__/bank/aturan-bank.test.ts` (aturan separuh titik, `periksaPaketPeta` tetap sama, kecocokan dengan `saringMenurutTitik` dan `jumlahTitikRuang` server untuk ke-8 zona peta kampung, serta kalimat konsol final); satu uji di `__tests__/bank/api-bank.test.ts` (7 dan 12 kejadian per zona tersimpan, 13 ditolak); satu uji teks dan satu uji A-18 di `kerangka.test.ts`; serta satu uji ujung ke ujung di `e2e/jejak-setara/bank.uji.ts` yang menambah lima kejadian tiruan Z1 hanya di peramban (`page.route`), sehingga basis data uji tidak berubah. Tangkapan layarnya [konsol-paket-padat-1280x720.png](tests/JS-12/konsol-paket-padat-1280x720.png).
- **Hasil:** `content:check:jejak` 10 berkas, 259 uji lulus; `test:jejak` 78 berkas, 1.179 uji lulus (bertambah 7); `test:jejak:server` 11 berkas, 65 uji lulus (dijalankan dalam 4 kelompok karena batas 300 detik per perintah); `bank.uji.ts` 2 dari 2 lulus (uji JS-12 lama dan uji A-14), dan tangkapan layar JS-12 lama dikembalikan ke isi aslinya; ESLint keempat folder Jejak Setara bersih; `tsc --noEmit` seluruh repositori lulus; `build:pages` 178 berkas identik byte dengan build ZIP awal. `sim:beban` tidak diperlukan, karena protokol, inti ruang, dan kiriman ke D1 tidak berubah (AGENTS 4.4 butir 6).
- **Ukuran (gzip level 9, tiga build sebelum dan sesudah):** kode konsol +0,41 KB (JS +0,40 KB, CSS +0,01 KB). Kode layar pemain dan potongan bersama tidak berubah; `pemain-*.js` sesudah perubahan sama byte dengan salah satu hasil build ZIP awal (lihat catatan Plan JS-15 tentang nama aset kembar).
- **Berikutnya:** Sesi B bisa mengubah status A-14, A-15, A-16, dan A-18 di `STATUS.md` menjadi Diterapkan. ZIP Build semai tambahan masih menunggu A-17 dan kunci final di naskah (P-24).
- **Pembaruan (23 Nov 2026, awal Plan JS-15):** A-14, A-15, A-16, dan A-18 masuk `main` lewat commit 38985d0. A-17 diterapkan Sesi C (lihat tabel), dan kunci final K-32 serta K-33 sudah dicatat di naskah (P-24, commit e3e24a5). Di ZIP `main` commit `e3e24a5` belum ada `server/jejak-setara/seed/bank-tambahan-1.json`, jadi semai tambahan belum masuk; `STATUS.md` Sesi B masih menulis bahwa ZIP Build menunggu A-15 dan A-18, padahal keduanya sudah ada di `main`.

## JS-15 — Uji beban dan ketahanan jaringan, anggaran ukuran, perbaikan kinerja

- Status: **Selesai (24 Nov 2026)**: diterima pemilik proyek (`Diterima: JS-15`); penyimpangan 1 laporan uji (ekspor CSV ruang 100 pemain) diterima dengan saran (a). Riwayat 23 Nov 2026: direncanakan; disetujui (balasan `Setuju: JS-15`; saran setiap usulan diterima, yaitu 1a sampai 10a); spesifikasi ditulis ([JS-15-beban.md](specs/JS-15-beban.md)), menunggu `Spesifikasi disetujui: JS-15` dan jawaban D-1 sampai D-4. Pemilik proyek melaporkan Workers Paid sudah dibayar (23 Nov 2026). Langkah 3 sampai 6 di "Langkah pemilik proyek" (tanggal, peringatan anggaran, batas pakai, dan tangkapan layar) belum dikonfirmasi, dan wajib selesai sebelum Build. Spesifikasi disetujui 23 Nov 2026 (`Spesifikasi disetujui: JS-15`; D-1 sampai D-4 = a). Build selesai 23 Nov 2026 dengan D-4 a; catatan Build, termasuk usulan perbaikan spesifikasi D-5 (kiriman lobi), ada di akhir spesifikasi. D-5 dijawab pemilik proyek 23 Nov 2026: D-5 a (lobi 300 ms, kerangka penuh 3 detik, tunda lobi 320 ms). Run uji beban #1 gagal sebelum bot bergabung karena dua kesalahan `sim:beban` di jalur lingkungan uji (catatan Build), diperbaiki di ZIP perbaikan. Tangkapan layar 23 Nov 2026: peringatan anggaran 3 USD terpasang, batas pakai Workers 3 USD (rencana 5 USD), dan batas pakai Durable Objects belum dipasang. Uji beban 23 Nov 2026: `singkat` lulus; `s1` gagal karena satu bot terputus tanpa sambung ulang; D-6 a disetujui lewat push perbaikan-3. Run `s1` kedua gagal: 1006 × 1, 1008 × 3, dan 5 pesan ditolak karena jaringan tersendat; usulan D-7 (bot meniru HP termasuk sambung ulang sesudah 1008, cadangan lonjakan server 40 → 200, ambang sambung ulang 5%) disetujui lewat push perbaikan-4. Run `s1` ketiga: jaringan bot mulus, tetapi `akhiri` dari layar kelas tiruan tidak sampai karena sambungannya terputus tanpa sambung ulang (ruang SXPNN tertinggal berstatus `main`); diperbaiki di alat uji (D-8 a, perbaikan-5). Run keempat berhenti karena layar kelas ruang uji dibuka di peramban (kode 4001). Run kelima lulus 9 dari 10 ambang; kenaikan p95 pulang-pergi 58 ms (batas 50); D-9 a disetujui lewat push perbaikan-6. Batas pakai Durable Objects 5 USD terpasang (tangkapan layar 23 Nov 2026), jadi pengaman biaya lengkap: peringatan 3 USD, Workers 3 USD, Durable Objects 5 USD. `s1` lulus semua ambang. `s2` pertama gagal di sambung ulang 8% (semua 1006), 498 dari 500 `selesai`, dan kenaikan bersih 87 ms; data dan ruang utuh; rincian diagnosis ditambahkan di perbaikan-8 sebelum `s2` diulang. `s2` kedua: 300 sambung ulang yang semuanya pulih, menumpuk per mesin GitHub dan per waktu (satu mesin bersih total); pemilik proyek memilih D-10 a (23 Nov 2026): `s2` dan `s3` dinilai dengan ambang kapasitas, angka jaringan dicatat sebagai informasi. `s3` (1 × 100) dan `lokal-10x50` lulus. Test selesai 23 Nov 2026 ([JS-15-hasil.md](tests/JS-15-hasil.md)); menunggu `Diterima: JS-15` dan jawaban penyimpangan 1 (ekspor CSV ruang 100 pemain). Langkah berikutnya: pemilik proyek memasang peringatan anggaran dan batas pakai, push ZIP Build, membuat akun admin uji beban dan rahasia GitHub-nya, lalu menjalankan "Jejak: uji beban" sesuai D-2.
- Memenuhi: PRD bagian 12 (Kapasitas, Latensi, Kinerja HP, Muatan awal, Data seluler, Ketahanan, dan Biaya); Architecture 11.3, 13.1, 13.2, dan 14 (baris Jaringan dan Beban); sisa AC-20 JS-03 (10 ruang × 50 bot); serta catatan Plan JS-15 di "Catatan untuk Plan berikutnya" (tabel di akhir entri ini).
- Bergantung pada: JS-11 (Selesai 20 Nov 2026). Fitur sebelumnya di urutan Sesi A, JS-14, Selesai dan diterima 22 Nov 2026 dengan laporan Lulus (penyimpangan AC-24 diterima). Bagian jarak jauh juga menunggu Workers Paid aktif (langkah pemilik proyek di bawah).
- File yang dibuat/diubah (perkiraan, dipastikan di Specify):
  - Baru: `.github/workflows/jejak-uji-beban.yml` (usulan 1), `scripts/jejak-setara/proksi-jaringan.mjs` (usulan 5), `scripts/jejak-setara/anggaran.mjs` (usulan 6), `e2e/jejak-setara/jaringan.uji.ts`, uji unit baru di `app/jejak-setara/__tests__/` untuk ringkasan beban dan anggaran, `specs/JS-15-beban.md`, serta `tests/JS-15-hasil.md` dan tangkapan layarnya.
  - Diubah: `scripts/jejak-setara/simulasi-beban.mjs` (mode uji berbayar, bergabung bertahap, pemakaian dari API admin, ringkasan biaya, skenario); `server/jejak-setara/wrangler.jsonc` (lingkungan uji, usulan 8); `.github/workflows/jejak-uji.yml` (langkah anggaran ukuran); kode yang diperbaiki menurut usulan 7, antara lain `pemain/App.tsx`, `pemain/dunia/aset.ts`, inti ruang untuk kiriman lobi, dan konsol; `__tests__/kerangka.test.ts`; dokumen utama (PRD 12, 14, dan 21; Architecture 13, 14, dan 18; AGENTS 0, 5, 6, dan 7 butir 16); serta dokumen ini.
  - Tidak diubah: berkas Sesi B dan C, Sehari Setara, galeri, `deploy-pages.yml`, `package.json`, dan lockfile.
- Migrasi D1: tidak ada yang direncanakan. Bila perbaikan kinerja butuh indeks, migrasi `0003` hanya-maju diusulkan di Specify.
- Pesan protokol baru/berubah: tidak ada yang wajib. Usulan 4a menambah satu kolom pilihan di `ping`; bila dipilih, kecocokan antarversi ditetapkan di Specify, dan `PROTOKOL_VERSI` (kini 3) naik bila perubahan itu tidak kompatibel (AGENTS 7 butir 14).
- Aset yang dibutuhkan: tidak ada.
- Hasil percobaan risiko: bagian "Hasil percobaan risiko" di bawah.
- Usulan: bagian "Usulan" di bawah (1 sampai 10).
- Keputusan terbuka yang perlu dijawab: tidak ada KT PRD yang terbuka untuk JS-15. KT-06 (domain) tetap untuk JS-16, dan KT-12 (durasi dan jumlah kejadian bawaan) ditinjau sesudah uji coba kelas. Keputusan Gerbang 1 ini ada di usulan 1 sampai 10.
- Dependensi baru: tidak ada. Bot memakai WebSocket bawaan Node 22, proksi memakai `node:net`, dan Playwright sudah terpasang.
- Risiko: bagian "Risiko" di bawah.
- Ukuran: M, seperti backlog. Menjadi L bila usulan 9b dipilih atau bila uji beban jarak jauh menuntut perbaikan server yang besar.

### Langkah pemilik proyek: Workers Paid dan pengaman biaya

Disusun dari P-19 spesifikasi JS-22, lalu dicocokkan dengan dokumentasi Cloudflare 23 Nov 2026 (percobaan 1). Kerjakan sesudah `Setuju: JS-15`, paling lambat sebelum ZIP Build JS-15 di-push. ZIP Build langsung di-deploy ke lingkungan uji dengan `limits.cpu_ms` dan `ITERASI_SANDI` 100.000 (usulan 8), yang baru berlaku di Workers Paid; kodenya boleh ditulis lebih dulu.

1. Buka https://dash.cloudflare.com dan masuk dengan akun Cloudflare proyek.
2. Buka halaman paket Workers: menu kiri **Workers & Pages** → **Plans**, atau langsung `https://dash.cloudflare.com/?to=/:account/workers/plans`. Pilih **Workers Paid** (US$5 per bulan), lalu ikuti langkah pembayarannya dengan kartu yang bisa dipakai untuk pembayaran internasional, atau metode lain yang ditawarkan Cloudflare.
3. Catat tanggal hari itu. Kuota bulanan dan batas pakai dihitung ulang setiap tanggal itu, bukan setiap awal bulan.
4. Segera, sebelum uji apa pun: **Manage Account → Billing → Billable Usage → Create budget alert**. Isi **Alert name** `Jejak Setara 3 USD`, **Budget threshold (USD)** `3`, dan **Email recipients** email Anda, lalu klik **Save**. Peringatan anggaran hanya tersedia untuk akun berbayar, jadi langkah ini tidak bisa dikerjakan sebelum langkah 2. Urutan ini berbeda dengan P-19 JS-22 dan Architecture 13, yang menulis "sebelum" (dikoreksi di Build, usulan 10).
5. **Billing → Spend Management** → baris **Workers** → **Edit the spending limit** → isi **Monthly limit (USD)** `5` → **Save limit** → pastikan statusnya **On**. Ulangi untuk baris **Durable Objects**. Batas yang dibuat di dasbor tidak mengirim email; pemberitahuan datang dari peringatan anggaran di langkah 4.
6. Kirim kepada Sesi A tangkapan layar halaman **Spend Management** (kedua batas **On**) dan daftar **Budget alerts**, serta tanggal di langkah 3. Jangan kirim nomor kartu, token, atau sandi.
7. Buka `https://jejak-setara-uji.ruangsetara.workers.dev/api/sehat`. Bila jawabannya memuat `"ok":true`, lingkungan uji tetap berjalan sesudah pindah paket.

- **Yang harus selesai sebelum Build JS-15:** `Setuju: JS-15`, langkah 1 sampai 6 di atas, dan `Spesifikasi disetujui: JS-15`.
- **Sebelum menjalankan "Jejak: uji beban"** (sesudah ZIP Build di-push dan "Jejak: uji" hijau): buat satu akun admin khusus uji beban di konsol uji (**Akun**, peran Admin), masuk sekali untuk mengganti sandi sementaranya, lalu simpan email dan sandi barunya sebagai rahasia GitHub `JEJAK_UJI_EMAIL` dan `JEJAK_UJI_SANDI` (**Settings → Secrets and variables → Actions → New repository secret**). Akun itu harus admin, karena akun guru hanya boleh punya satu ruang aktif.
- Langkah 3 Architecture 18 (basis data produksi) tidak dikerjakan sekarang bila usulan 9a dipilih.
- Batas pakai bukan jaminan tagihan maksimum: pencatatan dan pemblokiran butuh waktu, dan pemblokiran menghentikan Worker uji (galat 1103) sampai batasnya dinaikkan atau periode berikutnya dimulai.

### Perkiraan biaya uji beban

Dihitung dari `sim:beban` lokal 1 × 50 bot di Plan ini (percobaan 5), ukuran Build JS-08 untuk 100 bot, dan harga di dokumentasi Cloudflare (halaman Pricing Workers, diperbarui 18 Nov 2026). Satu ruang dihitung aktif sekitar 18 menit (15 menit menjelajah ditambah lobi, persiapan, dan akhir) dengan 128 MB.

| Skenario (usulan 2a) | Permintaan Durable Object (pesan masuk ÷ 20) | Durasi Durable Object | Baris SQLite ruang ditulis | Baris D1 ditulis |
|---|---|---|---|---|
| Uji singkat 1 × 50 bot, 2 menit | ±2.500 | ±40 GB-detik | ±3.000 | ±700 |
| S1: 1 × 50 bot, 15 menit | ±18.100 | ±140 GB-detik | ±23.000 | ±5.000 |
| S2: 10 × 50 bot serentak, 15 menit | ±181.000 | ±1.400 GB-detik | ±230.000 | ±50.000 |
| S3: 1 × 100 bot, 15 menit | ±22.200 | ±140 GB-detik | ±41.000 | ±10.000 |
| **Jumlah satu putaran uji** | **±224.000** | **±1.700 GB-detik** | **±300.000** | **±66.000** |
| Kuota bulanan Workers Paid | 1 juta | 400.000 GB-detik | 50 juta | 50 juta |

- Worker: sekitar 1.000 permintaan (sambungan dan API) dari kuota 10 juta, dan CPU yang sangat kecil dari kuota 30 juta milidetik. Workers Logs hanya mencatat galat, jauh di bawah 20 juta catatan; tarifnya beralih ke harga Cloudflare Observability mulai 1 Desember 2026.
- Mesin GitHub: mesin standar gratis untuk repositori publik.
- **Perkiraan biaya tambahan: US$0 (Rp 0)** di luar langganan Workers Paid US$5 per bulan (±Rp 91.000 dengan kurs PRD 14, belum termasuk pajak atau biaya kartu), selama pemakaian kelas bulan itu belum menghabiskan kuota. Satu putaran uji memakai sekitar 22% kuota permintaan Durable Object sebulan, jadi bila diulang lebih dari tiga kali dalam sebulan bersama pemakaian kelas, kelebihannya ditagih.
- Kelebihan dibulatkan ke unit berikutnya: permintaan Durable Object US$0,15 per juta, baris tulis US$1,00 per juta, dan durasi US$12,50 per juta GB-detik. Dengan angka di atas, uji beban tidak mendekati batas pakai 5 USD per produk.

### Hasil percobaan risiko

Dikerjakan 23 November 2026 di luar repositori; repositori tidak diubah.

1. **Dokumentasi Cloudflare** (halaman Pricing Workers 18 Nov 2026; Spending limits and alerts dan Budget alerts 13 Nov 2026; Limits Durable Objects):
   - Workers Paid minimal US$5 per bulan per akun. Termasuk: 10 juta permintaan Worker dan 30 juta milidetik CPU; Durable Objects 1 juta permintaan dan 400.000 GB-detik; baris SQLite Durable Object dan D1 masing-masing 25 miliar dibaca dan 50 juta ditulis. Pesan WebSocket masuk ditagih 20 : 1, pesan keluar gratis.
   - Peringatan anggaran (**Manage Account → Billing → Billable Usage → Create budget alert**) hanya untuk akun bayar sesuai pemakaian.
   - Batas pakai (**Billing → Spend Management**, beta sejak 13 Nov 2026): satu batas untuk Workers dan satu untuk Durable Objects di seluruh akun, dihitung dari biaya di atas kuota. Batas yang dibuat di dasbor tidak punya penerima email, pemblokiran tidak seketika, dan batas kembali ke nol di tanggal langganan.
   - `limits.cpu_ms`: bawaan 30 detik, bisa sampai 5 menit di Workers Paid, berlaku untuk Worker dan setiap peristiwa Durable Object (permintaan, pesan WebSocket, dan alarm). Anggaran CPU Durable Object diisi ulang setiap ada pesan masuk, dan HP mengirim `ping` setiap 5 detik, jadi 1.000 ms cukup untuk putaran 100 ms; hal ini diukur di Build.
   - Perbedaan dengan dokumen utama: urutan peringatan anggaran (P-19 JS-22 dan Architecture 13 menulis sebelum Workers Paid aktif) dan email batas pakai (usulan 10).
2. **Akun Cloudflare** (dibaca lewat konektor Cloudflare di chat ini, tanpa mengubah apa pun): hanya ada Worker `jejak-setara-uji` (terakhir diubah 22 Nov 2026 pukul 18.17 UTC) dan D1 `jejak-setara-uji` (sekitar 360 KB). Worker dan D1 produksi belum ada.
3. **Ukuran build `main` commit `e3e24a5`** (gzip level 9): layar pemain saat dibuka JS 132,49 KB dan CSS 6,68 KB (anggaran kode 200 KB); konsol JS 128,73 KB dan CSS 12,44 KB, jumlah 141,17 KB (anggaran 350 KB); aset yang dirujuk kode layar pemain 382,9 KB (240 PNG 101,4 KB, 10 WAV 245,6 KB, dan huruf 36 KB; anggaran 2 MB). Kedua berkas peta JSON ikut di dalam kode pemain, jadi anggaran peta 60 KB diukur dari berkas sumbernya (usulan 6). Semua masih di bawah anggaran.
4. **Waktu muat layar pemain** (Worker lokal tanpa kompresi, Chromium 153, emulasi HP 731 × 411 dengan sentuhan, mesin 1 vCPU yang juga menjalankan server; median tiga kali; "siap" berarti isian kode ruang tampil):

   | Jaringan | CPU | Layar Kode siap | DOMContentLoaded | Gambar dunia yang sudah dimuat saat siap |
   |---|---|---|---|---|
   | 10 Mbps, 40 ms | normal | 1,01 detik | — | — |
   | Tanpa pembatas | 4× lebih lambat | 5,18 detik | 0,86 detik | 229 |
   | 3 Mbps, 150 ms | 4× lebih lambat | 3,28 detik | 2,11 detik | 25 |
   | 10 Mbps, 40 ms | 4× lebih lambat | 5,04 detik | 1,01 detik | 229 |
   | 10 Mbps, 40 ms | 6× lebih lambat | 6,18 detik | 1,17 detik | 229 |

   Kode selesai dijalankan sekitar 1 detik, tetapi `muatAsetDunia` (`pemain/App.tsx`) mulai memuat dan mengolah sekitar 229 gambar dunia bersamaan dengan render pertama. Di CPU lambat dan jaringan cepat, layar Kode baru tampil sesudah 5–6 detik, dekat atau melewati sasaran PRD 12 (siap ≤ 6 detik pada 10 Mbps). Di jaringan 3 Mbps layar itu malah lebih cepat (3,3 detik), karena baru sekitar 25 gambar yang tiba. Ini temuan kinerja terbesar Plan ini (usulan 7a butir 1). Sekitar 779 KB terunduh karena Worker lokal tidak memampatkan; Cloudflare memampatkan kode, jadi waktu unduh di lingkungan uji lebih pendek, tetapi kerja CPU-nya sama.
5. **`sim:beban` lokal 1 × 50 bot** (Worker lokal, 10 detik lobi, 90 detik menjelajah): ke-50 bot bergabung dalam 1,07 detik. Saat menjelajah: 8,01 pesan naik per pemain per detik, 2,06 MB turun per pemain per 15 menit, p95 pulang-pergi lokal 20 ms, 0% gerak jujur dikoreksi, 0 sambungan putus, dan 0 pesan ditolak. 47 bot menjawab 105 kejadian, ke-50 bot menerima `selesai`, dan 50 peserta tercatat di D1. Perkiraan sekitar 18.100 permintaan Durable Object per sesi 15 menit, sama dengan Build JS-08; penghitung pemakaian JS-22 mencatat 51 sambungan, 38.518 pesan masuk, 2.581 baris SQLite, dan 631 baris D1 untuk percobaan ini. Di lobi, bot yang terus berjalan menerima 11,85 `dunia` per detik, setara **5,88 MB per pemain per 15 menit**, sedangkan PRD 12 membatasi 3 MB per ronde (catatan Test JS-07; usulan 7a butir 2).
6. **Hal di kode yang menghalangi uji jarak jauh:** `RUANG_AKTIF_MAKS` lingkungan uji 3; pembatas `BATAS_WS` 300 sambungan per menit per alamat IP; `sim:beban --sasaran uji` menolak lebih dari 20.000 permintaan; statistik server (`/api/uji/…`) hanya ada di lokal, sedangkan di lingkungan uji pemakaian dibaca dari `GET /api/ruang/{id}` sebagai admin (JS-22); akun guru hanya boleh punya satu ruang aktif; dan `ITERASI_SANDI` lingkungan uji masih 4.000.
7. **Jaringan mesin agen:** daftar domain yang diizinkan di mesin Sesi A tidak memuat `workers.dev`, jadi Sesi A tidak bisa menjalankan bot ke lingkungan uji (usulan 1). Mesin GitHub berada di luar Indonesia, sedangkan ruang ditempatkan di Asia Pasifik (`locationHint: "apac"`), jadi pulang-pergi yang diukur dari sana bukan angka wifi sekolah (usulan 3 dan 4).
8. **Audit:** ZIP `e3e24a5` tidak memuat `docs/jejak-setara/audit/`, jadi tidak ada temuan audit untuk JS-15 (catatan "Semua Plan" dari Plan JS-13).
9. **Nama aset kembar bertukar antar-build** (catatan dari permintaan A-14 sampai A-18): pemeriksa anggaran menjumlahkan ukuran per jenis, bukan mencocokkan nama berkas (usulan 6).

### Usulan

1. **Dari mana bot uji beban jarak jauh dijalankan.**
   - (a, saran) Alur kerja baru "Jejak: uji beban" (tombol **Run workflow**) di mesin GitHub, gratis untuk repositori publik. Skenario dipilih di formulir alur kerja. Bot dibagi ke beberapa pekerjaan paralel, misalnya lima pekerjaan × dua ruang untuk S2, sehingga setiap mesin memakai alamat IP sendiri dan tidak tertahan pembatas 300 sambungan per menit; bot di satu mesin juga bergabung bertahap. Hasil setiap pekerjaan digabung di ringkasan run dan disimpan sebagai artifact JSON, yang diunduh pemilik proyek lalu dilampirkan ke chat untuk laporan uji. Alur kerja hanya berjalan ke lingkungan uji (diperiksa lewat `/api/sehat`) dan berhenti bila rahasia akun uji belum ada.
   - (b) Dari komputer pemilik proyek dengan Node: tanpa alur kerja baru, tetapi perlu memasang Node, menghabiskan sekitar 1 GB kuota internet per putaran uji, dan satu alamat IP tertahan pembatas.
   - (c) Hanya Worker lokal di mesin GitHub (saran 10b JS-03): murah dan cepat, tetapi Durable Object di Asia Pasifik, D1, dan pembatas Cloudflare tidak teruji.
2. **Skenario dan lama.**
   - (a, saran) Uji singkat 1 × 50 bot selama 2 menit untuk memeriksa alur kerja, lalu S1 1 × 50 bot, S2 10 ruang × 50 bot serentak, dan S3 1 ruang × 100 bot, masing-masing 15 menit menjelajah ditambah 3 menit lobi, dengan bot yang menjawab kejadian dan memakai skill seperti di JS-09. Ditambah `sim:beban` lokal 10 × 50 di mesin GitHub (4 vCPU) untuk menutup catatan AC-20 JS-03 tanpa biaya.
   - (b) Lima menit per skenario: lebih cepat, tetapi masalah yang muncul belakangan (antrean kiriman, alarm, memori) bisa terlewat.
   - (c) Ditambah S4 12 ruang × 50 bot sebagai cadangan kapasitas: sekitar 36.000 permintaan lebih, dan `RUANG_AKTIF_MAKS` perlu lebih tinggi.
3. **Ambang lulus uji beban jarak jauh.**
   - (a, saran) Untuk setiap skenario: 0 sambungan putus tak terduga; 0 pesan ditolak server; gerak jujur dikoreksi kurang dari 1%; semua bot menerima `selesai` dan jumlah peserta di D1 sama dengan jumlah bot; tidak ada `exceededCpu` atau galat Durable Object di Metrics; data turun ≤ 3 MB per pemain per 15 menit selama ronde; kenaikan p95 pulang-pergi saat beban dibanding saat sepi, dari mesin yang sama, paling banyak 50 ms; permintaan Durable Object per ruang dalam ±25% dari perkiraan; dan tagihan bulan itu tidak bertambah di luar langganan.
   - (b) Memakai p95 pulang-pergi mutlak ≤ 250 ms seperti PRD 12: dari mesin GitHub di luar Indonesia, angka itu ikut menghitung jarak ke Asia Pasifik, jadi bisa gagal walau server sehat.
4. **Waktu pulang-pergi di wifi sekolah** (PRD 12: p95 ≤ 250 ms).
   - (a, saran) HP menyertakan waktu pulang-pergi terakhirnya di `ping` berikutnya, server mengumpulkannya per ruang, dan bagian "Pemakaian ronde ini" di halaman detail ruang (hanya admin) menampilkan median dan p95. Uji coba kelas JS-16 lalu menghasilkan angka wifi sekolah sungguhan tanpa alat tambahan. Yang disimpan hanya angka per ruang, tanpa nama atau data pribadi.
   - (b) Diukur manual oleh pemilik proyek dengan laptop di sekolah lewat alat pengembang peramban: tanpa kode baru, tetapi hanya satu perangkat dan sulit dibaca.
   - (c) Tidak diukur di JS-15; dinilai dari rasa bermain saat uji coba kelas.
5. **Ketahanan jaringan** (PRD 12: putus sampai 2 menit tersambung lagi tanpa kehilangan skor, dan ronde tetap berjalan bila layar kelas tertutup).
   - (a, saran) Proksi WebSocket lokal kecil (`proksi-jaringan.mjs`, hanya modul bawaan Node) di antara peramban atau bot dan Worker lokal, yang bisa menambah latensi 300 ms dan jitter serta memutus sambungan selama 30 detik atau 2 menit. Uji ujung ke ujung baru (`jaringan.uji.ts`) memastikan HP tersambung kembali dengan nama dan skor yang sama, ronde berjalan saat layar kelas ditutup lalu dibuka lagi, dan `sim:beban` dengan latensi 300 ms tetap di bawah ambang koreksi. Butir manual AGENTS 9 (wifi HP dimatikan 30 detik) diulang di lingkungan uji.
   - (b) Emulasi offline Playwright saja: mudah, tetapi sambungan WebSocket yang sudah terbuka tidak selalu terputus, jadi uji bisa lulus tanpa benar-benar menguji sambung ulang.
   - (c) Manual saja.
6. **Anggaran ukuran otomatis.**
   - (a, saran) `anggaran.mjs` dijalankan sesudah `build:jejak` di "Jejak: uji" dan di Test. Skrip menghitung gzip kode layar pemain dan konsol, jumlah aset layar pemain, kedua berkas peta JSON, dan batas per jenis aset Architecture 11.3, mencetak tabelnya di ringkasan run, dan membuat run merah bila anggaran terlampaui. Ukuran dijumlahkan per jenis, bukan dicocokkan per nama berkas.
   - (b) Hanya laporan, tanpa membuat run merah.
   - (c) Tetap manual per fitur, seperti sekarang.
7. **Perbaikan kinerja yang dikerjakan.**
   - (a, saran) Tiga perbaikan yang sudah terbukti perlu, ditambah perbaikan lain hanya bila uji beban jarak jauh menunjukkannya:
     1. Layar Kode tampil lebih dulu: pemuatan gambar dunia dimulai sesudah layar Kode siap, dibatasi jumlahnya per saat, dan ditunggu saat masuk lobi. Sasaran: layar Kode siap ≤ 2 detik di CPU 4× lebih lambat dengan 10 Mbps (kini ±5 detik), diukur dengan percobaan yang sama di Test.
     2. Kiriman `dunia` di lobi dibatasi, misalnya paling sering 5 kali per detik, agar 15 menit di lobi ≤ 3 MB per pemain (kini 5,88 MB). Gerak di lobi tetap halus berkat interpolasi JS-07.
     3. Konsol: layar kelas dimuat hanya saat dibuka (impor dinamis; catatan Test JS-14), dan penanda versi yang meminta muat ulang sesudah deploy, seperti `VERSI_BERBEDA` di layar pemain (catatan uji manual JS-14).
   - (b) Hanya perbaikan 1, karena hanya itu yang menyentuh sasaran PRD secara langsung: lebih kecil, tetapi data seluler lobi dan konsol lama sesudah deploy tetap menjadi catatan JS-16.
   - (c) JS-15 hanya mengukur, dan perbaikan dikerjakan di fitur terpisah: JS-16 dan uji coba kelas berjalan dengan layar Kode yang lambat di HP kelas bawah.
8. **Pengaturan lingkungan uji sesudah Workers Paid aktif.**
   - (a, saran) Di `wrangler.jsonc` lingkungan uji: `limits.cpu_ms` 1.000 (catatan Plan JS-22), `RUANG_AKTIF_MAKS` 3 menjadi 12 (10 ruang uji beban ditambah dua untuk percobaan pemilik proyek), dan `ITERASI_SANDI` 4.000 menjadi 100.000 (catatan Plan JS-04; hash lama diperbarui saat pemiliknya masuk). Pengaman 20.000 permintaan di `sim:beban` diganti perkiraan biaya yang dicetak lebih dulu, batas 400.000 permintaan per run, dan pilihan `--saya-paham-biaya`. AGENTS 7 butir 16 (paket gratis) diganti aturan paket berbayar: uji beban jarak jauh hanya lewat "Jejak: uji beban" dan hanya atas perintah pemilik proyek. CPU cron harian dan ekspor CSV 64 kejadian diukur di lingkungan uji terhadap batas 1.000 ms.
   - (b) `limits.cpu_ms` 5.000: lebih lega untuk cron dan ekspor besar, tetapi kode yang berputar tanpa henti bisa memakai CPU lima kali lebih lama sebelum dihentikan.
   - (c) `RUANG_AKTIF_MAKS` tetap 3, dan skenario 10 ruang dijalankan bergiliran: tidak setara dengan 10 ruang serentak (PRD 12).
9. **Lingkungan produksi.** Spesifikasi JS-22 menaruh "Worker produksi dan alur kerja produksinya" di JS-15, sedangkan catatan Plan JS-16 (isi bank dan admin awal produksi) dan AGENTS 4.5 mengaitkannya dengan rilis.
   - (a, saran) Produksi dikerjakan di JS-16 bersama rilis 1.0: `env.produksi` di `wrangler.jsonc`, langkah 3 Architecture 18 (D1 produksi), `jejak-produksi.yml` yang menolak berjalan saat ada ruang produksi aktif, semai produksi (A-5), pilihan produksi di "Jejak: admin awal" dan "Jejak: hentikan", serta `limits.cpu_ms` produksi. JS-15 tidak membutuhkannya, karena uji beban berjalan di lingkungan uji. Tabel Architecture 18 diubah: langkah 3 menjadi "sebelum Build JS-16".
   - (b) Di JS-15, seperti tertulis di JS-22: produksi siap lebih awal, tetapi JS-15 menjadi L, dan pemilik proyek menyiapkan basis data produksi sekarang.
10. **Koreksi dokumen dari pemeriksaan dokumentasi Cloudflare.**
    - (a, saran) Di Build: Architecture 13 dan 18 serta laporan JS-15 mencatat urutan baru (Workers Paid, lalu peringatan anggaran dan batas pakai di hari yang sama), batas pakai tanpa email, kembali ke nol di tanggal langganan, pembulatan kelebihan, tarif Workers Logs mulai 1 Desember 2026, dan biaya hasil uji beban. PRD 14 dan 21 serta AGENTS 0 dan 5 mencatat tanggal Workers Paid aktif.
    - (b) Dicatat di laporan JS-15 saja, tanpa mengubah dokumen utama.

### Risiko

1. **Tagihan.** Bug yang memutar alarm atau sambungan bisa menambah biaya. Penanganannya: pengaman JS-22 (anggaran alarm, berhenti paksa, dan "Jejak: hentikan"), batas pakai 5 USD per produk, peringatan 3 USD, `RUANG_AKTIF_MAKS`, dan batas permintaan per run (usulan 8a). Batas pakai masih beta dan tidak seketika.
2. **Pemblokiran oleh batas pakai.** Batas yang tercapai memblokir Worker uji (galat 1103) sampai batasnya dinaikkan atau periode berikutnya dimulai. Menurut perkiraan di atas, uji beban tidak mendekatinya.
3. **Pulang-pergi dari luar Indonesia** (usulan 3 dan 4).
4. **Pembatas laju Cloudflare** dihitung per lokasi dan tidak persis. Bergabung bertahap dan beberapa mesin mengurangi risikonya.
5. **Batas lunak Durable Object** sekitar 1.000 permintaan per detik per objek. Ruang 100 pemain sekitar 500–740 pesan per detik (Architecture 13.4), jadi S3 menguji batas ini.
6. **Data uji di D1 uji.** Ruang uji beban berstatus ruang uji, sehingga tidak masuk statistik, dan alur kerja menghapus datanya lewat API admin sesudah selesai.
7. **Mesin agen 1 vCPU.** Angka waktu muat di atas mencakup server yang berjalan di vCPU yang sama dan halaman tanpa kompresi. Test mengulanginya dengan cara yang sama untuk sebelum dan sesudah, dan pemeriksaan manual ≥ 30 fps di HP Android kelas bawah tetap dilakukan saat uji coba kelas.
8. **Galeri.** Setiap ZIP dicek dengan `build:pages`, dan ke-178 berkas harus identik.

### Tanggapan permintaan Sesi B dan C (Plan JS-15, 23 Nov 2026)

Dibaca dari ZIP `main` commit `e3e24a5`: `naskah/STATUS.md` (23 Nov 2026) dan `Daftar_Aset.md` (versi 1.3, 23 Nov 2026).

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| A-17 (Sesi B) dan C-17 (Sesi C) | Kunci aset K-32 dan K-33 | Sudah diterapkan Sesi C atas izin pemilik proyek (commit 409ceab dan 50ea0d2) | Status A-17 di bagian "Permintaan Sesi B A-14 sampai A-18" menjadi Diterapkan |
| C-18 (Sesi C) | Baris `atas_tambahan.py` di tabel "Kit gambar" Design System 14 | Diterapkan di ZIP Gerbang 1 ini, termasuk penjual kukang N-21 di baris `atas_tokoh.py` | Design System 14; Sesi C bisa mengubah statusnya menjadi Diterapkan |
| A-15 dan A-18 (Sesi B) | "Tuli" dan variabel server uji lokal | Sudah ada di `main` sejak commit 38985d0, padahal `STATUS.md` masih menulis bahwa ZIP Build semai tambahan menunggu keduanya | Tidak ada; pemilik proyek mengabari Sesi B |

Tidak ada permintaan baru (A-19 atau C-19). Berkas Sesi B dan C tidak disentuh.

### Catatan Plan JS-15 yang ditanggapi

| Catatan di "Catatan untuk Plan berikutnya" | Tanggapan |
|---|---|
| Aktifkan paket berbayar, lalu `sim:beban` penuh di lingkungan uji | Langkah pemilik proyek; usulan 1 sampai 3 |
| Ulangi 10 ruang × 50 bot di mesin yang lebih kuat atau mesin GitHub (AC-20 JS-03) | Usulan 1 dan 2: lokal di mesin GitHub dan jarak jauh |
| `dunia` lobi 12–15 per detik, 5–6 MB per pemain per 15 menit (Test JS-07) | Diukur ulang 5,88 MB (percobaan 5); usulan 7a butir 2 |
| Baris tulis SQLite ruang per sesi (Test JS-08) | Diukur sekitar 23.000 per sesi 50 pemain; masuk perkiraan biaya |
| Uji ≥ 30 fps di HP Android kelas bawah | Tetap manual saat uji coba kelas (JS-16); ambang otomatis JS-08 dijalankan lagi di Test |
| `ITERASI_SANDI` 100.000 sesudah paket berbayar (Plan JS-04) | Usulan 8a |
| `limits.cpu_ms` 1.000, Spend Management, dan pilihan produksi "Jejak: hentikan" (Plan JS-22) | Langkah pemilik proyek, usulan 8a, dan usulan 9 |
| Ekspor CSV 100 pemain × 64 kejadian sekitar 18 ms CPU (Build JS-11) | Diukur di lingkungan uji terhadap batas 1.000 ms (usulan 8a) |
| Kueri riwayat bila usulan 11b JS-13 dipilih | Tidak berlaku: kuerinya sudah diperbaiki di JS-13 |
| Kode konsol +4,40 KB dan impor dinamis layar kelas (Test JS-14) | Usulan 7a butir 3 |
| Penanda versi konsol sesudah deploy (uji manual JS-14) | Usulan 7a butir 3 |
| Nama aset kembar bertukar antar-build (permintaan A-14 sampai A-18) | Usulan 6a |

### Diterima JS-15 (24 Nov 2026)

- Pemilik proyek menerima JS-15 (`Diterima: JS-15`) sesudah uji beban jarak jauh di lingkungan uji Cloudflare (Workers Paid sejak 23 Nov 2026) dan laporan [JS-15-hasil.md](tests/JS-15-hasil.md).
- Penyimpangan 1 (ekspor CSV ruang 100 pemain tidak dijalankan di lingkungan uji) diterima dengan saran (a): diperiksa saat uji coba kelas dengan mengunduh CSV dari halaman Hasil (catatan Plan JS-16 di atas).
- Keputusan selama Build dan Test: D-5 a (lobi 300 ms), D-6 a (bot menyambung ulang seperti HP), D-7 a (cadangan lonjakan server 200), D-9 a (kenaikan pulang-pergi bersih), dan D-10 a (`s2` dan `s3` dinilai dengan ambang kapasitas).
- Acuan pemilik proyek untuk uji satu ruang dengan banyak pemain: sampai 50 pemain lulus semua ambang; sampai 100 pemain (batas aplikasi) lulus ambang kapasitas.
- Fitur berikutnya menurut urutan pemilik proyek: JS-16.

## JS-16 — Tautan dari galeri, panduan guru satu halaman, uji coba kelas, rilis 1.0

- Status: **Disetujui (24 Nov 2026)** dengan `Setuju: JS-16, 8d`: semua saran (a), kecuali usulan 8 = d (VT323 untuk kedua token, tinggi huruf kapital disamakan), beserta `Izinkan dependensi: @fontsource/vt323 5.3.0` untuk JS-16b. JS-16a: spesifikasi [JS-16a-produksi.md](specs/JS-16a-produksi.md) disetujui 24 Nov 2026 (`Spesifikasi disetujui: JS-16a`, D-1 sampai D-4 = a), lalu **Diuji (24 Nov 2026)**: laporan [JS-16a-hasil.md](tests/JS-16a-hasil.md), lulus; **diterima 25 Nov 2026** (`Diterima: JS-16a`; penyimpangan 1 dan 2 dengan saran a). Produksi v0.9 terpasang 24 Nov 2026. JS-16b dan JS-16c mendapat Plan lanjutan saat dimulai. Cakupan rilis 1.0 ditetapkan pemilik proyek di awal Plan (24 Nov 2026): (1) kode QR di layar kelas dan kode masuk ulang (JS-17; JFR-03 dan JFR-07) masuk 1.0; (2) domain sendiri (KT-06) belum, produksi memakai `workers.dev` dulu; (3) huruf Jejak Setara diganti Jersey 10, dan nama huruf menjadi satu pengaturan pusat (`--js-huruf-judul` dan `--js-huruf-teks`), tanpa mengubah Sehari Setara; (4) tautan dari galeri dan dari layar judul Sehari Setara (KT-08): ya. Plan dikerjakan dalam mode ZIP dari ZIP `main` 24 Nov 2026, sesudah `Diterima: JS-15`. Pembaruan 24 Nov 2026 (pertanyaan pemilik proyek di Gerbang 1): VT323 diukur dengan cara yang sama (percobaan 1 sampai 4) dan ditambahkan sebagai usulan 8d.
- Memenuhi: KT-06 dan KT-08 (jawaban pemilik proyek di atas); PRD 16 (panduan guru satu halaman; ukuran keberhasilan diukur di uji coba kelas), 17 (rilis 1.0, kini termasuk JFR-03 dan JFR-07), 19 (M4 dan M5), dan 20; Architecture 4.4, 4.5, 15, 16, dan 18 (langkah 3, langkah 9 untuk produksi, dan langkah 10); AGENTS 4.5 dan daftar periksa manual bagian 9; Permintaan A-13 Sesi B; serta catatan Plan JS-16 (tabel di akhir entri).
- Bergantung pada: JS-13, JS-14, dan JS-15, ketiganya Selesai dan diterima pemilik proyek (JS-15 pada 24 Nov 2026; penyimpangan 1 diterima dengan saran a). Semai tambahan Sesi B Selesai 23 Nov 2026. JS-16a juga menunggu D1 produksi dari pemilik proyek (langkah 1–2 di bawah).
- File yang dibuat/diubah (perkiraan, dipastikan di Specify setiap bagian):
  - **JS-16a (produksi).** Baru: `.github/workflows/jejak-produksi.yml`, `specs/JS-16a-produksi.md`, `tests/JS-16a-hasil.md`, dan `rilis/v0.9.md` (usulan 2). Diubah: `server/jejak-setara/wrangler.jsonc` (`env.produksi`, usulan 4), `jejak-admin-awal.yml` dan `jejak-hentikan.yml` (pilihan produksi, usulan 5), `jejak-uji.yml` (pemeriksaan tipe, usulan 7), `__tests__/kerangka.test.ts`, Architecture 4.2, 4.4, 4.5, 15, dan 18, AGENTS 4.5 dan 12.4, PRD 20 dan 21, serta dokumen ini. Kode Worker dan halaman tidak direncanakan berubah.
  - **JS-16b (tampilan).** Huruf: `web/jejak-setara/main.tsx` dan `admin/main.tsx`, `styles/jejak.css` (sekitar 50 baris bernama huruf), `styles/kelas.css` (26 baris), `pemain/LayarDunia.tsx` (label nama di kanvas), kalimat kredit di `teks.ts` dan `teks-konsol.ts`, uji yang memeriksa nama huruf (`kerangka.test.ts`, `e2e/jejak-setara/kerangka.uji.ts`, `konsol.uji.ts`), serta `package.json` dan `pnpm-lock.yaml` dengan izin. QR: modul pembuat QR (usulan 9) dan lobi layar kelas di `admin/kelas/`. Kode masuk ulang: `inti/protokol.ts` dan `protokol-kelas.ts`, inti ruang dan `RuangJejak`, rute `kelola`, halaman detail ruang, layar gabung, teks, serta uji unit, server, dan ujung ke ujung. Tombol lobi 48 px (usulan 15). Dokumen: Design System 0, 3.3, 3.6, 3.7, 5, 10, dan 15; Architecture 1, 6, 7, dan 10; PRD 7, 17, dan 21; backlog.
  - **JS-16c (panduan, tautan, uji coba, rilis).** Panduan guru (usulan 12); tautan di `app/page.tsx` dan `app/sehari-setara/ui/Title.tsx` dengan satu konstanta alamat, beserta ujinya (usulan 11); `docs/sehari-setara/Architecture.md` bagian 11, `docs/sehari-setara/PLAN.md`, `AGENTS.md` akar butir 4, dan AGENTS Jejak butir 12 (dengan izin); `tests/JS-16c-hasil.md` dengan hasil uji coba kelas; dan `rilis/v1.0.md`.
  - Tidak diubah: `docs/jejak-setara/naskah/`, `server/jejak-setara/seed/`, berkas Sesi C, dan `deploy-pages.yml`.
- Migrasi D1: tidak ada. D1 produksi memakai `0001` dan `0002` yang sudah ada. Kode masuk ulang disimpan di SQLite ruang, bukan D1.
- Pesan protokol baru/berubah: JS-16a tidak ada. JS-16b: kode masuk ulang (usulan 10). Skema `kode_masuk_ulang` sudah ada di `protokol-kelas.ts`, tetapi inti ruang mengabaikannya (cabang bawaan di `inti-ruang.ts`). Bentuk akhirnya ditetapkan di Specify, dan `PROTOKOL_VERSI` naik ke 5 bila perubahannya tidak kompatibel (AGENTS 7 butir 14). `sim:beban` wajib di Test JS-16b.
- Aset yang dibutuhkan: tidak ada aset gambar atau suara baru. Huruf berasal dari paket `@fontsource`, dan kode QR digambar saat tampil. Bila perlu ikon, Specify memakai ikon Disetujui yang ada atau meminta Sesi C.
- Hasil percobaan risiko: bagian "Hasil percobaan risiko" di bawah.
- Usulan: bagian "Usulan" di bawah (1 sampai 15).
- Keputusan terbuka yang perlu dijawab: KT-06 dan KT-08 sudah dijawab di awal Plan, dan dicatat di PRD 20 dan 21 sesudah gerbang ini. KT-07 (pembuat QR) di usulan 9. KT-12 (durasi bawaan dan jumlah kejadian) tetap terbuka sampai sesudah uji coba kelas (usulan 13).
- Dependensi baru: untuk JS-16b, `@fontsource/jersey-10` 5.3.0 bila usulan 8a, 8b, atau 8c dipilih (`Izinkan dependensi: @fontsource/jersey-10 5.3.0`), atau `@fontsource/vt323` 5.3.0 bila usulan 8d dipilih (`Izinkan dependensi: @fontsource/vt323 5.3.0`). Pustaka QR hanya bila usulan 9b atau 9c dipilih.
- Risiko: bagian "Risiko" di bawah.
- Ukuran: L secara keseluruhan (backlog menulis S, sebelum QR, kode masuk ulang, huruf, dan produksi masuk): JS-16a M, JS-16b L, JS-16c M.

### Pemeriksaan awal (24 Nov 2026)

- ZIP sesuai keadaan yang disebut pemilik proyek: tabel status mencatat JS-01 sampai JS-15 dan JS-22 Selesai, entri JS-15 memuat "Diterima JS-15 (24 Nov 2026)", dan `naskah/STATUS.md` mencatat semai tambahan Selesai.
- Folder `docs/jejak-setara/audit/` tidak ada, jadi tidak ada temuan audit untuk JS-16 (catatan "Semua Plan" dari Plan JS-13).
- `install --frozen-lockfile` berhasil dalam 27 detik, dan `build:pages` dasar menghasilkan 178 berkas.
- Akun Cloudflare dibaca lewat konektor di chat ini tanpa mengubah apa pun: hanya ada Worker `jejak-setara-uji` (diubah terakhir 23 Nov 2026) dan D1 `jejak-setara-uji` (sekitar 0,9 MB). Worker dan D1 produksi belum ada.

### Hasil percobaan risiko

Dikerjakan 24 November 2026 di luar repositori; repositori tidak diubah selain entri ini.

1. **Ukuran huruf.** Diukur dari berkas huruf dengan fontTools (satuan em = ukuran huruf CSS):

   | Huruf | Tinggi huruf kapital | Tinggi-x | Lebar kalimat contoh (70 karakter) |
   |---|---|---|---|
   | Press Start 2P | 1,000 em | 0,750 em | 70,0 em |
   | Pixelify Sans | 0,700 em | 0,450 em | 37,5 em |
   | Jersey 10 | 0,536 em | 0,429 em | 26,0 em |
   | VT323 | 0,560 em | 0,400 em | 28,0 em |

   Pada angka ukuran yang sama, judul dan angka Jersey 10 hanya sekitar separuh tinggi Press Start 2P, dan teksnya lebih pendek serta sekitar 30% lebih sempit daripada Pixelify Sans. Jersey 10 tersusun dari piksel huruf berukuran 75/1400 em (huruf kapital 10 piksel), jadi tajam sempurna hanya pada kelipatan sekitar 18,67 px CSS; di ukuran teks huruf itu dihaluskan peramban, seperti Pixelify Sans sekarang, yang juga tidak mengikuti kisi piksel. VT323 berlebar tetap (setiap karakter 0,4 em), dan juga perlu diperbesar agar setara. Tebal garis tegak huruf H dibanding tinggi huruf kapitalnya: Press Start 2P 0,29, Jersey 10 0,20, Pixelify Sans 0,16, dan VT323 0,15. Jadi VT323 sama tipisnya dengan teks sekarang, tetapi sekitar separuh ketebalan judul dan angka sekarang.
2. **Kelengkapan karakter.** Korpus 90 karakter unik dari `teks.ts`, `teks-konsol.ts`, `bank-awal.json`, `bank-tambahan-1.json`, dan isi `content:` di CSS. Jersey 10 dan VT323 tidak punya ← ↓ ≤ ▶ ◀ ✓. Pixelify Sans juga tidak punya keenamnya, dan Press Start 2P tidak punya ← ≤ ▶ ◀ ✓ serta tanda minus. Karakter itu sekarang pun tampil dengan huruf cadangan, jadi kedua huruf baru tidak menambah kekurangan. Keduanya punya tanda minus, sehingga aturan "tanpa tanda minus" Press Start 2P (Design System 5) bisa dilepas.
3. **Paket huruf.** `@fontsource/jersey-10` 5.3.0, terbit 19 Juli 2026, lisensi SIL OFL 1.1, hak cipta 2023 The Soft Type Project Authors, kategori huruf "display", satu ketebalan (400), subset latin dan latin-ext. Berkas latin woff2 13,3 KB (Press Start 2P 7,7 KB, Pixelify Sans 12,5 KB). `@fontsource/vt323` 5.3.0: terbit 19 Juli 2026, lisensi SIL OFL 1.1, hak cipta 2011 The VT323 Project Authors, kategori huruf berlebar tetap (*monospace*), satu ketebalan (400), subset latin, latin-ext, dan vietnamese, dengan berkas latin woff2 17,9 KB.
4. **Maket di empat ukuran layar** (HP 731 × 411 dengan rasio piksel 2, laptop 1280 × 720, layar kelas 1024 × 768 dan 1920 × 1080; Chromium 1243; ukuran huruf Design System 5; isi K-13): dialog Langkah 1, bilah atas, dan lobi layar kelas dengan kode QR. Tujuh varian; v2 dan vb ditambahkan sesudah pertanyaan pemilik proyek tentang VT323:
   - **Sekarang** (Press Start 2P dan Pixelify Sans).
   - **a0** Jersey 10 untuk keduanya dengan angka ukuran sama: judul, angka HUD, dan kode ruang tampak sekitar separuh tinggi semula.
   - **a** Jersey 10 untuk keduanya, judul disamakan tinggi kapitalnya (`font-size-adjust: cap-height 1`) dan teks disamakan tinggi-x-nya (`ex-height 0.45`): judul pas, teks masih tampak lebih kecil dari Pixelify Sans.
   - **a2** Jersey 10 untuk keduanya, judul `cap-height 1` dan teks `cap-height 0.7` (tinggi huruf kapital sama dengan huruf lama): judul, angka, dan teks setinggi semula; teks tampak lebih tebal dan sedikit lebih sempit.
   - **b** Jersey 10 hanya untuk judul dan angka (`cap-height 1`), teks tetap Pixelify Sans.
   - **v2** VT323 untuk keduanya, judul `cap-height 1` dan teks `cap-height 0.7`: tingginya setara a2, tetapi garisnya setipis teks sekarang, dan karena lebarnya tetap, huruf i dan l bercelah lebar sehingga jarak dalam kata tampak tidak rata. Kode ruang dan angka di proyektor tampak jauh lebih ringan daripada sekarang dan daripada Jersey 10.
   - **vb** VT323 hanya untuk judul dan angka (`cap-height 1`), teks tetap Pixelify Sans.

   Tidak ada luapan di keempat ukuran untuk semua varian. Situasi K-13 di laptop 4 baris dengan Pixelify Sans dan 3 baris dengan Jersey 10 (a0, a, a2) maupun VT323 (v2). Ke-15 nama samaran di lobi tidak terpotong di kedua ukuran layar kelas. Tangkapan layar maket diserahkan di balasan Gerbang 1 dan tidak disimpan di repositori (AGENTS 4.1).
5. **Kode QR.** Tautan produksi `https://jejak-setara.ruangsetara.workers.dev/?kode=K7MPA` (56 karakter) menjadi QR versi 4: 33 modul, 41 dengan zona tenang, pada koreksi galat M. Kotak 36u di lobi selebar 207 px di 1024 × 768 (5 px per modul) dan 389 px di 1920 × 1080 (9,5 px per modul). Ukuran pustaka (minify lalu gzip level 9, hanya fungsi membuat dan menggambar): `qrcode-generator` 2.0.4 7,7 KB; `uqr` 0.1.3 4,0 KB; `lean-qr` 2.7.4 3,8 KB. Ketiganya berlisensi MIT dan menghasilkan matriks 33 modul. Kode sendiri diperkirakan setara `lean-qr`. Layar kelas dimuat terpisah (7,94 KB) dan kode konsol awal 135,54 KB dari anggaran 350 KB, jadi semua pilihan muat. Bila gambar proyektor selebar sekitar 2 m, kotak QR sekitar 40 cm; kebiasaan umum memindai sampai sekitar sepuluh kali lebar kode, jadi dari bangku belakang (8 m) siswa perlu mendekat atau QR diperbesar (usulan 9). Jarak sebenarnya diukur saat uji coba kelas.
6. **Produksi di kode dan alur kerja.** `wrangler.jsonc` hanya punya `env.uji`. "Jejak: hentikan" menyusun alamat `jejak-setara-{lingkungan}.{subdomain}.workers.dev`, sehingga produksi (`jejak-setara`, tanpa akhiran) perlu cabang sendiri; "Jejak: admin awal" hanya mengenal lingkungan uji. Keduanya membaca variabel `JEJAK_ALAMAT_UJI` bila ada, jadi pola yang sama dipakai untuk produksi. `/api/sehat` menjawab `ok`, `protokol`, `lingkungan`, dan `darurat`. Status ruang di D1 diperbarui lewat antrean kiriman (`UBAH_RUANG` di `db/ruang.ts`), yang dikirim paling lambat sekitar 30 detik selama antrean berisi; ini dasar usulan 3a.
7. **Isi bank produksi.** Semai (`semai.mjs --jalankan -- --remote --env produksi`) menulis bank awal lalu bank tambahan sekali per basis data: 43 rujukan berstatus belum, 40 kejadian Siap tinjau, dan 3 paket (laporan semai tambahan, basis data A). Verifikasi dan penerbitan di lingkungan uji tidak ikut pindah.
8. **Tautan galeri dan layar judul.** Titik galeri ada di `app/page.tsx`: tombol "Main Sehari Setara" di galeri ke-6 dan tautan di menu Daftar materi. `Title.tsx` punya empat kontrol di pita tombol (Mulai, Cara bermain, Tentang, Kembali ke galeri), yang lebarnya diukur F-10 dan F-11 untuk empat tombol (129,9–131,3u). `e2e/judul-pengaturan-prolog.spec.ts` memeriksa urutan kontrol (kontrol keempat berisi `href="../"`) dan mencatat permintaan ke luar situs. Tautan biasa tidak meminta apa pun sebelum diklik, tetapi uji urutan kontrol ikut berubah bila ada tombol kelima.
9. **Kuota dan biaya.** JS-15 memakai sekitar 57% kuota permintaan Durable Object periode 23 Nov–22 Des 2026. Satu sesi 50 pemain sekitar 21.500 permintaan (`s1`), jadi sisa kuota cukup untuk sekitar 20 sesi seukuran itu sebelum kelebihan ditagih (US$0,15 per juta). Batas pakai Workers 3 USD dan Durable Objects 5 USD berlaku untuk semua Worker di akun, termasuk produksi.
10. **Dokumentasi Cloudflare** (halaman "Get started" D1, dibaca 24 Nov 2026): basis data dibuat di halaman **D1 SQL database** dengan **Create Database**, diberi nama, dan boleh diberi petunjuk lokasi. Ini dipakai di langkah pemilik proyek di bawah.
11. **Galeri.** `build:pages` sesudah entri ini: 178 berkas identik byte dengan build dasar.

### Usulan

1. **Pemecahan dan urutan.**
   - (a, saran) Tiga bagian berurutan, masing-masing dengan Specify, Build, dan Test sendiri: **JS-16a** lingkungan produksi; **JS-16b** huruf Jersey 10, kode QR, dan kode masuk ulang; **JS-16c** panduan guru, tautan galeri dan layar judul Sehari Setara, uji coba kelas, dan rilis 1.0. Produksi didahulukan karena penyiapan dan verifikasi di konsol produksi (sekitar 2–2¾ jam waktu pemilik proyek) bisa berjalan selagi JS-16b dibangun. Perubahan tampilan disatukan di JS-16b agar tangkapan layar dan panduan guru dibuat sekali. Tautan galeri menjadi bagian terakhir, karena galeri terbit otomatis ke GitHub Pages begitu di-push. Gerbang 1 ini menyetujui pemecahan, urutan, dan rencana rinci JS-16a; JS-16b dan JS-16c mendapat Plan lanjutan singkat saat dimulai (AGENTS 4.1: satu fitur sekali rencana), dengan percobaan di entri ini sebagai dasar. Baris JS-17 di backlog 1.1 dicoret dengan catatan "dikerjakan di JS-16b".
   - (b) Urutan usulan pemilik proyek: QR dan huruf, lalu produksi dan panduan guru, lalu uji coba kelas dan rilis. Sama banyak pekerjaannya, tetapi verifikasi di produksi baru bisa mulai sesudah bagian kedua.
   - (c) Satu JS-16 besar: satu gerbang untuk produksi, protokol, huruf, dan galeri sekaligus, terlalu luas untuk diuji dan dinilai.
2. **Rilis bertahap.**
   - (a, saran) `rilis/v0.9.md` sesudah JS-16a: produksi memakai kode yang sama dengan lingkungan uji saat itu, hanya untuk admin awal, verifikasi rujukan, dan penerbitan; belum ada kelas dan belum ada tautan galeri. `rilis/v1.0.md` sesudah JS-16b dan panduan guru: produksi yang dipakai uji coba kelas. Tautan galeri dan layar judul di-push sesudah uji coba kelas lulus. Perbaikan sesudah uji coba memakai nomor ketiga (misalnya `v1.0.1`), dan AGENTS 4.5 serta templat 12.4 ditambah satu kalimat tentang nomor itu.
   - (b) Satu rilis v1.0 sesudah JS-16b: verifikasi di produksi menunggu sampai itu.
   - (c) Uji coba kelas di lingkungan uji, lalu rilis: hasil kelas sungguhan masuk D1 uji, dan lingkungan uji berubah setiap kali ada push.
3. **Alur kerja produksi dan ruang yang sedang berjalan** (AGENTS 4.5 butir 4).
   - (a, saran) Sebelum deploy, alur kerja membaca D1 produksi lewat `wrangler d1 execute --remote` dengan token yang sudah ada, dan berhenti bila ada ruang yang belum `ditutup`, termasuk lobi dan ruang uji, karena versi Worker baru juga menyambungkan ulang ruang di lobi. Masukan `abaikan_ruang_aktif` (bawaan tidak) untuk perbaikan darurat, dengan peringatan di ringkasan run. Tanpa rute API baru dan tanpa sandi admin di GitHub.
   - (b) `/api/sehat` menambah jumlah ruang aktif: sederhana, tetapi siapa pun bisa melihat berapa kelas sedang bermain.
   - (c) Alur kerja masuk sebagai admin lewat API: perlu sandi admin produksi di rahasia GitHub.
4. **Konfigurasi produksi.**
   - (a, saran) `env.produksi` sama dengan `env.uji`, kecuali nama Worker `jejak-setara`, D1 `jejak-setara`, `LINGKUNGAN` `produksi`, `RUANG_AKTIF_MAKS` 20 (Architecture 4.5), dan `namespace_id` pembatas sendiri. Jadi `ITERASI_SANDI` 100.000, `limits.cpu_ms` 1.000, `BATAS_MASUK` 10 per menit, `BATAS_PUBLIK` dan `BATAS_WS` 300 per menit, pemicu harian 03.00 WITA, dan Workers Logs hanya untuk galat. Database ID diisi dari kiriman pemilik proyek; selama masih tanda isian, deploy produksi berhenti dengan pesan yang jelas. Alamat produksi: `https://jejak-setara.ruangsetara.workers.dev`.
   - (b) Sama dengan (a), tetapi `RUANG_AKTIF_MAKS` 10 sampai sesudah uji coba kelas.
5. **Admin awal, hentikan, dan rahasia produksi.**
   - (a, saran) "Jejak: admin awal" dan "Jejak: hentikan" mendapat pilihan lingkungan `uji` dan `produksi` (bawaan `uji`), dengan alamat produksi `jejak-setara.{subdomain}.workers.dev`, atau variabel `JEJAK_ALAMAT_PRODUKSI` bila kelak ada domain. Rahasia GitHub tetap `JEJAK_ADMIN_EMAIL` dan `JEJAK_ADMIN_SANDI_SEMENTARA`; pemilik proyek mengganti isi sandi sementara sebelum run produksi, dan sandi itu wajib diganti saat masuk pertama. Langkah "Siapkan kunci Worker" (`KUNCI_SANDI`, `KUNCI_IP`, `KUNCI_TIKET`) ikut ke job produksi dengan nilai acak sendiri. Setiap `actions/setup-node@v5` memakai `package-manager-cache: false`.
   - (b) Rahasia khusus produksi (`JEJAK_ADMIN_EMAIL_PRODUKSI` dan `JEJAK_ADMIN_SANDI_SEMENTARA_PRODUKSI`): lebih terpisah, tetapi menambah dua rahasia.
6. **Isi bank produksi** (catatan Plan JS-16 dari Specify JS-11; Permintaan A-5 butir 3).
   - (a, saran) Deploy produksi menjalankan migrasi lalu semai seperti lingkungan uji: bank awal dan bank tambahan. Verifikasi dan penerbitan diulang di konsol produksi oleh akun Peninjau (bagian "Verifikasi rujukan dan penerbitan di konsol produksi"), sesuai AGENTS 7 butir 7 dan Architecture 10.6.
   - (b) Hanya bank awal (`JEJAK_SEMAI_TANPA_TAMBAHAN=1` di job produksi): lebih sedikit yang diverifikasi, dan bank tambahan disemai kemudian dengan melepas variabel itu.
   - (c, tidak disarankan) Menyalin tabel D1 uji ke produksi: menulis status terverifikasi lewat skrip, yang dilarang, dan nama pemverifikasi menunjuk akun yang tidak ada di produksi.
7. **Pemeriksaan tipe di "Jejak: uji"** (catatan Test JS-15).
   - (a, saran) Langkah `tsc --noEmit` sesudah `test:jejak`, karena satu kesalahan tipe di JS-15 lolos sampai Test. Dua uji ujung ke ujung yang peka beban mesin tetap dijalankan terpisah di Test.
   - (b) Tidak ditambah.
8. **Huruf Jersey 10 dan token pusat** (JS-16b).
   - (a, saran) Jersey 10 untuk kedua token, dengan tinggi huruf kapital disamakan (varian a2 di percobaan 4). `--js-huruf-judul` dan `--js-huruf-teks` berisi nama huruf beserta cadangannya, dan penyesuaian ukuran ditulis di satu tempat (`font-size-adjust: cap-height 1` untuk judul dan `cap-height 0.7` untuk teks, atau faktor skala di token bila Specify menemukan peramban sasaran PRD 12 yang belum mendukungnya), sehingga angka ukuran di Design System 5 tetap berlaku. Label nama di kanvas membaca token yang sama. Kredit menjadi "Huruf Jersey 10, SIL Open Font License 1.1." Press Start 2P dan Pixelify Sans tetap dipasang untuk Sehari Setara. Huruf sistem untuk tabel dan formulir konsol (KT-05) tidak berubah.
   - (b) Jersey 10 hanya untuk `--js-huruf-judul` (judul, angka, dan kode ruang), sedangkan `--js-huruf-teks` tetap Pixelify Sans: perubahan paling kecil.
   - (c, tidak disarankan) Jersey 10 dengan angka ukuran yang sama (varian a0).
   - (d) VT323 untuk kedua token, dengan penyesuaian ukuran yang sama dengan (a) (varian v2). Kelebihannya: angka dan kode ruang bergaya layar komputer lama yang jelas, lisensi OFL, dan kelengkapan karakter setara Jersey 10. Kekurangannya: garisnya setipis teks sekarang, tetapi sekitar separuh ketebalan judul dan angka sekarang, jadi kode ruang dan papan skor tampak lebih ringan dari bangku belakang; huruf berlebar tetap membuat jarak dalam kata tidak rata di paragraf situasi; dan gayanya "terminal komputer", bukan "piksel besar dan tegas" (Design System 1). Bila dipilih, keterbacaan dari 8 m menjadi butir wajib uji coba kelas. VT323 hanya untuk judul dan angka (varian vb) juga bisa, dengan kekurangan yang sama di judul.
   - Untuk semua pilihan: Design System 0 dan 5 dicatat ulang (huruf tidak lagi diwarisi dari Sehari Setara), keterbacaan proyektor dari 8 m diperiksa ulang saat uji coba kelas, dan semua tangkapan layar uji diperbarui.
9. **Kode QR** (JFR-03, KT-07).
   - (a, saran) Pembuat QR ditulis sendiri tanpa dependensi (mode byte, koreksi galat M, versi 1–10), diperkirakan setara `lean-qr` (sekitar 4 KB gzip) dan hanya dimuat layar kelas. Ujinya membandingkan matriks dengan contoh tetap yang dibuat sekali dengan pustaka pembanding di luar repositori. QR berisi alamat gabung `{asal halaman}/?kode=XXXXX`, sehingga lingkungan uji dan produksi masing-masing benar tanpa alamat tertulis di kode. QR mengisi kotak kanan lobi layar kelas (sedikitnya 36u), dan tombol "Perbesar QR" (pintasan `Q`) menampilkannya setinggi layar untuk siswa yang duduk jauh.
   - (b) `lean-qr` 2.7.4 (MIT, 3,8 KB gzip, terbit 7 Sep 2026) dengan izin dependensi: lebih cepat dibangun, tetapi menambah satu dependensi.
   - (c) `qrcode-generator` 2.0.4 (MIT, 7,7 KB gzip, terbit 7 Agu 2025): paling lama dipakai, paling besar.
10. **Kode masuk ulang** (JFR-07).
    - (a, saran) Guru membuat kode dari halaman detail ruang di konsol (laptop), lewat tombol "Kode masuk ulang" di baris pemain (rute `kelola`, seperti Ganti nama JS-14). Kode hanya tampil di laptop, bukan di proyektor, karena proyektor tidak boleh memuat nama pemain dan siapa pun yang melihat kode bisa mengambil alih pemain itu. Kode 6 karakter dari abjad kode ruang, berlaku 10 menit, sekali pakai, satu kode aktif per pemain, dan disimpan sebagai hash di SQLite ruang. Siswa membuka alamat ruang di HP baru, mengetik kode ruang, memilih "Masuk dengan kode dari guru", lalu mengetik kodenya. Server memindahkan pemain ke HP baru dengan nama, skor, jawaban, dan muatan skill yang sama, lalu menutup HP lama dengan pesan bahwa pemain sudah masuk dari perangkat lain. Kode tetap berlaku walaupun ruang terkunci, penuh, atau lewat batas terlambat, karena pemainnya sudah tercatat, tetapi tidak untuk pemain yang dikeluarkan. Kode salah dihitung sebagai pelanggaran sambungan.
    - (b) Kode tampil di layar kelas lewat menu nama JS-14: satu tempat bagi guru, tetapi kode dan nama terlihat seluruh kelas.
    - (c) Tanpa kode: guru memilih nama di layar kelas, dan HP berikutnya yang bergabung mengambil alih pemain itu. Lebih cepat, tetapi HP mana pun bisa mengambil alih.
11. **Tautan galeri dan layar judul Sehari Setara** (KT-08, JS-16c).
    - (a, saran) Galeri: tautan "Main Jejak Setara" di samping kedua tautan Sehari Setara (tombol galeri ke-6 dan menu Daftar materi), tanpa CSS baru. Layar judul Sehari Setara: tautan teks kecil di bawah pita tombol, agar keempat tombol yang lebarnya sudah diukur F-10 dan F-11 tidak berubah. Alamat produksi disimpan di satu konstanta yang dipakai galeri dan Sehari Setara (Architecture Jejak 16), sebagai pengecualian aturan alamat relatif. Kedua panduan berlaku: uji Sehari Setara (`content:check`, `test`, `test:e2e`, termasuk `galeri-integrasi.spec.ts` dan `judul-pengaturan-prolog.spec.ts`) serta `build:pages` dengan daftar berkas yang boleh berubah. Perlu izin mengubah AGENTS Jejak butir 12 dan `AGENTS.md` akar butir 4 (titik integrasi bertambah), serta Architecture Sehari Setara bagian 11 dan catatan di `docs/sehari-setara/PLAN.md`. Di-push sesudah uji coba kelas lulus (usulan 2a).
    - (b) Layar judul memakai tombol kelima di pita tombol: lebih menonjol, tetapi lebar pita perlu diukur ulang di 1024 × 768, dan uji urutan tombol Sehari Setara berubah.
    - (c) Galeri saja dulu; layar judul Sehari Setara di versi berikutnya.
12. **Panduan guru satu halaman** (PRD 16, A-13, JS-16c).
    - (a, saran) Halaman "Panduan" di konsol (menu dan tautan dari halaman masuk), dengan gaya cetak A4 satu halaman, sehingga guru bisa membacanya di layar atau mencetaknya. Isinya draf Sesi B, dilengkapi bagian [menyusul] (skill JS-09, rekap dan refleksi, riwayat, hasil, CSV, statistik, pengaturan pemain, suara, privasi, mode nama, kode QR, dan kode masuk ulang), kalimat "muat ulang halaman konsol sesudah pembaruan", serta ketujuh butir yang diperiksa ulang (tabel tanggapan Sesi B di bawah). Teksnya di `teks-konsol.ts`.
    - (b) Berkas di repositori (`docs/jejak-setara/panduan-guru.md`) yang dicetak sendiri: tanpa kode, tetapi guru harus diberi berkasnya terpisah.
    - (c) Keduanya.
13. **Uji coba kelas** (PRD 16, KT-12, JS-16c).
    - (a, saran) Dua sesi di kelas yang sama, dijalankan sedikitnya dua guru dengan panduan satu halaman, di produksi v1.0, dengan lembar pengamatan dan butir manual di bagian "Persiapan uji coba kelas". Hasilnya dicatat di `tests/JS-16c-hasil.md`, dan KT-12 dijawab sesudahnya.
    - (b) Satu sesi: lebih cepat, tetapi "ketepatan Langkah 1 naik dari sesi pertama ke kedua" dan "minimal 2 guru" (PRD 16) tidak terukur.
14. **Ekspor CSV ruang 100 pemain** (penyimpangan 1 JS-15).
    - (a, saran) CSV ruang kelas sungguhan (30–40 pemain) diunduh saat uji coba, sedangkan 100 pemain tetap diterima dengan bukti uji server dan angka CPU JS-15.
    - (b) Pilihan `simpan_ruang` di "Jejak: uji beban", lalu `s3` diulang sekali (sekitar 3% kuota bulanan) dan CSV-nya diunduh.
15. **Perbaikan kecil yang ikut.**
    - (a, saran) Tombol "Kunci ruang" dan "Mulai" di lobi layar kelas menjadi 48 px di 1024 × 768 (kini 40 px; catatan Plan JS-14), di JS-16b. `MUAT_SERENTAK` (6) tidak diubah sekarang, dan ditinjau dengan waktu bergabung di uji coba kelas.
    - (b) Tidak ada perbaikan kecil di JS-16.

### Langkah pemilik proyek: lingkungan produksi

Disusun dari Architecture 18 dan dokumentasi Cloudflare (percobaan 10). Nama tombol di dasbor bisa sedikit berbeda; yang dicari adalah halaman D1.

**Sebelum Build JS-16a**

1. Buka https://dash.cloudflare.com, lalu menu **Storage & databases → D1 SQLite Database** (atau langsung `https://dash.cloudflare.com/?to=/:account/workers/d1`).
2. Klik **Create Database**, isi nama `jejak-setara`, dan bila ada pilihan lokasi (*location hint*), pilih **Asia-Pacific**, dekat dengan ruang real-time. Buat basis datanya, lalu salin **Database ID** dan kirim ke chat Sesi A. ID ini bukan rahasia. Dikerjakan pemilik proyek 24 Nov 2026.
3. Periksa token di **My Profile → API Tokens**. Token yang dibuat dengan templat "Edit Cloudflare Workers" ditambah izin D1 Edit berlaku untuk seluruh akun, jadi tidak perlu token baru. Jangan kirim token ke chat.
4. Di GitHub: **Settings → Secrets and variables → Actions**, klik ikon pensil di samping `JEJAK_ADMIN_SANDI_SEMENTARA`, isi sandi sementara baru (paling sedikit 12 karakter), lalu klik **Update secret**. Email tetap (usulan 5a).

**Sesudah ZIP Build JS-16a di-push, "Jejak: uji" hijau, dan pemilik proyek membalas `Rilis: v0.9`**

5. Tab **Actions → "Jejak: produksi" → Run workflow**, isi konfirmasi sesuai formulir, lalu klik **Run workflow**. Tunggu sampai hijau.
6. Buka `https://jejak-setara.ruangsetara.workers.dev/api/sehat`. Jawabannya harus memuat `"ok":true` dan `"lingkungan":"produksi"`.
7. **Actions → "Jejak: admin awal" → Run workflow**, pilih lingkungan `produksi`, isi **Nama tampilan**, lalu klik **Run workflow**.
8. Buka alamat konsol di ringkasan run, masuk dengan email dan sandi sementara, lalu buat sandi baru.
9. Di konsol produksi, buka **Akun** dan centang **Peninjau** pada akun Anda.
10. Kerjakan Bagian A di bawah.
11. Buka **Manage Account → Billing → Billable Usage**: tidak ada biaya di luar langganan.
12. Kirim kepada Sesi A tangkapan layar ringkasan run "Jejak: produksi" dan "Jejak: admin awal" (tanpa email), serta kabar Bagian A selesai.

### Verifikasi rujukan dan penerbitan di konsol produksi

Semua langkah dikerjakan akun bertanda Peninjau. Agen dan skrip tidak pernah menandai rujukan terverifikasi (AGENTS 7 butir 7).

**Bagian A — Paket inti 16 (wajib sebelum uji coba kelas; perkiraan 45–60 menit)**

1. Buka konsol uji di tab lain sebagai pembanding.
2. **Rujukan**, saringan "Belum": JR-01 sampai JR-23. Cocokkan teks dan sumber dengan konsol uji, lalu klik Verifikasi (sekitar 1 menit per rujukan). JR-19 dan JR-22 dibaca langsung di naskah resmi JDIH lebih dulu (`naskah/STATUS.md`, "Yang masih ditunggu" butir 3). Catat juga kode rujukan yang di konsol uji masih "Belum", karena catatan penutupan JS-11 belum memuatnya.
3. **Kejadian** K-01 sampai K-16: buka, periksa pratinjau, lalu Terbitkan dengan catatan "Terbit pertama" (sekitar 1 menit per kejadian). Bila sebuah kejadian sudah disunting di konsol uji (misalnya rujukan K-06 atau K-11), ulangi suntingan itu lebih dulu.
4. **Ruang → Ruang baru**: Paket inti 16 bisa dipilih untuk ruang biasa.
5. Buat satu ruang biasa, masuk dengan satu HP, jawab satu kejadian, tutup ruang, lalu hapus data ruang itu dari **Riwayat** agar statistik produksi bersih.

**Bagian B — K-17 sampai K-40 dan JR-24 sampai JR-43 (Paket lanjutan 24 dan Paket lengkap 40; boleh sesudah uji coba kelas)**

1. **Rujukan** JR-24 sampai JR-43: menurut `STATUS.md` (23 Nov 2026) belum diverifikasi di lingkungan mana pun, jadi pemeriksaan JDIH-nya cukup sekali, langsung di produksi (sekitar 2–3 menit per rujukan). Periksa juga daftar "RUU yang sedang dibahas" di `naskah/tambahan/NASKAH-TAMBAHAN.md`.
2. **Kejadian** K-17 sampai K-40: baca, lalu Terbitkan (sekitar 1,5 menit per kejadian).
3. **Ruang → Ruang baru**: Paket lanjutan 24 dan Paket lengkap 40 bisa dipilih.

Perkiraan Bagian B 75–100 menit bila rujukan diperiksa pertama kali, atau 45–60 menit bila sudah pernah dicek di JDIH (`STATUS.md`). Jumlah Bagian A dan B sekitar 2–2¾ jam, sebaiknya dibagi dua atau tiga kali duduk.

### Persiapan uji coba kelas

**Perangkat**

- Laptop guru (Chrome atau Edge) tersambung ke proyektor dalam mode **Perluas** (`Windows`+`P`), dengan pengisi daya.
- Sedikitnya satu HP Android kelas bawah (RAM sekitar 3 GB, Android 10 ke atas, Chrome). Alamat permainan diberi akhiran `#fps` agar angka fps tampil; merek dan tipe HP dicatat.
- Satu laptop untuk uji keyboard saja, satu HP cadangan untuk mencoba kode masuk ulang, dan hotspot cadangan.

**Sinyal**

- Sehari sebelumnya, di kelas yang sama: buat ruang uji, masuk dengan satu HP lewat wifi sekolah, lalu lewat data seluler, kemudian tutup ruang (Architecture 15, "Sebelum kelas"). Ini sekaligus memeriksa apakah wifi sekolah menahan sambungan real-time (PRD 18).
- Data per HP sekitar 2–3 MB per sesi: 1,1–1,3 MB per ronde 15 menit, lobi paling banyak 2,84 MB per 15 menit, dan aset sekitar 0,25 MB (JS-15). Draf panduan guru masih menulis 5 MB.

**Lembar pengamatan (satu per sesi)**

- Tanggal, kelas, guru, jumlah siswa dan pemain, jaringan (wifi atau data seluler), dan merek HP kelas bawah.
- Waktu sejak kode tampil sampai semua bergabung (PRD 16: ≤ 3 menit).
- Pemain yang terputus dan gagal kembali (≤ 2%), serta masalah yang menghentikan sesi (0).
- Median kejadian per siswa dan ketepatan Langkah 1 dari halaman Hasil (median ≥ 10; ketepatan sesi kedua dibanding sesi pertama).
- Apakah guru menjalankan sesi tanpa bantuan dengan panduan satu halaman (minimal 2 guru).
- Keterbacaan layar kelas dari sekitar 8 m, terutama dengan huruf baru, dan jarak terjauh kode QR masih terbaca.
- Lama setiap tahap (lobi, ronde, podium, pembahasan) untuk KT-12, serta catatan bebas.

**Butir manual yang tertunda**

1. ≥ 30 fps di HP Android kelas bawah selama satu ronde penuh, termasuk dialog, Lari cepat, dan panah Kompas (JS-07, JS-09, JS-15).
2. Bisa bergabung lewat wifi sekolah dan lewat data seluler.
3. Teks layar kelas terbaca dari sekitar 8 m.
4. Bisa dimainkan sampai akhir hanya dengan keyboard di laptop.
5. Kurangi gerak mematikan animasi penanda, pop, dan sprite.
6. Suara mati secara bawaan di HP; layar kelas berbunyi.
7. Tidak ada nama lengkap siswa di layar, ekspor, maupun log; penyaring nama menolak contoh kata kasar; guru bisa mengganti nama.
8. Pemain kembali dengan skor yang sama sesudah wifi HP dimatikan 30 detik.
9. Banner versi konsol muncul sesudah deploy, dan layar Kode di HP terasa langsung tampil (JS-15).
10. Tangkapan layar "Pemakaian ronde ini" sesudah ronde (waktu pulang-pergi HP di wifi sekolah).
11. CSV peserta dan jawaban diunduh dari halaman Hasil dan dibuka di Excel (usulan 14).
12. Kode QR terbaca dari bangku, dan kode masuk ulang berhasil untuk siswa yang berganti HP.
13. Waktu bergabung diperhatikan untuk tinjauan `MUAT_SERENTAK` (usulan 15).

### Risiko

1. **Kuota dan batas pakai dipakai bersama.** Lingkungan uji dan produksi memakai kuota dan batas pakai akun yang sama. Bila batas tercapai, produksi ikut berhenti (galat 1103). Penanganannya: tanpa uji beban lagi sebelum uji coba kelas, dan pemakaian dicek sebelum kelas.
2. **Pembaruan saat kelas berjalan.** Ruang yang sedang berjalan pindah ke versi Worker baru paling lama sekitar 5 menit kemudian dan pemain menyambung ulang. Penanganannya: usulan 3a, dan rilis di luar jam pelajaran.
3. **Verifikasi di produksi keliru atau tertinggal.** Penanganannya: konsol uji sebagai pembanding, pembacaan langsung JR-19 dan JR-22, dan Bagian A wajib selesai sebelum v1.0. Mengubah teks rujukan mengembalikan statusnya ke belum.
4. **Huruf baru.** Keterbacaan di HP kelas bawah dan proyektor, dukungan `font-size-adjust` di peramban sasaran, label nama di kanvas, dan banyaknya tangkapan layar uji yang berubah. Penanganannya: maket (percobaan 4), cadangan faktor skala di token, dan pemeriksaan 8 m saat uji coba.
5. **Kode masuk ulang dipakai orang lain.** Penanganannya: kode hanya di laptop guru, sekali pakai, 10 menit, disimpan sebagai hash, dan kode salah dihitung sebagai pelanggaran.
6. **QR sulit dipindai dari jauh.** Penanganannya: tombol "Perbesar QR", dan jarak diukur saat uji coba.
7. **Tautan galeri terbit terlalu awal.** GitHub Pages terbit begitu di-push. Penanganannya: tautan hanya di-push sesudah uji coba kelas lulus (usulan 2a).
8. **Galeri dan Sehari Setara.** Setiap ZIP dicek dengan `build:pages`; JS-16c punya daftar berkas `dist-pages/` yang boleh berubah, dan sisanya harus identik byte.
9. **Menyalin isi ZIP di Windows tidak menghapus berkas.** Bila ada berkas yang harus dihapus, serah terima menyebutnya sebagai langkah tersendiri.
10. **Kembali ke versi sebelumnya.** Versi Worker dipulihkan dengan *rollback* Workers, dan D1 dengan *Time Travel* sampai 30 hari di paket berbayar (Architecture 15).

### Tanggapan permintaan Sesi B dan C (Plan JS-16, 24 Nov 2026)

Dibaca dari ZIP `main` 24 Nov 2026: `naskah/STATUS.md` (23 Nov 2026) dan `Daftar_Aset.md` (versi 1.3, 23 Nov 2026).

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| A-13 (Sesi B) | Panduan guru JS-16 dari `naskah/panduan-guru.md` | Masuk usulan 12, dikerjakan di JS-16c. Ketujuh butir draf: (1) alamat konsol dan HP memakai alamat produksi `workers.dev` (KT-06); (2) bagian kuota paket gratis dihapus, karena Workers Paid aktif sejak 23 Nov 2026; (3) "Jejak: hentikan" mendapat pilihan produksi di JS-16a; (4) urutan menutup ruang: rekap tetap tampil di HP sesudah ruang ditutup (D-2 JS-11), jadi guru tidak perlu menunggu siswa menyalin refleksi; (5) siswa yang berganti HP masuk lagi dengan kode masuk ulang (JS-16b), jadi batas pemain tidak perlu dilebihkan; (6) data per HP sekitar 2–3 MB per sesi (JS-15); (7) panjang satu halaman diukur ulang dengan huruf baru dan gaya cetak usulan 12 | Belum ada; panduan ditulis di JS-16c |
| C-14, C-15, C-16, dan C-18 (Sesi C) | Dokumen efek suara, musik latar, dan `atas_tambahan.py` | Sudah diterapkan di Plan JS-13 (C-14 sampai C-16) dan Gerbang 1 JS-15 (C-18), tetapi `Daftar_Aset.md` masih menulis "Diajukan" | Tidak ada; pemilik proyek mengabari Sesi C |

Tidak ada permintaan baru (A-19 atau C-19). Berkas Sesi B dan C tidak disentuh.

### Catatan Plan JS-16 yang ditanggapi

| Catatan di "Catatan untuk Plan berikutnya" | Tanggapan |
|---|---|
| Isi bank di basis data produksi (dari Specify JS-11), termasuk kode rujukan yang masih "Belum" di konsol uji | Usulan 6a dan bagian "Verifikasi rujukan dan penerbitan di konsol produksi" (Bagian A butir 2 dan 3) |
| Panduan guru satu halaman (A-13), bagian [menyusul] dari JS-09 dan JS-11, Statistik (JS-13), serta Menu, suara, privasi, dan mode nama (JS-14) | Usulan 12 dan tabel tanggapan Sesi B |
| Tombol "Kunci ruang" dan "Mulai" 40 px di 1024 × 768 (maket Plan JS-14) | Usulan 15a |
| Konsol yang terbuka saat deploy (uji manual JS-14); bagian JS-16 | Kalimat "muat ulang halaman konsol sesudah pembaruan" di panduan guru (usulan 12) |
| Lingkungan produksi (usulan 9a JS-15) | JS-16a, usulan 3 sampai 6, dan langkah pemilik proyek |
| Langkah semai produksi (Permintaan A-5 butir 3) dan pilihan produksi di "Jejak: admin awal" serta "Siapkan kunci Worker" (Plan JS-04) | Usulan 5a dan 6a |
| Uji satu ruang dengan banyak pemain, "Pemakaian ronde ini", dan CSV dari halaman Hasil (Test JS-15) | Usulan 13 dan 14, serta persiapan uji coba kelas |
| Tinjau `MUAT_SERENTAK` (Test JS-15) | Usulan 15a |
| `tsc --noEmit` di "Jejak: uji" dan dua uji yang peka beban mesin (Test JS-15) | Usulan 7a |
| Uji ≥ 30 fps di HP Android kelas bawah | Butir manual 1 di persiapan uji coba kelas |

### Diterima JS-16a (25 Nov 2026)

- Pemilik proyek membalas `Diterima: JS-16a`. Penyimpangan 1 dan 2 di laporan uji dicatat diterima dengan saran (a): `skill.uji.ts` utuh dan `gabung.uji.ts:130` ditangani di awal Test JS-16b.
- Produksi v0.9: "Jejak: produksi" dijalankan pemilik proyek 24 Nov 2026 (Worker `jejak-setara`; D1 produksi berisi 43 rujukan, 40 kejadian, dan 3 paket). Balasan `Rilis: v0.9` tidak dikirim terpisah; run itu dicatat sebagai persetujuan rilisnya.
- Akun admin produksi dibuat lewat "Jejak: admin awal" dengan lingkungan produksi, lalu sudah dipakai masuk dan sandinya sudah diganti. Sebelumnya tercatat 3 percobaan masuk gagal, karena rahasia GitHub sudah diganti tetapi akun produksi belum dibuat.
- Belum: centang Peninjau di konsol produksi, lalu verifikasi Bagian A (JR-01 sampai JR-23 dan K-01 sampai K-16). Uji "Jejak: hentikan" produksi belum dilaporkan.
- Berikutnya: Plan lanjutan JS-16b (huruf VT323, kode QR, dan kode masuk ulang).

### Plan lanjutan JS-16b — Huruf VT323, kode QR, kode masuk ulang (25 Nov 2026)

- Status: **Disetujui (25 Nov 2026)** dengan `Setuju: JS-16b` (usulan 1 sampai 7 = a). Spesifikasi [JS-16b-tampilan.md](specs/JS-16b-tampilan.md) disetujui 25 Nov 2026 (D-1 sampai D-4 = a), lalu **Diuji (25 Nov 2026)**: laporan [JS-16b-hasil.md](tests/JS-16b-hasil.md), lulus; **diterima 25 Nov 2026** (`Diterima: JS-16b; penyimpangan 1a, 2a`: ukuran teks VT323 0,64 dan dua token tinggi baris). Dasar: Gerbang 1 JS-16 (usulan 8d, 9a, 10a, dan 15a; izin `@fontsource/vt323` 5.3.0), percobaan 1 sampai 5 di entri JS-16, dan catatan Test serta penerimaan JS-16a.
- Memenuhi: JFR-03 dan JFR-07 (rilis 1.0); KT-07 (pembuat QR tanpa dependensi); Design System 0, 3.6, 5, dan 15; catatan Plan JS-14 (tombol lobi 48 px); penyimpangan 1 dan 2 JS-16a (saran a); catatan penerimaan JS-16a ("Jejak: admin awal").
- Bergantung pada: JS-16a Selesai (25 Nov 2026).
- File yang dibuat/diubah (perkiraan, dipastikan di Specify):
  - **Huruf.** `package.json` dan `pnpm-lock.yaml` (`@fontsource/vt323` 5.3.0, sudah diizinkan); impor huruf di `web/jejak-setara/main.tsx` dan `admin/main.tsx`; `styles/jejak.css` (sekitar 50 baris) dan `styles/kelas.css` (26 baris), dengan nama huruf diganti token `--js-huruf-judul` dan `--js-huruf-teks`; label nama di kanvas `pemain/LayarDunia.tsx`; kredit di `teks.ts` dan `teks-konsol.ts`; uji yang memeriksa nama huruf (`kerangka.test.ts`, `e2e/jejak-setara/kerangka.uji.ts`, dan `konsol.uji.ts`).
  - **Kode QR.** Modul pembuat QR baru, lobi layar kelas di `admin/kelas/`, `kelas.css`, teks, dan uji unit dengan matriks contoh.
  - **Kode masuk ulang.** `inti/protokol.ts` dan `inti/versi.ts`, inti ruang dan `RuangJejak` (SQLite ruang), rute `kelola` di `api/ruang.ts`, halaman detail ruang di konsol, layar Gabung pemain, teks, serta uji unit, server, dan ujung ke ujung.
  - **Lain-lain.** Tombol lobi 48 px di `kelas.css`; batas tunggu di `e2e/jejak-setara/gabung.uji.ts` (usulan 7); `jejak-admin-awal.yml` bila usulan 6a atau 6b dipilih.
  - **Dokumen.** Design System 0, 3.6, 5, dan 15; Architecture 1, 6, 7, dan 10; PRD 7 dan 21; dokumen ini.
- Migrasi D1: tidak ada. Kode masuk ulang disimpan di SQLite ruang (tabel baru di Durable Object, dibuat dengan `CREATE TABLE IF NOT EXISTS`).
- Pesan protokol baru/berubah: `halo` pemain mendapat `kodeMasukUlang` opsional, ada kode galat baru, dan `PROTOKOL_VERSI` naik ke 5 (usulan 4). Skema `kode_masuk_ulang` di `protokol-kelas.ts`, yang belum pernah dipakai, ditetapkan di Specify. `sim:beban` wajib di Test.
- Aset yang dibutuhkan: tidak ada aset baru; ikon memakai set yang sudah Disetujui (dipastikan di Specify).
- Dependensi baru: `@fontsource/vt323` 5.3.0 (sudah diizinkan 24 Nov 2026). Pembuat QR tanpa dependensi.
- Ukuran: L.
- Rilis: tidak ada rilis produksi di akhir JS-16b. Produksi naik ke v1.0 sesudah panduan guru (JS-16c), sesuai usulan 2a JS-16.

#### Pemeriksaan awal (25 Nov 2026)

- Plan ini disusun dari salinan kerja Sesi A: ZIP `main` 24 Nov 2026 ditambah semua ZIP Sesi A sesudahnya. Permintaan Sesi B atau C yang masuk sesudah 24 Nov belum terlihat; bila ada, ditanggapi di Specify.
- Produksi, dibaca lewat konektor Cloudflare hanya sebagai jumlah: v0.9 berjalan, ada 1 akun admin, Peninjau belum dicentang, dan belum ada rujukan terverifikasi.
- Perbaikan uji (25 Nov 2026): "Jejak: uji" sesudah push Plan ini gagal di `skill.uji-server.ts`, karena baris CSV dicari dengan potongan nama. Dari 260 nama samaran, 26 pasang saling memuat ("Kancil Merah" terkandung di "Kancil Merah Muda"), sehingga baris pemain lain bisa terambil. Baris kini dicari lewat kolom yang sama persis dengan nama. Pola yang sama tidak ada di uji lain. Kode aplikasi tidak berubah.

#### Hasil percobaan risiko

Dikerjakan 25 November 2026 di luar repositori; salinan uji sementara dihapus sesudahnya.

1. **Dukungan `font-size-adjust` dua nilai** (caniuse, dibaca 25 Nov 2026): Chrome dan Edge 127+, Safari dan Safari iOS 17+, Firefox 92+, dan Samsung Internet 28+. Peramban sasaran PRD 12 mendukungnya, kecuali Samsung Internet sebelum versi 28; di sana VT323 tampil tanpa penyesuaian, yaitu lebih kecil (seperti varian a0 di maket JS-16).
2. **Titik ubah huruf.** Nama huruf ditulis langsung di sekitar 50 baris `jejak.css` dan 26 baris `kelas.css`. Kanvas label nama menulis "Pixelify Sans" di tiga tempat dengan ukuran 13 px (`LABEL.huruf`). Kanvas tidak mengenal `font-size-adjust`, jadi label memakai faktor skala dari metrik: 0,7 ÷ 0,56 = 1,25, atau 16,25 px.
3. **Ukuran berkas huruf.** VT323 latin woff2 (17,9 KB) menggantikan Press Start 2P (7,7 KB) dan Pixelify Sans (12,5 KB) di Jejak, sehingga aset turun sekitar 2,3 KB. Sehari Setara tetap memakai kedua huruf lamanya.
4. **Prototipe pembuat QR sendiri** (mode byte, koreksi galat M, versi 1–10): 3,7 KB minify dan 1,8 KB gzip (`lean-qr` 3,8 KB gzip).
   - Dengan mask dipaksa, 1.600 dari 1.600 matriks (200 teks acak × 8 mask, versi 1 sampai 10) sama persis dengan `lean-qr` mode byte.
   - Keluaran `qrcode-generator` sama dengan salah satu dari 8 mask prototipe di 200 dari 200 teks; bedanya hanya pilihan mask, karena tiap pustaka menghitung penalti sedikit berbeda.
   - Tautan produksi menjadi QR versi 4 (33 modul).
5. **Penyebab `gabung.uji.ts:130` (penyimpangan 2 JS-16a): batas tunggu di uji.** Sejak JS-15 (P-23), kode di alamat `?kode=` baru diperiksa sesudah gambar dunia termuat. Pembantu `gabung()` sudah menunggu sampai 20 detik, tetapi pemeriksaan "Ruang sudah penuh" masih memakai bawaan 5 detik. Dengan batas 20 detik pada salinan sementara, uji itu lulus 3 dari 3 kali (sebelumnya gagal 3 dari 5 kali). Server tidak bermasalah.
6. **Jalur masuk ulang yang sudah ada.** Pemain yang membawa token yang sama sudah bisa mengambil alih sambungan lamanya (ditutup dengan kode 4001 "diganti") tanpa melewati pemeriksaan ruang penuh, terkunci, dan terlambat. Kode masuk ulang memakai jalur yang sama, ditambah token baru untuk HP baru.

#### Sudah diputuskan di Gerbang 1 JS-16

- Huruf VT323 untuk `--js-huruf-judul` dan `--js-huruf-teks`, dengan tinggi huruf kapital disamakan (8d).
- Pembuat QR ditulis sendiri, dengan tombol "Perbesar QR" (9a).
- Kode masuk ulang dibuat dari konsol dan hanya tampil di laptop guru; berlaku 10 menit, sekali pakai, satu kode aktif per pemain, disimpan sebagai hash; tidak berlaku untuk pemain yang dikeluarkan (10a).
- Tombol "Kunci ruang" dan "Mulai" 48 px (15a).

#### Usulan

1. **Cara menyamakan ukuran VT323.**
   - (a, saran) `font-size-adjust: cap-height 1` untuk judul dan `cap-height 0.7` untuk teks, ditulis sekali bersama kedua token. Kanvas memakai faktor skala tetap dari metrik. Angka ukuran di Design System 5 tetap berlaku.
   - (b) Faktor skala di token (misalnya `calc(13px * var(--js-skala-teks))`) untuk semua deklarasi ukuran huruf: berlaku juga di Samsung Internet lama, tetapi mengubah sekitar 80 deklarasi.
2. **Pilihan mask QR.**
   - (a, saran) Penalti mengikuti ISO/IEC 18004 seperti implementasi rujukan Nayuki (MIT), dengan uji matriks contoh yang dibuat sekali dengan `lean-qr` mode byte untuk 8 mask dan versi 1–10.
   - (b) Satu mask tetap untuk semua QR: lebih sederhana, tetapi tidak sesuai standar dan bisa lebih sulit dipindai.
3. **Perbesar QR.**
   - (a, saran) Tombol "Perbesar QR" dan pintasan `Q` di lobi layar kelas. QR tampil setinggi layar dengan zona tenang, lalu `Esc` atau `Q` menutupnya.
   - (b) Tanpa tombol; QR tetap 36u.
4. **Protokol kode masuk ulang.**
   - (a, saran) `halo` pemain mendapat `kodeMasukUlang` opsional (6 karakter dari abjad kode ruang). `PROTOKOL_VERSI` naik ke 5 agar klien lama dimuat ulang. Ada galat baru `KODE_MASUK_ULANG_SALAH`, dan kode salah dihitung sebagai pelanggaran sambungan.
   - (b) Pesan baru tersendiri sebelum `halo`.
5. **Tempat tombol "Kode masuk ulang".**
   - (a, saran) Di halaman detail ruang konsol, pada baris setiap pemain yang sudah bernama, untuk admin dan guru pemilik ruang. Kode tampil di dialog, dengan hitung mundur 10 menit dan tombol salin.
   - (b) Di menu nama layar kelas (JS-14): tidak disarankan karena tampil di proyektor.
6. **Pilihan lingkungan "Jejak: admin awal"** (catatan penerimaan JS-16a).
   - (a, saran) Pilihan pertama "pilih lingkungan" menjadi bawaan, dan run berhenti dengan pesan bila tidak diganti.
   - (b) Bawaan tetap `uji`, ditambah pengingat di ringkasan "Jejak: produksi".
   - (c) Tidak diubah di JS-16b.
7. **Uji yang tertunda dari JS-16a.**
   - (a, saran) `gabung.uji.ts:130` memakai batas tunggu 20 detik (percobaan 5). `skill.uji.ts` dijalankan utuh dan sendirian di awal Test JS-16b; bila `:405` tetap gagal di pemeriksaan kinerja mesin agen, hasilnya dicatat dengan pembanding kode sebelum perubahan, seperti di JS-16a.
   - (b) Batas kinerja `skill.uji.ts:405` dilonggarkan.

#### Risiko

1. **VT323 di proyektor.** Garisnya tipis, jadi keterbacaan dari 8 m tetap butir wajib uji coba kelas. Maket layar sungguhan dibuat di Build.
2. **Samsung Internet sebelum versi 28.** Teks tampil lebih kecil (usulan 1a).
3. **Perubahan protokol.** Klien lama dimuat ulang sesudah rilis, jadi rilis dilakukan di luar jam pelajaran.
4. **Kode masuk ulang disalahgunakan.** Kode hanya tampil di laptop guru, berlaku 10 menit, sekali pakai, disimpan sebagai hash, dan kode salah dihitung sebagai pelanggaran.
5. **Pilihan mask QR.** Setiap mask menghasilkan QR yang sah; jarak pindai diukur saat uji coba kelas.
6. **Tangkapan layar uji.** Banyak yang berubah karena huruf baru; semuanya diperbarui di Test.

#### Diterima JS-16b (25 Nov 2026)

- Pemilik proyek membalas `Diterima: JS-16b; penyimpangan 1a, 2a`.
- Penyimpangan 1a: `--js-huruf-teks-sesuai` memakai `cap-height 0.64`, sehingga tinggi huruf kecil VT323 sama dengan huruf teks lama; label nama di kanvas memakai faktor 8/7.
- Penyimpangan 2a: `--js-huruf-judul-baris` (1) dan `--js-huruf-teks-baris` (1,2) dipakai 48 aturan yang dulu bertinggi baris `normal`.
- Lingkungan uji memakai versi ini sesudah push. Produksi tetap v0.9 sampai rilis v1.0 (usulan 2a JS-16).
- Berikutnya: Plan lanjutan JS-16c (panduan guru, tautan galeri dan layar judul Sehari Setara, uji coba kelas, dan rilis v1.0). Verifikasi Bagian A di konsol produksi bisa dikerjakan bersamaan, sesudah Peninjau dicentang.

### Plan lanjutan JS-16c (dipersempit) — Tautan layar judul Sehari Setara dan rilis v1.0 (25 Nov 2026)

- Status: **Disetujui (25 Nov 2026)** dengan `Setuju: JS-16c` (usulan 1 sampai 7 = a). Spesifikasi [JS-16c-tautan-judul.md](specs/JS-16c-tautan-judul.md) disetujui 25 Nov 2026 (D-1 dan D-2 = a), lalu **Diuji (25 Nov 2026)**: laporan [JS-16c-hasil.md](tests/JS-16c-hasil.md), lulus; **diterima 25 Nov 2026** (`Diterima: JS-16c; penyimpangan 1a`). Catatan rilis [v1.0](rilis/v1.0.md).
- Dasar: keputusan pemilik proyek 25 Nov 2026 (`Lanjutkan: JS-16c dipersempit`). JS-16c kini hanya berisi tautan dari layar judul Sehari Setara dan catatan rilis v1.0. Uji coba kelas dilakukan sesudahnya. Panduan guru (usulan 12a JS-16), tautan dari galeri (bagian galeri usulan 11a), dan pencatatan hasil uji coba (usulan 13a) pindah ke **JS-16d**.
- Memenuhi: KT-08 (bagian layar judul Sehari Setara); PRD 17 (rilis 1.0); AGENTS 4.5.
- Bergantung pada: JS-16b Selesai (25 Nov 2026). Uji coba kelas, bukan Build, juga bergantung pada verifikasi Bagian A di konsol produksi (pekerjaan pemilik proyek).
- File yang dibuat/diubah (perkiraan):
  - **Baru:** `app/tautan-jejak-setara.ts` (satu konstanta alamat, usulan 4); `docs/jejak-setara/rilis/v1.0.md`; `docs/jejak-setara/specs/JS-16c-tautan-judul.md`; `docs/jejak-setara/tests/JS-16c-hasil.md`.
  - **Sehari Setara:** `app/sehari-setara/ui/Title.tsx`, `content/copy.ts`, gaya tautan di `styles/game.css`, dan uji `e2e/judul-pengaturan-prolog.spec.ts` beserta uji konten bila perlu.
  - **Dokumen:** `AGENTS.md` akar butir 4, AGENTS Jejak butir 12, `docs/sehari-setara/Architecture.md` bagian 11, `docs/sehari-setara/PLAN.md` (catatan singkat), Architecture Jejak 16, PRD 20 dan 21, dan dokumen ini.
- Migrasi D1, protokol, dan aset: tidak ada.
- Ukuran: S.

#### Hasil percobaan risiko

Dikerjakan 25 November 2026 pada hasil `build:pages` yang disajikan di bawah `/ruang-setara/`, dengan tombol kelima ditambahkan sementara lewat peramban. Kode tidak diubah.

1. **Usulan 11a ("tautan teks kecil di bawah pita tombol") tidak mungkin dipakai.** Pita tombol menempati 157–180 dari 180 satuan tinggi layar judul, jadi menempel di tepi bawah layar.
2. **Tombol kelima di pita tidak muat.** Dengan tombol "Main Jejak Setara" (sekitar 77,5 satuan), pita melebar sampai sekitar 320 satuan. Pita itu keluar dari layar di 1280 × 720, 1024 × 768, 1920 × 1080, dan 640 × 360, dan hanya pas di 731 × 411.
3. **Zona judul masih punya ruang.** Di bawah kalimat pengantar tersisa 27,6 satuan tinggi di kelima ukuran. Latar di zona itu adalah langit tenang yang sudah dipakai judul dan kalimat pengantar.

#### Usulan

1. **Letak tautan.**
   - (a, saran) Tautan teks di zona judul, tepat di bawah kalimat pengantar, berwarna dan bergaris bawah seperti tautan Sehari Setara lainnya.
   - (b) Di dialog "Tentang": tata letak tidak berubah, tetapi tautan itu jarang terlihat.
   - (c, tidak disarankan) Tombol kelima di pita (percobaan 2).
2. **Teks tautan** (disimpan di `content/copy.ts`).
   - (a, saran) "Main bersama kelas di Jejak Setara".
   - (b) "Main Jejak Setara".
3. **Cara membuka.**
   - (a, saran) Di tab yang sama, seperti "Kembali ke galeri".
   - (b) Di tab baru.
4. **Alamat.**
   - (a, saran) Satu konstanta `ALAMAT_JEJAK_SETARA = "https://jejak-setara.ruangsetara.workers.dev/"` di `app/tautan-jejak-setara.ts`. Konstanta ini dipakai Sehari Setara sekarang dan galeri nanti (JS-16d), sesuai Architecture Jejak 16. Alamat penuh ini menjadi pengecualian aturan "path relatif" Sehari Setara.
   - (b) Konstanta di `content/copy.ts` Sehari Setara.
5. **Masa tunggu layar judul.**
   - (a, saran) Sama dengan "Kembali ke galeri": tautan ber-`aria-disabled` dan klik dibatalkan selama masa tunggu.
6. **Nama rilis.**
   - (a, saran) v1.0, karena semua cakupan PRD 17 (termasuk JFR-03 dan JFR-07) sudah ada. Catatan rilis menyebut bahwa panduan guru dan tautan galeri menyusul di JS-16d.
   - (b) v0.10, dan v1.0 baru sesudah JS-16d.
7. **Urutan terbit** (dua ZIP dalam satu serah terima Build).
   - (a, saran) ZIP pertama berisi catatan rilis v1.0 dan dokumen. Langkahnya: push, balas `Rilis: v1.0`, lalu jalankan "Jejak: produksi". ZIP kedua berisi tautan layar judul, dan di-push sesudah produksi v1.0 hijau, agar tautan tidak terbit selagi produksi masih v0.9.
   - (b) Satu ZIP: tautan terbit beberapa menit sebelum produksi naik ke v1.0.

#### Risiko

1. **Sehari Setara berubah.** Kedua panduan berlaku: `content:check`, `test`, `test:e2e`, dan `build:pages` dijalankan. Berkas `dist-pages/` yang boleh berubah hanya bagian Sehari Setara, dan sisanya harus identik byte.
2. **Tautan langsung terbit lewat GitHub Pages begitu di-push** (usulan 7a).
3. **Produksi belum siap dipakai kelas** sampai Bagian A selesai. Uji coba kelas menunggu verifikasi itu, bukan Build JS-16c.
4. **Uji coba tanpa panduan guru satu halaman.** Ukuran PRD 16 "guru menjalankan sesi tanpa bantuan" belum terukur. Draf panduan Sesi B boleh dicetak sebagai pegangan, dengan tiga koreksi yang disebut di chat (data per HP, kuota, dan kode masuk ulang).

#### Diterima JS-16c (25 Nov 2026)

- Pemilik proyek membalas `Diterima: JS-16c; penyimpangan 1a`. Sisa uji ujung ke ujung Sehari Setara dijalankan di awal Test JS-16d: sisa `alur-permainan`, `kartu-dampak`, dan `suara`, serta `akhir-rekap-refleksi`, `kuis-peran`, dan `tim-waktu-bintang`.
- Produksi, dibaca lewat konektor Cloudflare hanya sebagai jumlah: Worker `jejak-setara` diperbarui 25 Nov 2026 pukul 11.26 UTC (rilis v1.0); empat ruang uji pemeriksaan sesudah rilis sudah ditutup; akun admin sudah Peninjau.
- Belum, sebelum uji coba kelas: verifikasi Bagian A. Saat dibaca, 43 rujukan masih berstatus belum dan 40 kejadian masih menunggu tinjauan.
- Berikutnya: uji coba kelas oleh pemilik proyek, lalu Plan lanjutan JS-16d (panduan guru, tautan galeri, catatan hasil uji coba, dan sisa uji Sehari Setara).

## Rencana v1.1 — JS-21, JS-23, dan JS-18 (musik latar, peta bermedan, Teropong dan Angkot)

- Status: **Disetujui (25 Nov 2026)** dengan `Setuju: JS-21`, yaitu semua saran (a): usulan 1a sampai 8a, usulan JS-21 1a sampai 8a, dan KT-15 sampai KT-18 pilihan a. JS-21: Selesai (dibangun dan diuji 25 Nov 2026, dinyatakan selesai oleh pemilik proyek 26 Nov 2026; spesifikasi disetujui dengan D-1 sampai D-3 = a; [JS-21-hasil.md](tests/JS-21-hasil.md)). PC-1: Selesai 26 Nov 2026 (`Daftar_Aset.md` versi 1.6). JS-23: Selesai 26 Nov 2026 (spesifikasi disetujui dengan D-1 sampai D-3 = a; [JS-23-hasil.md](tests/JS-23-hasil.md)); pemeriksaan manual AC-17 di lingkungan uji. JS-18: Plan lanjutan disetujui 26 Nov 2026 (`Setuju: JS-18`, usulan 1 sampai 14 = a), lalu Specify pada hari yang sama (bagian "Plan lanjutan JS-18 — Teropong dan Angkot" di akhir entri ini); spesifikasi disetujui 27 Nov 2026 (D-1 sampai D-3 = a), lalu dibangun dan diuji pada hari yang sama ([JS-18-hasil.md](tests/JS-18-hasil.md)); Selesai 27 Nov 2026. Catatan rilis: [rilis/v1.1.md](rilis/v1.1.md). **v1.1 terpasang di produksi 27 Nov 2026 dengan protokol 6** (bagian "Penutupan JS-18 dan rilis v1.1" di akhir entri ini). Sebelumnya: **Direncanakan (25 Nov 2026)**. Permintaan pemilik proyek (25 Nov 2026): rilis v1.1 sebelum uji coba kelas, berisi (1) peta bermedan di peta mini (tertutup dan peta besar) serta peta kelas, dengan penanda pemain, halte, dan arah tetap tampil dan kejadian yang belum terlihat tetap tersembunyi; (2) Teropong dan Angkot (JS-18) dengan kotaknya di peta, HUD yang memuat lima skill di ketiga ukuran HP, dan pilihan skill per ruang di konsol; (3) musik latar M-01 di layar kelas (JS-21): berulang, berhenti saat jeda, hitung mundur, dan jingle akhir, serta bisa dimatikan. JS-16d (panduan guru dan tautan galeri) ditunda sampai fitur ini selesai, dan uji coba kelas sesudahnya. Dikerjakan dalam mode ZIP dari ZIP `main` 25 Nov 2026. Maket diperlihatkan di balasan Gerbang 1 dan tidak disimpan di repositori. Seperti JS-16, gerbang ini menyetujui pemecahan, urutan, rencana rinci JS-21, dan permintaan PC-1 serta PC-2 untuk Sesi C; JS-23 dan JS-18 mendapat Plan lanjutan singkat saat dimulai (AGENTS 4.1: satu fitur sekali rencana). Nomor JS-23 belum pernah dipakai: usulan 1b JS-14 yang menyebutnya untuk nama pemain tidak dipilih.
- Memenuhi: PRD 17 (versi 1.1, diubah menurut KT-15); JFR-11 dan JFR-28 (peta mini dan peta kelas kini bermedan); JFR-25 (Teropong dan Angkot); JFR-26 (skill per ruang, kini lima); PRD 8.5 dan 9 (kotak teropong di Z6, karcis di halte); Design System 3.3, 3.4, 3.6, 9, 10, 12, 13, dan 14; Architecture 6.3, 8.5, 9, 10.9, 11.2, dan 11.3; Permintaan C-16; serta catatan Plan JS-18 dan JS-21.
- Bergantung pada: JS-07, JS-09, JS-10, dan JS-14 (peta mini, peta besar, skill, peta kelas, dan suara layar kelas), semuanya Selesai; JS-16c Selesai (produksi v1.0). JS-23 menunggu PC-1 Disetujui, dan JS-18 menunggu JS-23 Selesai, PC-2 Disetujui, serta jawaban KT-16 sampai KT-18.

### Pemeriksaan awal (25 Nov 2026)

- ZIP sesuai keadaan yang disebut pemilik proyek: tabel status mencatat JS-16a, JS-16b, dan JS-16c Selesai serta JS-16d belum, dan `rilis/v1.0.md` ada.
- Folder `docs/jejak-setara/audit/` tidak ada, jadi tidak ada temuan audit.
- `naskah/STATUS.md` (23 Nov 2026) dan `Daftar_Aset.md` (versi 1.3, 23 Nov 2026) tidak memuat permintaan baru (tabel tanggapan di bawah).
- `install --frozen-lockfile` berhasil dalam 20 detik, dan `build:pages` dasar menghasilkan 178 berkas.

### Keadaan sekarang

- **Peta mini** (`pemain/PetaMini.tsx`): 112 × 75 px berisi seluruh kampung pada 0,7 px per ubin, dengan delapan zona berwarna dan garis batas `ink`, halte, kejadian yang sudah terlihat, dan panah diri.
- **Peta besar** (`pemain/PetaBesar.tsx`): skala bulat terbesar yang muat, paling kecil 2 px per ubin (HP 731 × 411: 3; dunia 610 × 343 dan 640 × 360: 2; laptop 960 × 540: 4; 1280 × 720: 6), dengan zona berwarna, label zona, halte, kejadian yang sudah terlihat, dan "Kamu di sini".
- **Peta kelas** (`admin/kelas/PetaKelas.tsx`): SVG 160 × 100 satuan berisi kotak zona 55% dengan ikon zona dan titik pemain 2,5 ubin berwarna tas. Konsol tidak memuat berkas peta (usulan 7a JS-10).
- **Skill:** `SKILL` di `inti/aturan.ts` sudah memuat Teropong (muatan 1, 30 detik) dan Angkot (muatan 1), dan `SKILL_KOTAK` memetakan kotak `teropong` dan `karcis`. Pembuatan ruang hanya menerima `SKILL_P0`, `pribadi` selalu mengirim muatan Teropong dan Angkot 0, dan `pakai_skill` hanya membawa `skill` dan `kejadianId`.
- **Peta:** `kampung.json` memuat 24 kotak tanpa teropong dan karcis, serta empat halte: dua di Z3, satu di Z7, dan satu di Z8. Tidak ada halte di Z1, Z2, Z4, Z5, dan Z6, dan sel setiap halte bebas. Medan terdiri dari rumput, setapak, paving, semen, pasir, aspal, air, dan air dalam; tidak ada sawah.
- **Aset:** peti T-07 dan T-08 serta ikon I-04 dan I-05 (teropong dan karcis) Disetujui sejak 6 Nov 2026, dan M-01 `musik_kelas.wav` sejak 21 Nov 2026.
- **Suara layar kelas** (`admin/kelas/suara-kelas.ts`): tiga efek, satu pengatur volume 60%, konteks dibuat pada ketukan pertama, dan pilihan suara di `sessionStorage`. Musik belum diputar.
- **Protokol:** `PROTOKOL_VERSI` 5 (`inti/versi.ts`). Architecture 6.2 masih menulis versi 4.

### Hasil percobaan risiko

Dikerjakan 25 November 2026 di luar repositori, pada salinan ZIP `main` dengan dependensi terpasang dan Chromium 1243.

1. **Gambar medan.** Pratinjau Sesi C `preview/peta_siang.png` (2.560 × 1.600 px, 29 warna, semuanya warna palet) dikecilkan dengan warna terbanyak per blok. Hasilnya 1 px per ubin 160 × 100 (20 warna, PNG palet 1.225 B), 2 px per ubin 320 × 200 (24 warna, 3.260 B), dan 4 px per ubin 640 × 400 (29 warna, 9.572 B), bertiga sekitar 14 KB. Aset layar pemain sekarang 233,46 KB dari 2 MB.
2. **Skala tampil.** Peta besar 2–6 px CSS per ubin (keadaan sekarang). Peta kelas, diukur dengan `jejak.css` dan `kelas.css` asli di Chromium: 508 × 319 px (3,18 px per ubin) di 1024 × 768, 634 × 398 px (3,96) di 1280 × 720, dan 950 × 597 px (5,94) di 1920 × 1080. Peta mini tertutup 0,7 px CSS per ubin, atau sekitar 1,8–2,1 piksel perangkat di HP (rasio 2,625–3) dan 0,7 di laptop rasio 1.
3. **Ketajaman di layar kelas.** Gambar 4 px per ubin di elemen `<image>` SVG dengan `image-rendering: pixelated` tetap 29 warna (tajam) di 1024 × 768 dan 1920 × 1080. Tanpa aturan itu, peramban menghaluskannya menjadi 4.853 dan 10.707 warna (kabur).
4. **Maket peta** (di atas tangkapan layar uji JS-09, dengan huruf lama). Peta mini seluruh kampung dengan gambar 2 px per ubin terbaca di HP: jalan, laut, sungai, sekolah, pasar, dan atap rumah. Di laptop rasio 1 rinciannya berkurang, tetapi jalan utama dan laut tetap terbaca. Jendela sekitar 56 × 37 ubin yang mengikuti pemain pada 2 px per ubin lebih rinci, tetapi kejadian di luar jendela tidak tampil. Di peta kelas, titik pemain 2,5 ubin terlihat, tetapi kurang menonjol di atas atap berwarna (usulan 6).
5. **HUD lima tombol** (maket di atas tangkapan layar JS-09: HP 731 × 411, HP 915 × 356 dengan dunia 610 × 343, dan HP 640 × 360). Lengkung tiga tombol tetap di tempatnya, ditambah Teropong dan Angkot di baris bawah kiri Petunjuk (`right` 158 dan 216 px, `bottom` 24 px). Jarak antartombol sedikitnya 10 px, ke Periksa sedikitnya 20 px, dan ke peta mini sedikitnya 80 px, sama dengan JS-09. Tombol paling kiri berawal di lebar dunia dikurangi 264 px (346, 376, dan 467 px), jadi tetap di separuh kanan, tempat joystick tidak muncul. Kotak aman panah Kompas (P-26 JS-09) perlu dihitung ulang, karena baris bawah menjangkau 264 px dari kanan, lebih jauh dari batas kanan 160 px sekarang. Lengkung kedua di luar lengkung pertama hanya berjarak 32 px dari peta mini di dunia 610 × 343. Di laptop, kolom lima tombol berakhir 424 px dari atas pada 1280 × 720, jauh dari peta mini.
6. **Musik M-01.** 846.764 B (0,81 MB, batas 1 MB), mono 16 bit 11.025 Hz, 38,4 detik. Sampel pertama dan terakhir 0, puncak 6.172 (sekitar −14,5 dBFS), dan RMS −25,4 dBFS. Sesudah diurai di konteks 48 kHz, musik memakai sekitar 7,4 MB memori laptop guru. Hanya layar kelas yang memuatnya.
7. **Ukuran dasar** (`build:jejak` dan `anggaran.mjs`): kode layar pemain 140,52 KB, konsol 136,98 KB, potongan layar kelas 10,25 KB, aset layar pemain 233,46 KB (251 berkas), dan kedua berkas peta 13,49 KB gzip.
8. **Galeri.** `build:pages` sesudah entri ini: 178 berkas identik byte dengan build dasar.

### Usulan

1. **Pemecahan dan urutan.**
   - (a, saran) Tiga fitur berurutan: **JS-21** musik latar (S), lalu **JS-23** peta bermedan (M, fitur baru), lalu **JS-18** Teropong dan Angkot (L). JS-21 didahulukan karena asetnya sudah Disetujui dan tidak menunggu Sesi C, sehingga Sesi C mengerjakan PC-1 dan PC-2 bersamaan. JS-23 mendahului JS-18, karena Teropong tampil di peta mini dan Angkot memilih halte di peta besar, keduanya di atas peta yang baru.
   - (b) Satu fitur besar: satu gerbang, tetapi terlalu luas untuk diuji, dan musik baru bisa dicoba sesudah semuanya selesai.
   - (c) JS-23 lebih dulu, mengikuti urutan permintaan: Build-nya menunggu gambar Sesi C.
2. **Rilis.**
   - (a, saran) Satu rilis v1.1 sesudah ketiganya Selesai dan dicoba di lingkungan uji (bagian "Rencana rilis v1.1").
   - (b) v1.1 sesudah JS-21 dan JS-23, lalu v1.2 untuk JS-18: peta bermedan lebih cepat sampai produksi, tetapi dua kali rilis di luar jam pelajaran.
3. **Peta mini tertutup** (JS-23; menentukan PC-1).
   - (a, saran) Seluruh kampung seperti sekarang, kini dengan medan: gambar 2 px per ubin di layar berasio 2 ke atas dan 1 px per ubin di bawahnya, digambar tanpa penghalusan. Semua kejadian yang pernah terlihat tetap tampak sekilas (JFR-11).
   - (b) Jendela sekitar 56 × 37 ubin yang mengikuti pemain, 2 px CSS per ubin: lebih rinci, tetapi kejadian di luar jendela hanya terlihat di peta besar.
4. **Masa di gambar medan** (PC-1).
   - (a, saran) Satu gambar masa siang untuk semua masa. Peta dibaca sebagai denah, dan air sore yang jingga (`SORE3`) tidak membingungkan di peta kecil.
   - (b) Tiga masa mengikuti dunia: sekitar tiga kali ukurannya, masih di bawah 50 KB.
5. **Ukuran gambar medan** (PC-1).
   - (a, saran) Tiga gambar, 1, 2, dan 4 px per ubin, dari satu kode Sesi C, agar setiap tampilan memakai gambar yang paling dekat ukurannya: peta mini 1 atau 2, peta besar dan peta kelas 4.
   - (b) Satu gambar 4 px per ubin yang dikecilkan peramban: lebih sedikit berkas, tetapi garis tipis hilang di peta mini laptop.
6. **Titik pemain di peta kelas** (JS-23).
   - (a, saran) Titik 3 ubin bergaris ganda (putih di dalam, `ink` di luar) di atas medan penuh warna, dengan ikon zona tetap kecil di sudut zona.
   - (b) Medan diredupkan agar titik 2,5 ubin menonjol: warna peta tampak pucat di proyektor.
   - (c) Titik seperti sekarang.
7. **HUD lima tombol** (JS-18).
   - (a, saran) Lengkung tiga tombol tetap, Teropong dan Angkot di baris bawah kiri Petunjuk (percobaan 5); di laptop kolom lima tombol dengan tanda `1` sampai `5`.
   - (b) Lengkung kedua di luar lengkung pertama: hanya 32 px dari peta mini di dunia 610 × 343.
   - (c) Angkot hanya muncul saat pemain dekat halte: HUD tetap empat tombol, tetapi isinya berubah-ubah.
8. **Protokol** (JS-18; JS-21 dan JS-23 tanpa perubahan protokol).
   - (a, saran) `pakai_skill` mendapat `halteId` pilihan untuk Angkot, `pemberitahuan` mendapat kode untuk kotak teropong, kotak karcis, dan Angkot, lalu `PROTOKOL_VERSI` naik dari 5 ke 6 agar semua HP memuat HUD baru. Pemain yang pindah halte menerima `koreksi`, anggaran jarak geraknya diatur ulang, dan pemain lain serta layar kelas memindahkan avatar dan titiknya seketika, tanpa meluncur melintasi peta.
   - (b) Versi tetap 5: HP yang tidak dimuat ulang tidak menampilkan kedua tombol baru.

### Keputusan terbuka yang perlu dijawab

- **KT-15 Lingkup v1.1 dan bantuan gerak (JFR-13).** Backlog menulis JS-18 sebagai "Teropong, Angkot, dan bantuan gerak", sedangkan permintaan pemilik proyek hanya menyebut Teropong dan Angkot. (a, saran) v1.1 berisi JS-21, JS-23, dan JS-18 (Teropong dan Angkot). Bantuan gerak dan daftar "Kejadian terdekat" pindah ke fitur baru JS-24 sesudah uji coba kelas, JS-19 dan JS-20 menjadi v1.2, dan PRD 17 diubah. (b) Bantuan gerak ikut JS-18: JS-18 menjadi sangat besar, dan v1.1 lebih lambat.
- **KT-16 Aturan Teropong.** PRD 8.5: "memperlihatkan kejadian dalam radius 12 ubin di peta mini selama 30 detik". (a, saran) Selama 30 detik, setiap titik aktif yang belum selesai dalam radius 12 ubin dari posisi pemain saat itu terungkap, lalu tetap tercatat seperti kejadian yang pernah terlihat; radiusnya ikut berpindah bersama pemain, dan lingkarannya tampil di peta mini dan peta besar selama aktif. (b) Sekali, dari tempat Teropong dipakai, dan tetap tercatat. (c) Sekali, lalu penandanya hilang lagi sesudah 30 detik bila kejadian itu belum benar-benar terlihat: perlu pesan baru dan keadaan sementara di peta.
- **KT-17 Aturan Angkot.** PRD 8.5 dan JFR-25: "pindah ke halte lain yang dipilih", "jalan pintas antarhalte". (a, saran) Hanya dari halte: pemain berdiri paling jauh 1,5 ubin dari titik halte, dan tombol Angkot menyala seperti Periksa saat dekat halte. Tujuan dipilih di peta besar mode "Pilih halte tujuan" (tombol bulat 48 px bernomor, ditambah daftar untuk papan ketik dan pembaca layar), lalu pemain langsung pindah ke titik halte tujuan tanpa animasi, dan karcis terpakai. Angkot tidak bisa dipakai selama dialog; Lari cepat dan Kompas yang aktif tetap berjalan. (b) Dari mana saja ke halte mana pun: lebih kuat, tetapi menyimpang dari "antarhalte".
- **KT-18 Halte di sisi barat.** (a, saran) Tetap empat halte untuk v1.1, sehingga peta hanya berubah di kotak; ditinjau lagi sesudah uji coba kelas. (b) Sesi C menambah halte di sisi barat (Z1, Z5, atau Z6 bila ada jalan aspal): Angkot lebih berguna, tetapi peta, uji peta, dan gambar medan berubah lagi (PC-3).

### Rencana rinci JS-21 — Musik latar layar kelas

- Status: Selesai (25 Nov 2026); spesifikasi disetujui 25 Nov 2026 (D-1 sampai D-3 = a).
- Memenuhi: PRD 17 (musik latar, v1.1); Design System 12 (M-01 diputar pelan di bawah efek, berhenti saat jeda, hitung mundur, dan jingle akhir); Architecture 11.2 dan 11.3 (layar kelas mengimpor WAV langsung, batas 1 MB); Permintaan C-16; catatan Plan JS-21.
- Bergantung pada: JS-14 (Selesai; suara layar kelas) dan M-01 (Disetujui 21 Nov 2026).
- File yang dibuat/diubah (dipastikan di Specify):
  - Konsol: `admin/kelas/suara-kelas.ts` (musik diunduh bersama efek, diputar berulang, dihentikan dengan turun pelan, dan dilanjutkan dari posisi terakhir), `admin/kelas/LayarKelas.tsx` (kapan musik diputar, tombol Musik, dan pintasannya), `teks-konsol.ts`, dan `styles/kelas.css`.
  - Uji: uji suara layar kelas di `app/jejak-setara/__tests__/` dengan konteks tiruan (keadaan musik di setiap status, putar ulang, berhenti, lanjut, dan pilihan tersimpan); uji ujung ke ujung di `e2e/jejak-setara/` (tombol Musik dan pintasannya, pilihan tersimpan di tab, dan layar pemain tidak mengunduh `musik_kelas.wav`); `scripts/jejak-setara/anggaran.mjs` (baris musik latar ≤ 1 MB, karena berkasnya kini ikut terbangun).
  - Dokumen: `specs/JS-21-musik.md` dan `tests/JS-21-hasil.md`; Design System 3.6, 12, dan 13; Architecture 6.2 (versi 5), 10.9, dan 11.3; PRD 17, 20, dan 21; AGENTS 5 (JS-23, dan JS-24 bila KT-15 a); dan dokumen ini.
  - Tidak disentuh: server, protokol, layar pemain, `package.json`, alur kerja, `wrangler.jsonc`, berkas Sesi B dan C, Sehari Setara, dan galeri.
- Migrasi D1: tidak ada.
- Pesan protokol baru/berubah: tidak ada (`PROTOKOL_VERSI` tetap 5).
- Aset yang dibutuhkan: M-01 `assets/sfx/musik_kelas.wav` (Disetujui). Tombol Musik bertulisan, tanpa ikon baru.
- Hasil percobaan risiko: percobaan 6 dan 7 di atas. Potongan layar kelas diperkirakan naik kurang dari 1 KB gzip; kode layar pemain dan konsol awal tidak berubah.
- Usulan:
  1. **Kapan musik diputar.** (a, saran) Di lobi dan selama ronde (`main`); berhenti saat hitung mundur, jeda, dan sejak ronde selesai (jingle, podium, dan pembahasan), agar guru bisa bicara saat pembahasan. (b) Hanya selama ronde. (c) Juga di podium sesudah jingle.
  2. **Sesudah jeda.** (a, saran) Musik lanjut dari posisi terakhir. (b) Mulai dari awal.
  3. **Mematikan musik.** (a, saran) Tombol bertulisan "Musik" setinggi 48 px di kepala layar kelas, di kiri tombol suara, dengan pintasan `U`; pilihannya disimpan di `sessionStorage` tab seperti suara. Tombol suara dan `M` tetap mematikan semua bunyi, termasuk musik. (b) Cukup tombol suara dan `M`, sesuai "satu pengatur volume" di Design System 12. (c) Musik bawaan mati, dinyalakan guru.
  4. **Volume.** (a, saran) Pengatur 60% yang sama; keras terdengar musik sudah sekitar −24 LUFS, lebih pelan daripada efek. (b) Musik separuhnya (30%).
  5. **Unduhan.** (a, saran) Diunduh bersama ketiga efek saat konteks audio dibuat (ketukan pertama guru, biasanya di lobi), sekali per tab. (b) Diunduh saat pertama kali dibutuhkan.
  6. **Berhenti tanpa letup.** (a, saran) Musik punya pengatur volume sendiri di bawah pengatur 60%, yang turun ke nol dalam sekitar 80 ms sebelum musik berhenti. (b) Langsung berhenti.
  7. **Ukuran.** (a, saran) Batas kriteria penerimaan: potongan layar kelas naik paling banyak 1 KB gzip, sedangkan kode layar pemain dan konsol awal tidak berubah.
  8. **Uji.** (a, saran) Uji unit dan ujung ke ujung di atas, ditambah pemeriksaan manual di laptop guru dan proyektor (musik berulang mulus; berhenti saat jeda, hitung mundur, dan jingle; tombol Musik dan `U`), karena Chromium di mesin agen memutar audio tanpa ketukan. `sim:beban` tidak wajib, karena server dan protokol tidak berubah.
- Keputusan terbuka yang perlu dijawab: KT-15 (lingkup v1.1). Rencana JS-21 tidak menunggu KT-16 sampai KT-18.
- Dependensi baru: tidak ada.
- Risiko: peramban menahan bunyi sampai ada ketukan (sudah ditangani tanda "Klik untuk menyalakan suara" JS-14); musik mengganggu saat guru menjelaskan (usulan 1 dan 3); dan memori sekitar 7,4 MB di laptop guru sesudah musik diurai.
- Ukuran: S.

### Garis besar JS-23 — Peta bermedan (Plan lanjutan saat dimulai)

- Memenuhi: JFR-11 dan JFR-28 (medan sebenarnya); Design System 3.3, 3.6, 10, dan 14; Architecture 11.2 dan 11.3.
- Bergantung pada: JS-21 Selesai dan PC-1 Disetujui.
- Perkiraan isi: `PetaMini.tsx` dan `PetaBesar.tsx` menggambar gambar medan di bawah halte, kejadian yang sudah terlihat, label zona (peta besar), dan panah diri; `PetaKelas.tsx` memakai gambar 4 px per ubin dengan `image-rendering: pixelated` dan titik pemain menurut usulan 6; teks dan gaya; serta uji unit, ujung ke ujung, dan tangkapan layar empat ukuran. Kejadian yang belum terlihat tetap tidak digambar, dan peta kelas tetap tanpa letak kejadian (JFR-28). Tanpa migrasi, tanpa perubahan protokol, dan tanpa perubahan server.
- Ukuran: M.
- Plan lanjutan: bagian "Plan lanjutan JS-23 — Peta bermedan" di akhir entri ini (26 Nov 2026).

### Garis besar JS-18 — Teropong dan Angkot (Plan lanjutan saat dimulai)

- Memenuhi: JFR-25 dan JFR-26 (lima skill); PRD 8.5 dan 9; Design System 3.3, 3.4, 9, 10, dan 13; Architecture 6.3, 8.2, 8.5, dan 12.1.
- Bergantung pada: JS-23 Selesai, PC-2 Disetujui, dan jawaban KT-16 sampai KT-18.
- Perkiraan isi: aturan murni di `inti/aturan.ts` dan `server/jejak-setara/src/ruang/skill-ruang.ts` (Teropong, Angkot, dan jangkauan halte); inti ruang (kotak baru, `pakai_skill` dengan halte, pengungkapan Teropong di putaran 100 ms, dan pindah halte lewat `koreksi`); `inti/ruang.ts` dan dialog Ruang baru (lima skill); HUD (usulan 7); peta besar mode pilih halte dan lingkaran Teropong; teks dan bunyi (`sfx_kotak`, `sfx_skill`); daftar skill aktif di detail dan hasil ruang; `simulasi-beban.mjs`; serta uji unit, server, ujung ke ujung, dan `sim:beban` (wajib, karena protokol dan inti ruang berubah). Protokol menurut usulan 8. Tanpa migrasi D1.
- Ukuran: L.

### Permintaan untuk Sesi C (diteruskan pemilik proyek sesudah Gerbang 1)

Sesi C menjawab di `Daftar_Aset.md`. Angka di bawah memakai pilihan saran; bila pemilik proyek memilih lain di usulan 3 sampai 5, Sesi A memperbarui permintaan ini di ZIP berikutnya. **Gerbang 1 (25 Nov 2026) memilih semua saran, jadi PC-1 dan PC-2 sudah final, dan PC-3 tidak diperlukan (KT-18 a).**

**PC-1 Gambar medan peta (untuk JS-23).**

- Berkas baru di folder baru `app/jejak-setara/assets/peta/`: `peta_medan_1.png` (160 × 100 px, 1 px per ubin), `peta_medan_2.png` (320 × 200 px, 2 px per ubin), dan `peta_medan_4.png` (640 × 400 px, 4 px per ubin). Pola nama baru `peta_medan_{n}.png`, dengan n piksel per ubin.
- Isi: kampung masa siang seperti di dunia: bahan tanah (rumput, setapak, paving, semen, pasir, aspal, air, dan air dalam), marka bila terbaca, bangunan dan objek beserta bagian atasnya (atap dan tajuk pohon), pagar, dan jembatan, dengan gerbang lobi dalam keadaan terbuka.
- Tanpa: tokoh, avatar, penanda, kotak bantuan, titik kejadian atau tanda tempatnya, tulisan, dan garis pindai.
- Letak: ubin (x, y) tepat menempati piksel x·n sampai (x+1)·n − 1 dan y·n sampai (y+1)·n − 1, agar antarmuka menaruh halte, kejadian, panah, dan titik pemain dengan rumus yang sama.
- Warna: hanya 36 warna palet, tanpa piksel semi-transparan.
- Keterbacaan, diperiksa di pratinjau: jalan aspal dan gang tetap bersambung di ketiga ukuran; laut, sungai, dan pantai terbaca; bangunan penanda zona tampak sebagai blok atap berwarna khasnya; dan pohon tampak bila muat.
- Anggaran: `peta_medan_1.png` ≤ 4 KB, `peta_medan_2.png` ≤ 8 KB, dan `peta_medan_4.png` ≤ 20 KB, bertiga ≤ 32 KB (pengecilan sederhana di percobaan 1: 1,2 KB, 3,3 KB, dan 9,6 KB).
- Dibangun dari sumber peta oleh `peta:build` atau `assets:build:jejak`, dengan pemeriksaan yang gagal bila sumber peta berubah tanpa membangun ulang ketiga gambar (misalnya memakai sidik `sumber` yang sama dengan `kampung_gambar.json`).
- Manifest: kelompok baru `PETA` di `manifest.ts`, misalnya `export const PETA = { medan1: url, medan2: url, medan4: url }`; bentuk akhirnya disepakati di Plan lanjutan JS-23. Layar kelas mengimpor `peta_medan_4.png` langsung, karena konsol tidak mengimpor manifest (P-35 JS-10).
- Kredit di `CREDITS.md`, dan pratinjau `preview/peta_medan.png`: ketiga gambar diperbesar, tiruan peta mini 112 × 75 px pada rasio 1 dan 2,625, peta besar 3 px per ubin, dan peta kelas 1024 × 768.

**PC-2 Kotak teropong dan karcis di `kampung.json` (untuk JS-18).**

- `teropong`: tiga kotak di Z6, tersebar di bagian barat, tengah, dan timur zona itu (Z6 selebar 100 ubin), seperti pola tiga kotak per jenis per zona.
- `karcis`: satu kotak di dekat setiap halte (empat kotak), 1–3 ubin dari titik halte, di sel bebas, bukan di titik halte itu sendiri, di luar ruang kosong 3 × 3 titik kejadian, dan sedikitnya 2 ubin dari kotak lain.
- Semua lolos uji peta yang ada (terjangkau dari titik muncul dan jalan tetap selebar 2 ubin), dan kedua berkas peta tetap ≤ 60 KB gzip. Gambar kotak dan ikonnya sudah Disetujui (T-07, T-08, I-04, dan I-05), jadi tidak ada aset gambar baru.
- Bila PC-1 sudah ada, gambar medan ikut dibangun ulang dengan perintah yang sama, walaupun kotak tidak digambar di medan.

**PC-3 Halte di sisi barat (hanya bila KT-18 b).** Sesi C menilai jalan aspal di Z1, Z5, dan Z6, lalu mengusulkan letak halte baru beserta objek halte dan rambunya.

**Status lama.** C-14, C-15, C-16, dan C-18 sudah diterapkan Sesi A (Plan JS-13 dan Gerbang 1 JS-15), tetapi `Daftar_Aset.md` masih menulis "Diajukan"; Sesi C bisa mengubahnya menjadi Diterapkan.

### Rencana rilis v1.1

1. JS-21, JS-23, dan JS-18 masing-masing melewati Specify, Build, dan Test, lalu di-push. "Jejak: uji" memasang setiap bagian di lingkungan uji, dan pemilik proyek mencobanya di sana.
2. Sesudah JS-18 Selesai, Sesi A menulis `rilis/v1.1.md` (templat 12.4): fitur, migrasi D1 (tidak ada), protokol (5 ke 6 bila usulan 8a), pemeriksaan sesudah rilis, risiko, dan cara kembali.
3. Pemilik proyek membalas `Rilis: v1.1`, lalu menjalankan "Jejak: produksi" dengan nomor `v1.1` di luar jam pelajaran (sore sesudah sekolah, malam, atau akhir pekan). Alur kerja menolak berjalan selama ada ruang produksi yang belum ditutup, dan kotak darurat tidak dicentang.
4. Sesudah hijau: `/api/sehat` produksi menjawab protokol 6; satu ruang uji dengan dua HP untuk Teropong, Angkot, peta bermedan, dan musik di layar kelas; lalu ruang ditutup. HP, layar kelas, dan konsol yang masih terbuka dengan versi lama diminta memuat ulang.
5. Cara kembali: **Workers & Pages → jejak-setara → Deployments**, pilih versi v1.0, lalu **Rollback**. D1 tidak berubah, jadi data tidak perlu dipulihkan; protokol kembali ke 5, dan klien memuat ulang sekali lagi.
6. Sesudah v1.1: verifikasi Bagian A di konsol produksi bila belum selesai, Plan lanjutan JS-16d (panduan guru yang memuat peta bermedan, Teropong, Angkot, dan tombol Musik, serta tautan galeri), lalu uji coba kelas.

### Risiko

1. **Menunggu Sesi C.** Build JS-23 dan JS-18 menunggu PC-1 dan PC-2 Disetujui. Penanganannya: permintaan diteruskan sesudah Gerbang 1, dan JS-21 dibangun sambil menunggu.
2. **Protokol 6.** Klien lama diminta memuat ulang. Penanganannya: rilis di luar jam pelajaran, dan alur kerja menahan rilis selama ada ruang produksi terbuka.
3. **Pindah halte dan pemeriksaan gerak.** Server berwenang atas posisi baru, anggaran jarak diatur ulang, dan avatar di layar lain berpindah tanpa meluncur. Diuji di server, ujung ke ujung, dan `sim:beban`.
4. **Teropong membuka letak kejadian.** Sesuai Architecture 12.1 (lokasi dikirim lewat skill), dibatasi radius 12 ubin dan muatan 1.
5. **HUD padat di HP kecil.** Maket menunjukkan jarak yang aman; tangkapan layar Test memakai tiga ukuran HP dan laptop, dan kotak aman panah Kompas disesuaikan.
6. **Peta kelas dari 8 m.** Titik pemain di atas medan diperiksa saat uji coba kelas (usulan 6).
7. **Musik mengganggu.** Bisa dimatikan sendiri tanpa mematikan efek (usulan 3a JS-21) dan berhenti sejak ronde selesai.
8. **Ukuran kode.** Layar pemain 140,52 KB dari 200 KB. JS-18 diperkirakan +3 sampai +5 KB (pembanding JS-09: +4,64 KB), dan JS-23 sekitar +1 KB.
9. **Galeri.** Setiap ZIP dicek dengan `build:pages`, dan ke-178 berkas harus identik byte.

### Tanggapan permintaan Sesi B dan C (Plan v1.1, 25 Nov 2026)

Dibaca dari ZIP `main` 25 Nov 2026: `naskah/STATUS.md` (23 Nov 2026) dan `Daftar_Aset.md` (versi 1.3, 23 Nov 2026).

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| A-1 sampai A-18 (Sesi B) | Berbagai permintaan sampai 23 Nov 2026 | Semuanya sudah diterapkan; tidak ada A-19 | Tidak ada |
| C-14, C-15, C-16, dan C-18 (Sesi C) | Dokumen efek suara, musik latar, dan `atas_tambahan.py` | Sudah diterapkan (Plan JS-13 dan Gerbang 1 JS-15), tetapi `Daftar_Aset.md` masih menulis "Diajukan". C-16 kini dipakai JS-21 | Tidak ada; Sesi C bisa mengubah statusnya |

### Catatan Plan yang ditanggapi

| Catatan di "Catatan untuk Plan berikutnya" | Tanggapan |
|---|---|
| Plan JS-18 (dari Plan JS-09): kotak teropong dan karcis belum ada di `kampung.json`, dan `skillAktif` dibuka untuk keduanya | PC-2 dan garis besar JS-18 |
| Plan JS-18 (dari Specify JS-09): tiga tempat di lengkung, kotak aman panah Kompas, dan `SKILL_P0` | Percobaan 5 dan usulan 7 |
| Plan JS-18 (dari Build JS-09): empat pasangan ukuran HP | Percobaan 5 memakai ketiga ukuran dunia |
| Plan JS-21 (dari Plan JS-13): musik M-01 di layar kelas | Rencana rinci JS-21 |

- Dependensi baru: tidak ada untuk ketiga fitur.
- Ukuran: L secara keseluruhan: JS-21 S, JS-23 M, dan JS-18 L.

### Specify JS-21 (25 Nov 2026)

Dikerjakan dalam mode ZIP dari ZIP `main` 25 Nov 2026 ditambah isi ZIP Gerbang 1 rencana v1.1. Spesifikasinya [JS-21-musik.md](specs/JS-21-musik.md), dengan 17 butir perilaku dan 17 kriteria penerimaan.

- **Keputusan Gerbang 1 yang diterapkan di dokumen utama:** AGENTS versi 0.10 (bagian 5), PRD (17, KT-15 sampai KT-18 di bagian 20, dan 21), Design System (3.6, 12, dan 13), serta Architecture (6.2, 10.9, dan 11.3).
- **Keputusan penting di spesifikasi:**
  - Musik berbunyi hanya bila suara nyala, musik nyala, konteks berjalan, berkas terurai, dan status `lobi` atau `main`. Selama pita "Menyambung ulang…" tampil, musik mengikuti status terakhir (P-1 dan P-2).
  - Satu posisi musik per tab, yang dilanjutkan setiap kali musik berbunyi lagi (P-4; D-3), dengan masuk dan keluar pelan 80 ms lewat penguat musik sendiri (P-5).
  - Tombol Musik dan tombol suara berada dalam satu kelompok, dan tulisan "Klik untuk menyalakan suara" menjadi unsur pertama kelompok itu, sehingga tombol tidak bergeser (P-8).
  - Kepala dan bilah saat bermain memakai ruang kanan 24u (P-9). Pengukuran Specify menemukan bahwa di v1.0 tombol suara sudah menutupi sebagian "Sisa …" di bilah saat bermain pada ketiga ukuran layar kelas; ruang kanan baru sekaligus memperbaikinya.
  - Musik diunduh saat konteks dibuat bila musik nyala, atau saat musik pertama kali dinyalakan sesudahnya (P-13), sehingga guru yang mematikan musik tidak mengunduh 0,81 MB. Ini merinci usulan JS-21 5a.
  - Atribut `data-musik` di `.js-kelas` untuk uji ujung ke ujung (P-16).
- **Pengukuran di luar repositori** (CSS asli dan huruf VT323 di Chromium, 25 Nov 2026): tombol Musik 50 × 48 px di 1024 × 768, 62 × 48 px di 1280 × 720, dan 89 × 48 px di 1920 × 1080. Dengan ruang kanan 24u, jarak isi kanan kepala lobi dan podium ke tombol Musik 11, 27, dan 60 px, dan jarak "Sisa …" ke tombol Musik 13, 30, dan 65 px. Pada kode v1.0, tombol suara bertumpuk dengan "Sisa …" di ketiga ukuran, dan dengan isi kanan kepala lobi dan podium di 1024 × 768 (2 px).
- **DRAF yang menunggu pemilik proyek:** D-1 tampilan tombol Musik saat mati (saran: tulisan tetap, bercoret, di latar `mist`), D-2 tulisan "Klik untuk menyalakan suara" di lobi sebelum klik pertama (saran: tampil), dan D-3 posisi musik saat ronde dimulai (saran: lanjut).
- **Berkas Sesi B dan C:** tidak ada permintaan baru sejak Plan v1.1; tidak disentuh.
- **Galeri:** `build:pages` tetap 178 berkas identik byte.

### Build dan Test JS-21 (25 Nov 2026)

Dikerjakan dalam mode ZIP sesudah `Spesifikasi disetujui: JS-21` (D-1 sampai D-3 = a). Laporannya [JS-21-hasil.md](tests/JS-21-hasil.md), dengan keputusan **Lulus**; AC-15 menunggu pemeriksaan manual pemilik proyek di lingkungan uji.

- **Kode:** `admin/kelas/suara-kelas.ts` (musik: unduhan sekali, putar berulang, posisi, masuk dan keluar pelan 80 ms, pilihan `jejak:musik-kelas`, dan `pantau()`), `admin/kelas/LayarKelas.tsx` (kapan musik berbunyi, kelompok tombol Musik dan suara, `U`, tulisan tertahan, dan `data-musik`), `admin/kelas/tampilan-kelas.ts` (`musikSeharusnya` dan `posisiMusik`), `teks-konsol.ts` (lima teks), dan `styles/kelas.css` (kelompok tombol, tombol Musik, dan ruang kanan 24u).
- **Uji:** 9 uji unit musik di `__tests__/pengaturan/suara.test.ts`, uji teks JS-21 di `__tests__/kerangka.test.ts`, dan pemeriksaan musik di alur `e2e/jejak-setara/kelas.uji.ts`, dengan 15 tangkapan layar kepala di `tests/JS-21/`.
- **Hasil:** semua perintah resmi lulus. Uji server dijalankan dalam dua kelompok dan uji ujung ke ujung dalam delapan kelompok, karena batas waktu per perintah. Kode layar pemain tidak berubah (140,52 KB), potongan layar kelas naik 0,88 KB, kode konsol awal naik 0,10 KB, dan musik latar 826,92 KB dari 1 MB.
- **Temuan:** kenaikan konsol 0,10 KB karena teks baru (diterima pemilik proyek), dua galat ESLint lama dari v1.0 (dicatat untuk Plan lanjutan JS-23), dan satu uji jaringan yang lulus saat diulang. Kunci di tabel Teks spesifikasi ditulis lengkap (`kelas.musik`) agar uji teks bisa membacanya; isi teksnya tidak berubah.
- **Tangkapan layar lama:** uji ujung ke ujung juga menulis ulang tangkapan layar fitur lama (misalnya `tests/JS-10/`). Berkas itu tidak disertakan, agar tetap menjadi catatan fitur masing-masing.
- **Galeri:** `build:pages` tetap 178 berkas identik byte.

### Plan lanjutan JS-23 — Peta bermedan (26 Nov 2026)

- Status: **Selesai (26 Nov 2026)**. Spesifikasi [JS-23-peta-medan.md](specs/JS-23-peta-medan.md) disetujui 26 Nov 2026 (D-1 sampai D-3 = a), lalu dibangun dan diuji pada hari yang sama: laporan [JS-23-hasil.md](tests/JS-23-hasil.md), lulus; AC-17 menunggu pemeriksaan manual pemilik proyek di lingkungan uji. Disetujui 26 Nov 2026 dengan `Setuju: JS-23` (usulan 1 sampai 9 = a). Sebelumnya: **Direncanakan (26 Nov 2026)**. Dasar: Gerbang 1 rencana v1.1 (usulan 3a sampai 6a: peta mini seluruh kampung dengan medan, satu gambar masa siang, tiga ukuran gambar, dan titik pemain 3 ubin bergaris ganda), garis besar JS-23 di atas, dan penutup PC-1 Sesi C. Dikerjakan dalam mode ZIP dari ZIP `main` sesudah commit `c1c1a86` (26 Nov 2026). Maket diperlihatkan di balasan Gerbang 1 dan tidak disimpan di repositori.
- Memenuhi: JFR-11 dan JFR-28 (peta mini, peta besar, dan peta kelas bermedan; kalimatnya ditulis ulang di Specify); PRD 17 (versi 1.1); Design System 3.3, 3.6, 9, 10, dan 14; Architecture 3, 9, 10.9, 11.2, dan 11.3; Permintaan C-20 (dan C-19 untuk JS-18); catatan Plan dari Test JS-21.
- Bergantung pada: JS-21 Selesai (26 Nov 2026) dan PC-1 Selesai (G-01 sampai G-03 Disetujui 26 Nov 2026; kelompok `PETA` di `manifest.ts`).
- File yang dibuat/diubah (perkiraan, dipastikan di Specify):
  - **Layar pemain.** `pemain/PetaMini.tsx` (gambar medan dari kanvas simpanan, pilihan gambar menurut rasio, dan warna zona sebagai cadangan), `pemain/PetaBesar.tsx` (gambar `medan4` di kanvas, label zona di sudut zona, dan urutan lapisan), `pemain/LayarDunia.tsx` (memuat gambar medan dan menggambar ulang peta mini sesudah gambar siap), serta `styles/jejak.css`.
  - **Layar kelas dan konsol.** `admin/kelas/PetaKelas.tsx` (gambar medan, ikon zona, dan titik bergaris ganda), `admin/kelas/LayarKelas.tsx` (memuat gambar medan di lobi dan perbaikan ESLint Perbesar QR), `admin/halaman/DetailRuang.tsx` (perbaikan ESLint), serta `styles/kelas.css` (kotak zona berwarna dihapus).
  - **Uji.** Uji unit di `__tests__/dunia/` (pilihan gambar, ukuran kanvas simpanan, dan cadangan) dan `__tests__/kelas/` (letak titik dan ikon); uji ujung ke ujung `dunia.uji.ts` dan `kelas.uji.ts`; tangkapan layar di `tests/JS-23/`.
  - **Dokumen.** `specs/JS-23-peta-medan.md` dan `tests/JS-23-hasil.md`; PRD JFR-11, JFR-28, dan 21; Design System 3.3, 3.6, 9, dan 10; Architecture 9 dan 10.9; dokumen ini. Design System 14 dan Architecture 3, 11.2, serta 11.3 sudah diubah di ZIP ini (C-20).
  - **Tidak disentuh:** server, `inti/`, protokol, `manifest.ts` dan gambar medan, sumber peta dan `kampung.json`, teks pemain dan konsol (tidak ada teks baru; dipastikan di Specify), berkas Sesi B dan C, `package.json`, lockfile, alur kerja, `wrangler.jsonc`, Sehari Setara, dan galeri.
- Migrasi D1: tidak ada.
- Pesan protokol baru/berubah: tidak ada (`PROTOKOL_VERSI` tetap 5).
- Aset yang dibutuhkan: G-01 sampai G-03 (`peta/peta_medan_1.png`, `peta_medan_2.png`, dan `peta_medan_4.png`; Disetujui 26 Nov 2026), ikon zona, ikon peta mini, dan `tanda_diri` (Disetujui 6 Nov 2026). Tidak ada aset baru.
- Hasil percobaan risiko: bagian "Hasil percobaan risiko" di bawah.
- Usulan: bagian "Usulan" di bawah.
- Keputusan terbuka yang perlu dijawab: tidak ada KT baru. JFR-11 dan JFR-28 ditulis ulang di Specify sesuai Gerbang 1 rencana v1.1, dan usulan 5 mengubah D-3 JS-07 (letak label zona).
- Dependensi baru: tidak ada.
- Risiko: bagian "Risiko" di bawah.
- Ukuran: M.

#### Pemeriksaan awal (26 Nov 2026)

- ZIP sesuai keadaan yang disebut pemilik proyek: `Daftar_Aset.md` versi 1.6 (26 Nov 2026) mencatat penutup PC-1 dan PC-2; G-01 sampai G-03 ada di `assets/peta/` (160 × 100 px, 18 warna, 1,8 KB; 320 × 200 px, 22 warna, 4,0 KB; 640 × 400 px, 25 warna, 9,9 KB) dengan sidik yang sama; dan `PETA = { medan1, medan2, medan4 }` ada di `manifest.ts`.
- JS-21: pemilik proyek menyatakan JS-21 Selesai (26 Nov 2026), jadi baris tabel status diubah. Laporan JS-21 tidak diubah: butir AC-15 (pemeriksaan musik manual) tetap "Menunggu" sampai pemilik proyek menyebut hasil pemeriksaannya. Bila ada yang tidak sesuai, perbaikannya masuk sebelum rilis v1.1.
- Folder `docs/jejak-setara/audit/` tidak ada. `naskah/STATUS.md` (23 Nov 2026) tidak memuat permintaan baru, sedangkan `Daftar_Aset.md` memuat Permintaan C-19 dan C-20 (tabel tanggapan di bawah).
- `install --frozen-lockfile` berhasil dalam 25 detik, dan `build:pages` dasar menghasilkan 178 berkas.

#### Keadaan sekarang (v1.0)

- Peta mini digambar ulang hanya saat pemain pindah ubin, berbelok, ukuran berubah, atau penanda berubah. Ikonnya dimuat saat layar dunia terpasang di lobi, tanpa menahan tombol Masuk.
- Di peta besar, label zona di tengah setiap zona berada di atas penanda kejadian dan halte, karena digambar sesudahnya.
- Peta kelas memakai kotak zona 55% dan titik 2,5 ubin bergaris `ink` 0,5 ubin. Warna kotak zonanya berbeda dengan peta mini untuk Z3, Z6, Z7, dan Z8; perbedaan itu ikut hilang bersama kotak zona.
- `PETA` belum dipakai kode. Ketiga gambar sudah menjadi berkas berhash di build, tetapi belum dihitung sebagai aset layar pemain.
- Tidak ada uji unit atau ujung ke ujung yang memeriksa warna zona atau kotak zona (pencarian `js-kelas-zona`, `WARNA_ZONA`, dan `gambarZona`).

#### Hasil percobaan risiko

Dikerjakan 26 November 2026 di luar repositori, pada salinan ZIP `main` dengan dependensi terpasang, CSS hasil `build:jejak`, dan Chromium 1243 tanpa GPU. Salinan percobaan tidak ikut ZIP.

1. **Skala tampil.**
   - Peta mini (peta 112 × 70 px CSS, 0,7 px CSS per ubin): rasio 1 memakai `medan1` diperkecil 0,7 kali (112 × 70 piksel perangkat), rasio 1,5 `medan1` × 1,05, rasio 2 `medan2` × 0,7, rasio 2,625 `medan2` × 0,92 (294 × 184 piksel perangkat), dan rasio 3 `medan2` × 1,05.
   - Peta besar (skala bulat JS-07 P-38): HP 731 × 411 memakai 3 px CSS per ubin atau 7,875 piksel layar (`medan4` × 1,97); HP 640 × 360 rasio 3 dan dunia 610 × 343 memakai 2 px CSS (× 1,5 dan × 1,31); laptop 1280 × 720 memakai 6 px (× 1,5); 1024 × 768 (dunia 960 × 540) memakai 4 px (× 1, pas); dan 1920 × 1080 memakai 9 px (× 2,25).
   - Peta kelas: 3,15 px per ubin di 1024 × 768, 3,94 di 1280 × 720, dan 5,89 di 1920 × 1080, sehingga titik 3 ubin selebar 9,4, 11,8, dan 17,7 px (titik v1.0: 7,9, 9,8, dan 14,7 px).
2. **Keutuhan jalan di peta mini.** Piksel aspal hasil Chromium dikelompokkan menjadi bagian yang bersambung. Rasio 1: 3 bagian, terbesar 99,4% (sumber `medan1`: 3 bagian, 99,5%); rasio 1,5: 3 bagian, 99,6%; rasio 2: 27 bagian, 97,0% (sumber `medan2`: 57 bagian, 97,1%); rasio 2,625: 53 bagian, 96,6%; rasio 3: 57 bagian, 97,3%. Jaringan jalan tetap satu kesatuan, dan bagian kecil yang terpisah sudah terpisah di sumbernya (marka dan angkot yang parkir). Ini menjawab risiko yang dicatat Sesi C bahwa peta mini rasio 1 membuang sebagian piksel `medan1`.
3. **Waktu menggambar ulang peta mini** (CPU diperlambat 6 kali, 200 kali gambar ulang, median): v1.0 0,1–0,5 ms; medan dari kanvas simpanan 0,1–0,2 ms; medan yang diperkecil langsung setiap kali 0,1 ms di rasio di bawah 2 dan 0,6–0,9 ms di rasio 2 ke atas. Nilai p95 semua cara 1,4–8 ms karena derau mesin agen.
4. **Maket peta mini** (empat varian di rasio 1, 1,5, 2,625, dan 3): medan tanpa penghalusan terbaca di semua rasio (jalan, laut, sungai, sekolah, pasar, dan atap), dan halte, penanda kejadian, serta panah diri tetap menonjol. Garis batas zona tipis memotong jalan dan atap, sedangkan versi yang dihaluskan kabur di rasio 1.
5. **Label zona menutupi penanda kejadian di peta besar.** Bila ke-96 titik kejadian sudah terlihat, label zona v1.0 (di tengah zona) menutupi sebagian penanda di 34 titik dan separuh atau lebih di 23 titik pada HP 731 × 411; 62 dan 45 titik pada HP 640 × 360 dan dunia 610 × 343; 21 dan 15 pada 1024 × 768; 11 dan 5 pada 1280 × 720; serta 4 dan 2 pada 1920 × 1080. Dengan label di sudut kiri atas zona: 31 dan 13 (HP 731 × 411), 57 dan 33 (dunia 610 × 343), 13 dan 6 (1024 × 768), 9 dan 5 (1280 × 720), serta 1 dan 0 (1920 × 1080). Masalah ini sudah ada di v1.0, tetapi di peta bermedan label di tengah juga menutupi bangunan penanda zona seperti sekolah dan pasar.
6. **Ketajaman peta besar.** Di 1280 × 720, `medan4` yang diperbesar 1,5 kali lebar pikselnya sedikit tidak rata, tetapi batang pohon, pagar bertiang, dan semak tetap tampak. `medan2` yang diperbesar 3 kali rata, tetapi pohon menjadi kotak dan rincian 4 px per ubin hilang.
7. **Titik pemain di peta kelas.** Garis dalam putih berkontras di bawah 3 : 1 pada 81,8% piksel medan (rumput, `mist`, dan `cream`), sedangkan garis luar `ink` di bawah 3 : 1 hanya pada 3,7% piksel (warna gelap seperti `dusk` dan `ink`). Setiap warna medan berkontras sedikitnya 3,8 : 1 dengan salah satu garis; yang terendah `sky-d`, 3,8 : 1 terhadap keduanya. Di maket 1024 × 768, garis yang ikut skala peta (0,35 ubin, sekitar 1 px) kurang menonjol, sedangkan garis bertebal tetap (putih 2 px dan `ink` 1,5 px di luarnya) jelas di ketiga ukuran. Garis batas zona putus-putus `cream` dan `ink` membuat peta kelas tampak penuh garis.
8. **Prototipe dan ukuran.** Prototipe kecil di salinan percobaan (peta mini dari kanvas simpanan, `medan4` di peta besar, label di sudut, dan peta kelas bermedan) lulus `build:jejak` dan `tsc`. Kode layar pemain naik dari 140,52 ke 140,84 KB (+0,32 KB), konsol awal dari 137,08 ke 137,09 KB, potongan layar kelas dari 11,13 ke 11,17 KB, dan aset layar pemain dari 233,46 ke 249,07 KB (251 menjadi 254 berkas). Satu HP hanya mengunduh paling banyak 14 KB dari ketiga gambar. Alamat `peta_medan_4.png` untuk layar kelas masuk potongan bersama yang sudah dimuat layar kelas untuk efek suara, bukan konsol awal.
9. **Dua galat ESLint lama** (catatan Plan dari Test JS-21) masih ada. Perbaikan percobaan: `setKini(Date.now())` dipindah dari efek ke tempat kode masuk ulang diterima (`DetailRuang.tsx`), dan Perbesar QR memakai nilai turunan dari pilihan dan status lobi sebagai ganti efek (`LayarKelas.tsx`). ESLint kedua berkas menjadi 0 masalah, dan `tsc` bersih.
10. **Galeri.** `build:pages` sesudah semua dokumen ZIP ini diubah: 178 berkas identik byte dengan build dasar.

#### Usulan

1. **Bentuk `PETA`** (Permintaan C-20).
   - (a, saran) Tetap `PETA = { medan1, medan2, medan4 }` berisi alamat berkas, seperti yang ditulis Sesi C. Ukuran setiap gambar adalah ukuran peta dikali n, dan uji `aset-manifest` Sesi C sudah memeriksanya, jadi Sesi C tidak perlu mengubah apa pun. Layar kelas tetap mengimpor `peta_medan_4.png` langsung (P-35 JS-10).
   - (b) Bentuk `Gambar` (`url`, `lebar`, dan `tinggi`): seragam dengan kelompok lain, tetapi `build_jejak.py` dan uji Sesi C ikut berubah tanpa manfaat bagi JS-23.
2. **Menggambar peta mini** (percobaan 2 sampai 4).
   - (a, saran) Gambar menurut rasio (usulan 3a: `medan2` di rasio 2 ke atas dan `medan1` di bawahnya) diperkecil sekali tanpa penghalusan ke kanvas simpanan seukuran peta, lalu kanvas itu disalin setiap kali peta mini digambar ulang, di bawah halte, penanda kejadian, dan panah diri. Kanvas simpanan dibuat lagi hanya bila rasio atau ukuran berubah. Selama gambar belum termuat atau gagal dimuat, peta mini memakai warna zona v1.0.
   - (b) Diperkecil langsung setiap gambar ulang: kodenya lebih pendek, tetapi 0,6–0,9 ms per gambar ulang di rasio 2 ke atas pada CPU yang diperlambat 6 kali.
   - (c) Dihaluskan: kabur di laptop rasio 1.
3. **Garis batas zona** (percobaan 4 dan 7).
   - (a, saran) Tanpa garis di ketiga peta. Daerah zona terbaca dari medannya (rumah dan gang, sekolah, pasar, dan pantai), peta besar tetap berlabel nama dan ikon zona, dan peta kelas tetap berikon zona di sudut setiap zona.
   - (b) Garis tipis `ink` di peta mini dan garis putus-putus `cream` dan `ink` di peta besar serta peta kelas: batasnya tegas, tetapi garis memotong jalan dan atap.
   - (c) Garis hanya di peta besar.
4. **Gambar peta besar** (percobaan 1 dan 6).
   - (a, saran) Selalu `medan4` (usulan 5a), di kanvas tanpa penghalusan dengan skala bulat JS-07 P-38 yang sama, sehingga zebra cross, garis lapangan, dan pohon tetap tampak. Lebar piksel yang sedikit tidak rata pada pembesaran 1,31 sampai 2,25 kali diterima. Warna zona hanya cadangan selama gambar belum siap.
   - (b) Gambar yang pas kelipatan bulat bila ada (misalnya `medan2` × 3 di 1280 × 720 dan HP 640 × 360 rasio 3): pikselnya rata, tetapi rincian hilang, dan hanya berlaku di 2 dari 6 ukuran yang diukur.
5. **Label zona dan urutan lapisan di peta besar** (percobaan 5).
   - (a, saran) Urutan dari bawah: medan, label zona, halte, penanda kejadian, lalu "Kamu di sini", sehingga tidak ada penanda yang tertutup label. Label pindah dari tengah ke sudut kiri atas zonanya (3 px dari tepi zona), agar bangunan penanda di tengah zona tetap tampak dan label lebih jarang bertumpuk dengan penanda. Ini mengubah D-3 JS-07, yang menaruh nama zona di tengah zona.
   - (b) Label tetap di tengah, tetapi di bawah penanda: perubahannya paling kecil, tetapi sekolah dan pasar tertutup label.
   - (c) Seperti v1.0: sampai 45 dari 96 titik kejadian tertutup separuh atau lebih di HP kecil.
6. **Peta kelas** (percobaan 7; merinci usulan 6a).
   - (a, saran) `peta_medan_4.png` di elemen `<image>` dengan `image-rendering: pixelated`, lalu ikon zona 7 × 7 ubin di sudut kiri atas setiap zona (seperti v1.0), lalu titik pemain. Titik 3 × 3 ubin berpusat 0,75 ubin di atas titik kaki, berisi warna tas, dengan garis dalam putih 2 px dan garis luar `ink` 1,5 px yang tebalnya tetap dalam piksel layar. Kotak zona berwarna dihapus. Pemain terputus tetap pucat 40%, dan titik tetap bergerak halus 0,5 detik di antara dua kiriman.
   - (b) Garis ikut skala peta (0,35 ubin): sekitar 1 px di 1024 × 768, sehingga kurang menonjol.
7. **Pemuatan gambar medan.**
   - (a, saran) Layar pemain mulai memuat gambar peta mini sesuai rasio dan `medan4` saat layar dunia terpasang di lobi, seperti ikon peta mini, tanpa menahan tombol Masuk. Layar kelas mulai memuat `peta_medan_4.png` saat terbuka di lobi. Ronde biasanya dimulai sesudah gambar termuat. Bila belum, peta mini dan peta besar memakai warna zona, dan peta kelas tampil polos sebentar.
   - (b) Termasuk aset yang ditunggu sebelum tombol Masuk aktif: medan pasti ada sejak awal, tetapi masuk lobi sedikit lebih lambat di jaringan lemah.
   - (c) `medan4` baru dimuat saat peta besar pertama kali dibuka: hemat 10 KB bagi pemain yang tidak membukanya, tetapi peta besar sekilas tampil tanpa medan.
8. **Dua galat ESLint lama** (catatan Plan dari Test JS-21; percobaan 9).
   - (a, saran) Diperbaiki di Build JS-23 seperti percobaan 9, tanpa mengubah perilaku. Uji ujung ke ujung kode masuk ulang dan Perbesar QR yang sudah ada menjadi pengamannya, dan ESLint Jejak menjadi 0 galat.
   - (b) Ditunda sampai fitur yang menyentuh kedua berkas itu.
9. **Ukuran dan uji** (catatan Test JS-21).
   - (a, saran) Kriteria ukuran ditulis sebagai batas kenaikan: kode layar pemain paling banyak +1 KB gzip, konsol awal paling banyak +0,2 KB, potongan layar kelas paling banyak +0,5 KB, dan aset layar pemain paling banyak +16 KB. Uji unit untuk pilihan gambar, ukuran kanvas simpanan, cadangan, dan letak titik; uji ujung ke ujung untuk piksel medan di peta mini dan peta besar, urutan lapisan, serta peta kelas; tangkapan layar di empat ukuran wajib ditambah HP 640 × 360; dan pemeriksaan manual di proyektor. Uji ujung ke ujung dijalankan dalam kelompok kecil. `sim:beban` tidak wajib, karena protokol, inti ruang, dan kiriman ke D1 tidak berubah.
   - (b) Tangkapan layar hanya di empat ukuran wajib AGENTS 4.4, tanpa HP 640 × 360.

#### Tanggapan permintaan Sesi B dan C (Plan lanjutan JS-23, 26 Nov 2026)

Dibaca dari ZIP `main` sesudah commit `c1c1a86`: `naskah/STATUS.md` (23 Nov 2026) dan `Daftar_Aset.md` (versi 1.6, 26 Nov 2026).

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| C-19 (Sesi C) | Di Build JS-18, dalam commit yang sama dengan `PC-2-kotak.zip`, uji `skill-ruang` menjadi 31 kotak; periksa `skill.uji.ts`, `KOTAK_MENUNGGU_MAKS`, dan komentar "ke-24 kotak" | Diterima, dikerjakan di Build JS-18 dengan `PC-2-kotak.zip` terlampir (KT-C34 a), bukan di JS-23. JS-23 tidak mengubah `kampung.json`, kotak, sumber peta, maupun gambar medan, dan ujinya tidak memeriksa nilai sidik, karena ZIP itu membawa gambar medan bersidik baru | Catatan Build JS-18 di "Catatan untuk Plan berikutnya"; berkas tidak berubah sekarang |
| C-20 (Sesi C) | Catat gambar medan di Design System 14 dan Architecture 3, 11.2, dan 11.3 | Diterapkan di ZIP ini dengan bentuk `PETA` yang sekarang (usulan 1a). Pemakaian setiap gambar ditulis di Specify JS-23 (Design System 3.3, 3.6, 9, dan 10; Architecture 9 dan 10.9) | Design System 14; Architecture 3, 11.2, dan 11.3 |
| A-1 sampai A-18 (Sesi B) | Berbagai permintaan sampai 23 Nov 2026 | Semuanya sudah diterapkan; tidak ada A-19 | Tidak ada |

Sesi C bisa mengubah status C-20 menjadi Diterapkan dan C-19 menjadi Diterima (dikerjakan di Build JS-18).

#### Catatan Plan yang ditanggapi

| Catatan di "Catatan untuk Plan berikutnya" | Tanggapan |
|---|---|
| Plan lanjutan JS-23 (dari Test JS-21): dua galat ESLint lama | Percobaan 9 dan usulan 8 |
| Specify JS-23 dan JS-18 (dari Gerbang 1 rencana v1.1): JFR-11 dan JFR-28 ditulis ulang | Bagian File (dokumen Specify) |
| Specify berikutnya (dari Test JS-21): batas kenaikan kode konsol | Usulan 9 |
| Test berikutnya (dari Test JS-21): uji ujung ke ujung dalam kelompok kecil | Usulan 9 |
| Semua fitur: `build:pages` identik dengan galeri | Percobaan 10 |
| Risiko Sesi C (`Daftar_Aset.md`): peta mini rasio 1 membuang sebagian piksel `medan1` | Percobaan 2 |

#### Risiko

1. **Gambar medan belum termuat** di jaringan lemah: peta mini dan peta besar memakai warna zona sampai gambar siap (usulan 7a).
2. **Lebar piksel tidak rata** di peta besar pada pembesaran bukan bilangan bulat: diterima menurut maket dan diperiksa lagi di tangkapan layar Test.
3. **Titik pemain di proyektor dari 8 m:** garis bertebal tetap terlihat di maket; tetap diperiksa saat uji coba kelas (Risiko 6 rencana v1.1).
4. **Label di sudut zona** bisa bertumpuk dengan halte atau "Kamu di sini" di HP kecil; penanda selalu berada di atas label (usulan 5a).
5. **`PC-2-kotak.zip`** membawa gambar medan bersidik baru: JS-23 tidak menyentuh gambar dan tidak memeriksa sidik, jadi isi ZIP itu tetap berlaku di Build JS-18.
6. **Galeri:** setiap ZIP dicek dengan `build:pages`, dan ke-178 berkas harus identik byte.
7. **Ukuran kode:** prototipe +0,32 KB untuk layar pemain (140,84 dari 200 KB); JS-18 masih diperkirakan +3 sampai +5 KB.

#### Specify JS-23 (26 Nov 2026)

Dikerjakan dalam mode ZIP dari ZIP `main` sesudah commit `c1c1a86` ditambah isi ZIP Gerbang 1 (`JS-23-plan.zip`). Spesifikasinya [JS-23-peta-medan.md](specs/JS-23-peta-medan.md), dengan 22 butir perilaku dan 18 kriteria penerimaan.

- **Keputusan Gerbang 1 yang diterapkan di dokumen utama:** PRD (JFR-11, JFR-28, dan 21), Design System (3.3, 3.6, 9, dan 10), dan Architecture (9, 10.9, dan 11.2).
- **Keputusan penting di spesifikasi:**
  - Modul baru `pemain/dunia/medan.ts` berisi fungsi murni `pilihMedan`, `ukuranMedanMini`, dan `letakLabelZona` yang diuji di Node, serta pemuat gambar sekali per halaman (P-2 sampai P-7 dan P-12). Peta kelas mendapat fungsi murni `letakTitikKelas` di `tampilan-kelas.ts` (P-17).
  - Rasio yang berubah melewati 2 memuat gambar peta mini yang sesuai, dengan warna zona sebagai cadangan selama gambar baru belum siap (P-2 dan P-9).
  - Label zona peta besar selebar zonanya paling besar (D-1), dan penanda serta halte selalu di atas label (P-13).
  - Titik peta kelas digeser ke (x/16 − 1,5, y/16 − 2,25), sehingga pusatnya 0,75 ubin di atas titik kaki (P-17).
  - Peta kelas berlatar `mist` selama gambar belum siap (D-2), dan gambar yang gagal dicoba sekali lagi paling cepat 10 detik kemudian (D-3).
- **Pengukuran di luar repositori** (26 Nov 2026, maket peta besar dengan CSS asli): dengan lebar label v1.0, pada skala 2 label Z1 dan Z3 menjorok 16 dan 20 px ke zona sebelahnya dan menabrak label Z2 dan Z8. Dengan lebar paling besar lebar zona dikurangi 6 px, tidak ada label yang keluar dari zonanya di HP 731 × 411, HP 640 × 360 rasio 3, dunia 610 × 343, 1024 × 768, 1280 × 720, dan 1920 × 1080, dan pada skala 3 ke atas lebar serta tinggi label sama dengan v1.0.
- **DRAF yang menunggu pemilik proyek:** D-1 lebar label zona (saran: paling besar lebar zonanya), D-2 peta kelas sebelum gambar siap (saran: latar `mist`), dan D-3 coba ulang gambar yang gagal (saran: sekali, paling cepat 10 detik kemudian).
- **Berkas Sesi B dan C:** tidak ada permintaan baru sejak Plan lanjutan JS-23; tidak disentuh.
- **Galeri:** `build:pages` tetap 178 berkas identik byte.

#### Build dan Test JS-23 (26 Nov 2026)

Dibangun dan diuji dalam mode ZIP dari ZIP `main` sesudah commit `c1c1a86` ditambah isi ZIP Gerbang 1 dan Gerbang 2 JS-23. Laporan: [JS-23-hasil.md](tests/JS-23-hasil.md), **lulus**; AC-17 menunggu pemeriksaan manual pemilik proyek di lingkungan uji.

- **Kode:** modul baru `pemain/dunia/medan.ts` (pilihan gambar, ukuran kanvas simpanan, letak label, pemuat `MEDAN` dengan satu kali coba ulang, dan kanvas simpanan); `PetaMini.tsx`, `PetaBesar.tsx`, `LayarDunia.tsx`, dan `jejak.css` untuk layar pemain; `PetaKelas.tsx`, `tampilan-kelas.ts` (`letakTitikKelas`), `LayarKelas.tsx`, dan `kelas.css` untuk layar kelas; serta perbaikan dua galat ESLint lama di `DetailRuang.tsx` dan `LayarKelas.tsx`.
- **Uji:** `__tests__/dunia/medan.test.ts` (baru), tambahan di `tampilan-kelas.test.ts` dan `kerangka.test.ts`, serta `e2e/jejak-setara/medan.uji.ts` (baru, dua uji) dengan 13 tangkapan layar di `tests/JS-23/`.
- **Hasil:** `content:check:jejak` 393 uji, `test:jejak` 1.403 uji, `test:jejak:server` 70 uji, `tsc`, dan ESLint Jejak (0 masalah) lulus; `test:e2e:jejak` 65 uji di 16 berkas lulus dalam tiga perintah; `build:pages` 178 berkas identik byte. Kode layar pemain 141,19 KB (+0,67 KB), konsol awal 137,09 KB, potongan layar kelas 11,21 KB, dan aset layar pemain 249,07 KB (+15,61 KB).
- **Temuan:** uji kinerja `dunia.uji.ts` gagal di bagian CPU normal saat berjalan bersama berkas lain (47 bingkai per detik), tetapi lulus saat dijalankan sendiri (54 bingkai per detik, bingkai terlama 6 ms). Bagian itu diukur di lobi, saat peta mini tidak digambar.
- **Tidak disentuh:** server, protokol, D1, `manifest.ts`, gambar medan, sumber peta, teks, berkas Sesi B dan C, `package.json`, alur kerja, dan galeri.

### Plan lanjutan JS-18 — Teropong dan Angkot (26 Nov 2026)

- Status: **Selesai (27 Nov 2026)**: "Jejak: uji" hijau untuk commit `69f5e57`, percobaan pemilik proyek di lingkungan uji berhasil, dan Temuan 1 diterima (a) (bagian "Penutupan JS-18 dan rilis v1.1" di bawah). Riwayat: **Disetujui (26 Nov 2026)** dengan `Setuju: JS-18` (usulan 1 sampai 14 = a); spesifikasi [JS-18-teropong-angkot.md](specs/JS-18-teropong-angkot.md) disetujui 27 Nov 2026 (`Spesifikasi disetujui: JS-18`, D-1 sampai D-3 = a); dibangun dan diuji 27 Nov 2026 (bagian "Build dan Test JS-18" di bawah). Sebelumnya: **Direncanakan (26 Nov 2026)**. Dasar: Gerbang 1 rencana v1.1 (usulan 7a dan 8a; KT-15 sampai KT-18 pilihan a), garis besar JS-18 di atas, penutup PC-2 Sesi C (letak tujuh kotak Disetujui 26 Nov 2026; KT-C34 a), dan JS-23 Selesai (26 Nov 2026). Dikerjakan dalam mode ZIP dari ZIP `main` sesudah commit `406c8c0` (26 Nov 2026). Maket diperlihatkan di balasan Gerbang 1 dan tidak disimpan di repositori.
- Memenuhi: JFR-25 (Teropong dan Angkot) dan JFR-26 (lima skill per ruang); PRD 8.5 dan 9, dengan aturan KT-16 a dan KT-17 a yang ditulis di PRD 8.5 dan JFR-25 saat Specify; PRD 17 (versi 1.1); Design System 3.3, 3.4, 9, 10, dan 13; Architecture 6.2, 6.3, 8.2, 8.5, 9, dan 10.9; Permintaan C-19; catatan Plan JS-18 dari JS-09 dan JS-23.
- Bergantung pada: JS-09 (Selesai 21 Nov 2026), JS-23 (Selesai 26 Nov 2026), dan PC-2 (Disetujui 26 Nov 2026; isinya di `PC-2-kotak.zip`, yang dimasukkan saat Build).
- File yang dibuat/diubah (perkiraan, dipastikan di Specify):
  - **Isi `PC-2-kotak.zip` (Sesi C, disalin apa adanya):** `scripts/jejak-setara/peta/objek.json` dan `build_peta.py`, `app/jejak-setara/peta/kampung.json` dan `kampung_gambar.json`, ketiga gambar medan bersidik baru (piksel sama), `__tests__/konten/peta-aturan.test.ts`, `specs/JS-06-peta.md`, serta `preview/peta_periksa.png` dan `peta_denah.png`.
  - **Inti:** `inti/aturan.ts` (urutan lima skill dan jangkauan halte), `inti/protokol.ts` (`halteId` di `pakai_skill`), `inti/versi.ts` (6), dan `inti/ruang.ts` (`skillAktif` lima skill).
  - **Server:** `ruang/skill-ruang.ts` (muatan dan masa aktif kelima skill di `pribadi`, `KOTAK_MENUNGGU_MAKS` 31, Teropong, dan Angkot), `ruang/inti-ruang.ts` (`pakai_skill` Teropong dan Angkot, pengungkapan Teropong di putaran 100 ms, pindah halte, dan butir `dunia` perpisahan), `ruang/peta-kampung.ts` (halte dan komentar kotak), dan `api/ruang.ts` (lima skill).
  - **Layar pemain:** `pemain/TombolSkill.tsx`, `pemain/dunia/skill.ts` (status tombol, jangkauan halte, dan kotak aman), `pemain/LayarDunia.tsx` dan `pemain/App.tsx` (tombol `4` dan `5`, pita, pengumuman, dan bunyi), `pemain/PetaMini.tsx` dan `pemain/PetaBesar.tsx` (lingkaran Teropong dan mode "Pilih halte tujuan"), `pemain/dunia/pemainLain.ts` (lompatan), `pemain/dunia/mesin.ts` (pindah dan kamera), `pemain/dunia/petaKampung.ts` (komentar kotak), `teks.ts`, dan `styles/jejak.css`.
  - **Konsol dan layar kelas:** `admin/halaman/Ruang.tsx`, `DetailRuang.tsx`, dan `HasilRuang.tsx` (lima skill), `admin/kelas/ikon-kelas.ts`, `admin/kelas/PetaKelas.tsx` dan `tampilan-kelas.ts` (titik yang melompat tanpa meluncur), `teks-konsol.ts`, dan `styles/kelas.css`.
  - **Uji dan beban:** uji unit di `__tests__/skill/` (termasuk `skill-ruang.test.ts` 31 kotak, C-19), uji server, uji ujung ke ujung (termasuk penyaring kotak di `skill.uji.ts`, C-19), dan `scripts/jejak-setara/simulasi-beban.mjs`.
  - **Dokumen:** `specs/JS-18-teropong-angkot.md`, `tests/JS-18-hasil.md`, dan `tests/JS-18/`; PRD 8.5, JFR-25, dan 21; Design System 3.3, 3.4, 9, 10, dan 13; Architecture 6.2, 6.3, 8.2, 8.5, 9, dan 10.9; dokumen ini.
  - **Tidak disentuh:** migrasi D1, `package.json`, lockfile, alur kerja, `wrangler.jsonc`, `manifest.ts` dan aset, berkas Sesi B, Sehari Setara, dan galeri. Berkas Sesi C di luar isi `PC-2-kotak.zip` tidak berubah.
- Migrasi D1: tidak ada. Keadaan Teropong dan Angkot masuk baris `skill` SQLite ruang yang sudah ada (JS-09).
- Pesan protokol baru/berubah: `pakai_skill` mendapat `halteId` pilihan, `pemberitahuan` mendapat kode `kotak_teropong`, `kotak_angkot`, dan `angkot_tiba`, dan `PROTOKOL_VERSI` naik dari 5 ke 6 (usulan 8a rencana v1.1).
- Aset yang dibutuhkan: peti `tanda_kotak_teropong` dan `tanda_kotak_karcis` (T-07 dan T-08) serta `ikon_teropong` dan `ikon_karcis` (I-04 dan I-05), Disetujui 6 Nov 2026; letak tujuh kotak P1, Disetujui 26 Nov 2026. Tidak ada aset baru.
- Hasil percobaan risiko, usulan, dan risiko: bagian di bawah.
- Keputusan terbuka yang perlu dijawab: tidak ada KT baru. Aturan Teropong dan Angkot sudah dijawab di KT-16 a dan KT-17 a, dan halte tetap empat (KT-18 a).
- Dependensi baru: tidak ada.
- Ukuran: L.

#### Pemeriksaan awal (26 Nov 2026)

- ZIP sesuai keadaan yang disebut pemilik proyek: JS-21 dan JS-23 Selesai, baris JS-18 "Disetujui dalam rencana v1.1", `Daftar_Aset.md` versi 1.6, dan tidak ada folder `audit/`.
- `PC-2-kotak.zip` diterima sesudah entri ini ditulis (26 Nov 2026) dan diperiksa di salinan terpisah tanpa di-commit (KT-C34 a):
  - 11 berkas sesuai `Daftar_Aset.md` (bagian "Rincian giliran gambar dan letak"), semuanya berakhiran baris LF.
  - `kampung.json` hanya berubah di `kotak`: 24 menjadi 31 (9 sepatu, 6 kompas, 9 buku, 3 teropong, dan 4 karcis), urut menurut id, dan letak ketujuh kotak baru sama dengan tabel PC-2. `objek.json` hanya berubah di `kotak`, dan `kampung_gambar.json` hanya di `sumber`.
  - Ketiga gambar medan berpiksel sama dengan `main`, dan sidik di setiap PNG sama dengan `sumber` baru.
  - Dengan isi itu terpasang: `build_peta.py --periksa` lulus (peringatan kantong tertutup 4 sel di Z1 sudah ada di `main`); `content:check:jejak` 395 uji lulus; `test:jejak` 1.404 dari 1.405 uji lulus, dan satu-satunya yang gagal adalah `skill-ruang` "24 kotak" (C-19); `skill.uji-server.ts` 4 uji lulus; dan `build:jejak` lulus dengan kode layar pemain 141,25 KB (+0,06 KB) serta kedua berkas peta 13,55 KB gzip.
  - Percobaan di bawah memakai letak yang sama. Isi ZIP itu tetap disalin dan diperiksa ulang di awal Build (usulan 14).
- Hasil pemeriksaan manual AC-15 JS-21 dan AC-17 JS-23 belum dikirim (pesan pemilik proyek masih memuat teks contoh), jadi kedua laporan tidak diubah. Keduanya dicatat sebelum `Rilis: v1.1` (bagian "Rencana rilis v1.1 (rinci)").
- `naskah/STATUS.md` tanpa permintaan baru (tidak ada A-19); `Daftar_Aset.md` memuat C-19 dan C-20 (tabel tanggapan di bawah).
- `install --frozen-lockfile` berhasil dalam 28 detik, dan `build:pages` dasar menghasilkan 178 berkas.

#### Keadaan sekarang (sesudah JS-23)

- `SKILL` di `inti/aturan.ts` sudah memuat Teropong (muatan 1, 30 detik) dan Angkot (muatan 1), dan `SKILL_KOTAK` memetakan kotak teropong dan karcis. Skema `pribadi` sudah menerima muatan dan masa aktif kelima skill, sedangkan `pakai_skill` (`strict`) hanya membawa `skill` dan `kejadianId`.
- Server: `skillAktifRuang` dan `terimaPakaiSkill` hanya menerima skill P0; `isiPribadiSkill` selalu mengirim muatan Teropong dan Angkot 0 dan hanya mencantumkan Lari cepat dan Kompas di `aktifSampai`; `KOTAK_MENUNGGU_MAKS` 24.
- `dunia` selama `main` berisi paling banyak 24 pemain terdekat yang berubah di kotak 480 × 270. Pemain yang keluar dari kotak itu tidak dikirim lagi, dan layar pemain menyembunyikannya sesudah 2,5 detik (`SEMBUNYI_MS`). Titik peta kelas bergerak dengan `transition: transform 0.5s linear`.
- Layar pemain: tanda tombol diambil dari urutan `SKILL_P0`; lengkung memakai letak per skill, kolom laptop tiga tempat (`nth-last-child`), dan kotak aman panah Kompas 12, 40, 160, dan 56 px (`batasPanah`). Peta mini 120 × 83 px di `top: 32px` (tepi bawah 115 px dari atas dunia). Peta besar berupa kolom yang memusatkan peta, dengan penanda halte `.js-peta-halte` dan "Kamu di sini" `.js-kamu`.
- `kampung.json`: 24 kotak dan empat halte, yaitu `halte-1` (55, 64) dan `halte-2` (84, 88) di Z3, `halte-3` (105, 25) di Z7, dan `halte-4` (116, 73) di Z8. Jarak dua halte terdekat sekitar 35 ubin.
- Ukuran (`build:jejak` dan `anggaran.mjs`): kode layar pemain 141,19 KB, konsol awal 137,09 KB, potongan layar kelas 11,21 KB, dan aset layar pemain 249,07 KB (254 berkas).

#### Hasil percobaan risiko

Dikerjakan 26 November 2026 di luar repositori, pada salinan ZIP `main` dengan dependensi terpasang, server lokal, dan Chromium 1243 tanpa GPU. Tombol tambahan, tombol halte, dan lingkaran disisipkan ke halaman layar pemain sungguhan lewat uji sementara; berkas percobaan tidak ikut ZIP.

1. **HUD lima tombol** (CSS asli; lengkung JS-09 ditambah Teropong `right: 158px; bottom: 24px` dan Angkot `right: 216px; bottom: 24px`).
   - HP 731 × 411 (rasio 2,625), HP 915 × 356 (dunia 610 × 343), dan HP 640 × 360 (rasio 3): jarak terkecil antartombol 10 px, lencana Teropong ke tombol Angkot 10,1 px, tombol teratas ke peta mini 148, 80, dan 97 px, dan tombol paling kiri 264 px dari tepi kanan (tetap di separuh kanan, tempat joystick tidak muncul).
   - Kotak aman panah Kompas sekarang (bawah 56 px) bertumpuk dengan tombol dan lencana Teropong dan Angkot di ketiga ukuran HP. Dengan batas bawah 80 px tidak ada yang bertumpuk; dengan batas kanan 176 px tetap bertumpuk.
   - Laptop 1024 × 768 (dunia 960 × 540), satu kolom lima tombol `1` sampai `5`: kolom mulai 244 px dari atas dunia, 129 px di bawah peta mini, jarak antartombol 10 px, menjorok 108 px dari kanan, dan tidak menyentuh kotak aman.
   - Laptop 700 × 400 (dunia 640 × 360): satu kolom lima mulai 64 px dari atas dan bertumpuk 51 px dengan peta mini (tombol Lari cepat masuk 24 px ke dalamnya). Dua kolom (Lari cepat, Kompas, dan Petunjuk di kanan seperti JS-09; Teropong dan Angkot di kirinya, sejajar Kompas dan Petunjuk): kolom kanan mulai 180 px dari atas, 65 px di bawah peta mini, jarak 10 px, tetapi menjorok 212 px dari kanan, sehingga tanda `4` bertumpuk dengan kotak aman sampai batas kanan dinaikkan ke 220 px. Di maket, tanda `2` dan `3` kolom kanan berada di antara kedua kolom.
2. **Peta besar mode "Pilih halte tujuan"** (tombol bulat 48 px berpusat di penanda halte; pemain berdiri di `halte-1`).
   - Skala 3 (HP 731 × 411): semua tombol di dalam peta, jarak terkecil antartombol 58 px, dan tombol halte lain sedikitnya 37,7 px dari label "Kamu di sini".
   - Skala 2 (dunia 610 × 343, HP 640 × 360 rasio 3, dan laptop dunia 640 × 360): jarak terkecil 23 px; tombol `halte-2` menjorok 1 px di bawah tepi peta (masih di dalam lapisan peta besar, yang menyisakan 62–92 px di bawah peta); tombol `halte-4` bertumpuk 1,8 px dengan label "Kamu di sini".
   - Skala 4 (laptop dunia 960 × 540): jarak terkecil 93 px.
   - Ruang di kanan peta sesudah bantalan: 118 px (HP 731 × 411), 137 px (dunia 610 × 343), dan 152 px (dunia 640 × 360 dan 960 × 540). Daftar halte dengan nama zona muat bila nama zona terbungkus dua sampai tiga baris.
3. **Pindah seketika** (kait uji `pindahkan`, yang memindahkan pemain dan mengirim `koreksi` seperti rencana Angkot; HP 731 × 411 dan laptop 1280 × 720 sebagai pengamat dua ubin dari `halte-1`).
   - Layar HP berpindah 176 ms sesudah permintaan kait uji dikirim, dan kamera langsung di tempat baru.
   - **Hantu di halte asal:** 0,5 dan 2,1 detik sesudah pindah, wilayah halte di layar pengamat masih sama dengan saat avatar berdiri di sana (4.080 dan 3.936 dari 9.600 piksel berbeda dari halte kosong). Pada 3,9 detik wilayah itu sama dengan halte kosong. Avatar tertinggal sekitar 2,5 detik, sesuai aturan sembunyi JS-07, karena pemain yang pindah tidak dikirim lagi kepada pengamat di halte asal.
   - Titik layar kelas akan meluncur 0,5 detik melintasi peta karena transisi CSS di atas (dari kode; tidak diukur).
   - **Bingkai panjang:** di mesin agen (tanpa GPU, satu inti, dua halaman sekaligus) bingkai biasa layar HP sudah p95 50 ms dan paling lama 100 ms dengan CPU biasa; sesudah lompatan paling lama 117 ms. Dengan CPU 6 kali lebih lambat, bingkai biasa paling lama 100–117 ms, sedangkan 2,5 detik sesudah tiga lompatan paling lama 217, 317, dan 167 ms, dengan 8 dan 10 bingkai di atas 100 ms pada dua lompatan pertama (dasar 0 dan 4). Angka mutlak mesin ini tidak mewakili HP; yang terbaca adalah beberapa bingkai panjang tambahan, sekitar 1,5–3 kali bingkai biasa, saat potongan peta di tempat tujuan disiapkan utuh.
4. **Prototipe aturan server** (Node, modul `inti/` asli).
   - Teropong: memeriksa 128 titik aktif dalam radius 192 piksel (12 ubin) untuk 100 pemain yang semuanya ber-Teropong memakan 0,061 ms per putaran 100 ms (median 20 kali), jauh di bawah sasaran 5 ms untuk 50 pemain. Dari posisi acak, rata-rata 2,6 titik aktif berada dalam radius.
   - Angkot: sesudah pemain dipindah ke titik kaki `halte-3` dengan anggaran jarak 0, laporan `gerak` lama dari `halte-1` yang tiba 40 ms kemudian ditolak (kecepatan) dan dijawab `koreksi` ke `halte-3`; laporan pertama dari `halte-3` (7 px dalam 140 ms) diterima, juga saat berlari. Tanpa mengatur ulang anggaran, lompatan curang 50 px tetap ditolak.
   - Titik kaki keempat halte sah. Pusat setiap kotak karcis PC-2 berjarak 32 px dari pusat ubin halte, dan kaki pemain yang berdiri tepat di kotak karcis berjarak 32,2–36 px, di luar jangkauan Angkot.
   - `pribadi` terburuk naik dari 1.230 B (24 kotak menunggu) ke 1.517 B (31 kotak).
5. **Ukuran (perkiraan, tidak diprototipe).** Pembanding JS-09: +4,64 KB untuk tiga skill beserta kerangkanya. JS-18 memakai kerangka itu, ditambah mode pilih halte, lingkaran, jangkauan halte, lompatan pemain lain, dan sekitar 15 teks: perkiraan +2,5 sampai +4 KB dari 141,19 KB. Konsol awal naik kurang dari 0,3 KB (dua kotak centang dan teks), dan potongan layar kelas kurang dari 0,3 KB.
6. **Galeri.** `build:pages` sesudah entri ini: 178 berkas identik byte dengan build dasar.

#### Usulan

1. **Tombol di perangkat sentuh** (percobaan 1).
   - (a, saran) Usulan 7a rencana v1.1: lengkung tiga tombol tetap, Teropong `right: 158px; bottom: 24px`, dan Angkot `right: 216px; bottom: 24px`. Letak setiap skill tetap walaupun skill lain dimatikan.
   - (b) Lengkung kedua di luar lengkung pertama: hanya 32 px dari peta mini di dunia 610 × 343 (rencana v1.1).
2. **Tombol di laptop** (percobaan 1).
   - (a, saran) Satu kolom lima tombol bertanda `1` sampai `5` bila kolom itu muat 8 px di bawah peta mini (tinggi dunia sedikitnya 419 px, misalnya 960 × 540 ke atas). Di dunia yang lebih pendek (laptop kecil atau peramban yang diperbesar), Teropong dan Angkot pindah ke kolom kedua di kiri, sejajar Kompas dan Petunjuk. Skill yang dimatikan tidak memakan tempat, seperti JS-09.
   - (b) Selalu dua kolom: satu tata letak untuk semua laptop, tetapi menjorok 212 px dari kanan juga di laptop besar.
3. **Kotak aman panah Kompas** (percobaan 1).
   - (a, saran) Batas bawah naik dari 56 ke 80 px untuk semua perangkat, dan batas kanan menjadi 220 px hanya saat tombol laptop dua kolom.
   - (b) Kotak aman berbentuk L (hanya bagian kanan bawah yang dinaikkan): ruang panah sedikit lebih luas, tetapi aturan dan ujinya lebih rumit.
4. **Tombol Angkot dan jangkauan halte** (KT-17 a; percobaan 4).
   - (a, saran) Tanpa karcis: `mist`, lencana "0", dan pita "Cari kotak karcis.". Berkarcis tetapi lebih dari 24 px dari pusat ubin halte: `cream`, dan pita "Naik angkot dari halte.". Berkarcis dan dekat halte: latar `sun` seperti Periksa dalam jangkauan, dan menekannya membuka mode "Pilih halte tujuan". Server menerima sampai 32 px (24 + 8, seperti Periksa).
   - (b) Berkarcis tetapi jauh dari halte: menekan tombol membuka peta besar dengan halte terdekat disorot, tanpa memakai karcis. Membantu mencari halte, tetapi menambah satu mode peta lagi.
5. **Mode "Pilih halte tujuan"** (percobaan 2; maket 4 sampai 6).
   - (a, saran) Peta besar berjudul "Pilih halte tujuan" dengan tombol "Batal". Setiap halte selain halte asal menjadi tombol bulat 48 px bernomor tetap 1 sampai 4, di atas label zona dan penanda. Di kanan peta tampil daftar tombol yang sama ("Halte {n}" dan nama zonanya) untuk papan ketik dan pembaca layar. `1` sampai `4` memilih, dan `Esc` membatalkan. Halte asal bertanda "Kamu di sini" dan tidak bisa dipilih. Lingkaran Teropong yang aktif tetap tampil.
   - (b) Daftar saja, tanpa tombol di peta: lebih sederhana, tetapi letak halte tujuan kurang terlihat.
   - (c) Tombol di peta saja, dengan daftar hanya untuk pembaca layar.
6. **Menutup mode sesudah tiba** (percobaan 3, bingkai panjang).
   - (a, saran) Sesudah halte dipilih, tombol tampak menunggu dan peta tetap terbuka sampai `koreksi` tiba dan bingkai pertama di halte tujuan selesai digambar, lalu peta tertutup dengan pita "Tiba di Halte {n}.". Bingkai panjang terjadi di balik peta. Tanpa jawaban dalam 2 detik, mode tertutup tanpa pindah, dan karcis tetap.
   - (b) Peta tertutup saat halte dipilih, dan bingkai panjang terlihat sesaat di dunia.
7. **Pindah halte di server** (percobaan 4).
   - (a, saran) `pakai_skill` dengan `skill: "angkot"` dan `halteId` diterima di status `main`, tanpa dialog, bila karcis ada, jeda 2 detik sudah lewat, pemain paling jauh 32 px dari pusat ubin satu halte, dan `halteId` adalah halte lain. Server memindahkan pemain ke titik kaki halte tujuan (16x + 8, 16y + 12), mengatur ulang anggaran jarak dan waktu gerak terakhir, mengirim `koreksi` dengan `seq` terakhir, menulis satu baris `skill`, lalu mengirim `pribadi` dan `pemberitahuan` `angkot_tiba`. Perpindahan tidak mengambil kotak, dan Lari cepat serta Kompas yang aktif tetap berjalan.
   - (b) Tanpa `koreksi`, layar pemain berpindah sendiri: posisi HP dan server bisa berbeda bila satu pesan hilang.
8. **Avatar di layar lain dan titik di layar kelas** (percobaan 3).
   - (a, saran) Pada putaran sesudah pindah, server menyertakan pemain itu, dengan posisi barunya, di `dunia` untuk pemain yang kotak 480 × 270-nya memuat posisi lama. Layar pemain menganggap butir yang melompat lebih jauh daripada yang mungkin dengan Lari cepat dan anggaran jarak sebagai pindah seketika: penyangga dikosongkan, dan avatar langsung di tempat baru (atau keluar dari pandangan). Layar kelas memakai aturan yang sama untuk titiknya (tanpa transisi 0,5 detik untuk lompatan itu). Tanpa pesan baru. Ambang angkanya ditetapkan di Specify.
   - (b) Pesan baru `pemain_pindah` ke semua pemain dan layar kelas: lebih tegas, tetapi menambah skema dan lalu lintas ke 100 pemain.
   - (c) Seperti sekarang: avatar berdiri di halte asal sekitar 2,5 detik lalu hilang, dan titik layar kelas meluncur melintasi peta.
9. **Teropong** (KT-16 a; percobaan 4).
   - (a, saran) Selama aktif, di setiap putaran 100 ms status `main`, setiap titik aktif kejadian yang belum selesai dan belum terlihat bagi pemain itu, dengan jarak paling jauh 192 piksel dari titik kaki ke pusat ubin titik, dicatat lewat jalur keterlihatan JS-08 (`terlihat`, `kejadian_terlihat`, dan `pribadi`). Tanpa pita baru: penanda muncul di peta mini, dan pengumuman "Kejadian baru terlihat." yang sudah ada dibacakan. Teropong berakhir hanya karena waktu, tanpa pesan, dan tidak bisa dipakai lagi selama aktif (D-1 a JS-09).
   - (b) Seperti (a), ditambah pita "Teropong menemukan {n} kejadian." pada putaran yang menemukan kejadian baru: hasilnya langsung terasa, tetapi pita bisa beruntun saat pemain berjalan.
10. **Lingkaran Teropong** (catatan Plan dari JS-23; maket 4 sampai 6).
    - (a, saran) Garis lingkaran tanpa isi dengan jari-jari 12 ubin, berpusat di titik kaki: garis `sun` dengan garis `ink` di luarnya. Di peta mini digambar sesudah kanvas simpanan medan dan sebelum halte (jari-jari 8,4 px CSS); di peta besar di antara label zona (lapisan 1) dan halte serta penanda (lapisan 2), dengan jari-jari 24–108 px. Hilang saat Teropong selesai.
    - (b) Lingkaran berisi warna tembus: wilayahnya lebih jelas, tetapi menutupi medan di peta mini yang kecil.
11. **Skill per ruang di konsol** (JFR-26).
    - (a, saran) Dialog Ruang baru memuat lima kotak centang menurut urutan HUD, semuanya tercentang setiap dialog dibuka. `POST /api/ruang` tanpa `skillAktif` memakai kelima skill, sehingga pembantu uji dan `sim:beban` ikut memakai kelimanya. Baris "Skill" di detail ruang dan hasil menulis nama kelima skill. Ruang yang dibuat sebelum rilis tetap memakai skill yang tersimpan.
    - (b) Teropong dan Angkot tidak tercentang secara bawaan sampai uji coba kelas.
12. **Teks, bunyi, dan pengumuman.**
    - (a, saran) Pita "+1 Teropong", "+1 Angkot", "Cari kotak teropong.", "Cari kotak karcis.", "Naik angkot dari halte.", "Teropong sudah penuh.", "Angkot sudah penuh.", dan "Tiba di Halte {n}."; pengumuman "Dapat satu muatan {skill}.", "Teropong aktif selama 30 detik.", "Teropong selesai.", dan "Tiba di Halte {n}." dengan pola JS-09; `sfx_kotak` saat kotak teropong dan karcis terambil, serta `sfx_skill` saat Teropong aktif dan saat tiba. Teks final ditulis di Specify.
    - (b) Tanpa pita bantuan "Cari …", "Naik angkot dari halte.", dan "… sudah penuh." (seperti D-2 b JS-09).
13. **Beban, ukuran, dan uji** (catatan Plan dari Test JS-21).
    - (a, saran) `sim:beban` 1 ruang × 50 bot, 180 detik, tanpa tunda dan dengan `--latensi-ms 80 --jitter-eksp-ms 40` (wajib): bot mengambil kotak teropong dan karcis, memakai Teropong saat bermuatan, dan bot berkarcis berjalan ke halte terdekat lalu naik Angkot ke halte acak. Ambangnya: tanpa putus tak terduga dan pelanggaran, Teropong dan Angkot masing-masing dipakai sedikitnya 10 kali, gerak yang dikoreksi di luar 1 detik sesudah pindah 0 tanpa tunda dan paling banyak 0,05% dengan tunda, lalu lintas turun paling banyak 3 MB per pemain per 15 menit, dan waktu putaran tercatat. Batas kenaikan ukuran: kode layar pemain +5 KB gzip, gaya layar pemain +0,6 KB, konsol awal +0,3 KB, dan potongan layar kelas +0,3 KB. Tangkapan layar: HUD di HP 731 × 411, HP 640 × 360 rasio 3, HP 915 × 356, dan laptop 1280 × 720, 1024 × 768, serta 700 × 400; lingkaran Teropong di peta mini dan peta besar; mode "Pilih halte tujuan" di HP 731 × 411, dunia 610 × 343, dan laptop 1280 × 720; serta layar kelas 1024 × 768 dan 1920 × 1080. Uji ujung ke ujung dijalankan dalam kelompok kecil.
    - (b) Tangkapan layar hanya di empat ukuran wajib AGENTS 4.4.
14. **Isi `PC-2-kotak.zip` dan Permintaan C-19.**
    - (a, saran) Build dimulai dengan menyalin isi ZIP itu apa adanya ke salinan `main`, lalu menjalankan `peta:build --periksa` dan uji; hanya `skill-ruang` yang diharapkan gagal. Sesudah itu C-19 dikerjakan: `skill-ruang.test.ts` 31 kotak (9 sepatu, 6 kompas, 9 buku, 3 teropong, dan 4 karcis), `KOTAK_MENUNGGU_MAKS` 31, komentar "ke-24 kotak", dan penyaring kotak di uji ujung ke ujung. Semuanya masuk satu ZIP Build dan satu commit. Bila isi ZIP itu tidak cocok dengan `main` (misalnya sidik sumber berbeda), Sesi A berhenti dan menulis permintaan untuk Sesi C.
    - (b) Sesi C membangun ulang `PC-2-kotak.zip` dari `main` terbaru sebelum Build: lebih pasti cocok, tetapi menunggu satu giliran Sesi C.

#### Tanggapan permintaan Sesi B dan C (Plan lanjutan JS-18, 26 Nov 2026)

Dibaca dari ZIP `main` sesudah commit `406c8c0`: `naskah/STATUS.md` (23 Nov 2026) dan `Daftar_Aset.md` (versi 1.6, 26 Nov 2026).

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| C-19 (Sesi C) | Uji `skill-ruang` 31 kotak, `KOTAK_MENUNGGU_MAKS`, komentar, dan uji ujung ke ujung, dalam commit yang sama dengan `PC-2-kotak.zip` | Diterima; dikerjakan di Build JS-18 (usulan 14) | Tidak ada sekarang |
| C-20 (Sesi C) | Gambar medan di Design System dan Architecture | Sudah diterapkan di JS-23 | Tidak ada; Sesi C bisa mengubah statusnya menjadi Diterapkan |
| A-1 sampai A-18 (Sesi B) | Berbagai permintaan sampai 23 Nov 2026 | Semuanya sudah diterapkan; tidak ada A-19 | Tidak ada |

#### Catatan Plan yang ditanggapi

| Catatan di "Catatan untuk Plan berikutnya" | Tanggapan |
|---|---|
| Plan JS-18 (dari Specify JS-09): tiga tempat di lengkung, kotak aman, dan `SKILL_P0` | Percobaan 1, usulan 1 sampai 3, dan 11 |
| Plan JS-18 dan Plan lain yang mengukur HUD (dari Build JS-09): empat pasangan ukuran HP | Percobaan 1 memakai HP 731 × 411, HP 915 × 356, dan HP 640 × 360 rasio 3, ditambah dua ukuran laptop |
| Build JS-18 (dari Plan lanjutan JS-23; C-19) | Usulan 14 |
| Plan JS-18 (dari Plan lanjutan dan Build JS-23): lapisan lingkaran Teropong dan mode pilih halte | Usulan 5 dan 10 |
| Test dan Specify berikutnya (dari Test JS-21): uji dalam kelompok kecil dan batas kenaikan ukuran | Usulan 13 |
| Semua fitur: `build:pages` identik dengan galeri | Percobaan 6 |

#### Rencana rilis v1.1 (rinci)

1. **Syarat.** JS-18 Selesai (Test lulus, "Jejak: uji" hijau, dan percobaan pemilik proyek di lingkungan uji), serta hasil pemeriksaan manual AC-15 JS-21 (musik di laptop guru) dan AC-17 JS-23 (peta di HP dan proyektor) tercatat. Ketidaksesuaian diperbaiki lebih dulu lewat ZIP kecil.
2. **Catatan rilis.** Sesi A menulis `docs/jejak-setara/rilis/v1.1.md` (templat 12.4) dalam ZIP kecil bersama `PLAN.md`: fitur (JS-21, JS-23, dan JS-18), migrasi D1 (tidak ada), protokol (5 ke 6), pemeriksaan sesudah rilis, risiko, dan cara kembali.
3. **Rilis di luar jam pelajaran** (sore sesudah sekolah, malam, atau akhir pekan). Sesudah ZIP itu di-push, pemilik proyek membalas `Rilis: v1.1`, lalu membuka tab **Actions** di GitHub, memilih **Jejak: produksi**, menekan **Run workflow**, mengisi nomor rilis `v1.1`, membiarkan kotak "Darurat" kosong, dan menekan **Run workflow** lagi. Alur kerja menjalankan uji, pemeriksaan tipe, dan anggaran ukuran lebih dulu, dan menolak deploy selama masih ada ruang produksi yang belum ditutup.
4. **Sesudah hijau.** `/api/sehat` produksi menjawab `"lingkungan":"produksi"` dan `"protokol":6`; konsol produksi dimuat ulang dan dialog Ruang baru memuat lima skill; satu ruang uji dibuka di layar kelas (peta bermedan dan tombol Musik); dengan dua HP: Teropong dari kotak di pantai Z6 (lingkaran di peta mini), lalu karcis di dekat halte dan Angkot ke halte lain, sambil memastikan avatar di HP kedua tidak tertinggal di halte asal; lalu ruang uji ditutup.
5. **Klien lama.** HP, layar kelas, dan konsol yang masih terbuka dengan versi lama menerima galat versi dan diminta memuat ulang.
6. **Cara kembali.** **Workers & Pages → jejak-setara → Deployments**, pilih versi v1.0, lalu **Rollback**. D1 tidak berubah, jadi data tidak perlu dipulihkan; protokol kembali ke 5, dan klien memuat ulang sekali lagi. Bila perlu menghentikan layanan: "Jejak: hentikan" dengan lingkungan `produksi`.
7. **Sesudah v1.1:** Plan lanjutan JS-16d (panduan guru yang memuat peta bermedan, Teropong, Angkot, dan tombol Musik, serta tautan galeri), lalu uji coba kelas.

#### Risiko

1. **HUD laptop kecil:** kolom lima tombol menabrak peta mini di dunia 640 × 360; ditangani dua kolom (usulan 2a) dan diuji di laptop 700 × 400.
2. **Pindah halte dan pemeriksaan gerak:** `koreksi` dan anggaran jarak (percobaan 4); diuji di server, ujung ke ujung, dan `sim:beban`.
3. **Hantu di halte asal dan titik yang meluncur:** usulan 8a; diuji ujung ke ujung dengan HP pengamat dan layar kelas.
4. **Bingkai panjang sesudah pindah:** usulan 6a; diukur lagi di Test (HP 731 × 411 dengan CPU 6 kali lebih lambat) dan diperiksa di HP sungguhan di lingkungan uji.
5. **Teropong membuka letak kejadian:** sesuai Architecture 12.1 (lokasi lewat skill), dibatasi radius 12 ubin, 1 muatan, dan titik aktif yang belum selesai.
6. **Protokol 6:** klien lama dimuat ulang; rilis di luar jam pelajaran, dan alur kerja menahan rilis selama ada ruang produksi terbuka.
7. **`main` berubah sebelum Build:** isi `PC-2-kotak.zip` cocok dengan `main` sesudah commit `406c8c0` (Pemeriksaan awal). Bila sumber peta di `main` berubah sebelum Build, pemeriksaan diulang, dan ketidakcocokan menjadi permintaan untuk Sesi C (usulan 14).
8. **Ukuran kode:** perkiraan +2,5 sampai +4 KB untuk layar pemain, dengan batas +5 KB (141,19 dari 200 KB).
9. **Galeri:** setiap ZIP dicek dengan `build:pages`, dan ke-178 berkas harus identik byte.

#### Specify JS-18 (26 Nov 2026)

Dikerjakan dalam mode ZIP dari ZIP `main` sesudah commit `406c8c0` ditambah isi ZIP Gerbang 1 JS-18; isi `PC-2-kotak.zip` hanya dipakai di salinan percobaan. Spesifikasinya [JS-18-teropong-angkot.md](specs/JS-18-teropong-angkot.md), dengan 41 butir perilaku dan 19 kriteria penerimaan.

- **Keputusan Gerbang 1 yang diterapkan di dokumen utama:** PRD (JFR-25, 8.5, 9, dan 21), Design System (3.3, 3.4, 9, 10, dan 13), dan Architecture (6.3, 8.2, 8.5, 9, dan 10.9). Architecture 6.2 (versi 6) diubah saat Build bersama `inti/versi.ts`.
- **Keputusan penting di spesifikasi:**
  - Fungsi murni baru di `inti/aturan.ts`: `SKILL_URUT`, `halteDekat`, `titikHalte`, `dalamTeropong`, dan `melompat`, dengan ambang lompatan 64 piksel ditambah 144 piksel per detik selang (P-1 sampai P-5).
  - Susunan tombol laptop dihitung dari tinggi dunia: satu kolom bila kolom itu muat 8 px di bawah peta mini, selain itu dua kolom dengan Teropong dan Angkot di `right: 120px` (P-28). Kotak aman panah Kompas berbatas 12, 40, 160 (220 saat dua kolom), dan 80 px (P-29).
  - Di mode "Pilih halte tujuan", tombol halte di peta hanya untuk ketuk dan klik, sedangkan daftar di kanan peta menjadi jalur papan ketik dan pembaca layar (P-21).
  - Peta tertutup pada bingkai pertama di posisi baru sesudah `angkot_tiba`, paling lama 1 detik (P-21 butir 6).
  - Butir perpisahan dikirim di luar batas 24 pemain terdekat (P-23).
  - `skillAktifRuang` memakai kelima skill bila isian tidak ada atau bukan larik (P-7).
- **Pengukuran di luar repositori** (26 Nov 2026, CSS asli dan huruf VT323 di Chromium): daftar halte ringkas berisi tiga baris (selebar 110, 129, dan 144 px; baris 48–72 px; tinggi 164–196 px) muat di samping peta di HP 731 × 411, dunia 610 × 343, dan dunia 640 × 360 tanpa luapan mendatar. Dengan gaya tombol biasa (`.js-tombol`), baris setinggi 96–120 px meluap 29–97 px di bawah dunia, jadi daftar memakai gaya ringkas sendiri. Kedelapan pita baru tampil satu baris di HUD 610 sampai 1280 px (paling lebar 249 px).
- **DRAF yang menunggu pemilik proyek:** D-1 isi daftar halte (saran: tiga halte tujuan), D-2 bila jawaban server tidak datang (saran: mode tertutup tanpa pita), dan D-3 warna lingkaran Teropong (saran: `sun` bergaris `ink`).
- **Berkas Sesi B dan C:** tidak ada permintaan baru; tidak disentuh. Isi `PC-2-kotak.zip` masuk ZIP Build (P-41).
- **Galeri:** `build:pages` tetap 178 berkas identik byte.

#### Build dan Test JS-18 (27 Nov 2026)

Dibangun dan diuji dalam mode ZIP dari ZIP `main` sesudah commit `6ec9f96`, ditambah isi `PC-2-kotak.zip` yang disalin apa adanya. Laporan: [JS-18-hasil.md](tests/JS-18-hasil.md), **lulus**. Temuan 1 (konsol awal +0,64 KB, batas +0,3 KB) menunggu keputusan pemilik proyek, dan AC-18 menunggu pemeriksaan manual di lingkungan uji.

- **Kode:**
  - inti: `aturan.ts`, `protokol.ts`, `versi.ts` (6), dan `ruang.ts`;
  - server: `skill-ruang.ts`, `inti-ruang.ts`, `peta-kampung.ts`, `peta-uji.ts`, dan komentar `api/ruang.ts`;
  - layar pemain: `TombolSkill.tsx`, `PetaBesar.tsx`, `PetaMini.tsx`, `LayarDunia.tsx`, `App.tsx`, `dunia/skill.ts`, `mesin.ts`, `pemainLain.ts`, `petaKampung.ts`, `aset.ts`, `teks.ts`, dan `jejak.css`;
  - konsol dan layar kelas: `Ruang.tsx`, `ikon-kelas.ts`, `PetaKelas.tsx`, `tampilan-kelas.ts`, `teks-konsol.ts`, dan `kelas.css`;
  - `simulasi-beban.mjs`.
- **Uji:**
  - baru: `inti-ruang-js18.test.ts`, `teropong-angkot.uji-server.ts`, dan `e2e/jejak-setara/teropong-angkot.uji.ts` (tiga uji, 16 tangkapan layar di `tests/JS-18/`);
  - diubah: sembilan uji unit, dua uji server, dan `skill.uji.ts` (C-19).
- **Hasil:**
  - `content:check:jejak` 395 uji, `test:jejak` 1.459 uji, `test:jejak:server` 73 uji, `tsc`, dan ESLint Jejak (0 masalah) lulus;
  - `test:e2e:jejak` 68 uji di 17 berkas lulus dalam tujuh perintah;
  - `build:pages` 178 berkas identik byte;
  - kode layar pemain 143,44 KB (+2,19 KB: JS +1,90, gaya +0,29), konsol awal 137,72 KB (+0,64 KB), dan potongan layar kelas 11,35 KB (+0,14 KB);
  - `sim:beban` tanpa putus, pelanggaran, dan galat; Teropong dan Angkot masing-masing dipakai lebih dari 10 kali per run.
- **Temuan:**
  1. konsol awal di atas batas kenaikan karena potongan bersama;
  2. pengamat yang butir lamanya berumur beberapa detik bisa melihat avatar meluncur paling jauh sekitar 40 px di halte tujuan (sesuai bunyi P-24);
  3. satu run `sim:beban` dengan tunda mencatat 0,051% gerak dikoreksi di luar 1 detik sesudah pindah (ambang 0,05%), sedangkan run ulang mencatat 0. Koreksi dalam 1 detik sesudah pindah berasal dari antrean tunda simulasi.
- **Tidak disentuh:** migrasi D1, `package.json`, lockfile, alur kerja, `wrangler.jsonc`, `manifest.ts`, `CREDITS.md`, aset, berkas Sesi B, `naskah/`, `seed/`, Sehari Setara, dan galeri. Berkas Sesi C di luar isi `PC-2-kotak.zip` tidak berubah.
- **Rilis:** catatan [rilis/v1.1.md](rilis/v1.1.md) ditulis: JS-21, JS-23, dan JS-18; protokol 5 ke 6; tanpa migrasi; dan cara kembali ke v1.0.

#### Penutupan JS-18 dan rilis v1.1 (27 Nov 2026)

Dicatat dalam mode ZIP dari ZIP `main` sesudah commit `69f5e57`, menurut laporan pemilik proyek di awal sesi Sesi A yang baru (akun Sesi A sebelumnya kehabisan batas pemakaian mingguan; perannya tetap Sesi A).

- **"Jejak: uji"** untuk commit `69f5e57`: hijau.
- **AC-18 di lingkungan uji:** Teropong (kotak, lingkaran, dan kejadian terlihat di peta) dan Angkot (karcis, halte, dan pindah halte) berhasil.
- **Temuan 1** (kode konsol awal +0,64 KB, batas kenaikan +0,3 KB): diterima pemilik proyek, pilihan a. Temuan 2 dan 3 tetap menjadi catatan untuk pekerjaan berikutnya (bagian "Catatan untuk Plan berikutnya", dari Test JS-18).
- **JS-18 Selesai.** Laporan uji: [JS-18-hasil.md](tests/JS-18-hasil.md), bagian "Penutupan".
- **Rilis v1.1** (JS-21, JS-23, dan JS-18): pemilik proyek menjalankan "Jejak: produksi" dengan nomor `v1.1` pada 27 Nov 2026. `/api/sehat` produksi menjawab `{"ok":true,"protokol":6,"lingkungan":"produksi"}`. Pemeriksaan sesudah rilis butir 1 sampai 5 di [rilis/v1.1.md](rilis/v1.1.md) sudah dijalankan, dan semuanya baik. Hasil AC-15 JS-21 dan AC-17 JS-23 tidak dikirim terpisah; butir 3 pemeriksaan sesudah rilis (peta kelas bermedan dan musik di layar kelas) baik.
- **Dua masalah kontrol di HP** ditemukan pemilik proyek saat mencoba v1.1: tombol "Layar penuh" hanya ada di panel lobi, dan tombol HUD tidak bereaksi bila diketuk jari kedua selama analog dipegang. Keduanya sudah ada sejak v1.0, jadi v1.1 tidak dikembalikan (*roll back*). Keduanya dikerjakan di JS-24 (rilis v1.2), bersama pilihan waktu main 5 menit.
- **Berikutnya:** Plan dan Specify JS-24 untuk rilis v1.2, lalu Plan lanjutan JS-16d dan uji coba kelas.

## Rencana v1.2 — JS-24 dan JS-25 (kontrol sentuh, layar penuh, dan waktu main 5 menit)

- Status: **Disetujui (28 Nov 2026)**: `Setuju: JS-24, JS-25` (semua usulan pilihan a, termasuk KT-19 a) dan `Spesifikasi disetujui: JS-24, JS-25` (D-1 sampai D-3 = a untuk keduanya), dalam satu balasan. JS-24 dibangun dan diuji 28 Nov 2026 (bagian "Build dan Test JS-24" di bawah); JS-25 berikutnya. Plan dan spesifikasi ditulis dalam mode ZIP dari ZIP `main` sesudah commit `69f5e57` (27 Nov 2026), ditambah ZIP Bagian 1 (penutupan JS-18 dan rilis v1.1); Build dari ZIP `main` sesudah commit `4dd3b47`.
- Permintaan pemilik proyek (27 Nov 2026, sesudah rilis v1.1): (1) tombol layar penuh selalu tersedia, berupa ikon kecil di HUD yang tampil hanya bila belum layar penuh dan perangkat mendukung, ditambah pilihan di Menu, dengan orientasi mendatar dikunci lagi seperti P-43 JS-07; (2) tombol HUD bisa ditekan sambil memegang analog, tanpa aksi ganda dan tanpa mengganggu tetikus dan papan ketik; (3) pilihan waktu main 5 menit di dialog Ruang baru, beserta pertimbangan paket, masa, kotak, skill, peringatan, musik, statistik, CSV, PRD, dan panduan guru. `PROTOKOL_VERSI` sebaiknya tidak naik.
- Memenuhi: JFR-01 (diubah: durasi 5 menit), JFR-09, JFR-55, dan JFR-57 (kontrol), JFR-29, JFR-37, JFR-38, JFR-49, JFR-50, dan JFR-53 (durasi di hasil, riwayat, dasbor, statistik, dan CSV); PRD 8.1, 11.2, 12, 16, dan 17; Design System 3.3, 3.4, 10, dan 13; Architecture 6.2, 6.3, dan 9; catatan Plan dari penutupan JS-18 dan Test JS-18.
- Bergantung pada: JS-07, JS-08, JS-09, JS-10, JS-11, JS-13, JS-14, dan JS-18, semuanya Selesai; rilis v1.1 terpasang di produksi (27 Nov 2026).
- Spesifikasi: [JS-24-kontrol-sentuh.md](specs/JS-24-kontrol-sentuh.md) dan [JS-25-ronde-5-menit.md](specs/JS-25-ronde-5-menit.md).

### Pemeriksaan awal (27 Nov 2026)

- ZIP sesuai keadaan yang disebut pemilik proyek: baris JS-18 "Dibangun dan diuji", Temuan 1 menunggu keputusan, dan `rilis/v1.1.md` ada. Penutupan JS-18 dan rilis v1.1 dicatat di ZIP Bagian 1 (`JS-18-penutupan.zip`).
- Folder `docs/jejak-setara/audit/` tidak ada.
- `naskah/STATUS.md` (23 Nov 2026) tanpa permintaan baru (tidak ada A-19). `Daftar_Aset.md` (versi 1.6, 26 Nov 2026) masih menulis C-19 dan C-20 "Diajukan", padahal keduanya sudah diterapkan di JS-18 dan JS-23.
- `install --frozen-lockfile` berhasil dalam 18 detik, dan `build:pages` dasar menghasilkan 178 berkas.
- Nomor JS-24 sebelumnya disiapkan untuk bantuan gerak dan daftar "Kejadian terdekat" (JFR-13; KT-15 a, PRD 17, AGENTS 5), tetapi belum pernah direncanakan. Pemilik proyek memakai JS-24 untuk permintaan ini, jadi bantuan gerak perlu nomor baru (KT-19).

### Keadaan sekarang (v1.1)

- **Layar penuh:** hanya tombol "Layar penuh" di panel lobi (P-26 dan P-43 JS-07), tampil di lobi dan hitung mundur bila `document.fullscreenEnabled` dan belum layar penuh. `masukLayarPenuh` dan `useBisaLayarPenuh` ada di `PanelLobi.tsx`. Menu (JS-14) tidak punya pilihan layar penuh.
- **Tombol HUD:** kelima tombol skill, Periksa, peta mini, Menu, suara (`detail` ≤ 1), dan tombol panel lobi memakai `onClick`. Joystick (P-13 JS-07) mengikuti satu `pointerId` dengan *pointer capture* di `<main>`, dan sentuhan yang dimulai di tombol tidak memulai joystick (P-6 JS-14).
- **Joystick dan lapisan:** gerak berhenti selama dialog, peta besar, panel, menyambung, atau HP tegak (P-14 JS-07), tetapi lingkaran joystick tetap mengikuti jari. `Masukan.lepasSemua()` (tombol `P` dan `hentiUntukPeriksa`) melepas joystick di mesin tanpa menghapus gambarnya.
- **Durasi:** `DURASI_RUANG` [10, 15, 20] dan `skemaRuangBaru` (`inti/ruang.ts`), `PengaturanRuang.durasiMenit` (`inti/tipe.ts`), `pengaturan.durasiMenit` di `selamat_datang` (`inti/protokol.ts`) dan `info_kelas.durasiMenit` (`inti/protokol-kelas.ts`) berupa gabungan 10, 15, dan 20; `BATAS.durasiMenit` (`inti/aturan.ts`). Server menyimpan durasi di `pengaturan_json` dan menghitung `berakhirPada` = `mulaiPada` + durasi × 60.000 ms; halaman Hasil membaca angka biasa.
- **Peringatan akhir ronde:** `HARI.duaMenitDetik` 120 (`inti/aturan.ts`) untuk pita, sisa waktu `mango`, dan busur berdenyut di layar pemain; `DUA_MENIT_MS` (`admin/kelas/suara-kelas.ts`) untuk bunyi peringatan layar kelas. Ambang masa 0,3 dan 0,65 dihitung dari bagian ronde.
- **Statistik:** ringkasan dasbor 30 hari menjumlahkan `ringkasan_json.hasil` semua ruang bukan uji; riwayat dan Sesi terakhir menampilkan rata-rata skor per ruang tanpa durasi; CSV tanpa durasi.

### Hasil percobaan risiko

Dikerjakan 27 November 2026 di luar repositori, pada salinan ZIP `main` sesudah commit `69f5e57` ditambah ZIP Bagian 1, dengan dependensi terpasang, server lokal, dan Chromium 1243. Prototipe, uji percobaan, dan maket tidak ikut ZIP.

1. **Masalah jari kedua di v1.1** (Playwright, HP 731 × 411 rasio 2,625, dua pointer sentuh lewat `Input.dispatchTouchEvent`):
   - Satu jari pada peta mini: `pointerdown`, `pointerup`, `touchend`, `mousedown`, lalu `click`; peta besar terbuka.
   - Jari kedua (pointer bukan utama) pada peta mini, Lari cepat tanpa muatan, Menu, dan Periksa dalam jangkauan, selama analog dipegang: `pointerdown` dan `pointerup` sampai ke tombol, tetapi tanpa `click`, sehingga tidak ada reaksi (peta besar, pita, panel, dan dialog tidak muncul), sedangkan avatar terus berjalan.
   - Urutan terbalik (halaman uji kecil): jari di tombol lebih dulu, jari lain menyentuh, lalu jari tombol diangkat. Jari tombol itu pointer utama, tetapi tetap tanpa `click`.
   - CDP: `touchMove` atau `touchStart` tanpa jari kedua tidak melepas jari itu. `touchEnd` dengan `touchPoints` berisi jari kedua saja melepas jari itu saja. Cara ini dipakai di uji ujung ke ujung JS-24.
2. **Prototipe pertama** (aksi saat `pointerup`, klik pengganti tidak dicegah): jari kedua berhasil, tetapi ketukan satu jari pada peta mini membuka lalu langsung menutup peta besar, karena klik pengganti jatuh di tombol "Tutup peta" yang baru muncul di bawah jari. Ketukan satu jari pada Menu menjatuhkan klik di latar panel. Tombol yang hilang sesudah aksi juga tidak lagi menerima `touchend`, sehingga React tidak bisa mencegah kliknya.
3. **Prototipe akhir** (aksi saat `touchend` dengan `preventDefault`, penjadwal cadangan, dan pengaman klik; P-8 sampai P-10 JS-24):
   - jari kedua: peta besar terbuka dan tetap terbuka, pita "Cari kotak sepatu." tampil dengan avatar terus berjalan, panel Menu terbuka, dan dialog Periksa terbuka di tampilan pertama (`situasi1`);
   - urutan terbalik: pita tampil;
   - satu jari: peta mini, Menu (pilihan Suara tetap "Mati"), dan Periksa (`situasi1`) bereaksi sekali, tanpa satu pun `click` tercatat;
   - laptop 1280 × 720: klik tetikus pada peta mini, `Enter` pada Menu, klik Lari cepat, dan klik ganda pada suara (terbalik sekali) sama dengan v1.1;
   - ditemukan: sesudah Periksa, `hentiUntukPeriksa` melepas joystick di mesin, tetapi gambar joystick tetap tampil sampai jari diangkat. Diperbaiki di Build lewat P-13 JS-24.
4. **Layar penuh di Chromium tanpa tampilan:** ketukan jari kedua pada tombol panel lobi selama analog dipegang memasuki layar penuh (`document.fullscreenElement` berisi HTML), `lock("landscape")` dipanggil, tombol hilang selama layar penuh, dan tampil lagi sesudah keluar. Ukuran jendela tidak berubah di peramban tanpa tampilan, sehingga P-14 JS-24 diuji lewat `fullscreenchange` dan `setViewportSize`.
5. **Letak ikon layar penuh** (maket di atas halaman sungguhan, CSS asli; HP 731 × 411, 915 × 356 dengan dunia 610 × 343, dan 640 × 360 rasio 3; laptop 1280 × 720, 1024 × 768 dengan dunia 960 × 540, dan 700 × 400 dengan dunia 640 × 360):
   - kelompok Menu: Menu 61 × 48 dan suara 48 × 48 di HP; 107 × 48 dan 77 × 48 di laptop;
   - pita terlebar "Petunjuk dipakai di Langkah 1." selebar 314 px, dengan tepi kiri 148 px (HUD 610), 163 px (640), dan 208 px (731);
   - di kanan tombol suara (133 sampai 181 px): bertumpuk 33 px dengan pita terlebar di HUD 610 dan 18 px di HUD 640;
   - di bawah Menu (8 sampai 56 px × 92 sampai 140 px): tanpa tumpang tindih di keenam ukuran; ke pita sedikitnya 92 px, ke peta mini sedikitnya 430 px, dan ke bilah atas 64 px;
   - di bawah peta mini: hanya 24 px dari Lari cepat di dunia 610 × 343.
6. **Panel Menu:** dengan empat kelompok, tinggi panel 344 px (731 × 411), 340 px (915 × 356, isinya sudah tergulir 4 px), dan 344 px (640 × 360). Kelompok kelima "Layar penuh" membuat isi harus digulir 27, 82, dan 78 px. Tombol "Layar penuh" di baris kaki membuat kaki tetap satu baris 48 px di keenam ukuran, dan tinggi panel tidak berubah.
7. **Kode lama dan ronde 5 menit** (uji unit klien sementara dengan `KlienRuang` v1.1):
   - `selamat_datang` berdurasi 5 ditolak skema, dan klien tetap "menghubungkan" tanpa pesan, juga sesudah 2 menit jam tiruan;
   - `galat` `VERSI_BERBEDA` beramplop versi 6, lalu tutup 4005: klien berhenti dengan galat itu, sehingga layar menampilkan "Ada pembaruan. Muat ulang halaman." dan tombol "Muat ulang";
   - skema jawaban API konsol tidak ketat, jadi isian baru di jawaban riwayat dan dasbor aman bagi konsol yang belum dimuat ulang. Layar kelas selalu dibuka di tab baru dari konsol.
8. **Konsol:** empat tombol durasi muat satu baris (48 px) di 1280 × 720 dan dua baris (104 px, sama dengan sekarang) di 360 × 640, tanpa luapan; catatan tiga baris di bawahnya juga muat. Kolom "Durasi" di riwayat tidak meluap di 1280 × 720 maupun 360 × 640.
9. **Hitungan ronde 5 menit:** siang mulai di 1 menit 30 detik dan sore di 3 menit 15 detik. Peringatan 2 menit memakan 40% ronde, sedangkan 1 menit memakan 20%, sama dengan peringatan 2 menit di ronde 10 menit. Kotak muncul lagi sesudah 90 detik (30% ronde, sekitar tiga kali per kotak). Sasaran PRD 16 (sedikitnya 10 kejadian per 15 menit) setara sekitar 3 sampai 4 kejadian per 5 menit.
10. **Ukuran dasar** (`build:jejak` tiga kali, hasil sama, lalu `anggaran.mjs`): kode layar pemain 143,44 KB, kode konsol awal 137,72 KB, dan potongan layar kelas 11,35 KB. Gzip level 9 per berkas: `pemain.js` 59.883 B, `protokol.js` 79.913 B, `protokol.css` 7.306 B, `admin.js` 48.056 B, `admin.css` 6.107 B, dan `LayarKelas.js` 11.650 B. Perkiraan kenaikan: JS-24 sekitar +0,7 KB di layar pemain; JS-25 sekitar +0,2 KB di layar pemain dan +0,4 KB di konsol.
11. **Galeri:** `build:pages` sesudah ZIP Bagian 1 dan sesudah entri ini: 178 berkas identik byte dengan build dasar.

### Usulan

**Umum**

1. **Pemecahan, nomor, dan rilis.**
   - (a, saran) Dua fitur di rilis v1.2: **JS-24** kontrol sentuh dan layar penuh (S, hanya layar pemain) dan **JS-25** waktu main 5 menit (M: inti, server, konsol, layar kelas, dan statistik). Build berurutan JS-24 lalu JS-25, masing-masing dengan ZIP dan laporan uji sendiri, lalu satu rilis v1.2 di luar jam pelajaran.
   - (b) Satu fitur JS-24 berisi ketiganya (M ke L): satu gerbang dan satu laporan, tetapi uji dan ZIP lebih besar, dan perbaikan kontrol baru bisa dicoba di HP sesudah semuanya selesai.
   - (c) Dua rilis, v1.2 untuk JS-24 dan v1.3 untuk JS-25: kontrol lebih cepat sampai kelas, tetapi dua kali rilis di luar jam pelajaran.

**JS-24 kontrol sentuh dan layar penuh**

2. **Letak ikon layar penuh** (percobaan 5).
   - (a, saran) Baris kedua kelompok Menu, tepat di bawah tombol Menu (`left` 8 px, `top` 92 px di HUD), 48 × 48 px bergaya tombol suara, dengan `ikon_layar_penuh` pada skala 2. Kelompok Menu menjadi kisi dua kolom.
   - (b) Di kanan tombol suara, di baris yang sama: bertumpuk dengan pita terlebar 33 px di HUD 610 dan 18 px di HUD 640.
   - (c) Di bawah peta mini: hanya 24 px dari Lari cepat di dunia 610 × 343.
3. **Kapan ikon tampil.**
   - (a, saran) Selama ronde (`main` dan `jeda`), bila perangkat mendukung dan belum layar penuh, dengan syarat tampil kelompok Menu. Di lobi dan hitung mundur tetap tombol bertulisan di panel lobi. Di laptop ikon juga tampil, tanpa pintasan.
   - (b) Di semua keadaan dunia, sehingga di lobi ada dua tombol layar penuh.
   - (c) Ikon menggantikan tombol panel lobi.
4. **Pilihan di Menu** (percobaan 6).
   - (a, saran) Tombol "Layar penuh" di baris kaki panel Pengaturan, sebelum "Privasi", hanya bila perangkat mendukung dan belum layar penuh. Menekannya memasuki layar penuh, mengunci orientasi, lalu menutup panel.
   - (b) Kelompok kelima "Layar penuh: Mati, Nyala" di kisi pilihan, yang juga bisa keluar dari layar penuh, tetapi isi panel harus digulir 27 sampai 82 px di ketiga ukuran HP.
5. **Cara tombol HUD bereaksi pada sentuhan** (percobaan 1 sampai 3).
   - (a, saran) Setiap tombol HUD bereaksi saat jari yang menekannya diangkat, di dalam kotak tombol yang diperluas 8 px, untuk jari mana pun dan urutan apa pun. Aksi berjalan saat `touchend` dengan `preventDefault`, sehingga peramban tidak membuat klik pengganti: aksi tepat sekali dan tidak ada klik yang jatuh ke lapisan baru. Tetikus, papan ketik, dan pena tetap memakai klik.
   - (b) Hanya pointer bukan utama lewat `pointerup`, sedangkan pointer utama tetap memakai klik: lebih sedikit kode, tetapi urutan terbalik (tombol lebih dulu, lalu analog) tetap gagal.
   - (c) Bereaksi saat ditekan (`pointerdown`): terasa lebih cepat, tetapi tidak bisa dibatalkan dengan menggeser jari keluar, dan tombol yang membuka lapisan tetap terkena klik pengganti.
6. **Tombol yang tercakup.**
   - (a, saran) Semua tombol HUD di dunia: lima tombol skill, Periksa, peta mini, Menu, suara, ikon layar penuh, dan tombol "Layar penuh" di panel lobi. Tombol di dalam dialog, peta besar, dan panel tetap memakai klik, karena joystick berakhir saat lapisan itu terbuka.
   - (b) Hanya tombol skill dan Periksa.
7. **Joystick saat lapisan muncul atau ukuran berubah.**
   - (a, saran) Joystick yang dipegang berakhir (lingkaran hilang, pemain berhenti) saat peta besar, panel Menu, dialog, menunggu jawaban Periksa, lapisan menyambung ulang, ajakan memutar HP, atau mode pilih halte muncul, serta saat ukuran tampilan berubah atau layar penuh dimulai atau berakhir. Jari harus diangkat lalu menyentuh lagi. Tombol skill, suara, dan Petunjuk di luar dialog tidak mengubah joystick.
   - (b) Joystick tetap dipegang, dan avatar berjalan lagi saat lapisan tertutup bila jari masih menempel.
8. **Uji JS-24.**
   - (a, saran) Uji unit aturan ketukan dengan peristiwa tiruan; uji ujung ke ujung dengan dua pointer sentuh CDP di HP 731 × 411 untuk setiap tombol HUD (reaksi, tepat sekali, urutan terbalik, satu jari, joystick); ikon dan tombol Menu di tiga ukuran HP dan tiga ukuran laptop; regresi tetikus dan papan ketik; ditambah butir manual di HP sungguhan. `sim:beban` tidak wajib (layar pemain saja). Batas kenaikan: layar pemain JS +1,2 KB dan gaya +0,15 KB, konsol awal +0,3 KB (termasuk potongan bersama, Temuan 1 JS-18).
   - (b) Hanya uji manual di HP.

**JS-25 waktu main 5 menit**

9. **Paket untuk ronde 5 menit.**
   - (a, saran) Tanpa paket bawaan baru di v1.2. Dialog Ruang baru menampilkan catatan (tanpa menolak) bila "5 menit" dipilih dengan paket berisi lebih dari 8 kejadian, seperti peringatan A-14 yang tidak menolak. Panduan guru (JS-16d) menjelaskan cara admin menyusun paket kecil, misalnya delapan kejadian satu per zona, di halaman Paket konsol.
   - (b) Sesi B menambah "Paket kilat 8" ke data semai lewat semai tambahan kedua (Permintaan PB-1), lalu verifikasi dan penerbitannya diulang di produksi: tersedia di semua lingkungan, tetapi menunggu giliran Sesi B.
   - (c) Keduanya.
10. **Masa dan peringatan akhir ronde** (percobaan 9).
    - (a, saran) Masa tetap menurut bagian ronde (siang di 1:30, sore di 3:15). Peringatan akhir ronde 5 menit mulai di sisa 60 detik dengan pita "Satu menit lagi", sisa waktu `mango`, busur berdenyut, dan bunyi peringatan layar kelas. Ronde 10, 15, dan 20 menit tetap 120 detik dengan "Dua menit lagi".
    - (b) Tetap 2 menit untuk semua durasi: 40% ronde 5 menit dalam keadaan peringatan.
11. **Skill, kotak, hitung mundur, musik, tambah waktu, dan batas terlambat.**
    - (a, saran) Tidak berubah: kotak muncul lagi 90 detik, masa aktif dan muatan skill tetap, hitung mundur 3 detik, musik di lobi dan selama ronde, tambah 2 menit, dan batas terlambat 0 sampai 10 menit (bawaan 5, yang di ronde 5 menit berarti boleh bergabung sepanjang ronde; dijelaskan di panduan guru). Nilai PRD 8.5 tetap nilai awal yang ditimbang ulang sesudah uji coba kelas.
    - (b) Kotak muncul lagi 45 detik di ronde 5 menit: aturan server dan ujinya berubah.
12. **Kode lama di HP dan protokol** (percobaan 7).
    - (a, saran) `PROTOKOL_VERSI` tetap 6, dan `PROTOKOL_TAMBAHAN` baru bernilai 1. Layar pemain menyambung dengan `?tambahan=1`. Durable Object menolak sambungan tanpa angka itu ke ruang 5 menit dengan `galat` `VERSI_BERBEDA` lalu tutup 4005, sehingga HP dengan kode lama langsung diminta memuat ulang; ruang 10, 15, dan 20 menit tetap menerima kode lama. `/api/sehat` memuat `"tambahan":1`. AGENTS 7 butir 14 mendapat satu kalimat tentang tambahan protokol.
    - (b) `PROTOKOL_VERSI` naik ke 7: paling sederhana, tetapi semua HP, layar kelas, dan konsol yang terbuka sejak sebelum rilis harus memuat ulang sekali.
    - (c) Tanpa penjaga: HP dengan kode lama tertahan di "Menghubungkan…" bila masuk ruang 5 menit, dan tombol "Muat ulang" baru muncul sesudah 2 menit.
13. **Statistik, riwayat, dasbor, dan CSV.**
    - (a, saran) Statistik per kejadian (JS-13) tetap menghitung semua ronde, karena ukurannya per jawaban. "Rata-rata skor" di ringkasan dasbor 30 hari hanya menghitung ronde 10 menit atau lebih, dengan catatan bila ada ronde 5 menit. Riwayat ruang dan Sesi terakhir menampilkan durasi, dan kedua CSV mendapat kolom terakhir "Durasi (menit)". PRD 11.2 dan 16 mencatat bahwa ronde 5 menit tidak dihitung untuk ukuran "kejadian per siswa per sesi 15 menit".
    - (b) Hanya menampilkan durasi (riwayat, Sesi terakhir, dan CSV), tanpa mengubah hitungan.
    - (c) Ronde 5 menit tidak masuk statistik apa pun.
14. **Beban dan uji JS-25.**
    - (a, saran) `sim:beban` wajib (protokol dan inti ruang berubah): satu ruang 5 menit × 50 bot sampai ronde berakhir sendiri, sekali tanpa tunda dan sekali dengan `--latensi-ms 80 --jitter-eksp-ms 40`, dengan ambang di AC-13 spesifikasi JS-25. Sekalian, antrean tunda `simulasi-beban.mjs` dibuat menjaga urutan (Temuan 3 JS-18), karena berkas itu ikut berubah. Uji unit, server, dan ujung ke ujung dengan jam tiruan peramban; ditambah pemeriksaan manual di lingkungan uji.
    - (b) `sim:beban` 180 detik seperti JS-18, tanpa sampai akhir ronde.

### Keputusan terbuka yang perlu dijawab

- **KT-19 Lingkup v1.2 dan nomor bantuan gerak.** (a, saran) v1.2 berisi JS-24 dan JS-25. Bantuan gerak dan daftar "Kejadian terdekat" (JFR-13) mendapat nomor baru **JS-26** dan pindah ke v1.3 bersama JS-19 dan JS-20. JS-16d (panduan guru yang memuat fitur v1.1 dan v1.2, tautan galeri, dan catatan uji coba) dikerjakan sesudah rilis v1.2, lalu uji coba kelas. PRD 17, AGENTS 5, dan backlog dokumen ini diperbarui di ZIP Build JS-24. (b) v1.2 menunggu juga JS-19, JS-20, dan bantuan gerak: rilis jauh lebih lambat.
- KT-12 (durasi bawaan 15 menit dan 16 kejadian) tetap terbuka sampai sesudah uji coba kelas. Durasi bawaan tetap 15 menit; 5 menit hanya pilihan tambahan.

### Rencana rinci JS-24 — Kontrol sentuh dan layar penuh

- Status: Dibangun dan diuji (28 Nov 2026), [laporan](tests/JS-24-hasil.md).
- Memenuhi: JFR-09, JFR-55, dan JFR-57; PRD 4 dan 12; Design System 3.3, 3.4, 10, dan 13; permintaan pemilik proyek butir 1 dan 2.
- Bergantung pada: JS-07, JS-08, JS-09, JS-14, dan JS-18 (Selesai).
- File yang dibuat/diubah: daftar di spesifikasi, bagian "Berkas": `pemain/tekanHud.ts` dan `pemain/layarPenuh.ts` (baru); `PanelLobi.tsx`, `PanelPengaturan.tsx`, `TombolSkill.tsx`, `TombolPeriksa.tsx`, `PetaMini.tsx`, `LayarDunia.tsx`, `App.tsx`, `dunia/masukan.ts`, dan `styles/jejak.css`; uji unit dan `e2e/jejak-setara/kontrol-sentuh.uji.ts`; dokumen utama (Design System, Architecture 9, PRD 21, AGENTS 5, backlog, dan PRD 17 untuk KT-19).
- Migrasi D1: tidak ada.
- Pesan protokol baru/berubah: tidak ada; `PROTOKOL_VERSI` tetap 6.
- Aset yang dibutuhkan: `ikon_layar_penuh` (I-19, Disetujui 6 Nov 2026), sudah tersedia.
- Hasil percobaan risiko: percobaan 1 sampai 6, 10, dan 11.
- Usulan: 1 sampai 8.
- Keputusan terbuka yang perlu dijawab: KT-19.
- Dependensi baru: tidak ada.
- Risiko: perbedaan peramban dalam urutan `pointerup` dan `touchend` (Chrome dan Safari mengirimnya berurutan dalam pemrosesan sentuhan yang sama; peramban tanpa Touch Events memakai penjadwal cadangan); ikon di separuh kiri dunia, tempat joystick muncul (ukurannya kecil, di pojok kiri atas, dan sentuhan yang dimulai di tombol tidak memulai joystick); joystick yang berakhir saat lapisan muncul mungkin terasa baru bagi siswa.
- Ukuran: S.

### Rencana rinci JS-25 — Waktu main 5 menit

- Status: Dibangun dan diuji (28 Nov 2026), [laporan](tests/JS-25-hasil.md).
- Memenuhi: JFR-01 (diubah), JFR-29, JFR-37, JFR-38, JFR-49, JFR-50, dan JFR-53; PRD 8.1, 11.2, 16, dan 17; permintaan pemilik proyek butir 3.
- Bergantung pada: JS-24 (urutan Build, bukan kode), JS-10, JS-11, JS-13, dan JS-14 (Selesai).
- File yang dibuat/diubah: daftar di spesifikasi, bagian "Berkas": `inti/ruang.ts`, `tipe.ts`, `protokol.ts`, `protokol-kelas.ts`, `versi.ts`, dan `aturan.ts`; layar pemain (`App.tsx`, `dunia/langit.ts`, `LayarDunia.tsx`, dan `teks.ts`); konsol (`Ruang.tsx`, `RiwayatRuang.tsx`, `Dasbor.tsx`, `inti/hasil.ts`, `inti/akun.ts`, dan `teks-konsol.ts`); layar kelas (`suara-kelas.ts` dan `LayarKelas.tsx`); server (`RuangJejak.ts`, `index.ts`, `api/ruang.ts`, `api/dasbor.ts`, `db/ruang.ts`, dan `ekspor/csv.ts`); `simulasi-beban.mjs`; uji; `rilis/v1.2.md`; dokumen utama.
- Migrasi D1: tidak ada (durasi dibaca dari `pengaturan_json`).
- Pesan protokol baru/berubah: `selamat_datang.pengaturan.durasiMenit` dan `info_kelas.durasiMenit` menerima 5; alamat sambungan pemain `?tambahan=1`; `/api/sehat` memuat `tambahan`. `PROTOKOL_VERSI` tetap 6 (usulan 12a).
- Aset yang dibutuhkan: tidak ada yang baru (`sfx_peringatan.wav`, S-07, dipakai ulang).
- Hasil percobaan risiko: percobaan 7 sampai 11.
- Usulan: 1 dan 9 sampai 14.
- Keputusan terbuka yang perlu dijawab: KT-19; KT-12 tetap terbuka.
- Dependensi baru: tidak ada.
- Risiko: HP dengan tab lama di ruang 5 menit (ditangani penjaga); rata-rata skor yang tidak sebanding (ditangani usulan 13a); paket besar yang terlalu banyak untuk pembahasan 5 menit (catatan dialog dan panduan guru); rilis kembali ke v1.1 (konsol v1.2 yang masih terbuka mendapat galat saat membuat ruang 5 menit, sampai dimuat ulang).
- Ukuran: M.

### Rencana rilis v1.2

1. JS-24 lalu JS-25 melewati Build dan Test di chat ini, masing-masing dengan ZIP sendiri. Sesudah setiap push, "Jejak: uji" memasangnya di lingkungan uji, lalu pemilik proyek mencoba butir manual di HP sungguhan (JS-24) dan ronde 5 menit dengan dua HP (JS-25).
2. ZIP Build JS-25 memuat `rilis/v1.2.md` (templat 12.4): JS-24 dan JS-25, migrasi D1 (tidak ada), protokol (tetap 6, tambahan 1), pemeriksaan sesudah rilis, risiko, dan cara kembali ke v1.1.
3. Pemilik proyek membalas `Rilis: v1.2`, lalu menjalankan "Jejak: produksi" dengan nomor `v1.2` di luar jam pelajaran. Alur kerja menolak berjalan selama masih ada ruang produksi yang belum ditutup.
4. Sesudah hijau: `/api/sehat` produksi menjawab `"protokol":6` dan `"tambahan":1`; konsol dimuat ulang, lalu dialog Ruang baru memuat "5 menit"; satu ruang uji 5 menit dicoba dengan dua HP sampai selesai, termasuk ikon layar penuh dan tombol HUD sambil memegang analog; lalu ruang ditutup.
5. Protokol tetap 6, sehingga HP, layar kelas, dan konsol yang masih terbuka tidak diminta memuat ulang. HP dengan kode lama tetap bisa masuk ruang 10, 15, dan 20 menit (tanpa perbaikan JS-24 sampai dimuat ulang), dan diminta memuat ulang bila masuk ruang 5 menit.
6. Cara kembali: **Workers & Pages → jejak-setara → Deployments**, pilih versi v1.1, lalu **Rollback**. D1 tidak berubah. Ruang 5 menit yang sudah ditutup tetap terbaca di Hasil. Konsol v1.2 yang masih terbuka perlu dimuat ulang agar tidak mencoba membuat ruang 5 menit.

### Risiko

1. **Aksi ganda atau klik nyasar:** dicegah lewat `touchend` dan pengaman klik (P-10 JS-24), lalu dibuktikan di uji unit, uji ujung ke ujung yang menghitung `click`, uji lama yang memakai `tap()`, dan butir manual di HP.
2. **Perbedaan peramban:** Chrome Android dan Safari iOS mengirim `pointerup` lalu `touchend` dalam satu pemrosesan sentuhan; peramban lain memakai penjadwal cadangan. Diperiksa di HP sungguhan pemilik proyek, dan iPhone bila ada.
3. **Ikon di separuh kiri:** kecil dan di pojok kiri atas, jauh dari tempat jempol memegang analog; sentuhan yang dimulai di tombol tidak memulai joystick.
4. **Kode lama dan ronde 5 menit:** ditangani penjaga P-9 JS-25 dan diuji di server.
5. **Statistik campuran:** ditangani usulan 13a; panduan guru menjelaskan bahwa rata-rata skor dasbor tanpa ronde 5 menit.
6. **Ukuran kode:** perkiraan +0,9 KB di layar pemain dan +0,4 KB di konsol, jauh di bawah batas 200 KB dan 350 KB.
7. **Galeri:** setiap ZIP dicek dengan `build:pages`, dan ke-178 berkas harus identik byte.

### Tanggapan permintaan Sesi B dan C (Plan v1.2, 27 Nov 2026)

Dibaca dari ZIP `main` sesudah commit `69f5e57`: `naskah/STATUS.md` (23 Nov 2026) dan `Daftar_Aset.md` (versi 1.6, 26 Nov 2026).

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| A-1 sampai A-18 (Sesi B) | Berbagai permintaan sampai 23 Nov 2026 | Semuanya sudah diterapkan; tidak ada A-19 | Tidak ada |
| C-19 dan C-20 (Sesi C) | Uji 31 kotak dan dokumen gambar medan | Sudah diterapkan di Build JS-18 dan JS-23, tetapi `Daftar_Aset.md` masih menulis "Diajukan" | Tidak ada; Sesi C bisa mengubah statusnya menjadi Diterapkan |
| Catatan untuk Sesi C | S-07 `sfx_peringatan.wav` tertulis "Dua menit terakhir" | Sejak JS-25, bunyi itu menandai peringatan akhir ronde, juga di sisa 60 detik ronde 5 menit | Tidak ada perubahan aset; keterangan di `Daftar_Aset.md` bisa diperbarui Sesi C |
| PB-1 (untuk Sesi B, hanya bila usulan 9b atau 9c dipilih) | Paket semai "Paket kilat 8" | Ditulis lengkap di ZIP Build bila dipilih | Belum diajukan |

### Catatan Plan yang ditanggapi

| Catatan di "Catatan untuk Plan berikutnya" | Tanggapan |
|---|---|
| Plan lanjutan JS-16d (dari penutupan JS-18): panduan guru memuat fitur v1.1 dan JS-24 | Bagian "Bahan panduan guru (JS-16d)" di kedua spesifikasi |
| Specify berikutnya (dari Test JS-18, Temuan 1): batas kenaikan konsol menghitung `protokol.js` dan `protokol.css` | AC-12 JS-24 dan AC-14 JS-25 |
| Pekerjaan berikutnya pada `simulasi-beban.mjs` (dari Test JS-18, Temuan 3): antrean tunda yang menjaga urutan | Usulan 14a dan P-19 JS-25 |
| Specify berikutnya yang menyentuh pemain lain (dari Test JS-18, Temuan 2) | Tidak tersentuh: JS-24 dan JS-25 tidak mengubah tampilan pemain lain; catatan tetap |
| Semua fitur: `build:pages` identik dengan galeri | Percobaan 11 |

### Specify JS-24 dan JS-25 (27 Nov 2026)

Ditulis bersama Plan, atas instruksi pemilik proyek, dengan saran (a) untuk semua usulan dan KT-19. Bila pemilik proyek memilih lain, spesifikasi disesuaikan di awal Build sebelum kode ditulis.

- [JS-24-kontrol-sentuh.md](specs/JS-24-kontrol-sentuh.md): 17 butir perilaku dan 16 kriteria penerimaan. DRAF: D-1 label ikon, D-2 letak tombol di kaki Menu, dan D-3 panel Menu sesudah layar penuh.
- [JS-25-ronde-5-menit.md](specs/JS-25-ronde-5-menit.md): 19 butir perilaku dan 18 kriteria penerimaan. DRAF: D-1 catatan di dialog Ruang baru, D-2 letak kolom Durasi, dan D-3 catatan ringkasan dasbor.
- Dokumen utama (PRD, Design System, Architecture, dan AGENTS) belum diubah di ZIP ini, karena kedua gerbang dijawab bersamaan; perubahannya ikut ZIP Build sesuai pilihan pemilik proyek (P-17 JS-24 dan P-18 JS-25).
- Berkas Sesi B dan C tidak disentuh.

### Build dan Test JS-24 (28 Nov 2026)

- Persetujuan pemilik proyek (28 Nov 2026, satu balasan): `Setuju: JS-24, JS-25` (semua usulan rencana v1.2 pilihan a, termasuk KT-19 a), `Spesifikasi disetujui: JS-24, JS-25`, serta D-1, D-2, dan D-3 = a untuk JS-24 dan JS-25. Spesifikasi tidak perlu disesuaikan. Dikerjakan Sesi A (akun baru, peran sama) dalam mode ZIP dari ZIP `main` sesudah commit `4dd3b47`.
- Kode: `pemain/tekanHud.ts` (aturan ketukan P-7 sampai P-12) dan `pemain/layarPenuh.ts` (P-1) baru; `PanelLobi.tsx`, `PanelPengaturan.tsx`, `TombolSkill.tsx` (satu komponen per tombol), `TombolPeriksa.tsx`, `PetaMini.tsx`, `LayarDunia.tsx`, `App.tsx`, `dunia/masukan.ts` (`hentiJoystick`), dan `styles/jejak.css` (kelompok Menu berupa kisi) diubah. Server, inti, protokol, D1, konsol, layar kelas, aset, `package.json`, dan alur kerja tidak berubah.
- Uji: `__tests__/dunia/tekanHud.test.ts` (13 uji) baru, `masukan.test.ts` +2 uji, dan `e2e/jejak-setara/kontrol-sentuh.uji.ts` (5 uji, dua pointer sentuh lewat CDP) baru.
- Hasil: semua perintah resmi lulus; kenaikan kode layar pemain +0,90 KB untuk JS dan +0,03 KB untuk gaya, konsol awal +0,03 KB, isi potongan layar kelas sama; `build:pages` 178 berkas identik byte. `sim:beban` tidak wajib. Rincian di [JS-24-hasil.md](tests/JS-24-hasil.md).
- Temuan 1 (diterima pemilik proyek 28 Nov 2026, pilihan a: diterima untuk v1.2): selama jeda, ikon layar penuh, seperti tombol Menu dan suara sejak v1.1, berada di bawah lapisan jeda yang tembus pandang, sehingga tampil tetapi tidak bisa diketuk. Design System 3.3, JS-14 P-5, dan tabel status JS-24 menulis ketiganya di atas lapisan jeda. Pilihan: (a) terima untuk v1.2; (b) perbaiki di JS-24 dengan memindahkan lapisan jeda ke dalam layar dunia; (c) perbaiki terpisah sesudah rilis v1.2.
- Temuan 2: uji ujung ke ujung yang memeriksa batas waktu kadang gagal di mesin agen (satu CPU), juga dengan kode v1.1. Pemeriksaan penentu adalah "Jejak: uji" di GitHub sesudah push.
- Berikutnya: pemilik proyek commit dan push ZIP JS-24, memastikan "Jejak: uji" hijau, lalu mencoba butir manual di HP sungguhan (AC-15). Sesudah itu Build JS-25 di chat yang sama.

## Catatan untuk Plan berikutnya (dari Build JS-24)

- Plan atau Specify yang menyentuh lapisan jeda: putuskan Temuan 1 JS-24 (kelompok Menu di atas lapisan jeda seperti Design System 3.3, atau sebaliknya dokumen disesuaikan).
- Specify berikutnya yang menyentuh panel Menu: tombol Menu disembunyikan selama panel terbuka (JS-14 P-5), sehingga panel yang dibuka dengan `Enter` pada tombol Menu tidak bisa mengembalikan fokus ke tombol itu; fokus kembali ke dunia bila panel dibuka dari dunia.

### Build dan Test JS-25 (28 Nov 2026)

- Persetujuan sama dengan JS-24 (28 Nov 2026). Temuan 1 JS-24 diterima pemilik proyek (pilihan a) di chat yang sama. Dikerjakan Sesi A dalam mode ZIP, di atas keadaan sesudah ZIP JS-24.
- Kode:
  - pilihan durasi 5 menit di inti, protokol (tetap 6), dan konsol, dengan catatan paket di dialog Ruang baru;
  - ambang peringatan per durasi ("Satu menit lagi" di sisa 60 detik untuk ronde 5 menit) di layar pemain dan layar kelas;
  - `PROTOKOL_TAMBAHAN` 1: layar pemain menyambung dengan `?tambahan=1`, ruang 5 menit menolak kode lama sebelum `halo` (`VERSI_BERBEDA`, 4005), dan `/api/sehat` memuat `"tambahan":1`;
  - durasi di riwayat, Sesi terakhir dasbor, dan kedua CSV; rata-rata skor ringkasan dasbor tanpa ronde 5 menit;
  - `simulasi-beban.mjs`: `--durasi-ruang`, alamat dengan `?tambahan=1`, ronde yang berakhir sendiri, dan antrean tunda yang menjaga urutan (Temuan 3 JS-18 tertutup).
- Uji: `__tests__/inti/ronde-5-menit.test.ts`, `server/jejak-setara/uji/ronde-5-menit.uji-server.ts`, dan `e2e/jejak-setara/ronde-5-menit.uji.ts` baru; uji lama disesuaikan dengan keluaran yang memang berubah (isi `/api/sehat`, isian dasbor, kolom CSV, dan daftar durasi). Rincian dan angka di [JS-25-hasil.md](tests/JS-25-hasil.md).
- Rilis v1.2: catatan rilis [rilis/v1.2.md](rilis/v1.2.md) (protokol tetap 6, tanpa migrasi D1, cara kembali ke v1.1).
- Berikutnya: pemilik proyek commit dan push ZIP JS-24 lalu ZIP JS-25, memastikan "Jejak: uji" hijau, mencoba AC-15 JS-24 dan JS-25 di lingkungan uji, lalu menjalankan "Jejak: produksi" `v1.2` di luar jam pelajaran.

## Plan JS-27 — Variasi cara menjawab (Benar atau salah, Pilih beberapa)

- Status: **Disetujui (12 Des 2026)**: `Setuju: JS-27` tanpa pilihan lain, jadi semua usulan 1 sampai 15 = a dan KT-20 = a. Spesifikasi: [`specs/JS-27-variasi-jawaban.md`](specs/JS-27-variasi-jawaban.md) (disetujui 12 Des 2026, D-1 sampai D-4 = a). Plan ditulis Sesi A dalam mode ZIP dari ZIP `main` yang dilampirkan pemilik proyek pada 12 Des 2026.
- Permintaan pemilik proyek (12 Des 2026): cara menjawab lebih bervariasi daripada Langkah 1 "tepat 4 pilihan, satu benar" dan Langkah 2 "tepat 3 pilihan bertingkat". Saran pemilik proyek: Benar/Salah (pilih satu dari 2) dan "pilih beberapa yang benar" masuk JS-27; urutkan langkah, pasangkan, dan seret ke kelompok menjadi pilihan fitur lanjutan; isian bebas (siswa mengetik) tidak dipakai.
- Memenuhi: JFR-16, JFR-17, JFR-19, JFR-21, JFR-31, JFR-32, JFR-42, JFR-49, JFR-50, dan JFR-53 (semuanya diubah); PRD 8.3, 8.4, 8.5 (Petunjuk), 10 (aturan menulis kejadian), dan 11.2; Architecture 5.1, 5.4, 6.2, 6.3, 6.4, 8.3, dan 8.4; Design System 10.
- Bergantung pada: JS-08, JS-09, JS-10, JS-11, JS-12, JS-13, JS-24, dan JS-25 (Selesai; penutupan JS-24 dan JS-25 dicatat 12 Des 2026). Build JS-27 dimulai dari ZIP `main` sesudah penutupan itu di-commit.
- Pekerjaan paralel: Plan dan spesifikasi JS-28 "mode solo" disusun di chat terpisah, di `specs/JS-28-mode-solo.md`. Berkas itu tidak dibuat dan tidak diubah di sini. Build JS-28 dimulai sesudah JS-27 dirilis (baris JS-28 di backlog).

### Pemeriksaan awal (12 Des 2026)

- ZIP memuat keadaan sesudah Build JS-25: baris JS-24 dan JS-25 "Dibangun dan diuji", `rilis/v1.2.md` berstatus "belum dirilis", dan kedua laporan uji menulis AC-15 "Menunggu pemilik proyek". Nomor JS-27 dan JS-28 belum dipakai di dokumen mana pun.
- **Penutupan JS-24 dan JS-25 belum dicatat.** Laporan pemilik proyek di awal sesi ini (Tugas 0) masih berisi isian kosong untuk hasil "Jejak: uji" commit `77f083d` dan `2c19ebf`, tanggal rilis v1.2, merek dan tipe HP serta peramban, dan hasil AC-15 kedua fitur. Hanya jawaban `/api/sehat` produksi yang terisi: `{"ok":true,"protokol":6,"tambahan":1,"lingkungan":"produksi"}`. Karena itu JS-24 dan JS-25 belum ditandai Selesai dan rilis v1.2 belum dicatat; keduanya dicatat sesudah pemilik proyek mengirim isian lengkap.
- **Penutupan dicatat kemudian (12 Des 2026).** Laporan kedua pemilik proyek: "Jejak: uji" hijau untuk kedua commit, AC-15 JS-24 berhasil, dan AC-15 JS-25 berhasil, dengan `Diterima: JS-24, JS-25`. JS-24 dan JS-25 ditandai Selesai, dan rilis v1.2 dicatat terpasang di produksi. Tanggal rilis serta merek, tipe, dan peramban HP masih berupa isian kosong di laporan itu, jadi ditulis "belum dilaporkan" dan bisa dilengkapi kemudian.
- `naskah/STATUS.md` (23 Nov 2026) tanpa permintaan baru (tidak ada A-19). `Daftar_Aset.md` (versi 1.6, 26 Nov 2026) tanpa permintaan baru; C-19 dan C-20 masih tertulis "Diajukan" seperti di Plan v1.2.
- `install --frozen-lockfile` berhasil dalam 10 detik dan `build:jejak` berhasil di salinan percobaan.

### Keadaan sekarang (v1.2)

- **Isi kejadian** (`inti/tipe.ts`, `inti/konten/skema.ts`): `langkah1.opsi` berupa tupel tepat 4 (id `1a`–`1d`, tepat satu `benar`), `langkah2.opsi` tupel tepat 3 (id `2a`–`2c`, sedikitnya satu `tepat`). Skema memakai `.strict()`, jadi isian yang tidak dikenal ditolak. Isi disimpan di `kejadian_versi.isi_json` dan disalin ke Durable Object saat ruang dibuat.
- **Protokol:** `kejadian_terbuka.opsi1` dan `data_pembahasan.opsi1` `.length(4)`, `hasil_1.opsi2` dan `data_pembahasan.opsi2` `.length(3)`, `kunci_1.opsiId` satu id, `petunjuk.opsiDicoret` wajib, dan `selesai.rekap` berisi satu `pilihan1` dan satu `opsiBenar1`. Semua pesan `.strict()` dengan `v` 6.
- **Skor:** `POIN` di `inti/aturan.ts` (Langkah 1 benar 40; tepat 60, kurang tepat 25, berisiko 0). Peringkat seri memakai jumlah Langkah 1 benar.
- **Petunjuk:** kalimat dan satu pilihan keliru dicoret (acak berbenih, `skill-ruang.ts`).
- **D1 `jawaban`:** `langkah1_opsi TEXT`, `langkah1_benar` 0 atau 1, `poin` 0–100, dan `urutan_opsi_json`.
- **Statistik dan konsol:** `inti/statistik.ts` memeriksa isi dengan `.length(4)` dan `.length(3)`; pilihan keliru terbanyak, sebaran Langkah 1, huruf A–D di CSV, dan pratinjau penyunting (`bacaPesanPratinjau` menolak isi yang Langkah 1-nya bukan 4 pilihan) semuanya menganggap 4 pilihan.

### Hasil percobaan risiko

Dikerjakan 12 Desember 2026 di luar repositori, pada salinan ZIP yang sama dengan dependensi terpasang dan Chromium 1243. Skrip dan maket tidak ikut ZIP.

1. **Kode lama dan pesan baru** (skema `inti/protokol.ts` v1.2, dijalankan dengan `tsx`):
   - `kejadian_terbuka` dengan 4 pilihan seperti sekarang: diterima;
   - `kejadian_terbuka` yang ditambah isian `bentuk`: ditolak (`unrecognized_keys`);
   - `kejadian_terbuka` dengan 2 pilihan: ditolak (`too_small` pada `opsi1`);
   - server v1.2 menerima `kunci_1` dengan satu `opsiId`, tetapi menolak `opsiId` berupa larik, `opsiId` ditambah `opsiIds`, dan id berkoma.
   - Kesimpulan: HP dengan kode v1.1 atau v1.2 tidak bisa membuka kejadian berbentuk baru, dan pesan yang ditolak hanya diabaikan. Tanpa penjaga, pemain menekan Periksa tetapi dialog tidak pernah terbuka. Penjaga tambahan protokol (usulan 11) wajib.
2. **Bank sekarang** (`bank-awal.json` dan `bank-tambahan-1.json`): 40 kejadian, lima per zona. Langkah 1 terberat K-24 (pertanyaan dan empat pilihan 374 karakter), teringan K-15 (278). Pilihan Langkah 1 terpanjang 87 karakter (median 70), umpan balik terpanjang 156 karakter (median 121).
3. **Maket dialog** (halaman pratinjau `?pratinjau=1` dengan isi K-24, bentuk lembar di HP dan panel di laptop; angka = tinggi isi dialog yang harus digulir, dalam px, terhadap tinggi area isi):

   | Tampilan | HP 731 × 411 | HP 640 × 360 | HP 610 × 343 | Laptop 1280 × 720 | Laptop 1024 × 768 |
   |---|---|---|---|---|---|
   | Pilihan Langkah 1 sekarang | 0 / 285 | 0 / 234 | 0 / 217 | 0 | 0 |
   | Umpan balik sekarang (pilihan keliru) | 0 | **46** | **79** | 0 | 0 |
   | Pilih beberapa, baris arahan di atas pilihan | 0 | 8 | 25 | 0 | 0 |
   | Pilih beberapa, arahan di chip kepala dan kotak di depan huruf | 0 | 0 | 0 | 0 | 0 |
   | Benar atau salah, dua pilihan | 0 | 0 | 0 | 0 (area isi 201 px, sekarang 288) | 0 |
   | Umpan balik Pilih beberapa: 4 baris dengan teks pilihan dan status | 87 | 155 | 189 | 0 | 0 |
   | Umpan balik Pilih beberapa: kisi 2 kolom berisi huruf dan status, satu paragraf umpan balik | 0 | 0 | 15 | 0 | 0 |

   - Umpan balik pilih satu dengan kejadian terberat sudah harus digulir sedikit di HP 640 dan 610 sejak v1.0.
   - Kisi 2 kolom tanpa teks pilihan (usulan 7a) lebih pendek daripada umpan balik pilih satu sekarang.
   - Pratinjau memakai seluruh jendela sebagai area dialog, jadi angka HP adalah pendekatan area dunia; ukuran pasti diukur di Specify dengan layar dunia sungguhan (termasuk 915 × 356 dengan dunia 610 × 343).
4. **Kode yang menyentuh Langkah 1:** 34 berkas produksi dan 42 berkas uji memuat `langkah1`, `opsi1`, `pilihan1`, `hasil_1`, atau `kunci_1`. Anggapan "4 pilihan" tertulis di 6 tempat: `tipe.ts`, `skema.ts`, `protokol.ts`, `protokol-kelas.ts`, `statistik.ts` (dua skema), ditambah `pratinjau.ts`.
5. **D1:** `langkah1_opsi` bertipe teks tanpa batas bentuk, `langkah1_benar` dibatasi 0 atau 1, dan `poin` 0–100. Jawaban Pilih beberapa muat di kolom yang sudah ada tanpa migrasi (usulan 10a).
6. **Ukuran kode:** belum diukur dengan prototipe. Perkiraan kasar dari besar perubahan: layar pemain +1 sampai +2 KB dan konsol awal +1 sampai +2 KB (dasar sesudah JS-25: 144,48 KB dan 138,07 KB, batas 200 KB dan 350 KB). Batas kenaikan ditetapkan di Specify sesudah prototipe.
7. **Galeri:** `build:pages` sebelum dan sesudah entri ini menghasilkan 178 berkas yang identik byte (SHA-256).

### Usulan

**Bentuk dan aturan isi**

1. **Bentuk yang masuk JS-27.**
   - (a, saran) Dua bentuk baru: **"Benar atau salah"** (2 pilihan, satu benar) dan **"Pilih beberapa"** (4 pilihan, beberapa benar). Bentuk lama dinamai **"Pilih satu"** dan tetap menjadi bawaan. Urutkan langkah, pasangkan, dan seret ke kelompok dicatat sebagai calon fitur lanjutan tanpa nomor, dan isian bebas tidak dipakai.
   - (b) Hanya Benar atau salah di JS-27 (M), Pilih beberapa menyusul: lebih cepat, tetapi tambahan protokol naik dua kali.
   - (c) Ditambah "Urutkan langkah" sekarang: perlu seret atau tombol naik-turun yang muat di HP 343 px, aturan skor urutan, dan statistik baru; ukuran melebihi L.
2. **Langkah yang memakai bentuk baru.**
   - (a, saran) Hanya Langkah 1. Langkah 2 tetap 3 pilihan bertingkat dengan "yang terjadi" per pilihan, karena kisah akibat satu tindakan adalah isi kartu dampak dan dasar skor 60, 25, dan 0.
   - (b) Benar atau salah juga di Langkah 2 ("tindakan ini tepat?"): tingkat "kurang tepat" dan "yang terjadi" per pilihan hilang.
   - (c) Pilih beberapa di Langkah 2: "yang terjadi" harus ditulis untuk setiap gabungan pilihan (sampai 7 gabungan dari 3 pilihan), sehingga naskah tidak lagi masuk akal.
3. **Isi Benar atau salah.**
   - (a, saran) Pertanyaan Langkah 1 berupa satu pernyataan (paling banyak 100 karakter). Dua pilihan dengan teks sendiri (id `1a` dan `1b`, masing-masing paling banyak 90 karakter, tepat satu benar, masing-masing dengan umpan balik). Penyunting punya tombol isi cepat "Benar / Salah", jadi pasangan lain seperti "Boleh / Tidak boleh" juga bisa. Skor Langkah 1 tetap 40. Peluang menebak (50%, sedangkan pilih satu 25%) diimbangi porsi di paket: naskah Sesi B membuat Benar atau salah paling banyak separuh kejadian baru.
   - (b) Teks pilihan selalu "Benar" dan "Salah" dari `teks.ts`, tidak disimpan di isi: lebih sederhana, tetapi pasangan lain tidak bisa.
   - (c) Seperti (a), tetapi Langkah 1 Benar atau salah bernilai 20: menebak tidak lebih menguntungkan, tetapi skor paling banyak per kejadian tidak lagi selalu 100.
4. **Isi Pilih beberapa.**
   - (a, saran) Tepat 4 pilihan (id `1a`–`1d`), 2 atau 3 di antaranya benar, dan setiap pilihan tetap punya umpan balik. Jumlah yang benar tidak ditulis di layar; arahannya "Pilih semua yang benar".
   - (b) Selalu tepat 2 benar, dan layar menulis "Pilih 2": lebih mudah, tetapi mirip dua kali pilih satu.
   - (c) 1 sampai 3 benar: jumlah tidak bisa ditebak, tetapi soal dengan 1 benar sama dengan pilih satu dan membingungkan.
5. **Skor Pilih beberapa, termasuk benar sebagian.** Langkah 1 tetap paling banyak 40, sehingga satu kejadian tetap paling banyak 100.
   - (a, saran) **Benar dikurangi keliru:** poin = 40 × (benar yang dipilih ÷ jumlah benar − keliru yang dipilih ÷ jumlah keliru), paling kecil 0, dibulatkan ke bawah ke kelipatan 5. Memilih keempatnya selalu 0. "Langkah 1 benar" (untuk statistik, peringkat seri, dan pita "Tepat") hanya bila semua yang benar dipilih tanpa satu pun yang keliru; bila poin lebih dari 0 tetapi belum tepat semua, pita menulis "Sebagian benar".

     | Soal | Tepat semua | Sebagian benar tanpa keliru | Dengan pilihan keliru | Keempatnya |
     |---|---|---|---|---|
     | 2 benar, 2 keliru | 40 | 1 benar: 20 | 2 benar + 1 keliru: 20; 1 benar + 1 keliru: 0 | 0 |
     | 3 benar, 1 keliru | 40 | 2 benar: 25; 1 benar: 10 | 0 | 0 |

   - (b) Semua atau tidak sama sekali: 40 hanya bila tepat semua. Paling sederhana dan sebanding dengan pilih satu, tetapi siswa yang hampir benar mendapat 0.
   - (c) Per pilihan: 10 poin untuk setiap pilihan yang dinilai benar (dipilih bila benar, dibiarkan bila keliru). Memilih keempatnya tetap mendapat 20 atau 30, jadi menebak "pilih semua" menguntungkan.
6. **Petunjuk untuk setiap bentuk.** Muatan tetap terpakai satu, dan skor tidak berkurang (PRD 8.4).
   - (a, saran) Pilih satu: tetap (kalimat dan satu pilihan keliru dicoret). Benar atau salah: kalimat saja, tanpa coretan, karena mencoret satu dari dua sama dengan memberi jawaban. Pilih beberapa: kalimat ditambah "Ada {n} jawaban benar.", tanpa coretan, karena pada soal 3 benar coretan pada satu-satunya pilihan keliru membuka seluruh jawaban. Aturan "petunjuk tidak menyalin pilihan benar" (Architecture 5.4) berlaku untuk setiap pilihan benar.
   - (b) Pilih beberapa: kalimat dan satu pilihan keliru dicoret bila ada 2 keliru; soal 3 benar hanya kalimat.
   - (c) Petunjuk tidak bisa dipakai di bentuk baru: tombol tampil nonaktif dengan alasan singkat.

**Layar pemain dan HP**

7. **Tampilan di dialog dan sentuhan** (percobaan 3).
   - (a, saran)
     - Chip kepala dialog menjadi "Langkah 1 dari 2 · Benar atau salah" atau "Langkah 1 dari 2 · Pilih beberapa", tanpa baris tambahan; pertanyaan Pilih beberapa diakhiri arahan dari naskah.
     - Benar atau salah: dua tombol A dan B berdampingan, perilakunya sama dengan pilih satu.
     - Pilih beberapa: setiap pilihan bertanda kotak yang digambar CSS dengan token yang sudah ada (kosong, atau terisi `sun` dengan ▶ seperti pilihan terpilih sekarang). Ketukan membalik pilihan itu. Tombol **"Kunci jawaban" tetap** di kaki dan aktif bila sedikitnya satu terpilih, dan masa tunggu 600 ms tetap. Di papan ketik, `Spasi`, `Enter`, atau angka 1–4 membalik pilihan, dan `Enter` pada tombol "Kunci jawaban" mengunci; berbeda dengan pilih satu, ketukan kedua pada pilihan tidak mengunci. Pembaca layar mendengar kotak centang (`role="checkbox"`, `aria-checked`).
     - Umpan balik Pilih beberapa di HP (mode ringkas): kisi 2 kolom berisi huruf dan status setiap pilihan ("Benar, kamu pilih", "Benar, terlewat", "Keliru, kamu pilih", "Keliru, tidak dipilih"), tanpa teks pilihan, lalu satu paragraf umpan balik: dari pilihan pertama yang dinilai salah, atau dari pilihan benar pertama bila semua tepat. Di laptop (mode penuh), teks pilihan tetap tampil bersama statusnya. Makna ditulis dengan kata, tidak hanya warna.
   - (b) Arahan di baris tersendiri di atas pilihan: meluap 8 px di 640 × 360 dan 25 px di 610 × 343.
   - (c) Ikon kotak centang piksel baru dari Sesi C (dua keadaan), menunggu pratinjau dan persetujuan.

**Data, statistik, dan konsol**

8. **Statistik guru, pembahasan kelas, rekap pemain, dan layar kelas.**
   - (a, saran)
     - **Statistik per kejadian (JS-13):** "Langkah 1 benar" berarti tepat semua. Benar atau salah menampilkan sebaran 2 pilihan. Pilih beberapa menampilkan persen pemain yang memilih setiap pilihan (jumlahnya bisa lebih dari 100%, dengan catatan), rata-rata poin Langkah 1, "Pilihan keliru terbanyak" (pilihan keliru yang paling sering dipilih), dan "Paling sering terlewat" (pilihan benar yang paling jarang dipilih). Indeks kesulitan tetap (proporsi poin penuh 100). Daftar statistik menyebut bentuk Langkah 1.
     - **Pembahasan di layar kelas:** Benar atau salah menampilkan 2 pilihan dengan persen. Pilih beberapa menampilkan persen pemilih setiap pilihan dengan kata "Benar" atau "Keliru", ditambah baris "Tepat semua: {n}%".
     - **Rekap pemain:** Pilih beberapa menulis semua pilihan pemain, semua pilihan yang benar, dan poinnya ("Sebagian benar, 20 poin"). Benar atau salah seperti pilih satu.
     - **Hasil per ruang dan CSV:** huruf Langkah 1 berupa daftar ("A, C"). CSV jawaban mendapat dua kolom terakhir, "Bentuk Langkah 1" dan "Poin Langkah 1", seperti kolom Durasi JS-25 yang ditambah di akhir. Ketepatan Langkah 1 di peringkat lengkap menghitung tepat semua.
     - **Layar kelas saat bermain** (papan, kemajuan, peta kelas, podium): tidak berubah.
   - (b) Rekap dan pembahasan saja; statistik konsol memperlakukan Pilih beberapa sebagai tepat semua atau tidak, tanpa persen per pilihan.
9. **Penyunting kejadian dan aturan validasi.**
   - (a, saran)
     - Bagian Langkah 1 penyunting mendapat pilihan **"Bentuk Langkah 1"**: Pilih satu (bawaan), Benar atau salah, Pilih beberapa. Di Pilih beberapa, tanda "Benar" setiap pilihan menjadi kotak centang. Pindah dari 4 ke 2 pilihan meminta konfirmasi, karena teks pilihan C dan D dihapus. Pratinjau memakai dialog sungguhan.
     - Aturan baru di Architecture 5.4: isian pilihan `langkah1.bentuk` bernilai `satu`, `bs`, atau `beberapa`, dan bila tidak ada berarti `satu`; `bs` tepat 2 pilihan (id `1a`–`1b`) dengan tepat satu benar; `beberapa` tepat 4 pilihan dengan 2 atau 3 benar; batas panjang tetap; aturan petunjuk berlaku untuk setiap pilihan benar. Setiap aturan mendapat kode temuan dan kalimat konsol sendiri (seperti JS-12).
     - Mengubah bentuk menghasilkan versi baru saat diterbitkan, sehingga statistik tidak tercampur (JFR-44).
   - (b) Bentuk dipilih sekali saat kejadian dibuat dan tidak bisa diubah sesudahnya: penyunting lebih sederhana, tetapi salah pilih berarti membuat kejadian baru.
10. **Ke-40 kejadian lama, `isi_json`, dan migrasi D1.**
    - (a, saran) **Tanpa migrasi D1.** Isian `bentuk` yang tidak ada berarti `satu`, jadi ke-40 kejadian, berkas semai, dan versi terbit yang sudah ada tetap sah tanpa diubah. `content:check:jejak` dan uji bank lama harus lulus tanpa perubahan data. Jawaban disimpan di kolom yang sudah ada: `langkah1_opsi` berisi id asli dipisah koma menurut urutan asli (misalnya `1a,1c`), `langkah1_benar` 1 hanya bila tepat semua, dan `poin` berisi total. Poin Langkah 1 dihitung ulang sebagai `poin` dikurangi poin tingkat Langkah 2. SQLite Durable Object juga tanpa tabel baru.
    - (b) Migrasi `0003` menambah kolom `jawaban.langkah1_poin`: data lebih jelas untuk statistik dan CSV, tetapi kolom itu kosong untuk jawaban lama, dan ini migrasi produksi pertama sejak JS-11.
11. **Protokol dan pemain dengan kode lama** (percobaan 1).
    - (a, saran) `PROTOKOL_VERSI` tetap 6, dan `PROTOKOL_TAMBAHAN` naik ke **2**.
      - Isian baru hanya dikirim untuk kejadian berbentuk baru, jadi pesan kejadian pilih satu tetap sama persis dengan v1.2.
      - `kejadian_terbuka`: `bentuk` pilihan, dan `opsi1` berisi 2 sampai 4 pilihan. `kunci_1`: `opsiIds` (1–4 id) untuk Pilih beberapa. `petunjuk`: `opsiDicoret` menjadi pilihan, ditambah `jumlahBenar`. `hasil_1`: `bentuk`, poin sebagian, dan daftar pilihan benar. `selesai.rekap` dan `data_pembahasan`: isian daftar untuk bentuk baru.
      - Ruang yang memuat sedikitnya satu kejadian berbentuk baru memerlukan tambahan 2. HP dengan kode v1.2 (`?tambahan=1`) yang masuk ruang itu diminta memuat ulang ("Ada pembaruan. Muat ulang halaman.", tutup 4005). Ruang yang semua kejadiannya pilih satu tetap menerima kode v1.1 dan v1.2.
      - `/api/sehat` menjawab `"tambahan":2`. Ruang 5 menit tetap memerlukan tambahan 1, jadi kode v1.3 juga diterima di sana.
      - Konsol yang belum dimuat ulang sesudah rilis tidak bisa membaca statistik kejadian berbentuk baru (skema lama `.length(4)`) sampai dimuat ulang; layar kelas selalu dibuka di tab baru dari konsol.
    - (b) `PROTOKOL_VERSI` naik ke 7: skema dan uji lebih sederhana, tetapi semua HP, layar kelas, dan konsol yang terbuka saat rilis harus memuat ulang sekali.

**Naskah, pemecahan, versi, dan uji**

12. **Permintaan ke Sesi B (PB-2).**
    - (a, saran) **8 naskah baru, K-41 sampai K-48, satu per zona:** 4 Benar atau salah (Z1, Z3, Z5, Z7) dan 4 Pilih beberapa (Z2, Z4, Z6, Z8; dua soal 2 benar dan dua soal 3 benar). Sesudah itu semai tambahan kedua (`bank-tambahan-2.json`) dengan paket baru "Paket variasi 8", yang juga pas untuk ronde 5 menit (tanpa catatan "lebih dari 8 kejadian").
      - Aturan penulisan tambahan: Benar atau salah memakai satu pernyataan yang jelas, tanpa sangkalan ganda ("tidak … tidak"), dan dua pernyataan Benar serta dua pernyataan Salah di antara keempatnya; umpan balik menjelaskan alasan untuk kedua pilihan. Pilih beberapa memakai pertanyaan yang diakhiri "Pilih semua yang benar.", pilihan keliru yang masuk akal, umpan balik setiap pilihan, dan petunjuk yang tidak menyebut jumlah (jumlah ditambahkan server). Aturan lama tetap: situasi paling banyak 3 kalimat, Langkah 2 tiga pilihan bertingkat, rujukan dari pustaka yang ada, dan rujukan baru berstatus `belum` dengan catatan "perlu verifikasi".
      - Urutan: naskah boleh mulai sesudah `Spesifikasi disetujui: JS-27` (skema final). Semai dikerjakan sesudah ZIP JS-27a dan JS-27b di-commit, karena `content:check:jejak` memerlukan skema baru. Rujukan baru diverifikasi Peninjau, dan kejadian diterbitkan di konsol produksi sesudah rilis.
    - (b) 16 naskah (dua per zona, satu untuk setiap bentuk baru): bahan uji lebih kaya, tetapi pekerjaan Sesi B dan Peninjau dua kali lipat.
    - (c) Langkah 1 beberapa kejadian lama diubah ke bentuk baru: bertentangan dengan permintaan agar ke-40 kejadian tetap tanpa diubah, dan setiap perubahan menjadi versi baru.
13. **Pemecahan dan ukuran.**
    - (a, saran) Satu fitur JS-27 (**L**), dibangun dalam dua bagian berurutan, masing-masing dengan ZIP dan laporan uji sendiri, lalu satu rilis:
      - **JS-27a Benar atau salah (M):** isian `bentuk`, skema dan validasi, penyunting dan pratinjau, tambahan protokol 2 beserta penjaganya, dialog 2 pilihan, Petunjuk tanpa coretan, rekap, pembahasan, statistik, dan CSV untuk 2 pilihan;
      - **JS-27b Pilih beberapa (M ke L):** kunci beberapa pilihan, skor sebagian, umpan balik ringkas, Petunjuk dengan jumlah benar, statistik per pilihan, dan kolom "Poin Langkah 1".
      - Bagian a menyiapkan semua jalur yang dipakai bagian b, sehingga bagian b lebih kecil dan lebih mudah diuji.
    - (b) Satu Build sekaligus (L): satu laporan, tetapi ZIP dan ujinya sangat besar.
    - (c) Dua fitur dan dua rilis (Benar atau salah lebih dulu): tambahan protokol naik dua kali (2 lalu 3).
14. **Tempat JS-27 di peta versi.**
    - (a, saran) JS-27 menjadi **rilis v1.3** sendiri. JS-26 (bantuan gerak), JS-19, dan JS-20, yang belum direncanakan, bergeser ke v1.4. Tempat JS-28 ditetapkan di Plan JS-28 (chat terpisah), yang Build-nya menunggu rilis JS-27. PRD 17, AGENTS 5, dan backlog dokumen ini diperbarui di ZIP Build JS-27a.
    - (b) JS-27 masuk v1.3 bersama JS-26, JS-19, dan JS-20 (KT-19): rilis jauh lebih lambat, dan JS-28 ikut menunggu.
    - (c) JS-27 masuk v1.3 bersama JS-26 saja; JS-19 dan JS-20 ke v1.4.
15. **Uji dan beban.**
    - (a, saran) Uji unit untuk skor, validasi, dan keadaan dialog; uji server untuk kunci, poin sebagian, penjaga tambahan 2, statistik, dan CSV; uji ujung ke ujung untuk dialog di tiga ukuran HP dan dua ukuran laptop, papan ketik, sentuhan, dan pembahasan layar kelas. `sim:beban` wajib, karena protokol dan inti ruang berubah: 1 ruang × 50 bot dengan paket tiruan yang memuat ketiga bentuk, sekali tanpa tunda dan sekali dengan tunda. Ditambah percobaan pemilik proyek di HP sungguhan di lingkungan uji. Batas kenaikan ukuran ditetapkan di Specify sesudah prototipe.
    - (b) Tanpa `sim:beban`, karena ukuran pesan hampir tidak berubah.

### Keputusan terbuka yang perlu dijawab

- **KT-20 Waktu rilis JS-27 terhadap uji coba kelas.** Diputuskan 12 Des 2026: **a** (sesudah uji coba kelas).
  - (a, saran) **Sesudah uji coba kelas.** Uji coba memakai v1.2 (sesudah penutupan JS-24 dan JS-25) dan JS-16d. Plan, Specify, Build, dan Test JS-27 tetap berjalan di lingkungan uji selama itu; hanya rilis produksi yang menunggu. Alasannya: uji coba tidak tertunda; kode baru tidak dicoba pertama kali di depan kelas; ukuran PRD 16 (ketepatan Langkah 1 naik dari sesi pertama ke sesi kedua) tidak tercampur perubahan bentuk soal; dan K-41 sampai K-48 masih harus ditulis, diverifikasi Peninjau, dan diterbitkan.
  - (b) **Sebelum uji coba kelas:** uji coba sekaligus mencoba bentuk baru, tetapi menunggu JS-27a, JS-27b, naskah dan semai Sesi B, verifikasi rujukan, dan penerbitan, sehingga uji coba mundur beberapa minggu.
  - (c) Kode dirilis sebelum uji coba, tetapi uji coba tetap memakai Paket inti 16 tanpa bentuk baru: kode baru terpasang lebih awal, tetapi risikonya tetap ada di kelas tanpa manfaat bentuk baru.
- KT-12 (durasi bawaan 15 menit dan 16 kejadian) tetap terbuka sampai sesudah uji coba kelas.

### Rencana rinci JS-27 (bila usulan a dipilih)

- Status: Direncanakan (12 Des 2026).
- Memenuhi: lihat kepala bagian ini.
- Bergantung pada: penutupan JS-24 dan JS-25; JS-08 sampai JS-13 (Selesai).
- File yang dibuat/diubah (perkiraan; daftar pasti di spesifikasi):
  - inti: `tipe.ts`, `konten/skema.ts`, `konten/periksa.ts`, `protokol.ts`, `protokol-kelas.ts`, `versi.ts`, `aturan.ts` (poin sebagian), `statistik.ts`, `hasil.ts`, `bank.ts`;
  - dialog bersama: `bersama/dialogKeadaan.ts`, `DialogKejadian.tsx`, `TombolPilihan.tsx`;
  - layar pemain: `pemain/App.tsx`, `Rekap.tsx`, `pratinjau.ts`, `LayarPratinjau.tsx`, `teks.ts`, `styles/jejak.css`;
  - konsol dan layar kelas: `admin/bank/Penyunting.tsx`, `BagianPenyunting.tsx`, `Pratinjau.tsx`, `admin/halaman/Statistik.tsx`, `HasilRuang.tsx`, `admin/kelas/Pembahasan.tsx`, `KartuBahas.tsx`, `teks-konsol.ts`;
  - server: `ruang/inti-ruang.ts`, `kejadian-ruang.ts`, `skill-ruang.ts`, `rekap-ruang.ts`, `RuangJejak.ts`, `api/ruang.ts`, `db/statistik.ts`, `db/ruang.ts`, `ekspor/csv.ts`, `index.ts` (`/api/sehat`);
  - `scripts/jejak-setara/simulasi-beban.mjs`; uji unit, server, dan ujung ke ujung; `rilis/v1.3.md`;
  - dokumen utama: PRD (JFR yang diubah, 8.3–8.5, 10, 11.2, 17, 20 KT-20, 21), Architecture (5.1, 5.4, 6.2, 6.3, 6.4, 8.3, 8.4), Design System 10, dan AGENTS 5 dan 7 butir 14.
- Migrasi D1: tidak ada (usulan 10a).
- Pesan protokol baru/berubah: isian pilihan di `kejadian_terbuka`, `kunci_1`, `petunjuk`, `hasil_1`, `selesai`, dan `data_pembahasan`; `PROTOKOL_TAMBAHAN` 2; `PROTOKOL_VERSI` tetap 6 (usulan 11a).
- Aset yang dibutuhkan: tidak ada yang baru (kotak pilihan digambar CSS dengan token yang ada; usulan 7a).
- Hasil percobaan risiko: percobaan 1 sampai 7.
- Usulan: 1 sampai 15.
- Keputusan terbuka yang perlu dijawab: KT-20; KT-12 tetap terbuka.
- Dependensi baru: tidak ada.
- Risiko: lihat bagian "Risiko".
- Ukuran: L, dipecah JS-27a (M) dan JS-27b (M ke L) (usulan 13a).

### Rencana rilis v1.3 (bila usulan 14a dan KT-20 a dipilih)

1. Sesudah Gerbang 1: Specify JS-27 (satu spesifikasi untuk kedua bagian). Sesi B boleh mulai menulis K-41 sampai K-48 sesudah `Spesifikasi disetujui: JS-27`.
2. Build dan Test JS-27a, lalu JS-27b, masing-masing dengan ZIP sendiri. Sesudah setiap push, "Jejak: uji" memasangnya di lingkungan uji, dan pemilik proyek mencobanya di HP sungguhan dengan ruang uji (kejadian `kerja`).
3. Sesi B menulis dan menyemai K-41 sampai K-48 ("Paket variasi 8") di lingkungan uji.
4. ZIP Build JS-27b memuat `rilis/v1.3.md`: protokol tetap 6 dengan tambahan 2, tanpa migrasi D1, dan cara kembali ke v1.2.
5. Uji coba kelas berjalan dengan v1.2 (KT-20 a). Sesudahnya pemilik proyek membalas `Rilis: v1.3` dan menjalankan "Jejak: produksi" di luar jam pelajaran. Peninjau memverifikasi rujukan baru, lalu admin menerbitkan K-41 sampai K-48.
6. Cara kembali: tutup semua ruang lebih dulu (server v1.2 menolak `kunci_1` dengan `opsiIds`), lalu **Workers & Pages → jejak-setara → Deployments**, pilih v1.2, dan **Rollback**. D1 tidak berubah. Kejadian berbentuk baru yang sudah terbit tidak boleh dipakai di ruang baru sampai v1.3 dipasang lagi.

### Risiko

1. **Siswa bingung dengan cara menjawab baru** (ketukan kedua tidak mengunci di Pilih beberapa): chip bentuk di kepala dialog, arahan di pertanyaan, dan tombol "Kunci jawaban" yang tetap. Diamati saat uji coba sesudah rilis.
2. **Menebak di Benar atau salah:** skor tetap 40 (usulan 3a) dengan porsi terbatas di paket; ditimbang ulang dengan statistik sesudah rilis.
3. **Rasa adil skor sebagian:** tabel skor ditulis di panduan guru dan rekap menulis poinnya; memilih keempatnya selalu 0.
4. **HP dengan kode lama:** ditangani penjaga tambahan 2 (percobaan 1 dan usulan 11a), dan diuji di server.
5. **Statistik dan CSV lama:** kolom baru di akhir CSV; statistik per versi kejadian, dan kejadian lama tidak berubah versi.
6. **Pekerjaan paralel di `PLAN.md`:** chat JS-28 bekerja bersamaan. Karena ZIP disalin dengan "Replace", berkas `PLAN.md` dari ZIP yang disalin terakhir menimpa seluruh isi berkas yang lebih dulu. Commit ZIP ini lebih dulu, lalu berikan ZIP `main` terbaru kepada chat JS-28 sebelum ia menyerahkan `PLAN.md`.
7. **Ukuran kode:** perkiraan +1 sampai +2 KB di layar pemain dan konsol, jauh di bawah batas; diukur di Specify.
8. **Galeri:** setiap ZIP dicek dengan `build:pages`, dan ke-178 berkas harus identik byte.

### Tanggapan permintaan Sesi B dan C (Plan JS-27, 12 Des 2026)

| Kode | Permintaan singkat | Tanggapan Sesi A | Perubahan |
|---|---|---|---|
| A-1 sampai A-18 (Sesi B) | Berbagai permintaan sampai 23 Nov 2026 | Semuanya sudah diterapkan; tidak ada A-19 | Tidak ada |
| C-19 dan C-20 (Sesi C) | Uji 31 kotak dan dokumen gambar medan | Sudah diterapkan di JS-18 dan JS-23; status di `Daftar_Aset.md` masih "Diajukan" | Tidak ada |
| PB-2 (untuk Sesi B) | Naskah K-41 sampai K-48 dan semai tambahan kedua | Usulan 12a dipilih. Diganti usulan 28a (16 naskah, K-41 sampai K-56, dalam empat tahap). Isi lengkapnya di spesifikasi JS-27, bagian "Permintaan untuk Sesi B (PB-2)", dan berlaku sesudah `Spesifikasi disetujui: JS-27` | Berlaku sejak 12 Des 2026: PB-2a (6 naskah Dua pilihan dan Pilih kalimat) boleh dimulai; PB-2b sampai PB-2d menunggu ZIP Build sebelumnya. **Selesai 15 Des 2026** (`Diterima: semai tambahan kedua`, commit `81f03b6`); catatannya di bagian "PB-2 selesai dan Permintaan A-19" |

### Catatan Plan yang ditanggapi

| Catatan | Tanggapan |
|---|---|
| Temuan 1 JS-24 (kelompok Menu di bawah lapisan jeda) | Tidak tersentuh JS-27; catatan tetap |
| Fokus tombol Menu sesudah panel ditutup (dari Build JS-24) | Tidak tersentuh JS-27; catatan tetap |
| Semua fitur: `build:pages` identik dengan galeri | Percobaan 7: 178 berkas identik byte |

### Perubahan Plan JS-27 (12 Des 2026, permintaan pemilik proyek)

- Status: **Disetujui (12 Des 2026)** lewat `Setuju: perubahan JS-27` tanpa pilihan lain: usulan 16 sampai 19 = a; usulan 20 dan 21 diganti usulan 22 dan 28 di perubahan kedua. Usulan 1 sampai 15 dan KT-20 tetap seperti yang disetujui, kecuali bagian yang diganti di bawah.
- Permintaan: sesudah Gerbang 1, pemilik proyek meminta dua saran tambahan Sesi A masuk JS-27: nomor 1 ("Siapa yang benar?", dua tokoh berbeda pendapat) dan nomor 4 ("Ketuk kalimat di situasi").
- Saran lain di percakapan yang sama tidak masuk JS-27 dan dicatat sebagai calon fitur sesudah uji coba kelas: tingkat keyakinan sesudah Langkah 1, alasan bertingkat (two-tier), coba lagi untuk setengah poin, "Hak atau kewajiban?" (setiap pernyataan diberi tombol Hak atau Kewajiban), dan pasangkan dengan "ketuk kiri lalu ketuk kanan". Pasangkan dengan garis seret dan menyusun kata tidak disarankan (garis seret sulit di HP 610 × 343 dan pasangan bisa ditebak dari kata yang sama; susunan kata bisa benar dengan lebih dari satu urutan). Pemilik proyek tidak memilih di antara pilihan "Hak atau kewajiban?", sehingga dicatat sebagai pilihan a (calon fitur).

#### Hasil percobaan tambahan

8. **Bank sekarang dan "Pilih kalimat":** 37 dari 40 situasi berisi 3 kalimat dan 3 berisi 2 kalimat. Situasi 3 kalimat terpanjang K-39 (265 karakter; kalimat 98, 125, dan 40 karakter). Kalimat terpanjang di seluruh bank 132 karakter.
9. **Maket "Pilih kalimat"** (pratinjau `?pratinjau=1` dengan isi K-39, pertanyaan 58 karakter, tiga kalimat sebagai tombol dalam satu kolom; angka = tinggi yang harus digulir terhadap tinggi area isi):

   | Tampilan | HP 731 × 411 | HP 640 × 360 | HP 610 × 343 | Laptop 1280 × 720 | Laptop 1024 × 768 |
   |---|---|---|---|---|---|
   | Pilihan Langkah 1 (HP) atau kotak situasi + tiga tombol kalimat (laptop) | 0 / 285 | 0 / 234 | 0 / 217 | 0 / 329 | 0 / 370 |
   | Laptop: tiga tombol kalimat tanpa kotak situasi | – | – | – | 0 / 223 | 0 / 238 |

   Di HP, tampilan situasi (dengan efek ketik) tetap seperti sekarang, lalu "Lihat pilihan" menampilkan tiga kalimat sebagai tombol. Semuanya muat tanpa digulir.

#### Usulan tambahan

16. **"Siapa yang benar?" dan nama bentuk dua pilihan.** "Siapa yang benar?" adalah bentuk dua pilihan dengan teks pilihan berupa ucapan dua tokoh, jadi tidak perlu kode tambahan.
    - (a, saran) Bentuk dua pilihan dinamai **"Dua pilihan"** di chip dialog ("Langkah 1 dari 2 · Dua pilihan") dan di penyunting ("Dua pilihan, misalnya Benar/Salah atau Siapa yang benar?"), karena chip "Benar atau salah" keliru untuk ucapan tokoh. Kunci data menjadi `dua` (menggantikan `bs` di usulan 9 dan 11). Aturan naskah: teks pilihan berbentuk "{Nama}: …" (paling banyak 90 karakter termasuk nama), kedua tokoh ada di set tokoh kejadian, dan urutan pilihan tetap (tidak diacak).
    - (b) Nama "Benar atau salah" tetap, dan pertanyaan "Siapa yang benar?" yang menjelaskan bentuknya.
17. **Bentuk "Pilih kalimat" (saran nomor 4).** Pertanyaan meminta siswa memilih satu kalimat situasi, misalnya "Kalimat mana yang menunjukkan hak seseorang tidak dipenuhi?".
    - (a, saran) Situasi wajib tepat 3 kalimat. Pilihan Langkah 1 adalah ketiga kalimat itu, menurut urutan cerita dan tidak diacak (id `1a`–`1c`), tepat satu benar, masing-masing dengan umpan balik. Isi menyimpan kalimat secara eksplisit di `langkah1.opsi[].teks` (paling banyak 160 karakter), dan validasi memastikan gabungan ketiganya dengan satu spasi sama persis dengan teks situasi (kode temuan baru). Penyunting mengisi teks pilihan sendiri dari situasi, jadi admin hanya menandai kunci dan menulis umpan balik.
    - (b) Isi hanya menyimpan nomor kalimat yang benar dan umpan balik, dan server memecah situasi saat ronde: datanya lebih ringkas, tetapi pemecah kalimat di konsol dan server bisa berbeda untuk singkatan seperti "dr." atau "Pak.".
18. **Skor, Petunjuk, dan data "Pilih kalimat".**
    - (a, saran) Sama dengan pilih satu: Langkah 1 benar 40 poin; Petunjuk berisi kalimat petunjuk dan mencoret satu kalimat keliru; statistik, pembahasan layar kelas, rekap, dan CSV memakai 3 pilihan (huruf A–C). Kalimat situasi yang dicoret tetap terbaca, sama seperti pilihan yang dicoret sekarang.
    - (b) Petunjuk hanya kalimat, tanpa coretan, seperti "Dua pilihan".
19. **Tampilan "Pilih kalimat"** (percobaan 9).
    - (a, saran) Di HP, tidak ada perubahan alur: situasi tampil dengan efek ketik, lalu "Lihat pilihan" menampilkan tiga kalimat sebagai tombol satu kolom. Di laptop, kotak situasi tetap tampil di atas tiga tombol kalimat, sama seperti bentuk lain. Chip: "Langkah 1 dari 2 · Pilih kalimat".
    - (b) Di laptop, kotak situasi disembunyikan dan cerita dibaca langsung dari tombol kalimat: lebih pendek, tetapi tanpa efek ketik dan berbeda dari bentuk lain.
20. **Pemecahan dan ukuran** (menggantikan usulan 13).
    - (a, saran) Tetap dua bagian, dengan satu rilis v1.3:
      - **JS-27a Bentuk berjawaban satu (M ke L):** "Dua pilihan" (termasuk Benar atau salah dan "Siapa yang benar?") dan "Pilih kalimat". Keduanya memakai jalur yang sama: jumlah pilihan 2 atau 3, urutan tetap, dan skor seperti pilih satu. Bagian ini juga memuat isian `bentuk`, validasi, penyunting, tambahan protokol 2, rekap, pembahasan, statistik, dan CSV.
      - **JS-27b Pilih beberapa (M ke L):** seperti usulan 13a.
      - Ukuran JS-27 menjadi L dengan dua bagian.
    - (b) "Pilih kalimat" menjadi bagian tersendiri, JS-27c: setiap ZIP lebih kecil, tetapi ada tiga laporan uji sebelum rilis.
21. **Permintaan ke Sesi B (PB-2)** (menggantikan usulan 12).
    - (a, saran) **12 naskah, K-41 sampai K-52:** 4 "Dua pilihan" (2 Benar atau salah dan 2 "Siapa yang benar?"), 4 "Pilih beberapa", dan 4 "Pilih kalimat". Setiap zona mendapat 1 atau 2 kejadian baru. Semai tambahan kedua memuat ke-12 kejadian dan "Paket variasi 8" (satu kejadian per zona, setiap bentuk sedikitnya dua kali), yang juga pas untuk ronde 5 menit. Aturan tambahan untuk "Pilih kalimat": situasi tepat 3 kalimat, setiap kalimat paling banyak 160 karakter, hanya satu kalimat yang menjawab pertanyaan, dan kalimat lain tetap bagian cerita yang masuk akal, bukan pengecoh yang jelas salah.
    - (b) Tetap 8 naskah: 3 "Dua pilihan", 3 "Pilih beberapa", dan 2 "Pilih kalimat".

#### Dampak pada bagian lain Plan

- Protokol (usulan 11a): `bentuk` di `kejadian_terbuka` bernilai `dua`, `kalimat`, atau `beberapa`; `opsi1` berisi 2 sampai 4 pilihan, dan teks pilihan boleh sampai 160 karakter (hanya "Pilih kalimat" yang memakai lebih dari 90). `PROTOKOL_TAMBAHAN` tetap naik ke 2 dan `PROTOKOL_VERSI` tetap 6.
- Data (usulan 10a): tetap tanpa migrasi D1. `langkah1_opsi` untuk "Pilih kalimat" berisi satu id seperti pilih satu.
- Ukuran kode: perkiraan kenaikan layar pemain menjadi +1,5 sampai +2,5 KB dan konsol +2 sampai +3 KB; batasnya ditetapkan di Specify.
- Rencana rilis v1.3 dan KT-20 a (rilis sesudah uji coba kelas) tidak berubah.

### Perubahan kedua Plan JS-27: semua bentuk masuk JS-27 (12 Des 2026)

- Status: **Disetujui (12 Des 2026)** lewat `Setuju: perubahan JS-27`: usulan 16 sampai 19 dan 22 sampai 28 = a. Usulan 20 dan 21 diganti usulan 22 dan 28. Spesifikasi: [`specs/JS-27-variasi-jawaban.md`](specs/JS-27-variasi-jawaban.md).
- Permintaan pemilik proyek: semua cara menjawab yang pernah disebut dibangun di permainan. Dari tiga pilihan yang ditawarkan Sesi A, pemilik proyek memilih **(b): semua masuk JS-27, dibagi menjadi JS-27a sampai JS-27d**. Pilihan lain yang ditolak: (a) bentuk sisanya menjadi fitur JS-29, dan (c) hanya sebagian bentuk sisanya.
- Tujuh bentuk Langkah 1 di JS-27: **Dua pilihan** (termasuk Benar atau salah dan "Siapa yang benar?"), **Pilih kalimat**, **Pilih beberapa**, **Kelompokkan** (misalnya hak atau kewajiban), **Urutkan**, **Pasangkan**, dan **Susun kata**. "Pilih satu" (bentuk sekarang) tetap menjadi bawaan. Isian bebas tetap tidak dipakai.
- Catatan Sesi A yang tetap berlaku: garis seret dan susunan 4 + 4 seperti contoh gambar pemilik proyek tidak muat di HP, dan pasangannya bisa ditebak dari kata yang sama. Karena itu Pasangkan memakai ketuk kiri lalu ketuk kanan (usulan 25). Susun kata bisa benar dalam lebih dari satu urutan dan lebih banyak menguji tata bahasa; usulan 26 membatasi risikonya.

#### Hasil percobaan tambahan

10. **Maket empat bentuk baru** (pratinjau `?pratinjau=1`, bentuk lembar di HP dan panel di laptop; angka = tinggi yang harus digulir terhadap tinggi area isi; semua tombol sentuh sedikitnya 44 px):

    | Bentuk dan isi maket | HP 731 × 411 | HP 640 × 360 | HP 610 × 343 | Laptop 1280 × 720 | Laptop 1024 × 768 |
    |---|---|---|---|---|---|
    | Kelompokkan: 4 baris pernyataan dengan tombol Hak dan Kewajiban | 12 | 63 | 80 | 0 | 0 |
    | Kelompokkan: 3 baris pernyataan | 0 | 0 | 14 | 0 | 0 |
    | Kelompokkan: satu pernyataan per layar ("Pernyataan 2 dari 4") | 0 | 0 | 0 | 0 | 0 |
    | Urutkan: 4 langkah (48–52 karakter) dengan nomor | 0 | 15 | 32 | 0 | 0 |
    | Pasangkan: 3 butir kiri dan 4 butir kanan, dua kolom | 0 | 0 | 16 | 0 | 0 |
    | Susun kata: baris kalimat dan 6 kepingan | 0 | 0 | 0 | 0 | 0 |

    - Pernyataan Kelompokkan sepanjang 43–45 karakter tetap menjadi dua baris karena tombol Hak dan Kewajiban memakan lebar, jadi memendekkan teks tidak membantu; yang membantu adalah satu pernyataan per layar di HP.
    - Gulir 15–32 px di dua HP terkecil sama besarnya dengan umpan balik pilih satu sekarang (percobaan 3).

#### Usulan tambahan

22. **Pembagian JS-27** (menggantikan usulan 13 dan 20).
    - (a, saran) Empat bagian berurutan, masing-masing dengan ZIP dan laporan uji sendiri, lalu satu rilis v1.3 sesudah keempatnya selesai, dengan `PROTOKOL_TAMBAHAN` 2:
      - **JS-27a Bentuk berjawaban satu (M ke L):** Dua pilihan dan Pilih kalimat. Bagian ini juga memasang isian `bentuk`, validasi per bentuk, penyunting, penjaga tambahan protokol, dan jalur rekap, pembahasan, statistik, serta CSV yang dipakai bagian lain.
      - **JS-27b Penilaian per butir (L):** Pilih beberapa dan Kelompokkan. Keduanya menilai setiap butir sendiri dan memberi skor sebagian.
      - **JS-27c Jawaban berupa susunan (L):** Urutkan dan Pasangkan. Keduanya diisi dengan ketukan berurutan dan dinilai dari susunannya.
      - **JS-27d Susun kata (M).**
    - (b) Dua rilis: v1.3 berisi JS-27a dan JS-27b (tambahan 2), lalu v1.4 berisi JS-27c dan JS-27d (tambahan 3). Bentuk pertama lebih cepat sampai ke kelas dan risiko setiap rilis lebih kecil, tetapi rilis di luar jam pelajaran dua kali.
23. **Kelompokkan.**
    - (a, saran) Empat pernyataan (masing-masing paling banyak 70 karakter) dan dua kelompok yang labelnya ditulis naskah (paling banyak 16 karakter; bawaan "Hak" dan "Kewajiban", bisa juga misalnya "Menghormati hak" dan "Melanggar hak"). Setiap kelompok berisi sedikitnya satu pernyataan.
      - Di HP (mode ringkas), satu pernyataan per layar dengan dua tombol besar dan baris penanda "1 2 3 4" untuk kembali ke pernyataan mana pun; sesudah memilih, layar pindah ke pernyataan berikutnya. Di laptop, keempat baris tampil sekaligus, masing-masing dengan dua tombol.
      - "Kunci jawaban" aktif bila keempat pernyataan sudah diberi kelompok.
      - Skor 10 per pernyataan yang benar (paling banyak 40). "Langkah 1 benar" bila keempatnya benar.
      - Petunjuk: kalimat petunjuk, lalu satu pernyataan langsung ditempatkan di kelompok yang benar dan dikunci.
      - Statistik: persen benar setiap pernyataan dan "Paling sering salah kelompok".
    - (b) Tiga pernyataan dalam baris di semua layar: tanpa tampilan per layar, tetapi gulir 14 px di 610 × 343 dan skornya 40 ÷ 3.
24. **Urutkan.**
    - (a, saran) Empat langkah (masing-masing paling banyak 55 karakter), tampil teracak. Siswa mengetuk langkah sesuai urutan, dan nomor 1 sampai 4 muncul di langkah itu. Mengetuk langkah bernomor melepas nomornya, dan nomor sesudahnya bergeser. "Kunci jawaban" aktif bila keempatnya bernomor.
      - Skor dari pasangan langkah yang urutannya benar: 40 × pasangan benar ÷ 6, dibulatkan ke bawah ke kelipatan 5. Contoh untuk urutan benar 1-2-3-4: jawaban 2-1-3-4 mendapat 30 (5 dari 6 pasangan), dan jawaban 4-3-2-1 mendapat 0. "Langkah 1 benar" hanya bila urutan tepat.
      - Petunjuk: kalimat petunjuk, lalu langkah pertama langsung ditempatkan di nomor 1.
      - Aturan naskah: hanya untuk tindakan yang urutannya benar-benar satu (misalnya cara melapor), bukan sikap yang boleh dilakukan dalam urutan apa pun.
      - Statistik: persen urutan tepat, dan langkah yang paling sering salah tempat.
    - (b) Skor 10 per langkah di posisi yang tepat: lebih mudah dijelaskan, tetapi satu langkah yang salah tempat di awal bisa membuat semua posisi lain bergeser dan bernilai 0.
    - (c) Tiga langkah: tanpa gulir, tetapi hanya ada 6 urutan yang mungkin, jadi mudah ditebak.
25. **Pasangkan.**
    - (a, saran) Tiga butir kiri (masing-masing paling banyak 50 karakter) dan empat butir kanan (masing-masing paling banyak 40 karakter, satu di antaranya tidak berpasangan), dalam dua kolom. Siswa mengetuk butir kiri lalu butir kanan, dan garis antara keduanya digambar otomatis. Mengetuk butir yang sudah berpasangan melepasnya. "Kunci jawaban" aktif bila ketiga butir kiri sudah berpasangan.
      - Butir kanan keempat membuat pasangan terakhir tidak otomatis benar.
      - Skor: 40 × pasangan benar ÷ 3, dibulatkan ke bawah ke kelipatan 5 (1 pasangan 10, 2 pasangan 25, 3 pasangan 40).
      - Petunjuk: kalimat petunjuk, lalu butir kanan yang tidak berpasangan dicoret.
      - Validasi: peringatan baru bila butir kiri dan pasangannya memakai kata yang sama (5 huruf atau lebih), agar jawaban tidak bisa ditebak dari kata.
      - Statistik: persen benar setiap butir kiri dan pasangan keliru terbanyak.
    - (b) Empat butir kiri dan empat butir kanan seperti contoh gambar: gulir lebih panjang di HP, dan pasangan terakhir selalu benar sesudah tiga pasangan lain benar.
26. **Susun kata.**
    - (a, saran) Awalan kalimat yang tetap (pilihan, paling banyak 30 karakter) dan 4 sampai 6 kepingan (masing-masing paling banyak 15 karakter). Naskah menulis 1 sampai 3 susunan yang benar. Siswa mengetuk kepingan untuk menambahkannya ke kalimat, dan mengetuk kepingan di kalimat untuk mengembalikannya. "Kunci jawaban" aktif bila semua kepingan terpakai.
      - Skor semua atau tidak: 40 bila susunannya sama dengan salah satu susunan benar.
      - Umpan balik: satu kalimat untuk jawaban benar, satu kalimat untuk jawaban keliru, ditambah susunan benar yang pertama.
      - Petunjuk: kalimat petunjuk, lalu kepingan pertama langsung ditempatkan.
      - Aturan naskah: kalimat menyatakan hak atau kewajiban di kartu dampak kejadian itu, dan semua susunan lain yang tetap benar wajib ditulis.
      - Statistik: persen benar dan susunan keliru terbanyak.
    - (b) Skor sebagian per kepingan di posisi yang benar terhadap susunan benar terdekat: lebih lunak, tetapi sulit dijelaskan kepada siswa.
27. **Data dan protokol untuk bentuk baru** (melengkapi usulan 10a dan 11a).
    - (a, saran) Isi `langkah1` mengikuti bentuknya: Kelompokkan menyimpan dua label dan kelompok setiap pernyataan; Urutkan menyimpan langkah menurut urutan benar; Pasangkan menyimpan butir kiri beserta pasangannya dan butir kanan; Susun kata menyimpan awalan, kepingan, susunan benar, dan dua umpan balik. Kejadian tanpa `bentuk` tetap pilih satu, jadi ke-40 kejadian lama tidak berubah.
      - Jawaban disimpan sebagai teks ringkas per bentuk di kolom `jawaban.langkah1_opsi` yang sudah ada. `langkah1_benar` 1 bila semuanya tepat, dan `poin` berisi total, sehingga **tetap tanpa migrasi D1**. Format teks ringkas ditetapkan di Specify.
      - Pesan `kejadian_terbuka`, `kunci_1`, `petunjuk`, `hasil_1`, `selesai`, dan `data_pembahasan` mendapat isian pilihan khusus bentuk baru, dan isian itu hanya dikirim untuk kejadian berbentuk baru. `PROTOKOL_VERSI` tetap 6, dan `PROTOKOL_TAMBAHAN` 2 (atau 2 lalu 3 bila usulan 22b).
      - Setiap bentuk menampilkan arahan satu kalimat di chip dialog, misalnya "Langkah 1 dari 2 · Urutkan".
    - (b) Tabel D1 baru untuk jawaban bentuk baru: data lebih rapi untuk kueri, tetapi butuh migrasi produksi.
28. **Permintaan ke Sesi B (PB-2)** (menggantikan usulan 12 dan 21).
    - (a, saran) **16 naskah, K-41 sampai K-56, dua per zona:** 4 Dua pilihan (2 Benar atau salah dan 2 "Siapa yang benar?"), lalu masing-masing 2 untuk Pilih kalimat, Pilih beberapa, Kelompokkan, Urutkan, Pasangkan, dan Susun kata. Naskah ditulis bertahap mengikuti Build:
      - PB-2a: 6 naskah (Dua pilihan dan Pilih kalimat) sesudah `Spesifikasi disetujui: JS-27`;
      - PB-2b: 4 naskah (Pilih beberapa dan Kelompokkan);
      - PB-2c: 4 naskah (Urutkan dan Pasangkan);
      - PB-2d: 2 naskah (Susun kata).
      - Semai tambahan kedua di akhir memuat ke-16 kejadian dan "Paket variasi 8" (satu kejadian per zona, ketujuh bentuk terwakili).
    - (b) 28 naskah (4 per bentuk): bahan uji lebih kaya, tetapi pekerjaan Sesi B dan verifikasi Peninjau hampir dua kali lipat.

#### Dampak pada bagian lain Plan

- **Ukuran:** JS-27 menjadi fitur terbesar sejak 1.0: empat bagian (M ke L, L, L, dan M). Perkiraan kenaikan kode sesudah keempatnya: layar pemain +4 sampai +6 KB, konsol +5 sampai +7 KB (batas 200 KB dan 350 KB; dasar 144,48 KB dan 138,07 KB). Batas per bagian ditetapkan di Specify.
- **Spesifikasi:** satu berkas `specs/JS-27-variasi-jawaban.md` untuk keempat bagian, dengan perilaku dan kriteria penerimaan yang ditandai per bagian.
- **Jadwal:** rilis v1.3 menunggu keempat bagian dan naskah Sesi B, dan tetap sesudah uji coba kelas (KT-20 a). Build JS-28 (mode solo) dimulai sesudah v1.3 dirilis, jadi ikut mundur. Pemilik proyek perlu mengabarkan hal ini ke chat JS-28.
- **Risiko baru:** tujuh bentuk bisa membingungkan siswa. Selain chip bentuk, saat pertama kali bertemu sebuah bentuk dalam satu ronde, siswa melihat arahan singkat cara menjawab di bawah pertanyaan. Rinciannya ditulis di Specify, lalu diamati sesudah rilis.

### Build dan Test JS-27a (12 Des 2026)

- Dibangun dan diuji Sesi A dalam mode ZIP (`Spesifikasi disetujui: JS-27`, D-1 sampai D-4 = a). Laporan: [`tests/JS-27a-hasil.md`](tests/JS-27a-hasil.md). Penafsiran saat Build dicatat di bagian "Catatan Build JS-27a" spesifikasi.
- Yang masuk: bentuk Dua pilihan dan Pilih kalimat di skema, validasi, skor, protokol (`PROTOKOL_TAMBAHAN` 2 dengan penjaga P-44), dialog pemain (chip, arahan, Petunjuk), server ruang, rekap, pembahasan layar kelas, statistik, rincian, CSV (dua kolom baru di akhir), pratinjau, penyunting konsol, kejadian uji K-901 dan K-902, dan `sim:beban --variasi`. Tanpa migrasi D1.
- Perlu keputusan pemilik proyek: Temuan 1 (Pilih kalimat dengan isi terpanjang digulir 26 px di HP 640 × 360 dan 610 × 343; saran a, terima) dan Temuan 2 (konsol awal +2,13 KB dari batas 2,0 KB; saran a, terima). Temuan 3 (teks pengacakan di pratinjau dan statistik) diusulkan masuk Specify JS-27b.
- Keputusan: Pemilik proyek membalas `Diterima: JS-27a, JS-27b, JS-27c` (13 Des 2026): semua temuan yang punya pilihan memakai saran (a). Temuan 1 dan 2 diterima apa adanya. Temuan 3 (a): teks pengganti untuk bentuk yang tidak diacak ditambahkan lewat Specify tambahan kecil (bagian "Keputusan temuan JS-27a sampai JS-27c" di bawah).
- Langkah berikutnya:
  1. Pemilik proyek meng-commit ZIP JS-27a, menunggu "Jejak: uji" hijau, lalu memeriksa AC-19 di HP sungguhan di lingkungan uji.
  2. Pemilik proyek membalas keputusan Temuan 1 dan 2 (misalnya `Diterima: JS-27a`, atau pilihan lain).
  3. Sesudah commit JS-27a, PB-2b (Pilih beberapa dan Kelompokkan) untuk Sesi B boleh dimulai, dan Sesi A melanjutkan Build JS-27b.
  4. JS-27a tidak dirilis sendiri: rilis v1.3 menunggu JS-27d (`rilis/v1.3.md` di ZIP JS-27d). Uji kejadian bentuk baru hanya di lingkungan uji.

### Build dan Test JS-27b (13 Des 2026)

- Dibangun dan diuji Sesi A dalam mode ZIP di atas keadaan ZIP JS-27a. Laporan: [`tests/JS-27b-hasil.md`](tests/JS-27b-hasil.md). Penafsiran saat Build dicatat di bagian "Catatan Build JS-27b" spesifikasi.
- Yang masuk: Pilih beberapa (kotak centang, 2 atau 3 benar, poin sebagian) dan Kelompokkan (dua label, empat pernyataan, satu pernyataan per layar di HP dengan penanda, 10 poin per pernyataan); pita "Sebagian benar" dan status setiap butir di umpan balik, rekap, dan rincian pemain; Petunjuk jumlah benar dan pernyataan yang ditempatkan; pembahasan dan statistik per butir; CSV huruf per bentuk; penyunting; kejadian uji K-903 dan K-904; bot `sim:beban --variasi` untuk kedua bentuk. Tanpa migrasi D1 dan tanpa kenaikan tambahan protokol (tetap 2).
- Perlu keputusan pemilik proyek: Temuan 1 JS-27b (layar pemain +1,98 KB dan konsol +1,76 KB dari batas 1,5 KB; saran a, terima), Temuan 2 JS-27b (Pilih beberapa terpanjang digulir 2 px di HP kecil, sama dengan Pilih satu; saran a, terima), dan temuan JS-27a yang belum dijawab.
- Keputusan: Pemilik proyek membalas `Diterima: JS-27a, JS-27b, JS-27c` (13 Des 2026): semua temuan yang punya pilihan memakai saran (a). Temuan 1 diterima (kelebihan 0,48 KB layar pemain dan 0,26 KB konsol), batas JS-27c dan JS-27d tetap; Temuan 2 diterima (gulir 2 px).
- Keputusan pemilik proyek 13 Des 2026: JS-28 (mode solo) dikerjakan di sesi terpisah yang tidak berjalan bersamaan dengan JS-27, sehingga `PLAN.md` tidak lagi diubah dua chat sekaligus.
- Langkah berikutnya:
  1. Pemilik proyek meng-commit ZIP JS-27b (sesudah ZIP JS-27a), menunggu "Jejak: uji" hijau, lalu memeriksa AC-19 untuk kedua bentuk di HP sungguhan.
  2. Pemilik proyek membalas keputusan temuan (misalnya `Diterima: JS-27a, JS-27b`, atau pilihan lain).
  3. Sesudah commit JS-27b, PB-2c (4 naskah Urutkan dan Pasangkan) untuk Sesi B boleh dimulai, dan Sesi A melanjutkan Build JS-27c (Urutkan dan Pasangkan).

### Build dan Test JS-27c (13 Des 2026)

- Dibangun dan diuji Sesi A dalam mode ZIP di atas keadaan ZIP JS-27b. Laporan: [`tests/JS-27c-hasil.md`](tests/JS-27c-hasil.md). Penafsiran saat Build dicatat di bagian "Catatan Build JS-27c" spesifikasi.
- Yang masuk: Urutkan (empat langkah dengan kotak nomor, lepas nomor, poin dari pasangan langkah yang urutannya benar) dan Pasangkan (tiga butir kiri berhuruf A–C, empat butir kanan bernomor 1–4, garis dan label pasangan, poin 0, 10, 25, atau 40); status per langkah dan per butir kiri di umpan balik, rekap, dan rincian pemain; Petunjuk langkah pertama di nomor 1 dan butir kanan yang dicoret; pembahasan dan statistik per butir; CSV huruf dan nomor; penyunting dengan Naik, Turun, Pasangan, dan "Tidak berpasangan"; kode temuan `PASANGAN_SALAH` dan peringatan `KATA_SAMA`; kejadian uji K-905 dan K-906; bot `sim:beban --variasi` untuk kedua bentuk. Tanpa migrasi D1 dan tanpa kenaikan tambahan protokol (tetap 2).
- Perlu keputusan pemilik proyek: Temuan 1 JS-27c (Pasangkan terpanjang bergulir 54 px di HP kecil, batas Plan 16 px; saran a, terima), Temuan 2 JS-27c (layar pemain +2,37 KB dan konsol +2,18 KB dari batas 2,0 KB; saran a, terima), Temuan 3 JS-27c (mengetuk butir kiri berpasangan juga memilihnya; saran a, pertahankan), serta temuan JS-27a dan JS-27b yang belum dijawab.
- Keputusan: Pemilik proyek membalas `Diterima: JS-27a, JS-27b, JS-27c` (13 Des 2026): semua temuan yang punya pilihan memakai saran (a). Temuan 1 diterima (gulir Pasangkan terpanjang 54 px di HP kecil), Temuan 2 diterima (kelebihan 0,37 KB layar pemain dan 0,18 KB konsol), Temuan 3 dipertahankan (ketukan pada butir kiri yang berpasangan melepas dan memilihnya), dan Temuan 4 hanya dicatat.
- Langkah berikutnya:
  1. Pemilik proyek meng-commit ZIP JS-27c (sesudah ZIP JS-27a dan JS-27b), menunggu "Jejak: uji" hijau, lalu memeriksa AC-19 untuk kedua bentuk di HP sungguhan.
  2. Pemilik proyek membalas keputusan temuan (misalnya `Diterima: JS-27a, JS-27b, JS-27c`, atau pilihan lain).
  3. Sesudah commit JS-27c, PB-2d (2 naskah Susun kata) untuk Sesi B boleh dimulai, dan Sesi A melanjutkan Build JS-27d (Susun kata) bila diminta.

### Keputusan temuan JS-27a sampai JS-27c (13 Des 2026)

- Pemilik proyek membalas `Diterima: JS-27a, JS-27b, JS-27c` (13 Des 2026): semua temuan yang punya pilihan memakai saran (a).
- Akibatnya:
  - Gulir di HP kecil dengan isi terpanjang diterima: Pilih kalimat 26 px, Pilih beberapa 2 px, dan Pasangkan 54 px. Tata letak tidak diubah. Naskah dari Sesi B tetap diperiksa lewat tangkapan layar pratinjau.
  - Kelebihan ukuran diterima: konsol JS-27a +0,13 KB; JS-27b layar pemain +0,48 KB dan konsol +0,26 KB; JS-27c layar pemain +0,37 KB dan konsol +0,18 KB. Batas JS-27d di AC-16 tetap (layar pemain 1,0 KB, konsol 1,2 KB, layar kelas 0,2 KB). Total tetap di bawah batas Architecture 11.3.
  - Ketukan pada butir kiri Pasangkan yang sudah berpasangan melepas pasangannya dan langsung memilih butir itu (Catatan Build JS-27c butir 9) menjadi perilaku yang disetujui.
  - Uji waktu yang gagal sekali di mesin agen hanya dicatat; "Jejak: uji" di GitHub tetap pemeriksa penentu.
- Tindak lanjut Temuan 3 JS-27a (a): Specify tambahan kecil di spesifikasi JS-27 untuk teks pita pratinjau dan catatan statistik pada bentuk yang urutannya tetap (Dua pilihan dan Pilih kalimat). Perlu persetujuan pemilik proyek sebelum dibangun; bisa dibangun bersama JS-27d.
- Langkah berikutnya:
  1. Pemilik proyek meng-commit ZIP JS-27a, JS-27b, JS-27c, lalu ZIP keputusan ini, menunggu "Jejak: uji" hijau, dan memeriksa AC-19 di HP sungguhan.
  2. Sesi B boleh memulai PB-2c dan PB-2d sesuai urutan commit.
  3. Sesi A menyusun Specify tambahan teks pengacakan bila diminta, lalu Build JS-27d.
- Specify tambahan (13 Des 2026): bagian "Tambahan T-1" di spesifikasi JS-27 ditulis atas permintaan pemilik proyek. Isinya pita pratinjau dan catatan statistik untuk Dua pilihan dan Pilih kalimat, D-5 (isi teks; saran a), AC-21, dan rencana uji. Disetujui 13 Des 2026 (`Spesifikasi disetujui: JS-27 T-1`, D-5 = a); dibangun bersama JS-27d.

### Build dan Test JS-27d (13 Des 2026)

- Dibangun dan diuji Sesi A dalam mode ZIP di atas keadaan sesudah ZIP "JS-27 T-1 disetujui". Laporan: [`tests/JS-27d-hasil.md`](tests/JS-27d-hasil.md). Penafsiran saat Build dicatat di bagian "Catatan Build JS-27d" spesifikasi.
- Yang masuk: Susun kata (awalan, 4–6 kepingan yang diketuk ke baris kalimat dan kembali ke tempat semula, 1–3 susunan benar, poin 40 atau 0); "Susunanmu" dan "Susunan yang tepat" di umpan balik, rekap, dan rincian pemain; Petunjuk kepingan pertama di awal kalimat; pembahasan berupa kalimat susunan benar; statistik per kepingan dengan "Susunan keliru terbanyak"; CSV huruf kepingan dan kalimat pemain; penyunting dengan awalan, kepingan, dan susunan yang dibuat dengan mengetuk; kode temuan `SUSUNAN_SALAH`; kejadian uji K-907; bot `sim:beban --variasi` untuk Susun kata; Tambahan T-1 (pita pratinjau dan catatan huruf statistik untuk Dua pilihan dan Pilih kalimat); catatan rilis [`rilis/v1.3.md`](rilis/v1.3.md). Tanpa migrasi D1 dan tanpa kenaikan tambahan protokol (tetap 2).
- Perlu keputusan pemilik proyek: Temuan 1 JS-27d (konsol awal +2,55 KB dari batas 1,2 KB), Temuan 2 JS-27d (lalu lintas `sim:beban` sesekali di atas 3 MB per pemain per 15 menit), dan Temuan 3 JS-27d ("Susunan yang tepat" memakai susunan benar terdekat). Rincian dan pilihan ada di laporan.
- Langkah berikutnya:
  1. Pemilik proyek meng-commit ZIP JS-27d (sesudah ZIP JS-27a sampai JS-27c dan ZIP keputusan serta T-1), menunggu "Jejak: uji" hijau, lalu memeriksa AC-19 untuk Susun kata dan T-1 di HP sungguhan dan konsol.
  2. Pemilik proyek membalas keputusan temuan (misalnya `Diterima: JS-27d`, atau pilihan lain).
  3. Sesudah commit JS-27d, Sesi B menyiapkan semai tambahan kedua `bank-tambahan-2.json` (16 kejadian) dan paket "Paket variasi 8" (PB-2).
  4. Rilis v1.3 sesudah uji coba kelas, menurut [`rilis/v1.3.md`](rilis/v1.3.md).

### Keputusan temuan JS-27d (13 Des 2026)

- Pemilik proyek membalas `Diterima: JS-27d` (13 Des 2026): semua temuan yang punya pilihan memakai saran (a).
- Akibatnya:
  - Kelebihan ukuran konsol awal diterima (+2,55 KB, batas JS-27d 1,2 KB). Penyunting kejadian tidak dipecah sekarang; pemuatan dinamis seluruh penyunting bisa diusulkan di Plan lain bila konsol perlu lebih ringan. Total tetap di bawah batas Architecture 11.3.
  - Lalu lintas `sim:beban` yang sesekali di atas 3 MB per pemain per 15 menit hanya dicatat; diperiksa lagi di uji beban berikutnya.
  - "Susunan yang tepat" memakai susunan benar terdekat (Catatan Build JS-27d butir 6) menjadi perilaku yang disetujui.
- Langkah berikutnya:
  1. Pemilik proyek meng-commit ZIP JS-27d, lalu ZIP keputusan ini, menunggu "Jejak: uji" hijau, dan memeriksa AC-19 untuk Susun kata dan T-1 di HP sungguhan dan konsol.
  2. Sesi B menyiapkan semai tambahan kedua `bank-tambahan-2.json` (16 kejadian) dan paket "Paket variasi 8" (PB-2).
  3. Rilis v1.3 sesudah uji coba kelas, menurut [`rilis/v1.3.md`](rilis/v1.3.md).

### PB-2 selesai dan Permintaan A-19 (16 Des 2026)

Ditulis Sesi A di chat rilis v1.3 (mode folder lokal), di atas `main` commit `91805b8`. Isinya hanya dokumen.

- **PB-2 Selesai (15 Des 2026).** Sesi B menyelesaikan naskah K-41 sampai K-56 (giliran PB-2a sampai PB-2d, semuanya disetujui 14 Des 2026), rujukan JR-44 sampai JR-57, dan semai tambahan kedua ([spesifikasi](specs/JS-05-semai-tambahan-2.md), [laporan](tests/JS-05-semai-tambahan-2-hasil.md), Lulus). Pemilik proyek mem-push Build sebagai commit `81f03b6` dan membalas `Diterima: semai tambahan kedua` (15 Des 2026); Sesi B mencatat penerimaannya di commit `0dfacc6`.
- **Keadaan lingkungan (dilaporkan pemilik proyek, 16 Des 2026):** di konsol uji, K-41 sampai K-56 berstatus Siap tinjau, JR-44 sampai JR-57 belum diverifikasi, dan "Paket variasi 8" ada. `/api/sehat` uji: protokol 6, tambahan 2. `/api/sehat` produksi: protokol 6, tambahan 1 (v1.2).
- **Permintaan A-19 diterapkan** (isi final dari spesifikasi semai tambahan kedua):
  1. Architecture bagian 3 dan 10.6: `bank-tambahan-2.json`, penanda `semai_tambahan_2`, syarat urutan (penanda `semai_bank_awal` dan `semai_tambahan_1` harus ada), pola semua atau tidak sama sekali, dan letak langkah "Semai bank" sebelum "Deploy Worker produksi";
  2. [`rilis/v1.3.md`](rilis/v1.3.md): syarat PB-2 terpenuhi, bagian baru "Semai bank tambahan kedua (bukan migrasi)", langkah 5 "Sesudah rilis" (Peninjau memverifikasi JR-44 sampai JR-57 di JDIH dan K-41 sampai K-56 diterbitkan di konsol produksi sebelum "Paket variasi 8" dipakai ruang biasa), risiko 5 (kode bentrok di produksi), dan catatan rollback untuk isi semai;
  3. dokumen ini: baris JS-27 di tabel status, baris PB-2 di "Tanggapan permintaan Sesi B dan C (Plan JS-27)", baris Sesi B di "Pembagian kerja tiga sesi", dan bagian ini.
- Agen tidak menandai rujukan apa pun terverifikasi dan tidak menjalankan semai ke lingkungan uji atau produksi.
- **Commit JS-28 sesudah `0dfacc6`:** `dd894d1` (spesifikasi JS-28) dan `91805b8` (Gerbang 2 JS-28) mengubah Architecture, PRD, Design System, AGENTS, dan dokumen ini. Isinya dibandingkan dengan `git diff` sebelum A-19 dikerjakan: tidak ada catatan JS-27, PB-2, atau v1.3 yang terhapus, dan A-19 ditulis di atas isi itu.
- **Langkah berikutnya:**
  1. Pemilik proyek meng-commit perubahan ini dan memastikan "Jejak: uji" hijau.
  2. Pemilik proyek menjalankan langkah 2 sampai 5 "Sebelum rilis" di `rilis/v1.3.md` di lingkungan uji.
  3. Pemilik proyek membalas `Rilis: v1.3`, lalu menjalankan "Jejak: produksi" di luar jam pelajaran.

### Plan Tambahan T-2: jarak bingkai fokus Kelompokkan (16 Des 2026)

Ditulis Sesi A di chat rilis v1.3, di atas `main` commit `dafaa2c`, sesudah pemilik proyek memilih memperbaiki temuan butir 33 `naskah/STATUS.md` sebelum rilis ("Lanjut: perbaikan fokus", 16 Des 2026). Mengikuti pola Tambahan T-1: Plan dan spesifikasi kecil di [`specs/JS-27-variasi-jawaban.md`](specs/JS-27-variasi-jawaban.md), bagian "Tambahan T-2".

- Status: **Selesai (16 Des 2026; `Diterima: JS-27 T-2`, commit `8da1690`)**. Spesifikasi disetujui 16 Des 2026 (`Spesifikasi disetujui: JS-27 T-2`, D-6 = a), lalu dibangun dan diuji hari itu (bagian "Build dan Test T-2" di bawah). AC-26 diperiksa pemilik proyek di konsol uji.
- Memenuhi: aturan wajib 10 AGENTS (fokus terlihat) tanpa menutup isi; P-25 dan Design System bagian Kelompokkan. Tidak ada JFR yang berubah.
- Penyebab: teks pernyataan menempel langsung di atas dua tombol kelompok, sedangkan bingkai fokus (4 px dengan jarak 2 px) menjorok 6 px ke atas tombol.
- Hasil percobaan (mesin agen, uji ujung ke ujung sementara di luar repositori):
  - sebelum: bingkai menutup teks 6 px di 1280 × 720, 1024 × 768, 731 × 411, 640 × 360, dan 610 × 343. Di permainan, 1024 × 768 memakai tampilan ringkas;
  - jarak 8 px di kedua tampilan tanpa penyeimbang: HP 610 × 343 perlu digulir 5 px pada kemunculan pertama (melanggar AC-5 JS-27b);
  - jarak 8 px di tampilan penuh saja: semua uji JS-27b lulus, tetapi tampilan ringkas tetap tertutup 6 px;
  - usulan (a): jarak 8 px di kedua tampilan dan penyeimbang 6 px di tampilan ringkas. Tidak ada yang tertutup di kelima ukuran, tidak ada gulir, dan uji JS-27b lulus tanpa diubah.
- Usulan: D-6 di spesifikasi, (a) saran, (b) tampilan penuh saja, (c) bingkai di dalam tombol.
- Berkas yang akan dibuat atau diubah saat Build: `app/jejak-setara/styles/jejak.css` (dua aturan), `e2e/jejak-setara/variasi-jawaban-t2.uji.ts` (baru), tangkapan layar `tests/JS-27-T2/` (baru), `tests/JS-27-T2-hasil.md` (baru), `Design_System.md`, `rilis/v1.3.md`, spesifikasi JS-27, dan dokumen ini.
- Migrasi D1, pesan protokol, aset, dan dependensi baru: tidak ada.
- Risiko: kecil. Perubahan hanya CSS untuk satu bentuk. Galeri dan Sehari Setara tidak tersentuh (`build:pages` diperiksa).
- Ukuran: S.
- Langkah berikutnya:
  1. Pemilik proyek meng-commit spesifikasi dan catatan ini, lalu membalas `Spesifikasi disetujui: JS-27 T-2` (boleh dengan pilihan lain, misalnya `D-6b`).
  2. Sesi A membangun dan menguji T-2, lalu menyerahkan hasilnya dengan tangkapan layar sebelum dan sesudah.
  3. Pemilik proyek meng-commit Build, menunggu "Jejak: uji" hijau, memeriksa AC-26, lalu membalas `Diterima: JS-27 T-2`.
  4. Rilis v1.3 dilanjutkan dengan langkah "Sebelum rilis" di `rilis/v1.3.md`.

### Build dan Test T-2 (16 Des 2026)

- Dibangun dan diuji Sesi A di atas `main` commit `ccd8c18`, dalam mode folder lokal (uji dijalankan di salinan `main` di ruang kerja agen). Laporan: [`tests/JS-27-T2-hasil.md`](tests/JS-27-T2-hasil.md), **Lulus**.
- Yang masuk: dua aturan CSS di `styles/jejak.css` (jarak 8 px antara teks pernyataan dan tombol kelompok, dan penyeimbang 6 px di tampilan ringkas); uji baru `e2e/jejak-setara/variasi-jawaban-t2.uji.ts`; tangkapan layar sebelum dan sesudah di `tests/JS-27-T2/`; Design System baris Kelompokkan; Tambahan T-2 di `rilis/v1.3.md`.
- Hasil: bingkai fokus tidak lagi menutup teks di kelima ukuran (sebelumnya 6 px), tanpa gulir baru. Semua perintah lulus, termasuk 85 uji ujung ke ujung. Galeri identik byte. Kode layar pemain dan konsol masing-masing +0,02 KB (gzip).
- Tidak ada temuan yang perlu diputuskan. Migrasi D1, protokol, dan teks tidak berubah.
- Langkah berikutnya:
  1. Pemilik proyek meng-commit perubahan T-2, menunggu "Jejak: uji" hijau, memeriksa AC-26 (pratinjau K-47 atau K-49 di konsol uji di laptop, lalu Tab), dan membalas `Diterima: JS-27 T-2`.
  2. Sesi A menulis daftar periksa "Sebelum rilis" langkah 2 sampai 5 untuk pemilik proyek.
- **Diterima (16 Des 2026):** pemilik proyek mem-push Build sebagai commit `8da1690`, memeriksa AC-26 di konsol uji, lalu membalas `Diterima: JS-27 T-2`. Rilis v1.3 kini menunggu langkah 2 sampai 5 "Sebelum rilis" di [`rilis/v1.3.md`](rilis/v1.3.md) dan `Rilis: v1.3`.

### `Rilis: v1.3` (17 Des 2026)

- Pemilik proyek membalas `Rilis: v1.3` pada 17 Des 2026, di atas `main` commit `46a61f7`, sesudah langkah "Sebelum rilis" di lingkungan uji.
- Ronde "Paket variasi 8" di lingkungan uji memakai cara (a): Peninjau memverifikasi JR-44 sampai JR-57 dan menerbitkan K-41 sampai K-56 di konsol uji sebagai latihan, lalu ronde dijalankan sebagai ruang biasa.
- Isi v1.3: JS-27 (JS-27a sampai JS-27d), Tambahan T-1, Tambahan T-2, dan semai tambahan kedua (K-41 sampai K-56, JR-44 sampai JR-57, "Paket variasi 8"). `PROTOKOL_VERSI` tetap 6, tambahan protokol 2, tanpa migrasi D1.
- **Terpasang di produksi 17 Des 2026.** Pemilik proyek menjalankan "Jejak: produksi" dengan versi `v1.3` dari `main` commit `40e789a`. `/api/sehat` produksi menjawab `{"ok":true,"protokol":6,"tambahan":2,"lingkungan":"produksi"}`. Agen tidak menjalankan deploy ke produksi.
- Verifikasi JR-44 sampai JR-57 dan penerbitan K-41 sampai K-56 di konsol produksi masih berjalan (17 Des 2026). Sampai selesai, "Paket variasi 8" hanya dipakai ruang uji di produksi.
- Kode kejadian percobaan yang dibuat di konsol uji pada langkah 3 "Sebelum rilis" tidak tercatat (pemilik proyek tidak ingat kodenya). Sebelum menyemai naskah baru ke lingkungan uji, Sesi B memeriksa kode kejadian terbesar di konsol uji, seperti KT-B31.
- Rilis v1.3 selesai. Syarat Build JS-28 ("sesudah v1.3 dirilis") terpenuhi; chat JS-28 melanjutkan Build JS-28a dari `main` terbaru.

## Pencatatan keputusan pemilik proyek (13 Des 2026)

Ditulis Sesi A di chat JS-28 (Bagian 1, sebelum Plan JS-28), dari salinan `main` commit `2473ca1` (sesudah `4523af8`; `2473ca1` hanya mengubah `naskah/STATUS.md` milik Sesi B). Isinya hanya dokumen, dan semua data berasal dari jawaban pemilik proyek pada 13 Des 2026.

### Uji coba kelas (4 Des 2026)

- **Pelaksanaan:** satu sesi pada 4 Des 2026, dijalankan pemilik proyek sebagai guru, dengan **v1.2 di produksi**. Sebanyak 40 peserta bermain di satu ruang biasa (satu kode ruang), dengan waktu main 5 menit, lewat wifi kampus yang jaringannya memadai.
- **Hasil:** menurut pemilik proyek, semuanya aman. Yang terlihat berhasil: semua peserta bergabung lewat wifi kampus, dan kode, skor, serta teks layar kelas terbaca dari belakang ruangan (jarak tidak dicatat).
- **Tidak dicatat dengan angka:** waktu sejak kode tampil sampai semua bergabung, jumlah pemain yang terputus, keluhan satu per satu, dan lama setiap tahap.
- **Butir manual lain** di "Persiapan uji coba kelas" (Plan JS-16) belum diperiksa dan dipindah ke "Catatan untuk Plan berikutnya" (pilihan a, 13 Des 2026). Butir-butir itu tidak menahan rilis v1.3.
- **Akibat:** syarat "uji coba kelas v1.2 sudah selesai" di [`rilis/v1.3.md`](rilis/v1.3.md) (usulan 14a dan KT-20 a Plan JS-27) **terpenuhi**.

### JS-16d dibatalkan

- Keputusan pemilik proyek, 13 Des 2026: JS-16d tidak dikerjakan, **karena tidak terlalu dibutuhkan saat ini**.
- Yang ikut tidak dikerjakan:
  - panduan guru satu halaman (usulan 12a JS-16). Draf `naskah/panduan-guru.md` milik Sesi B tidak diubah dan tidak dilanjutkan;
  - tautan dari galeri Ruang Setara ke Jejak Setara (usulan 11a JS-16). Galeri dan `deploy-pages.yml` tidak disentuh, dan tautan layar judul Sehari Setara dari JS-16c tetap ada;
  - lembar pengamatan dan catatan uji coba sebagai dokumen tersendiri. Ringkasan uji coba dicatat di atas;
  - sisa uji Sehari Setara yang direncanakan di JS-16d.
- JS-16 ditutup: JS-16a sampai JS-16c Selesai, JS-16d dibatalkan. Catatan "Plan lanjutan JS-16d" di "Catatan untuk Plan berikutnya" ikut ditutup.
- AGENTS.md butir 12 (pengecualian "tautan galeri (JS-16d)") dan backlog AGENTS bagian 5 diperbarui di ZIP Plan JS-28 (pilihan a, 13 Des 2026), bersama perubahan AGENTS untuk JS-28.

### "Jejak: uji" untuk `4523af8`

- Hijau (dilaporkan pemilik proyek, 13 Des 2026).

### AC-19 JS-27 dan `Diterima: JS-27`

- Pemilik proyek membalas `Diterima: JS-27` (13 Des 2026). AC-19 (pemeriksaan di HP sungguhan di lingkungan uji) untuk ketujuh bentuk, Dua pilihan, Pilih kalimat, Pilih beberapa, Kelompokkan, Urutkan, Pasangkan, dan Susun kata, serta pita T-1 di pratinjau penyunting, berhasil. HP: **iQOO 15R**, peramban **Google Chrome**.
- Baris AC-19 di keempat laporan uji JS-27 diubah dari "Menunggu pemilik proyek" menjadi lulus. JS-27 berstatus Selesai.
- Rilis v1.3 kini menunggu PB-2 dari Sesi B (naskah K-41 sampai K-56, semai tambahan kedua, dan "Paket variasi 8"), lalu langkah 2 sampai 5 "Sebelum rilis" di [`rilis/v1.3.md`](rilis/v1.3.md), dan `Rilis: v1.3`.

### v1.2 dan AC-15 JS-24

- v1.2 dipasang di produksi pada **28 Nov 2026** ("Jejak: produksi" dijalankan pemilik proyek). [`rilis/v1.2.md`](rilis/v1.2.md) diperbarui.
- AC-15 JS-24 diperiksa dengan HP yang sama: iQOO 15R, Google Chrome. Laporan JS-24 diperbarui. iQOO 15R bukan HP Android kelas bawah (Penutupan JS-08), jadi uji ≥ 30 fps di HP kelas bawah tetap tertunda.

### Berkas yang diubah

- `PLAN.md`: tabel status (JS-16, JS-24, JS-25, JS-27), baris JS-16 di backlog, "Catatan untuk Plan berikutnya", dan bagian ini.
- `rilis/v1.2.md`: tanggal pemasangan produksi.
- `rilis/v1.3.md`: status syarat rilis.
- `tests/JS-24-hasil.md`: merek, tipe, dan peramban HP untuk AC-15.
- `tests/JS-27a-hasil.md` sampai `tests/JS-27d-hasil.md`: baris AC-19.

### Langkah berikutnya

1. Pemilik proyek meng-commit ZIP pencatatan ini.
2. Sesi A melanjutkan Bagian 2 chat JS-28: pertanyaan Plan JS-28, percobaan, lalu entri "Plan JS-28" (Gerbang 1).
3. Sesi B melanjutkan PB-2. Rilis v1.3 sesudah PB-2 selesai dan langkah "Sebelum rilis" di `rilis/v1.3.md` lulus. Build JS-28 dimulai sesudah v1.3 dirilis.

## Plan JS-28 — Mode solo ("Latihan sendiri")

- Status: Disetujui (14 Des 2026, `Setuju: JS-28`, usulan 1 sampai 14 = a). Spesifikasi disetujui 16 Des 2026 (`Spesifikasi disetujui: JS-28`, D-1 sampai D-8 = a; bagian "Specify JS-28" di bawah). Build menunggu rilis v1.3. Sebelumnya: Direncanakan (14 Des 2026).
- Memenuhi: PRD 17 "Nanti (P2): mode latihan mandiri tanpa ruang", diusulkan menjadi kebutuhan baru JFR-58 sampai JFR-62 (P1, rilis v1.4; usulan 12). Mengubah PRD 4, 6, 13, 14, 17, dan 20 (KT-21) di Specify.
- Bergantung pada: JS-27 (rilis v1.3). Plan dan Specify boleh berjalan sekarang; Build dimulai sesudah v1.3 dirilis (keputusan pemilik proyek, 13 Des 2026).
- File yang dibuat/diubah: lihat "Berkas" di bawah.
- Migrasi D1: `0003_latihan.sql` (tabel `latihan` dan `latihan_sesi`; usulan 3 dan 9).
- Pesan protokol baru/berubah: rute `/ws/latihan/{sesiId}`, pesan pemain `latihan` (`jeda`, `lanjut`, `akhiri`), isian baru di `selamat_datang` dan `selesai`; `PROTOKOL_TAMBAHAN` naik ke 3 hanya untuk rute latihan, `PROTOKOL_VERSI` tetap 6 (usulan 10).
- Aset yang dibutuhkan: tidak ada aset baru. Avatar, ikon emosi, ikon suara, dan kode QR yang sudah ada dipakai ulang. Tidak ada permintaan untuk Sesi B (PB-3) maupun Sesi C (PC-3).
- Dependensi baru: tidak ada.
- Ukuran: L, dibangun dalam dua bagian, JS-28a (M) dan JS-28b (M) (usulan 11).

### Pemeriksaan awal (14 Des 2026)

- Salinan `main` commit `0218f48` (sesudah `a64977b` "JS-28: catat uji coba kelas…"; dua commit Sesi B sesudahnya, PB-2a dan PB-2b, hanya mengubah berkas Sesi B).
- JS-27 berstatus Selesai (`Diterima: JS-27`, 13 Des 2026). Rilis v1.3 menunggu PB-2 dari Sesi B. Build JS-28 menunggu rilis v1.3, jadi chat ini berhenti di Gerbang 2.
- Nomor JS-28 sudah dipesan di backlog; nomor kosong berikutnya JS-29.
- Tidak ada keputusan terbuka di PRD 20 yang menahan JS-28. Pertanyaan baru tentang mode latihan dijawab pemilik proyek sebelum percobaan (bagian berikut) dan dicatat sebagai KT-21 di Specify.

### Keputusan pemilik proyek sebelum percobaan (14 Des 2026)

Pemilik proyek membalas `1a 2b 3a 4a 5a 6a` atas enam pertanyaan Plan:

| No. | Pertanyaan | Jawaban |
|---|---|---|
| 1 | Pemakai dan waktu pakai | (a) Siswa berlatih sendiri di luar sesi kelas: di rumah sebelum atau sesudah pelajaran, atau siswa yang tidak masuk dan tertinggal. Bukan pengganti sesi kelas |
| 2 | Cara masuk | (b) Kode latihan dari guru: guru membuat kode di konsol, memilih paket dan masa berlakunya; setiap siswa yang memakai kode itu bermain sendiri-sendiri |
| 3 | Kejadian dan paket | (a) Hanya kejadian terbit dengan semua rujukan terverifikasi, seperti ruang kelas; paket dipilih guru saat membuat kode; ketujuh bentuk JS-27 ikut |
| 4 | Lama main, skill, dan kotak | (a) Siswa memilih 5 atau 10 menit; skill dan kotak sama dengan di kelas; ada tombol Jeda |
| 5 | Skor dan peringkat | (a) Skor dihitung server dengan aturan yang sama, tanpa peringkat; rekap memuat skor, jumlah kejadian, ketepatan Langkah 1, dan pembahasan per kejadian |
| 6 | Penyimpanan hasil dan privasi | (a) Hasil tidak disimpan dan tidak masuk statistik; hanya tampil di rekap selama tab terbuka |

Di layar, mode solo disebut **"Latihan sendiri"**, dan di kode serta dokumen disebut **latihan** (misalnya `latihan`, `/ws/latihan/`), agar tidak tertukar dengan "ruang uji" (JFR-47) dan "kode masuk ulang" (JFR-07).

### Hasil percobaan risiko

Semua percobaan dijalankan di salinan repositori di luar folder repositori (commit `a64977b`, dependensi dipasang dengan `npx pnpm@11.25.0 install`), tanpa mengubah berkas repositori.

**Percobaan 1: lalu lintas dan pemakaian Durable Object satu pemain.** `simulasi-beban.mjs --ruang 1 --bot 1 --detik 180` di Worker lokal (satu ruang kelas biasa berisi satu bot yang menjelajah, mengambil kotak, memakai skill, dan menjawab kejadian).

| Ukuran | Hasil |
|---|---|
| Pesan naik per pemain per detik saat menjelajah | 8,48 |
| Pesan turun per pemain per detik | 0,37 (tidak ada pemain lain, jadi `dunia` hampir kosong) |
| Data turun per pemain per 15 menit | 0,06 MB (ruang kelas 40 pemain: 1,1–1,3 MB, JS-15) |
| Data naik per pemain per 15 menit (perkiraan dari ±60 byte per `gerak`) | ±0,46 MB |
| Selang putaran server | 100,7 ms rata-rata, 1.787 putaran |
| Penghitung ruang (JS-22) | 2 sambungan (pemain dan layar kelas), 1.563 pesan masuk, 1 alarm, 110 baris SQLite ruang, 16 baris D1 |
| Waktu pulang-pergi lokal | p50 2 ms, p95 4 ms |

Akibat untuk satu sesi latihan (Durable Object aktif selama ronde ditambah sekitar 20 detik untuk hitung mundur dan rekap). Jeda ikut dihitung selama HP masih tersambung, karena HP mengirim `ping` setiap 5 detik sehingga ruang tidak sempat beristirahat (Architecture 13.5); jeda karena sambungan putus tidak dihitung:

| Sesi latihan | Permintaan Durable Object | Durasi (128 MB × waktu aktif) |
|---|---|---|
| 5 menit | 300 × 8,48 ÷ 20 + 5 ≈ **132** | 320 s × 0,125 GB ≈ **40 GB-detik** |
| 10 menit | 600 × 8,48 ÷ 20 + 5 ≈ **259** | 620 s × 0,125 GB ≈ **78 GB-detik** |
| 10 menit dengan jeda terpanjang 5 menit (usulan 6a) | ±262 | 920 s × 0,125 GB ≈ **115 GB-detik** |

**Percobaan 2: perkiraan biaya per siswa per bulan** (harga Architecture 13.5: kelebihan US$0,15 per juta permintaan Durable Object dan US$12,50 per juta GB-detik; kurs Rp 18.150 per dolar AS seperti PRD 14).

| Keadaan | Biaya |
|---|---|
| Satu sesi 10 menit **di luar kuota** | 78 × 12,5 ÷ 1.000.000 + 259 × 0,15 ÷ 1.000.000 ≈ US$0,00101 (±Rp 18) |
| Satu siswa, 8 latihan 10 menit sebulan, di luar kuota | ±US$0,008 (±Rp 150) |
| Satu siswa, 20 latihan 10 menit sebulan, di luar kuota | ±US$0,020 (±Rp 370) |
| **Di dalam kuota** | Kuota durasi 400.000 GB-detik per bulan. Sesudah perkiraan 100 sesi kelas (15.000 GB-detik, Architecture 13.2), sisanya cukup untuk sekitar **4.900 latihan 10 menit per bulan tanpa biaya durasi**. Permintaan latihan selalu ikut dihitung sebagai kelebihan, karena sesi kelas sudah mendekati kuota permintaan: 1.000 latihan 10 menit ≈ 259.000 permintaan ≈ US$0,04 |
| Contoh: 3 kelas × 40 siswa × 8 latihan 10 menit sebulan = 960 latihan | ±75.000 GB-detik (di dalam kuota) dan ±249.000 permintaan (±US$0,04). Tagihan tetap sekitar US$5 |

**Percobaan 3: tiga cara membangun mode latihan.**

| | (i) Durable Object per sesi latihan | (ii) Seluruhnya di peramban | (iii) Worker tanpa Durable Object |
|---|---|---|---|
| Cara kerja | Satu Durable Object `RuangJejak` per sesi dalam mode latihan; inti ruang yang sama, satu pemain, tanpa layar kelas, tanpa kiriman jawaban ke D1 | HP mengunduh isi paket lengkap dengan kunci jawaban, lalu inti permainan berjalan di HP | HP menjalankan gerak, kotak, dan skill sendiri; setiap Periksa, kunci jawaban, dan Petunjuk dikirim ke Worker yang memeriksa kunci di D1 dan menjawab dengan token bertanda tangan (HMAC) berisi skor dan waktu |
| Aturan wajib 2 (server berwenang) | Terpenuhi utuh | **Dilanggar**: kunci jawaban, skor, waktu, skill, dan kotak di HP | Sebagian: kunci jawaban dan skor di server, tetapi gerak, kotak, skill, dan jam di HP (perlu pengecualian tertulis) |
| JA-05 (kunci dikirim sesudah menjawab) | Terpenuhi | **Dilanggar**: isi paket 16 kejadian ±10,9 KB gzip berisi semua kunci, terbaca di alat pengembang peramban, termasuk kejadian buatan guru yang tidak ada di repositori publik | Terpenuhi |
| Kecurangan | Sama dengan ruang kelas | Siapa pun bisa membaca jawaban semua kejadian dari satu kode latihan, lalu membagikannya sebelum sesi kelas | Skill dan kotak bisa dipalsukan, tetapi hanya merugikan diri sendiri karena tanpa peringkat |
| Biaya per sesi 10 menit | ±259 permintaan dan ±78 GB-detik (percobaan 1 dan 2) | ±2 permintaan Worker (isi paket); hampir nol | ±50–70 permintaan Worker; hampir nol (kuota 10 juta per bulan) |
| Ukuran kode layar pemain | +3 sampai +4 KB gzip (layar latihan dan rekap) | +16,8 KB gzip untuk inti ruang, kejadian, dan skill server yang ikut ke HP (diukur dengan esbuild dari `inti-ruang.ts`, `kejadian-ruang.ts`, dan `skill-ruang.ts`, di luar modul `inti/` yang sudah ada di layar pemain), ditambah layar latihan | ±+10 sampai +14 KB gzip (gerak, kotak, skill, dan keterlihatan di HP), ditambah layar latihan |
| Kode baru dan risiko perbedaan perilaku | Kecil: mode latihan di inti ruang yang sudah teruji dan disimulasikan | Besar: jalur permainan kedua di HP, yang harus selalu sama dengan server | Besar: jalur permainan kedua di HP ditambah protokol HTTP baru dengan token |

Saran: **(i)** (usulan 1a). Biayanya kecil dan sebagian besar masuk kuota, aturan wajib 2 dan JA-05 tetap utuh, dan hampir seluruh kode permainan sudah teruji di ruang kelas.

**Percobaan 4: ukuran kode** (`build:jejak` dan `anggaran.mjs` di salinan `a64977b`).

| Butir | Sekarang | Batas | Perkiraan JS-28 |
|---|---|---|---|
| Kode layar pemain (gzip) | 150,28 KB | 200 KB | +3 sampai +4 KB bila layar latihan di bundel utama; ≤ +1,5 KB di muatan awal bila layar masuk dan rekap latihan dimuat dinamis (usulan 13a), dengan potongan latihan ±2,5 KB yang hanya diunduh siswa yang membuka latihan |
| Kode konsol admin (gzip) | 146,21 KB | 350 KB | +3 sampai +5 KB untuk halaman Latihan; gambar QR memakai potongan `LayarKelas` yang sudah dimuat dinamis |
| Aset layar pemain | 249,07 KB | 2.048 KB | Tetap |
| Layar kelas | — | — | Tetap; layar kelas tidak dipakai di latihan |

**Percobaan 5: protokol.** Rute latihan baru dan isian baru di `selamat_datang` (judul paket, jumlah kejadian, dan lama latihan) serta di `selesai` (yang terjadi, hak, kewajiban, dan daftar kejadian yang belum dijawab) adalah nilai baru di pesan yang sudah ada. Sesuai aturan wajib 14, ini menaikkan `PROTOKOL_TAMBAHAN` ke 3, bukan `PROTOKOL_VERSI`. Ruang kelas tetap meminta tambahan 0, 1, atau 2, sehingga HP dengan kode v1.3 tetap bisa masuk ruang kelas sesudah v1.4 terpasang (usulan 10a).

**Percobaan 6: maket layar** (HTML dengan berkas CSS hasil `build:jejak` dan huruf VT323 yang sama, ditampilkan di Chromium; tangkapan layar diperlihatkan di balasan Gerbang 1 dan tidak disimpan di repositori).

| Layar | HP 731 × 411 | HP 640 × 360 | HP 610 × 343 | Laptop 1280 × 720 | Laptop 1024 × 768 |
|---|---|---|---|---|---|
| Masuk latihan (lama latihan, avatar, kalimat privasi, "Mulai latihan") | Gulir 7 px | Gulir 58 px | Gulir 75 px | Tanpa gulir | Tanpa gulir |
| Layar identitas ruang kelas yang sudah ada, dibuat ulang dengan cara yang sama sebagai pembanding | Gulir 3 px | Gulir 54 px | Gulir 71 px | Tanpa gulir | Tanpa gulir |
| Rekap latihan (2 kejadian dijawab, 14 belum) | Digulir seperti rekap kelas: tinggi isi 1.310–1.482 px di atas tinggi layar | | | | |

- Layar masuk latihan bergulir sekitar 4 px lebih banyak daripada layar identitas ruang kelas di HP kecil, dan tidak ada tombol di bawah 44 px. Tidak ada gulir mendatar di kelima ukuran.
- Di layar pendek (tinggi ≤ 500 px), keterangan paket dipadatkan menjadi satu baris dan kalimat privasi menjadi satu baris pendek.

### Usulan

1. **Cara membangun.**
   - (a, saran) Satu Durable Object `RuangJejak` per sesi latihan, dalam mode latihan: satu pemain, tanpa layar kelas, tanpa peringkat, dan tanpa kiriman peserta atau jawaban ke D1. Inti ruang, skill, kotak, kejadian, dan semua bentuk Langkah 1 dipakai ulang, dan server tetap berwenang atas waktu, kunci jawaban, skor, skill, dan kotak (aturan wajib 2).
   - (b) Worker tanpa Durable Object dengan token bertanda tangan (percobaan 3, iii).
   - (c) Seluruhnya di peramban (percobaan 3, ii). Melanggar aturan wajib 2 dan JA-05, sehingga tidak disarankan.
2. **Kode latihan dan cara membagikannya.**
   - (a, saran) Kode 6 huruf atau angka dari himpunan huruf kode ruang, dengan tautan `{alamat}/?latihan={KODE}` yang bisa disalin dari konsol (misalnya untuk grup kelas), dan tombol "Tampilkan QR" yang memakai pembuat QR yang sudah ada. Di layar Kode pemain ada tautan "Latihan sendiri", yang membuka isian kode latihan; tautan dengan `?latihan=` langsung mengisi kode itu.
   - (b) Kode saja, tanpa tautan dan QR.
   - (c) Satu isian untuk kode ruang dan kode latihan; server membedakannya dari panjang kode.
3. **Aturan kode latihan.**
   - (a, saran) Dibuat oleh guru atau admin yang sudah masuk, dengan label (≤ 40 karakter, misalnya "IX B, latihan minggu ini"), paket yang siap untuk ruang biasa, masa berlaku 1–14 hari (bawaan 7), dan batas 10–200 sesi per hari (bawaan 60). Guru bisa mencabut kodenya kapan saja. Satu guru paling banyak 5 kode aktif; admin melihat dan mencabut semua kode.
   - (b) Tanpa batas per kode; hanya batas lingkungan (usulan 4).
   - (c) Kode berlaku sampai dicabut.
4. **Pengaman biaya per lingkungan.**
   - (a, saran) Variabel Worker baru `LATIHAN_HARIAN_MAKS` (produksi 120, uji 30) dan `LATIHAN_AKTIF_MAKS` (produksi 40, uji 10), terpisah dari `RUANG_AKTIF_MAKS`, sehingga latihan tidak pernah mengambil jatah ruang kelas. Pembatas per alamat baru `BATAS_LATIHAN`: 30 sesi baru per menit. Masa hidup satu sesi: lama latihan, ditambah paling lama 5 menit jeda, ditambah 5 menit; sesudah itu sesi berakhir sendiri dan penyimpanannya dihapus seperti pengaman JS-22. Sesi yang tidak tersambung dalam 2 menit sesudah dibuat ditutup.
     Hitungan terburuk: 120 sesi setiap hari selama 30 hari = 3.600 sesi, semuanya 10 menit dengan jeda terpanjang (115 GB-detik): ±414.000 GB-detik, ditambah 15.000 GB-detik kelas, melewati kuota ±29.000 GB-detik (±US$0,36), dan ±0,94 juta permintaan (±US$0,14). Tambahan terburuk sekitar **US$0,5 per bulan**, di bawah peringatan anggaran 3 USD. Pemakaian wajar jauh lebih kecil (percobaan 2). Di atas sekitar 180 sesi per hari, hitungan terburuk melewati peringatan 3 USD, jadi batas hanya dinaikkan dengan angka ini sebagai pertimbangan. Peringatan anggaran 3 USD dan batas pakai 5 USD tetap terpasang (Architecture 13).
   - (b) Latihan memakai `RUANG_AKTIF_MAKS` bersama ruang kelas. Lebih sederhana, tetapi 20 siswa yang berlatih bisa membuat guru gagal membuat ruang.
   - (c) Hanya batas per kode (usulan 3), tanpa batas lingkungan. Satu kode yang bocor tetap terbatas, tetapi beberapa kode sekaligus tidak.
5. **Isi kejadian.**
   - (a, saran) Saat sesi dimulai, server mengambil versi terbit terbaru setiap kejadian di paket, dengan syarat sama dengan ruang biasa (terbit dan semua rujukan terverifikasi). Kejadian yang sudah diarsipkan dilewati. Bila tidak ada satu pun kejadian yang sah, siswa melihat "Latihan ini belum bisa dipakai. Beri tahu gurumu.". Penempatan kejadian dan urutan pilihan diacak per sesi.
   - (b) Isi disalin sekali saat kode dibuat, sehingga sama selama kode berlaku, walaupun kejadian diperbaiki di konsol.
6. **Jeda.**
   - (a, saran) Tombol "Jeda latihan" di panel Menu dan tombol `P` di laptop. Bila sambungan putus, latihan otomatis dijeda, dan sesudah tersambung lagi siswa mengetuk "Lanjutkan". Total jeda paling lama 5 menit; sesudah itu latihan berakhir dan rekap tampil. Batas ini menjaga biaya, karena jeda dengan HP yang masih tersambung tetap dihitung durasinya (percobaan 1). Build mengukur apakah memperjarang `ping` selama jeda (misalnya setiap 30 detik) membuat ruang sempat beristirahat; bila ya, cara itu dipakai.
   - (b) Tanpa jeda; jam terus berjalan seperti di kelas.
7. **Rekap latihan** (maket di balasan Gerbang 1).
   - (a, saran) Judul "Latihan selesai", skor, "Dijawab {n} dari {jumlah} kejadian", dan "Langkah 1 tepat: {n}", tanpa peringkat. Pembahasan setiap kejadian yang dijawab berisi isi rekap kelas (pilihan, jawaban tepat, tingkat Langkah 2, pilihan yang tepat, rujukan) ditambah kartu dampak ("Yang terjadi", "Hak yang terdampak", "Kewajiban terkait"). Kejadian yang belum dijawab hanya tampil judulnya, tanpa kunci, dengan ajakan mencoba di latihan berikutnya. Lalu refleksi yang sama dengan kelas, tombol "Latihan lagi" (sesi baru dengan kode yang sama), dan tombol "Selesai".
   - (b) Seperti (a), tetapi kejadian yang belum dijawab juga menampilkan jawaban yang tepat.
   - (c) Rekap sama persis dengan kelas, tanpa kartu dampak.
8. **Identitas siswa.**
   - (a, saran) Tanpa nama: siswa hanya memilih avatar, karena tidak ada pemain lain yang melihatnya. Pemberitahuan privasi JFR-56 diganti satu kalimat di layar masuk latihan: "Latihan tidak menyimpan nama, skor, atau jawabanmu."
   - (b) Nama samaran acak otomatis tanpa pilihan.
   - (c) Sama dengan ruang kelas (pilih nama samaran).
9. **Yang dilihat guru.**
   - (a, saran) Di halaman Latihan, guru melihat jumlah sesi yang dimulai dan yang selesai per hari untuk setiap kodenya, tanpa nama, skor, atau jawaban. Hitungan ini berasal dari tabel `latihan_sesi`, yang memang diperlukan untuk batas usulan 3 dan 4. Barisnya dihapus pemicu harian 30 hari sesudah kode berakhir. Jawaban 6a tetap terpenuhi, karena hasil latihan tidak disimpan.
   - (b) Guru tidak melihat apa pun; hitungan hanya dipakai untuk batas.
10. **Protokol.**
    - (a, saran) `PROTOKOL_TAMBAHAN` naik ke 3, yang hanya diminta rute latihan; `PROTOKOL_VERSI` tetap 6; `/api/sehat` memuat `"tambahan":3`. HP dan layar kelas di ruang kelas tidak diminta memuat ulang.
    - (b) `PROTOKOL_VERSI` naik ke 7: semua HP dan layar kelas yang terbuka saat rilis diminta memuat ulang.
    - (c) Tanpa kenaikan: tab lama yang membuka latihan tidak mendapat pesan "Ada pembaruan".
11. **Pembagian Build.**
    - (a, saran) Dua bagian berurutan yang dirilis bersama: **JS-28a** (migrasi `0003_latihan.sql`, API konsol dan publik, mode latihan di Durable Object, pengaman biaya, halaman Latihan di konsol) lalu **JS-28b** (layar pemain: isian kode, masuk latihan, jeda, rekap latihan, dan uji ujung ke ujung).
    - (b) Satu Build sekaligus.
12. **Rilis.**
    - (a, saran) JS-28 dirilis sendiri sebagai **v1.4** sesudah v1.3; JS-26, JS-19, dan JS-20 bergeser ke v1.5. Rilis tetap di luar jam pelajaran lewat "Jejak: produksi".
    - (b) JS-28 dirilis bersama JS-26, JS-19, dan JS-20 di v1.4.
13. **Muatan layar pemain.**
    - (a, saran) Layar masuk latihan dan rekap latihan dimuat dinamis seperti `LayarPratinjau`, sehingga muatan awal layar pemain naik ≤ 1,5 KB gzip; potongan latihan ≤ 3 KB.
    - (b) Semua di bundel utama (+3 sampai +4 KB gzip).
14. **Tempat di konsol.**
    - (a, saran) Halaman baru "Latihan" di menu konsol untuk guru dan admin: daftar kode (label, paket, berlaku sampai, sesi hari ini dari batas), tombol "Kode latihan baru", "Salin tautan", "Tampilkan QR", dan "Cabut".
    - (b) Bagian kecil di halaman Ruang.

### Kebutuhan PRD (usulan, ditulis final di Specify)

| ID | Kebutuhan | Prioritas |
|---|---|---|
| JFR-58 | Guru atau admin membuat kode latihan: label, paket yang siap untuk ruang biasa, masa berlaku 1–14 hari, dan batas sesi per hari; menyalin tautan, menampilkan QR, dan mencabut kode; melihat jumlah sesi per hari tanpa nama, skor, atau jawaban | P1 |
| JFR-59 | Siswa membuka tautan latihan atau mengetik kode latihan tanpa akun dan tanpa nama, memilih lama latihan 5 atau 10 menit dan avatar, lalu memulai latihan | P1 |
| JFR-60 | Latihan sendiri memakai peta, kejadian, ketujuh bentuk Langkah 1, skill, kotak, dan aturan skor yang sama dengan ruang kelas, tanpa pemain lain, peringkat, dan layar kelas. Siswa bisa menjeda dan melanjutkan (total jeda paling lama 5 menit); latihan dijeda otomatis saat sambungan putus | P1 |
| JFR-61 | Rekap latihan: skor, jumlah kejadian yang dijawab, Langkah 1 tepat, pembahasan per kejadian yang dijawab beserta kartu dampak, daftar kejadian yang belum dijawab tanpa kunci, refleksi, dan "Latihan lagi". Hasil tidak disimpan di server dan tidak masuk statistik | P1 |
| JFR-62 | Pengaman biaya latihan: batas sesi per kode per hari, batas sesi latihan per hari dan serentak per lingkungan, pembatas per alamat, dan masa hidup sesi | P1 |

Perubahan PRD lain di Specify: 4 (pemakaian di luar kelas), 6 (alur latihan), 13 (baris "Hitungan sesi latihan per kode, tanpa data pemain, dihapus 30 hari sesudah kode berakhir" dan kalimat bahwa hasil latihan tidak disimpan), 14 (biaya latihan), 17 (v1.4), 20 (KT-21 dijawab, berisi keenam jawaban di atas), serta KT-08 dan M5 di PRD 19 (tautan galeri tidak dikerjakan sejak JS-16d dibatalkan).

### Berkas

| Bagian | Berkas |
|---|---|
| Dokumen (Specify) | `specs/JS-28-mode-solo.md` (baru); `PRD.md`, `Architecture.md` (5.2, 5.3, 6.1, 6.2, 6.3, 7, 10.2, 12.1, 12.3, 13, 16), `Design_System.md` (3.3 dan 10: layar masuk latihan, jeda latihan, rekap latihan, halaman Latihan konsol), `AGENTS.md` (bagian 5 dan 7 butir 14) |
| JS-28a | `server/jejak-setara/migrations/0003_latihan.sql` (baru); `server/jejak-setara/src/api/latihan.ts` (baru: rute konsol dan publik); `server/jejak-setara/src/db/latihan.ts` (baru); `server/jejak-setara/src/index.ts`, `env.ts`, `wrangler.jsonc` (variabel dan pembatas baru); `server/jejak-setara/src/ruang/inti-ruang.ts`, `RuangJejak.ts`, `rekap-ruang.ts`, `pengaman.ts` (mode latihan); `app/jejak-setara/inti/protokol.ts`, `versi.ts`, `tipe.ts`, `ruang.ts`; `app/jejak-setara/admin/` (halaman Latihan); `teks-konsol.ts`; uji server dan unit; `scripts/jejak-setara/simulasi-beban.mjs` (pilihan `--latihan`) |
| JS-28b | `app/jejak-setara/pemain/` (isian kode latihan, `LayarLatihan.tsx`, jeda, rekap latihan), `teks.ts`, `styles/jejak.css`; uji ujung ke ujung `e2e/jejak-setara/latihan.uji.ts` |
| Tidak disentuh | Berkas Sesi B dan Sesi C, Sehari Setara, galeri, `deploy-pages.yml` |

### Keputusan terbuka yang perlu dijawab

- Usulan 1 sampai 14 di atas.
- KT-21 (mode latihan sendiri) sudah dijawab lewat keenam pertanyaan awal dan dicatat di PRD 20 saat Specify. Tidak ada KT lain yang perlu dijawab di gerbang ini.

### Risiko

1. **Kode latihan bocor ke luar kelas.** Siapa pun yang memegang tautan bisa berlatih. Dibatasi usulan 3 (per kode) dan 4 (per lingkungan dan per alamat); guru mencabut kode dari konsol. Tidak ada data pemain yang bisa bocor, karena tidak ada yang disimpan.
2. **Batas harian lingkungan tercapai.** Bila 120 sesi tercapai, siswa lain melihat "Latihan sedang penuh hari ini. Coba lagi besok." sampai pergantian hari (00.00 WITA menurut spesifikasi P-8 dan D-3a; 08.00 WITA bila D-3b dipilih). Ruang kelas tidak terpengaruh.
3. **Perubahan inti ruang bisa memengaruhi ruang kelas.** Mode latihan menyentuh inti ruang, jadi uji ruang kelas yang sudah ada dan `sim:beban` (wajib, AGENTS 4.4) dijalankan lagi di kedua bagian.
4. **Latihan dipakai untuk menghafal jawaban sebelum sesi kelas.** Penempatan kejadian dan urutan pilihan diacak per sesi, dan guru bisa memilih paket latihan yang berbeda dari paket kelas. Ukuran PRD 16 "ketepatan Langkah 1 naik dari sesi pertama ke sesi kedua" bisa ikut terpengaruh latihan; ini dicatat di Specify.
5. **Data seluler di rumah.** Sekitar 0,5 MB per 15 menit (turun 0,06 MB dan naik ±0,46 MB), ditambah aset ±0,25 MB sekali muat. Lebih hemat daripada ruang kelas.
6. **Angka percobaan berasal dari Worker lokal.** Pemakaian sungguhan dibaca lagi di lingkungan uji sesudah Build, lewat penghitung pemakaian JS-22 yang ikut dipasang di sesi latihan.

### Rencana rilis (bila usulan 12a dipilih)

- Build JS-28a dan JS-28b sesudah v1.3 dirilis, lalu Test, laporan, dan `rilis/v1.4.md` (templat 12.4) dengan migrasi `0003_latihan.sql`, variabel baru, dan cara kembali ke v1.3 (latihan dimatikan dengan `LATIHAN_HARIAN_MAKS` 0, tanpa menghapus tabel).
- Pemilik proyek mencoba latihan di lingkungan uji dengan HP sungguhan, lalu membalas `Rilis: v1.4` dan menjalankan "Jejak: produksi" di luar jam pelajaran.
- JS-26, JS-19, dan JS-20 bergeser ke v1.5.

### Tanggapan permintaan Sesi B dan C (Plan JS-28, 14 Des 2026)

- JS-28 tidak membutuhkan naskah, rujukan, aset, atau peta baru, jadi tidak ada PB-3 atau PC-3.
- Permintaan A-19 Sesi B (bersyarat pada `Setuju: PB-2`) tidak termasuk JS-28 dan dijawab di chat Sesi A yang mengurus rilis v1.3.

### Langkah berikutnya

1. Pemilik proyek meninjau usulan 1 sampai 14 dan maket di balasan Gerbang 1, lalu membalas `Setuju: JS-28` (boleh dengan pilihan lain untuk usulan tertentu, misalnya `Setuju: JS-28, 7b`).
2. Sesi A menulis `specs/JS-28-mode-solo.md` (templat 12.2) beserta perubahan PRD, Architecture, Design System, dan AGENTS, lalu berhenti di Gerbang 2.
3. Build menunggu rilis v1.3.

### Specify JS-28 (14 Des 2026)

- Pemilik proyek membalas `Setuju: JS-28` (14 Des 2026): usulan 1 sampai 14 memakai saran (a).
- Spesifikasi: [`specs/JS-28-mode-solo.md`](specs/JS-28-mode-solo.md) (templat 12.2). Isinya:
  - perilaku P-1 sampai P-90 untuk kode latihan, API publik, mode latihan Durable Object, protokol, halaman Latihan konsol, layar pemain, dan simulasi;
  - status antarmuka dan semua teks final layar pemain, galat, panel Privasi latihan, dan konsol;
  - migrasi `0003_latihan.sql`, skema `zod` baru, rute API, dan perubahan `wrangler.jsonc`;
  - keamanan dan privasi, "Di luar cakupan", DRAF D-1 sampai D-8, kriteria AC-1 sampai AC-25 (bertanda bagian a atau b), dan rencana uji.
- Perubahan dokumen utama bersama spesifikasi:
  - PRD: bagian 4, 6, 7 K (JFR-58 sampai JFR-62), 13, 14, 16, 17 (v1.4 dan v1.5), 19 (M5), 20 (KT-08 dan KT-21), dan catatan keputusan 13 dan 14 Des 2026;
  - Architecture: 4.2, 4.5, 5.2, 5.3, 6.1, 6.2, 6.3, 7, 10.2, 12.1, 12.3, 13.6 (baru), dan 16;
  - Design System: 3.3 (latihan sendiri) dan 10 (rekap latihan, halaman Latihan);
  - AGENTS 0.15: bagian 5 (v1.4 dan v1.5) dan bagian 7 butir 14 (tambahan 3).
- Penafsiran saat menulis spesifikasi:
  1. Sesi latihan tidak punya baris `ruang`. Batas dihitung dari tabel baru `latihan_sesi`, sehingga riwayat, hasil, statistik, dan dasbor tidak perlu disaring.
  2. Siswa tidak memilih nama. Pemain latihan dibuat langsung saat `halo` pertama dengan avatar yang dipilih di layar masuk, lalu hitung mundur mulai sendiri.
  3. Kartu dampak dan daftar kejadian yang belum dijawab dikirim lewat isian baru `selesai`, hanya di ruang latihan. Isian ini, `pengaturan.batasPemain` 1, dan pesan `latihan` menjadi isi tambahan protokol 3.
  4. Ruang latihan ditutup 5 menit sesudah rekap (D-5), dan penyimpanannya dihapus sesudah baris akhir `latihan_sesi` terkirim.
- Tidak ada aset, naskah, atau dependensi baru, dan tidak ada permintaan untuk Sesi B atau C.
- Langkah berikutnya:
  1. Pemilik proyek meninjau spesifikasi dan D-1 sampai D-8, lalu membalas `Spesifikasi disetujui: JS-28` (boleh dengan pilihan lain, misalnya `Spesifikasi disetujui: JS-28, D-3b`).
  2. Build JS-28a dimulai di chat ini sesudah v1.3 dirilis, dari ZIP atau folder repositori terbaru.

### Gerbang 2 JS-28 (16 Des 2026)

- Pemilik proyek membalas `Spesifikasi disetujui: JS-28` (16 Des 2026). Semua DRAF memakai saran (a):
  - D-1 "Latihan sendiri";
  - D-2 5 menit sudah terpilih;
  - D-3 hari berganti pukul 00.00 WITA;
  - D-4 ringkasan pemakaian 30 hari untuk admin;
  - D-5 ruang latihan ditutup 5 menit sesudah rekap;
  - D-6 "Latihan lagi" mempertahankan pilihan;
  - D-7 baris kode dan sesi dihapus 30 hari sesudah kode berakhir atau dicabut;
  - D-8 tombol masa berlaku 1, 3, 7, dan 14 hari.
- Spesifikasi `specs/JS-28-mode-solo.md` berstatus disetujui dan menjadi acuan Build. Perubahan sesudah ini dicatat sebagai penyimpangan di laporan uji (AGENTS 4.4).
- Keadaan saat disetujui: `main` di `dd894d1`. Sesi B sudah menyelesaikan PB-2 (naskah K-41 sampai K-56 dan semai tambahan kedua, `0dfacc6`). Rilis v1.3 belum dijalankan (`rilis/v1.3.md`: belum dirilis).
- Langkah berikutnya:
  1. Pemilik proyek menyelesaikan langkah "Sebelum rilis" di `rilis/v1.3.md`, membalas `Rilis: v1.3`, lalu menjalankan "Jejak: produksi".
  2. Pemilik proyek kembali ke chat JS-28 untuk Build JS-28a, dengan ZIP repositori terbaru atau folder repositori lokal.

### Build dan Test JS-28a (17 Des 2026)

Ditulis Sesi A di chat JS-28, di atas `main` commit `1d976b2` (v1.3 terpasang di produksi 17 Des 2026). Laporan: [`tests/JS-28a-hasil.md`](tests/JS-28a-hasil.md).

- Yang dibangun:
  - aturan murni dan skema `inti/latihan.ts`; protokol tambahan 3 (`PROTOKOL_TAMBAHAN` 3, pesan `latihan`, dan isian latihan di `selamat_datang`, `status_ruang`, dan `selesai`);
  - migrasi `0003_latihan.sql`, akses D1 `db/latihan.ts`, rute `api/latihan.ts` (konsol, publik, `/ws/latihan/`, dan kait uji lokal), izin `latihan.kelola`, pemicu harian, dan variabel serta pembatas baru di `wrangler.jsonc`;
  - mode latihan di inti ruang dan `RuangJejak` (halo langsung, jeda dan lanjut, batas jeda 5 menit, rekap latihan, penutupan sendiri, dan baris akhir `latihan_sesi`);
  - halaman Latihan konsol (`#/latihan`), teks konsol dan teks galat pemain;
  - `sim:beban --latihan`, `--latihan-jeda`, dan `--latihan-batas`.
- Hasil: semua perintah resmi lulus, termasuk `test:e2e:jejak` (86 uji; satu kegagalan uji Teropong dan Angkot di run penuh terakhir tidak terulang saat dijalankan lagi, Temuan 6 laporan) dan simulasi latihan 20 sesi (251 permintaan per sesi 10 menit, 0,09 MB per 15 menit). Ukuran: layar pemain +0,29 KB, konsol +3,60 KB, layar kelas tetap.
- Temuan 1 (baris `peserta` dari ruang latihan menahan kiriman ke D1) ditemukan `sim:beban` dan sudah diperbaiki di Build ini, dengan uji unit baru. Penyimpangan kecil dicatat sebagai "Catatan Build JS-28a" di spesifikasi.
- Tidak ada aset, naskah, atau dependensi baru, dan tidak ada permintaan untuk Sesi B atau C. Berkas Sesi B dan C tidak diubah.
- Langkah berikutnya:
  1. Pemilik proyek memasukkan ZIP JS-28a, menunggu "Jejak: uji" hijau (migrasi `0003` diterapkan otomatis ke D1 uji), lalu membalas `Diterima: JS-28a` atau menyebut temuan.
  2. Sesi A membangun JS-28b (layar pemain latihan, P-60 sampai P-76) di chat ini, lalu menulis `rilis/v1.4.md`.

### Diterima JS-28a dan Specify Tambahan T-1 (18 Des 2026)

Ditulis Sesi A di chat lanjutan JS-28 (mode folder lokal), di atas `main` commit `fce0def` ("JS-28a: latihan sendiri — server, protokol, dan halaman Latihan konsol"; tab Changes kosong saat mulai).

- **Penerimaan JS-28a.** Pemilik proyek membalas `Diterima: JS-28a` (18 Des 2026). Keadaan yang dilaporkan: "Jejak: uji" sudah memasang commit `fce0def` di lingkungan uji, `/api/sehat` uji menjawab `{"ok":true,"protokol":6,"tambahan":3,"lingkungan":"uji"}`, dan migrasi `0003_latihan.sql` sudah diterapkan ke D1 uji (belum ke produksi). Dua baris laporan di pesan penerimaan (warna "Jejak: uji" dan percobaan halaman Latihan di konsol uji) terkirim sebagai isian templat yang belum diisi, jadi hasil keduanya tidak dicatat di sini; pemilik proyek diminta menyebutkannya di balasan Gerbang 2 T-1 bila ada masalah. JS-28a tidak punya temuan terbuka.
- **Permintaan baru (18 Des 2026).** A: beranda layar pemain bergaya layar judul Sehari Setara dengan tombol "Mulai Latihan", "Mode Kompetitif", "Cara bermain", "Tentang", dan "Kembali ke Neraca Warga". B: siswa bisa berlatih tanpa kode dari guru, dengan dua pilihan yang dibandingkan, (a) campuran dengan paket latihan umum pilihan admin dan (b) tanpa kode sama sekali. Permintaan B mengubah jawaban KT-21 nomor 2 (2b).
- **Spesifikasi:** "Tambahan T-1" di akhir [`specs/JS-28-mode-solo.md`](specs/JS-28-mode-solo.md): perbandingan permintaan B dengan saran (a), perilaku P-T1 sampai P-T31, teks, data dan rute, pengaman biaya (hitungan terburuk tetap sekitar US$0,5 per bulan), privasi, aksesibilitas, ukuran kode (AC-23 diubah), DRAF D-9 sampai D-26, kriteria AC-26 sampai AC-37, dan rencana uji.
- **Ringkasan saran:** tanpa migrasi baru (penanda di tabel `pengaturan` yang sudah ada dan satu baris `latihan` khusus), protokol dan Durable Object tidak berubah, dua variabel baru `LATIHAN_UMUM_HARIAN_MAKS` dan `LATIHAN_UMUM_AKTIF_MAKS` (produksi 60 dan 20, uji 15 dan 5) agar latihan tanpa kode paling banyak memakai setengah batas lingkungan, dan latihan tanpa kode mati sesudah rilis sampai admin menyalakannya di konsol.
- **Maket** (HTML dengan CSS dan huruf hasil `build:jejak` di salinan `fce0def`, ditampilkan di balasan Gerbang 2 dan tidak disimpan di repositori): beranda tanpa gulir di HP 731 × 411, 640 × 360, 610 × 343, laptop 1280 × 720 dan 1024 × 768, serta HP tegak 360 × 640; layar masuk latihan tanpa kode bergulir 12 px lebih banyak daripada layar identitas ruang kelas di HP mendatar; isi "Cara bermain" bergulir di dalam dialog dengan judul dan "Tutup" tetap terlihat.
- Tidak ada aset, naskah, atau dependensi baru, dan tidak ada permintaan untuk Sesi B atau C. Berkas yang diubah di tahap ini hanya dokumen ini dan spesifikasi JS-28.
- Langkah berikutnya:
  1. Pemilik proyek meninjau Tambahan T-1, termasuk teks DRAF (D-14, D-15, D-22 sampai D-24), lalu membalas `Spesifikasi disetujui: JS-28 T-1` (boleh dengan pilihan lain, misalnya `D-9b` atau `D-14b`).
  2. Sesi A membangun JS-28b bersama T-1 dan perubahan bagian a dari T-1, menjalankan semua perintah uji resmi termasuk `sim:beban` latihan, menulis `tests/JS-28b-hasil.md` dan `rilis/v1.4.md`, lalu berhenti menunggu AC-25 di HP sungguhan dan `Diterima: JS-28b`.

### Build dan Test JS-28b dan Tambahan T-1 (18 Des 2026)

Ditulis Sesi A dalam mode folder lokal, di atas `main` commit `6c2500f` ("JS-28: diterima JS-28a, spesifikasi Tambahan T-1"; tab Changes kosong saat mulai). Pemilik proyek membalas `Spesifikasi disetujui: JS-28 T-1` (18 Des 2026), jadi D-9 sampai D-26 = a.

- **Dibangun:** beranda (P-T1 sampai P-T8) dengan latar potret dunia, dialog Cara bermain (potongan dinamis) dan Tentang baru; layar Kode "Mode kompetitif" dengan "Kembali"; layar pemain latihan (P-60 sampai P-76): layar kode latihan, layar masuk (tanpa kode dan berkode), hitung mundur dan bermain tanpa peringkat, Menu dengan "Jeda latihan" dan "Akhiri latihan", lapisan jeda dengan sisa waktu, sambung ulang yang menampilkan jeda karena putus, rekap latihan dengan pembahasan dan daftar yang belum dijawab, "Latihan lagi", dan layar "Latihan sudah berakhir"; server dan konsol latihan tanpa kode (P-T10 sampai P-T21; dua variabel baru, tanpa migrasi). `VERSI_RILIS` 1.4.
- **Keputusan saat Build:** `P` sudah membuka peta besar sejak JS-07, jadi pintasan jeda P-67 bentrok. Pemilik proyek memilih **`J`** (18 Des 2026, lewat pertanyaan di chat). `P` tetap membuka peta di latihan.
- **Hasil uji:** semua perintah resmi lulus (content check 506, `test:jejak` 1.780, `test:jejak:server` 90, ujung ke ujung 90, ESLint, `tsc`, build, dan kelima `sim:beban`). Gulir layar masuk latihan di HP 13, 64, dan 81 px (identitas 1, 52, dan 69 px), sama dengan maket. Laporan: [`tests/JS-28b-hasil.md`](tests/JS-28b-hasil.md).
- **Temuan yang menunggu jawaban pemilik proyek:** (1) ukuran kode di atas batas T-1 (pemain +5,28 KB dibanding v1.3, konsol +6,21 KB, `LayarLatihan` 3,75 KB; semua batas mutlak lulus); saran (a) terima dan longgarkan batasnya; (3) teks QR konsol baru karena tautan "Latihan sendiri" dihapus; (4) teks layar "Latihan sudah berakhir" untuk sesi tanpa kode.
- **Rilis:** [`rilis/v1.4.md`](rilis/v1.4.md) ditulis (migrasi `0003` diterapkan otomatis oleh "Jejak: produksi"; variabel di `wrangler.jsonc`; langkah menyalakan latihan tanpa kode di konsol produksi sesudah rilis; cara kembali ke v1.3). Tidak ada berkas `.github/workflows/` yang berubah.
- Dokumen yang diubah: spesifikasi JS-28 (status, catatan di P-67, "Catatan Build JS-28b dan T-1"), PRD (4, 6, 7 K dengan JFR-58, JFR-59, JFR-62, dan JFR-63 baru, 13, 14, 17, 20 KT-21, 21), Architecture (4.2, 4.5, 5.2, 9, 10.2, 10.4, 12.3, 13.6), Design System (3.3, 10), dan dokumen ini. AGENTS tidak berubah. Tidak ada aset, naskah, dependensi, atau permintaan baru untuk Sesi B dan C.
- Langkah berikutnya:
  1. Pemilik proyek commit dan push, menunggu "Jejak: uji" hijau, lalu mencoba butir AC-25 di HP (daftar di laporan).
  2. Pemilik proyek menjawab Temuan 1, 3, dan 4, lalu membalas `Diterima: JS-28b` (atau melaporkan yang tidak sesuai).
  3. Sesudah diterima: rilis v1.4 menurut `rilis/v1.4.md`, dengan balasan `Rilis: v1.4`.

### Diterima JS-28b (18 Des 2026)

- Pemilik proyek meng-commit JS-28b dan T-1 sebagai `db97b54` ("JS-28b + T-1: beranda, layar latihan, dan latihan tanpa kode") lewat GitHub Desktop, lalu membalas `Diterima: JS-28b` (18 Des 2026). Tab Changes kosong saat penerimaan dicatat.
- Temuan 1, 3, dan 4 laporan JS-28b tidak dijawab terpisah, jadi keadaan yang dibangun diterima apa adanya: ukuran kode seperti terukur (layar pemain +5,28 KB dan konsol +6,21 KB dibanding v1.3, potongan `LayarLatihan` 3,75 KB; semua batas mutlak `anggaran.mjs` lulus), teks QR konsol yang baru, dan teks layar "Latihan sudah berakhir" yang tetap. Ketiganya bisa diubah lewat perbaikan kecil bila pemilik proyek memintanya.
- Merek, tipe, dan peramban HP untuk AC-25 tidak dilaporkan.
- Dokumen yang diubah di tahap ini: dokumen ini, status dan Catatan Build di spesifikasi JS-28, keputusan di `tests/JS-28b-hasil.md`, dan status di `rilis/v1.4.md`.
- Langkah berikutnya: pemilik proyek menjalankan langkah "Sebelum rilis" di `rilis/v1.4.md` di lingkungan uji, lalu membalas `Rilis: v1.4` dan menjalankan "Jejak: produksi" di luar jam pelajaran. Sesudah rilis, admin menyalakan latihan tanpa kode di konsol produksi bila ingin dipakai (langkah 4 "Sesudah rilis").

### Rilis v1.4 disetujui (18 Des 2026)

- Pemilik proyek membalas `Rilis: v1.4` pada 18 Des 2026 (14.29 WITA). `main` ada di commit `8d3ffed`, dan tab Changes kosong. Balasan itu tidak menyebut hasil langkah 2 dan 3 "Sebelum rilis".
- Agen tidak menjalankan deploy (AGENTS 4.5 butir 5). Pemilik proyek menjalankan "Jejak: produksi" di luar jam pelajaran. Alur kerja itu menerapkan migrasi `0003_latihan.sql` ke D1 produksi dan menolak rilis bila ada ruang produksi yang sedang berjalan.
- Agen tidak bisa membaca `/api/sehat` produksi karena alamat produksi tidak tertulis di repositori. Status v1.4 diubah menjadi "terpasang di produksi" sesudah pemilik proyek melaporkan "Jejak: produksi" hijau dan `/api/sehat` produksi memuat `"tambahan":3`.
- Sesudah rilis, latihan tanpa kode tetap mati sampai admin menyalakannya di konsol produksi (langkah 4 "Sesudah rilis").


### Rilis v1.4 terpasang dan Permintaan A-20 (18 Des 2026)

Ditulis Sesi A dalam mode folder lokal (AGENTS 11.5), di atas `main` commit `0784d30` ("Catat v1.4 di produksi tanpa semai ketiga (Sesi B)"); `git status` bersih dan sama dengan `origin/main` saat mulai.

- **v1.4 terpasang di produksi.** Pemilik proyek menjalankan "Jejak: produksi" dengan versi `v1.4` dan melaporkan (18 Des 2026, 21.48 WITA) bahwa `/api/sehat` produksi menjawab `{"ok":true,"protokol":6,"tambahan":3,"lingkungan":"produksi"}`. Status [`rilis/v1.4.md`](rilis/v1.4.md) diubah menjadi "terpasang di produksi". Hasil langkah 2 sampai 7 "Sesudah rilis" v1.4, termasuk menyalakan latihan tanpa kode, belum dilaporkan.
- **PB-3 Selesai (18 Des 2026).** Sesi B menulis naskah K-57 sampai K-75 (giliran PB-3a sampai PB-3d), rujukan JR-58 sampai JR-73, dan semai tambahan ketiga dengan "Paket variasi 40" ([spesifikasi](specs/JS-05-semai-tambahan-3.md), [laporan](tests/JS-05-semai-tambahan-3-hasil.md), Lulus). Pemilik proyek mem-push Build sebagai commit `64cbcaa` dan membalas `Diterima: semai tambahan ketiga`; lingkungan uji sudah menerimanya. Run v1.4 berjalan sebelum commit itu, jadi produksi masih berhenti di K-56 dan JR-57.
- **Permintaan A-20 diterapkan:**
  1. Architecture bagian 3 (`bank-tambahan-3.json` dan keterangan `semai.mjs`) dan 10.6 (butir "Semai tambahan ketiga");
  2. catatan rilis baru [`rilis/v1.4.1.md`](rilis/v1.4.1.md): semai tambahan ketiga di produksi, tanpa migrasi dan tanpa perubahan protokol, risiko semai ditunda, cara kembali ke v1.4, serta langkah "Sebelum rilis" dan "Sesudah rilis" (log "Semai bank", isi konsol produksi, dan verifikasi serta penerbitan oleh Peninjau sebelum paket dipakai ruang biasa);
  3. dokumen ini: baris JS-28 di tabel status, baris Sesi B di "Pembagian kerja tiga sesi", paragraf "Rilis isi v1.4.1" di backlog, dan bagian ini.
- **Nomor v1.4.1.** Rilis ini hanya berisi isi D1, tanpa fitur baru (AGENTS 4.5 butir 6), sesuai usulan Sesi B. Uji kerangka JS-28 T-1 mewajibkan `VERSI_RILIS` sama dengan catatan rilis terbaru, jadi `app/jejak-setara/inti/versi.ts` diubah satu baris (`"1.4"` menjadi `"1.4.1"`) atas pilihan pemilik proyek (18 Des 2026), daripada menjalankan ulang v1.4. Selain baris itu, kode Worker dan layar sama dengan v1.4 (`8d3ffed`).
- Pemeriksaan di salinan `main` commit `0784d30` dari GitHub, ditambah keenam berkas ini (isi sama dengan folder): `content:check:jejak` 17 berkas, 623 uji; `test:jejak` 107 berkas, 1.897 uji; `test:jejak:server` 20 berkas, 90 uji; `tsc --noEmit`, `build:jejak`, dan `anggaran.mjs --ringkasan` lulus. Dengan `VERSI_RILIS` tetap `"1.4"`, uji kerangka T-1 gagal (`expected '1.4' to be '1.4.1'`), jadi perubahan satu baris itu memang diperlukan. `test:e2e:jejak` dan `sim:beban` tidak dijalankan, karena tidak ada layar, protokol, atau inti ruang yang berubah selain teks versi. Berkas Sesi B diubah hanya di kolom Status baris A-20 dan butir 49 `naskah/STATUS.md`, atas permintaan pemilik proyek. Tidak ada aset, naskah, seed, semai, uji, dependensi, atau alur kerja yang berubah.
- Langkah berikutnya:
  1. Pemilik proyek commit dan push, lalu menunggu "Jejak: uji" hijau.
  2. Pemilik proyek menjalankan langkah "Sebelum rilis" di `rilis/v1.4.1.md`, membalas `Rilis: v1.4.1`, lalu menjalankan "Jejak: produksi" dengan nomor `v1.4.1` di luar jam pelajaran.
  3. Sesudah rilis: langkah "Sesudah rilis" di `rilis/v1.4.1.md`, termasuk verifikasi JR-58 sampai JR-73 dan penerbitan K-57 sampai K-75 di konsol produksi oleh Peninjau.

### Rilis v1.4.1 disetujui (18 Des 2026)

- Pemilik proyek mem-push catatan rilis dan perubahan `VERSI_RILIS` sebagai commit `56ee592` ("Rilis v1.4.1: semai tambahan ketiga ke produksi (A-20)"), lalu membalas `Rilis: v1.4.1` (18 Des 2026, 22.33 WITA). Folder bersih dan sama dengan `origin/main` saat balasan dicatat. Balasan itu tidak menyebut warna "Jejak: uji" maupun hasil langkah "Sebelum rilis".
- Agen tidak menjalankan deploy (AGENTS 4.5 butir 5). Pemilik proyek menjalankan "Jejak: produksi" dengan nomor `v1.4.1` di luar jam pelajaran. Run ini tidak menerapkan migrasi baru; langkah "Semai bank" menyemai bank tambahan ketiga ke D1 produksi.
- Status v1.4.1 diubah menjadi "terpasang di produksi" sesudah pemilik proyek melaporkan run hijau, baris "Semai tambahan ketiga selesai" di log "Semai bank", dan isi konsol produksi (langkah 2 dan 4 "Sesudah rilis" di [`rilis/v1.4.1.md`](rilis/v1.4.1.md)).
