# Hasil uji JS-27d — 13 Desember 2026

Bagian JS-27d (Susun kata) dan Tambahan T-1 (teks urutan pilihan) dari spesifikasi [`JS-27-variasi-jawaban.md`](../specs/JS-27-variasi-jawaban.md), dibangun dan diuji dalam mode ZIP oleh Sesi A di atas keadaan sesudah ZIP "JS-27 T-1 disetujui" (13 Des 2026). Mesin agen: Linux dengan dua inti CPU, Chromium 1243 lewat `JEJAK_CHROMIUM`, serta Worker dan D1 lokal. Pembanding ukuran: keadaan JS-27c di mesin yang sama.

Berkas `specs/JS-28-mode-solo.md` tidak dibuat atau diubah. Tidak ada deploy, dan tidak ada rujukan yang ditandai terverifikasi (kejadian uji K-907 hanya dimasukkan ke D1 lokal saat uji; uji server memverifikasi rujukan di D1 lokal saja, seperti bagian sebelumnya).

| Kriteria | Hasil | Bukti |
|---|---|---|
| AC-2 Skema dan validasi | Lulus | `variasi-jawaban-d.test.ts`: K-907 dan contoh Lampiran A lolos tanpa temuan; skema mengembalikan data yang sama; `TEKS_PANJANG` (kepingan 16 dan 15 sah, awalan 31), awalan boleh tidak ada, `BENTUK_JUMLAH` (3 dan 7 kepingan, 0 dan 4 susunan; 6 kepingan sah), `KOLOM_ASING` (`opsi` dan `kanan` di Susun kata, `awalan` di Pilih satu), `BENTUK` (umpan balik dan susunan hilang), `OPSI_KEMBAR`, `OPSI_ID`, `SUSUNAN_SALAH` (kepingan kurang, ganda, id asing, susunan kembar; letak `langkah1.susunan`), `PETUNJUK_MENYALIN` terhadap kalimat susunan pertama |
| AC-3 Skor | Lulus | Lampiran B: sama dengan susunan benar pertama atau kedua = 40, selain itu 0 (termasuk jawaban kurang dan kosong); `langkah1Tepat` hanya pada 40 |
| AC-4 Dialog | Lulus | Uji unit keadaan dialog: kepingan masuk ke akhir kalimat, kepingan yang dikembalikan kembali ke tempat semula dan kepingan sesudahnya maju, angka menurut urutan tampil, syarat kunci semua kepingan, awalan dari `awalan1`. Ujung ke ujung: HP 731 × 411 dan HP 915 × 356 dengan sentuhan, laptop 1280 × 720 dengan papan ketik (angka dan Enter menempatkan atau mengembalikan kepingan; fokus mengikuti kepingan yang pindah), masing-masing sampai umpan balik, Langkah 2, dan kartu dampak |
| AC-5 Tampilan HP | Lulus | Isi terpanjang (pertanyaan 100, awalan 30, enam kepingan 15 karakter): **0 px** di 731 × 411, 640 × 360, dan 610 × 343, sebelum dan sesudah semua kepingan ditempatkan. K-907: 0 px di 731 × 411, dan 0 px di 610 × 343 pada kemunculan pertama dengan baris arahan. "Kunci jawaban" terlihat dan semua target sedikitnya 44 × 44 px |
| AC-6 Petunjuk | Lulus | Uji unit dan server: `pilihCoretan` = `1a:1`, `tetap` dengan nilai 1, dikirim ulang saat dialog dibuka lagi, dan kepingan itu dinilai di awal walau dikirim di belakang. Ujung ke ujung di laptop: kepingan yang sudah ditempatkan kembali ke bawah, kepingan pertama di awal kalimat dengan "dari Petunjuk" dan `aria-disabled` |
| AC-7 Arahan dan chip | Lulus | Chip "Langkah 1 dari 2 · Susun kata", arahan "Ketuk kepingan sesuai urutan kalimat. Ketuk lagi untuk mengembalikannya." pada kemunculan pertama (ujung ke ujung), teks persis seperti tabel (`kerangka.test.ts`) |
| AC-9 Server | Lulus | Uji unit inti ruang: kepingan diacak per pemain; empat kepingan memakai urutan dan id yang sama dengan Pilih satu; lima atau enam kepingan mengambil id ke-8 dan ke-9 (9 id berbeda); `urutan_opsi_json` menurut urutan tampil; `kejadian_terbuka` dengan `awalan1`; `kunci_1` dengan kepingan kurang, ganda, asing, `opsiId` yang bukan pertama, atau isian bentuk lain diabaikan; `rincian1` per posisi dengan id milik pemain dan susunan terdekat; `hasil_1` dikirim ulang. Uji server tiga pemain di Worker lokal: 40 (susunan pertama), 40 (susunan kedua), 0 |
| AC-10 Rekap | Lulus | `baris1` (uji unit dan uji server: satu baris bila benar, dua bila keliru; rekap 50 dari 50 lolos skema di `sim:beban`); rekap HP menulis "Susunanmu: …" dan "Susunan yang tepat: …" (`rekap-731x411.png`) |
| AC-11 Pembahasan layar kelas | Lulus | Uji server: `data_pembahasan` lolos skema dengan kepingan menurut susunan benar pertama (`jumlah` 0) dan `awalan1`. Ujung ke ujung: kalimat "Wayan tetap bisa belajar di sekolah dan membantu orang tuanya", tanpa catatan persen, dan "Tepat semua: 67%" di 1024 × 768 dan 1920 × 1080 |
| AC-12 Statistik | Lulus, dengan catatan | Uji unit `susunStatistik` (benar per kepingan menurut susunan terdekat, `susunanKeliru`, rata-rata poin, tanpa `salahTerbanyak`) dan uji server (statistik K-907 sesudah ronde tiga pemain: dijawab 3, benar 2, "Susunan keliru terbanyak"). Ujung ke ujung (jawaban API tiruan dari `susunStatistik`): baris "Susunan keliru terbanyak: …". Seperti bagian sebelumnya, uji server memakai satu ruang |
| AC-13 Hasil dan CSV | Lulus | Uji unit dan uji server: "Langkah 1: huruf" berisi lima huruf kepingan menurut urutan pemain, "Langkah 1: pilihan" berisi kalimat pemain dengan awalan, jawaban tepat berisi kalimat susunan terdekat, dan "Susun kata" serta poin di dua kolom terakhir; rincian pemain dengan `baris1`. Ujung ke ujung: rincian pemain di konsol menulis "Susunanmu" dan "Susunan yang tepat"; CSV diunduh dari konsol |
| AC-14 Penyunting | Lulus | Ujung ke ujung 1280 × 720: delapan tombol bentuk; Susun kata dengan "Awalan (boleh kosong)", "Kepingan A–F", "Hapus" (nonaktif di 4), "Tambah kepingan" (nonaktif di 6), "Susunan benar {n}" dengan kalimat yang tersusun dan tombol kepingan (nonaktif sesudah dipakai), "Ulangi susunan ini", "Tambah susunan lain" (nonaktif di 3), "Hapus susunan", "Umpan balik bila benar" dan "… bila keliru"; susunan kosong menjadi temuan `SUSUNAN_SALAH` langsung dan menonaktifkan Simpan; batas 15 karakter; kepingan berisi meminta konfirmasi saat pindah bentuk; pratinjau dengan chip; simpan dan buka lagi. Uji unit untuk pindah bentuk dan semua tombol penyunting |
| AC-15 Beban | Lulus, dengan catatan (Temuan 2) | Bagian "Simulasi beban" |
| AC-16 Ukuran | **Tidak lulus untuk konsol (Temuan 1)** | Layar pemain +0,96 KB (batas 1,0 KB), konsol awal **+2,55 KB** (batas 1,2 KB), layar kelas +0,11 KB (batas 0,2 KB) |
| AC-17 Perintah resmi | Lulus | Bagian "Perintah yang dijalankan" |
| AC-18 Tangkapan layar | Lulus | Bagian "Tangkapan layar" |
| AC-19 Manual | Lulus (13 Des 2026) | Pemilik proyek: "Jejak: uji" hijau untuk commit `4523af8`, lalu pemeriksaan di HP sungguhan di lingkungan uji berhasil untuk Susun kata dan pita T-1 di pratinjau penyunting konsol (iQOO 15R, Google Chrome); `Diterima: JS-27` |
| AC-20 Dokumen | Lulus | PRD (JFR-16, 21, 50; 8.3–8.5; 21), Architecture (5.1, 5.4, 6.2–6.4, 8.3–8.5, 10.7, 17), Design System (dialog, layar kelas, dan konsol), AGENTS (baris versi 0.13), `PLAN.md`, status dan Catatan Build spesifikasi, serta [`rilis/v1.3.md`](../rilis/v1.3.md) (templat 12.4: ketujuh bentuk, tambahan protokol 2, tanpa migrasi D1, cara kembali ke v1.2) |
| AC-21 Teks urutan pilihan (T-1) | Lulus | Ujung ke ujung: pratinjau K-901 dan K-902 menampilkan "Pratinjau. Di ronde, urutan pilihan sama dengan di sini.", K-903 dan K-907 tetap teks lama, dan pita berganti saat bentuk K-901 diubah ke Pilih satu lalu kembali ke Dua pilihan (`konsol-pratinjau-pita-dua-1280x720.png`). Statistik K-901 dan K-902 menampilkan "Huruf mengikuti urutan asli di bank kejadian. Bentuk ini tidak diacak, jadi pemain melihat urutan yang sama."; K-903, K-907, dan Pilih satu tetap teks lama. Uji unit `urutanTetap` untuk ketujuh bentuk dan bentuk kosong; `kerangka.test.ts` memeriksa kedua kunci terhadap tabel T-1 |

