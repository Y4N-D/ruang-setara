# Hasil uji JS-27b — 13 Desember 2026

Bagian JS-27b (Pilih beberapa dan Kelompokkan, beserta skor sebagian dan status per butir) dari spesifikasi [`JS-27-variasi-jawaban.md`](../specs/JS-27-variasi-jawaban.md), dibangun dan diuji dalam mode ZIP oleh Sesi A di atas keadaan sesudah ZIP JS-27a (13 Des 2026). Mesin agen: Linux dengan dua inti CPU, Chromium 1243 lewat `JEJAK_CHROMIUM`, serta Worker dan D1 lokal. Pembanding ukuran: keadaan JS-27a di mesin yang sama.

JS-27c dan JS-27d tidak dibangun. Berkas `specs/JS-28-mode-solo.md` tidak dibuat atau diubah. Tidak ada deploy, dan tidak ada rujukan yang ditandai terverifikasi (kejadian uji K-903 dan K-904 hanya dimasukkan ke D1 lokal saat uji).

Kriteria bertanda [a], [c], atau [d] saja tidak diperiksa di bagian ini.

| Kriteria | Hasil | Bukti |
|---|---|---|
| AC-2 Skema dan validasi | Lulus | `variasi-jawaban-b.test.ts`: K-903 dan K-904 lolos tanpa temuan; `OPSI_BENAR_BEBERAPA` (1 dan 4 benar), `KELOMPOK_LABEL` (label sama tanpa beda huruf besar dan spasi, satu kelompok kosong), `TEKS_PANJANG` (pilihan 91, pernyataan 71, label 17), `BENTUK_JUMLAH`, `KOLOM_ASING` (label di bentuk lain, `kelompok` di Pilih beberapa, `benar` di Kelompokkan), isian wajib yang hilang, `OPSI_KEMBAR`, dan `PETUNJUK_MENYALIN` |
| AC-3 Skor | Lulus | Tabel Lampiran B untuk 2 dan 3 pilihan benar (termasuk 25 dan 10 untuk 3 benar), Kelompokkan 10 per pernyataan, jawaban asing 0, `langkah1Tepat` hanya pada 40 |
| AC-4 Dialog | Lulus | Uji unit keadaan dialog (membalik pilihan dengan ketuk dan angka, syarat kunci, Kelompokkan penuh dan ringkas, penanda, masa tunggu tampilan baru, butir dari Petunjuk). Ujung ke ujung: HP 731 × 411 dan HP 915 × 356 dengan sentuhan, laptop 1280 × 720 dengan papan ketik (angka, Enter pada pilihan membalik tanpa mengunci, Tab dan Spasi pada tombol kelompok, Enter pada "Kunci jawaban"), masing-masing sampai umpan balik, Langkah 2, dan kartu dampak, untuk kedua bentuk |
| AC-5 Tampilan HP | **Lulus, dengan catatan (Temuan 2)** | Isi sebenarnya (K-903, K-904): 0 px di 731 × 411 dan 610 × 343, juga pada kemunculan pertama dengan arahan. Kelompokkan dengan isi terpanjang (pertanyaan 100, pernyataan 70, label 16): 0 px di ketiga ukuran. Pilih beberapa dengan isi terpanjang (pertanyaan 100, pilihan 90): 0 px di 731 × 411, **2 px** di 640 × 360 dan 610 × 343, sama persis bila kotak centang disembunyikan. "Kunci jawaban" selalu terlihat dan semua target sentuh, termasuk penanda, sedikitnya 44 × 44 px |
| AC-6 Petunjuk | Lulus | Uji unit dan server: Pilih beberapa mengirim `jumlahBenar` tanpa coretan; Kelompokkan memilih satu pernyataan acak berbenih, mengirimnya sebagai `tetap`, mengirimnya ulang saat dialog dibuka lagi, dan server memakai nilainya walau `kunci_1` membawa kelompok lain. Ujung ke ujung di laptop: "Ada 2 jawaban benar." di kotak petunjuk, dan satu pernyataan bertanda "dari Petunjuk" dengan tombol nonaktif |
| AC-7 Arahan dan chip | Lulus | Chip "Langkah 1 dari 2 · Pilih beberapa" dan "· Kelompokkan", arahan pada kemunculan pertama (uji unit JS-27a dan ujung ke ujung) |
| AC-9 Server | Lulus | Uji unit inti ruang: kedua bentuk diacak seperti Pilih satu; `kunci_1` dengan isian bentuk lain, id ganda, id asing, `opsiId` yang bukan id pertama, atau Kelompokkan kurang dari empat diabaikan; Pilih satu menolak `pilihanIds`; jawaban ringkas `1a,1b` dan `1a:0,1b:1,1c:0,1d:0`; `hasil_1` dengan `rincian1` dikirim ulang. Uji server tiga pemain di Worker lokal: poin 40, 20, 0 (Pilih beberapa) dan 40, 40, 30 (Kelompokkan) |
| AC-10 Rekap | Lulus | `baris1` dan "Sebagian benar" di rekap (uji unit dan uji server; rekap 50 dari 50 lolos skema di `sim:beban`); rekap HP menulis setiap butir dengan statusnya (`rekap-731x411.png`) |
| AC-11 Pembahasan layar kelas | Lulus | Uji server: `data_pembahasan` lolos skema; jumlah pemilih per pilihan (Pilih beberapa) dan pemain yang benar per pernyataan dengan `tepat` (Kelompokkan). Ujung ke ujung: catatan persen, "Jawaban: Hak", dan "Tepat semua: 67%" di 1024 × 768 dan 1920 × 1080 |
| AC-12 Statistik | Lulus, dengan catatan | Uji unit `susunStatistik` (persen pemilih, `terlewatTerbanyak`, `keliruTerbanyak`, persen benar per pernyataan dengan `tepat`, `salahTerbanyak`, rata-rata poin) dan uji server (statistik K-903 dan K-904 sesudah ronde tiga pemain). Seperti JS-27a, uji server memakai satu ruang |
| AC-13 Hasil dan CSV | Lulus | Uji unit dan uji server: huruf "A, C" dan teks dipisah " · " (Pilih beberapa), "A=Hak, B=Kewajiban, …" (Kelompokkan), bentuk dan poin di dua kolom terakhir; rincian pemain dengan `baris1`. Ujung ke ujung: rincian pemain di konsol menulis "Sebagian benar · 20 poin", "Sebagian benar · 30 poin", dan status setiap butir; CSV diunduh dari konsol |
| AC-14 Penyunting | Lulus | Ujung ke ujung 1280 × 720: lima tombol bentuk; Kelompokkan mengisi label Hak dan Kewajiban; pindah keluar dengan label yang diubah meminta konfirmasi; kunci kotak centang dengan temuan `OPSI_BENAR_BEBERAPA` langsung; label sama dengan temuan `KELOMPOK_LABEL`; tombol radio kelompok per pernyataan; pratinjau dengan chip bentuk; simpan dan buka lagi |
| AC-15 Beban | Lulus | Bagian "Simulasi beban" |
| AC-16 Ukuran | **Tidak lulus (Temuan 1)** | Layar pemain +1,98 KB (batas 1,5 KB), konsol awal +1,76 KB (batas 1,5 KB), layar kelas +0,12 KB (batas 0,4 KB) |
| AC-17 Perintah resmi | Lulus | Bagian "Perintah yang dijalankan" |
| AC-18 Tangkapan layar | Lulus | Bagian "Tangkapan layar" |
| AC-19 Manual | Lulus (13 Des 2026) | Pemilik proyek: "Jejak: uji" hijau untuk commit `4523af8`, lalu pemeriksaan di HP sungguhan di lingkungan uji berhasil untuk Pilih beberapa dan Kelompokkan (iQOO 15R, Google Chrome); `Diterima: JS-27` |
| AC-20 Dokumen | Lulus | PRD (JFR-16, 21, 50; 8.3–8.5; 21), Architecture (5.1, 5.4, 6.2–6.4, 8.3–8.5, 10.7, 10.8), Design System (dialog, layar kelas, konsol), AGENTS (versi 0.13), `PLAN.md`, status dan Catatan Build spesifikasi |

