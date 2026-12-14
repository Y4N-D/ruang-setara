# Hasil uji JS-27c — 13 Desember 2026

Bagian JS-27c (Urutkan dan Pasangkan) dari spesifikasi [`JS-27-variasi-jawaban.md`](../specs/JS-27-variasi-jawaban.md), dibangun dan diuji dalam mode ZIP oleh Sesi A di atas keadaan sesudah ZIP JS-27b (13 Des 2026). Mesin agen: Linux dengan dua inti CPU, Chromium 1243 lewat `JEJAK_CHROMIUM`, serta Worker dan D1 lokal. Pembanding ukuran: keadaan JS-27b di mesin yang sama.

JS-27d (Susun kata) tidak dibangun. Berkas `specs/JS-28-mode-solo.md` tidak dibuat atau diubah. Tidak ada deploy, dan tidak ada rujukan yang ditandai terverifikasi (kejadian uji K-905 dan K-906 hanya dimasukkan ke D1 lokal saat uji).

Kriteria bertanda [a], [b], atau [d] saja tidak diperiksa di bagian ini.

| Kriteria | Hasil | Bukti |
|---|---|---|
| AC-2 Skema dan validasi | Lulus | `variasi-jawaban-c.test.ts`: K-905 dan K-906 lolos tanpa temuan; Urutkan `TEKS_PANJANG` (56, dan 55 sah), `BENTUK_JUMLAH`, `KOLOM_ASING` (`benar`, `pasangan`, `kanan`), `OPSI_KEMBAR`, `OPSI_ID`; Pasangkan `PASANGAN_SALAH` (pasangan ganda dan pasangan hilang), `FORMAT` (pasangan `1x`), `TEKS_PANJANG` (kiri 51, kanan 41), `BENTUK_JUMLAH` (3 butir kanan, 4 butir kiri), `BENTUK` (butir kanan hilang), `OPSI_ID` butir kanan, `OPSI_KEMBAR` butir kanan, `KOLOM_ASING` (`benar`); peringatan `KATA_SAMA` hanya untuk kata ≥ 5 huruf di butir kiri dan pasangannya, tanpa beda huruf besar |
| AC-3 Skor | Lulus | Tabel Lampiran B: Urutkan 1-2-3-4 = 40, 2-1-3-4 = 30, 1-3-2-4 = 30, 2-3-4-1 = 20, 4-3-2-1 = 0 (ditambah 1-2-4-3 = 30 dan 3-4-1-2 = 10); Pasangkan 3, 2, 1, 0 pasangan benar = 40, 25, 10, 0; `langkah1Tepat` hanya pada 40 |
| AC-4 Dialog | Lulus | Uji unit keadaan dialog: nomor berikutnya, lepas nomor dengan nomor lebih besar turun, angka 1–4, syarat kunci empat langkah; pilih butir kiri lalu kanan, butir kanan pindah pasangan, lepas pasangan, syarat kunci tiga pasangan, angka tidak berlaku. Ujung ke ujung: HP 731 × 411 dan HP 915 × 356 dengan sentuhan (nama pembaca layar "{teks}, nomor 2", "belum bernomor", dan "A. {teks}, berpasangan dengan 3"; garis dan label "→ n" dan "A ←"), laptop 1280 × 720 dengan papan ketik (angka dan Enter pada langkah memberi atau melepas nomor; Enter dan Spasi pada butir kiri dan kanan), masing-masing sampai umpan balik, Langkah 2, dan kartu dampak |
| AC-5 Tampilan HP | **Lulus sebagian (Temuan 1)** | "Kunci jawaban" selalu terlihat dan semua target sentuh sedikitnya 44 × 44 px di ketiga ukuran. Urutkan dengan isi terpanjang (pertanyaan 100, langkah 55, keempat nomor terisi): 0 px di 731 × 411, **29 px** di 640 × 360 dan 610 × 343 (batas 32). Pasangkan dengan isi terpanjang (pertanyaan 100, kiri 50, kanan 40, ketiga pasangan terisi): 0 px di 731 × 411, **54 px** di 640 × 360 dan 610 × 343 (batas 16). Isi sebenarnya (K-905, K-906): 0 px di 731 × 411; di 610 × 343 pada kemunculan pertama dengan baris arahan, Urutkan 35 px dan Pasangkan 46 px |
| AC-6 Petunjuk | Lulus | Uji unit dan server: Urutkan menyimpan `1a:1`, mengirim `tetap` dengan nilai 1, mengirimnya ulang saat dialog dibuka lagi, dan menilai dengan langkah itu di nomor 1 walau dikirim di urutan lain; Pasangkan mencoret butir kanan tanpa pasangan, dan `kunci_1` yang memakainya ditolak. Ujung ke ujung di laptop: nomor lama dilepas, langkah pertama bernomor 1 dengan "dari Petunjuk" dan nonaktif; butir kanan dicoret ("…, dicoret Petunjuk") dan pasangan yang memakainya dilepas |
| AC-7 Arahan dan chip | Lulus | Chip "Langkah 1 dari 2 · Urutkan" dan "· Pasangkan", arahan pada kemunculan pertama (ujung ke ujung) |
| AC-9 Server | Lulus | Uji unit inti ruang: Urutkan diacak dan ber-id sama dengan Pilih satu; Pasangkan memakai tujuh id lama lalu tiga id tambahan (10 id berbeda), kedua kolom diacak, `urutan_opsi_json` dengan `langkah1Kanan`; `kunci_1` dengan langkah kurang, id ganda, id asing, `opsiId` yang bukan id pertama, isian bentuk lain, atau butir kanan ganda diabaikan; Pilih satu menolak `pasanganIsi`; jawaban ringkas `1b,1a,1c,1d` dan `1a:1e,1b:1h,1c:1g`; `rincian1` dengan id milik pemain; `hasil_1` dikirim ulang. Uji server tiga pemain di Worker lokal: poin 40, 30, 0 (Urutkan) dan 40, 25, 0 (Pasangkan) |
| AC-10 Rekap | Lulus | `baris1` di rekap (uji unit dan uji server; rekap 50 dari 50 lolos skema di `sim:beban`); rekap HP menulis "Urutan yang tepat" dengan "1. {langkah}: Kamu: ke-2" dan "{kiri} → {pasangan benar}. Kamu: {pilihanmu}" (`rekap-731x411.png`) |
| AC-11 Pembahasan layar kelas | Lulus | Uji server: `data_pembahasan` lolos skema; pemain yang benar per langkah dengan "Langkah ke-{n}" dan per butir kiri dengan teks pasangannya, ditambah `kanan1`. Ujung ke ujung: catatan persen, "Jawaban: Langkah ke-1", "Jawaban: Hak beribadah tanpa gangguan", dan "Tepat semua: 67%" di 1024 × 768 dan 1920 × 1080 |
| AC-12 Statistik | Lulus, dengan catatan | Uji unit `susunStatistik` (persen benar per langkah dan butir kiri dengan `tepat`, `salahTerbanyak`, rata-rata poin) dan uji server (statistik K-905 dan K-906 sesudah ronde tiga pemain). Seperti JS-27a dan JS-27b, uji server memakai satu ruang |
| AC-13 Hasil dan CSV | Lulus | Uji unit dan uji server: Urutkan "C, A, B, D" (urutan pemain) dengan teks menurut urutan itu, Pasangkan "A-2, B-1, C-4" dengan "{kiri} = {kanan}", bentuk dan poin di dua kolom terakhir; rincian pemain dengan `baris1`. Ujung ke ujung: rincian pemain di konsol menulis "Sebagian benar · 30 poin", "Sebagian benar · 25 poin", dan baris setiap langkah dan butir; CSV diunduh dari konsol |
| AC-14 Penyunting | Lulus | Ujung ke ujung 1280 × 720: tujuh tombol bentuk; Urutkan dengan "Langkah ke-1" sampai "ke-4", "Naik" dan "Turun" (nonaktif di ujung), tanpa kunci; Pasangkan dengan "Butir kiri A–C", daftar "Pasangan", "Butir kanan 1–4", dan "Tidak berpasangan"; teks butir kanan yang berisi meminta konfirmasi saat pindah bentuk; pasangan ganda menjadi temuan `PASANGAN_SALAH` langsung dan menonaktifkan Simpan; kata sama menjadi peringatan `KATA_SAMA` tanpa menonaktifkan Simpan; batas 55 karakter di langkah; pratinjau dengan chip bentuk; simpan dan buka lagi |
| AC-15 Beban | Lulus | Bagian "Simulasi beban" |
| AC-16 Ukuran | **Tidak lulus (Temuan 2)** | Layar pemain +2,37 KB (batas 2,0 KB), konsol awal +2,18 KB (batas 2,0 KB), layar kelas +0,02 KB (batas 0,4 KB) |
| AC-17 Perintah resmi | Lulus | Bagian "Perintah yang dijalankan" |
| AC-18 Tangkapan layar | Lulus | Bagian "Tangkapan layar" |
| AC-19 Manual | Lulus (13 Des 2026) | Pemilik proyek: "Jejak: uji" hijau untuk commit `4523af8`, lalu pemeriksaan di HP sungguhan di lingkungan uji berhasil untuk Urutkan dan Pasangkan (iQOO 15R, Google Chrome); `Diterima: JS-27` |
| AC-20 Dokumen | Lulus | PRD (JFR-16, 21, 50; 8.3–8.5; 21), Architecture (5.1, 5.4, 6.2–6.4, 8.3–8.5, 10.7, 10.8), Design System (dialog dan konsol), AGENTS (baris versi 0.13), `PLAN.md`, status dan Catatan Build spesifikasi |