## Perintah yang dijalankan dan hasilnya

| Perintah | Hasil |
|---|---|
| `content:check:jejak` | Lulus, 13 berkas, 401 uji |
| `test:jejak` | Lulus, 99 berkas, 1.617 uji (24 uji baru di `__tests__/inti/variasi-jawaban-d.test.ts`, dua uji teks JS-27d dan T-1 di `kerangka.test.ts`, dan satu contoh kode temuan baru di `bank-aturan.test.ts`) |
| `test:jejak:server` | Lulus, 19 berkas, 86 uji (2 uji baru di `variasi-jawaban-d.uji-server.ts`) |
| `build:jejak` tiga kali, lalu `anggaran.mjs` | Lulus untuk batas Architecture 11.3; lihat Temuan 1 untuk batas JS-27d |
| `build:pages` | Lulus, 178 berkas identik byte dengan build sebelum JS-27 |
| `tsc --noEmit` | Lulus |
| ESLint `app/`, `server/`, `scripts/`, `e2e/`, dan `web/` Jejak, `--max-warnings 0` | Lulus, 0 masalah |
| `test:e2e:jejak` | Lulus, **84 dari 84** uji di 23 berkas dalam satu run penuh (31,1 menit), termasuk 3 uji baru di `variasi-jawaban-d.uji.ts` |
| `sim:beban --variasi` | Lulus, dengan catatan (bagian "Simulasi beban", Temuan 2) |

