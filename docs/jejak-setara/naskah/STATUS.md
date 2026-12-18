# STATUS — Sesi B (Naskah kejadian Jejak Setara)

| | |
|---|---|
| Tahap saat ini | **Semai tambahan ketiga Selesai** (18 Desember 2026). Pemilik proyek mem-push Build sebagai commit `64cbcaa`, menjalankan daftar periksa manual AC-12, lalu membalas "Diterima: semai tambahan ketiga". K-57 sampai K-75 ada di konsol uji berstatus Siap tinjau, JR-58 sampai JR-73 berstatus belum, dan "Paket variasi 40" berisi 40 kejadian. Tidak ada pekerjaan Sesi B yang terbuka untuk PB-3. Berikutnya: Peninjau memverifikasi JR-58 sampai JR-73 dan menerbitkan K-57 sampai K-75 di konsol (butir 48); produksi menerima semai ini saat "Jejak: produksi" berikutnya, dan Permintaan A-20 menunggu Sesi A. Laporan pemilik proyek (18 Des 2026, 21.48 WITA): `/api/sehat` produksi menjawab `{"ok":true,"protokol":6,"tambahan":3,"lingkungan":"produksi"}`, jadi v1.4 sudah terpasang di produksi, tetapi dijalankan sebelum semai tambahan ketiga ada di `main`; "Paket variasi 40" belum ada di produksi. Produksi memerlukan rilis baru dengan catatan rilis dari Sesi A (butir 49). Keputusan Test: Lulus ([`tests/JS-05-semai-tambahan-3-hasil.md`](../tests/JS-05-semai-tambahan-3-hasil.md)). Spesifikasi [`specs/JS-05-semai-tambahan-3.md`](../specs/JS-05-semai-tambahan-3.md) disetujui 18 Desember 2026 ("Spesifikasi disetujui: semai tambahan ketiga"). Keempat giliran naskah PB-3 (K-57 sampai K-75) disetujui pemilik proyek pada 18 Desember 2026. Hasil pemeriksaan kedua konsol (KT-B40): keduanya berhenti di K-56 dan JR-57, tanpa "Paket variasi 40", jadi nomor tidak digeser. [Plan PB-3](#plan-pb-3-paket-variasi-40) disetujui pemilik proyek pada 18 Desember 2026 ("Setuju: PB-3", semua saran a; [keputusannya](#keputusan-plan-pb-3-18-desember-2026)). Sebelumnya: **Rilis v1.3 terpasang di produksi** (17 Desember 2026, laporan Sesi A). Semai tambahan kedua sudah berjalan di produksi bersama rilis (`/api/sehat`: protokol 6, tambahan 2). Di lingkungan uji, JR-44 sampai JR-57 sudah diverifikasi dan K-41 sampai K-56 sudah terbit (latihan cara a sebelum rilis); di produksi, verifikasi dan penerbitan oleh Peninjau masih berjalan. Tidak ada pekerjaan Sesi B yang terbuka untuk PB-2. Sebelum menyemai naskah baru, periksa dulu kode terbesar di konsol uji (lihat "Catatan untuk JS-05"). Sebelumnya: **Semai tambahan kedua Selesai** (15 Desember 2026). Pemilik proyek mem-push Build sebagai commit `81f03b6`, menjalankan daftar periksa manual AC-12, lalu membalas "Diterima: semai tambahan kedua". Keputusan Test: Lulus ([`tests/JS-05-semai-tambahan-2-hasil.md`](../tests/JS-05-semai-tambahan-2-hasil.md)). Saat itu K-41 sampai K-56 ada di konsol uji berstatus Siap tinjau dan JR-44 sampai JR-57 berstatus belum. Sebelumnya: Build dan Test semai tambahan kedua (14 Desember 2026), dengan spesifikasi [`specs/JS-05-semai-tambahan-2.md`](../specs/JS-05-semai-tambahan-2.md) disetujui 14 Desember 2026 (KT-B31 a). [Plan PB-2](#plan-pb-2-k-41-sampai-k-56-variasi-cara-menjawab) disetujui pemilik proyek pada 13 Desember 2026 ("Setuju: PB-2", semua saran a; [keputusannya](#keputusan-plan-pb-2-13-desember-2026)). Sebelumnya: **Semai tambahan Selesai** (23 November 2026). Pemilik proyek mem-commit dan push `JS-05-semai-tambahan.zip`, memeriksa AC-12 di lingkungan uji, lalu membalas "Diterima: semai tambahan". Keputusan Test: Lulus ([laporan](../tests/JS-05-semai-tambahan-hasil.md)). Tidak ada pekerjaan Sesi B yang sedang berjalan. Berikutnya Peninjau memverifikasi JR-24 sampai JR-43 dan menerbitkan K-17 sampai K-40 di konsol ("Yang masih ditunggu" butir 28). [Plan semai tambahan](#plan-semai-tambahan-lanjutan-js-05) disetujui pemilik proyek pada 22 November 2026 ("Setuju: semai tambahan", semua saran a). Ke-24 naskah tambahan (K-17 sampai K-40, di [`tambahan/`](tambahan/NASKAH-TAMBAHAN.md)) disetujui pemilik proyek pada 22 November 2026; giliran terakhir dengan "Setuju: naskah tambahan Z8". [Plan naskah tambahan (K-17 sampai K-40)](#plan-naskah-tambahan-k-17-sampai-k-40) disetujui pemilik proyek pada 22 November 2026 ("Setuju: naskah tambahan", semua saran a). Sebelumnya: naskah pendukung [`refleksi.md`](refleksi.md) dan [`panduan-guru.md`](panduan-guru.md) (20 November 2026), dan **JS-05 Selesai** (10 November 2026; [`specs/JS-05-konten.md`](../specs/JS-05-konten.md), [`tests/JS-05-hasil.md`](../tests/JS-05-hasil.md)) |
| Pekerjaan | Sejak 18 Desember 2026: PB-3 dari pemilik proyek, yaitu satu paket baru "Paket variasi 40" berisi 40 kejadian dengan delapan cara menjawab untuk ruang kelas dan latihan, lalu naskah baru per giliran dan semai tambahan ketiga (`bank-tambahan-3.json`). Sebelumnya, sejak 13 Desember 2026: Permintaan PB-2 dari Sesi A (spesifikasi JS-27), yaitu 16 naskah K-41 sampai K-56 untuk tujuh bentuk Langkah 1 baru dalam empat giliran (PB-2a sampai PB-2d), lalu semai tambahan kedua (`bank-tambahan-2.json` dan "Paket variasi 8"). Sebelumnya: naskah final 16 kejadian dan rujukannya (selesai 5 November 2026), lalu JS-05: skema konten, bank awal, semai ke D1, dan `content:check:jejak` (selesai 10 November 2026), lalu naskah pendukung untuk JS-11 dan JS-16 (20 November 2026), lalu 24 naskah tambahan K-17 sampai K-40, tiga per zona (Plan dan kedelapan giliran disetujui 22 November 2026), lalu semai tambahan: Plan, spesifikasi, dan Revisi 1-nya disetujui 22 November 2026, kunci aset final dicatat 23 November 2026, lalu Build dan Test selesai dan diterima pemilik proyek 23 November 2026 |
| Tanggal | 18 Desember 2026 |
| Acuan | Penerimaan semai tambahan ketiga: folder repositori pemilik proyek, commit `64cbcaa` ("JS-05: semai tambahan ketiga K-57 sampai K-75 (Sesi B)"), sama dengan `origin/main`. Build semai tambahan ketiga: folder repositori pemilik proyek dalam mode folder lokal dan salinan `main` dari GitHub, commit `1db80ad` ("Spesifikasi semai tambahan ketiga (Sesi B)"), keduanya sama. Plan PB-3: folder repositori pemilik proyek dalam mode folder lokal (AGENTS 11.5), diperiksa dengan `git log` dan `git status` (commit `1a1277a` "Rilis v1.4 disetujui", tanpa perubahan), dan salinan `main` commit yang sama dari GitHub untuk uji. Catatan rilis v1.3: salinan `main` dari GitHub, commit `40e789a` ("Rilis v1.3: Rilis disetujui"), berisi `8da1690` (Tambahan T-2 JS-27) dan `dafaa2c` (catatan A-19). Penerimaan semai tambahan kedua: salinan `main` dari GitHub, commit `81f03b6` ("JS-05: semai tambahan kedua K-41 sampai K-56 (Sesi B)"). Build semai tambahan kedua: salinan `main` dari GitHub, commit `751b813` ("JS-05: spesifikasi semai tambahan kedua (Sesi B)"). Specify semai tambahan kedua: salinan `main` dari GitHub, commit `1e1d328` ("PB-2d: naskah K-55 dan K-56 (Sesi B)"). Naskah PB-2d: salinan `main` dari GitHub, commit `52c53ba` ("PB-2c: naskah K-51 sampai K-54 (Sesi B)"). Naskah PB-2c: salinan `main` dari GitHub, commit `d310e22` ("JS-28: Plan mode solo (Gerbang 1)", Sesi A, hanya dokumen), yang sudah memuat commit PB-2b `0218f48`. Naskah PB-2b: salinan `main` dari GitHub, commit `a64977b` ("JS-28: catat uji coba kelas, batal JS-16d, dan AC-19 JS-27", Sesi A, hanya dokumen), yang sudah memuat commit PB-2a `ce1fc4a`. Plan PB-2: salinan `main` dari GitHub, commit `4523af8` ("JS-27d: keputusan temuan", 13 Desember 2026), karena chat ini tidak dilampiri ZIP. JS-27a sampai JS-27d sudah di-commit dan temuannya diterima; lingkungan uji menjalankan protokol 6 dengan tambahan 2, dan produksi masih v1.2. Sebelumnya: ZIP repositori `main` dari pemilik proyek, commit `38985d0` (23 November 2026): JS-01 sampai JS-14 dan JS-22 Selesai; JS-15 dan JS-16 belum direncanakan, dan JS-19 (termasuk impor dan ekspor bank) masuk Versi 1.1. ZIP itu sudah memuat semua ZIP Sesi B sampai `kunci-final-semai-tambahan.zip`, aset K-32 dan K-33 beserta A-17 dari Sesi C, serta A-14, A-15, A-16, dan A-18 dari Sesi A. Sesudahnya pemilik proyek mem-commit `JS-05-semai-tambahan.zip` |
| Berkas yang boleh diubah sesi ini | PB-3 (sejak 18 Desember 2026, dari pemilik proyek): `docs/jejak-setara/naskah/`, `server/jejak-setara/seed/`, dan berkas yang di semai tambahan kedua memang dikerjakan Sesi B, yaitu `scripts/jejak-setara/semai.mjs`, berkas berawalan `naskah-` atau `bank-` di `app/jejak-setara/__tests__/konten/`, serta spesifikasi dan laporan uji semai tambahan ketiga. Selama Plan hanya `naskah/STATUS.md` yang diubah. Tidak boleh diubah: kode game, `PLAN.md`, `PRD.md`, `Architecture.md`, `AGENTS.md`, dan berkas Sesi C; perubahan di sana ditulis sebagai Permintaan. Git hanya dipakai untuk membaca; commit dan push dilakukan pemilik proyek. Sebelumnya, PB-2 (sejak 13 Desember 2026, dari pemilik proyek): `docs/jejak-setara/naskah/`, `server/jejak-setara/seed/`, `scripts/jejak-setara/semai.mjs`, berkas berawalan `naskah-` atau `bank-` di `app/jejak-setara/__tests__/konten/`, serta berkas baru `docs/jejak-setara/specs/JS-05-semai-tambahan-2.md` dan `docs/jejak-setara/tests/JS-05-semai-tambahan-2-hasil.md`. Selama Plan hanya `naskah/STATUS.md` yang diubah. Tidak boleh diubah: `PLAN.md`, `specs/JS-27-variasi-jawaban.md`, `naskah/panduan-guru.md`, kode Sesi A, dan berkas Sesi C; perubahan di sana ditulis di "Permintaan untuk Sesi A". Sebelumnya, semai tambahan (sejak 22 November 2026, Plan semai tambahan disetujui): `docs/jejak-setara/naskah/`, `server/jejak-setara/seed/`, `scripts/jejak-setara/semai.mjs`, berkas berawalan `naskah-` atau `bank-` di `app/jejak-setara/__tests__/konten/`, serta `docs/jejak-setara/specs/JS-05-semai-tambahan.md` dan `docs/jejak-setara/tests/JS-05-semai-tambahan-hasil.md`. Sebelumnya, sesi naskah tambahan (21–22 November 2026): hanya `docs/jejak-setara/naskah/` (pemilik proyek). Giliran 1 menambah folder `naskah/tambahan/` (usulan 6a). Setiap giliran menambah tiga naskah di folder itu serta mengubah `tambahan/NASKAH-TAMBAHAN.md` dan `naskah/STATUS.md`. Batas JS-05 tercatat di "Catatan untuk JS-05". Perubahan berkas lain ditulis di "Permintaan untuk Sesi A" |

## Riwayat

| Tanggal | Tahap | Kejadian |
|---|---|---|
| 5 Nov 2026 | Plan | Usulan Plan pertama ditulis, menunggu persetujuan "Setuju: naskah" |
| 5 Nov 2026 | Plan | Usulan diperiksa ulang terhadap ZIP repositori terbaru dan diperbaiki (lihat "Perubahan dari usulan pertama"); tetap menunggu "Setuju: naskah" |
| 5 Nov 2026 | Plan | Pemilik proyek membalas "Setuju: naskah": semua saran diterima (usulan 1a sampai 7a) |
| 5 Nov 2026 | Naskah | Giliran 1: `K-13.md`, `K-14.md`, dan `NASKAH.md` diserahkan untuk dinilai, menunggu "Setuju: naskah Z7" |
| 5 Nov 2026 | Naskah | Pemilik proyek membalas "Setuju: naskah Z7": K-13 dan K-14 disetujui |
| 5 Nov 2026 | Naskah | Giliran 2: `K-01.md` dan `K-02.md` (dua versi situasi untuk KT-10) diserahkan, menunggu "Setuju: naskah Z1" |
| 5 Nov 2026 | Naskah | Pemilik proyek membalas "Setuju: naskah Z1" tanpa menyebut versi K-02: K-01 disetujui; K-02 disetujui, dan kedua versi situasinya tetap disimpan sampai KT-10 diputuskan |
| 5 Nov 2026 | Naskah | Giliran 3: `K-03.md` dan `K-04.md` diserahkan, menunggu "Setuju: naskah Z2" |
| 5 Nov 2026 | Naskah | Pemilik proyek membalas "Setuju: naskah Z2": K-03 dan K-04 disetujui, termasuk tambahan JR-04 di K-04 (Permintaan A-3 aktif) |
| 5 Nov 2026 | Naskah | Giliran 4: `K-05.md` dan `K-06.md` diserahkan, menunggu "Setuju: naskah Z3" |
| 5 Nov 2026 | Naskah | Pemilik proyek membalas "Setuju: naskah Z3": K-05 dan K-06 disetujui, termasuk tambahan JR-05 di K-05 (Permintaan A-4 aktif) |
| 5 Nov 2026 | Naskah | Giliran 5: `K-07.md` dan `K-08.md` diserahkan, menunggu "Setuju: naskah Z4" |
| 5 Nov 2026 | Naskah | Pemilik proyek membalas "Setuju: naskah Z4": K-07 dan K-08 disetujui |
| 5 Nov 2026 | Naskah | Giliran 6: `K-09.md` dan `K-10.md` diserahkan, menunggu "Setuju: naskah Z5" |
| 5 Nov 2026 | Naskah | Pemilik proyek membalas "Setuju: naskah Z5": K-09 dan K-10 disetujui |
| 5 Nov 2026 | Naskah | Giliran 7: `K-11.md` dan `K-12.md` diserahkan, menunggu "Setuju: naskah Z6" |
| 5 Nov 2026 | Naskah | Pemilik proyek membalas "Setuju: naskah Z6": K-11 dan K-12 disetujui |
| 5 Nov 2026 | Naskah | Giliran 8 (terakhir): `K-15.md` dan `K-16.md` diserahkan, menunggu "Setuju: naskah Z8" |
| 5 Nov 2026 | Naskah | Pemilik proyek membalas "Setuju: naskah Z8": K-15 dan K-16 disetujui. Tahap naskah selesai (16 dari 16) |
| 7 Nov 2026 | Naskah | Pemilik proyek memilih "K-02 versi A" (KT-10). Versi B dihapus dari `K-02.md`, dan `NASKAH.md` diperbarui |
| 7 Nov 2026 | Plan JS-05 | Pemilik proyek mengabarkan JS-02 selesai dan sudah di-push. Entri Plan JS-05 serta Permintaan A-5 sampai A-9 ditulis; menunggu `Setuju: JS-05` |
| 7 Nov 2026 | Plan JS-05 | Pemilik proyek membalas `Setuju: JS-05`: semua saran diterima (usulan 1a sampai 10a) |
| 7 Nov 2026 | Specify JS-05 | Spesifikasi `specs/JS-05-konten.md` ditulis dengan DRAF D-1 sampai D-5. Daftar cek rujukan dilengkapi: JR-04 juga dipakai K-04, dan JR-05 juga dipakai K-05 (sesuai persetujuan Permintaan A-3 dan A-4). Permintaan A-5 dan A-7 diperbarui, dan bagian "Untuk Sesi C" mengikuti usulan 4a dan 6a. Menunggu `Spesifikasi disetujui: JS-05` |
| 7 Nov 2026 | Specify JS-05 | Pemilik proyek membalas `Spesifikasi disetujui: JS-05`: D-1 sampai D-5 diterima tanpa perubahan |
| 7 Nov 2026 | Build JS-05 | Uji konten ditulis lebih dulu, lalu `inti/konten/skema.ts`, `inti/konten/periksa.ts`, `seed/bank-awal.json`, `seed/kontrak-d1.sql`, dan `scripts/jejak-setara/semai.mjs`. `NASKAH.md` mendapat bagian "Set tokoh dan latar titik (bank awal)". Permintaan A-10 ditambahkan |
| 7 Nov 2026 | Test JS-05 | Semua kriteria AC-1 sampai AC-18 lulus, sebagian dengan pemeriksaan pengganti karena pemasangan paket tertutup (laporan `tests/JS-05-hasil.md`). Semai tidak dijalankan ke basis data mana pun |
| 8 Nov 2026 | Test JS-05 | Pemilik proyek melaporkan "Jejak: uji" merah sesudah push: 8 uji SQLite di `bank-semai` gagal ("NOT NULL constraint failed: kejadian_versi.kejadian_id"). Penyebabnya, migrasi `0001_awal.sql` JS-03 memakai id teks UUID, sedangkan semai mengandaikan id terisi otomatis. Tidak ada basis data yang tersentuh |
| 8 Nov 2026 | Specify JS-05 (Revisi 1) | Spesifikasi direvisi: id tetap UUID versi 5 (P-40, D-6), bentuk SQL semai, P-39, AC-10, AC-11, AC-17, dan AC-19 baru; `kontrak-d1.sql` dihapus. Permintaan A-5 diperbarui |
| 8 Nov 2026 | Build dan Test JS-05 (Revisi 1) | `semai.mjs` dan `bank-semai.test.ts` diperbaiki, dan uji SQLite kini memakai `0001_awal.sql`. Semua uji lulus dengan pemeriksaan pengganti. Menunggu `Spesifikasi disetujui: JS-05` |
| 8 Nov 2026 | Gerbang 2 JS-05 (Revisi 1) | Pemilik proyek membalas `Spesifikasi disetujui: JS-05` untuk Revisi 1, termasuk D-6 (id tetap UUID versi 5). ZIP perbaikan di-commit dan di-push pukul 02.59. Sesudah itu Database ID uji diisi (commit pukul 14.03), dan deploy ke lingkungan uji berhasil: `/api/sehat` menjawab `{"ok":true,"protokol":1,"lingkungan":"uji"}`. Persetujuan ini dicatat 10 Nov 2026 dari keterangan pemilik proyek, karena chat Sesi B sebelumnya hilang |
| 10 Nov 2026 | Selesai JS-05 | Pemeriksaan penutup di ZIP `main` 10 Nov 2026 dengan dependensi terpasang (`install --frozen-lockfile`, Node 22.23.4): `content:check:jejak` 10 berkas, 254 uji lulus, 0 dilewati (`bank-peta` kini berjalan karena peta JS-06 ada); `test:jejak` 33 berkas, 705 uji lulus; `test:jejak:server` 2 berkas, 19 uji lulus; `build:jejak` berhasil. Isi repositori cocok dengan Revisi 1: `DASAR_ID` dan id contoh K-01, versi kerja K-01, dan Paket inti 16 sama dengan P-40; `semai.mjs --sql` 73.724 byte tanpa kata "terverifikasi", sama dengan laporan. Satu ketidakcocokan: `server/jejak-setara/seed/kontrak-d1.sql` masih ada di `main` (AC-17), karena menyalin isi ZIP tidak menghapus berkas. Berkas itu tidak dipakai kode mana pun, dan kedua perintah uji konten tetap lulus tanpanya; pemilik proyek menyetujui penghapusannya di commit penutup ini. Pemilik proyek melaporkan "Jejak: uji" terakhir hijau. Syarat di laporan uji ("final bila Revisi 1 disetujui dan 'Jejak: uji' hijau") terpenuhi, jadi keputusan Lulus Revisi 1 kini final. JS-05 Selesai. Permintaan A-11 ditambahkan, dan status A-1 sampai A-10 disesuaikan dengan tanggapan Sesi A di `PLAN.md`. Kode, naskah, spesifikasi, dan laporan uji tidak diubah |
| 20 Nov 2026 | Naskah pendukung | Atas permintaan pemilik proyek, dari ZIP `main` sesudah JS-12 dan JS-22 Selesai: `refleksi.md` (tiga pasang usulan kalimat refleksi untuk rekap pemain, bahan Specify JS-11 usulan 3; saran Pasangan 1) dan `panduan-guru.md` (draf panduan guru satu halaman, bahan Plan JS-16; bagian yang menunggu JS-11 dan JS-09 bertanda [menyusul]) ditulis. Permintaan A-11 menjadi Diterapkan sesuai tanggapan Sesi A di `PLAN.md` (Plan JS-10), lalu Permintaan A-12 dan A-13 ditambahkan. Pemeriksaan: kalimat refleksi 45–74 karakter; bagian "Halaman untuk guru" muat satu halaman A4 (margin 2 cm, huruf setara Calibri 11 pt); `content:check:jejak` lulus; `build:pages` 178 berkas identik byte dengan `main`. Kode, naskah K-xx, `NASKAH.md`, dan bank awal tidak diubah |
| 21 Nov 2026 | Plan naskah tambahan | Chat Sesi B sebelumnya berhenti sesudah menulis usulan Plan 24 kejadian baru, dan berkasnya belum tersimpan. Atas permintaan pemilik proyek, usulan itu diperiksa ulang terhadap ZIP `main` 21 Nov 2026 dan ditulis ulang sebagai entri "Plan naskah tambahan (K-17 sampai K-40)": rujukan dibetulkan (koreksi a), judul ditulis ulang (b), 15 tema diganti (c), ukuran giliran menjadi satu zona atau tiga kejadian (d, KT-B2 diubah), cara memasukkan ke basis data dibandingkan (e), kejadian yang perlu peninjauan khusus ditandai (f), dan paket diusulkan ulang (g). Permintaan A-14 diajukan bersyarat (usulan 8). Status Permintaan A-12 menjadi Diterapkan dan A-13 menjadi Diterima, sesuai tanggapan Sesi A di `PLAN.md`. Menunggu "Setuju: naskah tambahan". Kode, naskah K-01 sampai K-16, `NASKAH.md`, dan bank awal tidak diubah |
| 22 Nov 2026 | Plan naskah tambahan disetujui | Pemilik proyek membalas "Setuju: naskah tambahan": semua saran (a) di usulan 1 sampai 8 dipilih (KT-B8 sampai KT-B14 dan Permintaan A-14). Keputusannya dicatat di "Keputusan Plan naskah tambahan (22 November 2026)" |
| 22 Nov 2026 | Naskah tambahan, giliran 1 (Z1) | K-17 "Bendera yang sudah robek", K-18 "Memilih sekolah lanjutan", dan K-19 "Pasir menutup jalan gang" ditulis di `naskah/tambahan/`, beserta `NASKAH-TAMBAHAN.md`. Rujukan baru JR-24, JR-25, dan JR-26 dipra-periksa (KT-B7). Ketiga naskah lolos `periksaKejadian` (aturan validasi konsol) tanpa galat dan tanpa peringatan, dan terbaca sama oleh parser uji `naskah-cocok`. Permintaan A-14 diajukan, dan permintaan aset usulan 7a ditulis di "Untuk Sesi C". Menunggu "Setuju: naskah tambahan Z1". Kode, naskah K-01 sampai K-16, `NASKAH.md`, dan bank awal tidak diubah |
| 22 Nov 2026 | Naskah tambahan, giliran 1 disetujui | Pemilik proyek membalas "Setuju: naskah tambahan Z1": K-17, K-18, dan K-19 disetujui |
| 22 Nov 2026 | Naskah tambahan, giliran 2 (Z2) | K-20 "Bocoran soal ulangan", K-21 "Ketua kelas harus laki-laki?", dan K-22 "Sketsa mural diakui teman" ditulis di `naskah/tambahan/`, dan `NASKAH-TAMBAHAN.md` diperbarui. Rujukan baru JR-27 dan JR-28 dipra-periksa (KT-B7). Pemakaian rujukan lama bergeser dari Plan: K-20 memakai JR-06 sebagai ganti JR-04, sedangkan K-21 dan K-22 mendapat tambahan JR-04. Aturan tokoh kembar per zona diubah, karena di Z2 Paket lengkap 40 kunci `npc_siswa5_bawah_hp` terpakai dua kali (K-03 dan K-20). Ketiga naskah lolos `periksaKejadian` (aturan validasi konsol) tanpa galat dan tanpa peringatan, dan terbaca sama oleh parser uji `naskah-cocok`. Menunggu "Setuju: naskah tambahan Z2". Kode, naskah K-01 sampai K-16, `NASKAH.md`, dan bank awal tidak diubah |
| 22 Nov 2026 | Naskah tambahan, giliran 2 disetujui | Pemilik proyek membalas "Setuju: naskah tambahan Z2": K-20, K-21, dan K-22 disetujui, termasuk pergeseran rujukan (JR-06 di K-20, JR-04 di K-21 dan K-22) dan aturan tokoh kembar di Z2 |
| 22 Nov 2026 | Naskah tambahan, giliran 3 (Z3) | K-23 "Pengendara jatuh dekat halte", K-24 "Jalan berlubang dekat halte", dan K-25 "Angkot berhenti sebelum tujuan" ditulis di `naskah/tambahan/`, dan `NASKAH-TAMBAHAN.md` diperbarui. Rujukan baru JR-29, JR-30, dan JR-31 dipra-periksa (KT-B7). Perubahan dari Plan: JR-29 mendapat pasal kedua (Pasal 240 huruf a), teks JR-31 dipastikan menjadi "UU No. 8 Tahun 1999, Pasal 4 huruf b dan Pasal 7 huruf g", dan K-24 mendapat tambahan JR-05. `NASKAH-TAMBAHAN.md` mendapat bagian baru "RUU yang sedang dibahas" (Sisdiknas, Hak Cipta, LLAJ, dan Perlindungan Konsumen). Ketiga naskah lolos `periksaKejadian` (aturan validasi konsol) tanpa galat dan tanpa peringatan, dan terbaca sama oleh parser uji `naskah-cocok`. Menunggu "Setuju: naskah tambahan Z3". Kode, naskah K-01 sampai K-16, `NASKAH.md`, dan bank awal tidak diubah |
| 22 Nov 2026 | Naskah tambahan, giliran 3 disetujui | Pemilik proyek membalas "Setuju: naskah tambahan Z3": K-23, K-24, dan K-25 disetujui, termasuk teks final JR-29 dan JR-31, tambahan JR-05 di K-24, dan bagian "RUU yang sedang dibahas" |
| 22 Nov 2026 | Naskah tambahan, giliran 4 (Z4) | K-26 "Berat belanjaan dikurangi", K-27 "Anak kecil jadi kuli pasar" (peninjauan khusus keselamatan anak), dan K-28 "Uang koin ditolak" ditulis di `naskah/tambahan/`, dan `NASKAH-TAMBAHAN.md` diperbarui. Rujukan baru JR-32 dan JR-33 dipra-periksa (KT-B7); K-26 memakai JR-31 dari giliran 3. Penjual di K-26 tidak tampil di set, jadi permintaan pedagang kedua (usulan 7a) diusulkan dicabut. Ketiga naskah lolos `periksaKejadian` (aturan validasi konsol) tanpa galat dan tanpa peringatan, dan terbaca sama oleh parser uji `naskah-cocok`. Menunggu "Setuju: naskah tambahan Z4". Kode, naskah K-01 sampai K-16, `NASKAH.md`, dan bank awal tidak diubah |
| 22 Nov 2026 | Naskah tambahan, giliran 4 disetujui | Pemilik proyek membalas "Setuju: naskah tambahan Z4": K-26, K-27, dan K-28 disetujui, dan permintaan aset pedagang kedua untuk K-26 (usulan 7a) dicabut |
| 22 Nov 2026 | Naskah tambahan, giliran 5 (Z5) | K-29 "Amplop untuk suara kakak", K-30 "Kentongan tanda bahaya" (peninjauan khusus keselamatan anak), dan K-31 "Uang kas tanpa laporan" ditulis di `naskah/tambahan/`, dan `NASKAH-TAMBAHAN.md` diperbarui. Rujukan baru JR-34 dan JR-35 dipra-periksa (KT-B7). Lembaga penerima laporan politik uang di K-29 dipastikan: panitia pemilihan kepala desa (Pasal 32 UU Desa). Perubahan dari Plan: JR-34 mendapat Pasal 32 ayat (2) dan ayat (3), JR-35 menjadi "Pasal 26 ayat (1) huruf a dan Pasal 27 huruf b", dan K-29 serta K-31 mendapat tambahan JR-04. Kecocokan JR-14 untuk kas kelompok warga dinilai di K-31. Ketiga naskah lolos `periksaKejadian` (aturan validasi konsol) tanpa galat dan tanpa peringatan, dan terbaca sama oleh parser uji `naskah-cocok`. Menunggu "Setuju: naskah tambahan Z5". Kode, naskah K-01 sampai K-16, `NASKAH.md`, dan bank awal tidak diubah |
| 22 Nov 2026 | Naskah tambahan, giliran 5 disetujui | Pemilik proyek membalas "Setuju: naskah tambahan Z5": K-29, K-30, dan K-31 disetujui, termasuk teks final JR-34 dan JR-35, tambahan JR-04 di K-29 dan K-31, dan UU Penanggulangan Bencana di daftar "RUU yang sedang dibahas" |
| 22 Nov 2026 | Naskah tambahan, giliran 6 (Z6) | K-32 "Nama diukir di prasasti", K-33 "Kukang yang dijual", dan K-34 "Anak kecil mencari ibunya" (peninjauan khusus keselamatan anak) ditulis di `naskah/tambahan/`, dan `NASKAH-TAMBAHAN.md` diperbarui. Rujukan baru JR-36, JR-37, dan JR-38 dipra-periksa (KT-B7). Perubahan dari Plan: JR-36 mendapat Pasal 85 ayat (1), dan K-33 mendapat tambahan JR-13. Aset baru K-32 dan K-33 belum ada, jadi set tokoh keduanya memakai nama kunci usulan (`obj_prasasti`, `npc_penjual_bawah_diam`, dan `obj_kandang_kukang`) yang diganti nama berkas Sesi C sebelum semai. UU Cagar Budaya dan UU Perlindungan Anak masuk daftar "RUU yang sedang dibahas". K-34 lolos `periksaKejadian` (aturan validasi konsol) tanpa galat dan tanpa peringatan. K-32 dan K-33 juga lolos bila kunci usulannya dihitung Disetujui; dengan daftar kunci sekarang, keduanya hanya mendapat galat `SET_TOKOH_TIDAK_ADA` untuk kunci itu. Ketiga naskah terbaca sama oleh parser uji `naskah-cocok`. Menunggu "Setuju: naskah tambahan Z6". Kode, naskah K-01 sampai K-16, `NASKAH.md`, dan bank awal tidak diubah |
| 22 Nov 2026 | Naskah tambahan, giliran 6 disetujui | Pemilik proyek membalas "Setuju: naskah tambahan Z6": K-32, K-33, dan K-34 disetujui, termasuk teks final JR-36 sampai JR-38, tambahan JR-13 di K-33, nama kunci usulan untuk aset baru K-32 dan K-33, serta UU Cagar Budaya dan UU Perlindungan Anak di daftar "RUU yang sedang dibahas" |
| 22 Nov 2026 | Naskah tambahan, giliran 7 (Z7) | K-35 "Pengumuman yang tak terdengar" (peninjauan khusus disabilitas), K-36 "Adik belum punya akta lahir", dan K-37 "Asap rokok di puskesmas" ditulis di `naskah/tambahan/`, dan `NASKAH-TAMBAHAN.md` diperbarui. Rujukan baru JR-39, JR-40, dan JR-41 dipra-periksa (KT-B7). Perubahan dari Plan: JR-39 mendapat Pasal 105 ayat (1). Keputusan yang diserahkan Plan ke giliran ini: K-35 memakai sebutan "Tuli" dengan huruf T besar, dan Permintaan A-15 diusulkan agar kata itu tidak memicu peringatan huruf kapital. Ayat larangan merokok yang ditunggu catatan Plan ternyata tidak ada sebagai ayat tersendiri di UU 17/2023, jadi JR-41 tetap Pasal 151 ayat (1). Semua tokoh memakai aset Disetujui, tanpa tokoh kembar di Z7. K-36 dan K-37 lolos `periksaKejadian` tanpa galat dan tanpa peringatan; K-35 tanpa galat, dengan satu peringatan `KAPITAL_TENGAH` untuk "Tuli". Ketiga naskah terbaca sama oleh parser uji `naskah-cocok`. Menunggu "Setuju: naskah tambahan Z7". Kode, naskah K-01 sampai K-16, `NASKAH.md`, dan bank awal tidak diubah |
| 22 Nov 2026 | Naskah tambahan, giliran 7 disetujui | Pemilik proyek membalas "Setuju: naskah tambahan Z7": K-35, K-36, dan K-37 disetujui, termasuk sebutan "Tuli" di K-35 dan teks final JR-39 sampai JR-41. Permintaan A-15 menjadi Diajukan |
| 22 Nov 2026 | Naskah tambahan, giliran 8 (Z8) | K-38 "Tantangan berbahaya demi video" dan K-40 "Umur palsu di media sosial" (keduanya dengan peninjauan khusus keselamatan anak), serta K-39 "Hadiah kuota minta data", ditulis di `naskah/tambahan/`, dan `NASKAH-TAMBAHAN.md` diperbarui. Rujukan baru JR-42 dan JR-43 dipra-periksa (KT-B7). Perubahan dari Plan: JR-43 mendapat ayat (1) dan ayat (4). Penilaian ulang yang diminta Plan untuk K-40: kewajiban di kartu dampak adalah kewajiban penyelenggara layanan digital melindungi anak, bukan kewajiban anak, jadi Langkah 1 menanyakan kewajiban di balik batas umur; angka batas umur tidak disebut. UU 27/2022 masuk daftar "RUU yang sedang dibahas". Semua tokoh memakai aset Disetujui, tanpa tokoh kembar di Z8. Ketiga naskah lolos `periksaKejadian` tanpa galat dan tanpa peringatan, dan terbaca sama oleh parser uji `naskah-cocok`. Dengan giliran ini ke-24 naskah tambahan sudah ditulis, dan posisi pilihan benar serta tepat terbagi rata. Menunggu "Setuju: naskah tambahan Z8". Kode, naskah K-01 sampai K-16, `NASKAH.md`, dan bank awal tidak diubah |
| 22 Nov 2026 | Naskah tambahan, giliran 8 disetujui | Pemilik proyek membalas "Setuju: naskah tambahan Z8": K-38, K-39, dan K-40 disetujui, termasuk teks final JR-42 dan JR-43 serta UU 27/2022 di daftar "RUU yang sedang dibahas". Ke-24 naskah tambahan selesai |
| 22 Nov 2026 | Plan semai tambahan | Entri "Plan semai tambahan (lanjutan JS-05)" ditulis sesuai KT-B10. Prototipe bank tambahan dari ke-24 naskah diperiksa dengan aturan konsol dan disemai di SQLite di luar repositori (tujuh hasil percobaan). Usulan KT-B15 sampai KT-B19, serta Permintaan A-16 dan A-17 yang diajukan bila Plan disetujui. `tambahan/NASKAH-TAMBAHAN.md` mencatat ke-24 naskah disetujui. Menunggu "Setuju: semai tambahan". Hanya berkas di `naskah/` yang diubah |
| 22 Nov 2026 | Gerbang 1 semai tambahan | Pemilik proyek membalas "Setuju: semai tambahan": semua saran (a) berlaku (KT-B15 sampai KT-B19), termasuk batas berkas untuk Specify, Build, dan Test. Permintaan A-16 dan A-17 diajukan |
| 22 Nov 2026 | Specify semai tambahan | Spesifikasi `specs/JS-05-semai-tambahan.md` ditulis: P-1 sampai P-24, empat DRAF (D-1 teks paket, D-2 catatan versi, D-3 urutan pilihan menurut naskah, D-4 pesan semai), dan AC-1 sampai AC-13. Syarat sebelum Build diserahkan: A-15, aset K-32 dan K-33 beserta A-17, dan kunci final di naskah. Menunggu "Spesifikasi disetujui: semai tambahan". Kode belum diubah |
| 22 Nov 2026 | Gerbang 2 semai tambahan | Pemilik proyek membalas "Spesifikasi disetujui: semai tambahan": D-1 sampai D-4 diterima tanpa perubahan. Build dimulai |
| 22 Nov 2026 | Build semai tambahan; Revisi 1 spesifikasi | Kode Build dibuat di salinan kerja Sesi B: `bank-tambahan-1.json`, semai tambahan di `semai.mjs`, `naskah-urai.ts` yang diperluas, serta uji `naskah-tambahan-cocok` dan `bank-tambahan`. `content:check:jejak`: 384 lulus, 2 gagal. `test:jejak`: 1.222 lulus, 2 gagal. Kedua kegagalan itu memang menunggu syarat: AC-3 menunggu A-15, aset K-32 dan K-33, serta A-17, dan P-24 menunggu kunci final di naskah. `build:jejak` berhasil, dan semai lokal sungguhan dengan wrangler 4.92.0 sesuai AC-11. `test:jejak:server` gagal di 3 dari 61 uji, karena server uji lokal (`server-lokal.mjs`) menyemai D1-nya dengan `semai.mjs`, sehingga ikut mendapat kejadian tambahan. Karena itu kembali ke Specify (AGENTS 4.4). Revisi 1 menambah variabel `JEJAK_SEMAI_TANPA_TAMBAHAN` (P-17a, D-5, AC-14) dan Permintaan A-18. Dengan variabel itu di lingkungan, ke-61 uji server lulus. Temuan kedua: A-15 perlu mengubah angka nama diri di `bank-aturan.test.ts` dari 15 menjadi 16 di commit yang sama. Menunggu "Spesifikasi disetujui: semai tambahan" untuk Revisi 1. ZIP ini hanya berisi spesifikasi dan `STATUS.md`; ZIP Build ditahan (KT-B15a) |
| 22 Nov 2026 | Revisi 1 semai tambahan disetujui | Pemilik proyek membalas "Spesifikasi disetujui: semai tambahan" untuk Revisi 1: KT-B20 dijawab a (variabel `JEJAK_SEMAI_TANPA_TAMBAHAN`), serta D-5 dan AC-14 diterima. Permintaan A-18 menjadi Diajukan. Build berlanjut; ZIP Build menunggu A-15 (beserta angka 16), aset K-32 dan K-33 beserta A-17, A-18, dan kunci final di naskah |
| 23 Nov 2026 | Aset K-32 dan K-33; kunci final (P-24) | Pemilik proyek meneruskan pesan Sesi C beserta ZIP `main` terbaru. Prasasti (O-52, `obj_prasasti`, prasasti dan papan keterangan dalam satu gambar, dengan lapisan atas `obj_prasasti_atas`), kandang kukang (O-53, `obj_kandang_kukang`), dan penjual (N-21, `npc_penjual_bawah_diam`) Disetujui 22 Nov 2026 di `CREDITS.md`. Ketiga kunci, yang sama dengan kunci usulan, ada di `KUNCI_ASET_DISETUJUI` dan manifest. A-17 diterapkan Sesi C atas permintaan pemilik proyek, dan pedagang kedua K-26 tidak dibuat. Kunci final dicatat di naskah (P-24): tanda *(usulan)* dan kalimat penjelasnya dihapus dari `NASKAH-TAMBAHAN.md`, dan catatan K-32 serta K-33 diperbarui. Teks yang tampil bagi pemain tidak berubah, dan `bank-tambahan-1.json` yang dibuat ulang dari naskah sama persis. Build diperiksa ulang di atas `main` terbaru, yang sudah memuat JS-13 dan JS-14. `content:check:jejak`: 385 lulus, 1 gagal. `test:jejak`: 1.298 lulus, 1 gagal. Kegagalan itu hanya peringatan "Tuli", yang menunggu A-15. Tanpa A-18, `test:jejak:server` gagal di 2 dari 65 uji. Dengan A-15 (beserta angka 16) dan A-18 disimulasikan, keempat perintah resmi lulus: 386, 1.299, dan 65 uji, dan `build:jejak` berhasil. ZIP Build tinggal menunggu A-15 dan A-18. ZIP ini hanya berisi berkas di `docs/` |
| 23 Nov 2026 | Permintaan A-14, A-15, A-16, dan A-18 diterapkan | Sesi A menerapkan keempatnya atas permintaan pemilik proyek (commit `38985d0`; `PLAN.md`, "Permintaan Sesi B A-14 sampai A-18"). A-14: peringatan zona padat di penyusun paket konsol, lebih awal dari JS-16. A-15: "Tuli" di `NAMA_DIRI`, beserta angka 16 di `bank-aturan.test.ts`. A-16: catatan semai tambahan di Architecture 10.6 dan bagian 3, serta baris Sesi B di pembagian kerja. A-18: `JEJAK_SEMAI_TANPA_TAMBAHAN` di `server-lokal.mjs`, dengan uji penjaganya di `kerangka.test.ts`. Dengan itu keempat syarat KT-B15a terpenuhi |
| 23 Nov 2026 | Build dan Test semai tambahan | Diuji di atas ZIP `main` commit `38985d0`, tanpa simulasi. `content:check:jejak`: 12 berkas, 386 uji lulus. `test:jejak`: 80 berkas, 1.306 uji lulus. `test:jejak:server`: 11 berkas, 65 uji lulus. `build:jejak` berhasil, dan ESLint serta `tsc --noEmit` bersih. Semai lokal sungguhan dengan wrangler 4.92.0 sesuai AC-11 dan AC-14, dan `--sql` sama persis dengan `main`. Ketiga paket tidak memicu peringatan zona padat A-14. Keputusan Lulus ([laporan](../tests/JS-05-semai-tambahan-hasil.md)); AC-12 diperiksa pemilik proyek sesudah push. ZIP `JS-05-semai-tambahan.zip` diserahkan |
| 23 Nov 2026 | Semai tambahan Selesai | Pemilik proyek mem-commit dan push `JS-05-semai-tambahan.zip`, memeriksa AC-12, lalu membalas "Diterima: semai tambahan". Artinya "Jejak: uji" hijau, K-17 sampai K-40 ada di konsol uji dengan status Siap tinjau, JR-24 sampai JR-43 belum diverifikasi, dan Paket lanjutan 24 serta Paket lengkap 40 ada. Laporan uji dan spesifikasi mencatat AC-12 lulus |
| 13 Des 2026 | Plan PB-2 | Atas permintaan pemilik proyek, entri "Plan PB-2 (K-41 sampai K-56, variasi cara menjawab)" ditulis dari salinan `main` commit `4523af8`: pembagian 16 naskah per zona dan bentuk, tokoh, 12 rujukan lama dan 14 rujukan baru JR-44 sampai JR-57 (berstatus belum, perlu verifikasi), format naskah per bentuk, urutan giliran PB-2a sampai PB-2d, susunan "Paket variasi 8", usulan KT-B21 sampai KT-B30, dan Permintaan A-19 yang diajukan bila Plan disetujui. Pemeriksaan: `content:check:jejak` 13 berkas, 401 uji lulus; nomor pasal rujukan baru dicari di sumber resmi dan sekunder (satu koreksi: kewajiban masyarakat di UU 43/2007 ada di Pasal 6, bukan Pasal 8). Temuan yang perlu dijawab: kejadian percobaan AC-19 JS-27 di konsol uji mungkin sudah memakai kode K-41 ke atas (usulan 8). Menunggu "Setuju: PB-2". Hanya `naskah/STATUS.md` yang diubah |
| 13 Des 2026 | Plan PB-2 disetujui | Pemilik proyek membalas "Setuju: PB-2": semua saran (a) di usulan 1 sampai 11 (KT-B21 sampai KT-B30 dan Permintaan A-19). Hasil pemeriksaan konsol uji (usulan 8) belum dikirim. Keputusannya dicatat di "Keputusan Plan PB-2 (13 Desember 2026)" |
| 13 Des 2026 | Naskah PB-2a | K-41 "Pajak dan jalan gang" (Benar atau salah, Salah), K-42 "Mengobrol saat lagu kebangsaan" (Pilih kalimat), K-43 "Bangku halte untuk siapa?" (Siapa yang benar?), K-44 "Uang palsu dari pembeli" (Pilih kalimat), K-45 "Siapa yang menjaga kampung?" (Benar atau salah, Benar), dan K-46 "Malu bertanya soal obat" (Siapa yang benar?) ditulis di `naskah/tambahan/`, beserta `tambahan/NASKAH-TAMBAHAN-2.md`. Rujukan baru JR-44 sampai JR-49 dipra-periksa (KT-B7); JR-49 dipersempit menjadi "Pasal 277 huruf b", dan judul K-44 diubah dari Plan. Keenam naskah lolos `periksaKejadian` tanpa galat dan tanpa peringatan; format "Siapa yang benar?" memakai tanda petik agar lolos `KAPITAL_TENGAH`. Tangkapan layar pratinjau (HP 610 × 343 dan laptop 1280 × 720) disimpan di `tambahan/pratinjau/`; tidak ada yang bergulir. Uji `naskah-tambahan-cocok` disesuaikan agar hanya menghitung K-17 sampai K-40; `content:check:jejak` 13 berkas, 401 uji lulus. Menunggu "Setuju: PB-2a" |
| 14 Des 2026 | Naskah PB-2a disetujui | Pemilik proyek membalas "Setuju: PB-2a": K-41 sampai K-46 disetujui, termasuk judul K-44, JR-49 yang dipersempit, format "Siapa yang benar?" dengan tanda petik, dan penyesuaian uji `naskah-tambahan-cocok`. Hasil pemeriksaan konsol uji (butir 30) belum dikirim |
| 14 Des 2026 | Naskah PB-2b | K-47 "Menyeberang lewat mana?" (Kelompokkan, Hak 2 dan Kewajiban 2), K-48 "Komunitas skateboard diusir" (Pilih beberapa, 2 benar), K-49 "Perpustakaan keliling" (Kelompokkan, Hak 1 dan Kewajiban 3), dan K-50 "Iuran JKN saat sehat" (Pilih beberapa, 3 benar) ditulis di `naskah/tambahan/`, dan `tambahan/NASKAH-TAMBAHAN-2.md` diperbarui. Rujukan baru JR-50 sampai JR-53 dipra-periksa (KT-B7); JR-50 kini terbaca di teks lengkap JDIH Kemenkeu, JR-51 bertambah "huruf e", dan JR-53 bertambah "ayat (4)". Beberapa kata di situasi berubah dari Plan ("dua minggu sekali", "ruang umum", tanpa "setiap bulan"); alasannya di catatan peninjauan tiap naskah. Keempat naskah lolos `periksaKejadian` tanpa galat dan tanpa peringatan. Tangkapan layar pratinjau disimpan di `tambahan/pratinjau/`, termasuk tampilan pernyataan kedua Kelompokkan di HP; tidak ada yang bergulir. Temuan tampilan (bukan isi naskah): di laptop, bingkai fokus tombol kelompok pertama sedikit menutupi teks pernyataan A (butir 33). `content:check:jejak` 13 berkas, 401 uji lulus. Menunggu "Setuju: PB-2b" |
| 14 Des 2026 | Naskah PB-2b disetujui | Pemilik proyek membalas "Setuju: PB-2b": K-47 sampai K-50 disetujui, termasuk tambahan huruf e di JR-51 dan ayat (4) di JR-53. Hasil pemeriksaan konsol uji (butir 30) dan keputusan temuan tampilan (butir 33) belum dikirim |
| 14 Des 2026 | Naskah PB-2c | K-51 "Simulasi gempa di sekolah" (Urutkan), K-52 "Lapak sayur yang jujur" (Pasangkan), K-53 "Pertama kali ke TPS" (Urutkan), dan K-54 "Video tugas di warung" (Pasangkan) ditulis di `naskah/tambahan/`, dan `tambahan/NASKAH-TAMBAHAN-2.md` diperbarui. Urutan langkah K-51 dicocokkan dengan panduan gempa BNPB dan panduan sekolah, dan K-53 dengan bahan KPU; larangan memotret surat suara hanya menjadi latar. Rujukan baru JR-54 dan JR-55 dipra-periksa (KT-B7); teksnya sama dengan Plan. K-54 mendapat tambahan JR-04 untuk kewajiban di kartu dampak, dan beberapa butir berubah kata dari Plan (alasannya di catatan peninjauan tiap naskah). Keempat naskah lolos `periksaKejadian` tanpa galat dan tanpa peringatan, termasuk `KATA_SAMA`. Tangkapan layar pratinjau disimpan di `tambahan/pratinjau/`, termasuk tampilan sesudah dua langkah atau dua pasangan; tidak ada yang bergulir. `content:check:jejak` 13 berkas, 401 uji lulus. Menunggu "Setuju: PB-2c" |
| 14 Des 2026 | Naskah PB-2c disetujui | Pemilik proyek membalas "Setuju: PB-2c": K-51 sampai K-54 disetujui, termasuk tambahan JR-04 di K-54. Hasil pemeriksaan konsol uji (butir 30) dan keputusan temuan tampilan (butir 33) belum dikirim |
| 14 Des 2026 | Naskah PB-2d | K-55 "Antre di keran umum" dan K-56 "Ajakan judi daring" (keduanya Susun kata, satu susunan benar) ditulis di `naskah/tambahan/`, dan `tambahan/NASKAH-TAMBAHAN-2.md` diperbarui. K-56 melewati peninjauan khusus keselamatan anak (tanpa nama situs, aplikasi, cara bermain, atau angka). Rujukan baru JR-56 dan JR-57 dipra-periksa (KT-B7); teksnya sama dengan Plan. Kepingan terakhir K-55 menjadi "pokok" (bukan "sehari-hari") agar hanya ada satu susunan benar, dan umpan balik Susun kata tidak diawali "Tepat." karena judul umpan balik sudah menulisnya. Keenam belas naskah PB-2 lolos `periksaKejadian` tanpa galat dan tanpa peringatan, dan lolos skema isi kejadian konsol (`skemaIsiKejadian`). Posisi pilihan tepat Langkah 2 akhirnya 2a×5, 2b×5, 2c×6, sesuai Plan. Tangkapan layar pratinjau disimpan di `tambahan/pratinjau/`; tidak ada yang bergulir. `content:check:jejak` 13 berkas, 401 uji lulus. Menunggu "Setuju: PB-2d" |
| 14 Des 2026 | Naskah PB-2d disetujui | Pemilik proyek membalas "Setuju: PB-2d": K-55 dan K-56 disetujui, termasuk peninjauan khusus K-56. Ke-16 naskah PB-2 kini disetujui. Hasil pemeriksaan konsol uji (butir 30) dan keputusan temuan tampilan (butir 33) belum dikirim |
| 14 Des 2026 | Specify semai tambahan kedua | `specs/JS-05-semai-tambahan-2.md` ditulis (KT-B29a): `bank-tambahan-2.json` dengan 14 rujukan, 16 kejadian, dan "Paket variasi 8"; daftar bank tambahan berurutan di `semai.mjs` dengan penanda `semai_tambahan_2`, yang mensyaratkan bank awal dan tambahan pertama; SQL bank lama tetap sama byte demi byte; dan `JEJAK_SEMAI_TANPA_TAMBAHAN=1` melewati kedua bank tambahan, jadi tidak ada Permintaan baru untuk Sesi A. DRAF D-1 sampai D-4 dan keputusan KT-B31 (kode di konsol uji) menunggu pemilik proyek. Status K-55 dan K-56 di `NASKAH-TAMBAHAN-2.md` menjadi Disetujui, dan catatan RUU diperbarui dari Prolegnas Prioritas 2027 |
| 14 Des 2026 | Spesifikasi semai tambahan kedua disetujui | Pemilik proyek membalas "Spesifikasi disetujui: semai tambahan kedua" dengan KT-B31 a, lalu melaporkan hasil pemeriksaan konsol: konsol uji dan konsol produksi sama-sama berisi 40 kejadian (kode terbesar K-40) dan 43 rujukan (id terbesar JR-43). Nomor K-41 sampai K-56 dan JR-44 sampai JR-57 dipakai tanpa digeser |
| 14 Des 2026 | Build dan Test semai tambahan kedua | `server/jejak-setara/seed/bank-tambahan-2.json` (14 rujukan, 16 kejadian, "Paket variasi 8"), `semai.mjs` dengan daftar bank tambahan, pembantu `naskah-urai.ts` untuk ketujuh bentuk, serta uji baru `naskah-tambahan-2-cocok` (57 uji) dan `bank-tambahan-2` (48 uji). SQL bank awal dan bank tambahan pertama tetap sama byte demi byte (SHA-256). `content:check:jejak` 15 berkas, 506 uji; `test:jejak` 101 berkas, 1.722 uji; `test:jejak:server` 19 berkas, 86 uji; `build:jejak` berhasil; semai lokal sungguhan dengan wrangler 4.92.0 lulus. Keputusan Lulus; menunggu push dan "Diterima: semai tambahan kedua" |
| 15 Des 2026 | Semai tambahan kedua diterima | Pemilik proyek mem-push Build sebagai commit `81f03b6`, menjalankan daftar periksa manual AC-12 (alur kerja "Jejak: uji" hijau dan isi konsol uji sesuai), lalu membalas "Diterima: semai tambahan kedua". Sesi B memastikan kedelapan berkas di commit itu sama persis dengan berkas Build. AC-1 sampai AC-13 lulus; spesifikasi berstatus Selesai. PB-2 selesai di sisi Sesi B |
| 17 Des 2026 | Rilis v1.3 (laporan Sesi A, diteruskan pemilik proyek) | Rilis v1.3 terpasang di produksi, dan semai tambahan kedua berjalan bersamanya (`/api/sehat`: protokol 6, tambahan 2). Lingkungan uji: JR-44 sampai JR-57 diverifikasi dan K-41 sampai K-56 terbit (latihan cara a). Produksi: verifikasi dan penerbitan masih berjalan. Lingkungan uji juga berisi kejadian percobaan buatan konsol, satu per bentuk, dari pemeriksaan "Sebelum rilis"; kodenya tidak tercatat dan kemungkinan K-57 ke atas. Butir 33 selesai lewat Tambahan T-2 JS-27 (commit `8da1690`), dan Permintaan A-19 diterapkan Sesi A (commit `dafaa2c`). Sesi B memeriksa kedua commit itu di `main` commit `40e789a` |
| 18 Des 2026 | Plan PB-3 | Atas permintaan pemilik proyek, entri "Plan PB-3 (Paket variasi 40)" ditulis dalam mode folder lokal (folder di commit `1a1277a`, bersih): susunan paket lima kejadian per bentuk dan per zona (K-41 sampai K-56 dipakai ulang, ditambah Pilih satu K-01, K-07, K-09, K-14, dan K-16), 19 naskah baru dengan nomor sementara K-57 sampai K-75, 16 rujukan baru dengan nomor sementara JR-58 sampai JR-73 (berstatus belum, perlu verifikasi) dan 11 rujukan lama, perbandingan Benar atau salah dan "Siapa yang benar?", giliran PB-3a sampai PB-3d, kecocokan paket dengan lama ronde dan latihan, dan rencana semai tambahan ketiga, sebagai usulan KT-B32 sampai KT-B41 dengan Permintaan A-20 bila disetujui. Pemeriksaan: `content:check:jejak` 15 berkas, 506 uji lulus (salinan `main` yang sama); nomor pasal rujukan baru dicari di sumber resmi dan sekunder. Temuan: konsol uji kemungkinan sudah memuat kejadian percobaan K-57 ke atas dari langkah 3 "Sebelum rilis" v1.3, jadi nomor tetap menunggu pemeriksaan kedua konsol (usulan 9); tema pantai dengan rujukan UU pesisir ditinggalkan karena sulit diverifikasi. Menunggu "Setuju: PB-3". Hanya `naskah/STATUS.md` yang diubah |
| 18 Des 2026 | Plan PB-3 disetujui | Pemilik proyek membalas "Setuju: PB-3": semua saran (a) di usulan 1 sampai 10 (KT-B32 sampai KT-B41). Hasil pemeriksaan kode di kedua konsol (usulan 9) belum dikirim, jadi nomor naskah dan rujukan tetap sementara. Keputusannya dicatat di "Keputusan Plan PB-3 (18 Desember 2026)" |
| 18 Des 2026 | Naskah PB-3a | K-57 "Tetangga baru dari luar kota" (Urutkan), K-58 "Asap sampah di ujung gang" (Pilih beberapa, 3 benar), K-59 "Pesan di HP teman" ("Siapa yang benar?", jawaban di B), K-60 "Jam kosong yang gaduh" (Kelompokkan, Hak 3 dan Kewajiban 1), dan K-61 "Bela negara bukan cuma tentara" (Susun kata, satu susunan benar) ditulis di `naskah/tambahan/` dalam mode folder lokal, beserta berkas baru `tambahan/NASKAH-TAMBAHAN-3.md`. Rujukan baru JR-58 sampai JR-61 dipra-periksa (KT-B7); JR-58 bertambah "Pasal 2 huruf a" dan tidak memakai "sebagaimana telah diubah". Urutan K-57 dicocokkan dengan Pasal 15 UU 23/2006. Kelima naskah lolos `periksaKejadian` dan `skemaIsiKejadian` tanpa galat dan tanpa peringatan. Tangkapan layar pratinjau (HP 610 × 343 dan laptop 1280 × 720) disimpan di `tambahan/pratinjau/`; tidak ada yang bergulir, dan setiap jawaban benar mendapat 40 poin. Uji `naskah-tambahan-2-cocok` disesuaikan agar hanya menghitung K-41 sampai K-56 (hasil percobaan 5 Plan PB-3); `content:check:jejak` 15 berkas, 506 uji lulus. Menunggu "Setuju: PB-3a" |
| 18 Des 2026 | PB-3a disetujui | Pemilik proyek membalas "Setuju: PB-3a": K-57 sampai K-61 diterima tanpa revisi. Hasil pemeriksaan kode di kedua konsol (usulan 9) belum dikirim |
| 18 Des 2026 | Naskah PB-3b | K-62 "Sirene di perempatan" (Urutkan, Pasal 134 UU LLAJ), K-63 "Bersepeda melawan arus" (Pilih kalimat, benar di kalimat ke-1), K-64 "Halte dipakai parkir motor" (Pasangkan), K-65 "Upah kuli angkut dipotong" (Susun kata, dua susunan benar), dan K-66 "Susu kotak lewat tanggal" (Pilih beberapa, 2 benar) ditulis di `naskah/tambahan/`, dan `tambahan/NASKAH-TAMBAHAN-3.md` diperbarui. Rujukan baru JR-62 sampai JR-66 dipra-periksa (KT-B7): Pasal 134, Pasal 62 ayat (2), Pasal 105, Pasal 28 ayat (2), dan Pasal 45 ayat (1) UU LLAJ serta Pasal 4 huruf a dan Pasal 7 huruf d UU 8/1999 dibaca di salinan teks JDIH Kemenkeu. Perubahan dari Plan: JR-66 menjadi "Pasal 4 huruf a dan Pasal 7 huruf d" (Pasal 8 ayat (1) huruf g tidak cocok karena tanggal kedaluwarsa tercantum); butir kiri K-64 "kakek" diganti "pejalan kaki" dengan pasangan "trotoar" agar pasangannya hanya satu. Kelima naskah lolos `periksaKejadian` dan `skemaIsiKejadian` tanpa galat dan tanpa peringatan. Tangkapan layar pratinjau disimpan di `tambahan/pratinjau/`; tidak ada yang bergulir, dan setiap jawaban benar mendapat 40 poin. `content:check:jejak` 15 berkas, 506 uji lulus. Tidak ada berkas lama di luar `naskah/` yang diubah. Menunggu "Setuju: PB-3b" |
| 18 Des 2026 | PB-3b disetujui | Pemilik proyek membalas "Setuju: PB-3b": K-62 sampai K-66 diterima tanpa revisi, termasuk perubahan JR-66 dan butir K-64. Hasil pemeriksaan kode di kedua konsol (usulan 9) belum dikirim |
| 18 Des 2026 | Naskah PB-3c | K-67 "Penyuluhan hukum di bale" (Pasangkan polisi, jaksa, hakim), K-68 "Kerja bakti dan rapat desa" (Kelompokkan 2 dan 2, Pasal 68 UU Desa), K-69 "Karang untuk oleh-oleh" (Pilih kalimat, benar di kalimat ke-2, rujukan lama), K-70 "Air sungai berbau" (Pasangkan hak lingkungan), dan K-71 "Ikan disetrum di sungai" (Susun kata, peninjauan khusus keselamatan anak) ditulis di `naskah/tambahan/`, dan `tambahan/NASKAH-TAMBAHAN-3.md` diperbarui. Rujukan baru JR-67 sampai JR-71 dipra-periksa (KT-B7). Perubahan dari Plan: JR-67 dan JR-71 tanpa "sebagaimana telah diubah" (UU 11/2021 tidak mengubah Pasal 30 UU Kejaksaan; Pasal 8 UU Perikanan tidak diubah UU 45/2009 maupun UU 6/2023); JR-22 ditambahkan ke K-70 dan JR-13 ke K-71. Pasal 68 UU Desa tidak termasuk pasal yang diubah UU 3/2024 (salinan BPK). RUU Perubahan Kedua UU Kejaksaan sudah dicabut dari Prolegnas Prioritas 2026. Kelima naskah lolos `periksaKejadian` dan `skemaIsiKejadian` tanpa galat dan tanpa peringatan. Tangkapan layar pratinjau disimpan di `tambahan/pratinjau/`; tidak ada yang bergulir, dan setiap jawaban benar mendapat 40 poin. `content:check:jejak` 15 berkas, 506 uji lulus. Tidak ada berkas lama di luar `naskah/` yang diubah. Menunggu "Setuju: PB-3c" |
| 18 Des 2026 | PB-3c disetujui | Pemilik proyek membalas "Setuju: PB-3c": K-67 sampai K-71 diterima tanpa revisi, termasuk peninjauan khusus keselamatan anak di K-71. Hasil pemeriksaan kode di kedua konsol (usulan 9) belum dikirim |
| 18 Des 2026 | Naskah PB-3d | K-72 "Mengurus surat di kantor desa" (Kelompokkan berlabel Warga dan Petugas, 2 dan 2), K-73 "Meminta rincian dana desa" (Urutkan langkah meminta informasi publik), K-74 "Akun palsu atas nama guru" (Pilih kalimat, benar di kalimat ke-1), dan K-75 "Petisi daring untuk taman" (Pilih beberapa, 2 benar) ditulis di `naskah/tambahan/`, dan `tambahan/NASKAH-TAMBAHAN-3.md` diperbarui dengan rangkuman Paket variasi 40. Rujukan baru JR-72 dan JR-73 dipra-periksa (KT-B7). Perubahan dari Plan: huruf dan ayat JR-72 dan JR-73 disesuaikan dengan pernyataan final (Pasal 15 huruf f dan i, Pasal 19 huruf a dan b; Pasal 35 ayat (1) menggantikan Pasal 36); situasi K-74 tidak lagi memuat unggahan yang membuat guru ditertawakan, agar hanya satu kalimat yang benar. Keempat naskah lolos `periksaKejadian` dan `skemaIsiKejadian` tanpa galat dan tanpa peringatan; langkah ke-4 K-73 tidak menulis nama "Komisi Informasi" agar tidak memicu `KAPITAL_TENGAH`. Umpan balik langkah 1 K-73 dipendekkan karena versi pertama membuat tampilan umpan balik di HP bergulir 15 px; sesudahnya tidak ada yang bergulir, dan setiap jawaban benar mendapat 40 poin. `content:check:jejak` 15 berkas, 506 uji lulus. Tidak ada berkas lama di luar `naskah/` yang diubah. Menunggu "Setuju: PB-3d" |
| 18 Des 2026 | PB-3d disetujui | Pemilik proyek membalas "Setuju: PB-3d": K-72 sampai K-75 diterima tanpa revisi, sehingga ke-19 naskah baru Paket variasi 40 selesai. Spesifikasi semai tambahan ketiga belum ditulis, karena hasil pemeriksaan kode di kedua konsol (usulan 9) belum dikirim; Sesi B memintanya lagi. Hanya `naskah/STATUS.md` dan tabel status di `tambahan/NASKAH-TAMBAHAN-3.md` yang diubah |
| 18 Des 2026 | Hasil KT-B40 | Pemilik proyek mengirim hasil pemeriksaan: kode kejadian terbesar K-56, id rujukan terbesar JR-57, dan belum ada "Paket variasi 40", di konsol uji dan konsol produksi (dikonfirmasi "kedua konsol sama"). Nomor tidak digeser. Catatan "nomor sementara" di `tambahan/NASKAH-TAMBAHAN-3.md` diganti "nomor tetap" |
| 18 Des 2026 | Spesifikasi semai tambahan ketiga | `specs/JS-05-semai-tambahan-3.md` ditulis dalam mode folder lokal, mengikuti pola semai tambahan kedua: `bank-tambahan-3.json` (16 rujukan, 19 kejadian, "Paket variasi 40"), entri ketiga `DAFTAR_TAMBAHAN` dengan penanda `semai_tambahan_3` yang mensyaratkan ketiga penanda lama, kolom status baru `sebelum_2` dan pesan "tambahan kedua belum" (D-5), dua uji baru, pembaca baru di `naskah-urai.ts`, dan satu penyesuaian uji daftar bank tambahan di `bank-tambahan-2.test.ts` (P-23), karena uji itu membandingkan seluruh daftar dengan tepat dua entri. SHA-256 SQL dan kueri status ketiga bank lama dicatat dari `main` commit `b5aec20` ("Catatan acuan"). Permintaan A-20 diajukan. Menunggu "Spesifikasi disetujui: semai tambahan ketiga" |
| 18 Des 2026 | Spesifikasi disetujui | Pemilik proyek membalas "Spesifikasi disetujui: semai tambahan ketiga": D-1 sampai D-5 dan penyesuaian satu uji lama (P-23) diterima tanpa perubahan |
| 18 Des 2026 | Build dan Test semai tambahan ketiga | Dalam mode folder lokal, di atas `main` commit `1db80ad` (sama dengan folder pemilik proyek). Dibuat: `server/jejak-setara/seed/bank-tambahan-3.json` (16 rujukan, 19 kejadian, "Paket variasi 40"), `naskah-tambahan-3-cocok.test.ts` (67 uji), `bank-tambahan-3.test.ts` (50 uji), dan laporan `tests/JS-05-semai-tambahan-3-hasil.md`. Diubah: `scripts/jejak-setara/semai.mjs` (entri ketiga, kolom `sebelum_2`, pesan "tambahan kedua belum"), `naskah-urai.ts` (pembaca bank dan naskah ketiga), `bank-tambahan-2.test.ts` (satu uji, P-23), spesifikasi (status dan catatan Build), dan berkas ini. SQL dan kueri status ketiga bank lama tetap sama byte demi byte. Pemeriksaan: `content:check:jejak` 17 berkas, 623 uji; `test:jejak` 107 berkas, 1.897 uji; `test:jejak:server` 20 berkas, 90 uji; `build:jejak`, ESLint, dan `tsc` bersih; semai lokal sungguhan dengan wrangler lulus. Keputusan: Lulus, AC-12 menunggu push. Tidak ada rujukan yang ditandai terverifikasi. Menunggu "Diterima: semai tambahan ketiga" |
| 18 Des 2026 | Semai tambahan ketiga diterima | Pemilik proyek mem-push Build sebagai commit `64cbcaa`, menjalankan daftar periksa manual AC-12, lalu membalas "Diterima: semai tambahan ketiga". Sesi B memeriksa dengan `git log` dan `git status` (hanya baca): folder bersih dan sama dengan `origin/main`, dan kesembilan berkas di commit itu sama persis dengan berkas Build. AC-12 lulus; semai tambahan ketiga Selesai. Hanya `naskah/STATUS.md`, spesifikasi, dan laporan uji yang diubah |
| 18 Des 2026 | v1.4 di produksi tanpa semai ketiga | Pemilik proyek mengirim isi `/api/sehat` produksi: `{"ok":true,"protokol":6,"tambahan":3,"lingkungan":"produksi"}`. Artinya v1.4 sudah terpasang (tambahan protokol 3 berasal dari JS-28), tetapi "Jejak: produksi" v1.4 berjalan sebelum `bank-tambahan-3.json` ada di `main`, jadi "Paket variasi 40" baru ada di lingkungan uji. Semai tambahan ketiga masuk produksi lewat rilis berikutnya: Permintaan A-20 butir 2 kini memerlukan catatan rilis baru (butir 49). Status `rilis/v1.4.md` ("menunggu Jejak: produksi") diperbarui Sesi A, bukan Sesi B. Hanya `naskah/STATUS.md` yang diubah |

## Plan PB-3 (Paket variasi 40)

Entri Plan untuk permintaan pemilik proyek (18 Desember 2026): satu paket baru, "Paket variasi 40", berisi 40 kejadian dengan delapan cara menjawab, untuk ruang kelas dan latihan sendiri (templat AGENTS 12.1). Plan ini hanya mengubah `naskah/STATUS.md`. Naskah, semai, spesifikasi, dan laporan baru dibuat sesudah pemilik proyek membalas "Setuju: PB-3".

**Nomor sementara.** Kode K-57 sampai K-75 dan nomor JR-58 sampai JR-73 di entri ini masih sementara. Kemungkinan besar konsol uji sudah memuat kejadian percobaan berkode K-57 ke atas (hasil percobaan 6), jadi nomor tetapnya baru ditentukan dari jawaban usulan 9, sebelum PB-3a ditulis. Bila nomor bergeser, semua kode di entri ini bergeser sama besar.

Semua rujukan baru berstatus **belum** dan bercatatan **perlu verifikasi**. Nomor pasalnya sudah dicari di sumber saat Plan ini disusun (hasil percobaan 7), tetapi itu baru pra-pemeriksaan. Bunyi lengkapnya dibaca lagi di giliran masing-masing (KT-B7), dan tanda Terverifikasi hanya diberikan Peninjau di konsol sesudah mencocokkan dengan JDIH.

| | |
|---|---|
| Status | **Disetujui (18 Des 2026)**: "Setuju: PB-3", semua saran (a). Hasil pemeriksaan kode di kedua konsol (usulan 9) belum dikirim. Naskah PB-3a (K-57 sampai K-61) ditulis dan disetujui 18 Des 2026 ("Setuju: PB-3a"). Naskah PB-3b (K-62 sampai K-66) ditulis dan disetujui 18 Des 2026 ("Setuju: PB-3b"). Naskah PB-3c (K-67 sampai K-71) ditulis dan disetujui 18 Des 2026 ("Setuju: PB-3c"). Naskah PB-3d (K-72 sampai K-75) ditulis dan disetujui 18 Des 2026 ("Setuju: PB-3d"). Spesifikasi semai tambahan ketiga menunggu hasil usulan 9. Daftar dan status per kejadian ada di `tambahan/NASKAH-TAMBAHAN-3.md` |
| Memenuhi | Isi bank untuk JFR-15, JFR-16, dan JFR-45 dengan kedelapan bentuk Langkah 1 (JS-27), serta paket untuk JFR-46. Paket yang sama bisa dipilih untuk latihan sendiri (JFR-58 sampai JFR-62, JS-28) |
| Bergantung pada | v1.4 di `main` (commit `1a1277a`); semai bank awal, semai tambahan pertama, dan semai tambahan kedua (Selesai), karena paket memakai kejadian dan rujukan dari ketiganya; jawaban usulan 9 |
| Berkas yang dibuat atau diubah | Sekarang: `naskah/STATUS.md`. Sesudah disetujui, per giliran: `naskah/tambahan/K-57.md` sampai `K-75.md` (nomor sementara), berkas daftar baru `naskah/tambahan/NASKAH-TAMBAHAN-3.md`, tangkapan layar di `naskah/tambahan/pratinjau/`, dan `naskah/STATUS.md`. Di PB-3a juga satu saringan di uji `naskah-tambahan-2-cocok.test.ts` (hasil percobaan 5). Sesudah PB-3d: baru `server/jejak-setara/seed/bank-tambahan-3.json`, `specs/JS-05-semai-tambahan-3.md`, `tests/JS-05-semai-tambahan-3-hasil.md`, serta uji `naskah-tambahan-3-cocok.test.ts` dan `bank-tambahan-3.test.ts`; diubah `scripts/jejak-setara/semai.mjs` (satu entri baru di daftar bank tambahan) dan, bila perlu, pembantu uji `naskah-urai.ts`. `bank-awal.json`, `bank-tambahan-1.json`, `bank-tambahan-2.json`, keluaran SQL ketiganya, naskah K-01 sampai K-56, `NASKAH.md`, `NASKAH-TAMBAHAN.md`, dan `NASKAH-TAMBAHAN-2.md` tidak diubah |
| Migrasi D1 | Tidak ada |
| Pesan protokol baru atau berubah | Tidak ada. Paket memuat bentuk JS-27, jadi ruangnya memerlukan HP dengan `PROTOKOL_TAMBAHAN` 2 atau lebih, yang sudah berjalan di uji dan produksi sejak v1.3 |
| Aset yang dibutuhkan | Tidak ada aset baru (usulan 7) |
| Hasil percobaan risiko | Bagian "Hasil percobaan dan pemeriksaan" di bawah |
| Keputusan terbuka | KT-B32 sampai KT-B41 (usulan 1 sampai 10), ditambah Permintaan A-20 yang diajukan bila Plan disetujui. Pertanyaan untuk pemilik proyek di bagian "Yang perlu dijawab di gerbang ini" |
| Dependensi baru | Tidak ada |
| Risiko | Bagian "Risiko" di bawah |
| Ukuran | L: 19 naskah dalam empat giliran, 16 rujukan baru, dan semai tambahan ketiga dengan spesifikasi, Build, dan Test |

### Hasil percobaan dan pemeriksaan

Dikerjakan 18 Desember 2026. Folder repositori pemilik proyek diperiksa dengan perintah baca saja (`git log`: commit terakhir `1a1277a` "Rilis v1.4 disetujui"; `git status`: bersih). Uji dijalankan di salinan `main` commit `1a1277a` dari GitHub, di luar folder pemilik proyek.

1. **Titik awal hijau.** `install --frozen-lockfile` (Node 22.23.5, pnpm 11.25.0) lalu `content:check:jejak`: 15 berkas, 506 uji lulus. Angka ini menjadi pembanding di Test semai tambahan ketiga.
2. **Semua bentuk sudah diterima mesin.** Kedelapan bentuk berjalan sejak v1.3 (JS-27), dan latihan sendiri (JS-28, v1.4) memakai kejadian, bentuk, dan aturan skor yang sama. Tidak ada permintaan perubahan kode untuk Sesi A.
3. **Paket 40 kejadian.** Skema paket menerima sampai 64 kejadian (`BATAS_PESAN.kejadianMaks`), nama paling banyak 40 karakter, dan deskripsi paling banyak 160 karakter. Paket lintas bank dengan 40 kejadian sudah pernah disemai ("Paket lengkap 40", semai tambahan pertama). Nama "Paket variasi 40" belum dipakai paket lain.
4. **Peta.** Lima kejadian per zona. Ruang berbatas lebih dari 50 pemain memakai dua titik per kejadian, jadi 10 dari 12 titik per zona; latihan sendiri memakai satu titik. Keduanya di bawah batas peringatan zona padat (6 kejadian per zona, Permintaan A-14).
5. **Uji yang akan merah tanpa penyesuaian.** Uji `naskah-tambahan-2-cocok` mewajibkan folder `naskah/tambahan/` hanya berisi K-41 sampai K-56 untuk kode 41 ke atas, jadi berkas K-57.md membuat "Jejak: uji" merah. PB-3a mengubah satu saringan di uji itu agar hanya menghitung K-41 sampai K-56, sama seperti koreksi uji `naskah-tambahan-cocok` di PB-2a. Berkas uji itu milik Sesi B.
6. **Kode yang mungkin sudah terpakai di konsol.** Konsol memberi kejadian baru kode terbesar ditambah satu (`kodeBerikutnya`), dan rujukan baru id terbesar ditambah satu (`idRujukanBerikutnya`). Sesudah semai tambahan kedua, kedua konsol berhenti di K-56 dan JR-57. Sesudah itu:
   - Konsol uji: langkah 3 "Sebelum rilis" v1.3 membuat satu kejadian percobaan untuk setiap bentuk, dan kodenya tidak tercatat (`PLAN.md`, "`Rilis: v1.3`"). Jadi konsol uji kemungkinan memuat K-57 sampai K-63, atau sampai K-64 bila Pilih satu ikut dibuat, dan bisa lebih bila ada percobaan ulang.
   - Konsol produksi: langkah 3 "Sesudah rilis" v1.3 ("satu ruang uji dengan satu kejadian berbentuk baru") mungkin dikerjakan dengan kejadian baru buatan konsol, jadi produksi bisa memuat K-57. Guru juga mungkin sudah membuat kejadian sendiri sejak 17 Desember.
   - Rujukan: tidak tercatat ada rujukan baru di kedua konsol, tetapi penyunting kejadian bisa menambahkannya.

   Jadi K-57 dan JR-58 belum tentu aman. Karena semai memakai pola semua atau tidak sama sekali (KT-B16), satu kode yang bentrok menunda seluruh semai ketiga (usulan 9).
7. **Pra-pemeriksaan pasal untuk Plan.** Nomor setiap rujukan baru dicari di naskah resmi atau, bila naskah resmi belum terbaca, di sumber sekunder (kolom "Yang perlu dicek" di bagian "Rujukan baru"). Temuan yang mengubah usulan:
   - Hak akses masyarakat ke pantai (UU 27/2007 jo. UU 1/2014, Pasal 60) masih bergantung pada "izin lokasi", yang aturannya diubah UU Cipta Kerja. Karena terlalu rumit untuk anak SMP dan sulit diverifikasi, tema pantai memakai rujukan lama (JR-22 dan JR-13).
   - Urutan hak utama di jalan (UU LLAJ Pasal 134) memang ditulis "sesuai dengan urutan berikut", dari pemadam kebakaran sampai konvoi kepentingan tertentu, jadi cocok untuk Urutkan.
   - UU 3/2024 (perubahan kedua UU Desa) tampak tidak mengubah Pasal 68 UU 6/2014: daftar pasal yang diubahnya melompat dari Pasal 67 ke Pasal 72. Ini masih perlu dipastikan.
   - UU 25/2009 memuat daftar yang jelas: kewajiban penyelenggara (Pasal 15), kewajiban pelaksana (Pasal 16), hak masyarakat (Pasal 18), dan kewajiban masyarakat (Pasal 19), jadi cocok untuk Kelompokkan.
   - Ada draf perubahan UU Kejaksaan (Baleg DPR, 2024) yang mengubah bunyi Pasal 30 ayat (1) huruf a menjadi "melakukan proses penuntutan". Status RUU itu dicek di giliran PB-3c.
   - UU Ketenagakerjaan tidak dipakai untuk tema upah, karena sedang disusun ulang sesudah Putusan MK 168/PUU-XXI/2023. KUHAP juga tidak dirujuk, karena KUHAP baru mulai berlaku 2026; peran lembaga dirujuk ke UU lembaga masing-masing dan UUD.
8. **Huruf kapital.** Nama lembaga di tengah kalimat (misalnya Komisi Informasi, Kejaksaan, Dinas Kependudukan) memicu peringatan `KAPITAL_TENGAH`, sedangkan uji bank mewajibkan 0 peringatan. Naskah memakai sebutan umum ("jaksa", "kantor kependudukan", "lembaga penyelesai sengketa informasi") atau menaruh nama di awal kalimat, seperti "puskesmas" dan "lagu kebangsaan" di PB-2. Singkatan huruf besar (KTP, KK, RT) aman.
9. **Kemiripan.** Setiap tema baru dibandingkan dengan K-01 sampai K-56 menurut topik, latar, dan arah pelajaran. Tujuh belas tema bersinggungan dengan kejadian lama; bedanya ditulis di kolom "Catatan" daftar naskah.
10. **Latar.** Setiap tema terjadi di latar yang ada di semua titik zonanya (tabel latar di `NASKAH.md`). Tema karang (Z6) diceritakan di taman: karangnya dibawa teman dari pantai.
11. **Peluang menebak.** Bila siswa hanya menebak, peluang mendapat 40 poin Langkah 1 rata-rata sekitar 16% per kejadian di Paket variasi 40 (rincian di usulan 4), lebih kecil dari 25% di Paket lengkap 40 yang semuanya Pilih satu.
12. **Beban Peninjau.** 16 rujukan baru dan 19 kejadian baru, ditambah 11 rujukan lama yang cukup dicek kecocokannya. Perkiraan 45–60 menit per basis data. Di produksi, verifikasi JR-44 sampai JR-57 dan penerbitan K-41 sampai K-56 (sejak rilis v1.3) juga harus selesai sebelum paket ini bisa dipakai ruang biasa.

### Susunan paket (usulan 1)

Saran (a): lima kejadian untuk setiap bentuk. Ke-16 kejadian K-41 sampai K-56 dipakai ulang semua, ditambah lima kejadian Pilih satu terpilih dari K-01 sampai K-40, sehingga yang perlu ditulis 19 naskah baru.

| Bentuk | Kejadian yang sudah ada | Dipakai ulang di paket | Naskah baru |
|---|---|---|---|
| Pilih satu | 40 (K-01 sampai K-40) | 5 | 0 |
| Dua pilihan | 4 (K-41, K-43, K-45, K-46) | 4 | 1 |
| Pilih kalimat | 2 (K-42, K-44) | 2 | 3 |
| Pilih beberapa | 2 (K-48, K-50) | 2 | 3 |
| Kelompokkan | 2 (K-47, K-49) | 2 | 3 |
| Urutkan | 2 (K-51, K-53) | 2 | 3 |
| Pasangkan | 2 (K-52, K-54) | 2 | 3 |
| Susun kata | 2 (K-55, K-56) | 2 | 3 |
| **Jumlah** | | **21** | **19** |

Pilihan (b), 40 naskah baru semuanya (5 per bentuk), berarti 40 naskah, sekitar 30–35 rujukan baru, dan delapan giliran. Paket menjadi sepenuhnya baru, tetapi pekerjaan menulis dan memverifikasi kira-kira dua kali lipat, dan K-41 sampai K-56 tidak ikut dalam paket variasi mana pun selain "Paket variasi 8".

### Sebaran zona dan bentuk (usulan 2)

Setiap zona mendapat lima kejadian, setiap bentuk lima kejadian, dan tidak ada dua kejadian berbentuk sama di satu zona. Kolom pertama dan kedua adalah K-41 sampai K-56 yang dipakai ulang; kode tebal adalah naskah baru.

| Zona | Kejadian 1 | Kejadian 2 | Kejadian 3 | Kejadian 4 | Kejadian 5 |
|---|---|---|---|---|---|
| Z1 Rumah dan gang | K-41 Dua pilihan (Benar atau salah) | K-55 Susun kata | K-01 Pilih satu | **K-57** Urutkan | **K-58** Pilih beberapa |
| Z2 Sekolah | K-42 Pilih kalimat | K-51 Urutkan | **K-59** Dua pilihan ("Siapa yang benar?") | **K-60** Kelompokkan | **K-61** Susun kata |
| Z3 Jalan dan halte | K-43 Dua pilihan ("Siapa yang benar?") | K-47 Kelompokkan | **K-62** Urutkan | **K-63** Pilih kalimat | **K-64** Pasangkan |
| Z4 Pasar | K-44 Pilih kalimat | K-52 Pasangkan | K-07 Pilih satu | **K-65** Susun kata | **K-66** Pilih beberapa |
| Z5 Balai warga | K-45 Dua pilihan (Benar atau salah) | K-53 Urutkan | K-09 Pilih satu | **K-67** Pasangkan | **K-68** Kelompokkan |
| Z6 Taman, sungai, dan pantai | K-48 Pilih beberapa | K-49 Kelompokkan | **K-69** Pilih kalimat | **K-70** Pasangkan | **K-71** Susun kata |
| Z7 Puskesmas dan kantor desa | K-46 Dua pilihan ("Siapa yang benar?") | K-50 Pilih beberapa | K-14 Pilih satu | **K-72** Kelompokkan | **K-73** Urutkan |
| Z8 Pojok gawai | K-54 Pasangkan | K-56 Susun kata | K-16 Pilih satu | **K-74** Pilih kalimat | **K-75** Pilih beberapa |

Hitungan per bentuk: Pilih satu 5 (K-01, K-07, K-09, K-14, K-16), Dua pilihan 5 (K-41, K-43, K-45, K-46, K-59), Pilih kalimat 5 (K-42, K-44, K-63, K-69, K-74), Pilih beberapa 5 (K-48, K-50, K-58, K-66, K-75), Kelompokkan 5 (K-47, K-49, K-60, K-68, K-72), Urutkan 5 (K-51, K-53, K-57, K-62, K-73), Pasangkan 5 (K-52, K-54, K-64, K-67, K-70), dan Susun kata 5 (K-55, K-56, K-61, K-65, K-71).

**Pilih satu yang dipilih.** Kelimanya dari bank awal (Paket inti 16), karena kejadian bank awal sudah terbit dengan rujukan terverifikasi di konsol uji, dan di konsol produksi lewat Bagian A yang diwajibkan sebelum uji coba kelas (`PLAN.md`, "Verifikasi rujukan dan penerbitan di konsol produksi"), sehingga tidak menambah beban Peninjau. Rujukan kelimanya tidak memuat JR-19 atau JR-22. Zonanya dipilih di zona yang belum punya Pilih satu dan yang temanya tidak bersinggungan dengan K-41 sampai K-56 di zona itu.

| Kode | Zona | Alasan dipilih |
|---|---|---|
| K-01 Menjaga adik | Z1 | Satu-satunya kejadian tentang kewajiban anak dalam keluarga; tidak bersinggungan dengan K-41 (pajak) dan K-55 (air) |
| K-07 Tuduhan di pasar | Z4 | Satu-satunya kejadian yang menanyakan peran lembaga (TP 4) dan asas praduga tak bersalah; berpasangan dengan K-67 (peran polisi, jaksa, dan hakim) |
| K-09 Rapat lomba | Z5 | Hak menyampaikan pendapat dan musyawarah; tidak bersinggungan dengan K-45 (ronda) dan K-53 (TPS) |
| K-14 Berhenti sekolah? | Z7 | Hak dan kewajiban atas pendidikan, berjenis "keduanya" |
| K-16 Kabar menakutkan | Z8 | Literasi digital dan kabar bohong; tidak bersinggungan dengan K-54 (video tugas) dan K-56 (judi daring) |

Yang tidak dipilih: K-02, K-04, dan K-10 (tema agama, disabilitas, dan suku, yang sudah ditinjau khusus dan lebih baik dipakai dengan pengantar guru); K-06 dan K-11 (rujukan JR-19 dan JR-22 pernah tercatat belum diverifikasi di konsol uji, "Yang masih ditunggu" butir 4); K-05 dan K-12 (bersinggungan dengan K-47 di Z3 dan K-48 di Z6); K-03, K-08, K-13, dan K-15 baik juga, dan bisa menjadi pengganti (pilihan b di usulan 2).

### Daftar naskah baru (usulan 3)

Kode mengikuti urutan giliran (seperti KT-B23), dan nomornya masih sementara (usulan 9). Judul paling banyak 32 karakter (dihitung: 17–30). Pilihan Langkah 1 di tabel ini arah isi, bukan teks final. Teks final, umpan balik, Langkah 2, dan kartu dampak ditulis di giliran masing-masing dengan batas panjang JS-27 P-2 sampai P-9.

| Kode | Giliran | Zona | Bentuk | Judul | Inti kejadian | Langkah 1 / Jenis | Tokoh (kunci `setTokoh`) | Rujukan | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| K-57 | PB-3a | Z1 | Urutkan | Tetangga baru dari luar kota | Keluarga baru pindah ke ujung gang. Ayahnya berkata tidak perlu mengurus surat pindah, karena masih satu negara dan KTP lama tetap berlaku | "Urutkan langkah mengurus pindah tempat tinggal." Melapor pindah di daerah asal → menerima surat keterangan pindah → melapor di daerah tujuan dengan surat itu → menerima kartu keluarga beralamat baru / Pengabaian kewajiban | Tetangga baru, anaknya (`npc_warga3_bawah_diam`, `npc_anak2_bawah_diam`) | JR-58 | Urutan langkah mengikuti Pasal 15 UU Adminduk, jadi benar-benar satu. Keluarga itu tidak dipermalukan; pilihan tepat Langkah 2: memberi tahu ketua RT agar keluarga itu dibantu. Bersinggungan dengan K-36 (akta lahir): K-36 tentang pencatatan kelahiran anak, K-57 tentang pindah tempat tinggal |
| K-58 | PB-3a | Z1 | Pilih beberapa (**3 benar**) | Asap sampah di ujung gang | Asap pembakaran sampah plastik dari ujung gang masuk ke rumah-rumah. Nenek terbatuk-batuk, dan Pak Made mengeluh rumahnya penuh asap | "Mana saja kewajiban warga dalam mengurus sampah rumah tangga?" Benar: memilah sampah; membuang sampah di tempat yang disediakan; tidak membakar sampah sembarangan. Keliru: membakar sampah plastik bila tempat sampah penuh / Pengabaian kewajiban | Pak Made, nenek (`npc_made_bawah_diam`, `npc_nenek_bawah_diam`); pembakar sampah hanya disebut di teks | JR-59, JR-13 | Tanpa nama penyakit. Bersinggungan dengan K-11 (sampah di sungai): K-11 tentang membuang sampah ke sungai, K-58 tentang membakar sampah dan memilah |
| K-59 | PB-3a | Z2 | Dua pilihan ("Siapa yang benar?") | Pesan di HP teman | HP seorang teman tertinggal di bangku dekat kantin dan terus bergetar. Nara dan Dimas berbeda pendapat | "Siapa yang benar?" A: "Nara: “Kita buka saja, siapa tahu ada pesan penting.”" B (benar): "Dimas: “Jangan dibuka. Titipkan saja ke wali kelas.”" / Pelanggaran hak | Nara, Dimas (`npc_nara_bawah_diam`, `npc_dimas_bawah_diam`) | JR-05, JR-04 | Tanpa rujukan baru. Kali ini Nara yang keliru, dengan niat baik, dan Dimas yang benar (usulan 4). Bersinggungan dengan K-15 dan K-54: keduanya tentang mengunggah, K-59 tentang membaca isi HP orang lain |
| K-60 | PB-3a | Z2 | Kelompokkan (label **Hak** dan **Kewajiban**, 3 dan 1) | Jam kosong yang gaduh | Saat jam kosong, beberapa teman bersorak dan memutar musik keras sampai kelas sebelah terganggu. Komang mencoba tetap belajar | "Mana yang hak peserta didik, mana yang kewajibannya?" Hak: mendapat layanan sesuai bakat dan minat; mendapat beasiswa bila berprestasi dan kurang mampu; pindah ke sekolah lain yang setara. Kewajiban: menjaga norma dan ketertiban di sekolah / Pengabaian kewajiban | Komang (`npc_komang_bawah_diam`); teman lain hanya disebut di teks | JR-60, JR-27 | Komang bermartabat, bukan korban yang dikasihani. Sebaran 3 dan 1 kebalikan K-49 (1 dan 3). Bersinggungan dengan K-20 (bocoran soal): keduanya kewajiban peserta didik, tetapi K-20 tentang kejujuran ulangan |
| K-61 | PB-3a | Z2 | Susun kata | Bela negara bukan cuma tentara | Sesudah latihan Pramuka, teman berkata bela negara itu tugas tentara, jadi pelajar cukup menonton upacara saja | Awalan: "Setiap warga negara berhak dan". Kepingan (arah): wajib · ikut · serta · membela · negara / Keduanya | Teman berseragam (`npc_siswa5_bawah_diam`) | JR-61 | Bela negara digambarkan tanpa unsur militer: belajar sungguh-sungguh, menjaga persatuan, Pramuka. Kepingan diuji agar hanya ada satu susunan benar, atau susunan lain ditulis. Bersinggungan dengan K-45 (ronda, Pasal 30 UUD): K-45 tentang keamanan lingkungan, K-61 tentang hak dan kewajiban bela negara. "Pramuka" di tengah kalimat diganti "latihan kepanduan" bila memicu `KAPITAL_TENGAH` |
| K-62 | PB-3b | Z3 | Urutkan | Sirene di perempatan | Di perempatan dekat halte, mobil pemadam kebakaran dan ambulans datang hampir bersamaan dengan sirene menyala, tetapi beberapa motor tetap menyerobot | "Urutkan kendaraan yang paling didahulukan di jalan." Pemadam kebakaran yang bertugas → ambulans yang membawa orang sakit → kendaraan penolong kecelakaan → iring-iringan pengantar jenazah / Pengabaian kewajiban | Warga yang menunjuk (`npc_warga1_bawah_menunjuk`); kendaraan hanya disebut di teks | JR-62, JR-04 | Urutannya ditetapkan Pasal 134 UU LLAJ, jadi benar-benar satu. Tanpa korban atau kecelakaan yang digambarkan |
| K-63 | PB-3b | Z3 | Pilih kalimat | Bersepeda melawan arus | Sepulang sekolah, temanmu bersepeda melawan arus di jalan dekat halte supaya cepat sampai | "Kalimat mana yang menunjukkan kewajiban yang diabaikan?" (rencana: kalimat ke-1) / Pengabaian kewajiban | Teman bersepeda (`npc_siswa2_bawah_diam`) | JR-63 | Pesepeda juga berhak atas fasilitas yang aman (Pasal 62 ayat (2)). Bersinggungan dengan K-05 (helm) dan K-47 (pejalan kaki): K-63 tentang kewajiban pesepeda |
| K-64 | PB-3b | Z3 | Pasangkan | Halte dipakai parkir motor | Beberapa motor diparkir memenuhi halte, sehingga penumpang dan seorang kakek menunggu angkot di tepi jalan yang ramai | "Pasangkan pengguna jalan dengan fasilitas yang menjadi haknya." Kiri: penumpang yang menunggu angkot; pesepeda yang pulang sekolah; kakek yang berjalan pelan. Kanan: halte; lajur sepeda; fasilitas khusus usia lanjut; (tidak berpasangan) tempat parkir motor / Keduanya | Warga (`npc_warga3_bawah_diam`), motor (`obj_motor`) | JR-64 | Tanpa kata sama 5 huruf atau lebih (`KATA_SAMA`). Bersinggungan dengan K-19 (pasir menutup gang) dan K-47 (trotoar): K-64 tentang fasilitas pendukung dan siapa yang berhak memakainya |
| K-65 | PB-3b | Z4 | Susun kata | Upah kuli angkut dipotong | Seorang kuli angkut muda dijanjikan upah per karung. Sesudah bekerja seharian, upahnya dipotong pemilik toko tanpa alasan karena ia pekerja baru | Awalan: "Setiap orang berhak mendapat". Kepingan (arah): imbalan · yang · adil · dan · layak; dua susunan benar ("adil dan layak" dan "layak dan adil") / Pelanggaran hak | Kuli angkut (`npc_warga2_bawah_diam`); pemilik toko hanya disebut di teks | JR-65, JR-04 | Pekerjanya orang dewasa; tidak ada anak yang bekerja. Pemilik toko tidak digambarkan jahat, hanya keliru. Bersinggungan dengan K-27 (pekerja anak): K-65 tentang hak upah yang adil |
| K-66 | PB-3b | Z4 | Pilih beberapa (**2 benar**) | Susu kotak lewat tanggal | Seorang anak SD membeli susu kotak di lapak. Temanmu melihat tanggal di kotaknya sudah lewat, tetapi penjual bilang masih bisa diminum | "Mana saja hak pembeli yang terganggu?" Benar: aman dan selamat saat mengonsumsi barang; mendapat keterangan yang benar tentang barang. Keliru: menentukan harga sendiri; menyebar foto penjual di media sosial / Pelanggaran hak | Anak SD, teman (`npc_anak1_bawah_diam`, `npc_siswa2_bawah_diam`) | JR-66, JR-54 | Tanpa merek. Bersinggungan dengan K-26 dan K-52 (hak konsumen): K-66 tentang keamanan barang dan tanggal kedaluwarsa |
| K-67 | PB-3c | Z5 | Pasangkan | Penyuluhan hukum di bale | Jaksa dan polisi memberi penyuluhan hukum di bale. Dimas mengira polisi yang menjatuhkan hukuman kepada pencuri | "Pasangkan lembaga dengan tugasnya dalam perkara pidana." Kiri: polisi; jaksa; hakim. Kanan: menyelidiki dan menyidik perkara; menuntut perkara di pengadilan; memeriksa dan memutus perkara; (tidak berpasangan) membentuk undang-undang / Keduanya | Dimas (`npc_dimas_bawah_diam`); jaksa dan polisi hanya disebut di teks | JR-21, JR-67, JR-68, JR-08 | Melengkapi K-07 (TP 4). Lembaga digambarkan membantu. Polisi tidak masuk set, karena `npc_polisi_bawah_diam` sudah dipakai K-45 di Z5 |
| K-68 | PB-3c | Z5 | Kelompokkan (label **Hak** dan **Kewajiban**, 2 dan 2) | Kerja bakti dan rapat desa | Desa mengadakan kerja bakti dan rapat soal perbaikan selokan, tetapi banyak warga enggan datang karena merasa itu urusan perangkat desa | "Mana yang hak warga desa, mana yang kewajibannya?" Hak: menyampaikan pendapat kepada pemerintah desa; mendapat pelayanan yang sama dan adil. Kewajiban: memelihara lingkungan desa; ikut serta dalam kegiatan desa / Pengabaian kewajiban | Warga, Pak Made (`npc_warga3_bawah_diam`, `npc_made_bawah_diam`) | JR-69 | Semua pernyataan diambil dari Pasal 68 UU Desa. Bersinggungan dengan K-31 (uang kas) dan K-09 (rapat lomba): K-68 tentang hak dan kewajiban warga desa |
| K-69 | PB-3c | Z6 | Pilih kalimat | Karang untuk oleh-oleh | Temanmu pulang berlibur dari pantai dan memamerkan potongan karang di taman. Ia mematahkannya sendiri dari laut dan berencana membawa lebih banyak lagi | "Kalimat mana yang menunjukkan kewajiban yang diabaikan?" (rencana: kalimat ke-2) / Pengabaian kewajiban | Teman (`npc_siswa4_bawah_diam`) | JR-22, JR-13 | Tanpa rujukan baru dan tanpa nama tempat wisata (hasil percobaan 7). Bersinggungan dengan K-32 (prasasti) dan K-33 (kukang): K-69 tentang menjaga ekosistem laut |
| K-70 | PB-3c | Z6 | Pasangkan | Air sungai berbau | Air sungai di tepi taman berbau dan banyak ikan mati. Nara dan Gita melihat air keruh mengalir dari saluran di hulu | "Pasangkan keinginan warga dengan hak yang bisa dipakainya." Kiri: tahu apa yang dibuang ke sungai; ingin air sungai kembali bersih; ingin pembuangnya diperiksa. Kanan: mendapat informasi lingkungan; lingkungan hidup yang baik dan sehat; mengadukan dugaan pencemaran; (tidak berpasangan) menutup tempat usaha sendiri / Pelanggaran hak | Nara, Gita (`npc_nara_bawah_diam`, `npc_gita_bawah_diam`) | JR-70 | Tanpa nama perusahaan. Pilihan berisiko Langkah 2: mendatangi saluran itu sendiri. Bersinggungan dengan K-11 (sampah di sungai): K-70 tentang hak warga saat sungai tercemar |
| K-71 | PB-3c | Z6 | Susun kata | Ikan disetrum di sungai | Seorang warga menangkap ikan di sungai dengan alat setrum, dan ikan-ikan kecil ikut mati. Temanmu ingin ikut mencoba | Awalan: "Setiap orang dilarang". Kepingan (arah): menangkap ikan · dengan · cara · yang · berbahaya / Pengabaian kewajiban | Warga (`npc_warga3_bawah_diam`) | JR-71 | **Keselamatan anak (peninjauan khusus):** tanpa cara membuat atau memakai alat setrum; pilihan tepat Langkah 2: menjauh dari air dan memberi tahu orang dewasa. Bersinggungan dengan K-33 (satwa dilindungi): K-71 tentang cara menangkap ikan yang merusak |
| K-72 | PB-3d | Z7 | Kelompokkan (label **Warga** dan **Petugas**, 2 dan 2) | Mengurus surat di kantor desa | Seorang warga marah-marah di kantor desa karena suratnya belum bisa dibuat, padahal ia belum membawa syarat yang diminta | "Ini kewajiban siapa: warga atau petugas?" Warga: membawa syarat yang diminta; ikut menjaga fasilitas layanan. Petugas: melayani sesuai standar pelayanan; menjelaskan syarat dengan jelas / Keduanya | Petugas, warga (`npc_petugas_bawah_diam`, `npc_warga2_bawah_diam`) | JR-72 | Label selain Hak dan Kewajiban, agar Kelompokkan tidak selalu sama (usulan 3). Petugas digambarkan membantu. Bersinggungan dengan K-13 dan K-36 (layanan publik): K-72 tentang kewajiban kedua pihak |
| K-73 | PB-3d | Z7 | Urutkan | Meminta rincian dana desa | Sinta dan ayahnya ingin tahu rincian dana perbaikan jalan desa. Tetangga mengajak langsung marah-marah di media sosial | "Urutkan langkah meminta informasi publik." Mengajukan permintaan informasi ke pemerintah desa → menunggu jawaban tertulis → mengajukan keberatan bila ditolak → membawa sengketa ke lembaga penyelesai sengketa informasi / Keduanya | Sinta, warga (`npc_sinta_bawah_diam`, `npc_warga1_bawah_diam`) | JR-73, JR-14 | Urutan mengikuti UU KIP, jadi benar-benar satu. Tidak menuduh siapa pun korupsi; perangkat desa digambarkan bersedia menjawab. Bersinggungan dengan K-31 (uang kas tanpa laporan): K-73 tentang cara resmi meminta informasi |
| K-74 | PB-3d | Z8 | Pilih kalimat | Akun palsu atas nama guru | Teman membuat akun media sosial dengan nama dan foto guru olahraga untuk bercanda, lalu mengunggah tulisan yang membuat guru itu ditertawakan | "Kalimat mana yang menunjukkan hak yang terganggu?" (rencana: kalimat ke-1) / Pelanggaran hak | Teman (`npc_siswa4_bawah_diam`) | JR-05, JR-04 | Tanpa nama aplikasi. Guru bukan Bu Ratih, agar tokoh bernama tidak menjadi korban perundungan. Bersinggungan dengan K-15 (video disebar): K-74 tentang memakai identitas orang lain |
| K-75 | PB-3d | Z8 | Pilih beberapa (**2 benar**) | Petisi daring untuk taman | Remaja desa membuat petisi daring agar taman diberi lampu. Teman ingin menambahkan komentar kasar tentang kepala desa | "Mana saja cara menyampaikan pendapat yang tetap menghormati hak orang lain?" Benar: menulis alasan dengan bahasa santun; menyertakan keterangan yang benar. Keliru: menyebarkan foto rumah kepala desa; mengajak orang membanjiri komentar kasar / Keduanya | Teman yang memegang HP (`npc_siswa5_bawah_hp`) | JR-11, JR-15 | Tanpa rujukan baru. Netral: isu taman, tanpa tokoh atau partai politik. Bersinggungan dengan K-09 (rapat lomba): K-75 tentang berpendapat di internet |

Jenis di kolom "Langkah 1 / Jenis" masih usulan dan ditetapkan di naskah. Posisi pilihan tepat Langkah 2 dibagi rata: 2a enam kali (K-57, K-60, K-63, K-66, K-69, K-72), 2b enam kali (K-58, K-61, K-64, K-67, K-70, K-73), dan 2c tujuh kali (K-59, K-62, K-65, K-68, K-71, K-74, K-75). Pilih kalimat benar di kalimat ke-1 dua kali dan ke-2 satu kali, sehingga di paket menjadi kalimat ke-1, ke-2, dan ke-3 masing-masing 2, 2, dan 1 kali. Pilih beberapa: 2 benar tiga kali dan 3 benar dua kali di paket. Kelompokkan di paket: 2 dan 2 tiga kali, 1 dan 3 sekali, serta 3 dan 1 sekali.

**Kepekaan.** Tidak ada tema agama, suku, atau disabilitas. K-71 perlu peninjauan khusus keselamatan anak. Catatan kepekaan lain: K-57 (keluarga tanpa surat pindah tidak dipermalukan), K-61 (bela negara tanpa unsur militer), K-65 (pekerja dewasa), K-70 (tanpa nama perusahaan), K-73 (tanpa tuduhan korupsi), K-74 (guru tidak dipermalukan di teks), dan K-75 (netral politik). Paket juga memuat K-53 (TPS) dan K-56 (judi daring) dari PB-2, yang sudah disetujui; keduanya tidak dimasukkan "Paket variasi 8", tetapi ikut di paket ini karena usulan 1a memakai ulang ke-16 kejadian.

### Dua pilihan: Benar atau salah dan "Siapa yang benar?" (usulan 4)

Aturan JS-27 (Plan JS-27, usulan 3a): Benar atau salah mendapat skor 40 walaupun peluang menebaknya 50% (Pilih satu 25%), dan imbangannya adalah porsi di paket: Benar atau salah paling banyak separuh kejadian baru. Kedua cara di bawah memenuhi aturan itu dengan jauh.

| | Benar atau salah | "Siapa yang benar?" |
|---|---|---|
| Di paket sekarang | 2 (K-41 jawaban Salah, K-45 jawaban Benar) | 2 (K-43 benar di B, K-46 benar di A) |
| Yang diuji | Satu pernyataan aturan | Dua alasan yang dibandingkan, lebih dekat ke TP 5 (menimbang sikap) |
| Peluang menebak | 50% | 50% |
| Bila naskah baru (K-59) Benar atau salah | 3 Benar atau salah (5 dari 40 = 12,5% Dua pilihan; 3 dari 40 = 7,5% Benar atau salah) dan sebaran jawaban 2:1 | 2 |
| Bila naskah baru (K-59) "Siapa yang benar?" (saran) | 2, tetap seimbang 1:1 | 3, posisi benar A satu kali dan B dua kali |

Peluang mendapat 40 poin Langkah 1 hanya dengan menebak, menurut bentuk:

| Bentuk | Peluang | Alasan |
|---|---|---|
| Dua pilihan | 1 dari 2 | Dua pilihan |
| Pilih kalimat | 1 dari 3 | Tiga kalimat |
| Pilih satu | 1 dari 4 | Empat pilihan |
| Pilih beberapa | 1 dari 15 | 15 cara memilih sedikitnya satu dari empat |
| Kelompokkan | 1 dari 16 | Dua kelompok untuk empat pernyataan |
| Urutkan | 1 dari 24 | 24 urutan empat langkah |
| Pasangkan | 1 dari 24 | 24 cara memasangkan tiga butir kiri ke empat butir kanan |
| Susun kata | 1 dari 24 sampai 1 dari 720 | Bergantung jumlah kepingan dan susunan benar |

Rata-rata Paket variasi 40 sekitar 16%, dibanding 25% di Paket lengkap 40. Bentuk dengan skor sebagian (Pilih beberapa, Kelompokkan, Urutkan, Pasangkan) masih bisa memberi poin sebagian bagi yang menebak, tetapi jarang 40 poin. Kesimpulannya, satu kejadian Dua pilihan tambahan tidak membuat paket mudah ditebak. Saran (a): K-59 berbentuk "Siapa yang benar?".

### Rujukan (usulan 6)

**Rujukan yang dipakai ulang.** Sudah ada di pustaka konsol; cukup pastikan isinya cocok dengan kejadian baru.

| JR | Teks rujukan | Dipakai di | Kecocokan |
|---|---|---|---|
| JR-04 | Pasal 28J ayat (1) UUD NRI 1945 | K-59, K-62, K-65, K-74 | Kewajiban menghormati hak orang lain |
| JR-05 | Pasal 28G ayat (1) UUD NRI 1945 | K-59, K-74 | Perlindungan diri pribadi dan kehormatan |
| JR-08 | Pasal 27 ayat (1) UUD NRI 1945 | K-67 | Kewajiban menjunjung hukum |
| JR-11 | Pasal 28E ayat (3) UUD NRI 1945 | K-75 | Kebebasan mengeluarkan pendapat |
| JR-13 | Pasal 28H ayat (1) UUD NRI 1945 | K-58, K-69 | Hak atas lingkungan hidup yang baik dan sehat |
| JR-14 | Pasal 28F UUD NRI 1945 | K-73 | Hak memperoleh informasi |
| JR-15 | Pasal 28J ayat (2) UUD NRI 1945 | K-75 | Pembatasan kebebasan demi hak orang lain |
| JR-21 | UU No. 2 Tahun 2002 sebagaimana telah diubah terakhir dengan UU No. 5 Tahun 2026, Pasal 13 dan Pasal 14 ayat (1) huruf g | K-67 | Polisi menyelidiki dan menyidik perkara |
| JR-22 | UU No. 32 Tahun 2009, Pasal 67 | K-69 | Kewajiban memelihara kelestarian fungsi lingkungan hidup. Catatan: JR-22 pernah tercatat mungkin belum diverifikasi di konsol uji ("Yang masih ditunggu" butir 4) |
| JR-27 | UU No. 20 Tahun 2003, Pasal 12 ayat (2) huruf a | K-60 | Kewajiban peserta didik menjaga norma pendidikan |
| JR-54 | UU No. 8 Tahun 1999, Pasal 4 huruf c dan huruf g serta Pasal 7 huruf b dan huruf c | K-66 | Hak atas informasi yang benar tentang barang |

**Rujukan baru (perlu verifikasi).** Nomor diberikan menurut kejadian pertama yang memakainya (KT-B3) dan masih sementara (usulan 9). Teks rujukan masih usulan dan mengikuti gaya KT-B4; teks finalnya ditulis di naskah giliran masing-masing. Kolom "Yang dibutuhkan kejadian" adalah isi yang harus ada di pasal itu, bukan kutipan bunyi pasal.

| JR | Teks rujukan (usulan) | Dipakai di | Tautan | Yang dibutuhkan kejadian | Yang perlu dicek |
|---|---|---|---|---|---|
| JR-58 | UU No. 23 Tahun 2006 sebagaimana telah diubah dengan UU No. 24 Tahun 2013, Pasal 3 dan Pasal 15 | K-57 | https://peraturan.go.id/files/uu24-2013bt.pdf · https://jdih.kemenkeu.go.id/fullText/2013/24TAHUN2013UU.htm | Setiap penduduk wajib melaporkan peristiwa kependudukan (Pasal 3); penduduk yang pindah wajib melapor di daerah asal untuk mendapat surat keterangan pindah, lalu melapor di daerah tujuan (Pasal 15) | Pra-Plan: sumber sekunder (Hukumonline, pasal.id). Pastikan nomor ayat Pasal 15 dan apakah pasal itu diubah UU 24/2013 |
| JR-59 | UU No. 18 Tahun 2008, Pasal 12 ayat (1) dan Pasal 29 ayat (1) huruf e dan huruf g | K-58 | https://jdih.kemenkeu.go.id/api/download/fulltext/2008/18TAHUN2008UU.htm | Kewajiban mengelola sampah rumah tangga dengan cara berwawasan lingkungan; larangan membuang sampah tidak pada tempatnya dan membakar sampah yang tidak sesuai persyaratan teknis | Pra-Plan: huruf g dan Pasal 12 ayat (1) terbaca di sumber sekunder (pasal.id, Hukumonline). Huruf e dibaca langsung |
| JR-60 | UU No. 20 Tahun 2003, Pasal 12 ayat (1) huruf b, huruf c, dan huruf e | K-60 | https://jdih.kemenkeu.go.id/fulltext/2003/20TAHUN2003UU.htm | Hak peserta didik: layanan sesuai bakat, minat, dan kemampuan; beasiswa bagi yang berprestasi dan orang tuanya tidak mampu; pindah ke satuan pendidikan lain yang setara | Belum dibaca di Plan; baca langsung. RUU perubahan UU Sisdiknas (catatan JR-27) |
| JR-61 | Pasal 27 ayat (3) UUD NRI 1945 | K-61 | https://peraturan.go.id/files/UUD+1945+Perubahan+Kedua.pdf | Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara | Bunyi hasil Perubahan Kedua (2000). UU 3/2002 Pasal 9 hanya latar |
| JR-62 | UU No. 22 Tahun 2009 tentang LLAJ, Pasal 134 | K-62 | https://peraturan.bpk.go.id/Details/38654/uu-no-22-tahun-2009 · https://jdih.kemenkeu.go.id/fullText/2009/22TAHUN2009UU.htm | Pengguna jalan yang memperoleh hak utama didahulukan menurut urutan: pemadam kebakaran yang bertugas, ambulans yang membawa orang sakit, kendaraan pertolongan kecelakaan, dan seterusnya sampai iring-iringan pengantar jenazah | Pra-Plan: sumber sekunder (detik, Kompas TV, Hukumonline). Pasal 135 dan Pasal 287 ayat (4) hanya latar. RUU Perubahan Ketiga UU LLAJ sedang dibahas |
| JR-63 | UU No. 22 Tahun 2009 tentang LLAJ, Pasal 62 ayat (2) dan Pasal 105 | K-63 | Sama dengan JR-62 | Pesepeda berhak atas fasilitas pendukung keamanan dan keselamatan; setiap pengguna jalan wajib berperilaku tertib dan mencegah hal yang membahayakan keselamatan | Belum dibaca di Plan; baca langsung, terutama Pasal 105 |
| JR-64 | UU No. 22 Tahun 2009 tentang LLAJ, Pasal 28 ayat (2) dan Pasal 45 ayat (1) | K-64 | Sama dengan JR-62 | Larangan mengganggu fungsi perlengkapan jalan; fasilitas pendukung meliputi trotoar, lajur sepeda, tempat penyeberangan, halte, dan fasilitas khusus penyandang disabilitas dan usia lanjut | Pra-Plan: Pasal 45 ayat (1) terbaca di Wikisumber dan Hukumonline. Pastikan halte termasuk perlengkapan jalan yang dimaksud Pasal 28 ayat (2) (Pasal 25 ayat (1)) |
| JR-65 | Pasal 28D ayat (2) UUD NRI 1945 | K-65 | https://peraturan.go.id/files/UUD+1945+Perubahan+Kedua.pdf | Setiap orang berhak bekerja serta mendapat imbalan dan perlakuan yang adil dan layak dalam hubungan kerja | Bunyi hasil Perubahan Kedua. UU Ketenagakerjaan tidak dirujuk (hasil percobaan 7) |
| JR-66 | UU No. 8 Tahun 1999, Pasal 4 huruf a dan Pasal 8 ayat (1) huruf g | K-66 | https://peraturan.go.id/files/uu8-1999.pdf · https://jdih.kemenkeu.go.id/fulltext/1999/8TAHUN~1999UU.htm | Hak atas keamanan dan keselamatan dalam mengonsumsi barang; larangan memperdagangkan barang tanpa tanggal kedaluwarsa | Pra-Plan: Pasal 4 huruf a terbaca di Hukumonline. Huruf g menyangkut pencantuman tanggal; pastikan dasar yang tepat untuk barang yang sudah lewat tanggal (Pasal 8 ayat (2) dan ayat (4) dibaca juga). RUU perubahan UU ini (catatan JR-31) |
| JR-67 | UU No. 16 Tahun 2004 sebagaimana telah diubah dengan UU No. 11 Tahun 2021, Pasal 30 ayat (1) huruf a | K-67 | https://peraturan.go.id/files/uu11-2021bt.pdf · https://peraturan.bpk.go.id/Details/195550/uu-no-11-tahun-2021 | Kejaksaan bertugas dan berwenang melakukan penuntutan | Pra-Plan: sumber sekunder dan draf Baleg 2024 (hasil percobaan 7). Pastikan bunyi yang berlaku dan apakah RUU perubahannya sudah disahkan |
| JR-68 | Pasal 24 ayat (1) UUD NRI 1945 | K-67 | https://jdih.jabarprov.go.id/page/eksekusi_download/1/uud3-2006.pdf | Kekuasaan kehakiman merdeka untuk menyelenggarakan peradilan guna menegakkan hukum dan keadilan | Bunyi hasil Perubahan Ketiga (2001). Pilihan lain yang dinilai di giliran: UU 48/2009 Pasal 1 angka 1 |
| JR-69 | UU No. 6 Tahun 2014, Pasal 68 ayat (1) dan ayat (2) | K-68 | https://peraturan.bpk.go.id/Details/38582/uu-no-6-tahun-2014 · https://jdih.kemenkeu.go.id/fulltext/2014/6TAHUN2014UU.htm | Hak masyarakat desa (antara lain menyampaikan aspirasi, mendapat pelayanan yang sama dan adil) dan kewajibannya (antara lain memelihara lingkungan desa, berpartisipasi dalam kegiatan desa) | Pastikan Pasal 68 tidak diubah UU 6/2023 dan UU 3/2024 (hasil percobaan 7); bila diubah, teks memakai "sebagaimana telah diubah terakhir dengan UU No. 3 Tahun 2024" |
| JR-70 | UU No. 32 Tahun 2009, Pasal 65 ayat (1), ayat (2), dan ayat (5) | K-70 | https://peraturan.bpk.go.id/Details/38771/uu-no-32-tahun-2009 | Hak atas lingkungan hidup yang baik dan sehat; hak atas informasi lingkungan; hak mengadukan dugaan pencemaran | Pra-Plan: ayat (1) terbaca di Hukumonline. Pastikan Pasal 65 tidak diubah UU Cipta Kerja; Putusan MK 119/PUU-XXIII/2025 menyangkut Pasal 59 ayat (4) dan Pasal 95 |
| JR-71 | UU No. 31 Tahun 2004 sebagaimana telah diubah dengan UU No. 45 Tahun 2009, Pasal 8 ayat (1) | K-71 | https://jdih.kemenkeu.go.id/fullText/2004/31TAHUN2004UU.htm · https://peraturan.bpk.go.id/Home/Details/40763 | Larangan menangkap ikan dengan bahan kimia, bahan biologis, bahan peledak, alat dan/atau cara yang membahayakan kelestarian sumber daya ikan | Pra-Plan: bunyi terbaca di jurnal. UU ini juga diubah UU Cipta Kerja; pastikan bunyi Pasal 8 ayat (1) yang berlaku, dan bahwa sungai termasuk wilayah pengelolaan perikanan (Pasal 5) |
| JR-72 | UU No. 25 Tahun 2009, Pasal 15 huruf e, Pasal 16 huruf a, dan Pasal 19 | K-72 | https://jdih.kemenkeu.go.id/fullText/2009/25TAHUN2009UU.htm · https://peraturan.go.id/files/uu25-2009bt.pdf | Kewajiban penyelenggara memberi pelayanan berkualitas dan pelaksana melayani sesuai penugasan; kewajiban masyarakat memenuhi syarat, menjaga sarana, dan berpartisipasi | Pra-Plan: Pasal 15, 16, 18, dan 19 terbaca di salinan JDIH Kemenkeu. Huruf yang dipakai menyesuaikan pernyataan final |
| JR-73 | UU No. 14 Tahun 2008, Pasal 4 ayat (1), Pasal 22, Pasal 36, dan Pasal 37 ayat (1) | K-73 | https://jdih.kemenkeu.go.id/api/download/FullText/2008/14TAHUN2008UU.htm · https://www.bi.go.id/id/informasi-publik/dasar-hukum/Regulasi/%E2%80%8BUU%20No.14%20tahun%202008.pdf | Hak memperoleh informasi publik; tata cara permintaan, keberatan, dan penyelesaian sengketa di komisi informasi | Pra-Plan: Pasal 4 dan Pasal 37 terbaca di salinan BI dan PPID Kemendagri. Nomor ayat Pasal 22 dan Pasal 36 dibaca langsung; teks dipersempit bila terlalu panjang |

Jumlah rujukan: 16 baru dan 11 lama. Setiap kejadian memakai 1–4 rujukan (K-67 paling banyak, 4). Kejadian yang menanyakan kewajiban memakai sedikitnya satu rujukan berisi kewajiban atau larangan.

**Daftar yang nanti dicek pemilik proyek atau Peninjau di JDIH** (sesudah semai, di konsol; nomor sementara):

- [ ] JR-58 UU 23/2006 jo. UU 24/2013, Pasal 3 dan Pasal 15
- [ ] JR-59 UU 18/2008, Pasal 12 ayat (1) dan Pasal 29 ayat (1) huruf e dan g
- [ ] JR-60 UU 20/2003, Pasal 12 ayat (1) huruf b, c, dan e
- [ ] JR-61 Pasal 27 ayat (3) UUD NRI 1945
- [ ] JR-62 UU 22/2009, Pasal 134
- [ ] JR-63 UU 22/2009, Pasal 62 ayat (2) dan Pasal 105
- [ ] JR-64 UU 22/2009, Pasal 28 ayat (2) dan Pasal 45 ayat (1)
- [ ] JR-65 Pasal 28D ayat (2) UUD NRI 1945
- [ ] JR-66 UU 8/1999, Pasal 4 huruf a dan Pasal 8 ayat (1) huruf g
- [ ] JR-67 UU 16/2004 jo. UU 11/2021, Pasal 30 ayat (1) huruf a
- [ ] JR-68 Pasal 24 ayat (1) UUD NRI 1945
- [ ] JR-69 UU 6/2014, Pasal 68 ayat (1) dan (2)
- [ ] JR-70 UU 32/2009, Pasal 65 ayat (1), (2), dan (5)
- [ ] JR-71 UU 31/2004 jo. UU 45/2009, Pasal 8 ayat (1)
- [ ] JR-72 UU 25/2009, Pasal 15 huruf e, Pasal 16 huruf a, dan Pasal 19
- [ ] JR-73 UU 14/2008, Pasal 4 ayat (1), Pasal 22, Pasal 36, dan Pasal 37 ayat (1)
- [ ] Kecocokan rujukan lama JR-04, JR-05, JR-08, JR-11, JR-13, JR-14, JR-15, JR-21, JR-22, JR-27, dan JR-54 dengan kejadian barunya; JR-22 juga dipastikan sudah Terverifikasi di konsol uji

Kotak di daftar ini hanya pengingat untuk pemilik proyek. Agen tidak mencentangnya, dan status resminya tetap dicatat Peninjau di pustaka rujukan konsol.

### Tokoh, properti, dan latar titik (usulan 7)

Semua tokoh memakai kunci yang sudah ada di `KUNCI_ASET_DISETUJUI`; ambulans, mobil pemadam, sepeda, karang, ikan, alat setrum, susu kotak, dan surat hanya disebut di teks. Tidak ada permintaan aset untuk Sesi C. Satu catatan: `npc_petugas_bawah_diam` di K-72 berseragam petugas puskesmas. Karena puskesmas dan kantor desa berbagi halaman di Z7, gambar itu bisa dibaca sebagai petugas layanan; bila pemilik proyek menilai kurang cocok, petugas di K-72 cukup disebut di teks dan set tokohnya hanya warga.

Tokoh per zona di Paket variasi 40 (set tokoh kejadian lama tidak diubah):

| Zona | Tokoh | Kembar dalam zona? |
|---|---|---|
| Z1 | Warga 1 menunjuk (K-41); warga 2 dan ibu menggendong bayi (K-55); Nara, Gita, dan S1 (K-01); warga 3 dan anak SD 2 (K-57); Pak Made dan nenek (K-58) | Tidak |
| Z2 | S6 (K-42); Bu Ratih dan Sinta (K-51); Nara dan Dimas (K-59); Komang (K-60); S5 (K-61) | Tidak |
| Z3 | Sinta, Wayan, dan nenek (K-43); Gita dan anak SD 2 (K-47); warga 1 menunjuk (K-62); S2 (K-63); warga 3 dan motor (K-64) | Tidak |
| Z4 | S4 (K-44); Wayan dan pedagang (K-52); Bayu, pedagang, warga 1 menunjuk, dan tiang kamera (K-07); warga 2 (K-65); anak SD 1 dan S2 (K-66) | Pedagang (K-07 dan K-52), kembar yang sudah ada sejak PB-2 |
| Z5 | Polisi dan warga 2 (K-45); Bayu dan warga 1 (K-53); Sinta, S4, dan meja panitia (K-09); Dimas (K-67); warga 3 dan Pak Made (K-68) | Tidak |
| Z6 | S1 dan warga 2 (K-48); Komang dan warga 1 (K-49); S4 (K-69); Nara dan Gita (K-70); warga 3 (K-71) | Tidak |
| Z7 | Nara, Dimas, dan nenek (K-46); ibu dan warga 3 (K-50); Wayan dan gerobak (K-14); petugas dan warga 2 (K-72); Sinta dan warga 1 (K-73) | Tidak |
| Z8 | Nara dan S3 (K-54); S2 (K-56); S1 memegang HP (K-16); S4 (K-74); S5 memegang HP (K-75) | Tidak |

Latar setiap naskah baru mengikuti tabel latar di `NASKAH.md`: Z1 gang berpagar, Z2 halaman sekolah dekat kantin (atau ruang kelas, seperti K-51), Z3 dekat halte dan zebra cross, Z4 lorong pasar, Z5 sekitar bale, Z6 lapangan taman di tepi sungai, Z7 halaman bersama puskesmas dan kantor desa, dan Z8 sekitar warung berwifi.

### Giliran penulisan (usulan 5)

Saran (a): satu giliran untuk setiap dua zona, sehingga tokoh dan latar satu zona dinilai bersama, dan setiap giliran memuat beberapa bentuk.

| Giliran | Naskah | Bentuk | Peninjauan khusus | Yang ditinjau pemilik proyek | Frasa persetujuan |
|---|---|---|---|---|---|
| PB-3a | K-57 sampai K-61 (5), Z1 dan Z2 | Urutkan, Pilih beberapa, Dua pilihan, Kelompokkan, Susun kata | — | Isi kelima naskah, urutan pindah tempat tinggal (K-57), peran Nara yang keliru (K-59), bela negara tanpa unsur militer (K-61), rujukan JR-58 sampai JR-61, tangkapan layar, berkas baru `NASKAH-TAMBAHAN-3.md`, dan saringan uji `naskah-tambahan-2-cocok` | "Setuju: PB-3a" |
| PB-3b | K-62 sampai K-66 (5), Z3 dan Z4 | Urutkan, Pilih kalimat, Pasangkan, Susun kata, Pilih beberapa | — | Urutan hak utama (K-62), pasangan fasilitas jalan (K-64), dua susunan benar (K-65), rujukan JR-62 sampai JR-66, tangkapan layar | "Setuju: PB-3b" |
| PB-3c | K-67 sampai K-71 (5), Z5 dan Z6 | Pasangkan, Kelompokkan, Pilih kalimat, Pasangkan, Susun kata | K-71 (keselamatan anak) | Pasangan peran lembaga (K-67), pernyataan UU Desa (K-68), tema karang dengan rujukan lama (K-69), peninjauan khusus K-71, rujukan JR-67 sampai JR-71, tangkapan layar | "Setuju: PB-3c" |
| PB-3d | K-72 sampai K-75 (4), Z7 dan Z8 | Kelompokkan, Urutkan, Pilih kalimat, Pilih beberapa | — | Label Warga dan Petugas (K-72), urutan meminta informasi publik (K-73), rujukan JR-72 dan JR-73, rangkuman Paket variasi 40 di `NASKAH-TAMBAHAN-3.md`, tangkapan layar | "Setuju: PB-3d" |
| Spesifikasi | `specs/JS-05-semai-tambahan-3.md` | — | — | DRAF teks paket, catatan versi, pesan semai, dan pemeriksaan kode di kedua konsol | "Spesifikasi disetujui: semai tambahan ketiga" |
| Build dan Test | `bank-tambahan-3.json`, `semai.mjs`, uji, laporan | — | — | Hasil uji, lalu push dan daftar periksa manual | "Diterima: semai tambahan ketiga" |

Setiap giliran ditulis langsung di folder repositori (mode folder lokal), diperiksa dengan `periksaKejadian` dan skema isi kejadian konsol dengan sasaran tanpa galat dan tanpa peringatan, dan diserahkan dengan tangkapan layar pratinjau (HP 610 × 343: pilihan, umpan balik, dan untuk Urutkan, Pasangkan, Kelompokkan, serta Susun kata juga tampilan di tengah proses; laptop 1280 × 720: dialog Langkah 1) yang disimpan di `naskah/tambahan/pratinjau/`, seperti KT-B30. Untuk K-01, K-07, K-09, K-14, dan K-16 tidak ada naskah atau pratinjau baru.

Pilihan (b): giliran per bentuk, seperti PB-2: PB-3a Pilih kalimat dan Dua pilihan (4), PB-3b Pilih beberapa dan Kelompokkan (6), PB-3c Urutkan dan Pasangkan (6), PB-3d Susun kata (3). Format per bentuk lebih mudah dibandingkan, tetapi tokoh satu zona tersebar di beberapa giliran.

### Paket variasi 40 (usulan 8)

| | |
|---|---|
| Nama | Paket variasi 40 (16 karakter; batas 40, juga untuk judul paket di layar latihan) |
| Deskripsi | Empat puluh kejadian dengan delapan cara menjawab, lima di setiap zona. (71 karakter; batas 160) |
| Isi | 40 kode menurut urutan kode: K-01, K-07, K-09, K-14, K-16, K-41 sampai K-56, dan K-57 sampai K-75 (nomor sementara) |
| Status | Aktif, seperti paket lain. Baru bisa dipakai ruang biasa dan kode latihan sesudah ke-40 kejadiannya terbit dan semua rujukannya terverifikasi di basis data itu; sebelumnya hanya ruang uji |

Kecocokan dengan lama ronde dan latihan. Perkiraan memakai sasaran PRD 16 (sedikitnya 10 kejadian per siswa dalam 15 menit) dan ruang 40 siswa. Arahan bentuk yang muncul saat siswa pertama kali bertemu sebuah bentuk dalam satu ronde menambah sedikit waktu baca.

| Lama | Perkiraan kejadian per siswa | Perkiraan jawaban per kejadian (40 siswa) | Catatan |
|---|---|---|---|
| Ronde 5 menit | 3–4 | 3–4 | Siswa baru sempat mencoba sedikit bentuk, dan pembahasan per kejadian tipis. Untuk 5 menit tetap disarankan "Paket variasi 8" |
| Ronde 10 menit | 6–7 | 6–7 | Bisa dipakai; pembahasan pilih beberapa kejadian saja |
| Ronde 15 menit (bawaan) | sekitar 10 | sekitar 10 | Cocok. Setiap siswa bertemu banyak bentuk, dan setiap kejadian punya cukup jawaban untuk pembahasan |
| Ronde 20 menit | sekitar 13 | sekitar 13 | Cocok |
| Latihan 5 atau 10 menit | 3–7 | — | Cocok. Paket besar membuat "Latihan lagi" sering memunculkan kejadian lain, dan rekap tetap menampilkan pembahasan setiap kejadian yang dijawab |

Paket ini cocok sebagai pilihan admin untuk "Latihan tanpa kode", sesudah semua kejadiannya terbit di produksi.

### Kode di konsol (usulan 9)

Ringkasan hasil percobaan 6: kode terbesar di konsol uji kemungkinan K-63 atau K-64 (kejadian percobaan "Sebelum rilis" v1.3), dan di konsol produksi kemungkinan K-56 atau K-57. Id rujukan terbesar kemungkinan JR-57 di keduanya, tetapi tidak tercatat. Jadi nomor K-57 dan JR-58 belum aman sampai diperiksa.

Cara memeriksa (sekitar 5 menit per konsol): masuk konsol sebagai admin → **Bank kejadian** → lihat kode terbesar di daftar (bila daftar diurutkan menurut kode, baris terakhir), dan catat apakah kejadian di atas K-56 pernah dipakai ruang → **Rujukan** → lihat id terbesar → **Paket** → pastikan belum ada paket bernama "Paket variasi 40". Ulangi di konsol produksi.

### Semai tambahan ketiga (usulan 10)

Rinciannya ditetapkan di spesifikasi `specs/JS-05-semai-tambahan-3.md` sesudah PB-3d, mengikuti pola semai tambahan kedua:

1. **Berkas data** `server/jejak-setara/seed/bank-tambahan-3.json`: 16 rujukan baru, 19 kejadian baru, dan "Paket variasi 40" (aktif) yang berisi 40 kode dari bank awal, bank tambahan kedua, dan bank tambahan ketiga. Isinya sama huruf demi huruf dengan naskah di `naskah/tambahan/` dan `NASKAH-TAMBAHAN-3.md`.
2. **Daftar bank tambahan** di `semai.mjs`: entri ketiga dengan penanda `semai_tambahan_3`, yang hanya berjalan bila penanda `semai_bank_awal`, `semai_tambahan_1`, dan `semai_tambahan_2` sudah ada, karena paket dan rujukannya memakai ketiganya. Pola semua atau tidak sama sekali (KT-B16) untuk kode kejadian baru, nomor rujukan baru, dan nama paket. Id memakai `DASAR_ID` yang sama. SQL bank awal, bank tambahan pertama, dan bank tambahan kedua tetap sama byte demi byte (SHA-256), dan `JEJAK_SEMAI_TANPA_TAMBAHAN=1` melewati ketiga bank tambahan, jadi tidak perlu Permintaan perubahan `server-lokal.mjs`.
3. **Uji pencocok dan uji bank:**
   - `naskah-tambahan-3-cocok.test.ts`: folder hanya berisi naskah baru di rentangnya; tabel `NASKAH-TAMBAHAN-3.md` sama dengan naskah; isi bank sama huruf demi huruf dengan naskah untuk setiap bentuk (pembantu `naskah-urai.ts` sudah membaca ketujuh bentuk sejak semai kedua); pustaka rujukan, set tokoh, dan daftar paket sama dengan bank.
   - `bank-tambahan-3.test.ts`: skema bank; `periksaKejadian` 0 galat dan 0 peringatan; setiap rujukan baru dipakai dan berstatus belum; paket berisi tepat 40 kode yang semuanya ada di bank awal, bank tambahan kedua, atau bank tambahan ketiga; lima kejadian per zona dan lima per bentuk; tanpa tokoh kembar di satu zona selain pedagang di Z4; semai lokal di SQLite dengan migrasi `server/jejak-setara/migrations/` (sekali saja, tidak menimpa, dan tertunda bila ada kode bentrok).
4. **Perintah di Test:** `content:check:jejak` (pembanding 15 berkas dan 506 uji), `test:jejak`, `test:jejak:server`, `build:jejak`, serta semai lokal sungguhan dengan wrangler, dijalankan di salinan kerja Sesi B.
5. **Sesudah push:** "Jejak: uji" menyemai bank ketiga ke lingkungan uji (langkah semai yang sudah ada). Produksi menerimanya saat "Jejak: produksi" berikutnya, jadi Permintaan A-20 meminta Sesi A mencatatnya di catatan rilis berikutnya.

Permintaan A-20 (diajukan bila Plan disetujui, isi finalnya dari spesifikasi): (1) Architecture bagian 3 dan 10.6: catatan semai tambahan ketiga; (2) `PLAN.md`: status PB-3; (3) catatan rilis berikutnya: produksi menerima semai tambahan ketiga dan "Paket variasi 40", dan Peninjau perlu memverifikasi rujukan baru dan menerbitkan kejadian baru (serta menyelesaikan K-41 sampai K-56) sebelum paket itu dipakai ruang biasa.

### Usulan

1. **Susunan paket (KT-B32).**
   - (a, saran) 5 kejadian untuk setiap bentuk: K-41 sampai K-56 dipakai ulang, ditambah lima Pilih satu dari bank awal, sehingga naskah baru 19 (tabel "Susunan paket").
   - (b) 40 naskah baru semuanya (5 per bentuk), dengan sekitar 30–35 rujukan baru dan delapan giliran.
2. **Sebaran zona dan bentuk, serta Pilih satu (KT-B33).**
   - (a, saran) Tabel "Sebaran zona dan bentuk", dengan K-01 (Z1), K-07 (Z4), K-09 (Z5), K-14 (Z7), dan K-16 (Z8).
   - (b) Sebaran yang sama, tetapi pemilik proyek mengganti satu atau beberapa Pilih satu dengan kejadian lain di zona yang sama (misalnya K-08 untuk K-07, K-13 untuk K-14, atau K-15 untuk K-16), atau memindahkan Pilih satu ke zona lain; Sesi B lalu menyusun ulang bentuk naskah baru agar setiap zona tetap tanpa bentuk kembar.
3. **Tema dan isi naskah baru (KT-B34).**
   - (a, saran) 19 tema di "Daftar naskah baru", termasuk K-72 dengan label Warga dan Petugas.
   - (b) Sama, tetapi K-72 memakai label Hak dan Kewajiban pengguna layanan (Pasal 18 dan Pasal 19 UU 25/2009), dan pemilik proyek boleh mengganti tema per kode. Tema cadangan: C-8 "Antre vaksin di puskesmas" (Z7), C-9 "Jalan ke pantai dipagar" (Z6; rujukan pesisir sulit diverifikasi), dan C-10 "Bendera setengah tiang" (Z5; bersinggungan dengan K-17).
4. **Dua pilihan baru (KT-B35).**
   - (a, saran) K-59 berbentuk "Siapa yang benar?", dengan Nara keliru dan Dimas benar (jawaban di B). Benar atau salah tetap dua di paket dengan jawaban seimbang.
   - (b) K-59 berbentuk Benar atau salah, misalnya pernyataan "Boleh membuka pesan di HP teman yang tertinggal bila niatnya baik." (jawaban Salah). Benar atau salah menjadi tiga di paket, dengan jawaban Salah dua kali dan Benar sekali.
5. **Giliran (KT-B36).**
   - (a, saran) Empat giliran per dua zona: PB-3a (Z1–Z2), PB-3b (Z3–Z4), PB-3c (Z5–Z6), dan PB-3d (Z7–Z8).
   - (b) Empat giliran per bentuk, seperti PB-2.
6. **Rujukan (KT-B37).**
   - (a, saran) 16 rujukan baru (JR-58 sampai JR-73, nomor sementara) dan 11 rujukan lama.
   - (b) Mengurangi rujukan baru: K-63 dan K-64 memakai satu rujukan LLAJ bersama (Pasal 28 ayat (2), Pasal 45 ayat (1), Pasal 62 ayat (2), dan Pasal 105), dan K-67 hanya memakai JR-21, JR-67, dan JR-08 tanpa Pasal 24 ayat (1) UUD. Rujukan baru menjadi 14, tetapi satu rujukan LLAJ jadi panjang dan kurang tepat untuk masing-masing kejadian.
7. **Tokoh dan aset (KT-B38).**
   - (a, saran) Hanya aset yang sudah Disetujui, tanpa permintaan untuk Sesi C; K-72 memakai `npc_petugas_bawah_diam`.
   - (b) Seperti (a), tetapi K-72 tanpa petugas di set tokoh (petugas hanya disebut di teks).
8. **Nama, deskripsi, dan pemakaian paket (KT-B39).**
   - (a, saran) "Paket variasi 40" dengan deskripsi "Empat puluh kejadian dengan delapan cara menjawab, lima di setiap zona.", aktif, disarankan untuk ronde 15 dan 20 menit serta latihan; untuk ronde 5 menit tetap "Paket variasi 8".
   - (b) Nama lain, misalnya "Paket delapan cara 40", dengan deskripsi yang sama.
9. **Kode di konsol (KT-B40).**
   - (a, saran) Pemilik proyek memeriksa kode kejadian terbesar dan id rujukan terbesar di konsol uji dan konsol produksi sekarang, sebelum PB-3a ditulis, lalu mengirim angkanya. Naskah baru dimulai sesudah kode terbesar di antara kedua konsol, dan rujukan baru sesudah id terbesar. Kejadian percobaan tidak perlu dihapus. Sampai semai ketiga berjalan di kedua basis data, sebaiknya tidak membuat kejadian atau rujukan baru di konsol mana pun; bila terpaksa, kabari Sesi B agar nomornya diperiksa lagi sebelum spesifikasi semai.
   - (b) Tanpa pemeriksaan sekarang: langsung memakai nomor dengan cadangan besar, K-81 sampai K-99 dan JR-81 sampai JR-96, lalu tetap memeriksa kedua konsol sebelum spesifikasi semai. Nomor menjadi tidak berurutan dengan K-56, dan kejadian buatan konsol berikutnya akan mendapat K-100.
10. **Semai tambahan ketiga (KT-B41).**
    - (a, saran) Seperti bagian "Semai tambahan ketiga": `bank-tambahan-3.json` dengan entri ketiga di daftar bank tambahan `semai.mjs` dan penanda `semai_tambahan_3`, spesifikasi lebih dulu, lalu Build dan Test, serta Permintaan A-20 untuk Sesi A.
    - (b) Paket disusun manual di konsol (penyusun paket JS-12) sesudah ke-19 kejadian disemai, tanpa paket di berkas semai. Berkas semai lebih kecil, tetapi paket harus dibuat dua kali (uji dan produksi) dan bisa berbeda isinya.

### Risiko

1. **Kode bentrok di konsol.** Hasil percobaan 6 dan usulan 9. Satu kejadian percobaan berkode sama menunda seluruh semai ketiga.
2. **Rujukan baru belum diverifikasi.** Beberapa nomor baru terbaca di sumber sekunder saja (JR-58, JR-59, JR-62, JR-66, JR-67, JR-71), dan lima undang-undang perlu dipastikan tidak diubah UU lain (JR-58, JR-69, JR-70, JR-71, JR-67). Bila sebuah pasal ternyata tidak cocok, rujukan atau temanya diganti di giliran itu.
3. **Perubahan undang-undang.** RUU Perubahan Ketiga UU LLAJ (JR-62 sampai JR-64), RUU perubahan UU Perlindungan Konsumen (JR-66), RUU perubahan UU Sisdiknas (JR-60), dan draf perubahan UU Kejaksaan (JR-67). Bila salah satunya disahkan sebelum semai, rujukannya ditinjau ulang.
4. **Kesiapan paket di produksi.** Paket memakai K-41 sampai K-56, yang di produksi masih menunggu verifikasi dan penerbitan sejak rilis v1.3. Paket baru siap dipakai ruang biasa sesudah ke-40 kejadiannya terbit dan semua rujukannya terverifikasi.
5. **Kepekaan.** K-71 perlu peninjauan khusus, dan tujuh kejadian lain punya catatan kepekaan.
6. **Kemiripan dengan kejadian lama.** Tujuh belas tema bersinggungan dengan kejadian lama, dengan beda arah pelajaran yang ditulis di catatan.
7. **Gulir di HP kecil.** Bentuk Pilih kalimat dan Pasangkan paling dekat ke batas tinggi di HP 610 × 343 (temuan JS-27a dan JS-27c). Naskah ditulis lebih pendek dari batas, dan tangkapan layar setiap giliran memperlihatkan hasilnya.
8. **Pembahasan di ronde pendek.** Dengan 40 kejadian, ronde 5 menit menghasilkan sedikit jawaban per kejadian (usulan 8).
9. **Pekerjaan Peninjau.** 16 rujukan baru dan 19 kejadian baru per basis data (sekitar 45–60 menit), ditambah sisa verifikasi PB-2 di produksi.

### Yang perlu dijawab di gerbang ini

1. Pilihan untuk usulan 1 sampai 10 (misalnya "Setuju: PB-3" untuk semua saran a, atau sebutkan nomor yang berbeda, misalnya "Setuju: PB-3, usulan 4b").
2. Hasil pemeriksaan kedua konsol untuk usulan 9a: kode kejadian terbesar dan id rujukan terbesar di konsol uji dan konsol produksi, serta apakah kejadian di atas K-56 sudah dipakai ruang.

## Keputusan Plan PB-3 (18 Desember 2026)

Pemilik proyek membalas "Setuju: PB-3", jadi semua saran (a) berlaku.

| Kode | Keputusan |
|---|---|
| KT-B32 | 1a: lima kejadian per bentuk; K-41 sampai K-56 dipakai ulang, ditambah lima Pilih satu, sehingga naskah baru 19 |
| KT-B33 | 2a: sebaran di tabel "Sebaran zona dan bentuk"; Pilih satu K-01 (Z1), K-07 (Z4), K-09 (Z5), K-14 (Z7), dan K-16 (Z8) |
| KT-B34 | 3a: 19 tema di "Daftar naskah baru", termasuk K-72 berlabel Warga dan Petugas |
| KT-B35 | 4a: K-59 berbentuk "Siapa yang benar?", Nara keliru dan Dimas benar (jawaban di B) |
| KT-B36 | 5a: empat giliran per dua zona (PB-3a Z1–Z2, PB-3b Z3–Z4, PB-3c Z5–Z6, PB-3d Z7–Z8) |
| KT-B37 | 6a: 16 rujukan baru (JR-58 sampai JR-73, nomor sementara) dan 11 rujukan lama |
| KT-B38 | 7a: hanya aset yang sudah Disetujui; K-72 memakai `npc_petugas_bawah_diam` |
| KT-B39 | 8a: "Paket variasi 40" dengan deskripsi di usulan 8, aktif |
| KT-B40 | 9a: pemilik proyek memeriksa kode terbesar di kedua konsol. Hasilnya belum dikirim saat PB-3a ditulis, jadi PB-3a sampai PB-3d memakai nomor Plan, seperti PB-2a (KT-B28). **Hasil (18 Des 2026):** konsol uji dan konsol produksi sama-sama berhenti di K-56 dan JR-57, dan belum ada paket bernama "Paket variasi 40". Nomor K-57 sampai K-75 dan JR-58 sampai JR-73 tetap |
| KT-B41 | 10a: semai tambahan ketiga dengan `bank-tambahan-3.json` dan penanda `semai_tambahan_3`, spesifikasi lebih dulu |
| Permintaan A-20 | Diajukan bersama spesifikasi semai tambahan ketiga, karena isi finalnya mengikuti spesifikasi itu (Plan PB-3, bagian "Semai tambahan ketiga") |

Satu penyesuaian dari Plan, ditemukan saat menulis PB-3a: teks JR-58 menjadi "UU No. 23 Tahun 2006, Pasal 2 huruf a, Pasal 3, dan Pasal 15". "Pasal 2 huruf a" (hak memperoleh dokumen kependudukan) ditambahkan untuk hak di kartu dampak K-57, dan "sebagaimana telah diubah dengan UU No. 24 Tahun 2013" dihapus karena ketiga pasal itu tidak termasuk yang diubah UU 24/2013 (gaya JR-56). Alasannya di `tambahan/K-57.md`.

## Plan PB-2 (K-41 sampai K-56, variasi cara menjawab)

Entri Plan untuk Permintaan PB-2 dari Sesi A (spesifikasi JS-27, bagian "Permintaan untuk Sesi B (PB-2)"): 16 naskah kejadian baru, K-41 sampai K-56, untuk tujuh bentuk Langkah 1 baru, lalu semai tambahan kedua `server/jejak-setara/seed/bank-tambahan-2.json` dengan paket aktif "Paket variasi 8" (templat AGENTS 12.1). Plan ini hanya mengubah `naskah/STATUS.md`. Naskah, semai, spesifikasi, dan laporan baru dibuat sesudah pemilik proyek membalas "Setuju: PB-2".

Semua rujukan baru berstatus **belum** dan bercatatan **perlu verifikasi**. Nomor pasalnya sudah dicari di sumber saat Plan ini disusun (bagian "Hasil percobaan dan pemeriksaan", butir 3), tetapi itu baru pra-pemeriksaan. Bunyi lengkapnya dibaca lagi di giliran masing-masing (KT-B7), dan tanda Terverifikasi hanya diberikan Peninjau di konsol sesudah mencocokkan dengan JDIH.

| | |
|---|---|
| Status | **Disetujui (13 Des 2026)**: "Setuju: PB-2", semua saran (a). Ke-16 naskah (PB-2a sampai PB-2d) disetujui 14 Des 2026. Spesifikasi semai tambahan kedua ditulis 14 Des 2026 dan menunggu "Spesifikasi disetujui: semai tambahan kedua". Daftar dan status per kejadian ada di `tambahan/NASKAH-TAMBAHAN-2.md` |
| Memenuhi | Isi bank untuk JFR-15, JFR-16, dan JFR-45 dengan bentuk Langkah 1 baru (JS-27, JFR-16 dan JFR-31 diubah), serta paket untuk JFR-46 |
| Bergantung pada | JS-27a sampai JS-27d di `main` (commit `4523af8`, 13 Des 2026), temuannya diterima pemilik proyek; semai bank awal dan semai tambahan pertama (Selesai 23 Nov 2026), karena naskah baru memakai ulang JR-28, JR-31, dan JR-35 dari bank tambahan pertama |
| Berkas yang dibuat atau diubah | Sekarang: `naskah/STATUS.md`. Sesudah disetujui, per giliran: `naskah/tambahan/K-41.md` sampai `K-56.md`, berkas baru `naskah/tambahan/NASKAH-TAMBAHAN-2.md` (usulan 4), tangkapan layar pratinjau (usulan 10), dan `naskah/STATUS.md`. Sesudah PB-2d: baru `server/jejak-setara/seed/bank-tambahan-2.json`, `specs/JS-05-semai-tambahan-2.md`, `tests/JS-05-semai-tambahan-2-hasil.md`, dan uji `naskah-tambahan-2-cocok.test.ts` serta `bank-tambahan-2.test.ts`; diubah `scripts/jejak-setara/semai.mjs` dan pembantu uji `naskah-urai.ts`. `bank-awal.json`, `bank-tambahan-1.json`, keluaran SQL keduanya, naskah K-01 sampai K-40, `NASKAH.md`, dan `NASKAH-TAMBAHAN.md` tidak diubah |
| Migrasi D1 | Tidak ada; bentuk baru tersimpan di `isi_json` (JS-27, P-41) |
| Pesan protokol baru atau berubah | Tidak ada. Ruang yang memakai kejadian ini memerlukan HP dengan `PROTOKOL_TAMBAHAN` 2 (JS-27, P-44), yang sudah berjalan di lingkungan uji |
| Aset yang dibutuhkan | Tidak ada aset baru. Semua tokoh memakai kunci yang sudah ada di `KUNCI_ASET_DISETUJUI`; benda lain hanya disebut di teks |
| Hasil percobaan risiko | Bagian "Hasil percobaan dan pemeriksaan" di bawah |
| Keputusan terbuka | KT-B21 sampai KT-B30 (usulan 1 sampai 10). Usulan 11 berupa Permintaan A-19. Pertanyaan untuk pemilik proyek di bagian "Yang perlu dijawab di gerbang ini" |
| Dependensi baru | Tidak ada |
| Risiko | Bagian "Risiko" di bawah |
| Ukuran | L: 16 naskah dalam empat giliran, 14 rujukan baru, format naskah per bentuk, semai tambahan kedua dengan spesifikasi, Build, dan Test |

### Hasil percobaan dan pemeriksaan

Dikerjakan 13 Desember 2026 pada salinan `main` commit `4523af8` ("JS-27d: keputusan temuan") di luar repositori; repositori tidak diubah.

1. **Titik awal hijau.** `install --frozen-lockfile` (Node 22.23.5, pnpm 11.25.0) lalu `content:check:jejak`: 13 berkas, 401 uji lulus. Angka ini menjadi pembanding di Test semai tambahan kedua.
2. **Bentuk sudah diterima mesin.** Skema isi (`inti/konten/skema.ts`) dan pratinjau (`pemain/pratinjau.ts`) sudah menerima ketujuh bentuk (Catatan Build JS-27d butir 1), jadi naskah bisa dipratinjau dengan `?pratinjau=1` tanpa kode baru. Batas panjang per isian sudah ada di `PANJANG_KONTEN`. Tidak ada permintaan perubahan kode untuk Sesi A.
3. **Pra-pemeriksaan pasal untuk Plan.** Nomor setiap rujukan baru di bagian "Rujukan baru" dicari di naskah resmi atau, bila naskah resmi belum terbaca, di sumber sekunder (kolom "Yang perlu dicek"). Satu koreksi dari ingatan awal: kewajiban masyarakat dalam UU 43/2007 ada di **Pasal 6 ayat (1)**, bukan Pasal 8; Pasal 8 berisi kewajiban pemerintah daerah. Dua nomor baru terbaca dari sumber sekunder saja, yaitu Pasal 277 UU 17/2023 (kewajiban pasien) dan Pasal 19 ayat (3) UU 24/2011 (iuran peserta bukan pekerja), jadi keduanya dibaca langsung di giliran masing-masing.
4. **Huruf kapital.** Daftar `NAMA_DIRI` berisi 16 kata (Bapak, Bayu, Bu, Dimas, Gita, Ibu, Komang, Made, Nara, Nenek, Pak, Raka, Ratih, Sinta, Tuli, Wayan). Kata seperti "Indonesia Raya", "Puskesmas", atau "Bhabinkamtibmas" di tengah kalimat memicu peringatan `KAPITAL_TENGAH`, sedangkan uji bank mewajibkan 0 peringatan. Karena itu naskah memakai "lagu kebangsaan", "puskesmas", dan "polisi yang bertugas di desa". Singkatan huruf besar (RT, JKN, TPS, PBB) tidak memicu peringatan.
5. **Semai.** `semai.mjs` menulis satu bank tambahan saja (`JALUR_TAMBAHAN` = `bank-tambahan-1.json`, penanda `semai_tambahan_1`), jadi semai tambahan kedua perlu perubahan di berkas itu (usulan 9). `bacaBank` di `semai.mjs` hanya memeriksa bentuk dasar; pemeriksaan isi per bentuk dijalankan `content:check:jejak`.
6. **Kode yang mungkin sudah terpakai di konsol uji.** Pemeriksaan manual AC-19 JS-27 (spesifikasi JS-27, "Manual di lingkungan uji", langkah 1) meminta pemilik proyek membuat satu kejadian berbentuk baru di konsol untuk setiap bagian. Konsol memberi kejadian baru kode terbesar ditambah satu, jadi kejadian percobaan itu memakai **K-41, K-42, dan seterusnya**. Bila sudah ada, semai tambahan kedua tertunda (pola semua atau tidak sama sekali, KT-B16) sampai kejadian itu dihapus. Kejadian yang sudah dipakai ruang tidak bisa dihapus (konsol menjawab `MASIH_DIPAKAI`). Pemilik proyek perlu memeriksanya sebelum giliran PB-2a ditulis (usulan 8).
7. **Kejadian uji K-901 sampai K-907** ada di `e2e/jejak-setara/data/kejadian-variasi.json` dan tidak pernah disemai. Isinya dipakai sebagai contoh bentuk, tetapi temanya tidak diulang: tema ibadah (K-901, K-906), menjaga adik (K-902), boncengan Dimas (K-903), sampah (K-904), melapor perundungan (K-905), dan Wayan bersekolah (K-907) tidak dipakai lagi.
8. **Peta.** "Paket variasi 8" berisi satu kejadian per zona, jadi di ruang lebih dari 50 pemain memakai 2 dari 12 titik per zona. Gabungan ke-16 kejadian baru (dua per zona) memakai 4 dari 12 titik. Keduanya jauh di bawah batas aman 6 kejadian per zona (Plan naskah tambahan, hasil percobaan 1).
9. **Kemiripan.** Setiap tema dibandingkan dengan K-01 sampai K-40 menurut topik, latar, dan arah pelajarannya. Lima tema masih bersinggungan dengan kejadian lama, dan bedanya ditulis di kolom catatan: K-42 dengan K-17, K-47 dengan K-06, K-51 dengan K-30, K-52 dengan K-25 dan K-26, serta K-55 dengan K-19.
10. **Latar.** Setiap tema terjadi di latar yang ada di semua titik zonanya (tabel latar di `NASKAH.md`).

### Pembagian zona dan bentuk

Setiap zona mendapat tepat dua naskah, dan tidak ada dua bentuk sama di satu zona. "Dua pilihan" dipakai empat kali (dua Benar atau salah dan dua "Siapa yang benar?") di empat zona berbeda.

| Zona | Naskah pertama | Naskah kedua |
|---|---|---|
| Z1 Rumah dan gang | K-41 Dua pilihan (Benar atau salah) | K-55 Susun kata |
| Z2 Sekolah | K-42 Pilih kalimat | K-51 Urutkan |
| Z3 Jalan dan halte | K-43 Dua pilihan ("Siapa yang benar?") | K-47 Kelompokkan |
| Z4 Pasar | K-44 Pilih kalimat | K-52 Pasangkan |
| Z5 Balai warga | K-45 Dua pilihan (Benar atau salah) | K-53 Urutkan |
| Z6 Taman, sungai, dan pantai | K-48 Pilih beberapa | K-49 Kelompokkan |
| Z7 Puskesmas dan kantor desa | K-46 Dua pilihan ("Siapa yang benar?") | K-50 Pilih beberapa |
| Z8 Pojok gawai | K-54 Pasangkan | K-56 Susun kata |

Jumlah per bentuk: Dua pilihan 4, Pilih kalimat 2, Pilih beberapa 2, Kelompokkan 2, Urutkan 2, Pasangkan 2, dan Susun kata 2.

### Daftar naskah

Kode mengikuti urutan giliran (usulan 3). Judul paling banyak 32 karakter (dihitung: 18–30). Tokoh dan set tokoh masih usulan; set finalnya ditulis di naskah giliran masing-masing.

| Kode | Giliran | Zona | Bentuk | Judul | Inti kejadian | Langkah 1 / Jenis | Tokoh (kunci `setTokoh`) | Rujukan | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| K-41 | PB-2a | Z1 | Dua pilihan, Benar atau salah (pernyataan **Salah**) | Pajak dan jalan gang | Tetangga kesal karena jalan gang berlubang belum diperbaiki, lalu berkata akan berhenti membayar pajak bumi dan bangunan sampai jalannya diperbaiki | Pernyataan: "Warga boleh berhenti membayar pajak bila jalan di depan rumahnya belum diperbaiki." / Pengabaian kewajiban | Tetangga (`npc_warga1_bawah_menunjuk`) | JR-44, JR-45, JR-11 | Keluhannya wajar dan tidak dipermalukan. Pilihan tepat Langkah 2: tetap membayar sambil menyampaikan keluhan lewat RT atau musyawarah desa. Hak di kartu dampak: menyampaikan pendapat dan keluhan; kewajiban: membayar pajak |
| K-42 | PB-2a | Z2 | Pilih kalimat | Mengobrol saat lagu kebangsaan | Upacara Senin dimulai, petugas meminta peserta bersikap sempurna, tetapi dua teman di barisan belakang tetap mengobrol sambil memainkan topi saat lagu kebangsaan dinyanyikan | "Kalimat mana yang menunjukkan kewajiban yang diabaikan?" (kalimat ke-2) / Pengabaian kewajiban | Teman (`npc_siswa6_bawah_diam`); petugas upacara hanya disebut di teks | JR-46 | Beda dengan K-17: K-17 tentang keadaan bendera, K-42 tentang sikap saat lagu kebangsaan. Kalimat ketiga dibuat wajar (bukan pengecoh yang jelas salah) |
| K-43 | PB-2a | Z3 | Dua pilihan, "Siapa yang benar?" | Bangku halte untuk siapa? | Bangku halte penuh remaja, sementara seorang nenek berdiri menunggu angkot. Sinta dan Wayan berbeda pendapat | "Siapa yang benar?" A: "Wayan: Bangku halte milik siapa saja yang datang lebih dulu." B (benar): "Sinta: Orang yang lebih membutuhkan, seperti nenek, perlu didahulukan." / Pengabaian kewajiban | Sinta, Wayan, nenek (`npc_sinta_bawah_diam`, `npc_wayan_bawah_diam`, `npc_nenek_bawah_diam`) | JR-07, JR-04 | Tanpa rujukan baru. Pendapat Wayan masuk akal bagi siswa (siapa cepat dia dapat). Beda dengan K-06: bukan menyeberang, tetapi berbagi fasilitas umum |
| K-44 | PB-2a | Z4 | Pilih kalimat | Uang kembalian palsu | Temanmu yang menjaga lapak keluarganya menerima uang lima puluh ribuan yang ternyata palsu. Ia ingin memakainya untuk membayar di lapak lain agar tidak rugi | "Kalimat mana yang menunjukkan kewajiban yang hendak diabaikan?" (kalimat ke-3) / Pengabaian kewajiban | Teman penjaga lapak (`npc_siswa4_bawah_diam`) | JR-47, JR-05 | Beda dengan K-28 (menolak uang koin): undang-undangnya sama, larangannya lain. Temanmu tidak disalahkan karena tertipu; pilihan tepat Langkah 2: tidak membelanjakannya dan menanyakan cara melapor ke bank atau polisi bersama orang tua |
| K-45 | PB-2a | Z5 | Dua pilihan, Benar atau salah (pernyataan **Benar**) | Siapa yang menjaga kampung? | Sandal dan helm warga beberapa kali hilang di bale. Polisi yang bertugas di desa datang membantu warga menghidupkan lagi ronda, tetapi ada warga yang menganggap keamanan hanya urusan polisi | Pernyataan: "Menjaga keamanan lingkungan juga hak dan kewajiban warga, bukan hanya tugas polisi." / Pengabaian kewajiban | Polisi (`npc_polisi_bawah_diam`), warga (`npc_warga2_bawah_diam`) | JR-48 | Polisi digambarkan membantu, dan polisi tetap kekuatan utama (Pasal 30 ayat (2)). Remaja tidak ikut ronda malam; pilihan tepat Langkah 2 membantu sesuai umur (jadwal, mengingatkan keluarga), dan pilihan berisiko mengejar pencuri sendiri |
| K-46 | PB-2a | Z7 | Dua pilihan, "Siapa yang benar?" | Malu bertanya soal obat | Nenek baru diperiksa di puskesmas, tetapi belum paham cara meminum obatnya dan malu bertanya. Nara dan Dimas berbeda pendapat | "Siapa yang benar?" A (benar): "Nara: Nenek boleh bertanya kepada petugas sampai paham." B: "Dimas: Jangan bertanya, nanti petugasnya terganggu." / Pelanggaran hak | Nara, Dimas, nenek (`npc_nara_bawah_diam`, `npc_dimas_bawah_diam`, `npc_nenek_bawah_diam`) | JR-49, JR-13 | Petugas digambarkan membantu begitu ditanya. Naskah tidak memberi saran medis apa pun, hanya hak bertanya. Dimas digambarkan sungkan, bukan nakal |
| K-47 | PB-2b | Z3 | Kelompokkan (label **Hak** dan **Kewajiban**, 2 dan 2) | Menyeberang lewat mana? | Gita dan temannya hendak berlari menyeberang di tengah jalan dekat halte, padahal ada trotoar dan zebra cross beberapa langkah dari situ | "Mana yang hak pejalan kaki, mana yang kewajibannya?" / Pengabaian kewajiban | Gita, anak SD (`npc_gita_bawah_diam`, `npc_anak2_bawah_diam`) | JR-50, JR-19 | Beda dengan K-06: K-06 menanyakan kewajiban pengendara mendahulukan penyeberang, K-47 menanyakan kewajiban pejalan kaki sendiri. Contoh pernyataan: "Mendapat trotoar dan tempat menyeberang" (Hak), "Menyeberang di tempat penyeberangan" (Kewajiban) |
| K-48 | PB-2b | Z6 | Pilih beberapa (**2 benar**) | Komunitas skateboard diusir | Komunitas skateboard remaja berlatih di sudut taman yang sepi. Seorang bapak meminta mereka pergi dan melarang remaja berkumpul di taman, karena pernah melihat orang jatuh di jalur lari | "Mana saja hak komunitas itu di taman?" Benar: berkumpul bersama di ruang publik; menyampaikan pendapat kepada pengelola taman. Keliru: meluncur di jalur lari kapan saja; melarang warga lain memakai sudut itu / Pelanggaran hak | Remaja (`npc_siswa1_bawah_diam`), bapak (`npc_warga2_bawah_diam`) | JR-11, JR-15, JR-04 | Tanpa rujukan baru. Kekhawatiran bapak itu masuk akal; pilihan tepat Langkah 2: menjelaskan dengan sopan dan menawarkan aturan bersama lewat pengelola taman. Beda dengan K-12: K-12 tentang remaja yang menguasai lapangan, K-48 tentang remaja yang hendak diusir |
| K-49 | PB-2b | Z6 | Kelompokkan (label **Hak** dan **Kewajiban**, 1 dan 3) | Perpustakaan keliling | Mobil perpustakaan keliling datang ke taman setiap Minggu. Buku yang dipinjam Komang basah terkena hujan, dan temannya menyarankan diam saja saat mengembalikan | "Mana yang hak peminjam, mana yang kewajibannya?" / Pengabaian kewajiban | Komang, petugas perpustakaan (`npc_komang_bawah_diam`, `npc_warga1_bawah_diam`) | JR-51 | Komang digambarkan jujur dan bermartabat, dan yang menyarankan diam adalah teman tanpa nama di teks. Sebaran 1 dan 3 dipilih agar jawaban tidak bisa ditebak dari pola "selalu dua-dua" |
| K-50 | PB-2b | Z7 | Pilih beberapa (**3 benar**) | Iuran JKN saat sehat | Di halaman puskesmas, tetangga berkata iuran jaminan kesehatan sebaiknya dibayar hanya saat sakit, karena rugi membayar saat sehat | "Mana saja yang benar tentang iuran JKN?" Benar: wajib dibayar setiap bulan walau sedang sehat; iuran yang sehat ikut membantu peserta yang sakit; ada peserta yang iurannya dibayar pemerintah. Keliru: cukup dibayar saat sakit / Pengabaian kewajiban | Ibu (ibu Nara), tetangga (`npc_ibu_bawah_diam`, `npc_warga3_bawah_diam`) | JR-52, JR-53 | Kepekaan: keluarga yang tidak mampu tidak disalahkan; pilihan ketiga menyebut bantuan iuran (UU 24/2011, Pasal 1 angka 7 hanya sebagai latar). Tanpa angka iuran dan tanpa nama kelas layanan |
| K-51 | PB-2c | Z2 | Urutkan | Simulasi gempa di sekolah | Sekolah mengadakan simulasi gempa, tetapi beberapa teman menganggapnya bercanda karena "cuma latihan" | "Urutkan langkah saat gempa di kelas." Lindungi kepala di bawah meja → tunggu sampai guncangan berhenti → keluar kelas dengan tertib tanpa berlari → berkumpul di titik kumpul / Pengabaian kewajiban | Bu Ratih, Sinta (`npc_ratih_bawah_diam`, `npc_sinta_bawah_diam`) | JR-35 | Tanpa rujukan baru. Beda dengan K-30: K-30 tentang mengikuti tanda bahaya banjir yang sungguhan, K-51 tentang urutan menyelamatkan diri dan latihan yang dianggap remeh. Urutan langkah dicocokkan dengan panduan resmi BNPB atau Kemendikdasmen di giliran PB-2c |
| K-52 | PB-2c | Z4 | Pasangkan | Lapak sayur yang jujur | Wayan membantu lapak sayur orang tuanya. Pedagang di sebelah mengajarinya cara berdagang yang jujur, lalu Wayan tergoda menaruh tomat yang mulai busuk di bawah tomat yang segar | "Pasangkan hak pembeli dengan kewajiban penjual yang memenuhinya." Kiri: tahu keadaan barang yang dibeli; diperlakukan sama seperti orang lain; mendapat sayur seharga yang dibayar. Kanan: memberi keterangan yang jujur; tidak membeda-bedakan pembeli; menukar barang yang tidak sesuai janji; (tidak berpasangan) menjual dengan harga paling murah / Pengabaian kewajiban | Wayan, pedagang (`npc_wayan_bawah_diam`, `npc_pedagang_bawah_diam`) | JR-54, JR-31 | Pedagang digambarkan jujur dan membantu, agar Z4 tidak selalu menampilkan pedagang yang bersalah. Beda dengan K-25 dan K-26: keduanya tentang konsumen yang dirugikan, K-52 tentang hak dan kewajiban yang saling berpasangan. Kata yang sama (5 huruf atau lebih) antara butir kiri dan pasangannya dihindari (`KATA_SAMA`) |
| K-53 | PB-2c | Z5 | Urutkan | Pertama kali ke TPS | Bale menjadi TPS. Bayu, yang baru pindah dan pertama kali memilih, bertanya urutan memilih dan apakah boleh memotret surat suaranya untuk kenang-kenangan | "Urutkan langkah memilih di TPS." Serahkan undangan dan KTP-el → terima surat suara saat dipanggil → coblos di bilik suara → masukkan surat suara ke kotak, celup jari ke tinta / Pengabaian kewajiban | Bayu, petugas TPS (`npc_bayu_bawah_diam`, `npc_warga1_bawah_diam`) | JR-55 | Netral: tanpa nama calon, partai, warna, atau jenis pemilihan tertentu. Bayu hanya bertanya, jadi tetap netral dan tidak bersalah. Larangan memotret surat suara ada di peraturan KPU, bukan undang-undang, jadi hanya disebut sebagai latar di catatan dan dicek di giliran PB-2c |
| K-54 | PB-2c | Z8 | Pasangkan | Video tugas di warung | Kamu dan teman merekam video tugas kelompok di warung berwifi. Teman ingin mengunggahnya dengan wajah pengunjung lain dan memakai gambar dari internet tanpa menyebut pembuatnya | "Pasangkan kebiasaan daring dengan hak orang lain yang dijaganya." Kiri: meminta izin sebelum mengunggah wajah orang; mencantumkan nama pembuat gambar; memeriksa kabar sebelum membagikannya. Kanan: perlindungan diri pribadi; hak moral pencipta; memperoleh informasi yang benar; (tidak berpasangan) hak atas pendidikan / Pengabaian kewajiban | Nara, teman (`npc_nara_bawah_diam`, `npc_siswa3_bawah_diam`) | JR-05, JR-28, JR-14 | Tanpa rujukan baru. Tanpa nama aplikasi. Beda dengan K-15 dan K-22: keduanya tentang satu pelanggaran, K-54 tentang kebiasaan yang menjaga tiga hak berbeda |
| K-55 | PB-2d | Z1 | Susun kata | Antre di keran umum | Musim kemarau, air keran umum di ujung gang mengalir kecil. Seorang tetangga mengisi banyak jeriken untuk mencuci motor, sementara ibu yang menggendong bayi menunggu giliran mengambil air minum | Awalan: "Setiap warga berhak". Kepingan: atas · air · bersih · untuk · kebutuhan · sehari-hari (satu susunan benar) / Pelanggaran hak | Tetangga, ibu menggendong bayi (`npc_warga2_bawah_diam`, `npc_ibubayi_bawah_diam`) | JR-56, JR-04 | Tetangga tidak dipermalukan; pilihan tepat Langkah 2: mengusulkan dengan sopan giliran untuk kebutuhan minum lebih dulu. Beda dengan K-19 (gang tertutup pasir): K-55 tentang berbagi air untuk kebutuhan pokok |
| K-56 | PB-2d | Z8 | Susun kata | Ajakan judi daring | Di warung berwifi, teman memperlihatkan "game" yang menjanjikan uang bila mengisi saldo, lalu mengajakmu membagikan tautannya agar ia mendapat bonus | Awalan: "Setiap orang dilarang". Kepingan: menyebarkan · tautan · yang · berisi · perjudian (satu susunan benar) / Pengabaian kewajiban | Teman (`npc_siswa2_bawah_diam`) | JR-57, JR-01 | **Keselamatan anak.** Tanpa nama situs, aplikasi, cara bermain, atau angka; teman tidak dipermalukan; pilihan tepat Langkah 2: tidak membagikan dan bercerita kepada orang tua atau guru |

Pilihan Langkah 1 di tabel ini adalah arah isi, bukan teks final. Teks final, umpan balik, Langkah 2, dan kartu dampak ditulis di giliran masing-masing dengan batas panjang P-2 sampai P-9.

### Aturan per bentuk yang dipenuhi

| Aturan PB-2 | Cara dipenuhi |
|---|---|
| Dua pilihan Benar atau salah: dua naskah, satu pernyataan Benar dan satu Salah, tanpa sangkalan ganda | K-45 Benar dan K-41 Salah; kedua pernyataan berupa satu kalimat tanpa "tidak … tidak" |
| Dua pilihan "Siapa yang benar?": teks "{Nama}: …" paling banyak 90 karakter, kedua tokoh di set tokoh, pendapat keliru masuk akal | K-43 (Sinta dan Wayan) dan K-46 (Nara dan Dimas). Pilihan benar di 1b (K-43) dan 1a (K-46), karena bentuk ini tidak diacak |
| Pilih kalimat: situasi tepat 3 kalimat, setiap kalimat paling banyak 160 karakter, kalimat lain bagian cerita yang wajar | K-42 (benar kalimat ke-2) dan K-44 (benar kalimat ke-3); tidak ada pengecoh yang jelas salah |
| Pilih beberapa: "Mana saja …?", satu soal 2 benar dan satu 3 benar, petunjuk tidak menyebut jumlah | K-48 (2 benar) dan K-50 (3 benar). Umpan balik setiap pilihan ditulis agar masuk akal saat dipilih maupun dilewati |
| Kelompokkan: empat pernyataan paling banyak 70 karakter, sedikitnya satu naskah berlabel Hak dan Kewajiban | K-47 dan K-49 keduanya berlabel Hak dan Kewajiban (usulan 1 menyebut alternatifnya) |
| Urutkan: hanya tindakan yang urutannya benar-benar satu | K-51 (urutan menyelamatkan diri saat gempa) dan K-53 (urutan memilih di TPS); keduanya dicocokkan dengan panduan resmi di giliran PB-2c |
| Pasangkan: tiga butir kiri, empat butir kanan, satu tidak berpasangan, tanpa kata sama 5 huruf atau lebih | K-52 dan K-54; setiap naskah diperiksa `periksaKejadian` agar tanpa peringatan `KATA_SAMA` |
| Susun kata: kalimat dari kartu dampak, semua susunan lain yang tetap benar ditulis | K-55 dan K-56; kepingan dipilih agar hanya ada satu susunan benar, dan bila ternyata ada susunan lain yang tetap benar, susunan itu ikut ditulis (paling banyak 3) |

Pegangan gaya dan panjang pilihan (KT-B6) tetap berlaku untuk bentuk yang punya pilihan sejajar: selisih panjang paling banyak 20 karakter di Dua pilihan "Siapa yang benar?" dan Pilih beberapa, dan 35 karakter di Langkah 2. Posisi pilihan tepat Langkah 2 dibagi rata: 2a dan 2b masing-masing 5 kali, 2c 6 kali.

### Peninjauan khusus dan kepekaan

| Kode | Alasan | Yang dijaga |
|---|---|---|
| K-56 | Keselamatan anak (peninjauan khusus) | Tanpa nama situs, aplikasi, cara bermain, atau jumlah uang; tidak ada pilihan yang memuji keuntungan; teman tidak dipermalukan |
| K-53 | Pemilihan umum | Netral; tanpa calon, partai, warna, atau tahun pemilihan; Bayu tidak bersalah |
| K-41 | Pajak | Tidak menyalahkan warga yang mengeluh; keluhannya diarahkan ke jalur yang benar |
| K-50 | Jaminan kesehatan | Tidak menyalahkan keluarga tidak mampu; tanpa angka iuran |
| K-46 | Kesehatan | Tanpa saran medis atau nama obat; petugas membantu |
| K-45 | Polisi | Polisi digambarkan membantu; remaja tidak diminta ikut ronda malam |
| K-49 | Komang | Komang jujur dan bermartabat, bukan pelaku |

Agama, suku, dan disabilitas: tidak ada tema baru.

### Rujukan yang dipakai ulang

Rujukan ini sudah ada di pustaka konsol. Cukup pastikan isinya cocok dengan kejadian baru.

| JR | Teks rujukan | Dipakai di | Kecocokan |
|---|---|---|---|
| JR-01 | Pasal 28B ayat (2) UUD NRI 1945 | K-56 | Perlindungan anak dari bahaya judi daring |
| JR-04 | Pasal 28J ayat (1) UUD NRI 1945 | K-43, K-48, K-55 | Kewajiban menghormati hak orang lain |
| JR-05 | Pasal 28G ayat (1) UUD NRI 1945 | K-44, K-54 | Perlindungan harta benda (K-44) dan diri pribadi (K-54) |
| JR-07 | Pasal 28H ayat (2) UUD NRI 1945 | K-43 | Kemudahan dan perlakuan khusus bagi yang membutuhkan |
| JR-11 | Pasal 28E ayat (3) UUD NRI 1945 | K-41, K-48 | Menyampaikan pendapat (K-41) serta berkumpul dan berpendapat (K-48) |
| JR-13 | Pasal 28H ayat (1) UUD NRI 1945 | K-46 | Hak atas pelayanan kesehatan |
| JR-14 | Pasal 28F UUD NRI 1945 | K-54 | Hak memperoleh informasi |
| JR-15 | Pasal 28J ayat (2) UUD NRI 1945 | K-48 | Pembatasan hak demi hak orang lain dan ketertiban umum |
| JR-19 | UU No. 22 Tahun 2009 tentang LLAJ, Pasal 131 ayat (2) | K-47 | Pejalan kaki didahulukan di tempat penyeberangan |
| JR-28 | UU No. 28 Tahun 2014, Pasal 5 ayat (1) huruf a | K-54 | Hak moral pencipta mencantumkan namanya |
| JR-31 | UU No. 8 Tahun 1999, Pasal 4 huruf b dan Pasal 7 huruf g | K-52 | Barang sesuai nilai tukar, dan penggantian bila tidak sesuai |
| JR-35 | UU No. 24 Tahun 2007, Pasal 26 ayat (1) huruf a dan Pasal 27 huruf b | K-51 | Rasa aman, dan kewajiban ikut kegiatan penanggulangan bencana |

### Rujukan baru (perlu verifikasi)

Nomor JR-44 sampai JR-57 diberikan menurut kejadian pertama yang memakainya, seperti KT-B3. Teks rujukan masih usulan dan mengikuti gaya KT-B4; teks finalnya ditulis di naskah giliran masing-masing. Kolom "Yang dibutuhkan kejadian" adalah isi yang harus ada di pasal itu, bukan kutipan bunyi pasal. Status semua rujukan **belum**, dengan catatan **perlu verifikasi**.

| JR | Teks rujukan (usulan) | Dipakai di | Tautan | Yang dibutuhkan kejadian | Yang perlu dicek |
|---|---|---|---|---|---|
| JR-44 | Pasal 23A UUD NRI 1945 | K-41 | https://peraturan.go.id (UUD Perubahan Ketiga, 2001) | Pajak dan pungutan lain yang bersifat memaksa untuk keperluan negara diatur dengan undang-undang | Pasal 23A ditambahkan Perubahan Ketiga; cocokkan bunyinya di naskah perubahan itu |
| JR-45 | UU No. 1 Tahun 2022, Pasal 1 angka 21 | K-41 | https://peraturan.go.id/files/uu1-2022bt.pdf · https://jdih.kemenkeu.go.id/dok/uu-1-tahun-2022/view | Pajak daerah adalah kontribusi wajib yang bersifat memaksa, tanpa imbalan secara langsung, dan dipakai untuk keperluan daerah | Pra-Plan: bunyi angka 21 terbaca di salinan peraturan.go.id dan JDIH Kemenkeu. Pajak bumi dan bangunan perdesaan dan perkotaan termasuk pajak daerah (dicek di giliran PB-2a) |
| JR-46 | UU No. 24 Tahun 2009, Pasal 62 dan Pasal 65 | K-42 | https://peraturan.bpk.go.id/Details/38661/uu-no-24-tahun-2009 | Setiap orang yang hadir saat lagu kebangsaan diperdengarkan atau dinyanyikan wajib berdiri tegak dengan sikap hormat (Pasal 62), serta hak dan kewajiban memelihara dan menggunakan lagu kebangsaan (Pasal 65) | Pra-Plan: bunyi Pasal 62 terbaca di sumber sekunder (Hukumonline). Pasal 65 juga dipakai JR-24; pilihan memakai ulang JR-24 ada di usulan 5. Pasal 66 sampai 71 dicabut UU 1/2023, jadi naskah tidak menyebut sanksi |
| JR-47 | UU No. 7 Tahun 2011, Pasal 26 ayat (3) | K-44 | https://peraturan.bpk.go.id/Details/39182/uu-no-7-tahun-2011 · https://jdih.kemenkeu.go.id/fulltext/2011/7TAHUN2011UU.htm | Larangan mengedarkan atau membelanjakan rupiah yang diketahui palsu | Pra-Plan: bunyi ayat (3) terbaca di salinan naskah UU. Pastikan tidak diubah UU 4/2023 (P2SK); pidana Pasal 36 hanya latar |
| JR-48 | Pasal 30 ayat (1) dan ayat (2) UUD NRI 1945 | K-45 | https://peraturan.go.id/files/UUD+1945+Perubahan+Kedua.pdf | Hak dan kewajiban setiap warga negara ikut serta dalam usaha pertahanan dan keamanan negara; polisi dan TNI kekuatan utama, rakyat kekuatan pendukung | Bunyi Pasal 30 hasil Perubahan Kedua (2000) |
| JR-49 | UU No. 17 Tahun 2023, Pasal 276 huruf a dan huruf b serta Pasal 277 | K-46 | https://peraturan.bpk.go.id/Details/258028/uu-no-17-tahun-2023 | Hak pasien mendapat informasi tentang kesehatannya dan penjelasan yang memadai tentang layanan yang diterima (Pasal 276), serta kewajiban pasien mematuhi nasihat dan petunjuk tenaga kesehatan (Pasal 277) | Pra-Plan: Pasal 276 terbaca di sumber sekunder; nomor Pasal 277 untuk kewajiban pasien belum terbaca langsung |
| JR-50 | UU No. 22 Tahun 2009 tentang LLAJ, Pasal 131 ayat (1) dan Pasal 132 ayat (1) | K-47 | https://peraturan.bpk.go.id/Details/38654/uu-no-22-tahun-2009 · https://jdih.kemenkeu.go.id/fullText/2009/22TAHUN2009UU.htm | Hak pejalan kaki atas trotoar dan tempat penyeberangan (Pasal 131 ayat (1)), serta kewajiban memakai bagian jalan untuk pejalan kaki dan menyeberang di tempat yang ditentukan (Pasal 132 ayat (1)) | Pra-Plan: bunyi terbaca di sumber sekunder (Ombudsman, Hukumonline). RUU Perubahan Ketiga UU LLAJ sedang dibahas (daftar RUU di `NASKAH-TAMBAHAN.md`) |
| JR-51 | UU No. 43 Tahun 2007, Pasal 5 ayat (1) huruf a dan Pasal 6 ayat (1) huruf a | K-49 | https://peraturan.go.id/files/uu43-2007.pdf · https://peraturan.bpk.go.id/Details/39968/uu-no-43-tahun-2007 | Hak yang sama memperoleh layanan dan memanfaatkan fasilitas perpustakaan, serta kewajiban menjaga dan memelihara kelestarian koleksi perpustakaan | Pra-Plan: terbaca di salinan peraturan.go.id; koreksi Pasal 8 menjadi Pasal 6 (hasil percobaan 3). Huruf kewajiban lain di Pasal 6 ayat (1) dibaca di giliran PB-2b |
| JR-52 | Pasal 28H ayat (3) UUD NRI 1945 | K-50 | https://peraturan.go.id/files/UUD+1945+Perubahan+Kedua.pdf | Hak atas jaminan sosial | Bunyi hasil Perubahan Kedua |
| JR-53 | UU No. 24 Tahun 2011, Pasal 14 dan Pasal 19 ayat (3) | K-50 | https://jdih.kemenkeu.go.id/fullText/2011/24TAHUN2011UU.htm | Setiap orang wajib menjadi peserta jaminan sosial (Pasal 14), dan peserta bukan pekerja wajib membayar iurannya (Pasal 19 ayat (3)) | Pra-Plan: Pasal 14 terbaca di sumber sekunder; bunyi Pasal 19 ayat (3) dari kutipan jurnal. Pastikan kedua pasal tidak diubah UU Cipta Kerja atau UU 4/2023. Prinsip gotong royong (Penjelasan Pasal 4) hanya latar |
| JR-54 | UU No. 8 Tahun 1999, Pasal 4 huruf c dan huruf g serta Pasal 7 huruf b dan huruf c | K-52 | https://peraturan.go.id/files/uu8-1999.pdf · https://jdih.kemenkeu.go.id/fulltext/1999/8TAHUN~1999UU.htm | Hak konsumen atas informasi yang benar, jelas, dan jujur serta dilayani tanpa diskriminasi; kewajiban pelaku usaha memberi informasi yang benar dan melayani tanpa diskriminasi | Pra-Plan: bunyi keempat huruf terbaca di salinan JDIH Kemenkeu. RUU perubahan UU ini masuk Prolegnas Prioritas 2026; anotasi putusan MK 2026 hanya menyangkut Pasal 31 |
| JR-55 | Pasal 22E ayat (1) UUD NRI 1945 | K-53 | https://peraturan.go.id (UUD Perubahan Ketiga, 2001) | Pemilihan umum dilaksanakan secara langsung, umum, bebas, rahasia, jujur, dan adil | Bunyi hasil Perubahan Ketiga. Aturan pemungutan suara di TPS ada di peraturan KPU; dibaca sebagai latar di giliran PB-2c, dan nomornya tidak dipakai sebagai rujukan |
| JR-56 | UU No. 17 Tahun 2019, Pasal 6 | K-55 | https://peraturan.go.id/files/uu17-2019bt.pdf · https://peraturan.bpk.go.id/Details/122742/uu-no-17-tahun-2019 | Negara menjamin hak rakyat atas air untuk kebutuhan pokok minimal sehari-hari bagi kehidupan yang sehat dan bersih | Pra-Plan: terbaca di salinan naskah UU. UU ini diubah UU 6/2023 (Cipta Kerja), jadi pastikan Pasal 6 tidak berubah. Pasal 8 ayat (3) (kebutuhan pokok didahulukan saat air kurang) bisa ditambahkan bila cocok |
| JR-57 | UU No. 11 Tahun 2008 sebagaimana telah diubah terakhir dengan UU No. 1 Tahun 2024, Pasal 27 ayat (2) | K-56 | https://peraturan.bpk.go.id/Details/274494/uu-no-1-tahun-2024 · https://jdih.komdigi.go.id/index.php/produk_hukum/view/id/884/t/undangundang+nomor+1+tahun+2024 | Larangan mendistribusikan, mentransmisikan, atau membuat dapat diaksesnya informasi elektronik yang bermuatan perjudian | Pra-Plan: bunyi terbaca di sumber sekunder (Hukumonline, JDIH Komdigi). Pidana Pasal 45 ayat (3) hanya latar, dan naskah tidak menyebut sanksi |

Jumlah rujukan: 14 baru dan 12 lama. Setiap kejadian memakai 1–3 rujukan (batas 1–4). Kejadian yang menanyakan kewajiban memakai sedikitnya satu rujukan berisi kewajiban atau larangan.

### Format naskah bentuk baru

Format KT-B1 dan pegangan gaya tetap berlaku. Yang berubah hanya bagian "Langkah 1 — Kenali" dan tabel "Pemeriksaan panjang", ditambah satu baris "Bentuk Langkah 1" di tabel Ringkasan. Bentuk ini dibaca uji pencocok baru (usulan 4).

| Bentuk | Isi bagian "Langkah 1 — Kenali" |
|---|---|
| Dua pilihan | "Pertanyaan: …", lalu tabel `Pilihan · Benar · Umpan balik` berisi 2 baris (A lalu B, tidak diacak) |
| Pilih kalimat | "Pertanyaan: …", lalu tabel `Kalimat situasi · Benar · Umpan balik` berisi 3 baris; gabungan ketiga kalimat sama persis dengan bagian Situasi |
| Pilih beberapa | "Pertanyaan: …", lalu tabel `Pilihan · Benar · Umpan balik` berisi 4 baris dengan 2 atau 3 "Ya" |
| Kelompokkan | "Pertanyaan: …", baris "Kelompok: Hak · Kewajiban", lalu tabel `Pernyataan · Kelompok · Umpan balik` berisi 4 baris |
| Urutkan | "Pertanyaan: …", lalu tabel `Urutan · Langkah · Umpan balik` berisi 4 baris menurut urutan benar |
| Pasangkan | "Pertanyaan: …", tabel `Butir kiri · Pasangan · Umpan balik` berisi 3 baris, lalu tabel `Nomor · Butir kanan` berisi 4 baris; butir yang tidak berpasangan ditandai di kolom Pasangan butir kiri |
| Susun kata | "Pertanyaan: …", baris "Awalan: …", tabel `Kepingan · Teks` berisi 4–6 baris (A–F), daftar "Susunan benar" (1–3, ditulis dengan huruf kepingan), serta baris "Umpan balik bila benar" dan "Umpan balik bila keliru" |

### Urutan giliran

Mengikuti saran pemilik proyek dan tahap PB-2 di spesifikasi JS-27. Keempat ZIP Build JS-27 sudah di-commit, jadi keempat giliran boleh berjalan berurutan tanpa menunggu Sesi A.

| Giliran | Naskah | Bentuk | Peninjauan khusus | Frasa persetujuan |
|---|---|---|---|---|
| PB-2a | K-41 sampai K-46 (6) | Dua pilihan (4) dan Pilih kalimat (2) | — | "Setuju: PB-2a" |
| PB-2b | K-47 sampai K-50 (4) | Kelompokkan (2) dan Pilih beberapa (2) | — | "Setuju: PB-2b" |
| PB-2c | K-51 sampai K-54 (4) | Urutkan (2) dan Pasangkan (2) | — | "Setuju: PB-2c" |
| PB-2d | K-55 dan K-56 (2) | Susun kata (2) | K-56 | "Setuju: PB-2d" |
| Spesifikasi | `specs/JS-05-semai-tambahan-2.md` | — | — | "Spesifikasi disetujui: semai tambahan kedua" |
| Build dan Test | `bank-tambahan-2.json`, paket, `semai.mjs`, laporan | — | — | "Diterima: semai tambahan kedua" |

Setiap giliran menyerahkan naskah di balasan untuk dinilai, tangkapan layar pratinjau setiap naskah (usulan 10), dan ZIP kecil berisi naskah giliran itu, `NASKAH-TAMBAHAN-2.md`, dan `STATUS.md`. Setiap naskah juga diperiksa dengan `periksaKejadian` (aturan validasi konsol) dan ditargetkan tanpa galat dan tanpa peringatan.

### Paket variasi 8

Satu kejadian per zona, dan ketujuh bentuk terwakili. "Dua pilihan" muncul dua kali, satu Benar atau salah dan satu "Siapa yang benar?". Kejadian yang perlu peninjauan khusus (K-56) dan tema pemilihan umum (K-53) tidak dimasukkan, agar paket untuk percobaan pertama di kelas bebas dari tema yang paling peka.

| Zona | Kode | Bentuk |
|---|---|---|
| Z1 | K-55 Antre di keran umum | Susun kata |
| Z2 | K-51 Simulasi gempa di sekolah | Urutkan |
| Z3 | K-47 Menyeberang lewat mana? | Kelompokkan |
| Z4 | K-44 Uang kembalian palsu | Pilih kalimat |
| Z5 | K-45 Siapa yang menjaga kampung? | Dua pilihan (Benar atau salah) |
| Z6 | K-48 Komunitas skateboard diusir | Pilih beberapa |
| Z7 | K-46 Malu bertanya soal obat | Dua pilihan ("Siapa yang benar?") |
| Z8 | K-54 Video tugas di warung | Pasangkan |

Paket disemai aktif dengan urutan menurut kode (K-44, K-45, K-46, K-47, K-48, K-51, K-54, K-55). Seperti paket lain, paket ini baru bisa dipakai ruang biasa sesudah kedelapan kejadiannya terbit dan rujukannya terverifikasi; sebelum itu hanya ruang uji. Delapan kejadian juga pas untuk ronde 5 menit.

### Usulan

1. **Pembagian zona dan bentuk (KT-B21).**
   - (a, saran) Tabel "Pembagian zona dan bentuk" di atas. Dua pilihan di Z1, Z3, Z5, dan Z7, sehingga Benar atau salah dan "Siapa yang benar?" masing-masing tersebar di dua zona; kedua Kelompokkan berlabel Hak dan Kewajiban.
   - (b) Sama, tetapi K-49 memakai label lain, misalnya "Peminjam" dan "Pengelola" (kewajiban siapa), agar siswa melihat bahwa Kelompokkan tidak selalu Hak dan Kewajiban. Risikonya, pernyataan seperti "merawat buku" bisa dianggap cocok untuk kedua kelompok, jadi pilihan kata harus sangat hati-hati.
   - (c) Pemilik proyek menukar bentuk per zona, asal setiap zona tetap dua naskah dengan bentuk berbeda.
2. **Tema (KT-B22).**
   - (a, saran) 16 tema di "Daftar naskah".
   - (b) Tema yang paling peka diganti cadangan: K-56 diganti C-4 "Ulasan jujur di media sosial" (hak menyampaikan pendapat dan keluhan konsumen, JR-11 dan Pasal 4 huruf d UU 8/1999), dan K-53 diganti C-5 "Tahap musyawarah warga" (JR-11 dan JR-04). Kekurangannya: urutan tahap musyawarah di buku pelajaran tidak selalu sama, jadi syarat "urutan benar-benar satu" lebih lemah.
   - (c) Pemilik proyek memilih per kode. Cadangan lain yang belum dipra-periksa: C-6 "Piket kelas" (Z2, pengganti K-42; JR-27 dan JR-04) dan C-7 "Upah kuli angkut Bayu" (Z4, pengganti K-52; Pasal 28D ayat (2) UUD, rujukan baru).
3. **Nomor kode dan urutan giliran (KT-B23).**
   - (a, saran) Kode menurut urutan giliran: PB-2a K-41 sampai K-46, PB-2b K-47 sampai K-50, PB-2c K-51 sampai K-54, dan PB-2d K-55 dan K-56, berurutan menurut zona di dalam giliran. Nomor yang ditulis di naskah langsung menjadi kode tetap.
   - (b) Kode menurut zona (K-41 dan K-42 di Z1, dan seterusnya). Daftar di konsol lebih rapi per zona, tetapi nomor setiap giliran jadi tidak berurutan.
4. **Format dan tempat naskah (KT-B24).**
   - (a, saran) Naskah di `naskah/tambahan/` dengan format di bagian "Format naskah bentuk baru", ditambah berkas daftar baru `naskah/tambahan/NASKAH-TAMBAHAN-2.md` (daftar 16 kejadian, pembagian bentuk, set tokoh, pustaka JR-44 sampai JR-57, serta sumber dan catatannya). `NASKAH-TAMBAHAN.md` dan uji `naskah-tambahan-cocok` yang membaca K-17 sampai K-40 tidak diubah. Pembaca naskah di `naskah-urai.ts` diperluas untuk ketujuh bentuk, dan uji baru `naskah-tambahan-2-cocok` memastikan bank sama huruf demi huruf dengan naskah.
   - (b) Subfolder baru `naskah/tambahan-2/`. Lebih terpisah, tetapi tautan dan pola folder bertambah.
   - (c) Isi Langkah 1 ditulis sebagai blok JSON di naskah. Mudah diurai, tetapi sulit dinilai pemilik proyek.
5. **Rujukan baru (KT-B25).**
   - (a, saran) 14 rujukan baru (JR-44 sampai JR-57), dengan teks JR-46 "UU No. 24 Tahun 2009, Pasal 62 dan Pasal 65".
   - (b) Sama, tetapi JR-46 hanya "UU No. 24 Tahun 2009, Pasal 62", dan K-42 memakai ulang JR-24 untuk Pasal 65. Satu rujukan baru lebih pendek, tetapi JR-24 juga memuat Pasal 24 huruf c (bendera rusak) yang tidak berhubungan dengan K-42.
   - (c) Mengurangi rujukan baru dengan mengganti tema yang memerlukan undang-undang baru dengan tema yang cukup memakai UUD. Pekerjaan Peninjau berkurang, tetapi isi kejadian kurang konkret.
6. **Tokoh "Siapa yang benar?" (KT-B26).**
   - (a, saran) K-43: Wayan keliru dan Sinta benar; K-46: Dimas keliru dan Nara benar. Sinta tetap tokoh yang aktif berpendapat, dan Dimas tetap tokoh yang mau berpikir ulang.
   - (b) Peran ditukar di salah satu naskah, misalnya Nara keliru di K-46, agar tokoh utama tidak selalu benar.
   - (c) Memakai Gita dan Komang. Tidak disarankan: Gita masih kelas 3 SD, dan Komang dijaga agar tidak menjadi pelaku.
7. **Paket variasi 8 (KT-B27).**
   - (a, saran) Delapan kejadian di bagian "Paket variasi 8", aktif.
   - (b) Komposisi lain: K-41, K-42, K-43, K-49, K-50, K-53, K-54, dan K-55 (juga satu per zona dan ketujuh bentuk), sehingga kedua paket variasi bisa dibuat kelak tanpa kejadian kembar.
   - (c) Seperti (a), ditambah "Paket variasi 16" berisi ke-16 kejadian (dua per zona). Tidak diminta PB-2, jadi hanya bila pemilik proyek menginginkannya.
8. **Kode yang mungkin sudah terpakai di konsol uji (KT-B28).**
   - (a, saran) Pemilik proyek memeriksa sekarang, sebelum PB-2a ditulis, apakah di daftar kejadian konsol uji sudah ada kode K-41 ke atas (misalnya dari AC-19 JS-27), dan apakah di pustaka rujukan sudah ada JR-44 ke atas. Bila tidak ada, nomor di Plan ini dipakai. Bila ada dan bisa dihapus, kejadian atau rujukan percobaan itu dihapus sebelum semai tambahan kedua, dan sampai semai berjalan tidak ada kejadian atau rujukan baru yang dibuat di konsol uji. Bila ada yang tidak bisa dihapus (sudah dipakai ruang), Sesi B menggeser nomor di Plan ini sebelum menulis naskah.
   - (b) Langsung memakai nomor yang jauh dari pemakaian konsol, misalnya K-61 sampai K-76 dan JR-61 sampai JR-74. Tidak perlu memeriksa konsol, tetapi nomor menyimpang dari PB-2 (K-41 sampai K-56), dan kejadian buatan konsol berikutnya akan mendapat kode K-77.
   - (c) Tanpa pemeriksaan: bentrokan baru ketahuan saat semai tertunda, sesudah ke-16 naskah selesai.
9. **Cara semai tambahan kedua (KT-B29).** Rinciannya ditetapkan di spesifikasi.
   - (a, saran) `semai.mjs` mengenal daftar bank tambahan berurutan: `bank-tambahan-1.json` dengan penanda `semai_tambahan_1`, lalu `bank-tambahan-2.json` dengan penanda `semai_tambahan_2`. Semai kedua hanya berjalan bila penanda bank awal dan penanda tambahan pertama sudah ada, karena naskah baru memakai rujukan dari keduanya. Pola semua atau tidak sama sekali (KT-B16) berlaku untuk K-41 sampai K-56, JR-44 sampai JR-57, dan nama "Paket variasi 8". Id memakai `DASAR_ID` yang sama. SQL bank awal dan bank tambahan pertama harus tetap sama byte demi byte, dan `JEJAK_SEMAI_TANPA_TAMBAHAN=1` melewati kedua bank tambahan. Pesan status di ringkasan "Jejak: uji" menyebut bank tambahan yang mana.
   - (b) Skrip semai terpisah untuk bank tambahan kedua. Lebih terisolasi, tetapi alur kerja milik Sesi A harus memanggil skrip baru (perlu Permintaan dan perubahan `.github/workflows/`).
10. **Tangkapan layar pratinjau (KT-B30).**
    - (a, saran) Sesi B menjalankan halaman pratinjau (`?pratinjau=1`) di salinan kerja dengan isi setiap naskah, lalu mengambil tangkapan layar di HP 610 × 343 (tampilan pilihan, dan untuk Pilih kalimat serta Pasangkan juga bagian yang tergulir) dan laptop 1280 × 720 (dialog Langkah 1). Gambar ditampilkan di balasan dan disimpan di `naskah/tambahan/pratinjau/` sebagai bukti penilaian, sekitar 2–3 gambar per naskah.
    - (b) Gambar hanya ditampilkan di balasan, tanpa disimpan di repositori.
11. **Permintaan untuk Sesi A.**
    - (a, saran) Permintaan A-19 diajukan bila Plan ini disetujui: catatan semai tambahan kedua di Architecture 10.6 dan bagian 3, catatan di `rilis/v1.3.md` bahwa produksi menerima semai tambahan kedua dan "Paket variasi 8" saat rilis v1.3, serta status PB-2 di `PLAN.md`.
    - (b) A-19 diajukan sesudah Build dan Test semai tambahan kedua, bersama hasilnya.

### Risiko

1. **Kode sudah terpakai di konsol uji.** Lihat hasil percobaan 6 dan usulan 8. Karena pola semua atau tidak sama sekali, satu kejadian percobaan berkode K-41 menunda seluruh semai tambahan kedua.
2. **Rujukan baru belum diverifikasi.** Lima nomor baru baru terbaca di sumber sekunder (JR-46, JR-49, JR-50, JR-53, dan JR-57), dan empat pasal UUD (JR-44, JR-48, JR-52, dan JR-55) belum dibaca ulang di naskah perubahannya. Bila sebuah pasal ternyata tidak cocok, rujukan atau temanya diganti di giliran itu.
3. **Kepekaan.** K-56 perlu peninjauan khusus, dan enam kejadian lain punya catatan kepekaan (bagian "Peninjauan khusus dan kepekaan").
4. **Gulir di HP kecil.** Dengan isi terpanjang, Pilih kalimat bergulir 26 px dan Pasangkan 54 px di HP 610 × 343 (temuan JS-27a dan JS-27c, diterima). Naskah ditulis lebih pendek dari batas, dan tangkapan layar setiap giliran memperlihatkan hasilnya.
5. **Kemiripan dengan kejadian lama.** Lima tema bersinggungan dengan kejadian lama (hasil percobaan 9), dengan beda arah pelajaran yang ditulis di catatan.
6. **Perubahan undang-undang.** RUU perubahan UU LLAJ (JR-50) dan UU Perlindungan Konsumen (JR-54) sedang dibahas; UU 17/2019 dan UU 24/2011 pernah diubah undang-undang lain. Bila salah satu RUU disahkan sebelum semai, rujukannya ditinjau ulang.
7. **Bergantung pada semai sebelumnya.** Semai tambahan kedua memerlukan bank awal dan bank tambahan pertama di basis data yang sama. Lingkungan uji sudah memilikinya. Basis data produksi mendapat semai tambahan kedua saat rilis v1.3, lewat langkah semai yang sama.
8. **Pekerjaan Peninjau.** 14 rujukan dan 16 kejadian, perkiraannya 35–45 menit per basis data (dari perkiraan 45–60 menit untuk 20 rujukan dan 24 kejadian).

### Yang perlu dijawab di gerbang ini

1. Pilihan untuk usulan 1 sampai 11 (misalnya "Setuju: PB-2" untuk semua saran a, atau sebutkan nomor yang berbeda).
2. Hasil pemeriksaan konsol uji untuk usulan 8: apakah sudah ada kejadian berkode K-41 ke atas atau rujukan JR-44 ke atas, dan bila ada, kode mana dan apakah sudah dipakai ruang.

## Keputusan Plan PB-2 (13 Desember 2026)

Pemilik proyek membalas "Setuju: PB-2", jadi semua saran (a) berlaku.

| Kode | Keputusan |
|---|---|
| KT-B21 | 1a: pembagian zona dan bentuk di tabel "Pembagian zona dan bentuk"; kedua Kelompokkan berlabel Hak dan Kewajiban |
| KT-B22 | 2a: 16 tema di "Daftar naskah", termasuk K-53 (TPS) dan K-56 (judi daring, peninjauan khusus) |
| KT-B23 | 3a: kode menurut urutan giliran (PB-2a K-41 sampai K-46, PB-2b K-47 sampai K-50, PB-2c K-51 sampai K-54, PB-2d K-55 dan K-56) |
| KT-B24 | 4a: naskah di `naskah/tambahan/` dengan format per bentuk, ditambah `naskah/tambahan/NASKAH-TAMBAHAN-2.md` |
| KT-B25 | 5a: 14 rujukan baru JR-44 sampai JR-57; JR-46 "UU No. 24 Tahun 2009, Pasal 62 dan Pasal 65" |
| KT-B26 | 6a: K-43 Wayan keliru dan Sinta benar; K-46 Dimas keliru dan Nara benar |
| KT-B27 | 7a: Paket variasi 8 berisi K-44, K-45, K-46, K-47, K-48, K-51, K-54, dan K-55, aktif |
| KT-B28 | 8a: pemilik proyek memeriksa konsol uji untuk kode K-41 ke atas dan JR-44 ke atas. **Hasilnya belum dikirim** saat PB-2a ditulis, jadi PB-2a memakai nomor Plan. Bila ternyata ada kode yang sudah dipakai ruang dan tidak bisa dihapus, nomor digeser sebelum semai tambahan kedua; nama berkas dan kode di naskah cukup diganti, karena belum ada yang disemai |
| KT-B29 | 9a: `semai.mjs` mengenal daftar bank tambahan berurutan dengan penanda `semai_tambahan_2`; rinciannya di spesifikasi semai tambahan kedua |
| KT-B30 | 10a: tangkapan layar pratinjau ditampilkan di balasan dan disimpan di `naskah/tambahan/pratinjau/` |
| Usulan 11 | 11a: Permintaan A-19 diajukan |

Dua koreksi atas Plan, ditemukan saat menulis PB-2a:

1. **Uji `naskah-tambahan-cocok` ikut disesuaikan.** Plan (usulan 4a) menulis uji itu tidak diubah, padahal ujinya mewajibkan folder `naskah/tambahan/` hanya berisi K-17 sampai K-40, sehingga K-41.md akan membuat "Jejak: uji" merah. Uji itu kini hanya menghitung kode sampai K-40 (satu baris saringan dan satu baris komentar). Berkas uji itu milik Sesi B dan masuk batas PB-2. Isi uji lainnya tidak berubah.
2. **Format "Siapa yang benar?" memakai tanda petik.** Pemeriksa `KAPITAL_TENGAH` tidak menganggap titik dua sebagai awal kalimat, jadi "Wayan: Bangku …" memberi peringatan. Teks pilihan ditulis "Wayan: “Bangku …”" (petikan langsung), yang lolos tanpa peringatan dan tetap sesuai aturan PB-2 ("{Nama}: …", paling banyak 90 karakter). Contoh "Siapa yang benar?" di Lampiran A spesifikasi JS-27 ("Raka: Doa …") akan mendapat peringatan yang sama bila diketik di konsol; ini hanya dicatat, tanpa permintaan perubahan kode.

## Plan semai tambahan (lanjutan JS-05)

Entri Plan untuk memasukkan ke-24 kejadian tambahan, ke-20 rujukan barunya, dan dua paket ke basis data lewat semai (templat AGENTS 12.1). Ini Plan kecil yang disyaratkan KT-B10 (usulan 3a Plan naskah tambahan). Plan ini hanya mengubah `naskah/STATUS.md`. Berkas di luar `naskah/` baru diubah sesudah Plan disetujui, menurut batas berkas di bagian "Batas berkas yang diusulkan".

| | |
|---|---|
| Status | Disetujui pemilik proyek (22 Nov 2026, semua saran a). Spesifikasi [`specs/JS-05-semai-tambahan.md`](../specs/JS-05-semai-tambahan.md) disetujui 22 Nov 2026, begitu pula Revisi 1-nya (KT-B20 a). Build dan Test selesai 23 Nov 2026, dengan keputusan Lulus ([laporan](../tests/JS-05-semai-tambahan-hasil.md)). Diterima pemilik proyek 23 Nov 2026: **Selesai** |
| Memenuhi | Isi bank untuk JFR-15, JFR-16, dan JFR-45, serta paket untuk JFR-46, seperti Plan naskah tambahan |
| Bergantung pada | JS-05 (semai bank awal) dan JS-12 (konsol), keduanya Selesai; ke-24 naskah tambahan, disetujui 22 Nov 2026; aset K-32 dan K-33 dari Sesi C beserta kuncinya di daftar aset (Permintaan A-17); Permintaan A-15 |
| Berkas yang dibuat atau diubah | Sekarang: `naskah/STATUS.md` dan `tambahan/NASKAH-TAMBAHAN.md`. Sesudah disetujui: baru `server/jejak-setara/seed/bank-tambahan-1.json`, `app/jejak-setara/__tests__/konten/bank-tambahan.test.ts`, `naskah-tambahan-cocok.test.ts`, spesifikasi `specs/JS-05-semai-tambahan.md`, dan laporan `tests/JS-05-semai-tambahan-hasil.md`; diubah `scripts/jejak-setara/semai.mjs`, pembantu uji `naskah-urai.ts` bila perlu, dan berkas di `naskah/`. `bank-awal.json` dan keluaran semai bank awal tidak berubah |
| Migrasi D1 | Tidak ada; tabel `0001_awal.sql` sudah cukup |
| Pesan protokol baru atau berubah | Tidak ada |
| Aset yang dibutuhkan | Prasasti (K-32), serta kukang dalam kandang dan penjualnya (K-33): dibuat Sesi C, Disetujui di `CREDITS.md`, lalu kuncinya masuk `KUNCI_ASET_DISETUJUI` (A-17). Sesudah itu Sesi B mengganti kunci usulan dengan nama berkas final di naskah. Terpenuhi: Disetujui 22 Nov 2026, A-17 diterapkan, dan kunci final dicatat 23 Nov 2026 |
| Hasil percobaan risiko | Bagian "Hasil percobaan" di bawah |
| Keputusan terbuka | KT-B15 sampai KT-B19 (usulan 1 sampai 5). Usulan 6 berupa Permintaan A-16 dan A-17 |
| Dependensi baru | Tidak ada |
| Risiko | Bagian "Risiko" di bawah |
| Ukuran | M: satu berkas data hasil naskah, fungsi semai tambahan di `semai.mjs`, dua berkas uji, spesifikasi pendek, dan laporan uji |

### Hasil percobaan

Dikerjakan 22 November 2026 di luar repositori; repositori tidak diubah. Skrip kecil menyusun prototipe `bank-tambahan-1.json` dari ke-24 naskah dan `tambahan/NASKAH-TAMBAHAN.md`: 20 rujukan, 24 kejadian, dan 2 paket, sekitar 98 KB. SQL semai tambahannya dijalankan di SQLite bawaan Node dengan tabel dari kedua migrasi D1, sesudah SQL semai bank awal yang asli, dengan cara yang sama seperti uji `bank-semai`.

1. **Aturan konten.** Bank tambahan saja sah menurut skema, tetapi `periksaBank` memberi 34 temuan "tidak ada", karena JR-01 sampai JR-23 dan K-01 sampai K-16 berada di bank awal. Karena itu pemeriksaan memakai gabungan bank awal dan tambahan. Hasilnya: 3 galat `SET_TOKOH_TIDAK_ADA` untuk kunci usulan K-32 dan K-33, serta 1 peringatan `KAPITAL_TENGAH` untuk "Tuli" di K-35. Bila ketiga kunci itu dihitung Disetujui dan "Tuli" masuk `NAMA_DIRI` (simulasi di memori), hasilnya 0 galat dan 0 peringatan.
2. **Paket di peta.** Setiap zona punya 12 titik kejadian. Paket inti 16 (2 kejadian per zona), Paket lanjutan 24 (3), dan Paket lengkap 40 (5) lolos `periksaPaketPeta`, dan `tempatkanKejadian` menempatkan semua kejadiannya untuk tiga benih ruang.
3. **Semai pertama.** Sesudah bank awal lalu tambahan, basis data berisi 43 rujukan berstatus `belum`, 40 kejadian Siap tinjau, dan 40 versi kerja yang isinya sama persis dengan berkas. Ada juga 3 paket (berisi 16, 24, dan 40 kejadian) serta dua penanda, `semai_bank_awal` dan `semai_tambahan_1`.
4. **Semai ulang dan suntingan konsol.** Menjalankan ulang kedua semai tidak mengubah satu baris pun. Suntingan konsol sesudah semai juga tetap utuh sesudah semai diulang: rujukan yang ditandai terverifikasi, isi versi yang diubah, kejadian yang diarsipkan, dan kejadian yang dikeluarkan dari paket.
5. **Kode sudah terpakai.** Sebelum semai tambahan, konsol diisi K-17, JR-24, dan paket bernama "Paket lanjutan 24".
   - Dengan pola bank awal (hanya penanda), semai tetap memasang penanda. K-17 buatan konsol ikut masuk Paket lanjutan 24 dan Paket lengkap 40 tanpa versi naskah, JR-24 tetap berteks konsol, dan ada dua paket bernama sama.
   - Dengan pola "semua atau tidak sama sekali" (usulan 2a), tidak ada baris tambahan yang ditulis dan penanda tidak dipasang. Sesudah ketiga baris itu dihapus, semai berikutnya menulis semuanya.
6. **Urutan.** Bila tambahan disemai sebelum bank awal, Paket lengkap 40 hanya berisi 24 kejadian dan tidak bertambah lagi. Karena itu semai tambahan mensyaratkan penanda bank awal sudah ada (usulan 2a).
7. **Ukuran.** SQL semai tambahan terdiri atas 137 pernyataan dan 128.169 bita, dengan pernyataan terbesar 3.360 bita. Sebagai pembanding, bank awal 73 pernyataan dan 73.724 bita. Menurut dokumentasi D1, batasnya 100.000 bita per pernyataan dan 5 GB per berkas `d1 execute`.

### Usulan

1. **Waktu dan isi semai (KT-B15).**
   - (a, saran) **Sekali untuk semuanya.** Ke-24 kejadian, ke-20 rujukan, serta Paket lanjutan 24 dan Paket lengkap 40 disemai bersama dengan satu penanda, `semai_tambahan_1`. Specify dan sebagian Build bisa dikerjakan lebih dulu. Build baru diserahkan sesudah aset K-32 dan K-33 Disetujui dan kuncinya masuk daftar aset (A-17), serta A-15 diterapkan, karena uji mewajibkan 0 galat dan 0 peringatan.
   - (b) **Bertahap.** Tahap pertama berisi 22 kejadian, tanpa K-32 dan K-33. Tahap kedua, dengan penanda sendiri, menyusul sesudah asetnya siap. Kedua paket baru lengkap di tahap kedua, dan semai, uji, serta naskah harus menangani dua tahap.
   - (c) **Sekarang dengan kunci pengganti.** K-32 dan K-33 memakai aset yang sudah ada, lalu kuncinya diganti di konsol sesudah aset baru Disetujui. Naskah dan basis data jadi berbeda, dan kedua kejadian harus disunting di setiap basis data.
2. **Bila kode atau nomor sudah terpakai (KT-B16).** Usulan 3a sudah menetapkan bahwa semai tidak menulis apa pun bila K-17 sampai K-40 atau JR-24 sampai JR-43 sudah terpakai.
   - (a, saran) **Semua atau tidak sama sekali, dengan peringatan.** Semai tambahan hanya berjalan bila dua syarat terpenuhi: penanda bank awal sudah ada, dan kode K-17 sampai K-40, nomor JR-24 sampai JR-43, serta nama kedua paket tambahan belum ada di basis data itu. Bila salah satunya sudah ada, tidak ada yang ditulis dan penanda tidak dipasang, sehingga semai dicoba lagi pada deploy berikutnya. `semai.mjs` lalu menulis peringatan berisi kode yang bentrok di ringkasan alur kerja "Jejak: uji". Alur kerja tidak dibuat merah, supaya deploy fitur lain tidak terhalang.
   - (b) Sama, tetapi alur kerja dibuat merah sampai bentrokan dibereskan.
   - (c) Pola bank awal, hanya dengan penanda. Tidak disarankan, karena di percobaan 5 kejadian buatan konsol ikut masuk paket.
3. **Berkas data dan uji (KT-B17).**
   - (a, saran) **Berkas terpisah.** `server/jejak-setara/seed/bank-tambahan-1.json` berbentuk sama dengan bank awal (versi 1, dengan `rujukan`, `kejadian`, dan `paket`), tetapi hanya berisi tambahan. Id memakai `DASAR_ID` yang sama dengan nama `kejadian/K-17` dan seterusnya, jadi tidak bentrok dengan bank awal. Fungsi dan keluaran semai bank awal tidak berubah, jadi uji bank awal tetap berlaku. Dua uji baru:
     - `naskah-tambahan-cocok` memastikan berkas itu sama huruf demi huruf dengan `naskah/tambahan/`: naskah, set tokoh, teks rujukan, sumber, dan catatan.
     - `bank-tambahan` memeriksa gabungan bank awal dan tambahan dengan `periksaBank` (0 galat, 0 peringatan), paket terhadap peta, dan skenario SQL percobaan 3 sampai 6.
   - (b) **Digabung ke `bank-awal.json`.** Tidak disarankan: berkas bank awal yang sudah disemai berubah, dan uji serta penandanya harus dibedakan lagi.
4. **Paket (KT-B18).**
   - (a, saran) Paket lanjutan 24 (K-17 sampai K-40) dan Paket lengkap 40 (K-01 sampai K-40) ikut disemai dalam keadaan aktif, dengan urutan menurut kode, sesuai KT-B11. Keduanya baru bisa dipakai ruang biasa sesudah semua kejadiannya terbit dan semua rujukannya terverifikasi. Sebelum itu, keduanya hanya bisa dipakai ruang uji.
   - (b) Paket disusun admin di konsol sesudah semai.
5. **Alur gerbang (KT-B19).**
   - (a, saran) Seperti AGENTS bagian 4, dengan spesifikasi pendek:
     - Specify di `specs/JS-05-semai-tambahan.md`, ditutup Gerbang 2 dengan "Spesifikasi disetujui: semai tambahan".
     - Build dan Test, dengan laporan `tests/JS-05-semai-tambahan-hasil.md`.
     - Pemilik proyek commit dan push seperti biasa, lalu langkah "Semai bank awal" di "Jejak: uji" menyemainya otomatis. Basis data produksi mendapatkannya dari langkah semai produksi (A-5).
   - (b) Plan dan spesifikasi digabung supaya lebih cepat. Ini menyimpang dari AGENTS bagian 4.
6. **Permintaan untuk Sesi A.**
   - (a, saran) A-16 (catatan Architecture 10.6 dan pembagian kerja di `PLAN.md`) dan A-17 (kunci aset baru K-32 dan K-33) diajukan bila Plan ini disetujui.
   - (b) Catatan Architecture ditulis Sesi A sesudah Build, bersama hasil ujinya; A-17 tetap diajukan.

### Sesudah semai: pekerjaan di konsol

Di setiap basis data (uji sekarang, produksi kelak), akun Peninjau melakukan dua hal:
- memverifikasi JR-24 sampai JR-43 di JDIH lalu menandainya di konsol;
- menilai dan menerbitkan K-17 sampai K-40.

Perkiraannya 45–60 menit per basis data (Plan naskah tambahan, usulan 3). Agen dan skrip tidak pernah menandai rujukan terverifikasi. Paket lanjutan 24 siap untuk ruang biasa sesudah semua kejadiannya terbit dan rujukannya terverifikasi. Paket lengkap 40 juga memerlukan semua kejadian dan rujukan bank awal dalam keadaan terbit dan terverifikasi.

### Batas berkas yang diusulkan

Berlaku untuk Specify, Build, dan Test bila Plan ini disetujui:
- `docs/jejak-setara/naskah/`;
- `server/jejak-setara/seed/` (berkas baru `bank-tambahan-1.json`);
- `scripts/jejak-setara/semai.mjs`;
- berkas berawalan `naskah-` atau `bank-` di `app/jejak-setara/__tests__/konten/`;
- `docs/jejak-setara/specs/JS-05-semai-tambahan.md` dan `docs/jejak-setara/tests/JS-05-semai-tambahan-hasil.md`.

Batas ini sama dengan batas JS-05, tanpa `app/jejak-setara/inti/konten/`, karena perubahan di sana kini lewat Sesi A (A-15 dan A-17). Perubahan berkas lain ditulis di "Permintaan untuk Sesi A".

### Risiko

1. **Kode atau nomor sudah terpakai di konsol uji.** Percobaan JS-12 mungkin sudah menyimpan K-17 atau JR-24. Konsol juga memberi kejadian dan rujukan baru kode terbesar ditambah satu, jadi apa pun yang dibuat di konsol sebelum semai tambahan akan memakai K-17 atau JR-24. Karena itu, sampai semai tambahan berjalan, jangan membuat kejadian atau rujukan baru di konsol uji. Bila sudah telanjur, semai tertunda dan peringatan menyebut kodenya (usulan 2a). Kejadian atau rujukan percobaan itu bisa dihapus di konsol bila tidak dipakai.
2. **Menunggu Sesi C dan Sesi A.** Build tidak bisa diserahkan sebelum aset K-32 dan K-33 Disetujui dan kuncinya masuk daftar aset, serta A-15 diterapkan (usulan 1a). Bila penantian terlalu lama, usulan 1b masih bisa dipilih.
3. **Naskah berubah sesudah semai.** Sesudah semai di sebuah basis data, perbaikan dilakukan di konsol (catatan JS-05). Mengubah naskah dan berkas tambahan hanya berpengaruh pada basis data yang belum disemai, misalnya produksi.
4. **Perubahan undang-undang.** Bila salah satu RUU di "RUU yang sedang dibahas" (`tambahan/NASKAH-TAMBAHAN.md`) disahkan sebelum Build, rujukannya ditinjau ulang lebih dulu. Sesudah semai, Peninjau tetap memverifikasi setiap rujukan di konsol.
5. **Produksi.** Begitu langkah semai produksi ada (A-5), D1 produksi ikut mendapat kejadian tambahan berstatus Siap tinjau. Kejadian itu tidak tampil bagi pemain sebelum terbit, tetapi Peninjau perlu 45–60 menit lagi untuk produksi.

## Keputusan Plan semai tambahan (22 November 2026)

Pemilik proyek membalas "Setuju: semai tambahan", jadi semua saran (a) berlaku, termasuk batas berkas di bagian "Batas berkas yang diusulkan".

| Kode | Keputusan |
|---|---|
| KT-B15 | 1a: sekali untuk ke-24 kejadian, ke-20 rujukan, dan kedua paket, dengan penanda `semai_tambahan_1`. Build diserahkan sesudah A-15, aset K-32 dan K-33, serta A-17 |
| KT-B16 | 2a: semua atau tidak sama sekali bila kode, nomor, atau nama paket tambahan sudah ada atau bank awal belum disemai, dengan peringatan di ringkasan "Jejak: uji" tanpa membuat alur kerja merah |
| KT-B17 | 3a: berkas terpisah `bank-tambahan-1.json`, id dari `DASAR_ID` yang sama, serta uji `naskah-tambahan-cocok` dan `bank-tambahan`; semai dan uji bank awal tidak berubah |
| KT-B18 | 4a: Paket lanjutan 24 dan Paket lengkap 40 ikut disemai, aktif |
| KT-B19 | 5a: Specify ringkas (`specs/JS-05-semai-tambahan.md`), lalu Build dan Test dengan laporan `tests/JS-05-semai-tambahan-hasil.md` |
| Usulan 6 | 6a: Permintaan A-16 dan A-17 diajukan |

## Gerbang 2 dan Revisi 1 semai tambahan (22 November 2026)

Pemilik proyek membalas "Spesifikasi disetujui: semai tambahan": D-1 sampai D-4 diterima tanpa perubahan, dan Build dimulai.

Di Build, `test:jejak:server` gagal di 3 dari 61 uji. Server uji lokal (`scripts/jejak-setara/server-lokal.mjs`) menyemai D1 lokalnya dengan `semai.mjs --jalankan`. Server itu dipakai uji server, uji ujung ke ujung, dan `sim:beban`, yang semuanya ditulis untuk bank awal. Sesudah semai tambahan ada, D1 itu berisi 43 rujukan dan tiga paket, sedangkan ujinya mengharapkan 23 rujukan dan satu paket. Spesifikasi tidak memperhitungkan hal ini, dan memperbaikinya perlu mengubah berkas di luar batas Sesi B. Karena itu spesifikasi direvisi (Revisi 1), dengan satu keputusan:

**KT-B20. Cara menjaga uji server lokal tetap hijau.**

- **(a, saran)** `semai.mjs` mengenal variabel `JEJAK_SEMAI_TANPA_TAMBAHAN`. Bila bernilai `1`, semai hanya menulis bank awal. Sesi A memasang variabel itu di `server-lokal.mjs` (Permintaan A-18, satu baris). Uji Sesi A tidak perlu diubah, dan commit A-18 boleh masuk lebih dulu, karena `semai.mjs` yang sekarang tidak membaca variabel itu. Langkah semai di alur kerja dan `db:semai:lokal` tidak memasangnya, jadi lingkungan uji tetap mendapat kejadian tambahan. Kekurangannya: uji server, uji ujung ke ujung, dan `sim:beban` tidak memakai kejadian tambahan. Kejadian tambahan tetap diuji lewat uji konten, semai lokal sungguhan, dan pemeriksaan konsol sesudah push (AC-12). Simulasi Sesi B: dengan variabel itu, ke-61 uji server lulus.
- **(b)** Sesi A mengubah harapan ketiga uji menjadi 43 rujukan dan tiga paket, lalu menjalankan ulang uji ujung ke ujung dan `sim:beban` dengan kejadian tambahan. Perubahan itu harus di-push bersama ZIP Build. Bila masuk lebih dulu, uji yang sudah diubah gagal; bila masuk belakangan, uji lama yang gagal. Ujinya juga akan bergantung pada isi bank tambahan, dan setiap bank tambahan berikutnya mengubahnya lagi.

Temuan kedua tidak memerlukan keputusan: bila "Tuli" masuk `NAMA_DIRI` (A-15), uji `bank-aturan.test.ts` gagal karena mengharapkan 15 nama diri. A-15 kini meminta angka itu diubah menjadi 16 di commit yang sama. Berkas uji itu milik Sesi B, dan Sesi B mengizinkan perubahan angka itu saja.

**Keputusan (22 November 2026).** Pemilik proyek membalas "Spesifikasi disetujui: semai tambahan" untuk Revisi 1: KT-B20 dijawab a, serta D-5 dan AC-14 diterima. Permintaan A-18 menjadi Diajukan.

## Plan naskah tambahan (K-17 sampai K-40)

Entri Plan untuk 24 kejadian baru, tiga per zona (templat AGENTS 12.1). Titik awalnya usulan chat Sesi B sebelumnya (21 November 2026), yang terhenti sebelum berkasnya tersimpan. Usulan itu diperiksa ulang terhadap ZIP `main` terbaru dan dibetulkan menurut koreksi a sampai g dari pemilik proyek. Apa yang diganti dan alasannya ada di bagian "Perubahan dari usulan sebelumnya" di akhir entri ini.

Semua rujukan baru berstatus **perlu verifikasi**. Nomor pasalnya sudah dicari di sumber resmi saat Plan ini disusun, tetapi itu baru pra-pemeriksaan: bunyi lengkapnya dibaca lagi di giliran masing-masing (KT-B7), dan hal yang perlu perhatian ditulis di kolom "Yang perlu dicek". KT-B1 dan KT-B3 sampai KT-B7, serta pegangan gaya usulan 1 (5 November 2026), tetap berlaku. KT-B2 diganti (lihat "Keputusan Gerbang naskah").

| | |
|---|---|
| Status | Disetujui pemilik proyek (22 Nov 2026, semua saran a). Kedelapan giliran (Z1 sampai Z8) disetujui 22 Nov 2026, jadi ke-24 naskah selesai. Cara memasukkannya ke basis data direncanakan di "Plan semai tambahan (lanjutan JS-05)". Daftar dan status per kejadian ada di `tambahan/NASKAH-TAMBAHAN.md` |
| Memenuhi | Tambahan isi bank untuk JFR-15, JFR-16, dan JFR-45 (kejadian per zona, dialog dua langkah dan kartu dampak, serta pustaka rujukan), dan paket untuk JFR-46 |
| Bergantung pada | JS-05 (skema dan bank awal) dan JS-12 (penyunting konsol dan pustaka rujukan), keduanya Selesai. Peta JS-06 memuat 12 titik kejadian per zona. Cara memasukkan ke basis data mengikuti usulan 3 |
| Berkas yang dibuat atau diubah | Sekarang: `naskah/STATUS.md`. Sesudah disetujui, setiap giliran: tiga berkas `naskah/tambahan/K-xx.md`, `naskah/tambahan/NASKAH-TAMBAHAN.md`, dan `naskah/STATUS.md` (usulan 6). `naskah/NASKAH.md`, `K-01.md` sampai `K-16.md`, dan bank awal tidak diubah |
| Migrasi D1 | Tidak ada |
| Pesan protokol baru atau berubah | Tidak ada |
| Aset yang dibutuhkan | Baru dan wajib: prasasti (K-32), serta kukang dalam kandang dan penjualnya (K-33). Disarankan: pedagang kedua (K-26). Selebihnya memakai tokoh dan objek yang sudah Disetujui (usulan 7) |
| Hasil percobaan risiko | Bagian "Hasil percobaan dan pemeriksaan" di bawah |
| Keputusan terbuka | KT-B8 sampai KT-B14 (usulan 1 sampai 7). Usulan 8 berupa Permintaan A-14 |
| Dependensi baru | Tidak ada |
| Risiko | Bagian "Risiko" di bawah |
| Ukuran | L: 24 kejadian, 20 rujukan baru, 8 giliran |

### Hasil percobaan dan pemeriksaan

Diperiksa dengan skrip kecil di luar repositori terhadap `app/jejak-setara/peta/kampung.json`, `NASKAH.md`, pemeriksaan paket di `inti/konten/periksa.ts`, dan penempatan kejadian di server ruang.

1. **Titik kejadian per zona.** Peta memuat 12 titik kejadian di setiap zona (96 seluruhnya). Satu kejadian memakai satu titik, atau dua titik bila batas pemain ruang lebih dari 50. Pemeriksaan paket hanya menolak paket yang kejadiannya di satu zona lebih dari 12, sedangkan server melewatkan tanpa pesan kejadian yang tidak kebagian titik. Jadi satu paket aman untuk semua ukuran ruang bila berisi **paling banyak 6 kejadian per zona** (usulan 4 dan 8).
2. **Judul.** Ke-24 judul berpanjang 17–30 karakter (batas 32), tidak ada yang kembar, dan tidak ada yang sama dengan judul K-01 sampai K-16.
3. **Sebaran.** Langkah 1 menanyakan hak (10 kejadian), kewajiban (10), peran lembaga (3), atau keduanya (1). Jenisnya: pengabaian kewajiban 12, pelanggaran hak 11, dan keduanya 1. Bank awal condong ke hak (pelanggaran hak 11, pengabaian kewajiban 3, keduanya 2), jadi ke-40 kejadian bersama menjadi 22, 15, dan 3.
4. **Rujukan.** 20 rujukan baru (JR-24 sampai JR-43) dan 8 rujukan lama dipakai ulang: JR-01 dan JR-04 masing-masing tiga kali, serta JR-05, JR-07, JR-12, JR-13, JR-14, dan JR-16 masing-masing sekali. Setiap kejadian memakai 1–2 rujukan (batas 1–4). Kejadian yang menanyakan kewajiban memakai sedikitnya satu rujukan berisi kewajiban atau larangan, kecuali K-37 yang masih menunggu ayat larangan merokok (JR-41).
5. **Kemiripan dengan K-01 sampai K-16.** Topik, latar, dan pertanyaan Langkah 1 setiap tema dibandingkan dengan ke-16 kejadian lama. Sepuluh tema usulan sebelumnya diganti karena terlalu mirip. Tiga tema baru masih bersinggungan dengan kejadian lama, dan bedanya ditulis di kolom catatan: K-18 dengan K-14, K-21 dengan K-09 dan K-10, serta K-33 dengan K-11.
6. **Latar titik.** Setiap tema terjadi di latar yang ada di semua titik zonanya (tabel latar di `NASKAH.md`, Permintaan A-8). Benda khusus seperti prasasti dan kandang kukang masuk set tokoh kejadian, bukan peta.
7. **Aturan konten (AGENTS bagian 8).** Tidak ada tokoh berwenang yang menjadi pelanggar; guru, petugas, dan polisi yang muncul digambarkan membantu. Tanpa kekerasan fisik dan tanpa menyalahkan korban. Raka hanya di K-04 (KT-B5), Bayu tidak dipakai, dan tidak ada tema agama atau suku baru (alasannya di "Peninjauan khusus").
8. **Uji repositori.** Uji `naskah-cocok` membaca berkas `K-xx.md` di folder `naskah/` (tanpa subfolder) dan mewajibkannya sama persis dengan 16 kejadian bank awal. Uji itu juga membaca tabel rujukan serta tabel set tokoh di `NASKAH.md`. Menaruh `K-17.md` di folder itu atau JR-24 di `NASKAH.md` akan membuat "Jejak: uji" merah, jadi naskah tambahan ditaruh di subfolder `naskah/tambahan/` (usulan 6). Tidak ada uji yang membaca `STATUS.md`.

### Daftar tema

Latar setiap zona mengikuti tabel latar di `NASKAH.md`. Tokoh di kolom "Inti kejadian" masih usulan; set tokoh pastinya ditulis di naskah giliran masing-masing.

| Kode | Zona | Judul | Inti kejadian | Langkah 1 / Jenis | Rujukan usulan | Catatan |
|---|---|---|---|---|---|---|
| K-17 | Z1 | Bendera yang sudah robek | Menjelang 17 Agustus, tetangga memasang lagi bendera tahun lalu yang sudah robek dan luntur di pagar rumahnya | Kewajiban / Pengabaian kewajiban | JR-24 | Tetangga tidak dipermalukan; pilihan tepat mengingatkan dengan sopan |
| K-18 | Z1 | Memilih sekolah lanjutan | Teman ingin masuk SMK, tetapi orang tuanya sudah memilihkan SMA tanpa mendengar alasannya | Keduanya / Keduanya | JR-25, JR-16 | Hak didengar pendapatnya dan kewajiban menghormati orang tua; orang tua tidak digambarkan jahat. Beda dengan K-14: bukan berhenti sekolah, tetapi didengar dalam keputusan keluarga |
| K-19 | Z1 | Pasir menutup jalan gang | Tumpukan pasir dan bata untuk perbaikan rumah menutup hampir seluruh gang selama berhari-hari, sehingga lansia dan anak bersepeda harus memutar jauh | Hak / Pelanggaran hak | JR-26, JR-04 | Pemilik rumah tidak dipermalukan; pilihan tepat meminta dengan sopan agar bahan bangunan dipinggirkan |
| K-20 | Z2 | Bocoran soal ulangan | Di dekat kantin, teman menawarkan foto "bocoran soal" ulangan besok | Kewajiban / Pengabaian kewajiban | JR-27, JR-04 | Asal bocoran tidak dijelaskan, dan guru tidak digambarkan lalai |
| K-21 | Z2 | Ketua kelas harus laki-laki? | Beberapa teman menolak calon ketua kelas perempuan dengan alasan "ketua harus laki-laki" | Hak / Pelanggaran hak | JR-12 | Kepekaan gender. Beda dengan K-09 (pendapat ditolak) dan K-10 (logat diejek): yang dipersoalkan kesempatan yang sama untuk dipilih |
| K-22 | Z2 | Sketsa mural diakui teman | Rancangan mural sekolah buatan seorang siswa diserahkan temannya kepada guru sebagai karyanya sendiri | Hak / Pelanggaran hak | JR-28 | Bu Ratih dapat muncul sebagai guru yang menengahi |
| K-23 | Z3 | Pengendara jatuh dekat halte | Pengendara motor tergelincir dekat halte dan lecet ringan, sementara orang-orang hanya menonton | Kewajiban / Pengabaian kewajiban | JR-29 | Luka ringan tanpa darah; polisi datang membantu. Beda dengan K-05 (helm) dan K-06 (menyeberang) |
| K-24 | Z3 | Jalan berlubang dekat halte | Sesudah hujan deras, lubang besar muncul di jalan dekat halte dan membuat pengendara oleng | Peran lembaga / Pengabaian kewajiban | JR-30 | Menanyakan lembaga yang wajib memperbaiki atau memberi tanda, dan cara melapor. Petugas tidak digambarkan lalai: lubangnya baru muncul |
| K-25 | Z3 | Angkot berhenti sebelum tujuan | Sopir angkot menyuruh penumpang turun di halte sebelum tujuan karena ingin putar balik, tetapi tetap meminta ongkos penuh | Hak / Pelanggaran hak | JR-31 | Sopir tidak dipermalukan; situasi tidak menyebut aturan tarif yang belum dicek |
| K-26 | Z4 | Berat belanjaan dikurangi | Seorang ibu menimbang ulang belanjaannya di lapak lain, dan beratnya kurang dari yang dibayar | Hak / Pelanggaran hak | JR-31 | Kepekaan stereotip pedagang: memakai pedagang kedua, bukan pedagang K-07 (usulan 7). Sama-sama hak konsumen dengan K-25, tetapi tentang timbangan, bukan angkutan |
| K-27 | Z4 | Anak kecil jadi kuli pasar | Orang dewasa yang bukan keluarganya menyuruh anak seusia SD mengangkut karung berat setiap pagi sampai terlambat sekolah, dengan upah receh | Hak / Pelanggaran hak | JR-32, JR-01 | **Keselamatan anak.** Anak tidak disalahkan. Yang menyuruh bukan pedagang lapak, agar Z4 tidak selalu menggambarkan pedagang bersalah |
| K-28 | Z4 | Uang koin ditolak | Teman yang menjaga lapak keluarganya menolak uang koin anak SD yang hendak membeli | Kewajiban / Pengabaian kewajiban | JR-33 | Teman tidak dipermalukan; pilihan tepat menjelaskan dengan ramah |
| K-29 | Z5 | Amplop untuk suara kakak | Menjelang pemilihan kepala desa, seseorang menitipkan amplop berisi uang untuk kakakmu agar memilih calon tertentu | Peran lembaga / Pelanggaran hak | JR-34 | Tanpa nama calon, partai, atau warna kampanye. Lembaga yang menerima laporan dipastikan saat pra-pemeriksaan giliran Z5 |
| K-30 | Z5 | Kentongan tanda bahaya | Kentongan pos ronda berbunyi tanda air sungai naik dan warga diminta berkumpul di bale, tetapi seorang teman ingin melihat sungai dari dekat | Kewajiban / Pengabaian kewajiban | JR-35 | **Keselamatan anak.** Tanpa korban dan tanpa gambar banjir; bale menjadi titik kumpul |
| K-31 | Z5 | Uang kas tanpa laporan | Iuran kas remaja di bale ditarik setiap bulan, tetapi pemakaiannya tidak pernah dilaporkan | Hak / Pelanggaran hak | JR-14 | Hak memperoleh informasi; kecocokan JR-14 untuk kas kelompok warga dinilai lagi di giliran Z5. Tanpa lomba (beda dengan K-09) dan tanpa ejekan |
| K-32 | Z6 | Nama diukir di prasasti | Remaja mengukir namanya di prasasti tua berstatus cagar budaya di taman tepi sungai | Kewajiban / Pengabaian kewajiban | JR-36 | Prasasti peringatan, bukan benda suci; properti baru (usulan 7). Beda dengan K-11 (sampah) |
| K-33 | Z6 | Kukang yang dijual | Penjual menawarkan kukang dalam kandang kecil kepada pengunjung taman sebagai hewan peliharaan | Kewajiban / Pengabaian kewajiban | JR-37 | Aset baru (usulan 7); hewan tidak disakiti di layar. Sama-sama tema lingkungan dengan K-11, tetapi tentang satwa dilindungi |
| K-34 | Z6 | Anak kecil mencari ibunya | Anak kecil menangis mencari ibunya di taman dekat sungai, sementara orang-orang hanya lewat | Peran lembaga / Pengabaian kewajiban | JR-38, JR-01 | **Keselamatan anak.** Ibu tidak disalahkan; petugas atau polisi membantu |
| K-35 | Z7 | Pengumuman yang tak terdengar | Tetangga yang Tuli menunggu di puskesmas, tetapi nomor antrean hanya dipanggil lewat pengeras suara, sehingga gilirannya terlewat | Hak / Pelanggaran hak | JR-39, JR-07 | **Disabilitas.** Petugas membantu begitu tahu. Tidak memakai tokoh ibu menggendong bayi (K-13) |
| K-36 | Z7 | Adik belum punya akta lahir | Tetangga baru belum mengurus akta kelahiran adiknya karena mengira sulit, padahal adiknya sebentar lagi masuk sekolah | Hak / Pelanggaran hak | JR-40 | Keluarga tidak disalahkan; kantor desa membantu. Tidak menyebut "gratis" sebelum dicek |
| K-37 | Z7 | Asap rokok di puskesmas | Pengunjung merokok di halaman puskesmas yang bertanda kawasan tanpa rokok, dekat anak-anak yang menunggu | Kewajiban / Pengabaian kewajiban | JR-41, JR-13 | Perokok tidak dipermalukan; pilihan tepat memberi tahu petugas, bukan menegur sendiri dengan cara berisiko |
| K-38 | Z8 | Tantangan berbahaya demi video | Teman-teman di warung berwifi mengajak ikut tantangan berbahaya agar videonya banyak ditonton | Kewajiban / Pengabaian kewajiban | JR-01, JR-04 | **Keselamatan anak.** Tanpa rincian cara melakukan tantangan dan tanpa nama aplikasi |
| K-39 | Z8 | Hadiah kuota minta data | Pesan berhadiah kuota gratis meminta data pribadi dan kode OTP | Hak / Pelanggaran hak | JR-42, JR-05 | Tanpa nama aplikasi atau merek. Beda dengan K-16 (kabar menakutkan): yang dipersoalkan data pribadi |
| K-40 | Z8 | Umur palsu di media sosial | Teman berumur 12 tahun menaikkan umurnya agar bisa membuat akun media sosial, lalu mengajakmu ikut | Kewajiban / Pengabaian kewajiban | JR-43 | **Keselamatan anak.** Tanpa nama aplikasi. Kewajiban di kartu dampak dan kecocokan rujukannya dinilai lagi di giliran Z8 |

### Peninjauan khusus

Kejadian berikut mendapat catatan peninjauan khusus di naskahnya, seperti K-02, K-04, dan K-10, dan dinilai pemilik proyek sebelum disetujui.

| Kode | Alasan | Yang dijaga |
|---|---|---|
| K-35 | Disabilitas | Tetangga digambarkan mandiri dan bermartabat, bukan untuk dikasihani; masalahnya ada pada cara memanggil antrean, bukan pada dirinya. Sebutan "Tuli" (huruf T besar, sebutan yang dipilih banyak komunitas Tuli) atau "tunarungu" diputuskan di giliran Z7 |
| K-27 | Keselamatan anak | Anak tidak disalahkan dan tidak dikasihani berlebihan; tanpa kekerasan; pilihan tepat melibatkan orang dewasa yang dipercaya atau pos keamanan pasar |
| K-30 | Keselamatan anak | Tanpa korban dan tanpa gambar bencana; pesan utamanya mengikuti tanda bahaya dan berkumpul di titik kumpul |
| K-34 | Keselamatan anak | Pilihan tepat menemani anak di tempat ramai sambil memanggil petugas, bukan membawanya pergi sendiri; ibu tidak disalahkan |
| K-38 | Keselamatan anak | Tanpa rincian cara melakukan tantangan, tanpa nama aplikasi, dan tanpa pujian untuk jumlah penonton |
| K-40 | Keselamatan anak | Tanpa nama aplikasi; angka batas umur hanya disebut bila sudah dicek di aturan pelaksananya; anak yang ingin punya akun tidak dipermalukan |

**Agama dan suku:** tidak ada tema baru. K-02 (agama) dan K-10 (suku) sudah ada di bank awal, sedangkan tema suku usulan sebelumnya ("Nelayan muda ditolak karena logat" dan "Kata gurau etnis di grup kelas") terlalu mirip K-10 dan K-15. Bila tema agama atau suku tetap diinginkan, tema itu menggantikan salah satu tema di atas dan ditulis dengan peninjauan khusus seperti K-02 dan K-10.

**Kepekaan lain** (dicatat di catatan peninjauan biasa): K-21 (gender), K-26 dan K-27 (pedagang di Z4), K-29 (pemilihan kepala desa yang netral), K-18 dan K-36 (keluarga tidak disalahkan), K-23 (luka ringan), K-37 (orang dewasa yang merokok), dan K-32 (prasasti bukan benda suci).

### Rujukan baru (perlu verifikasi)

Nomor JR-24 sampai JR-43 diberikan menurut kejadian pertama yang memakainya (usulan 5). Teks rujukan mengikuti gaya KT-B4 dan masih usulan; teks finalnya ditulis di naskah giliran masing-masing dan di `tambahan/NASKAH-TAMBAHAN.md`. Di giliran 1, dua rujukan mendapat pasal kedua agar kartu dampak punya dasar untuk hak dan kewajibannya: JR-24 menjadi "UU No. 24 Tahun 2009, Pasal 24 huruf c dan Pasal 65", dan JR-26 menjadi "UU No. 22 Tahun 2009 tentang LLAJ, Pasal 1 angka 12 dan Pasal 28 ayat (1)". Di giliran 2, teks JR-27 dan JR-28 tetap seperti usulan, tetapi pemakaian rujukan lama bergeser: K-20 memakai JR-06 sebagai ganti JR-04, sedangkan K-21 dan K-22 mendapat tambahan JR-04 (alasannya di naskah masing-masing dan di `tambahan/NASKAH-TAMBAHAN.md`). Di giliran 3, JR-29 menjadi "UU No. 22 Tahun 2009 tentang LLAJ, Pasal 232 dan Pasal 240 huruf a", JR-31 menjadi "UU No. 8 Tahun 1999, Pasal 4 huruf b dan Pasal 7 huruf g" (juga untuk K-26), dan K-24 mendapat tambahan JR-05. Di giliran 4, teks JR-32 dan JR-33 tetap seperti usulan. Di giliran 5, JR-34 menjadi "UU No. 6 Tahun 2014, Pasal 32 ayat (2) dan ayat (3) serta Pasal 34 ayat (2)", JR-35 menjadi "UU No. 24 Tahun 2007, Pasal 26 ayat (1) huruf a dan Pasal 27 huruf b", dan K-29 serta K-31 mendapat tambahan JR-04. Di giliran 6, JR-36 menjadi "UU No. 11 Tahun 2010, Pasal 66 ayat (1) dan Pasal 85 ayat (1)", teks JR-37 dan JR-38 tetap seperti usulan, dan K-33 mendapat tambahan JR-13. Di giliran 7, JR-39 menjadi "UU No. 8 Tahun 2016, Pasal 12 huruf a dan Pasal 105 ayat (1)", sedangkan teks JR-40 dan JR-41 tetap seperti usulan; UU 17/2023 ternyata tidak memuat ayat larangan merokok tersendiri (catatan di `tambahan/K-37.md`). Di giliran 8, teks JR-42 tetap seperti usulan, dan JR-43 menjadi "UU No. 11 Tahun 2008 sebagaimana telah diubah terakhir dengan UU No. 1 Tahun 2024, Pasal 16A ayat (1) dan ayat (4)"; angka batas umur dari aturan pelaksananya tidak dipakai di naskah (catatan di `tambahan/K-40.md`). Kolom "Yang dibutuhkan kejadian" adalah isi yang harus ada di pasal itu, bukan kutipan bunyi pasal. Rujukan lama yang dipakai ulang tidak perlu dicek ulang bunyinya, cukup kecocokannya dengan kejadian baru. Bila tautan tidak terbuka, cari jenis, nomor, dan tahunnya di https://peraturan.bpk.go.id.

| JR | Teks rujukan (usulan) | Dipakai di | Tautan | Yang dibutuhkan kejadian | Yang perlu dicek |
|---|---|---|---|---|---|
| JR-24 | UU No. 24 Tahun 2009, Pasal 24 huruf c | K-17 | https://peraturan.bpk.go.id/Details/38661/uu-no-24-tahun-2009 | Larangan mengibarkan bendera negara yang rusak, robek, luntur, kusut, atau kusam | Pasal 7 (pengibaran bendera pada 17 Agustus) cukup sebagai konteks, bukan rujukan |
| JR-25 | UU No. 23 Tahun 2002 jo. UU No. 35 Tahun 2014, Pasal 10 | K-18 | https://peraturan.bpk.go.id/Details/44473/uu-no-23-tahun-2002 · UU 35/2014: https://peraturan.go.id/files/uu35-2014bt.pdf | Hak anak menyatakan pendapat dan didengar pendapatnya | Apakah Pasal 10 termasuk yang diubah UU 35/2014 (Pasal I UU 35/2014) |
| JR-26 | UU No. 22 Tahun 2009 tentang LLAJ, Pasal 28 ayat (1) | K-19 | https://peraturan.bpk.go.id/Details/38654/uu-no-22-tahun-2009 | Larangan berbuat sesuatu yang merusak atau mengganggu fungsi jalan | Pastikan tidak diubah UU Cipta Kerja, dan gang kampung termasuk jalan untuk lalu lintas umum menurut Pasal 1 |
| JR-27 | UU No. 20 Tahun 2003, Pasal 12 ayat (2) huruf a | K-20 | https://peraturan.bpk.go.id/Details/43920/uu-no-20-tahun-2003 | Kewajiban peserta didik menjaga norma pendidikan | RUU perubahan UU Sisdiknas sedang dibahas DPR (per Oktober 2026); bila disahkan, rujukan ditinjau ulang |
| JR-28 | UU No. 28 Tahun 2014, Pasal 5 ayat (1) huruf a | K-22 | https://peraturan.go.id/files/uu28-2014bt.pdf | Hak moral pencipta agar namanya tetap dicantumkan pada ciptaannya | Rancangan mural siswa termasuk ciptaan yang dilindungi |
| JR-29 | UU No. 22 Tahun 2009 tentang LLAJ, Pasal 232 | K-23 | Sama dengan JR-26 | Kewajiban orang yang melihat kecelakaan lalu lintas untuk menolong korban dan melapor ke polisi | Pastikan tidak diubah UU Cipta Kerja |
| JR-30 | UU No. 22 Tahun 2009 tentang LLAJ, Pasal 24 | K-24 | Sama dengan JR-26 | Kewajiban penyelenggara jalan segera memperbaiki jalan rusak, atau memberi tanda bila belum bisa diperbaiki | Pastikan tidak diubah UU Cipta Kerja; siapa penyelenggara jalan di dekat halte kampung |
| JR-31 | UU No. 8 Tahun 1999, Pasal 4 | K-25, K-26 | https://peraturan.go.id/files/uu8-1999.pdf | Hak konsumen mendapat barang atau jasa sesuai nilai tukar yang dibayar, dan hak atas informasi yang benar dan jujur | Apakah teks rujukan menyebut huruf tertentu atau Pasal 4 saja |
| JR-32 | UU No. 23 Tahun 2002 jo. UU No. 35 Tahun 2014, Pasal 76I | K-27 | Sama dengan JR-25 | Larangan membiarkan atau melakukan eksploitasi ekonomi terhadap anak | Pasal 76I disisipkan UU 35/2014, jadi bunyinya dibaca di UU 35/2014 |
| JR-33 | UU No. 7 Tahun 2011, Pasal 23 ayat (1) | K-28 | https://jdih.kemenkeu.go.id/fulltext/2011/7TAHUN2011UU.htm | Larangan menolak rupiah sebagai alat pembayaran, kecuali bila keasliannya diragukan | Pastikan perubahan oleh UU 4/2023 (P2SK) tidak menyentuh pasal ini |
| JR-34 | UU No. 6 Tahun 2014, Pasal 34 ayat (2) | K-29 | https://peraturan.bpk.go.id/Details/38582/uu-no-6-tahun-2014 | Pemilihan kepala desa bersifat langsung, umum, bebas, rahasia, jujur, dan adil | Pastikan tidak diubah UU 3/2024; lembaga yang menerima laporan politik uang di pemilihan kepala desa |
| JR-35 | UU No. 24 Tahun 2007, Pasal 27 | K-30 | https://jdih.kemenkeu.go.id/fulltext/2007/24tahun2007uu.htm | Kewajiban setiap orang ikut dalam penanggulangan bencana | Bunyi Pasal 27 belum terbaca langsung saat Plan; UU ini masih berlaku karena RUU penggantinya belum disahkan |
| JR-36 | UU No. 11 Tahun 2010, Pasal 66 ayat (1) | K-32 | https://peraturan.bpk.go.id/Details/38552/uu-no-11-tahun-2010 | Larangan merusak cagar budaya, seluruh maupun bagiannya | Status cagar budaya prasasti cukup disebut di situasi, misalnya lewat papan keterangan |
| JR-37 | UU No. 5 Tahun 1990 jo. UU No. 32 Tahun 2024, Pasal 21 ayat (2) huruf a | K-33 | https://peraturan.bpk.go.id/Details/46710/uu-no-5-tahun-1990 · UU 32/2024: https://peraturan.bpk.go.id/Details/295135/uu-no-32-tahun-2024 | Larangan menangkap, memelihara, mengangkut, atau memperdagangkan satwa dilindungi dalam keadaan hidup | Bunyi dan huruf sesudah perubahan UU 32/2024; kukang termasuk satwa dilindungi menurut daftar jenis yang berlaku (Permen LHK P.106/2018 atau penggantinya) |
| JR-38 | UU No. 23 Tahun 2002 jo. UU No. 35 Tahun 2014, Pasal 20 | K-34 | Sama dengan JR-25 | Negara, pemerintah, masyarakat, keluarga, dan orang tua sama-sama wajib melindungi anak | Bunyi Pasal 20 sesudah diubah UU 35/2014 |
| JR-39 | UU No. 8 Tahun 2016, Pasal 12 huruf a | K-35 | https://peraturan.go.id/files/uu8-2016bt.pdf | Hak penyandang disabilitas memperoleh informasi dan komunikasi yang mudah diakses dalam pelayanan kesehatan | Pasal 8 UU ini tentang hak privasi, jadi tidak dipakai (koreksi a) |
| JR-40 | UU No. 23 Tahun 2002 jo. UU No. 35 Tahun 2014, Pasal 27 ayat (1) dan (2) | K-36 | Sama dengan JR-25 | Identitas anak diberikan sejak lahir dan dituangkan dalam akta kelahiran | Apakah Pasal 27 diubah UU 35/2014. Aturan biaya akta (UU Administrasi Kependudukan) tidak dirujuk, jadi situasi tidak menyebut biaya |
| JR-41 | UU No. 17 Tahun 2023, Pasal 151 ayat (1) | K-37 | https://peraturan.bpk.go.id/Details/258028/uu-no-17-tahun-2023 | Fasilitas pelayanan kesehatan termasuk kawasan tanpa rokok | Ayat yang memuat larangan merokok di kawasan itu, bila ada, ikut dicantumkan |
| JR-42 | UU No. 27 Tahun 2022, Pasal 65 ayat (1) | K-39 | https://jdih.komdigi.go.id/produk_hukum/view/id/832/t/undangundang%2Bnomor%2B27%2Btahun%2B2022 | Larangan memperoleh atau mengumpulkan data pribadi orang lain secara melawan hukum | Kecocokan dengan pesan berhadiah yang meminta data |
| JR-43 | UU No. 11 Tahun 2008 sebagaimana telah diubah terakhir dengan UU No. 1 Tahun 2024, Pasal 16A | K-40 | https://jdih.komdigi.go.id/index.php/produk_hukum/view/id/884/t/undangundang+nomor+1+tahun+2024 | Kewajiban penyelenggara sistem elektronik melindungi anak, termasuk soal batas umur pengguna | Ayat yang tepat (pra-pemeriksaan mencatat ayat (1) dan (4)). Aturan pelaksananya (PP 17/2025 dan Permenkomdigi 9/2026) hanya dibaca sebagai konteks, misalnya untuk batas umur |

### Usulan 1. Daftar tema (KT-B8)

- (a, saran) 24 tema di "Daftar tema" di atas.
- (b) Perubahan sekecil mungkin: hanya K-23 dan K-32 yang diganti (koreksi c), sedangkan tema lain dari usulan sebelumnya tetap, dengan judul dan rujukan yang dibetulkan. Akibatnya tiga tema masih menjadikan tokoh berwenang pelanggar (AGENTS bagian 8), dua tema tidak punya pasal yang cocok, dan delapan tema tetap mirip kejadian lama.
- (c) Pemilik proyek memilih per kode. Tema yang tidak dipilih diganti tema cadangan berikut, yang belum dipra-periksa:
  - C-1 "Suara OSIS ditukar jajan" (Z2). Pasal 22E ayat (1) UUD tentang asas pemilu hanya bisa menjadi pembanding, karena pemilihan OSIS bukan pemilu. Tidak dipakai bersama K-29.
  - C-2 "Coretan di tembok tetangga" (Z1), dengan JR-10 (hak milik). Tidak dipakai bersama K-32, karena sama-sama merusak.
  - C-3 "Keluhan soal layanan" (Z7). Rujukannya belum dicari.

### Usulan 2. Urutan giliran (KT-B9)

Aturan pemilik proyek (21 November 2026): satu zona, yaitu tiga kejadian, per giliran, sehingga ada delapan giliran (KT-B2 diubah).

- (a, saran) Z1 sampai Z8 berurutan. Nomor kode mengikuti urutan giliran, sehingga bila usulan 3b dipilih, kode yang diberikan konsol saat menyimpan (kode terbesar ditambah satu) juga sama dengan nomor di Plan.

| Giliran | Zona | Kejadian | Peninjauan khusus | Frasa persetujuan |
|---|---|---|---|---|
| 1 | Z1 Rumah dan gang | K-17, K-18, K-19 | — | "Setuju: naskah tambahan Z1" |
| 2 | Z2 Sekolah | K-20, K-21, K-22 | — | "Setuju: naskah tambahan Z2" |
| 3 | Z3 Jalan dan halte | K-23, K-24, K-25 | — | "Setuju: naskah tambahan Z3" |
| 4 | Z4 Pasar | K-26, K-27, K-28 | K-27 | "Setuju: naskah tambahan Z4" |
| 5 | Z5 Balai warga | K-29, K-30, K-31 | K-30 | "Setuju: naskah tambahan Z5" |
| 6 | Z6 Taman, sungai, dan pantai | K-32, K-33, K-34 | K-34 | "Setuju: naskah tambahan Z6" |
| 7 | Z7 Puskesmas dan kantor desa | K-35, K-36, K-37 | K-35 | "Setuju: naskah tambahan Z7" |
| 8 | Z8 Pojok gawai | K-38, K-39, K-40 | K-38, K-40 | "Setuju: naskah tambahan Z8" |

- (b) Mulai dari Z3, karena dua rujukannya berasal dari UU LLAJ yang naskahnya sudah pernah dibuka untuk K-05 dan K-06, sehingga cocok untuk mencoba format tiga kejadian per giliran. Bila usulan 3b dipilih, kejadian tetap harus disimpan di konsol menurut urutan kode, bukan urutan giliran.
- (c) Zona yang memuat peninjauan khusus lebih dulu (Z6, Z7, Z8, lalu Z4 dan Z5), agar keputusan yang sulit selesai lebih awal. Catatan di (b) juga berlaku.

Setiap giliran: naskah ketiga kejadian tampil di balasan untuk dinilai, ditambah ZIP kecil berisi ketiga berkas `naskah/tambahan/K-xx.md`, `naskah/tambahan/NASKAH-TAMBAHAN.md`, dan `naskah/STATUS.md`. Rujukan baru giliran itu dipra-periksa di sumber resmi (KT-B7). Permintaan revisi cukup ditulis bebas.

### Usulan 3. Cara memasukkan ke basis data (KT-B10)

Yang sudah pasti:

- JS-12 Selesai: kejadian dan rujukan bisa diketik di penyunting konsol sekarang. Kejadian baru mendapat kode saat pertama kali berhasil disimpan (kode terbesar ditambah satu), dan rujukan baru mendapat nomor JR berikutnya dengan status `belum`.
- JS-19 belum direncanakan. Fitur itu termasuk versi 1.1 dan menggabungkan log audit, pengaturan umum, ruang uji, serta impor dan ekspor bank (JFR-48).
- D1 uji dan D1 produksi terpisah. D1 produksi mulai kosong dan hanya diisi bank awal pada deploy produksi pertama (`PLAN.md`, catatan untuk Plan JS-16). Jadi, apa pun caranya, kejadian tambahan harus masuk ke kedua basis data.
- Di semua cara, rujukan diverifikasi dan kejadian diterbitkan oleh akun Peninjau di konsol, di setiap basis data (AGENTS 7 butir 7). Agen dan skrip tidak pernah menandai rujukan terverifikasi. Perkiraan kasar untuk 20 rujukan dan 24 kejadian: 45–60 menit per basis data, dihitung dari perkiraan 30–45 menit untuk 16 kejadian di catatan Plan JS-16.
- Jangan mencampur dua cara di satu basis data. Kejadian yang sudah diketik di konsol memakai kode K-17 dan seterusnya, sehingga semai atau impor untuk basis data itu harus disesuaikan lebih dulu.

| | (a) Semai tambahan | (b) Diketik di konsol | (c) JS-19 dulu, lalu impor |
|---|---|---|---|
| Pekerjaan Anda memasukkan isi | Tidak ada; hanya menyetujui Plan semai, lalu commit dan push seperti biasa | Sekitar 6 jam (salin-tempel) atau 9,5 jam (ketik ulang) per basis data, untuk dua basis data | Mengunggah berkas impor di konsol, sekali per basis data |
| Pekerjaan agen | Sesi B: Plan kecil, Build, dan Test semai; Sesi A: catatan Architecture | Tidak ada; lembar salin bila diminta | Sesi A: memecah JS-19 lalu satu siklus fitur penuh; Sesi B: data impor |
| Kapan ada di basis data uji | Sesudah fitur semai di-push | Langsung sesudah setiap giliran diketik | Sesudah JS-19 Selesai |
| Basis data produksi | Otomatis saat deploy | Diketik ulang | Diimpor ulang |
| Teks sama dengan naskah | Dipastikan uji | Bergantung ketelitian menyalin | Dipastikan uji Sesi B pada berkas impor |
| Pengaruh ke rilis 1.0 | Kecil; dikerjakan Sesi B di luar jalur utama Sesi A | Tidak ada | Menunda JS-13 sampai JS-16, atau impor baru ada sesudah rilis |

- (a, saran) **Semai tambahan.** Sesi B menyiapkan berkas data tambahan di `server/jejak-setara/seed/` beserta uji yang mencocokkannya huruf demi huruf dengan naskah di `naskah/tambahan/`. `semai.mjs` menyemainya sekali per basis data dengan penanda sendiri, bukan `semai_bank_awal`. Langkah "Semai bank awal" yang sudah ada di alur kerja uji menjalankannya otomatis sesudah push, begitu juga langkah semai produksi kelak (Permintaan A-5). Anda tidak mengetik dan tidak menjalankan perintah. Rujukan masuk berstatus `belum` dan kejadian berstatus Siap tinjau, sama seperti bank awal; paket usulan 4 bisa ikut disemai. Syaratnya, cara ini perlu Plan kecil sendiri dengan batas berkas di luar `naskah/` (berkas semai, `semai.mjs`, dan uji konten, seperti batas JS-05), serta catatan Architecture bagian 10.6 dari Sesi A. Semai dirancang agar tidak menulis apa pun bila K-17 sampai K-40 atau JR-24 sampai JR-43 sudah terpakai di basis data itu. Waktunya (sekali sesudah giliran 8, atau bertahap dengan penanda masing-masing) ditetapkan di Plan semai.
- (b) **Diketik di konsol.** Bisa dimulai begitu giliran pertama disetujui, tanpa kode baru. Perkiraan kasar dari panjang K-06 dan K-13 (1.722–1.866 karakter dalam 21 bagian per kejadian): sekitar 12 menit per kejadian bila disalin-tempel dari naskah, atau sekitar 20 menit bila diketik ulang, ditambah sekitar 4 menit per rujukan baru. Untuk 24 kejadian dan 20 rujukan, hasilnya sekitar 6 jam (salin-tempel) atau 9,5 jam (ketik ulang) per basis data, atau sekitar 45 menit per giliran, lalu diulang untuk produksi. Kejadian dan rujukan harus disimpan persis menurut urutan nomor di Plan, karena kode diberikan menurut urutan simpan. Ketepatan teks bergantung pada ketelitian menyalin, karena konsol hanya memeriksa batas panjang dan aturan isian. Bila diminta, Sesi B menambah "lembar salin" per giliran yang menyusun setiap isian menurut urutan di penyunting.
- (c) **JS-19 lebih dulu, lalu impor.** Memajukan impor berarti memecah JS-19 (keputusan pemilik proyek dan Plan Sesi A), lalu satu siklus fitur penuh dengan empat gerbang. Bila didahulukan, JS-13 sampai JS-16 (rilis 1.0) tertunda; bila tidak, impor baru tersedia sesudah rilis. Bentuk berkas impor baru diketahui sesudah Specify JS-19, jadi Sesi B baru bisa menyiapkan data sesudah itu. Rujukan hasil impor tetap `belum` dan kejadian hasil impor belum terbit (`PLAN.md`, catatan untuk Plan JS-16), sehingga impor hanya menghemat pengetikan.

### Usulan 4. Paket (KT-B11)

Batas aman satu paket adalah 6 kejadian per zona (hasil percobaan 1). Paket disusun admin di konsol, atau ikut disemai bila usulan 3a dipilih. Nama paket paling banyak 40 karakter dan tidak boleh kembar. Lama ronde dipilih terpisah saat membuat ruang (10, 15, atau 20 menit; JFR-01), jadi nama paket tidak memakai angka menit.

- (a, saran) Tiga paket:

| Paket | Isi | Per zona | Titik terpakai di ruang lebih dari 50 pemain | Bisa dipakai ruang biasa |
|---|---|---|---|---|
| Paket inti 16 (tetap) | K-01 sampai K-16 | 2 | 4 dari 12 | Sudah, di lingkungan uji |
| Paket lanjutan 24 | K-17 sampai K-40 | 3 | 6 dari 12 | Sesudah ke-24 kejadiannya terbit |
| Paket lengkap 40 | K-01 sampai K-40 | 5 | 10 dari 12 | Sesudah ke-40 kejadiannya terbit |

- (b) Semua paket berisi 16 kejadian (2 per zona): Paket inti 16, Paket ragam A (dua kejadian tambahan pertama di setiap zona), dan Paket ragam B (kejadian tambahan ketiga di setiap zona, ditambah satu kejadian bank awal per zona). Kepadatannya sama dengan Paket inti 16, tetapi ada lebih banyak paket untuk dikelola.
- (c) Hanya Paket inti 16 dan Paket lengkap 40.

### Usulan 5. Nomor rujukan (KT-B12)

- (a, saran) JR-24 sampai JR-43 menjadi nomor tetap sekarang, diurutkan menurut kejadian pertama yang memakainya, seperti KT-B3. Sebelum giliran 1 dimasukkan ke basis data, dipastikan dulu bahwa K-17 dan JR-24 ke atas belum terpakai ("Yang masih ditunggu", butir 8).
- (b) Nomor sementara, ditetapkan saat dimasukkan ke basis data.

### Usulan 6. Tempat dan format naskah tambahan (KT-B13)

- (a, saran) Subfolder `naskah/tambahan/` berisi `K-17.md` sampai `K-40.md`, dengan format KT-B1 dan pegangan gaya yang sama, ditambah `NASKAH-TAMBAHAN.md` berisi daftar 24 kejadian dan statusnya, pemantauan panjang pilihan, set tokoh dan latar, serta pustaka JR-24 sampai JR-43. Uji `naskah-cocok` tidak membaca subfolder, jadi "Jejak: uji" tetap hijau. Bila usulan 3a dipilih, uji serupa untuk subfolder ini dibuat di Plan semai.
- (b) Berkas langsung di folder `naskah/` sambil mengubah uji `naskah-cocok`. Cara ini perlu batas berkas di luar `naskah/`, karena uji sekarang menganggap setiap `K-xx.md` di folder itu harus ada di bank awal.
- (c) Satu berkas besar untuk ke-24 kejadian: sulit dinilai per giliran.

### Usulan 7. Aset baru untuk Sesi C (KT-B14)

Aset dipakai lewat set tokoh, jadi gambarnya harus Disetujui di `CREDITS.md` sebelum kejadiannya bisa disimpan di konsol atau disemai (uji `bank-aset`). Permintaan diteruskan pemilik proyek, seperti bagian "Untuk Sesi C".

- (a, saran) Hanya yang diperlukan. Wajib: prasasti (K-32), serta kukang dalam kandang dan penjualnya (K-33). Disarankan: pedagang kedua (K-26), agar pedagang K-07 tidak tampil lagi sebagai tokoh yang bermasalah. Benda lain (bendera lusuh, tumpukan pasir, motor jatuh, lubang jalan, amplop) cukup disebut di teks situasi.
- (b) Benda-benda lain di atas juga dibuatkan gambar: lebih hidup, tetapi pekerjaan Sesi C lebih banyak.
- (c) Tanpa aset baru: K-32 dan K-33 diganti tema Z6 lain yang hanya memakai tokoh dan objek yang ada, ditulis sebelum giliran 6.

### Usulan 8. Peringatan paket di konsol (Permintaan A-14)

- (a, saran) Ajukan Permintaan A-14 ke Sesi A: konsol memberi peringatan, tanpa menolak, bila satu paket memuat lebih dari 6 kejadian di satu zona, karena di ruang berbatas lebih dari 50 pemain kejadian ketujuh dan seterusnya di zona itu tidak tampil tanpa pesan.
- (b) Cukup dicatat untuk admin di catatan rilis.

### Risiko

1. **Pasal rujukan baru belum diverifikasi.** Pra-pemeriksaan bukan verifikasi. Bila sebuah pasal ternyata tidak cocok, rujukan atau temanya diganti di giliran itu.
2. **Kode sudah terpakai.** Bila percobaan JS-12 di konsol uji sempat menyimpan kejadian atau rujukan baru, kode K-17 atau JR-24 di basis data uji sudah terpakai. Cukup dilihat di daftar kejadian dan pustaka rujukan konsol uji ("Yang masih ditunggu", butir 8).
3. **Kepekaan.** Enam kejadian perlu peninjauan khusus, dan beberapa lainnya perlu catatan kepekaan.
4. **Kepadatan titik.** Paket berisi lebih dari 6 kejadian per zona kehilangan kejadian tanpa pesan di ruang besar (usulan 4 dan 8).
5. **Perubahan undang-undang.** UU Sisdiknas sedang direvisi, sedangkan UU LLAJ, UU Desa, dan UU Mata Uang pernah diubah sebagian (kolom "Yang perlu dicek").
6. **Uji repositori.** Naskah tambahan di folder `naskah/` langsung atau rujukan baru di `NASKAH.md` membuat "Jejak: uji" merah (usulan 6).

### Perubahan dari usulan sebelumnya

Dari 24 tema, 9 dipertahankan atau dirumuskan ulang, dan 15 diganti: 10 karena terlalu mirip kejadian lama, 3 karena tokoh berwenang menjadi pelanggar (AGENTS bagian 8), dan 2 karena tidak ada pasal yang cocok dan temanya tidak jelas.

| Kode | Usulan sebelumnya | Sekarang | Alasan |
|---|---|---|---|
| K-17 | Iuran RT tertunggak tetangga miskin | Bendera yang sudah robek | Tidak ada pasal yang mewajibkan iuran RT, dan tema itu berisiko mempermalukan keluarga miskin |
| K-18 | Gaduh waktu belajar malam | Memilih sekolah lanjutan | Mirip K-02 (suara keras di lingkungan rumah) |
| K-19 | Nenek dipagari jalan ke mushola | Pasir menutup jalan gang | Inti dipertahankan (jalan gang terhalang). Judul diperjelas, pasalnya dari UU LLAJ, dan tempat ibadah tidak disebut agar tidak menjadi tema agama |
| K-20 | Guru memotong jeda istirahat | Bocoran soal ulangan | Guru menjadi pelanggar (AGENTS bagian 8) |
| K-21 | OSIS menutup lomba untuk kelas 7 | Ketua kelas harus laki-laki? | Mirip K-09 dan K-10 (lomba dan panitia) |
| K-22 | Sketsa mural dibrandal | Sketsa mural diakui teman | Judul tidak jelas (koreksi b). Inti diubah menjadi karya yang diakui orang lain, dengan rujukan hak moral pencipta |
| K-23 | Penyeberang tak memberi jalan lansia | Pengendara jatuh dekat halte | Terlalu mirip K-06 (koreksi c) |
| K-24 | Parkir liar memakan trotoar | Jalan berlubang dekat halte | Mirip K-06 (hak pejalan kaki) |
| K-25 | Rute angkot disingkat | Angkot berhenti sebelum tujuan | Inti dipertahankan. Judul diperjelas, dan rujukannya UU 8/1999 (koreksi a) |
| K-26 | Timbangan dimanipulasi | Berat belanjaan dikurangi | Inti dipertahankan. Judul diperjelas, rujukannya UU 8/1999 (koreksi a), dan memakai pedagang kedua |
| K-27 | Siswa disuruh mengangkut bawaan pedagang sambil dipatok | Anak kecil jadi kuli pasar | Inti dipertahankan. Judul diperjelas (koreksi b), dan rujukannya UU Perlindungan Anak, bukan Pasal 28I ayat (4) (koreksi a) |
| K-28 | Pedagang disingkirkan sempoyongan tanpa surat | Uang koin ditolak | Petugas menjadi pelanggar (AGENTS bagian 8), dan judulnya tidak jelas (koreksi b) |
| K-29 | Kegasakan musyawarah RT | Amplop untuk suara kakak | Mirip K-09 (musyawarah), dan judulnya tidak jelas (koreksi b) |
| K-30 | Remaja perempuan dilarang panitia bicara | Kentongan tanda bahaya | Mirip K-09 (berpendapat di rapat panitia) |
| K-31 | Dana kas tanpa laporan | Uang kas tanpa laporan | Inti dipertahankan, tanpa konteks lomba agar beda dengan K-09 |
| K-32 | Tongkol meroda di rumput taman | Nama diukir di prasasti | Terlalu mirip K-11 (koreksi c), dan judulnya tidak jelas (koreksi b) |
| K-33 | Nelayan muda ditolak karena logat | Kukang yang dijual | Mirip K-10 (logat diejek) |
| K-34 | Balita di sungai tanpa pengawasan | Anak kecil mencari ibunya | Inti dipertahankan (anak kecil tanpa pendamping), tanpa bahaya tenggelam dan tanpa menyalahkan ibu |
| K-35 | Imunisasi sulit bagi disabilitas | Pengumuman yang tak terdengar | Inti dipertahankan. Pasal 8 UU 8/2016 tentang hak privasi, jadi rujukannya Pasal 12 huruf a (koreksi a) |
| K-36 | Sinyal darurat layanan publik tak dibalas | Adik belum punya akta lahir | Petugas layanan publik menjadi pelanggar (AGENTS bagian 8) |
| K-37 | Anak disuruh membawa surat keluarga | Asap rokok di puskesmas | Pasal 28A tidak berayat, jadi rujukan "Pasal 28A ayat (3)" tidak ada (koreksi a), dan inti temanya tidak jelas |
| K-38 | Tantangan viral di jembatan | Tantangan berbahaya demi video | Inti dipertahankan, tanpa tempat dan cara yang bisa ditiru |
| K-39 | Kliping berita menyesatkan | Hadiah kuota minta data | Mirip K-16 (kabar menakutkan), dan Pasal 28F tidak berayat (koreksi a) |
| K-40 | Kata gurau etnis di grup kelas | Umur palsu di media sosial | Mirip K-10 (suku) dan K-15 (grup kelas) |

| Bagian | Usulan sebelumnya | Sekarang | Alasan |
|---|---|---|---|
| Ukuran giliran | Dua kejadian per giliran (KT-B2) | Satu zona, tiga kejadian, per giliran; delapan giliran | Instruksi pemilik proyek (koreksi d) |
| Paket | Paket 10, 15, dan 20 | Paket inti 16, lanjutan 24, dan lengkap 40 (usulan 4) | "Paket 10" berisi 12 kejadian, jadi tidak bisa dua per zona; menit ronde dipilih terpisah (JFR-01) (koreksi g) |
| Cara memasukkan | Data JSON untuk impor JS-19, lalu `npm test` | Tiga cara dibandingkan, tanpa perintah untuk pemilik proyek (usulan 3) | JS-19 belum dibuat, dan pemilik proyek tidak menjalankan perintah (koreksi e) |
| Jumlah rujukan baru | Sekitar 12 | 20 (JR-24 sampai JR-43) | Setiap pasal yang dipakai dicatat sendiri, tanpa nomor pasal karangan |
| Tempat naskah | Tidak disebut | `naskah/tambahan/` (usulan 6) | Uji `naskah-cocok` |

**Koreksi rujukan (koreksi a).**

| Di usulan sebelumnya | Yang benar | Di Plan ini |
|---|---|---|
| Pasal 28A ayat (3) UUD (K-37 lama) | Pasal 28A tidak berayat | Tidak dipakai; K-37 diganti |
| Pasal 28F ayat (2) UUD (K-39 lama) | Pasal 28F tidak berayat | JR-14 ("Pasal 28F UUD NRI 1945") di K-31 |
| Pasal 28D ayat (3) untuk kepastian hukum | Pasal 28D ayat (1) (JR-09) | Tidak ada tema baru tentang kepastian hukum |
| Pasal 28I ayat (4) untuk pekerja anak | Ayat itu tentang tanggung jawab negara; pekerja anak memakai UU Perlindungan Anak | JR-32 (Pasal 76I) dan JR-01 di K-27 |
| Pasal 28C untuk kebebasan berpendapat | Pasal 28E ayat (3) (JR-11) | Tidak ada tema baru tentang berpendapat; K-09 sudah ada |
| Pasal 28G ayat (1) untuk hak konsumen | UU No. 8 Tahun 1999 tentang Perlindungan Konsumen | JR-31 (Pasal 4) di K-25 dan K-26 |
| Pasal 7 untuk hak bermain anak | Pasal 11 UU 23/2002 jo. UU 35/2014 (JR-17) | Tidak ada tema baru tentang bermain; K-12 sudah ada |
| UU No. 5 Tahun 1974 | Tidak dipakai | — |
| Pasal 8 UU 8/2016 (K-35 lama) | Pasal 8 tentang hak privasi; hak kesehatan ada di Pasal 12 | JR-39 (Pasal 12 huruf a) di K-35 |

## Keputusan Plan naskah tambahan (22 November 2026)

Pemilik proyek membalas "Setuju: naskah tambahan", jadi semua saran (a) berlaku.

| Kode | Keputusan |
|---|---|
| KT-B8 | 1a: 24 tema di "Daftar tema" Plan naskah tambahan |
| KT-B9 | 2a: giliran Z1 sampai Z8 berurutan, tiga kejadian per giliran |
| KT-B10 | 3a: semai tambahan. Perlu Plan kecil sendiri dengan batas berkas di luar `naskah/`, serta catatan Architecture bagian 10.6 dari Sesi A. Sampai itu selesai, kejadian tambahan belum masuk basis data mana pun |
| KT-B11 | 4a: Paket inti 16 (tetap), Paket lanjutan 24 (K-17 sampai K-40), dan Paket lengkap 40 |
| KT-B12 | 5a: JR-24 sampai JR-43 nomor tetap, menurut kejadian pertama yang memakainya |
| KT-B13 | 6a: naskah di subfolder `naskah/tambahan/`, dengan `NASKAH-TAMBAHAN.md` sebagai daftar dan pustakanya |
| KT-B14 | 7a: aset baru hanya prasasti (K-32) serta kukang dalam kandang dan penjualnya (K-33), ditambah pedagang kedua (K-26). Permintaannya di "Untuk Sesi C" |
| Usulan 8 | 8a: Permintaan A-14 diajukan ke Sesi A |

## JS-05 — Konten

Entri Plan JS-05 (templat AGENTS 12.1). Entri ini ditulis di sini, bukan di `PLAN.md`, karena `PLAN.md` hanya diubah Sesi A (AGENTS bagian 4.1).

- Status: **Selesai (10 Nov 2026).** Revisi 1 disetujui 8 Nov 2026 (`Spesifikasi disetujui: JS-05`, termasuk D-6), di-push, dan "Jejak: uji" hijau. Pemeriksaan penutup 10 Nov 2026 dengan perintah resmi lulus semua (riwayat), dan `kontrak-d1.sql` dihapus di commit penutup. Laporan: Lulus (Revisi 1), kini final. Baris JS-05 di `PLAN.md` diubah Sesi A (Permintaan A-11). Sebelumnya: Revisi 1 (8 Nov 2026) dibangun dan diuji (laporan, bagian "Uji ulang Revisi 1"), lalu menunggu persetujuan. Sebelum itu: Gerbang 1 disetujui dengan usulan 1a sampai 10a, Gerbang 2 dengan D-1 sampai D-5 tanpa perubahan, lalu dibangun dan diuji 7 Nov 2026. Sesudah push 8 Nov 2026, "Jejak: uji" gagal di `bank-semai` (riwayat). Spesifikasi: [`specs/JS-05-konten.md`](../specs/JS-05-konten.md). Laporan: [`tests/JS-05-hasil.md`](../tests/JS-05-hasil.md). Syarat Selesai (Revisi 1 disetujui, ZIP perbaikan di-commit, dan "Jejak: uji" hijau) terpenuhi 10 Nov 2026.
  - Baris status di kepala `specs/JS-05-konten.md` dan kalimat keputusan di `tests/JS-05-hasil.md` masih menulis "menunggu" atau "menjadi final bila …", karena pemeriksaan penutup hanya mengubah berkas ini (keputusan pemilik proyek, 10 Nov 2026). Berkas ini yang mencatat status akhirnya.
  - Pemeriksaan sebelum Plan (AGENTS 4.1 langkah 1): pemilik proyek menyatakan JS-02 selesai dan sudah di-push (7 Nov 2026). ZIP 7 Nov 2026 memuat kode `app/jejak-setara/inti/` dari JS-02, dan laporan JS-02 berkeputusan Lulus (dengan pemeriksaan pengganti). `PLAN.md` masih menulis JS-02 "Diuji"; status Selesai dicatat Sesi A di awal Plan JS-03, sesuai catatan "Plan JS-03, langkah pertama" di `PLAN.md`.
  - KT-10 dijawab pemilik proyek (7 Nov 2026): K-02 versi A. Keputusan ini sudah diterapkan di ZIP Gerbang 1 ini (`K-02.md` dan `NASKAH.md`).
- Memenuhi: JFR-15, JFR-16, JFR-43, dan JFR-45 (bagian data), ditambah Paket inti 16 untuk JFR-46. Rinciannya: 16 kejadian, dua per zona, untuk penempatan per ruang (JFR-15); isi dialog dua langkah dan kartu dampak (JFR-16); status awal kejadian (JFR-43); serta pustaka 23 rujukan dengan teks, sumber, dan status `belum` (JFR-45). Juga Architecture 5.4 (satu skema `zod` untuk bank awal dan isian konsol), JA-10 (bank awal disemai dari repositori ke D1), dan 10.6 (agen dan skrip tidak pernah menyemai `terverifikasi`).
- Bergantung pada: JS-02 (selesai menurut pemilik proyek). Menjalankan semai di D1 sungguhan juga memerlukan tabel D1 dan alur kerja dari JS-03 (Sesi A, Permintaan A-5), tetapi data, skema, pemeriksaan, dan skrip tidak menunggu itu. Kunci set tokoh memakai aset Sesi C yang sudah Disetujui (6 Nov 2026).
- File yang dibuat/diubah:
  - Di ZIP Gerbang 1 ini: `naskah/STATUS.md` (entri ini dan Permintaan A-5 sampai A-9), `naskah/K-02.md` (hanya versi A), dan `naskah/NASKAH.md` (status dan properti K-02).
  - Baru, inti murni (usulan 1): `app/jejak-setara/inti/konten/skema.ts` dan `app/jejak-setara/inti/konten/periksa.ts`.
  - Baru, data dan skrip: `server/jejak-setara/seed/bank-awal.json` (usulan 2 dan 3) dan `scripts/jejak-setara/semai.mjs` (usulan 7). Specify menambah `server/jejak-setara/seed/kontrak-d1.sql`: kontrak tabel untuk uji semai sebelum migrasi JS-03 ada, bukan migrasi. Berkas itu dihapus di Revisi 1 (8 Nov 2026), karena uji kini memakai `0001_awal.sql`.
  - Baru, uji di `app/jejak-setara/__tests__/konten/` (usulan 9): `bank-skema.test.ts`, `bank-aturan.test.ts`, `bank-protokol.test.ts`, `bank-aset.test.ts`, `bank-semai.test.ts`, `bank-peta.test.ts`, `naskah-cocok.test.ts`, dan berkas pembantu `naskah-urai.ts`.
  - Baru, dokumen: `docs/jejak-setara/specs/JS-05-konten.md` (ZIP Gerbang 2) dan `docs/jejak-setara/tests/JS-05-hasil.md` (Test), sesuai usulan 10a.
  - Diubah saat Build: `naskah/NASKAH.md` (bagian baru "Set tokoh dan latar titik (bank awal)", berisi tabel D-1 dan D-2) dan `naskah/STATUS.md`.
  - Tidak disentuh: `package.json`, lockfile, alur kerja, `server/jejak-setara/wrangler.jsonc`, folder migrasi, berkas `inti/` lain (termasuk `tipe.ts` dan `protokol.ts`), `teks.ts`, keempat dokumen utama, aset, kode dan dokumen Sehari Setara, serta galeri. Perubahan yang dibutuhkan di sana ditulis sebagai Permintaan A-5 sampai A-9.
- Migrasi D1: tidak ada. Tabel D1 dibuat Sesi A di JS-03; semai menulis ke tabel Architecture 5.2 sesuai kontrak di Permintaan A-5.
- Pesan protokol baru/berubah: tidak ada. Isi bank diperiksa terhadap skema pesan JS-02 yang sudah ada.
- Aset yang dibutuhkan: tidak ada aset baru. `setTokoh` memakai 37 berkas yang sudah Disetujui: 26 tokoh dan 11 properti (usulan 4).
- Hasil percobaan risiko (7 Nov 2026, di luar repositori; Node 22.23.4 dengan `zod` 3.25.76 dan `tsx` 4.23.12 dari alat global, karena pemasangan paket tertutup):
  - **Naskah ke data.** Pengurai kecil membaca ke-16 naskah dalam 3,5 ms (K-02 versi A). Prototipe skema `zod` dengan batas Architecture 5.4: 16 dari 16 lolos. Ke-336 angka di tabel "Pemeriksaan panjang" naskah dihitung ulang: 0 berbeda. Bagian terpanjang dibanding batasnya: judul 20/32, situasi 250/280 (K-02), pertanyaan 75/100, pilihan Langkah 1 79/90, umpan balik 154/160 (K-16), petunjuk 94/120, pilihan Langkah 2 104/140, "yang terjadi" 145/160 (K-14), hak atau kewajiban 100/120, dan topik 36 karakter. Semua situasi terdiri atas 3 kalimat. Potongan sama terpanjang antara petunjuk dan pilihan benar 5–19 karakter, sama dengan catatan naskah. Huruf kapital di tengah kalimat di luar nama diri: 1 temuan ("PR", singkatan), atau 0 bila singkatan huruf besar dikecualikan. Selisih panjang pilihan sama dengan tabel `NASKAH.md`.
  - **Urutan pilihan.** Di ke-16 naskah, pilihan benar Langkah 1 selalu di baris pertama, dan pilihan Langkah 2 selalu berurutan berisiko, tepat, kurang tepat (usulan 3).
  - **Rujukan.** 23 rujukan, semuanya dipakai, 2–4 per kejadian. Teks terpanjang 120 karakter (JR-21), di bawah batas 160 karakter teks rujukan di pesan protokol. Ke-11 teks yang berpadanan R-xx sama persis dengan `app/sehari-setara/content/references.ts`, dan kolom "Dipakai di" di `NASKAH.md` cocok dengan naskah.
  - **Protokol JS-02.** Dari setiap kejadian dibangun pesan `kejadian_terbuka`, `petunjuk`, `hasil_1`, `hasil_2`, dan `data_pembahasan`, ditambah satu pesan `selesai` berisi 16 rekap. Ke-81 pesan itu diperiksa dengan skema asli `protokol.ts`: 0 gagal. Pesan terbesar adalah `data_pembahasan` (2.207 byte) dan `selesai` (9.385 byte). Keduanya dikirim server, jadi batas 2 KB untuk pesan masuk tidak berlaku.
  - **Set tokoh.** Baris "Set tokoh dan properti" di naskah berisi 2–6 unsur; empat kejadian lebih dari 4 bila setiap unsur dihitung (K-07, K-08, dan K-10 masing-masing 5; K-12 6). Pratinjau O3 Sesi C yang sudah disetujui memuat 5 unsur di K-07, K-08, dan K-12. Skema protokol JS-02 membatasi `setTokoh` paling banyak 4. Dengan aturan usulan 4a, setiap kejadian memakai 1–4 kunci, seluruhnya 37 kunci berbeda, dan semuanya berkas Disetujui yang tercatat di `CREDITS.md`.
  - **Latar dan titik peta.** Penempatan JS-02 (`tempatkanKejadian`) memberi setiap kejadian satu titik acak dari semua titik zonanya. Dua zona memuat kejadian dengan latar berbeda: Z6 (K-11 di tepi sungai, K-12 di lapangan taman) dan Z7 (K-13 di ruang tunggu puskesmas, K-14 di depan kantor desa). Z3 memerlukan halte dan zebra cross di setiap titiknya (usulan 6).
  - **Ukuran bank.** Prototipe `bank-awal.json` (23 rujukan, 16 kejadian, 1 paket) berukuran 61.492 byte, atau 12.598 byte sesudah gzip.
  - **SQL semai di SQLite.** Dari prototipe bank disusun 73 pernyataan SQL (64.461 byte; pernyataan terpanjang 3.094 byte, batas D1 100.000 byte), lalu dijalankan di SQLite 3.53.4 bawaan Node (`node:sqlite`) dengan tabel menurut Architecture 5.2:
    - Semai pertama menghasilkan 23 rujukan, 16 kejadian, 16 versi, 1 paket, 16 baris isi paket, dan 1 penanda dalam 0,9 ms. Semua rujukan berstatus `belum`, semua kejadian `tinjau`, semua versi `kerja`, dan isi JSON di basis data sama dengan bank.
    - Semai ulang sesudah simulasi kerja di konsol (JR-04 ditandai terverifikasi oleh akun peninjau uji, judul K-01 disunting, K-05 dihapus): tidak ada baris yang berubah atau muncul lagi.
    - Semai yang terputus di tengah (36 dari 73 pernyataan), lalu diulang penuh: hasilnya lengkap.
    - Teks berisi tanda kutip tunggal dan potongan perintah SQL tersimpan utuh. Kata "terverifikasi" dan perintah BEGIN atau COMMIT tidak ada di SQL.
  - **Dokumentasi Cloudflare** (developers.cloudflare.com, 7 Nov 2026): `wrangler d1 execute <DATABASE> --file … --local | --remote [--env …]`; tanpa `--remote`, perintah berjalan di basis data lokal; satu pernyataan paling besar 100.000 byte; berkas impor paling besar 5 GB; perintah BEGIN TRANSACTION dan COMMIT harus dibuang dari berkas yang diimpor. Architecture belum merinci semai, jadi tidak ada yang bertentangan.
  - **Galeri.** `build:pages` tidak bisa dijalankan tanpa dependensi, jadi dipakai pengganti seperti di Test JS-02: kata baru di berkas diperiksa dengan API `compile` tailwindcss 4.3.3. Uji kewarasan menangkap 2 dari 2 kelas contoh. Prototipe bank dan SQL menambah 43 kata baru, dan 0 di antaranya menjadi kelas Tailwind. Untuk ketiga dokumen Gerbang 1 ini, semua kata yang tidak ada di berkas lain repositori ikut diperiksa, dan 0 di antaranya menjadi kelas Tailwind. Pemeriksaan resmi `build:pages` (178 berkas identik byte) dijalankan saat dependensi bisa dipasang.
- Usulan (semua saran (a) disetujui pemilik proyek, 7 November 2026):
  1. **Skema dan aturan konten (`inti/konten/`).** — (a, saran) `skema.ts` berisi skema `zod` untuk satu kejadian (bentuk `IsiKejadian` di `tipe.ts` dengan batas Architecture 5.4), satu rujukan, satu paket, dan berkas bank awal. `periksa.ts` berisi aturan yang tidak bisa ditulis sebagai skema: situasi 1–3 kalimat; petunjuk tidak menyalin pilihan benar (paling banyak 20 karakter berturut-turut yang sama, sedangkan naskah sekarang paling banyak 19); tepat satu pilihan benar dan sedikitnya satu pilihan tepat; kode dan id unik; rujukan dan kunci set tokoh harus ada; serta huruf kapital di tengah kalimat sebagai peringatan. Keduanya murni (lolos uji kemurnian JS-02), sehingga server dan konsol (JS-12) memakai aturan yang sama, sesuai Architecture 5.4. Setiap temuan punya kode tetap, misalnya `SITUASI_KALIMAT`; kalimat yang tampil di konsol ditetapkan di JS-12. Batas yang belum tertulis di Architecture 5.4 diusulkan: teks rujukan ≤ 160 karakter (sama dengan protokol), topik ≤ 40, serta batas sumber dan catatan rujukan (Permintaan A-7). — (b) Satu berkas `skema.ts` untuk semuanya: berkas lebih sedikit, tetapi skema dan aturan tambahan bercampur. — (c) Skema hanya di uji konten: lebih cepat sekarang, tetapi JS-12 harus menulis ulang aturan yang sama untuk konsol, bertentangan dengan Architecture 5.4.
  2. **Bentuk `bank-awal.json` dan hubungannya dengan naskah.** — (a, saran) Satu berkas JSON berversi: `rujukan` (23 rujukan: id, teks, sumber, padanan Sehari Setara, dan catatan untuk Peninjau), `kejadian` (16 kejadian, persis `IsiKejadian`), dan `paket` (Paket inti 16, urutan K-01 sampai K-16). Rujukan **tidak punya kolom status** di berkas ini, dan skema menolak kolom itu, sehingga status hanya bisa ditulis semai sebagai `belum`. Catatan untuk Peninjau diambil dari kolom "Yang dibutuhkan kejadian" dan catatan sumber di berkas ini, bukan dari pra-pemeriksaan agen. Naskah `K-xx.md` tetap menjadi bentuk yang Anda setujui; uji `naskah-cocok` membandingkan setiap teks JSON dengan naskahnya huruf demi huruf, jadi keduanya tidak bisa berbeda tanpa ketahuan. Yang tetap hanya di naskah: baris "Langkah 1 menanyakan", pra-pemeriksaan, dan catatan peninjauan. — (b) JSON dibuat otomatis dari naskah oleh skrip: hanya satu sumber, tetapi pengurai Markdown menjadi bagian produk, format naskah tidak boleh berubah sedikit pun, dan perlu skrip baru di luar batas berkas. — (c) Sesudah disemai, naskah hanya menjadi arsip: paling sederhana, tetapi perbaikan teks berikutnya tidak lagi bisa dinilai dalam bentuk naskah.
  3. **Urutan pilihan yang disimpan.** — (a, saran) Saat dipindah ke JSON, urutan pilihan setiap langkah diacak sekali lalu tetap (dengan `kocok` JS-02 dan benih kode kejadian), kemudian id diberi `1a`–`1d` dan `2a`–`2c` menurut urutan itu. Jawaban benar tidak lagi selalu pilihan pertama di data, sehingga tampilan yang memakai urutan tersimpan (misalnya pembahasan di proyektor atau pratinjau konsol) tidak memperlihatkan pola. Urutan yang dilihat pemain tetap diacak per pemain (JFR-21), dan id yang dikirim ke pemain tetap acak (Architecture 8.3). — (b) Mengikuti urutan naskah: pilihan benar selalu `1a` dan pilihan tepat selalu `2b` di ke-16 kejadian.
  4. **Isi `setTokoh` dan batas 4 kunci.** — (a, saran) Paling banyak 4 kunci, sesuai skema protokol JS-02 (`kejadian_terbuka.setTokoh`) dan Architecture 5.4. Kunci adalah nama berkas aset Disetujui tanpa `.png`, misalnya `npc_bayu_bawah_diam` atau `obj_tiang_kamera`. Bangunan penanda dan objek peta (pagar, halte, zebra cross, bale, warung berwifi, lapangan, tepi sungai) tidak dimasukkan karena sudah menjadi bagian peta JS-06, dan benda yang dipegang tokoh sudah ada di posenya. Tiga set dari pratinjau O3 dipangkas: K-07 tanpa lapak (pasar sudah penuh lapak), K-08 tanpa pos keamanan (di naskah letaknya "di ujung lorong", jadi cukup sebagai objek peta Z4), dan K-12 dengan satu anak SD selain Gita. Daftar lengkap 16 set ditulis di Specify sebagai DRAF. — (b) Naikkan batas menjadi 6 (Permintaan untuk Sesi A: `protokol.ts` dan Architecture 5.4): set persis seperti pratinjau O3, tetapi JS-08 perlu menentukan cara menggambar benda besar seperti pos keamanan (2 × 2 ubin) di titik acak tanpa kotak padat. — (c) Pisahkan `setTokoh` (paling banyak 4 tokoh) dan `setProperti` (paling banyak 3 benda): paling jelas, tetapi mengubah `IsiKejadian` di `tipe.ts` dan skema protokol, sehingga JS-05 menunggu jawaban Sesi A.
  5. **Memeriksa kunci set tokoh sebelum `manifest.ts` ada.** Manifest masih menunggu jawaban Sesi A atas Permintaan C-6 Sesi C. — (a, saran) Uji `bank-aset` memastikan setiap kunci punya berkas di `app/jejak-setara/assets/npc/` atau `obj/` dan tercatat di `CREDITS.md`, yang dibuat `build_jejak.py` hanya untuk aset Disetujui. Begitu manifest ada, uji ini ditambah pemeriksaan ke manifest (Permintaan A-6). — (b) Hanya memeriksa pola kunci sampai manifest ada: tidak bergantung pada berkas Sesi C, tetapi salah ketik kunci baru ketahuan di JS-08.
  6. **Latar kejadian dan titik peta.** Karena setiap kejadian mendapat titik acak dari semua titik zonanya, latar di naskah harus cocok dengan setiap titik di zona itu:

     | Zona | Latar di naskah | Yang dibutuhkan setiap titik |
     |---|---|---|
     | Z1 | K-01 pagar rumah Nara; K-02 teras dekat rumah Pak Made | Gang berpagar di antara rumah |
     | Z2 | K-03 dekat kantin; K-04 percakapan tentang lab lantai dua | Halaman sekolah dekat kantin |
     | Z3 | K-05 menunggu angkot di halte; K-06 zebra cross dekat halte | Dekat halte dan zebra cross |
     | Z4 | K-07 lapak dengan kamera; K-08 bangku pasar, pos keamanan di ujung lorong | Lorong pasar |
     | Z5 | K-09 dan K-10 di balai warga | Sekitar bale |
     | Z6 | K-11 tepi sungai; K-12 lapangan taman | **Berbeda:** lapangan taman di tepi sungai |
     | Z7 | K-13 ruang tunggu puskesmas; K-14 depan kantor desa | **Berbeda:** halaman bersama puskesmas dan kantor desa |
     | Z8 | K-15 dan K-16 di pojok gawai | Sekitar warung berwifi |

     — (a, saran) Naskah tidak diubah. `NASKAH.md` mendapat kolom "Latar titik" sesuai tabel ini, dan Sesi C menata titik setiap zona di JS-06 agar cocok dengan latar kedua kejadiannya. Tidak ada perubahan skema atau kode. Kejadian baru dari konsol kelak juga perlu memakai latar yang ada di semua titik zonanya (Permintaan A-8). — (b) Tambahkan `tempat` pada kejadian dan titik peta, lalu penempatan hanya memilih titik yang cocok: paling tepat bila bank tumbuh (Permintaan C-8 Sesi C), tetapi mengubah `tipe.ts`, `peta.ts`, dan `aturan.ts` (Sesi A) serta bentuk `kampung.json` (Sesi C), dan menunda JS-05 serta JS-06. — (c) Ubah situasi K-11, K-12, K-13, dan K-14 agar tidak menyebut tempat yang khas: titik menjadi bebas, tetapi naskah yang sudah disetujui berubah dan rasa tempatnya hilang.
  7. **Cara menyemai ke D1.** — (a, saran) `semai.mjs` membaca `bank-awal.json`, menyusun SQL `INSERT … ON CONFLICT DO NOTHING` untuk tabel `rujukan`, `kejadian`, `kejadian_versi`, `paket`, dan `paket_kejadian` (Architecture 5.2), lalu menulis penanda `semai_bank_awal` di tabel `pengaturan`. Setiap pernyataan hanya berlaku selama penanda belum ada, jadi bank awal disemai **sekali per basis data**: menjalankan ulang tidak menimpa suntingan konsol, tidak mengubah tanda Terverifikasi, dan tidak menghidupkan lagi kejadian yang sudah dihapus. Status rujukan selalu ditulis `belum`. Skrip menjalankan SQL lewat `wrangler d1 execute` ke basis data lokal atau jarak jauh (lingkungan uji dan produksi). Sebelum D1 dibuat di JS-03, skrip mencetak "Belum tersedia: …" lalu selesai tanpa galat, seperti `bila-ada.mjs`. Nama skrip di `package.json` dan langkah semai di alur kerja diminta kepada Sesi A (Permintaan A-5). — (b) SQL semai dijadikan migrasi data D1 (`000N_bank_awal.sql`) yang disalin Sesi A ke folder migrasi di JS-03: D1 sendiri menjamin migrasi berjalan sekali dan dibatalkan bila gagal, tanpa langkah alur kerja baru; tetapi folder migrasi milik Sesi A, ada dua salinan SQL, dan migrasi yang sudah ada di `main` tidak boleh diubah lagi. — (c) Semai dijalankan Worker dengan kueri berparameter (Architecture 17): paling rapi dari sisi kode server, tetapi seluruhnya berada di `server/jejak-setara/src/` milik Sesi A, sehingga JS-05 tidak bisa menyelesaikan bagian semai sendiri.
  8. **Status awal kejadian dan paket.** — (a, saran) Kejadian disemai berstatus `tinjau` (Siap tinjau) dengan satu versi `kerja`, karena naskahnya sudah Anda setujui; yang tersisa adalah verifikasi rujukan oleh Peninjau, lalu Terbitkan oleh Admin di konsol (JFR-43, Architecture 10.5). Paket inti 16 disemai aktif, dan ruang kelas baru bisa memakainya sesudah kejadiannya terbit. — (b) Kejadian berstatus `draf`: lebih hati-hati, tetapi ada 16 kali langkah "Ajukan" tambahan di konsol.
  9. **Uji `content:check:jejak`.** — (a, saran) Tujuh berkas uji berawalan `bank-` dan `naskah-`:
     - `bank-skema` dan `bank-aturan`: bank lolos skema dan aturan, dan setiap aturan punya contoh cacat yang ditolak, sebagai bekal konsol JS-12;
     - `bank-protokol`: setiap kejadian membentuk pesan JS-02 yang sah, seperti percobaan di atas;
     - `bank-aset`: pemeriksaan kunci set tokoh (usulan 5);
     - `bank-semai`: SQL dijalankan dua kali di SQLite bawaan Node (`node:sqlite`, tersedia sejak Node 22.13, sesuai batas `engines` repositori) dengan skenario percobaan di atas. Tabelnya diambil dari migrasi JS-03 begitu ada di `server/jejak-setara/migrations/`, dan dari kontrak Permintaan A-5 sebelum itu, sehingga perbedaan kolom langsung ketahuan;
     - `bank-peta`: dilewati dengan pesan jelas sampai `app/jejak-setara/peta/kampung.json` ada, lalu memeriksa bahwa titik setiap zona cukup untuk paket (Architecture 5.4), memakai `bacaPeta` dan `tempatkanKejadian` JS-02;
     - `naskah-cocok`: ke-16 naskah dan pustaka `NASKAH.md` sama dengan bank, dan teks yang berpadanan R-xx sama dengan teks Sehari Setara (hanya dibaca).

     — (b) Satu berkas uji besar: lebih sedikit berkas, tetapi galat lebih sulit ditelusuri, dan bagian SQL atau peta tidak bisa dilewati sendiri. — (c) SQL hanya diperiksa sebagai teks, atau dijalankan dengan alat uji Worker: yang pertama tidak menangkap kesalahan SQL, sedangkan yang kedua perlu izin dependensi dan diputuskan Sesi A di JS-03 (KT-07).
  10. **Tempat spesifikasi dan laporan uji.** Batas berkas JS-05 tidak memuat `docs/jejak-setara/specs/` dan `docs/jejak-setara/tests/`. — (a, saran) `docs/jejak-setara/specs/JS-05-konten.md` dan `docs/jejak-setara/tests/JS-05-hasil.md`, seperti fitur lain, agar semua spesifikasi ada di satu folder. Namanya berawalan JS-05, jadi tidak bertabrakan dengan berkas Sesi A. Perlu izin Anda. — (b) `docs/jejak-setara/naskah/JS-05-konten.md` dan `naskah/JS-05-hasil.md`: tetap di dalam batas, tetapi terpisah dari spesifikasi fitur lain.
- Keputusan terbuka yang perlu dijawab: tidak ada KT PRD baru. KT-10 sudah dijawab (versi A). KT-07 tidak terpakai karena tidak ada dependensi baru. Keputusan pedagogis dan tampilan di gerbang ini ada di usulan 4 (isi set tokoh) dan usulan 6 (latar titik peta).
- Dependensi baru: tidak ada. `zod` sudah terpasang, dan `node:sqlite` adalah modul bawaan Node 22.13 ke atas, bukan paket.
- Risiko:
  - **Kontrak D1 belum ada.** JS-03 belum direncanakan, jadi nama dan jenis kolom bisa berbeda dengan Architecture 5.2. Ditangani lewat Permintaan A-5 dan uji `bank-semai`, yang membaca migrasi JS-03 begitu ada.
  - **Uji lintas sesi.** `bank-aset` membaca berkas Sesi C, `bank-semai` membaca migrasi Sesi A, dan `naskah-cocok` membaca rujukan Sehari Setara. Bila salah satunya berubah tanpa kabar, alur kerja "Jejak: uji" bisa merah pada push sesi lain. Ini disengaja sebagai alarm; penyelesaiannya lewat permintaan di berkas status sesi masing-masing.
  - **`node:sqlite` masih eksperimental** di Node 22: modul ini mencetak peringatan, dan bentuknya bisa berubah. Modul dipanggil lewat `process.getBuiltinModule`, dan uji dilewati dengan pesan jelas bila modul tidak tersedia. SQLite di D1 sekeluarga tetapi tidak identik; fungsi waktu yang dipakai dicek di Specify. Hasil Specify: semai memakai `strftime('%s', 'now')`, fungsi tanggal dasar SQLite, bukan `unixepoch()` yang dukungannya di D1 tidak tertulis di dokumentasi (spesifikasi P-30).
  - **SQL disusun sebagai teks.** Architecture 17 meminta kueri berparameter untuk kode Worker; semai lebih mirip berkas migrasi. Isinya berasal dari repositori, bukan dari pengguna, dan semua teks lewat satu fungsi pengutip yang diuji dengan tanda kutip tunggal.
  - **Belum ada kejadian yang bisa terbit sebelum JS-12.** Rujukan disemai `belum`, jadi ruang kelas sungguhan belum bisa memakai bank awal sampai Peninjau memverifikasinya di konsol. Uji JS-08 dan JS-10 memerlukan ruang uji atau data uji (Permintaan A-9).
  - **Dua bentuk naskah** (Markdown dan JSON): dijaga uji `naskah-cocok`.
  - **Lingkungan agen tanpa pemasangan paket.** `vitest`, `tsc`, ESLint, dan `build:pages` di Build dan Test dijalankan dengan pengganti seperti JS-02; hasil pastinya terlihat di alur kerja "Jejak: uji" sesudah push.
  - **Bank yang tumbuh** (Permintaan C-8 Sesi C): bank awal tetap 16 kejadian, tetapi skema, pemeriksaan, dan semai tidak mengunci angka 16 atau dua kejadian per zona.
- Ukuran: M

## Ringkasan rencana tahap naskah (templat AGENTS 12.1)

| | |
|---|---|
| Status | Selesai 5 Nov 2026: 16 naskah disetujui; versi situasi K-02 dipilih 7 Nov 2026 (versi A) |
| Memenuhi | Bagian naskah JS-05: 16 kejadian dan rujukannya (PRD bagian 10), sebagai data untuk JFR-15, JFR-16, dan JFR-45 |
| Bergantung pada | PRD bagian 10 serta Architecture bagian 5.1 dan 5.4. Tidak menunggu JS-02; JS-02 baru diperlukan untuk bagian kode JS-05 |
| Berkas yang dibuat atau diubah | Sekarang: `naskah/STATUS.md`. Sesudah disetujui: `naskah/NASKAH.md` dan `naskah/K-01.md` sampai `naskah/K-16.md` |
| Migrasi D1 | Tidak ada |
| Pesan protokol baru atau berubah | Tidak ada |
| Aset yang dibutuhkan | Tidak ada untuk naskah. Bagian "Tokoh dan wataknya" menjadi masukan bagi Sesi C |
| Dependensi baru | Tidak ada |
| Risiko | Jawaban bisa ditebak dari panjang pilihan (KT-B6); stereotip di kejadian bertema agama, disabilitas, dan suku (KT-B5, peninjauan khusus); 12 rujukan baru belum pernah dicek |
| Ukuran | M (16 kejadian dalam 8 giliran) |

## Hasil percobaan dan pemeriksaan tahap naskah

Percobaan dijalankan dengan skrip kecil di luar repositori.

1. **Contoh K-13 terhadap batas Architecture 5.4.** Ke-21 bagian contoh K-13 di PRD bagian 10 lolos semua batas: judul 17/32 karakter, situasi 167/280 karakter dalam 3 kalimat, pilihan Langkah 1 terpanjang 70/90, pilihan Langkah 2 terpanjang 94/140, dan umpan balik terpanjang 98/160. Petunjuknya tidak menyalin pilihan benar. Format dan batasnya bisa dipakai.
2. **Panjang pilihan menjadi petunjuk jawaban.** Di keenam adegan Sehari Setara, pilihan "tepat" selalu yang terpanjang (77–139 karakter, sedangkan pilihan lain 23–65 karakter). Contoh K-13 sama: pilihan benar Langkah 1 berpanjang 70 karakter, sedangkan ketiga pengecohnya 30–43 karakter; pilihan tepat Langkah 2 berpanjang 94 karakter, sedangkan dua lainnya 33 dan 43. Di Sehari Setara kelas berdiskusi bersama, jadi pola ini tidak banyak berpengaruh. Di Jejak Setara siswa menjawab sendiri dan bersaing, sehingga kebiasaan "pilih yang terpanjang" bisa memberi skor tanpa berpikir (PRD bagian 18). Lihat usulan 6.
3. **Jumlah rujukan.** PRD bagian 10 memuat 23 rujukan berbeda: 11 berpadanan dengan rujukan Sehari Setara yang sudah Anda cek pada 5 November 2026, dan 12 baru. Setiap kejadian memakai 2–4 rujukan (terbanyak K-07, yaitu 4), masih dalam batas 1–4. Pencocokan otomatis ke-16 baris PRD dengan daftar di bawah: semuanya cocok.
4. **Tokoh.** Raka (K-04, juga K-13 di contoh PRD), Wayan (K-14), dan siswa SMP umum (K-03, K-10, K-11, K-12, K-16) belum tercantum di Design System bagian 8 maupun PRD bagian 15. Sesi C perlu mengetahuinya sebelum menggambar (Permintaan A-1).

## Perubahan dari usulan pertama

| Bagian | Usulan pertama | Sekarang | Alasan |
|---|---|---|---|
| Daftar rujukan | 22 rujukan | 23 rujukan: Pasal 31 ayat (2) UUD NRI 1945 (K-14) ditambahkan sebagai JR-23 | Terlewat; ada di PRD bagian 10, baris K-14 |
| Tautan | perpu.id dan `jdih.bpk.go.id/pencarian?q=…` | Alamat sumber resmi per dokumen | Alamat lama tidak bisa dibuka untuk dipastikan, dan perpu.id bukan situs JDIH pemerintah. Alamat baru sama dengan yang dipakai di `docs/sehari-setara/Verifikasi_Rujukan.md`, ditambah halaman UU 32/2009 di Database Peraturan JDIH BPK |
| Judul UU 32/2009 | Pengelolaan Lingkungan Hidup | Perlindungan dan Pengelolaan Lingkungan Hidup | Judul resmi di JDIH BPK |
| Format: jenis | pelanggaran hak / pengabaian kewajiban / peran lembaga | pelanggaran hak / pengabaian kewajiban / keduanya | Nilai yang ada di Architecture 5.1. "Peran lembaga" adalah hal yang ditanyakan Langkah 1, jadi dicatat di baris tersendiri |
| Format: batas | Tanpa batas judul dan jumlah rujukan | Judul ≤ 32 karakter; 1–4 rujukan per kejadian | Architecture 5.4 |
| Padanan JR-02 | "R-08 bagian (baru, bukan R yang sama persis)" | Baru | R-08 di `references.ts` hanya Pasal 28J ayat (1) |
| KT-B4 | Apakah Pasal 28E ayat (1) diberi kode sendiri? | Diganti: teks rujukan yang berpadanan dengan Sehari Setara | Pertanyaan lama bukan pilihan, karena setiap pasal yang berbeda memang mendapat kode sendiri |
| Tambahan | — | Hasil percobaan, pegangan gaya, tokoh dan wataknya, KT-B5 sampai KT-B7, Permintaan A-1 dan A-2 | AGENTS bagian 4.1 (langkah 6 dan 8) dan bagian 8 |

## Keputusan Gerbang naskah (5 November 2026)

| Kode | Keputusan |
|---|---|
| KT-B1 | 1a: satu berkas per kejadian (`K-01.md` sampai `K-16.md`) ditambah `NASKAH.md` |
| KT-B2 | 2a: dua kejadian per giliran, mulai Z7, lalu Z1 sampai Z8. Berlaku untuk K-01 sampai K-16; untuk naskah baru diganti (baris "KT-B2, diubah" di bawah) |
| KT-B3 | 3a: JR-01 sampai JR-23 menjadi nomor tetap |
| KT-B4 | 4a: teks rujukan yang berpadanan R-xx sama persis dengan Sehari Setara; Permintaan A-2 diajukan |
| KT-B5 | 5a: penyerobot di K-13 menjadi teman sekelas tanpa nama; Raka hanya di K-04 |
| KT-B6 | 6a: selisih pilihan paling banyak 20 karakter (Langkah 1) dan 35 karakter (Langkah 2); pilihan benar atau tepat tidak selalu terpanjang |
| KT-B7 | 7a: rujukan baru dipra-periksa di sumber resmi setiap giliran |
| KT-10 PRD | Dijawab pemilik proyek, 7 Nov 2026: versi A (umum). Versi B dihapus dari `K-02.md` |
| KT-B2, diubah (21 Nov 2026) | Instruksi pemilik proyek untuk naskah tambahan K-17 sampai K-40: satu zona, yaitu tiga kejadian, per giliran, sehingga ada delapan giliran. Aturan "dua kejadian per giliran" tidak berlaku lagi untuk naskah baru. Urutan zonanya diputuskan di usulan 2 Plan naskah tambahan (KT-B9) |

## Usulan Plan tahap naskah (disetujui 5 November 2026)

Setiap usulan berisi saran (a) dan alternatifnya. Kode KT-B di judul adalah keputusan terbuka yang dijawab di gerbang ini.

### 1. Format naskah (KT-B1)

(a, saran) Satu berkas Markdown per kejadian, `naskah/K-01.md` sampai `naskah/K-16.md`, ditambah `naskah/NASKAH.md` berisi daftar 16 kejadian beserta statusnya dan pustaka rujukan JR. Strukturnya tetap, agar di JS-05 isinya bisa dipindahkan ke `server/jejak-setara/seed/bank-awal.json` dan dicocokkan otomatis:

```markdown
# K-xx — [Judul, ≤ 32 karakter]
## Ringkasan
| | |
|---|---|
| Zona | Zx Nama zona |
| Set tokoh dan properti | Paling banyak 4 tokoh; kunci manifest diisi di JS-05 |
| Langkah 1 menanyakan | Hak yang terganggu / kewajiban yang diabaikan / peran lembaga |
| Topik | Misalnya "Hak atas kesehatan" |
| Jenis | Pelanggaran hak / pengabaian kewajiban / keduanya |
## Situasi
1–3 kalimat, ≤ 280 karakter, teks polos.
## Langkah 1 — Kenali
Pertanyaan (≤ 100 karakter), lalu tabel 4 pilihan (≤ 90 karakter, tepat satu benar)
dengan umpan balik per pilihan (≤ 160 karakter).
## Petunjuk
≤ 120 karakter; tidak menyalin teks pilihan benar.
## Langkah 2 — Bertindak
Pertanyaan (≤ 100 karakter), lalu tabel 3 pilihan (≤ 140 karakter: satu tepat,
satu kurang tepat, satu berisiko) dengan "yang terjadi" per pilihan (≤ 160 karakter).
## Kartu dampak
Hak yang terdampak (≤ 120 karakter) dan kewajiban terkait (≤ 120 karakter).
## Rujukan (perlu verifikasi)
1–4 kode JR beserta teksnya; rujukan baru disertai pra-pemeriksaan agen (KT-B7).
## Pemeriksaan panjang
Jumlah karakter setiap bagian terhadap batasnya, dihitung dengan skrip di luar repositori.
## Catatan peninjauan
Wajib untuk K-02 (agama), K-04 (disabilitas), dan K-10 (suku): risiko stereotip dan cara
menghindarinya. Kejadian lain mendapat catatan kepekaan bila perlu.
```

- (b) Satu berkas besar `NASKAH.md`: mudah dibaca sekali jalan, tetapi sulit dinilai per kejadian, dan satu perbaikan kecil menyentuh berkas besar.
- (c) Langsung JSON sesuai skema: terlalu dini, karena skema baru dibuat di JS-05.

**Pegangan gaya** (dari naskah Sehari Setara, Design System bagian 3.5, dan AGENTS bagian 8):

- Bahasa Indonesia baku yang ramah remaja dan berkalimat pendek. Huruf kapital hanya di awal kalimat dan pada nama diri, termasuk di judul.
- Pemain disapa "kamu", seperti contoh K-13. K-01 dan K-08 berpusat pada Nara, jadi pertanyaannya memakai "Nara", seperti di Sehari Setara.
- Pilihan berupa frasa kerja tanpa titik di akhir. Ucapan tokoh memakai tanda petik “ ”.
- Umpan balik dan "yang terjadi" berupa 1–2 kalimat yang menjelaskan alasan dengan nada mengajak. Umpan balik tidak diawali "Benar." atau "Salah.", karena pita "Tepat" atau "Belum tepat" sudah tampil di atasnya.
- Pengecoh Langkah 1 berupa anggapan keliru yang umum. Tidak ada pilihan, umpan balik, atau "yang terjadi" yang menyalahkan korban.
- Tanpa kekerasan fisik. Tokoh berwenang (guru, petugas, polisi) digambarkan membantu. Bayu tidak bersalah dan digambarkan netral.
- Kartu dampak ditulis seperti Sehari Setara: "Hak …." dan "Kewajiban …."

**Cara menyerahkan setiap giliran:** naskah dua kejadian tampil di balasan untuk dinilai, ditambah ZIP kecil berisi kedua berkas `K-xx.md`, `NASKAH.md`, dan `STATUS.md`. Frasa persetujuan per giliran: "Setuju: naskah Z7", "Setuju: naskah Z1", dan seterusnya. Permintaan revisi cukup ditulis bebas.

### 2. Urutan pengerjaan per zona (KT-B2)

(a, saran) Dua kejadian (satu zona) per giliran, dimulai dari zona yang contohnya sudah ada:

| Giliran | Kejadian | Zona | Catatan |
|---|---|---|---|
| 1 | K-13, K-14 | Z7 Puskesmas dan kantor desa | Kalibrasi gaya dari contoh K-13; memakai jawaban KT-B5 dan KT-B6 |
| 2 | K-01, K-02 | Z1 Rumah dan gang | K-02 peninjauan khusus (agama); KT-10 PRD diputuskan di sini |
| 3 | K-03, K-04 | Z2 Sekolah | K-04 peninjauan khusus (disabilitas) |
| 4 | K-05, K-06 | Z3 Jalan dan halte | |
| 5 | K-07, K-08 | Z4 Pasar | K-07 menanyakan peran lembaga |
| 6 | K-09, K-10 | Z5 Balai warga | K-10 peninjauan khusus (suku) |
| 7 | K-11, K-12 | Z6 Taman, sungai, dan pantai | |
| 8 | K-15, K-16 | Z8 Pojok gawai | |

- (b) Urutan per tingkat kesulitan atau per topik: mengganggu penilaian per zona dan menyulitkan Sesi C yang menyiapkan properti per zona.
- KT-10 PRD (nuansa lokal Bali di kejadian toleransi) diputuskan peninjau konten saat naskah ditulis. Untuk K-02 saya mengirim dua versi situasi: satu umum tanpa menyebut agama atau hari suci tertentu, dan satu bernuansa Bali. Peninjau memilih salah satunya.

### 3. Nomor rujukan JR (KT-B3)

- (a, saran) Nomor JR-01 sampai JR-23 di bagian "Daftar rujukan" langsung menjadi nomor tetap di naskah dan di semai JS-05, agar tidak ada penomoran ulang yang bisa keliru. Nomor tidak harus berurutan menurut kejadian; JR-23 ditambahkan di akhir supaya nomor lama tidak bergeser.
- (b) Nomor sementara, ditetapkan ulang di JS-05.

### 4. Teks rujukan yang berpadanan dengan Sehari Setara (KT-B4)

- (a, saran) Rujukan yang berpadanan R-xx memakai teks yang sama persis dengan `app/sehari-setara/content/references.ts`, dan rujukan baru dari undang-undang yang sama mengikuti gaya itu. Hasil pemeriksaan Sehari Setara pun langsung bisa dipakai sebagai pembanding. Akibatnya tiga teks sedikit berbeda dari PRD bagian 10: JR-18 dan JR-19 memakai "UU No. 22 Tahun 2009 tentang LLAJ", dan JR-20 diakhiri "(asas praduga tak bersalah)" (Permintaan A-2).
- (b) Semua teks persis seperti PRD bagian 10.

### 5. Tokoh penyerobot di K-13 (KT-B5)

Contoh K-13 di PRD memakai Raka sebagai tokoh yang menyerobot antrean lalu "menarikmu ikut", sedangkan K-04 memperkenalkan Raka sebagai teman berkursi roda. Bila keduanya orang yang sama, satu-satunya tokoh berkursi roda tampil sebagai pelanggar. Pelajaran K-13 juga bisa kabur, karena di banyak layanan umum penyandang disabilitas memang mendapat antrean prioritas.

- (a, saran) Penyerobot di K-13 menjadi teman sekelas tanpa nama (siswa SMP umum), dan Raka hanya muncul di K-04. PRD tidak perlu diubah, karena K-13 di PRD disebut sebagai contoh.
- (b) Raka tetap di K-13 sebagai orang yang sama, berkursi roda. Kalimat "menarikmu ikut" disesuaikan, dan peninjauan khusus K-04 ikut menilai K-13.
- (c) Memakai Dimas, yang di Sehari Setara pernah mengambil jalan pintas. Risikonya, Dimas menjadi pemberi pengaruh kurang baik di tiga kejadian (K-02, K-05, K-13).

### 6. Panjang pilihan (KT-B6)

- (a, saran) Panjang pilihan dibuat mirip: selisih pilihan terpanjang dan terpendek paling banyak 20 karakter di Langkah 1 dan 35 karakter di Langkah 2, dan pilihan benar atau tepat tidak selalu yang terpanjang. Setiap naskah mencantumkan angkanya di "Pemeriksaan panjang". Akibatnya pengecoh contoh K-13 diperpanjang sedikit (misalnya diberi alasan yang terdengar masuk akal), sehingga teks pilihannya tidak lagi persis sama dengan PRD.
- (b) Mengikuti gaya Sehari Setara apa adanya: lebih mudah ditulis, tetapi jawaban bisa ditebak dari panjangnya.
- (c) Hanya mengandalkan pengacakan urutan pilihan (JFR-21). Cara ini tidak menolong, karena yang ditebak adalah panjangnya, bukan letaknya.

### 7. Pra-pemeriksaan rujukan baru (KT-B7)

- (a, saran) Setiap giliran, rujukan **baru** di kedua kejadian itu saya pra-periksa di sumber resmi (bunyi pasal dan kecocokannya dengan kejadian), seperti catatan pra-pemeriksaan di `Verifikasi_Rujukan.md` Sehari Setara, agar Anda lebih cepat mencocokkan. Pra-pemeriksaan bukan verifikasi: statusnya tetap "perlu verifikasi".
- (b) Tanpa pra-pemeriksaan agen.

## Daftar rujukan untuk dicek di JDIH

Semua rujukan berstatus **perlu verifikasi**. Daftar ini persis rujukan usulan PRD bagian 10, tanpa nomor pasal baru. Memverifikasi berarti memastikan dua hal: bunyi pasal di naskah resmi sama, dan isinya cocok dengan kejadian yang memakainya.

- **11 rujukan berpadanan R-xx** sudah Anda cek untuk Sehari Setara pada 5 November 2026 (`docs/sehari-setara/Verifikasi_Rujukan.md`). Untuk rujukan ini cukup pastikan isinya cocok dengan kejadian Jejak Setara yang memakainya.
- **12 rujukan baru** (ditandai **baru**) perlu dibaca penuh.
- Pemeriksaan sekarang dipakai untuk menyetujui naskah. Tanda "Terverifikasi" resmi tetap diberikan akun Peninjau di pustaka rujukan konsol (JFR-45, dibangun di JS-12). Bank awal disemai dengan semua rujukan berstatus `belum`, dan agen tidak pernah menandai rujukan terverifikasi.
- Hasil pra-pemeriksaan agen (usulan 7a) dicatat per giliran di berkas `K-xx.md` dan di pustaka rujukan `NASKAH.md`.
- Untuk Pasal 28A–28J, cocokkan bunyi pasal dengan naskah Perubahan Kedua di peraturan.go.id. Naskah gabungan UUD 1945 di JDIH Kemenkeu memuat beberapa salah ketik di Bab XA (misalnya Pasal 28H ayat (2) dan 28I ayat (2)), jadi naskah itu hanya dipakai untuk melihat pasal mana yang pernah diubah.
- Kolom "Teks rujukan" mengikuti usulan 4a. Kolom "Yang dibutuhkan kejadian" adalah isi yang harus ada di pasal itu agar cocok, bukan kutipan bunyi pasal.
- Bila sebuah tautan tidak terbuka, buka https://peraturan.bpk.go.id (Database Peraturan JDIH BPK), lalu ketik jenis, nomor, dan tahunnya di kotak pencarian, misalnya "UU 32 Tahun 2009".

### A. UUD NRI 1945

| Naskah yang dibuka | Tautan | Pasal yang dicek di naskah ini |
|---|---|---|
| Perubahan Kedua (2000) | https://peraturan.go.id/files/UUD+1945+Perubahan+Kedua.pdf | Pasal 28B, 28D, 28E, 28F, 28G, 28H, 28I, dan 28J |
| Perubahan Keempat (2002) | https://jdih.setkab.go.id/PUUdoc/16953/UUD1945PerubahanKeempat.pdf | Pasal 31 |
| Naskah asli 1945 | https://jdih.kemenkeu.go.id/FullText/1945/UUDTAHUN~1945UUD.HTM | Pasal 27 ayat (1) dan Pasal 29 ayat (2) |

| JR | Teks rujukan | Dipakai di | Padanan Sehari | Yang dibutuhkan kejadian |
|---|---|---|---|---|
| JR-01 | Pasal 28B ayat (2) UUD NRI 1945 | K-01, K-03 | R-01 | Perlindungan dan tumbuh kembang Gita (K-01); perlindungan Komang dari kekerasan psikis dan diskriminasi (K-03) |
| JR-02 | Pasal 28E ayat (1) UUD NRI 1945 | K-02 | **baru** | Kebebasan memeluk agama dan beribadat |
| JR-03 | Pasal 29 ayat (2) UUD NRI 1945 | K-02 | **baru** | Jaminan negara atas kemerdekaan beribadat |
| JR-04 | Pasal 28J ayat (1) UUD NRI 1945 | K-02, K-03, K-04, K-06, K-08, K-09, K-10, K-12, K-13, K-15, K-16 | R-08 | Kewajiban menghormati hak asasi orang lain |
| JR-05 | Pasal 28G ayat (1) UUD NRI 1945 | K-03, K-05, K-07, K-15 | R-03 | Kehormatan dan martabat (K-03, K-15); rasa aman dan keselamatan di jalan (K-05); nama baik dan rasa aman Bayu (K-07) |
| JR-06 | Pasal 31 ayat (1) UUD NRI 1945 | K-04, K-14 | R-04 | Hak atas pendidikan |
| JR-07 | Pasal 28H ayat (2) UUD NRI 1945 | K-04 | **baru** | Kemudahan atau perlakuan khusus agar Raka mendapat kesempatan yang sama |
| JR-08 | Pasal 27 ayat (1) UUD NRI 1945 | K-05 | R-05 | Kewajiban menjunjung hukum, termasuk aturan lalu lintas |
| JR-09 | Pasal 28D ayat (1) UUD NRI 1945 | K-07 | R-09 | Kepastian hukum yang adil dan perlakuan yang sama di hadapan hukum |
| JR-10 | Pasal 28H ayat (4) UUD NRI 1945 | K-08 | **baru** | Hak milik pribadi tidak boleh diambil sewenang-wenang |
| JR-11 | Pasal 28E ayat (3) UUD NRI 1945 | K-09 | R-07 | Kebebasan mengeluarkan pendapat |
| JR-12 | Pasal 28I ayat (2) UUD NRI 1945 | K-10 | **baru** | Bebas dari perlakuan diskriminatif |
| JR-13 | Pasal 28H ayat (1) UUD NRI 1945 | K-11, K-13 | **baru** | Lingkungan hidup yang baik dan sehat (K-11); pelayanan kesehatan (K-13) |
| JR-14 | Pasal 28F UUD NRI 1945 | K-16 | **baru** | Hak berkomunikasi dan memperoleh informasi |
| JR-15 | Pasal 28J ayat (2) UUD NRI 1945 | K-16 | **baru** | Pembatasan hak dengan undang-undang demi hak orang lain dan ketertiban umum |
| JR-23 | Pasal 31 ayat (2) UUD NRI 1945 | K-14 | **baru** | Kewajiban mengikuti pendidikan dasar, dan kewajiban pemerintah membiayainya |

### B. UU No. 23 Tahun 2002 jo. UU No. 35 Tahun 2014 (Perlindungan Anak)

Tautan: https://peraturan.bpk.go.id/Details/44473/uu-no-23-tahun-2002 · UU 35/2014: https://peraturan.go.id/files/uu35-2014bt.pdf

| JR | Teks rujukan | Dipakai di | Padanan Sehari | Yang dibutuhkan kejadian |
|---|---|---|---|---|
| JR-16 | UU No. 23 Tahun 2002 jo. UU No. 35 Tahun 2014, Pasal 19 | K-01 | R-02 | Kewajiban anak menghormati orang tua dan menyayangi keluarga |
| JR-17 | UU No. 23 Tahun 2002 jo. UU No. 35 Tahun 2014, Pasal 11 | K-12 | **baru** | Hak anak beristirahat, bermain, dan bergaul dengan teman sebaya |

Catatan: pastikan apakah Pasal 11 termasuk pasal yang diubah UU 35/2014 (lihat Pasal I UU 35/2014). Menurut catatan R-02, perubahan terakhir UU 23/2002, yaitu UU 17/2016, hanya menyentuh Pasal 81, 81A, 82, dan 82A.

### C. UU No. 22 Tahun 2009 tentang Lalu Lintas dan Angkutan Jalan

Tautan: https://peraturan.bpk.go.id/Details/38654/uu-no-22-tahun-2009 · teks lengkap: https://jdih.kemenkeu.go.id/fullText/2009/22TAHUN2009UU.htm

| JR | Teks rujukan | Dipakai di | Padanan Sehari | Yang dibutuhkan kejadian |
|---|---|---|---|---|
| JR-18 | UU No. 22 Tahun 2009 tentang LLAJ, Pasal 77 ayat (1) dan Pasal 106 ayat (8) | K-05 | R-06 | Wajib punya SIM; pengemudi dan penumpang sepeda motor wajib berhelm |
| JR-19 | UU No. 22 Tahun 2009 tentang LLAJ, Pasal 131 ayat (2) | K-06 | **baru** | Pejalan kaki didahulukan saat menyeberang di tempat penyeberangan |

Catatan: UU 22/2009 pernah diubah lewat UU Cipta Kerja; pastikan Pasal 131 tidak termasuk yang diubah. Catatan R-06 menyebut hal yang sama untuk Pasal 77 dan 106.

### D. UU No. 48 Tahun 2009 tentang Kekuasaan Kehakiman

Tautan: https://peraturan.go.id/files/uu48-2009.pdf · https://peraturan.bpk.go.id/Details/38793/uu-no-48-tahun-2009

| JR | Teks rujukan | Dipakai di | Padanan Sehari | Yang dibutuhkan kejadian |
|---|---|---|---|---|
| JR-20 | UU No. 48 Tahun 2009, Pasal 8 ayat (1) (asas praduga tak bersalah) | K-07 | R-12 | Bayu dianggap tidak bersalah selama belum ada putusan pengadilan |

### E. UU No. 2 Tahun 2002 dan UU No. 5 Tahun 2026 (Kepolisian)

Tautan: https://peraturan.bpk.go.id/Details/44418/uu-no-2-tahun-2002 · UU 5/2026: https://peraturan.bpk.go.id/Details/350096/uu-no-5-tahun-2026

| JR | Teks rujukan | Dipakai di | Padanan Sehari | Yang dibutuhkan kejadian |
|---|---|---|---|---|
| JR-21 | UU No. 2 Tahun 2002 sebagaimana telah diubah terakhir dengan UU No. 5 Tahun 2026, Pasal 13 dan Pasal 14 ayat (1) huruf g | K-07 | R-11 | Polisi menerima laporan dan menyelidiki |

Catatan: menurut catatan R-11 (5 Nov 2026), UU 5/2026 sedang diuji di Mahkamah Konstitusi. Bila kelak dibatalkan, rujukan ini ditinjau ulang.

### F. UU No. 32 Tahun 2009 tentang Perlindungan dan Pengelolaan Lingkungan Hidup

Tautan: https://peraturan.bpk.go.id/Details/38771/uu-no-32-tahun-2009

| JR | Teks rujukan | Dipakai di | Padanan Sehari | Yang dibutuhkan kejadian |
|---|---|---|---|---|
| JR-22 | UU No. 32 Tahun 2009, Pasal 67 | K-11 | **baru** | Kewajiban setiap orang menjaga kelestarian lingkungan dan mencegah pencemaran |

Catatan: halaman JDIH BPK mencatat UU ini diubah lewat UU Cipta Kerja (UU 11/2020, Perppu 2/2022, dan UU 6/2023). Pastikan Pasal 67 tidak termasuk yang diubah.

## Tokoh dan wataknya

Pegangan agar tokoh Sehari Setara muncul dengan watak yang sama (AGENTS bagian 8). Watak diambil dari naskah Sehari Setara, dan ciri visual dari Design System bagian 8. "Muncul di" mengikuti garis besar PRD bagian 10.

| Tokoh | Watak dan ciri tetap | Muncul di | Ada di Design System bagian 8? |
|---|---|---|---|
| Nara | Siswa kelas IX, tokoh utama Sehari Setara; di Jejak Setara menjadi tokoh bukan pemain; tas `sun` bertali `mango` | K-01, K-08 | Ya |
| Ibu | Ibu Nara; pagi-pagi berangkat ke pasar (adegan 1) | K-01 | Ya |
| Gita | Adik Nara, kelas 3 SD (adegan 1) | K-01, K-12 | Ya |
| Dimas | Teman sekelas; menawarkan boncengan tanpa SIM dan helm cadangan, lalu berpikir ulang sesudah diingatkan (adegan 2) | K-02, K-05 | Ya |
| Sinta | Teman sekelas yang aktif berpendapat (adegan 3); berkerudung putih | K-09 | Ya |
| Bu Ratih | Guru BK yang segera menanggapi laporan (adegan 4); batik `teal`, berkacamata | K-03, K-14 | Ya |
| Komang | Adik kelas VII yang pernah ditertawakan dan videonya disebar (adegan 4 dan 6); digambarkan bermartabat, bukan untuk dikasihani | K-03, K-15 | Ya |
| Pak Made | Pemilik warung (adegan 5); kaus `mango`, sarung kotak-kotak | K-02 | Ya |
| Bayu | Pemuda yang baru pindah; dituduh tanpa bukti dan ternyata tidak bersalah (adegan 5); netral dan ramah; kaus `mist` | K-07 | Ya |
| Raka | Teman sekelas berkursi roda | K-04 | Belum; baru ada pose "duduk di kursi roda" dan objek kursi roda |
| Wayan | Teman sekelas yang ingin membantu orang tuanya berdagang | K-14 | Belum |
| Warga umum | Ibu menggendong bayi dan petugas puskesmas (K-13), lansia (K-06), pedagang dan polisi (K-07), anak SD (K-12) | — | Ya |
| Siswa SMP umum | Pengejek (K-03), peserta dan panitia lomba (K-10), remaja piknik (K-11), remaja bermain bola (K-12), teman yang menyerobot antrean (K-13), teman (K-16, mungkin juga K-01) | — | Belum |

## Permintaan untuk Sesi A

| Kode | Berkas | Permintaan | Alasan | Status |
|---|---|---|---|---|
| A-1 | `docs/jejak-setara/Design_System.md` bagian 8 dan `docs/jejak-setara/PRD.md` bagian 15 | Tambahkan ke daftar tokoh bukan pemain: Raka (teman sekelas berkursi roda, K-04), Wayan (teman sekelas, K-14), dan siswa SMP umum untuk K-03, K-10, K-11, K-12, K-13, dan K-16. Ciri visualnya ditetapkan pemilik proyek bersama Sesi C | Garis besar PRD bagian 10 dan naskah K-13 serta K-14 memakai tokoh-tokoh ini, tetapi kedua daftar belum memuatnya | Diterapkan (Sesi A, 7 Nov 2026, `JS-03-dokumen-bc.zip`) |
| A-2 | `docs/jejak-setara/PRD.md` bagian 10 | Samakan teks rujukan di baris K-05 dan K-06 menjadi "UU No. 22 Tahun 2009 tentang LLAJ, …", dan di baris K-07 menjadi "UU No. 48 Tahun 2009, Pasal 8 ayat (1) (asas praduga tak bersalah)" | Agar PRD dan pustaka rujukan memakai teks yang sama (KT-B4 dijawab a) | Diterapkan (Sesi A, 7 Nov 2026, `JS-03-dokumen-bc.zip`) |
| A-3 | `docs/jejak-setara/PRD.md` bagian 10 | Tambahkan "Pasal 28J ayat (1) UUD NRI 1945 (R-08)" ke rujukan usulan baris K-04 | Kewajiban di kartu dampak K-04 perlu rujukan; usulan ada di `K-04.md`, bagian catatan peninjauan | Diterapkan (Sesi A, 7 Nov 2026, `JS-03-dokumen-bc.zip`) |
| A-4 | `docs/jejak-setara/PRD.md` bagian 10 | Tambahkan "Pasal 28G ayat (1) UUD NRI 1945 (R-03)" ke rujukan usulan baris K-05 | Hak di kartu dampak K-05 perlu rujukan; adegan 2 Sehari Setara memakai R-03 untuk hak yang sama (lihat `K-05.md`) | Diterapkan (Sesi A, 7 Nov 2026, `JS-03-dokumen-bc.zip`) |
| A-5 | `package.json` serta `.github/workflows/jejak-uji.yml` dan `jejak-produksi.yml` | (1) Tabel semai: **terjawab oleh `0001_awal.sql` (JS-03)**. Id kejadian, versi, dan paket berupa teks UUID tanpa nilai bawaan, jadi semai kini mengisinya sendiri dengan id tetap (spesifikasi JS-05 Revisi 1, P-40). Tidak perlu perubahan skema. (2) Skrip `db:semai:lokal` = `node scripts/jejak-setara/semai.mjs --jalankan -- --local --persist-to .wrangler/state`, dijalankan sesudah `db:migrasi:lokal` (folder `.wrangler/state` yang sama). (3) Langkah "Semai bank awal" di job "Deploy uji", tepat sesudah langkah "Migrasi D1 uji" dan dengan syarat yang sama (`if: steps.rahasia.outputs.siap == 'ya'`): `node scripts/jejak-setara/semai.mjs --jalankan -- --remote --env uji`. Dependensi sudah terpasang di job itu, dan rahasia Cloudflare dibaca `wrangler` dari lingkungan job. Untuk produksi: `… --remote --env produksi` sesudah migrasi produksi. Langkah ini aman dijalankan di setiap deploy, karena bank awal hanya ditulis sekali per basis data. (4) Bila binding D1 (`DB`) atau nama lingkungan berubah, tulis jawabannya di `PLAN.md`, lalu Sesi B menyesuaikan `semai.mjs`. Uji `bank-semai` selalu memakai migrasi di `server/jejak-setara/migrations/`, jadi perubahan tabel yang tidak cocok dengan semai langsung membuat uji merah | JS-05 menyiapkan data dan skrip semai, tetapi skrip `package.json` dan alur kerja milik Sesi A (perintah semai di spesifikasi JS-05 P-33) | Disetujui Sesi A (Plan JS-08, 9 Nov 2026); butir 1 terjawab; butir 2 dan 3 dikerjakan di Build JS-08, dan langkah produksi saat `jejak-produksi.yml` dibuat. Binding `DB` dan nama lingkungan tidak berubah |
| A-6 | `app/jejak-setara/assets/manifest.ts` (jawaban Permintaan C-6 Sesi C) | Manifest menyediakan pencarian gambar tokoh dan properti dengan kunci berupa nama berkas tanpa `.png` (misalnya `npc_bayu_bawah_diam`, atau `obj_gerobak` beserta bagian `obj_gerobak_atas`), karena `setTokoh` bank awal memakai kunci itu. Bila bentuk lain dipilih, tulis di `PLAN.md` | Architecture 5.4: set tokoh hanya kunci yang ada di manifest (usulan 4 dan 5 entri JS-05) | Dipenuhi `manifest.ts` (JS-07; dijawab di Plan JS-08): `npc_…` ke `NPC`, `obj_…` ke `OBJEK`, dan ke-37 kunci bank awal ada. Pemeriksaan ke manifest di uji `bank-aset` belum ditambahkan (Catatan untuk JS-05) |
| A-7 | `docs/jejak-setara/Architecture.md` bagian 3, 5.4, dan 10.6 | Sesudah Gerbang 2 JS-05: (1) bagian 3: `inti/konten/periksa.ts`, `seed/kontrak-d1.sql`, dan kegunaan `semai.mjs`; (2) bagian 5.4: batas dan aturan D-5 spesifikasi JS-05 yang disetujui (antara lain teks rujukan ≤ 160 karakter, topik ≤ 40, sumber dan catatan rujukan, set tokoh 1–4 kunci berupa nama berkas aset tanpa `.png`); (3) bagian 10.6: bank awal disemai sekali per basis data dengan penanda `semai_bank_awal`; (4) bagian 17: SQL semai disusun sebagai teks dari berkas repositori lewat satu fungsi pengutip yang diuji, sebagai pengecualian seperti berkas migrasi | Agar dokumen utama sama dengan spesifikasi JS-05 | Diterapkan sebagian (Plan JS-08, 9 Nov 2026): butir 2–4. `kontrak-d1.sql` tidak dicatat karena dihapus Revisi 1. Id UUID versi 5 (D-6) dicatat sesudah Revisi 1 disetujui, lihat A-11 |
| A-8 | `docs/jejak-setara/PRD.md` bagian 10, 20, dan 21 | (1) Catat KT-10 dijawab pemilik proyek (7 Nov 2026): K-02 memakai versi A (umum, tanpa menyebut hari suci tertentu). (2) Bila usulan 6a entri JS-05 dipilih, tambahkan di "Aturan menulis kejadian": latar situasi harus ada di semua titik kejadian zonanya | Keputusan pemilik proyek di awal Plan JS-05; usulan 6 entri JS-05 | Diterapkan (Plan JS-08, 9 Nov 2026) |
| A-9 | Plan JS-08 dan JS-10 | Rencanakan uji kejadian dan ruang kelas dengan ruang uji atau data uji. Kejadian bank awal baru bisa terbit sesudah Peninjau memverifikasi ke-23 rujukannya di konsol (JS-12) | AGENTS bagian 8 dan JFR-43; risiko di entri JS-05 | Disetujui (Plan JS-08, 9 Nov 2026): ruang coba adalah ruang uji dan memakai versi `kerja` Paket inti 16; aturan yang sama untuk JS-10 sampai rujukan diverifikasi |
| A-10 | `docs/jejak-setara/PLAN.md` | Catat status JS-05: Diuji 7 Nov 2026 dengan laporan `tests/JS-05-hasil.md` (Lulus dengan pemeriksaan pengganti), lalu Selesai sesudah alur kerja "Jejak: uji" hijau dan perintah resmi lulus. Di Plan JS-03, jalankan juga `content:check:jejak` dengan Vitest sungguhan, seperti catatan "Plan JS-03, langkah pertama" untuk JS-02 | AGENTS bagian 10 (definisi selesai: `PLAN.md` diperbarui); `PLAN.md` hanya diubah Sesi A | Diterapkan sebagian (Plan JS-08, 9 Nov 2026); diteruskan oleh A-11 |
| A-11 | `docs/jejak-setara/PLAN.md` dan `docs/jejak-setara/Architecture.md` bagian 5.4 atau 10.6 | (1) Ubah baris JS-05 di tabel status menjadi: Status "Selesai (10 Nov 2026), dikerjakan Sesi B; Revisi 1 disetujui 8 Nov 2026; riwayat di `naskah/STATUS.md`", dan Laporan uji "[JS-05-hasil.md](tests/JS-05-hasil.md), lulus Revisi 1 (pemeriksaan pengganti; perintah resmi lulus di pemeriksaan penutup 10 Nov 2026, dan "Jejak: uji" hijau)". (2) Entri JS-08 dan catatan "Build JS-08 (spesifikasi disetujui 9 Nov 2026)": JS-05 sudah Selesai, dan `server/jejak-setara/seed/kontrak-d1.sql` dihapus di commit penutup JS-05, jadi Build JS-08 bisa dimulai dari ZIP `main` sesudah commit itu. (3) Sisa A-7: catat di Architecture bahwa id kejadian, versi kerja, dan paket bank awal berupa UUID versi 5 tetap dari `DASAR_ID` di `semai.mjs`, yang tidak boleh diubah sesudah semai pertama (spesifikasi JS-05 P-40, D-6) | AGENTS bagian 10 (definisi selesai: `PLAN.md` diperbarui); `PLAN.md` dan Architecture hanya diubah Sesi A | Diterapkan (Sesi A, Build JS-08, 11 Nov 2026; dinyatakan di `PLAN.md`, tanggapan Plan JS-10, 14 Nov 2026): butir 1 di tabel status `PLAN.md`, butir 2 di catatan "Build JS-08 (spesifikasi disetujui 9 Nov 2026)", dan butir 3 di Architecture bagian 10.6. Status diubah Sesi B, 20 Nov 2026 |
| A-12 | Spesifikasi JS-11 dan `app/jejak-setara/teks.ts` (Specify JS-11) | Baca [`refleksi.md`](refleksi.md) saat Specify JS-11 (usulan 3 Plan JS-11). Berkas itu memuat tiga pasang kalimat refleksi untuk rekap pribadi, masing-masing satu kalimat hak dan satu kalimat kewajiban, paling banyak 80 karakter; saran Sesi B: Pasangan 1. Tulis pasangan yang dipilih, atau ketiganya sebagai DRAF, di spesifikasi, lalu teks finalnya masuk `teks.ts`. Juga perlu dijawab di Specify JS-11: saat guru menutup ruang, HP pindah ke layar "Ruang ditutup" (JS-03), jadi siswa perlu sempat menyalin kalimat refleksi lebih dulu (bagian "Catatan untuk Specify JS-11" di `refleksi.md`) | JFR-32 meminta dua kalimat refleksi untuk ditulis di buku; usulan 3a Plan JS-11 menyebut teks final ditetapkan di Specify dan bisa ditinjau Sesi B | Diterapkan (Specify dan Build JS-11, Pasangan 1; JS-11 Selesai 20 Nov 2026, menurut tanggapan Sesi A di `PLAN.md`). Status diubah Sesi B, 21 Nov 2026 |
| A-13 | Panduan guru JS-16 (tempat dan bentuknya ditetapkan di Plan JS-16) | Pakai [`panduan-guru.md`](panduan-guru.md) sebagai bahan panduan guru satu halaman di Plan JS-16. Draf ini hanya memuat fitur yang Selesai sampai JS-12 dan JS-22; bagian bertanda [menyusul] dilengkapi sesudah JS-11 dan JS-09 Selesai. Bagian "Catatan penyusunan" memuat sumber setiap bagian, isi yang dipangkas agar muat satu halaman, dan tujuh hal yang perlu diperiksa ulang, antara lain domain (KT-06), bagian kuota sesudah Workers Paid aktif, dan batas pemain untuk siswa yang berganti HP | PRD bagian 16: guru menjalankan sesi tanpa bantuan sesudah membaca panduan satu halaman. Saran mode layar diperluas dari risiko entri JS-10 di `PLAN.md` sudah dimasukkan | Diterima (Sesi A, Specify JS-11, 20 Nov 2026); dikerjakan di Plan JS-16 |
| A-14 | Konsol, bagian paket di bank kejadian (JS-12); bila perlu kode temuan baru di `inti/konten/periksa.ts` | Tampilkan peringatan, tanpa menolak, bila satu paket memuat lebih dari 6 kejadian di satu zona, misalnya: "Di ruang berbatas lebih dari 50 pemain, kejadian ketujuh dan seterusnya di zona ini tidak akan tampil." | Peta memuat 12 titik per zona, dan ruang berbatas lebih dari 50 pemain memakai dua titik per kejadian. `periksaPaketPeta` hanya menolak paket di atas 12 kejadian per zona, sedangkan `saringMenurutTitik` di server melewatkan sisanya tanpa pesan (Plan naskah tambahan, hasil percobaan 1) | Diterapkan (Sesi A, 23 Nov 2026, lebih awal dari JS-16 atas permintaan pemilik proyek): peringatan zona padat di penyusun paket konsol. Ketiga paket bank tidak memicunya |
| A-15 | `app/jejak-setara/inti/konten/periksa.ts`, daftar `NAMA_DIRI` | Tambahkan "Tuli" ke daftar `NAMA_DIRI`, yaitu daftar kata yang boleh berhuruf kapital di tengah kalimat, sebelum semai tambahan. (Ditambahkan 22 Nov 2026, temuan Build) Di commit yang sama, ubah `expect(NAMA_DIRI.size).toBe(15)` di `app/jejak-setara/__tests__/konten/bank-aturan.test.ts` (uji "kataKapitalTengah") menjadi `toBe(16)`. Berkas itu milik Sesi B; Sesi B mengizinkan perubahan angka itu saja | K-35 memakai sebutan "Tuli" dengan huruf T besar, yang dipilih banyak komunitas Tuli sebagai identitas (keputusan giliran 7). Tanpa itu, `periksaKejadian` memberi peringatan `KAPITAL_TENGAH`, sedangkan uji bank awal mewajibkan 0 galat dan 0 peringatan (AC-2), dan semai tambahan kemungkinan memakai syarat yang sama. Simulasi Sesi B: dengan "Tuli" di daftar itu, K-35 tanpa temuan | Diterapkan (Sesi A, 23 Nov 2026, commit `38985d0`), beserta angka 16 di `bank-aturan.test.ts` |
| A-16 | `docs/jejak-setara/Architecture.md` bagian 10.6, dan `PLAN.md` bagian "Pembagian kerja tiga sesi" | (1) Catat semai tambahan: `server/jejak-setara/seed/bank-tambahan-1.json` disemai sekali per basis data dengan penanda `semai_tambahan_1`, hanya sesudah bank awal disemai, dan tidak menulis apa pun bila kode K-17 sampai K-40, nomor JR-24 sampai JR-43, atau nama paket tambahannya sudah ada. Id memakai `DASAR_ID` yang sama, dengan nama `kejadian/K-xx`, `kejadian_versi/K-xx/1`, dan `paket/<nama>`. (2) Di pembagian kerja, Sesi B juga mengerjakan naskah tambahan K-17 sampai K-40 dan semai tambahan, sebagai lanjutan JS-05 | KT-B10 Plan naskah tambahan mensyaratkan catatan Architecture 10.6 dari Sesi A, dan `PLAN.md` serta Architecture hanya diubah Sesi A (Plan semai tambahan, usulan 6a) | Diterapkan (Sesi A, 23 Nov 2026): Architecture 10.6 dan bagian 3, serta baris Sesi B di pembagian kerja `PLAN.md` |
| A-17 | `app/jejak-setara/inti/konten/kunci-aset.ts` dan `app/jejak-setara/assets/manifest.ts` | Sesudah prasasti (K-32), kukang dalam kandang, dan penjualnya (K-33) Disetujui di `CREDITS.md`, tambahkan kuncinya ke `KUNCI_ASET_DISETUJUI` dan manifest, sesuai catatan di `kunci-aset.ts` | Tanpa kunci itu, K-32 dan K-33 mendapat galat `SET_TOKOH_TIDAK_ADA` di konsol dan di uji semai tambahan (Plan semai tambahan, hasil percobaan 1) | Diterapkan (Sesi C atas permintaan pemilik proyek, 22 Nov 2026; terlihat di ZIP `main` 23 Nov 2026): `obj_prasasti`, `obj_kandang_kukang`, dan `npc_penjual_bawah_diam` ada di `KUNCI_ASET_DISETUJUI` dan manifest |
| A-18 | `scripts/jejak-setara/server-lokal.mjs` | Tambahkan `JEJAK_SEMAI_TANPA_TAMBAHAN: "1"` ke objek `env` (baris `const env = { ...process.env, WRANGLER_SEND_METRICS: "false", CLOUDFLARE_CF_FETCH_ENABLED: "false", CI: "1" };`). Baris lain tidak berubah, jadi uji server-lokal di `kerangka.test.ts` tetap lulus. Commit ini boleh masuk sebelum ZIP Build semai tambahan, karena `semai.mjs` yang sekarang tidak membaca variabel itu | Server uji lokal menyemai D1-nya dengan `semai.mjs --jalankan`. Sesudah semai tambahan masuk, D1 itu ikut berisi kejadian tambahan, dan 3 uji server yang ditulis untuk bank awal gagal. Dengan variabel ini server uji lokal tetap memakai bank awal saja (spesifikasi semai tambahan Revisi 1, P-17a; KT-B20 saran a). Simulasi Sesi B: dengan variabel itu di lingkungan, `test:jejak:server` lulus 61 dari 61 | Diterapkan (Sesi A, 23 Nov 2026), dengan uji penjaga di `kerangka.test.ts` |
| A-19 | `docs/jejak-setara/Architecture.md` bagian 3 dan 10.6, `docs/jejak-setara/rilis/v1.3.md`, dan `docs/jejak-setara/PLAN.md` | (1) Architecture 10.6 dan bagian 3: catat semai tambahan kedua, yaitu `server/jejak-setara/seed/bank-tambahan-2.json` (K-41 sampai K-56, JR-44 sampai JR-57, dan "Paket variasi 8") disemai sekali per basis data dengan penanda `semai_tambahan_2`, hanya sesudah penanda `semai_bank_awal` dan `semai_tambahan_1` ada, dengan pola semua atau tidak sama sekali seperti semai tambahan pertama. (2) `rilis/v1.3.md`: basis data produksi menerima semai tambahan kedua dan "Paket variasi 8" saat rilis v1.3, dan Peninjau perlu memverifikasi JR-44 sampai JR-57 serta menerbitkan K-41 sampai K-56 di produksi sebelum paket itu dipakai ruang biasa. (3) `PLAN.md`: status PB-2 di tabel keputusan Plan JS-27. Isi final butir 1 dan 2 menyusul dari spesifikasi semai tambahan kedua; isi itu kini final di `specs/JS-05-semai-tambahan-2.md` (Selesai 15 Des 2026) | Architecture, catatan rilis, dan `PLAN.md` hanya diubah Sesi A; pola yang sama dengan A-16 (Plan PB-2, usulan 11a) | Diterapkan (Sesi A, 16–17 Des 2026, commit `dafaa2c` "Rilis v1.3: catatan A-19"): Architecture bagian 3 dan 10.6, `rilis/v1.3.md`, dan `PLAN.md`. Diperiksa Sesi B di `main` commit `40e789a` |
| A-20 | `docs/jejak-setara/Architecture.md` bagian 3 dan 10.6, catatan rilis berikutnya di `docs/jejak-setara/rilis/`, dan `docs/jejak-setara/PLAN.md` | (1) Architecture 10.6 dan bagian 3: catat semai tambahan ketiga, yaitu `server/jejak-setara/seed/bank-tambahan-3.json` (K-57 sampai K-75, JR-58 sampai JR-73, dan "Paket variasi 40") disemai sekali per basis data dengan penanda `semai_tambahan_3`, hanya sesudah penanda `semai_bank_awal`, `semai_tambahan_1`, dan `semai_tambahan_2` ada, dengan pola semua atau tidak sama sekali seperti dua semai tambahan sebelumnya. (2) Catatan rilis berikutnya: basis data produksi menerima semai tambahan ketiga dan "Paket variasi 40" saat "Jejak: produksi" berikutnya, dan Peninjau perlu memverifikasi JR-58 sampai JR-73 serta menerbitkan K-57 sampai K-75 di produksi (dan menyelesaikan JR-44 sampai JR-57 serta K-41 sampai K-56 bila belum) sebelum paket itu dipakai ruang biasa. (3) `PLAN.md`: status PB-3 (Paket variasi 40) bila perlu dicatat. Isi final butir 1 dan 2 ada di `specs/JS-05-semai-tambahan-3.md` | Architecture, catatan rilis, dan `PLAN.md` hanya diubah Sesi A; pola yang sama dengan A-19 (Plan PB-3, bagian "Semai tambahan ketiga" butir 5) | Diterapkan (Sesi A, 18 Des 2026, mode folder lokal di atas `main` commit `0784d30`; menunggu commit pemilik proyek): (1) Architecture bagian 3 dan 10.6 (butir "Semai tambahan ketiga"); (2) catatan rilis baru `rilis/v1.4.1.md` (nomor v1.4.1 ditetapkan Sesi A: rilis isi tanpa fitur baru, AGENTS 4.5 butir 6; `VERSI_RILIS` dinaikkan ke 1.4.1 atas pilihan pemilik proyek), dan status `rilis/v1.4.md` diubah menjadi terpasang di produksi; (3) `PLAN.md`: baris JS-28, baris Sesi B di "Pembagian kerja tiga sesi", paragraf "Rilis isi v1.4.1", dan bagian "Rilis v1.4 terpasang dan Permintaan A-20" |

## Untuk Sesi C (diteruskan pemilik proyek)

- O-42 (`obj_sanggah`) tidak diperlukan: KT-10 dijawab versi A (7 Nov 2026).
- Usulan 4a dipilih (7 Nov 2026): lapak (K-07) dan pos keamanan (K-08) menjadi objek peta Z4, bukan bagian set kejadian, dan K-12 memakai satu anak SD selain Gita. Daftar set setiap kejadian ada di D-1 spesifikasi JS-05, dan masuk `NASKAH.md` sesudah disetujui. Siswa umum mengikuti KT-C9a, jadi K-04 memakai S5 (berseragam), bukan S2.
- Usulan 6a dipilih (7 Nov 2026): titik kejadian setiap zona di JS-06 ditata sesuai tabel latar D-2 spesifikasi JS-05, terutama Z3, Z6, dan Z7. Begitu `app/jejak-setara/peta/kampung.json` ada, uji `bank-peta` memeriksa jumlah titik setiap zona untuk Paket inti 16.
- **Naskah tambahan, usulan 7a (disetujui 22 Nov 2026).** **Terlaksana:** prasasti (O-52), kandang kukang (O-53), dan penjual (N-21) Disetujui 22 Nov 2026, dengan kunci yang sama dengan kunci usulan, dan pedagang kedua K-26 tidak dibuat (pesan Sesi C, 23 Nov 2026). Kunci finalnya sudah dicatat di naskah. Rincian permintaannya:
  - Wajib untuk K-32 (Z6, taman tepi sungai): prasasti peringatan dari batu, berpapan keterangan, bukan benda suci.
  - Wajib untuk K-33 (Z6): kukang dalam kandang kecil dan penjualnya (warga dewasa), tanpa gambar hewan yang terluka.
  - Naskah K-32 dan K-33 sudah ditulis (giliran 6, 22 Nov 2026) dengan nama kunci usulan `obj_prasasti`, `obj_kandang_kukang`, dan `npc_penjual_bawah_diam`. Nama lain boleh dipakai; Sesi B menyesuaikan set tokoh kedua kejadian itu sebelum semai tambahan. Penjual cukup satu pose diam menghadap bawah, seperti tokoh warga lain.
  - Disarankan untuk K-26 (Z4, lorong pasar): pedagang kedua yang berbeda dari pedagang N-14 di K-07, agar pedagang yang sama tidak tampil lagi sebagai tokoh bermasalah. **Dicabut (giliran 4 disetujui 22 Nov 2026):** penjual di K-26 tidak tampil di set kejadian, jadi pedagang kedua tidak diperlukan. Bila gambarnya sudah telanjur dibuat, gambar itu bisa dipakai kejadian lain.
  - Benda lain di naskah tambahan (bendera lusuh, tumpukan pasir, motor jatuh, lubang jalan, amplop) cukup disebut di teks situasi.
  - Gambar perlu Disetujui di `CREDITS.md`, lalu masuk daftar kunci aset Sesi A, sebelum K-32 dan K-33 disemai. Selain kedua kejadian itu, naskah tambahan tidak memerlukan aset baru; K-34 memakai anak SD 2 yang sudah Disetujui.
  - Tidak wajib: K-20 (Z2) memakai `npc_siswa5_bawah_hp`, kunci yang juga dipakai K-03, karena siswa umum berseragam hanya S5 dan S6. Bila kelak ada siswa umum berseragam baru, K-20 dapat memakainya agar Paket lengkap 40 tidak memuat kunci kembar di Z2.

## Catatan untuk JS-05

- JS-05 dimulai 7 Nov 2026, sesudah pemilik proyek mengabarkan bahwa JS-02 selesai. Gerbang 1 dan Gerbang 2 disetujui pada hari yang sama, lalu JS-05 dibangun dan diuji (`specs/JS-05-konten.md`, `tests/JS-05-hasil.md`).
- Bank awal disemai sekali per basis data. Sesudah semai pertama di sebuah basis data, perbaikan naskah dilakukan di konsol (JA-10); mengubah `bank-awal.json` hanya berpengaruh pada basis data baru. Bila teks naskah di repositori diubah, `K-xx.md`, `NASKAH.md`, dan `bank-awal.json` diubah bersama, dan uji `naskah-cocok` memastikan ketiganya sama.
- Begitu `manifest.ts` ada (Permintaan A-6), Sesi B menambah pemeriksaan kunci set tokoh ke manifest di uji `bank-aset`. **Per 10 Nov 2026:** `manifest.ts` sudah ada (JS-07) dan memuat ke-37 kunci (diperiksa Sesi A di Plan JS-08), tetapi pemeriksaan itu belum ditambahkan ke `bank-aset`. Ini perbaikan uji kecil di luar kriteria penerimaan JS-05, jadi dikerjakan Sesi B bila pemilik proyek memintanya.
- Commit penutup JS-05 (10 Nov 2026) menghapus `server/jejak-setara/seed/kontrak-d1.sql`, sesuai Revisi 1. Bila berkas itu muncul lagi sesudah menyalin isi ZIP lama, hapus lagi; tidak ada kode yang memakainya.
- Revisi 1 (8 Nov 2026): id kejadian, versi kerja, dan paket bank awal berupa UUID versi 5 yang dihitung dari kode atau nama dengan UUID dasar `DASAR_ID` di `semai.mjs` (spesifikasi P-40). `DASAR_ID` tidak boleh diubah sesudah semai pertama, karena id di basis data bergantung padanya.
- Batas berkas semai tambahan dari pemilik proyek (22 Nov 2026, "Setuju: semai tambahan"): `docs/jejak-setara/naskah/`, `server/jejak-setara/seed/`, `scripts/jejak-setara/semai.mjs`, berkas berawalan `naskah-` atau `bank-` di `app/jejak-setara/__tests__/konten/`, serta spesifikasi dan laporan uji semai tambahan. Tanpa `app/jejak-setara/inti/konten/`; perubahan di sana lewat Sesi A (A-15 dan A-17).
- Batas berkas JS-05 dari pemilik proyek (7 Nov 2026): `docs/jejak-setara/naskah/`, `app/jejak-setara/inti/konten/`, `server/jejak-setara/seed/`, `scripts/jejak-setara/semai.mjs`, dan berkas berawalan `naskah-` atau `bank-` di `app/jejak-setara/__tests__/konten/`. Sesi C juga menaruh uji peta di folder itu. Perubahan pada berkas lain ditulis di "Permintaan untuk Sesi A".

- **Sebelum menyemai naskah baru (dicatat 17 Des 2026, dari Sesi A).** Konsol uji berisi kejadian percobaan buatan konsol, satu per bentuk, dari pemeriksaan "Sebelum rilis" v1.3. Kodenya tidak tercatat, kemungkinan K-57 ke atas, karena konsol memberi kode terbesar ditambah satu. Jadi sebelum Plan atau spesifikasi bank tambahan berikutnya menetapkan nomor kejadian dan rujukan, pemilik proyek perlu memeriksa kode kejadian terbesar dan id rujukan terbesar di konsol uji dan konsol produksi, seperti KT-B31. Nomor naskah baru dimulai sesudah yang terbesar di antara keduanya, atau kejadian percobaan dihapus lebih dulu bila belum dipakai ruang.
## Ringkasan akhir tahap naskah (5 November 2026)

| | |
|---|---|
| Naskah disetujui | 16 dari 16 (K-01 sampai K-16), dalam 8 giliran |
| Pustaka rujukan | 23 rujukan (JR-01 sampai JR-23), semuanya terpakai dan berstatus perlu verifikasi |
| Rujukan baru yang dipra-periksa | 12 rujukan: sepuluh dari naskah resmi, dua dari sumber sekunder (JR-19 dan JR-22) |
| Tambahan rujukan yang disetujui | JR-04 di K-04 (Permintaan A-3) dan JR-05 di K-05 (Permintaan A-4) |
| Peninjauan khusus | K-02 (agama), K-04 (disabilitas), dan K-10 (suku) disetujui; versi situasi K-02: versi A (dipilih 7 Nov 2026) |
| Panjang pilihan (KT-B6) | Pilihan benar tidak pernah menjadi yang terpanjang di Langkah 1 (0 dari 16). Pilihan tepat menjadi yang terpanjang di Langkah 2 tiga kali, masing-masing selisih satu karakter |
| Tokoh dan properti | Tabel per kejadian ada di `NASKAH.md`, sebagai masukan bagi Sesi C |

## Yang masih ditunggu

| No. | Hal | Siapa | Keterangan |
|---|---|---|---|
| 1 | Mengubah baris JS-05 di `PLAN.md` menjadi Selesai, serta sisa A-7 (Permintaan A-11) | Sesi A | Selesai: diterapkan di Build JS-08 (Permintaan A-11, Diterapkan) |
| 2 | Skrip `db:semai:lokal` dan langkah "Semai bank awal" (Permintaan A-5) | Sesi A, di Build JS-08 | Selesai untuk lokal dan uji: skrip `db:semai:lokal` ada di `package.json`, dan langkah "Semai bank awal" ada di `jejak-uji.yml`. Langkah produksi menyusul saat `jejak-produksi.yml` dibuat (A-5) |
| 3 | Membaca langsung JR-19 dan JR-22 di naskah resmi | Pemilik proyek | Pra-pemeriksaan keduanya memakai sumber sekunder. Pastikan juga keduanya tidak diubah UU Cipta Kerja; catatan R-06 meminta hal yang sama untuk JR-18 |
| 4 | Tanda "Terverifikasi" untuk 23 rujukan | Peninjau, di konsol (JS-12) | Bank awal disemai dengan semua rujukan berstatus `belum`. Menurut pemilik proyek, per 16 Nov 2026 di lingkungan uji 21 dari 23 rujukan sudah terverifikasi dan 16 kejadian Paket inti 16 terbit (`PLAN.md`, "Lingkungan uji JS-12"). `NASKAH.md` mencatat setiap rujukan bank awal dipakai sedikitnya satu kejadian Paket inti 16, sedangkan `PLAN.md` mencatat kedua rujukan yang belum diverifikasi tidak dipakai kejadian Paket inti 16; kode kedua rujukan itu belum tercatat di sini |
| 5 | Memilih pasangan kalimat refleksi (`refleksi.md`) | Pemilik proyek, di Gerbang 2 JS-11 | Selesai: Pasangan 1 dipakai di JS-11 (Permintaan A-12, Diterapkan) |
| 6 | Panduan guru final | Sesi A, di JS-16 | Bahan: `panduan-guru.md` (Permintaan A-13) |
| 7 | Membalas Plan naskah tambahan | Pemilik proyek | Selesai: disetujui 22 Nov 2026, semua saran (a) |
| 8 | Melihat di konsol uji apakah sudah ada kejadian berkode K-17 ke atas atau rujukan JR-24 ke atas, misalnya dari percobaan JS-12 | Pemilik proyek | Selesai: semai tambahan berjalan di lingkungan uji tanpa bentrokan (23 Nov 2026) |
| 9 | Aset baru untuk K-32 dan K-33 (usulan 7a) | Pemilik proyek, diteruskan ke Sesi C | Permintaannya di bagian "Untuk Sesi C". Naskah keduanya sudah ditulis di giliran 6 dengan nama kunci usulan. Gambarnya harus Disetujui sebelum kedua kejadian itu disemai. Pedagang kedua untuk K-26 dicabut (giliran 4 disetujui 22 Nov 2026). Menurut Plan semai tambahan (usulan 1a), Build semai tambahan baru diserahkan sesudah aset ini Disetujui dan kuncinya masuk daftar aset (A-17). Selesai: Disetujui 22 Nov 2026 (O-52, O-53, dan N-21), dengan kunci yang sama dengan kunci usulan; kunci final dicatat di naskah 23 Nov 2026 |
| 10 | Menilai giliran 1 (K-17, K-18, K-19) | Pemilik proyek | Selesai: disetujui 22 Nov 2026 |
| 11 | Plan semai tambahan (usulan 3a) | Sesi B, dengan catatan Architecture dari Sesi A | Selesai: Plan disetujui 22 Nov 2026; spesifikasinya di butir 23, catatan Architecture di A-16 |
| 12 | Menilai giliran 2 (K-20, K-21, K-22) | Pemilik proyek | Selesai: disetujui 22 Nov 2026 |
| 13 | Menilai giliran 3 (K-23, K-24, K-25) | Pemilik proyek | Selesai: disetujui 22 Nov 2026 |
| 14 | Memantau RUU yang menyentuh rujukan naskah tambahan | Pemilik proyek dan Peninjau | Daftarnya di `tambahan/NASKAH-TAMBAHAN.md`, bagian "RUU yang sedang dibahas": Sisdiknas (JR-27), Hak Cipta (JR-28, ditargetkan selesai Desember 2026), LLAJ (JR-26, JR-29, JR-30, serta JR-18 dan JR-19 bank awal), Perlindungan Konsumen (JR-31), Penanggulangan Bencana (JR-35), Cagar Budaya (JR-36), Perlindungan Anak (JR-25, JR-32, JR-38, JR-40, serta JR-16 dan JR-17 bank awal), dan Pelindungan Data Pribadi (JR-42). Bila salah satu disahkan, beri tahu Sesi B agar rujukannya ditinjau ulang sebelum semai tambahan |
| 15 | Menilai giliran 4 (K-26, K-27, K-28) | Pemilik proyek | Selesai: disetujui 22 Nov 2026, termasuk pencabutan pedagang kedua |
| 16 | Menilai giliran 5 (K-29, K-30, K-31) | Pemilik proyek | Selesai: disetujui 22 Nov 2026 |
| 17 | Menilai giliran 6 (K-32, K-33, K-34) | Pemilik proyek | Selesai: disetujui 22 Nov 2026 |
| 18 | Menilai giliran 7 (K-35, K-36, K-37) | Pemilik proyek | Selesai: disetujui 22 Nov 2026, termasuk sebutan "Tuli" di K-35 |
| 19 | Permintaan A-15 (huruf kapital "Tuli") | Sesi A, diteruskan pemilik proyek | Selesai: diterapkan Sesi A 23 Nov 2026 (commit `38985d0`), beserta angka 16 di `bank-aturan.test.ts` |
| 20 | Menilai giliran 8 (K-38, K-39, K-40) | Pemilik proyek | Selesai: disetujui 22 Nov 2026; ke-24 naskah tambahan selesai |
| 21 | Membalas Plan semai tambahan | Pemilik proyek | Selesai: disetujui 22 Nov 2026, semua saran a |
| 22 | Permintaan A-16 dan A-17 | Sesi A, diteruskan pemilik proyek | Selesai: A-17 diterapkan Sesi C atas permintaan pemilik proyek (22 Nov 2026), dan A-16 diterapkan Sesi A (23 Nov 2026) |
| 23 | Menilai spesifikasi semai tambahan (`specs/JS-05-semai-tambahan.md`, D-1 sampai D-4) | Pemilik proyek | Selesai: disetujui 22 Nov 2026, D-1 sampai D-4 tanpa perubahan |
| 24 | Build dan Test semai tambahan | Sesi B | Selesai: Build dan Test 23 Nov 2026, dengan keputusan Lulus ([laporan](../tests/JS-05-semai-tambahan-hasil.md)). ZIP `JS-05-semai-tambahan.zip` diserahkan |
| 25 | Menilai Revisi 1 spesifikasi semai tambahan (KT-B20; P-17a, D-5, AC-14, Permintaan A-18) | Pemilik proyek | Selesai: disetujui 22 Nov 2026, KT-B20 a |
| 26 | Permintaan A-18 (variabel server uji lokal) | Sesi A, diteruskan pemilik proyek | Selesai: diterapkan Sesi A 23 Nov 2026 |
| 27 | Commit dan push `JS-05-semai-tambahan.zip`, lalu memeriksa AC-12 | Pemilik proyek | Selesai: "Diterima: semai tambahan" (23 Nov 2026) |
| 28 | Memverifikasi JR-24 sampai JR-43 dan menerbitkan K-17 sampai K-40 | Peninjau, di konsol uji (kelak juga produksi) | Sesudah semai tambahan berjalan, perkiraannya 45–60 menit per basis data (bagian "Sesudah semai: pekerjaan di konsol"). Agen dan skrip tidak pernah menandai rujukan terverifikasi |
| 29 | Membalas Plan PB-2 (usulan 1 sampai 11) | Pemilik proyek | Selesai: "Setuju: PB-2" (13 Des 2026), semua saran a |
| 30 | Memeriksa konsol uji: apakah sudah ada kejadian berkode K-41 ke atas atau rujukan JR-44 ke atas, misalnya dari pemeriksaan AC-19 JS-27, dan apakah sudah dipakai ruang | Pemilik proyek | Selesai (14 Des 2026): konsol uji dan konsol produksi berhenti di K-40 dan JR-43, jadi tidak ada yang bentrok. Catatan lama: belum dikirim (diminta lagi 14 Des 2026). Commit `a64977b` mencatat AC-19 JS-27 sudah dijalankan untuk ketujuh bentuk, jadi kemungkinan besar konsol uji sudah memuat kejadian K-41 ke atas. Jawaban ini dibutuhkan paling lambat sebelum spesifikasi semai tambahan kedua (Plan PB-2, usulan 8). Sampai semai tambahan kedua berjalan, sebaiknya tidak membuat kejadian atau rujukan baru di konsol uji |
| 31 | Permintaan A-19 (catatan Architecture, rilis v1.3, dan `PLAN.md`) | Sesi A, diteruskan pemilik proyek | Diajukan (13 Des 2026). Isi final butir 1 dan 2 menyusul dari spesifikasi semai tambahan kedua, jadi Sesi A boleh menunggu spesifikasi itu |
| 32 | Menilai giliran PB-2a (K-41 sampai K-46) | Pemilik proyek | Selesai: "Setuju: PB-2a" (14 Des 2026) |
| 33 | Temuan tampilan Kelompokkan di laptop: bingkai fokus kuning tombol kelompok pertama sedikit menutupi bagian bawah teks pernyataan A (gambar laptop K-47 dan K-49 di `tambahan/pratinjau/`) | Pemilik proyek, lalu Sesi A bila perlu | Selesai (17 Des 2026): diperbaiki Sesi A di Tambahan T-2 JS-27 (commit `8da1690`, jarak 8 px antara teks pernyataan dan tombol kelompok; laporan `tests/JS-27-T2-hasil.md`) dan ikut rilis v1.3. Catatan lama: bukan isi naskah, dan Sesi B tidak boleh mengubah kode permainan |
| 34 | Menilai giliran PB-2b (K-47 sampai K-50) | Pemilik proyek | Selesai: "Setuju: PB-2b" (14 Des 2026) |
| 35 | Menilai giliran PB-2c (K-51 sampai K-54) | Pemilik proyek | Selesai: "Setuju: PB-2c" (14 Des 2026) |
| 36 | Menilai giliran PB-2d (K-55 dan K-56), termasuk peninjauan khusus keselamatan anak untuk K-56 | Pemilik proyek | Selesai: "Setuju: PB-2d" (14 Des 2026) |
| 37 | Menilai spesifikasi semai tambahan kedua: DRAF D-1 sampai D-4 dan KT-B31 | Pemilik proyek | Selesai: "Spesifikasi disetujui: semai tambahan kedua", KT-B31 a (14 Des 2026) |
| 38 | Push Build semai tambahan kedua, lalu daftar periksa manual AC-12 | Pemilik proyek | Selesai: commit `81f03b6`, "Diterima: semai tambahan kedua" (15 Des 2026). Permintaan A-19 (catatan Architecture, `rilis/v1.3.md`, dan `PLAN.md`) kini giliran Sesi A |
| 39 | Membalas Plan PB-3 (usulan 1 sampai 10) | Pemilik proyek | Selesai: "Setuju: PB-3" (18 Des 2026), semua saran a |
| 40 | Memeriksa kode kejadian terbesar, id rujukan terbesar, dan nama paket di konsol uji dan konsol produksi, serta apakah kejadian di atas K-56 sudah dipakai ruang (usulan 9) | Pemilik proyek | Selesai (18 Des 2026): kedua konsol K-56 dan JR-57, tanpa "Paket variasi 40"; nomor tidak digeser. Sampai semai ketiga berjalan di kedua basis data, jangan membuat kejadian atau rujukan baru di konsol mana pun |
| 41 | Memverifikasi JR-44 sampai JR-57 dan menerbitkan K-41 sampai K-56 di konsol produksi | Peninjau | Masih berjalan sejak rilis v1.3 (17 Des 2026). Syarat agar "Paket variasi 40" kelak bisa dipakai ruang biasa di produksi |
| 42 | Menilai giliran PB-3a (K-57 sampai K-61) | Pemilik proyek | Selesai: "Setuju: PB-3a" (18 Des 2026) |
| 43 | Menilai giliran PB-3b (K-62 sampai K-66) | Pemilik proyek | Selesai: "Setuju: PB-3b" (18 Des 2026) |
| 44 | Menilai giliran PB-3c (K-67 sampai K-71), termasuk peninjauan khusus keselamatan anak di K-71 | Pemilik proyek | Selesai: "Setuju: PB-3c" (18 Des 2026) |
| 45 | Menilai giliran PB-3d (K-72 sampai K-75), giliran terakhir naskah PB-3 | Pemilik proyek | Selesai: "Setuju: PB-3d" (18 Des 2026) |
| 46 | Menilai spesifikasi semai tambahan ketiga (`specs/JS-05-semai-tambahan-3.md`), termasuk D-1 sampai D-5 dan penyesuaian satu uji lama (P-23) | Pemilik proyek | Selesai: "Spesifikasi disetujui: semai tambahan ketiga" (18 Des 2026) |
| 47 | Commit dan push Build semai tambahan ketiga lewat GitHub Desktop, lalu daftar periksa manual AC-12 (`tests/JS-05-semai-tambahan-3-hasil.md`): "Jejak: uji" hijau, K-57 sampai K-75 Siap tinjau, JR-58 sampai JR-73 Belum, dan "Paket variasi 40" berisi 40 kejadian di konsol uji | Pemilik proyek | Selesai: commit `64cbcaa`, "Diterima: semai tambahan ketiga" (18 Des 2026). Permintaan A-20 kini giliran Sesi A |
| 49 | Membawa semai tambahan ketiga ke produksi: Sesi A menulis catatan rilis baru (usulan Sesi B: `v1.4.1`, karena hanya konten tanpa fitur baru, AGENTS 4.5 butir 6; nomor ditetapkan Sesi A) menurut Permintaan A-20, lalu pemilik proyek membalas `Rilis: <nomor>` dan menjalankan "Jejak: produksi" di luar jam pelajaran. Sesudahnya log "Semai bank" harus memuat "Semai tambahan ketiga selesai" | Sesi A, lalu pemilik proyek | Catatan rilis `rilis/v1.4.1.md` ditulis Sesi A dan di-push sebagai commit `56ee592` (18 Des 2026); pemilik proyek membalas `Rilis: v1.4.1` (18 Des 2026, 22.33 WITA). Menunggu "Jejak: produksi" dengan nomor `v1.4.1` dan baris "Semai tambahan ketiga selesai" di log "Semai bank". v1.4 sudah terpasang di produksi (laporan `/api/sehat`, 18 Des 2026) tanpa semai ketiga |
| 48 | Memverifikasi JR-58 sampai JR-73 dan menerbitkan K-57 sampai K-75 di konsol uji, lalu di konsol produksi sesudah "Jejak: produksi" berikutnya | Peninjau | Belum dimulai. Syarat agar "Paket variasi 40" bisa dipakai ruang biasa; di produksi juga perlu butir 41 selesai |

Pesan untuk Sesi C (bagian "Untuk Sesi C") sudah terlaksana: JS-06 Selesai 8 Nov 2026, dan uji `bank-peta` kini berjalan dan lulus (pemeriksaan penutup 10 Nov 2026).

## Cara membalas

- **Semai tambahan ketiga ke produksi (butir 49):** minta Sesi A mengerjakan Permintaan A-20 (catatan rilis baru, usulan `v1.4.1`). Sesudah catatan itu di-push, balas `Rilis: <nomor>` kepada Sesi A dan jalankan "Jejak: produksi" dengan nomor itu. Bila log "Semai bank" memuat "Semai tambahan ketiga ditunda", kirim pesannya ke Sesi B.
- **Semai tambahan ketiga (butir 47):** diterima 18 Des 2026 ("Diterima: semai tambahan ketiga", commit `64cbcaa`). Tidak ada balasan yang ditunggu Sesi B untuk PB-3.
- **Spesifikasi semai tambahan ketiga (butir 46):** disetujui 18 Des 2026 ("Spesifikasi disetujui: semai tambahan ketiga").
- **Hasil pemeriksaan konsol (butir 40):** diterima 18 Des 2026 (kedua konsol K-56 dan JR-57); nomor tidak digeser.
- **Giliran PB-3d:** disetujui 18 Des 2026 ("Setuju: PB-3d").
- **Giliran PB-3c:** disetujui 18 Des 2026 ("Setuju: PB-3c").
- **Giliran PB-3b:** disetujui 18 Des 2026 ("Setuju: PB-3b").
- **Giliran PB-3a:** disetujui 18 Des 2026 ("Setuju: PB-3a").
- **Plan PB-3:** disetujui 18 Des 2026 ("Setuju: PB-3", semua saran a). Catatan lama: sertakan hasil pemeriksaan kedua konsol (usulan 9): kode kejadian terbesar dan id rujukan terbesar di konsol uji dan konsol produksi, dan apakah kejadian di atas K-56 sudah dipakai ruang. Sesudah itu setiap giliran dinilai dengan "Setuju: PB-3a" sampai "Setuju: PB-3d", spesifikasi dengan "Spesifikasi disetujui: semai tambahan ketiga", dan hasil Build dengan "Diterima: semai tambahan ketiga". Permintaan revisi cukup ditulis bebas.
- **Semai tambahan kedua:** selesai 15 Des 2026 ("Diterima: semai tambahan kedua") dan ikut rilis v1.3 (17 Des 2026). Tidak ada balasan yang ditunggu Sesi B untuk PB-2. Bila ada naskah baru, mulai dengan pemeriksaan kode terbesar di kedua konsol (lihat "Catatan untuk JS-05").
- **Spesifikasi semai tambahan kedua:** disetujui 14 Des 2026 (KT-B31 a).
- **Giliran PB-2d:** disetujui 14 Des 2026 ("Setuju: PB-2d").
- **Giliran PB-2c:** disetujui 14 Des 2026 ("Setuju: PB-2c").
- **Giliran PB-2b:** disetujui 14 Des 2026 ("Setuju: PB-2b").
- **Giliran PB-2a:** disetujui 14 Des 2026 ("Setuju: PB-2a").
- **Plan PB-2 (sudah disetujui 13 Des 2026):** balas "Setuju: PB-2" untuk semua saran (a), atau sebutkan nomor usulan dengan pilihan lain, misalnya "Setuju: PB-2, usulan 7b". Sertakan juga hasil pemeriksaan konsol uji untuk usulan 8. Sesudah itu setiap giliran dinilai dengan "Setuju: PB-2a" sampai "Setuju: PB-2d", spesifikasi dengan "Spesifikasi disetujui: semai tambahan kedua", dan hasil Build dengan "Diterima: semai tambahan kedua". Permintaan revisi cukup ditulis bebas.
- **Semai tambahan:** selesai (23 November 2026), jadi tidak ada yang perlu dibalas. Bila Peninjau menemukan masalah isi saat menilai K-17 sampai K-40 di konsol, kirim catatannya ke Sesi B. Perbaikan isi kejadian yang sudah disemai dilakukan di konsol, karena semai tidak pernah menimpa baris yang sudah ada.
- JS-05 sudah Selesai, dan naskah pendukung (20 Nov 2026) tidak membuka gerbang Sesi B. Sesudah commit, pastikan "Jejak: uji" tetap hijau. Bila merah, kirim tangkapan layarnya ke Sesi B.
- Pasangan kalimat refleksi dipilih di Gerbang 2 JS-11 (Sesi A). Revisi `refleksi.md` atau `panduan-guru.md` sebelum itu cukup ditulis bebas ke Sesi B.
- Perbaikan naskah sesudah semai pertama dilakukan di konsol (JS-12), bukan di repositori (Catatan untuk JS-05). Permintaan lain cukup ditulis bebas.