## Perintah yang dijalankan dan hasilnya

| Perintah | Hasil |
|---|---|
| `content:check:jejak` | Lulus, 13 berkas, 400 uji |
| `test:jejak` | Lulus, 98 berkas, 1.590 uji (26 uji baru di `__tests__/inti/variasi-jawaban-c.test.ts`, satu uji teks JS-27c di `kerangka.test.ts`, dan dua contoh kode temuan baru di `bank-aturan.test.ts`) |
| `test:jejak:server` | Lulus, 18 berkas, 84 uji (2 uji baru di `variasi-jawaban-c.uji-server.ts`) |
| `build:jejak` empat kali, lalu `anggaran.mjs` | Lulus untuk batas Architecture 11.3; lihat Temuan 2 untuk batas JS-27c |
| `build:pages` | Lulus, 178 berkas identik byte dengan build sebelum JS-27 |
| `tsc --noEmit` | Lulus |
| ESLint `app/`, `server/`, `scripts/`, dan `e2e/` Jejak, `--max-warnings 0` | Lulus, 0 masalah |
| `test:e2e:jejak` | Lulus, 81 uji di 22 berkas, termasuk 2 uji baru di `variasi-jawaban-c.uji.ts`. Run penuh (30,5 menit): 78 lulus, 2 gagal karena waktu di berkas lain (`dunia.uji.ts` pita "Dua menit lagi" dan `teropong-angkot.uji.ts` peta kelas), dan 1 tidak dijalankan sesudahnya; kedua berkas itu dijalankan ulang dan lulus 8 dari 8 (Temuan 4) |
| `sim:beban --variasi` | Lulus (bagian "Simulasi beban") |