## Simulasi beban

Satu ruang "Uji variasi" (K-901 sampai K-907 dan 9 kejadian Paket inti, 16 kejadian) dengan 50 bot selama 120 detik di server lokal. Run 1 dan Run 2 adalah run resmi dengan kode akhir.

| Ukuran | Run 1 (tanpa tunda) | Run 2 (tunda 80 ms + jitter 40 ms) |
|---|---|---|
| Bot yang menerima `selesai` dan rekapnya lolos skema | 50 dari 50 | 50 dari 50 |
| Sambungan putus tak terduga, pesan ditolak server | 0, 0 | 0, 0 |
| Jawaban Langkah 1 per bentuk (Pilih satu; Dua pilihan; Pilih kalimat; Pilih beberapa; Kelompokkan; Urutkan; Pasangkan; Susun kata) | 26; 30; 29; 38; 22; 34; 28; 22 | 27; 45; 43; 22; 24; 37; 39; 21 |
| Lalu lintas turun per pemain per 15 menit (lobi; menjelajah) | 2,82 MB; 2,80 MB | 2,96 MB; 2,78 MB |
| Gerak dikoreksi | 0 | 0 |
| Waktu pulang-pergi p95 | 23 ms | 371 ms |

Bot `--variasi` menjawab Susun kata seperti Urutkan: semua kepingan dalam urutan acak, dengan kepingan dari Petunjuk di awal. Run tanpa tunda sebelumnya dengan kode yang sama menghasilkan lalu lintas menjelajah 2,86, 3,28, dan 3,08 MB (Temuan 2). Satu percobaan antrean bot tiga kejadian (bukan dua) dicoba lalu dikembalikan, karena tidak membuat Pilih satu lebih sering dijawab. Penolakan nama `NAMA_DIPAKAI` (6 dan 2) terjadi saat beberapa bot memilih saran nama yang sama bersamaan, seperti di laporan sebelumnya.