## Perintah yang dijalankan dan hasilnya

| Perintah | Hasil |
|---|---|
| `content:check:jejak` | Lulus, 13 berkas, 398 uji |
| `test:jejak` | Lulus, 97 berkas, 1.561 uji (27 uji baru di `__tests__/inti/variasi-jawaban-b.test.ts`, dan satu uji teks JS-27b di `kerangka.test.ts`) |
| `test:jejak:server` | Lulus, 17 berkas, 82 uji (2 uji baru di `variasi-jawaban-b.uji-server.ts`) |
| `build:jejak` tiga kali, lalu `anggaran.mjs` | Lulus untuk batas Architecture 11.3; lihat Temuan 1 untuk batas JS-27b |
| `tsc --noEmit` | Lulus |
| ESLint `app/`, `server/`, `scripts/`, dan `e2e/` Jejak, `--max-warnings 0` | Lulus, 0 masalah |
| `test:e2e:jejak` | Lulus, 79 dari 79 uji di 21 berkas dalam satu run penuh (28,2 menit), termasuk 2 uji baru di `variasi-jawaban-b.uji.ts` |
| `build:pages` | Lulus, 178 berkas identik byte dengan build sebelum JS-27 |
| `sim:beban --variasi` | Lulus (bagian "Simulasi beban") |