## Simulasi beban

Satu ruang "Uji variasi" (K-901 sampai K-906 dan 9 kejadian Paket inti, 15 kejadian) dengan 50 bot selama 120 detik di server lokal.

| Ukuran | Run 1 (tanpa tunda) | Run 2 (tunda 80 ms + jitter 40 ms) |
|---|---|---|
| Bot yang menerima `selesai` dan rekapnya lolos skema | 50 dari 50 | 50 dari 50 |
| Sambungan putus tak terduga, pesan ditolak server | 0, 0 | 0, 0 |
| Jawaban Langkah 1 per bentuk (Pilih satu; Dua pilihan; Pilih kalimat; Pilih beberapa; Kelompokkan; Urutkan; Pasangkan) | 63; 43; 42; 26; 30; 32; 24 | 48; 33; 30; 26; 28; 35; 25 |
| Petunjuk dipakai | 3 | 6 |
| Lalu lintas turun per pemain per 15 menit (lobi; menjelajah) | 2,83 MB; 2,92 MB | 2,64 MB; 2,50 MB |
| Gerak dikoreksi | 0 | 0 |
| Waktu pulang-pergi p95 | 24 ms | 373 ms |

Bot `--variasi` kini menjawab Urutkan dengan urutan acak (langkah dari Petunjuk di nomor 1) dan Pasangkan dengan butir kanan acak yang berbeda untuk setiap butir kiri, tanpa butir kanan yang dicoret. Dengan enam kejadian bentuk baru, cara JS-27b (setiap bot tahu satu kejadian, lalu satu lagi sesudah menjawabnya) hanya menghasilkan 16 jawaban Kelompokkan pada run percobaan. Antrean bot kini berisi dua kejadian berikutnya (tetap satu per satu, sehingga bot tidak berkumpul), dan setiap bentuk dijawab sedikitnya 24 kali. Penolakan nama `NAMA_DIPAKAI` (6 dan 2) terjadi saat beberapa bot memilih saran nama yang sama bersamaan, seperti di laporan sebelumnya.