## Anggaran ukuran

Gzip level 9 per berkas (zlib Python), tiga build berurutan, dibandingkan dengan build keadaan JS-27c.

| Berkas | JS-27c | JS-27d | Selisih |
|---|---|---|---|
| `pemain.js` | 64.162 sampai 64.163 B | 63.662 sampai 63.665 B | −497 sampai −501 B |
| JS bersama (`PenandaServer.js`, kini `preload-helper.js`) | 81.384 B | 82.666 B | +1.282 B |
| CSS bersama | 7.720 B | 7.921 B | +201 B |
| `admin.js` | 52.403 sampai 52.404 B | 53.433 B | +1.029 sampai +1.030 B |
| `admin.css` | 6.094 B | 6.193 B | +99 B |
| `LayarKelas.js` | 11.924 B | 12.038 sampai 12.039 B | +114 sampai +115 B |
| `LayarPratinjau.js` (baru, dimuat dinamis) | — | 2.008 sampai 2.009 B | tidak dihitung |
| `PenyuntingSusun.js` (baru, dimuat dinamis) | — | 1.259 B | tidak dihitung |

- Layar pemain: +982 sampai +987 B = **0,96 KB** (batas 1,0 KB).
- Konsol awal: +2.611 sampai +2.612 B = **2,55 KB** (batas 1,2 KB; Temuan 1).
- Layar kelas: +115 B = **0,11 KB** (batas 0,2 KB).

`anggaran.mjs`: kode layar pemain 149,83 → 150,28 KB (batas 200 KB), kode konsol admin 144,14 → 146,21 KB (batas 350 KB).

Untuk menekan ukuran, layar pratinjau penyunting (`?pratinjau=1`) kini dimuat dinamis, sehingga HP pemain tidak mengunduhnya (sebelumnya layar pemain naik 1,50 KB), dan isian Susun kata di penyunting juga dimuat dinamis (Catatan Build JS-27d butir 16). Pemuat dinamis Vite yang kini dipakai halaman pemain ikut masuk ke JS bersama.

## Tangkapan layar

Di `docs/jejak-setara/tests/JS-27d/`:

- HP 731 × 411: `susun-situasi`, `susun-pilihan`, `susun-umpan`, dan `rekap`;
- HP 610 × 343 (dunia): `susun-pilihan` dan `susun-umpan`;
- isi terpanjang di 731 × 411, 640 × 360, dan 610 × 343: `susun-panjang-pilihan` (semua kepingan di kalimat);
- laptop 1280 × 720: `susun-petunjuk` dan `susun-umpan`;
- layar kelas 1024 × 768 dan 1920 × 1080: `kelas-pembahasan-susun`;
- konsol 1280 × 720: `konsol-penyunting-susun`, `konsol-penyunting-susun-temuan`, `konsol-rincian`, `konsol-statistik-susun`, serta untuk T-1 `konsol-pratinjau-pita-dua` dan `konsol-statistik-huruf-dua`.

## Temuan