## Simulasi beban

Satu ruang "Uji variasi" (K-901 sampai K-904 dan 9 kejadian Paket inti) dengan 50 bot selama 120 detik di server lokal.

| Ukuran | Run 1 (tanpa tunda) | Run 2 (tunda 80 ms + jitter 40 ms) |
|---|---|---|
| Bot yang menerima `selesai` dan rekapnya lolos skema | 50 dari 50 | 50 dari 50 |
| Sambungan putus tak terduga, pesan ditolak server | 0, 0 | 0, 0 |
| Jawaban Langkah 1 per bentuk (Pilih satu; Dua pilihan; Pilih kalimat; Pilih beberapa; Kelompokkan) | 52; 31; 35; 32; 32 | 84; 33; 28; 27; 24 |
| Petunjuk dipakai | 7 | 11 |
| Lalu lintas turun per pemain per 15 menit (lobi; menjelajah) | 2,71 MB; 2,74 MB | 2,72 MB; 2,41 MB |
| Gerak dikoreksi | 0 | 0 |
| Waktu pulang-pergi p95 | 19 ms | 370 ms |

Bot `--variasi` kini menjawab Pilih beberapa dengan pilihan acak yang tidak kosong dan Kelompokkan dengan kelompok acak (memakai nilai Petunjuk untuk pernyataan yang dikunci). Dengan empat kejadian bentuk baru, cara JS-27a (kejadian terdekat, lalu kejadian bentuk baru yang pernah terlihat) hanya menghasilkan 14 sampai 22 jawaban per bentuk. Karena itu setiap bot kini diberi tahu letak satu kejadian bentuk baru sejak awal (bergiliran menurut nomor bot, dari API uji lokal), lalu satu lagi sesudah menjawabnya, dan kejadian yang paling sedikit dijawab didahulukan. Percobaan memberi tahu dua kejadian sekaligus membuat bot berkumpul dan lalu lintas menjelajah naik ke 4,0 MB, jadi tidak dipakai. Penolakan nama `NAMA_DIPAKAI` (2 dan 3) terjadi saat beberapa bot memilih saran nama yang sama bersamaan, seperti di laporan sebelumnya.

## Anggaran ukuran

Gzip level 9 per berkas (zlib Node), tiga build berurutan, dibandingkan dengan build keadaan JS-27a. Sejak JS-27b, bagian bersama yang dulu bernama `protokol-*.js` dan `protokol-*.css` diberi nama `PenandaServer-*.js` dan `PenandaServer-*.css` oleh Vite (nama diambil otomatis dari salah satu modulnya); isinya tetap kode bersama layar pemain dan konsol.

| Berkas | JS-27a | JS-27b | Selisih |
|---|---|---|---|
| `pemain.js` | 61.136 B | 62.639 sampai 62.641 B | +1.503 sampai +1.505 B |
| JS bersama (`protokol.js`, kini `PenandaServer.js`) | 80.377 B | 80.704 B | +327 B |
| CSS bersama (`protokol.css`, kini `PenandaServer.css`) | 7.297 B | 7.494 B | +197 B |
| `admin.js` | 49.814 B | 51.072 sampai 51.074 B | +1.258 sampai +1.260 B |
| `admin.css` | 6.075 B | 6.094 B | +19 B |
| `LayarKelas.js` | 11.783 B | 11.905 sampai 11.906 B | +122 sampai +123 B |

- Layar pemain: +2.029 B = **1,98 KB** (batas 1,5 KB; Temuan 1).
- Konsol awal: +1.803 B = **1,76 KB** (batas 1,5 KB; Temuan 1).
- Layar kelas: +123 B = **0,12 KB** (batas 0,4 KB).

`anggaran.mjs`: kode layar pemain 145,47 → 147,45 KB (batas 200 KB), kode konsol admin 140,20 → 141,96 KB (batas 350 KB).

## Tangkapan layar

Di `docs/jejak-setara/tests/JS-27b/`:

- HP 731 × 411: `beberapa-situasi`, `beberapa-pilihan`, `beberapa-umpan`, `kelompok-pilihan`, `kelompok-penanda`, `kelompok-umpan`, dan `rekap`;
- HP 610 × 343 (dunia): `beberapa-pilihan`, `beberapa-umpan`, `kelompok-pilihan`, dan `kelompok-umpan`;
- isi terpanjang di 640 × 360 dan 610 × 343: `beberapa-panjang-pilihan` dan `kelompok-panjang-pilihan`;
- laptop 1280 × 720: `beberapa-petunjuk`, `beberapa-umpan`, `kelompok-petunjuk`, dan `kelompok-umpan`;
- layar kelas 1024 × 768 dan 1920 × 1080: `kelas-pembahasan-beberapa` dan `kelas-pembahasan-kelompok`;
- konsol 1280 × 720: `konsol-penyunting-beberapa`, `konsol-penyunting-kelompok`, `konsol-penyunting-kelompok-temuan`, dan `konsol-rincian`.

## Temuan

1. **Ukuran: layar pemain naik 1,98 KB dan konsol awal 1,76 KB, di atas batas JS-27b 1,5 KB.**
   - Kenaikan terbesar ada di dialog (kotak centang, baris dan layar per pernyataan Kelompokkan, penanda, status per butir), keadaan dialog, pratinjau (penilaian kedua bentuk), teks yang ditetapkan spesifikasi, penyunting, dan statistik. CSS baru sudah dirapatkan.
   - Saya mencoba memuat layar pratinjau secara terpisah (hanya di bingkai konsol). Layar pemain turun ke +1,71 KB, tetapi konsol naik ke +1,82 KB, karena kode dialog pindah ke bagian bersama yang juga dimuat konsol, jadi cara itu tidak dipakai.
   - Total tetap jauh di bawah batas Architecture 11.3: layar pemain 147,45 KB dari 200 KB, konsol 141,96 KB dari 350 KB. Waktu muat di HP lambat bertambah kira-kira sepersekian detik.
   - Pilihan: (a, saran) terima kelebihan JS-27b (0,48 KB layar pemain, 0,26 KB konsol), dan batas JS-27c dan JS-27d tetap; (b) terima, lalu kurangi batas JS-27c sebanyak kelebihan ini agar jumlah keempat bagian tetap; (c) Plan berikutnya memecah dialog bentuk baru menjadi bagian yang dimuat saat kejadian berbentuk baru pertama dibuka.
2. **Pilih beberapa dengan isi terpanjang perlu digulir 2 px di HP 640 × 360 dan 610 × 343.** Gulir yang sama terjadi bila kotak centang disembunyikan (tata letak Pilih satu), jadi asalnya dari batas panjang pertanyaan dan pilihan, bukan dari bentuk baru. "Kunci jawaban" tetap terlihat. Isi sebenarnya tidak perlu digulir. Pilihan: (a, saran) terima; (b) catat sebagai batas naskah di Permintaan Sesi B.
3. **Kode uji lama yang disesuaikan.** Dua baris uji lama (`inti-akhir-ronde.test.ts` dan `inti-kelas.test.ts`) diubah dari `opsi[0].benar` menjadi `opsi[0].benar === true`, hanya agar lolos pemeriksaan tipe sesudah Kelompokkan masuk ke tipe isi (Catatan Build JS-27b butir 2); perilakunya tidak berubah. Jumlah kode temuan menjadi 31 di dua uji JS-05 dan JS-12, dan uji konsol JS-27a kini mengharapkan lima tombol bentuk.
4. **Temuan JS-27a 1 sampai 3 masih menunggu keputusan** (Pilih kalimat 26 px, ukuran konsol JS-27a, dan teks pengacakan di pratinjau dan statistik untuk Dua pilihan dan Pilih kalimat).

## Keputusan: Lulus dengan catatan

Semua kriteria bagian b yang bisa diuji agen lulus, kecuali AC-16 (Temuan 1) dan AC-5 untuk Pilih beberapa terpanjang (Temuan 2), yang perlu diputuskan pemilik proyek. AC-19 diperiksa pemilik proyek di HP sungguhan sesudah "Jejak: uji" hijau.

**Keputusan pemilik proyek (13 Des 2026):** `Diterima: JS-27a, JS-27b, JS-27c`, semua temuan yang punya pilihan memakai saran (a). Temuan 1 dan 2 diterima apa adanya; batas ukuran JS-27c dan JS-27d tetap.