## Anggaran ukuran

Gzip level 9 per berkas (zlib Node), empat build berurutan, dibandingkan dengan build keadaan JS-27b.

| Berkas | JS-27b | JS-27c | Selisih |
|---|---|---|---|
| `pemain.js` | 62.639 sampai 62.641 B | 64.162 sampai 64.163 B | +1.521 sampai +1.524 B |
| JS bersama (`PenandaServer.js`) | 80.704 B | 81.384 B | +680 B |
| CSS bersama (`PenandaServer.css`) | 7.494 B | 7.720 B | +226 B |
| `admin.js` | 51.072 sampai 51.074 B | 52.403 sampai 52.404 B | +1.329 sampai +1.332 B |
| `admin.css` | 6.094 B | 6.094 B | 0 B |
| `LayarKelas.js` | 11.905 sampai 11.906 B | 11.924 B | +18 sampai +19 B |

- Layar pemain: +2.430 B = **2,37 KB** (batas 2,0 KB; Temuan 2).
- Konsol awal: +2.238 B = **2,18 KB** (batas 2,0 KB; Temuan 2).
- Layar kelas: +19 B = **0,02 KB** (batas 0,4 KB).

`anggaran.mjs`: kode layar pemain 147,45 → 149,83 KB (batas 200 KB), kode konsol admin 141,96 → 144,14 KB (batas 350 KB).

## Tangkapan layar

Di `docs/jejak-setara/tests/JS-27c/`:

- HP 731 × 411: `urut-situasi`, `urut-pilihan`, `urut-umpan`, `pasang-pilihan`, `pasang-umpan`, dan `rekap`;
- HP 610 × 343 (dunia): `urut-pilihan`, `urut-umpan`, `pasang-pilihan`, dan `pasang-umpan`;
- isi terpanjang di 731 × 411, 640 × 360, dan 610 × 343: `urut-panjang-pilihan` dan `pasang-panjang-pilihan` (tangkapan diambil sesudah halaman bergulir ke tombol terakhir yang diketuk);
- laptop 1280 × 720: `urut-petunjuk`, `urut-umpan`, `pasang-petunjuk`, dan `pasang-umpan`;
- layar kelas 1024 × 768 dan 1920 × 1080: `kelas-pembahasan-urut` dan `kelas-pembahasan-pasang`;
- konsol 1280 × 720: `konsol-penyunting-urut`, `konsol-penyunting-pasang`, `konsol-penyunting-pasang-temuan`, dan `konsol-rincian`.

## Temuan

1. **Pasangkan di HP kecil perlu digulir lebih dari angka percobaan Plan.**
   - Dengan isi terpanjang yang diizinkan (pertanyaan 100 karakter, butir kiri 50, butir kanan 40), tampilan pilihan Pasangkan bergulir 54 px di HP 640 × 360 dan 610 × 343 (batas Plan 16 px). Urutkan dengan isi terpanjang 29 px (batas 32 px, lulus).
   - Kejadian uji yang wajar (K-905, K-906) tidak perlu digulir di HP 731 × 411. Di HP 610 × 343 pada kemunculan pertama bentuk itu dalam ronde, baris arahan ikut tampil, sehingga Urutkan bergulir 35 px dan Pasangkan 46 px.
   - Sudah dirapatkan di lembar HP: tombol 44 px (sebelumnya 48), jarak 2 px (Urutkan) dan 4 px (Pasangkan), lapis dalam butir Pasangkan 2 px, dan tinggi baris 1,15. Sebelum dirapatkan: Urutkan 63 px dan Pasangkan 82 px.
   - "Kunci jawaban" selalu terlihat, dan semua target sentuh tetap sedikitnya 44 px. Yang tergulir hanya bagian bawah kolom kanan.
   - Pilihan: (a, saran) terima untuk v1.3, karena gulirnya pendek dan isi sebenarnya hampir tidak bergulir; (b) di lembar HP, pertanyaan Urutkan dan Pasangkan tidak ditulis lagi di tampilan pilihan (sudah tampil di layar situasi dan tetap dibacakan pembaca layar), perkiraan Pasangkan terpanjang turun ke sekitar 6 px; (c) huruf butir Pasangkan 14 px di lembar HP, perkiraan turun ke sekitar 35 px; (d) batas naskah lebih pendek untuk Pasangkan di Permintaan Sesi B (misalnya butir kiri 40 dan butir kanan 30 karakter).