1. **Ukuran: konsol awal naik 2,55 KB, di atas batas JS-27d 1,2 KB.**
   - Kenaikan terbesar: validasi Susun kata di `konten/skema.ts` dan `konten/periksa.ts`, 15 teks konsol yang ditetapkan spesifikasi, pindah bentuk di penyunting, statistik, serta kode bersama yang juga dipakai layar pemain (penilaian, protokol, teks, dan pemuat dinamis Vite).
   - Sudah dikurangi: isian Susun kata di penyunting dimuat dinamis (−0,5 KB). Layar pemain (+0,96 KB) dan layar kelas (+0,11 KB) di bawah batas.
   - Total tetap jauh di bawah batas Architecture 11.3: konsol 146,21 KB dari 350 KB.
   - Pilihan: (a, saran) terima kelebihan 1,35 KB untuk v1.3; (b) Plan kecil terpisah: penyunting kejadian (halaman sunting, pratinjau, validasi langsung) dimuat dinamis seperti layar kelas. Perkiraan konsol awal turun sekitar 12 KB, tetapi membuka penyunting pertama kali menunggu sebentar, dan beberapa berkas konsol lama ikut berubah.
2. **Lalu lintas `sim:beban` sesekali di atas 3 MB per pemain per 15 menit.**
   - Kedua run resmi lulus (menjelajah 2,80 dan 2,78 MB). Run tanpa tunda lain dengan kode yang sama memberi 2,86, 3,08, dan 3,28 MB. JS-27c memberi 2,92 MB.
   - Hampir semua lalu lintas adalah pesan `dunia` (posisi pemain lain), yang jumlahnya bergantung pada seberapa sering bot berjalan berdekatan. JS-27d tidak mengubah pesan `dunia`; pesan Susun kata hanya terkirim saat dialog dibuka dan dijawab.
   - Pilihan: (a, saran) catat saja; angka ini sudah dekat batas sejak bagian sebelumnya, dan periksa lagi di uji beban berikutnya; (b) Plan kecil terpisah untuk membuat bot `sim:beban` berjalan lebih tersebar, agar angkanya lebih stabil.
3. **"Susunan yang tepat" memakai susunan benar terdekat, bukan selalu susunan pertama.**
   - Tabel P-31 menulis "Susunan yang tepat: … (susunan benar pertama)", sedangkan P-42 meminta `rincian1` berisi susunan benar terdekat. Dialog hanya menerima `rincian1`, jadi dialog, rekap, rincian pemain, dan CSV memakai susunan terdekat (posisi sama terbanyak; seri: yang pertama).
   - Untuk kejadian dengan satu susunan, keduanya sama. Untuk dua atau tiga susunan, siswa melihat susunan benar yang paling mirip dengan jawabannya. Pembahasan layar kelas tetap memakai susunan pertama (P-37).
   - Pilihan: (a, saran) pertahankan susunan terdekat; (b) selalu susunan pertama, dengan isian tambahan di `hasil_1` dan rekap.
4. **Kode uji lama yang disesuaikan.** Uji JS-27a yang memeriksa bahwa Susun kata belum diterima kini memeriksa Susun kata tanpa kepingan (tiga baris di `variasi-jawaban.test.ts`); jumlah kode temuan menjadi 34 di dua uji JS-05 dan JS-12; uji konsol JS-27a sampai JS-27c kini mengharapkan delapan tombol bentuk; uji teks lama menghitung dua kunci T-1 sebagai teks JS-27; dan banyak uji lama menulis `opsi!` karena `opsi` Langkah 1 kini boleh tidak ada (Susun kata).

## Keputusan: Lulus dengan catatan

Semua kriteria bagian d dan T-1 yang bisa diuji agen lulus, kecuali AC-16 untuk konsol (Temuan 1), yang perlu diputuskan pemilik proyek bersama Temuan 2 dan 3. AC-19 diperiksa pemilik proyek di HP sungguhan sesudah "Jejak: uji" hijau.

**Keputusan pemilik proyek (13 Des 2026):** `Diterima: JS-27d`, semua temuan yang punya pilihan memakai saran (a). Temuan 1 diterima (konsol awal +2,55 KB, kelebihan 1,35 KB dari batas JS-27d), Temuan 2 dicatat (lalu lintas `sim:beban` diperiksa lagi di uji beban berikutnya), Temuan 3 dipertahankan ("Susunan yang tepat" memakai susunan benar terdekat), dan Temuan 4 hanya catatan.