2. **Ukuran: layar pemain naik 2,37 KB dan konsol awal 2,18 KB, di atas batas JS-27c 2,0 KB.**
   - Kenaikan terbesar ada di dialog (kotak nomor, dua kolom Pasangkan dengan garis yang diukur ulang, status umpan balik), keadaan dialog, teks yang ditetapkan spesifikasi, pratinjau, penyunting, dan penilaian bersama di `inti/aturan.ts`. CSS sudah dirapatkan.
   - Total tetap jauh di bawah batas Architecture 11.3: layar pemain 149,83 KB dari 200 KB, konsol 144,14 KB dari 350 KB.
   - Pilihan: (a, saran) terima kelebihan JS-27c (0,37 KB layar pemain, 0,18 KB konsol), dan batas JS-27d tetap; (b) Plan berikutnya memecah dialog bentuk baru menjadi bagian yang dimuat saat kejadian berbentuk baru pertama dibuka.
3. **Penafsiran P-27: mengetuk butir kiri yang sudah berpasangan.** Spesifikasi menulis bahwa ketukan pada butir yang sudah berpasangan, tanpa butir kiri terpilih, melepas pasangannya. Saya juga langsung memilih butir kiri itu, sehingga ketukan berikutnya pada butir kanan memasangkannya lagi (tanpa itu, siswa harus mengetuk butir yang sama dua kali). Butir kanan yang berpasangan tetap hanya dilepas. Pilihan: (a, saran) pertahankan; (b) hanya melepas, persis seperti kalimat spesifikasi.
4. **Dua uji ujung ke ujung lama gagal sekali karena waktu.** Di run penuh 30 menit, `dunia.uji.ts` tidak menemukan pita "Dua menit lagi" dan `teropong-angkot.uji.ts` tidak menemukan peta kelas dalam 15 detik. Keduanya tidak menyentuh dialog Langkah 1, dan lulus saat berkasnya dijalankan ulang (8 dari 8). Mesin agen hanya punya dua inti CPU; "Jejak: uji" di GitHub menjadi pemeriksa akhirnya. Pilihan: (a, saran) catat saja, dan periksa lagi bila muncul di "Jejak: uji"; (b) Plan kecil terpisah untuk menambah waktu tunggu di kedua uji itu.
5. **Kode uji lama yang disesuaikan.** Uji JS-27a dan JS-27b yang memeriksa bentuk yang belum dibangun kini memakai Susun kata saja (tiga baris di `variasi-jawaban.test.ts`); uji rekap JS-11 di `kerangka.test.ts` tidak lagi menghitung dua kunci `rekap.` baru dari JS-27; jumlah kode temuan menjadi 33 dengan tiga peringatan di dua uji JS-05 dan JS-12; dan uji konsol JS-27a dan JS-27b kini mengharapkan tujuh tombol bentuk.
6. **Temuan JS-27a (1 sampai 3) dan JS-27b (1 dan 2) masih menunggu keputusan.**

## Keputusan: Lulus dengan catatan

Semua kriteria bagian c yang bisa diuji agen lulus, kecuali AC-16 (Temuan 2) dan AC-5 untuk Pasangkan di HP kecil (Temuan 1), yang perlu diputuskan pemilik proyek. AC-19 diperiksa pemilik proyek di HP sungguhan sesudah "Jejak: uji" hijau.

**Keputusan pemilik proyek (13 Des 2026):** `Diterima: JS-27a, JS-27b, JS-27c`, semua temuan yang punya pilihan memakai saran (a). Temuan 1 dan 2 diterima apa adanya (batas ukuran JS-27d tetap), Temuan 3 dipertahankan, dan Temuan 4 dicatat.
