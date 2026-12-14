# Hasil uji JS-27a — 12 Desember 2026

Bagian JS-27a (Dua pilihan dan Pilih kalimat, beserta semua jalur bersama bertanda "a") dari spesifikasi [`JS-27-variasi-jawaban.md`](../specs/JS-27-variasi-jawaban.md), dibangun dan diuji dalam mode ZIP oleh Sesi A di atas ZIP `main` terbaru yang dilampirkan pemilik proyek (12 Des 2026). Mesin agen: Linux dengan dua inti CPU, Chromium 1243 lewat `JEJAK_CHROMIUM`, serta Worker dan D1 lokal. Pembanding ukuran: keadaan sebelum JS-27a di mesin yang sama (salinan ZIP yang belum diubah).

JS-27b sampai JS-27d tidak dibangun. Berkas `specs/JS-28-mode-solo.md` tidak dibuat atau diubah. Tidak ada deploy, dan tidak ada rujukan yang ditandai terverifikasi (kejadian uji K-901 dan K-902 hanya dimasukkan ke D1 lokal saat uji).

Kriteria bertanda [b], [c], atau [d] saja tidak diperiksa di bagian ini.

| Kriteria | Hasil | Bukti |
|---|---|---|
| AC-1 Kejadian lama tetap | Lulus, dengan catatan | `content:check:jejak` lulus untuk bank awal dan bank tambahan tanpa perubahan data. Uji unit: kejadian Pilih satu tanpa isian `bentuk`, urutan diacak dan id sama dengan v1.2, `isi_json` tidak berubah sesudah pindah bentuk lalu kembali (P-66). Uji lama yang disesuaikan hanya karena keluaran yang memang berubah (Catatan Build 5 dan 6 spesifikasi): satu baris uji JS-05 (`bank-aturan.test.ts`) kini mengharapkan `BENTUK_JUMLAH` alih-alih `JUMLAH`, jumlah kode temuan 29, `tambahan` 2, dan CSV 21 kolom |
| AC-2 Skema dan validasi | Lulus | `variasi-jawaban.test.ts`: K-901 dan K-902 lolos tanpa temuan; `BENTUK_JUMLAH` (Dua pilihan 3 pilihan, Pilih satu 2, Pilih kalimat 2), `TEKS_PANJANG` (Dua pilihan 91), `KALIMAT_TIDAK_COCOK` (situasi 2 dan 4 kalimat, teks tidak sama), `OPSI_ID` (urutan id), dan bentuk JS-27b sampai JS-27d ditolak `NILAI`; `pecahKalimat` dengan tanda kutip penutup, tanda seru, dan tanda tanya |
| AC-3 Skor | Lulus | `poinLangkah1` Dua pilihan dan Pilih kalimat: 40 bila benar, 0 bila salah atau tanpa jawaban; `langkah1Tepat` hanya pada 40 |
| AC-4 Dialog | Lulus | Uji unit keadaan dialog (pilih, angka 1–2 dan 1–3, kunci, umpan balik, Petunjuk). Ujung ke ujung: HP 731 × 411 dan HP 915 × 356 dengan sentuhan, laptop 1280 × 720 dengan papan ketik (angka lalu Enter), masing-masing sampai umpan balik, Langkah 2, dan kartu dampak, untuk kedua bentuk |
| AC-5 Tampilan HP | **Lulus sebagian (Temuan 1)** | Dua pilihan dengan isi terpanjang: 0 px di 731 × 411, 640 × 360, dan 610 × 343. Pilih kalimat dengan isi terpanjang: 0 px di 731 × 411, **26 px** di 640 × 360 dan 610 × 343. "Kunci jawaban" selalu terlihat dan semua target sentuh sedikitnya 44 × 44 px di semua ukuran. Kejadian uji Pilih kalimat (isi sebenarnya) 0 px, kecuali 26 px pada kemunculan pertama di 610 × 343 karena baris arahan (diizinkan P-20, "sekitar 25 px") |
| AC-6 Petunjuk | Lulus | Uji inti ruang: Dua pilihan mengirim kalimat tanpa `opsiDicoret`; Pilih kalimat mencoret satu kalimat keliru (berbenih) dan melepasnya bila sedang terpilih; dikirim ulang saat dialog dibuka lagi (P-33). Ujung ke ujung di laptop: kotak buku, efek, dan pengumuman pembaca layar ("Petunjuk: {kalimat}" tanpa coretan untuk Dua pilihan) |
| AC-7 Arahan dan chip | Lulus | Chip "Langkah 1 dari 2 · Dua pilihan" dan "· Pilih kalimat" selama Langkah 1, tanpa chip bentuk untuk Pilih satu; arahan sekali per bentuk per ronde (D-2 a) dan selalu menjadi `aria-describedby` kelompok pilihan (uji unit dan ujung ke ujung) |
| AC-8 Tambahan dan penjaga | Lulus | `/api/sehat` `{"ok":true,"protokol":6,"tambahan":2,"lingkungan":"lokal"}`; layar pemain menyambung dengan `?tambahan=2`; uji server lewat WebSocket sungguhan: ruang "Uji variasi" dengan `tambahan=1` dan tanpa `tambahan` menerima `VERSI_BERBEDA` lalu ditutup 4005 tanpa menambah pemain; ruang Pilih satu 5 menit dan 15 menit menerima `tambahan=1`, dan ruang 15 menit menerima sambungan tanpa `tambahan` |
| AC-9 Server | Lulus | Uji inti ruang: urutan tetap dan id 1a..1b atau 1a..1c untuk setiap pemain, Pilih satu tetap diacak; `kunci_1` dengan id di luar pilihan diabaikan; `langkah1_opsi`, poin, waktu skor, `hasil_1` berbentuk dan dikirim ulang; baris D1 lewat uji server dengan tiga pemain |
| AC-10 Rekap | Lulus | Rekap memuat `bentuk1` dan `poin1` hanya untuk bentuk baru dan lolos skema `selesai` (uji unit, uji server, `sim:beban` 50 dari 50); rekap tampil di HP (ujung ke ujung, `rekap-731x411.png`) |
| AC-11 Pembahasan layar kelas | Lulus | Uji server dengan tiga pemain: `data_pembahasan` lolos skema, `menjawab1` dan `tepatSemua1` benar; kartu tampil di 1024 × 768 dan 1920 × 1080 dengan baris "Tepat semua" |
| AC-12 Statistik | Lulus, dengan catatan | Uji unit `susunStatistik` (bentuk, dua pilihan, rata-rata poin, keliru terbanyak) dan uji server (statistik kejadian K-901 dan K-902 sesudah ronde tiga pemain: "Bentuk Langkah 1", rata-rata poin 26,7). Uji server memakai satu ruang, bukan beberapa ruang; statistik dijumlahkan per versi kejadian tanpa melihat ruang, jadi jalur ini sama dengan Pilih satu |
| AC-13 Hasil dan CSV | Lulus | Uji unit `csv.ts` dan uji server: 21 kolom, dua kolom terakhir "Langkah 1: bentuk" ("Pilih satu", "Dua pilihan", "Pilih kalimat") dan "Langkah 1: poin", kolom lama tidak bergeser, huruf menurut urutan tetap. Unduhan CSV di uji ujung ke ujung |
| AC-14 Penyunting | Lulus | Ujung ke ujung 1280 × 720: kejadian baru, pindah ke Dua pilihan tanpa konfirmasi (pilihan C dan D kosong), "Isi Benar dan Salah", temuan langsung, pratinjau, simpan dan buka lagi; Pilih kalimat dengan kalimat dari situasi (hanya baca) yang mengikuti perubahan situasi, temuan `KALIMAT_TIDAK_COCOK`; pindah bentuk dengan konfirmasi. `KATA_SAMA` hanya untuk Pasangkan (JS-27c), jadi belum diuji |
| AC-15 Beban | Lulus | Bagian "Simulasi beban" |
| AC-16 Ukuran | **Lulus sebagian (Temuan 2)** | Layar pemain +0,99 KB (batas 1,5 KB), layar kelas +0,12 KB (batas 0,4 KB), **konsol awal +2,13 KB (batas 2,0 KB)** |
| AC-17 Perintah resmi | Lulus | Bagian "Perintah yang dijalankan" |
| AC-18 Tangkapan layar | Lulus | Bagian "Tangkapan layar" |
| AC-19 Manual | Lulus (13 Des 2026) | Pemilik proyek: "Jejak: uji" hijau untuk commit `4523af8`, lalu pemeriksaan di HP sungguhan di lingkungan uji berhasil untuk Dua pilihan dan Pilih kalimat (iQOO 15R, Google Chrome); `Diterima: JS-27` |
| AC-20 Dokumen | Lulus | PRD (JFR-16, 19, 21, 42, 50, 53; 8.3–8.5; 11.2; 16; 17; KT-20; 21), Architecture (5.1, 5.4, 6.2–6.4, 8.3–8.5, 10.7, 10.8), Design System (dialog bentuk, layar kelas, konsol), AGENTS (versi 0.13, bagian 5, bagian 7 butir 14), `PLAN.md`, status dan Catatan Build spesifikasi |

## Perintah yang dijalankan dan hasilnya

| Perintah | Hasil |
|---|---|
| `content:check:jejak` | Lulus, 13 berkas, 396 uji |
| `test:jejak` | Lulus, 96 berkas, 1.531 uji (42 uji baru di `__tests__/inti/variasi-jawaban.test.ts`; uji `kerangka.test.ts` mendapat satu uji teks JS-27a) |
| `test:jejak:server` | Lulus, 16 berkas, 80 uji (3 uji baru di `variasi-jawaban.uji-server.ts`). Run penuh pertama: 79 lulus; `kelas.uji-server.ts` gagal di "pilihan paket" karena paket uji "Uji variasi" yang dibuat uji baru masih aktif. Uji baru lalu menonaktifkan paketnya sesudah dipakai, dan run penuh berikutnya lulus semua. Sesudah pemeriksaan jumlah pilihan dipakai bersama oleh protokol dan skema (untuk Temuan 2), `variasi-jawaban`, `bank`, dan `kejadian` dijalankan ulang: 9 dari 9 lulus; run penuh `test:e2e:jejak` juga sesudah perubahan itu |
| `build:jejak` tiga kali, lalu `anggaran.mjs` | Lulus, semua di bawah batas Architecture 11.3 (lihat Temuan 2 untuk batas JS-27a) |
| `tsc --noEmit` | Lulus |
| ESLint `app/`, `server/`, `scripts/`, dan `e2e/` Jejak, `--max-warnings 0` | Lulus, 0 masalah |
| `test:e2e:jejak` | Lulus, 77 uji di 20 berkas (2 uji baru di `variasi-jawaban.uji.ts`). Run penuh (24,9 menit): 71 lulus, termasuk kedua uji JS-27a; 2 gagal dan 4 tidak berjalan karena berkasnya berhenti sesudah kegagalan. Yang gagal: uji kinerja `skill.uji.ts` (jarak Lari cepat 290 piksel dari harapan sedikitnya 302,4) dan `teropong-angkot.uji.ts` (halaman konsol layar kelas belum tampil dalam 15 detik). Keduanya bagian yang tidak diubah JS-27a. `skill.uji.ts` dan `teropong-angkot.uji.ts` dijalankan ulang bersama: 7 dari 7 lulus (Temuan 5) |
| `build:pages` | Lulus, 178 berkas identik byte dengan build dasar |
| `sim:beban --variasi` | Lulus (bagian "Simulasi beban") |

## Simulasi beban

Satu ruang "Uji variasi" (K-901, K-902, dan 9 kejadian Paket inti) dengan 50 bot selama 120 detik di server lokal.

| Ukuran | Run 1 (tanpa tunda) | Run 2 (tunda 80 ms + jitter 40 ms) |
|---|---|---|
| Bot yang menerima `selesai` dan rekapnya lolos skema | 50 dari 50 | 50 dari 50 |
| Sambungan putus tak terduga, pesan ditolak server | 0, 0 | 0, 0 |
| Jawaban Langkah 1 per bentuk (Pilih satu; Dua pilihan; Pilih kalimat) | 100; 23; 21 | 99; 32; 28 |
| Petunjuk dipakai | 20 | 15 |
| Lalu lintas turun per pemain per 15 menit (lobi; menjelajah) | 2,95 MB; 1,88 MB | 2,67 MB; 1,79 MB |
| Gerak dikoreksi | 0 | 0 |
| Waktu pulang-pergi p95 | 20 ms | 378 ms |

Run percobaan sebelumnya hanya menghasilkan 17 jawaban Dua pilihan dan 11 Pilih kalimat, karena bot memilih kejadian terdekat dan 9 dari 11 kejadian adalah Pilih satu. Dengan `--variasi`, bot kini mendahulukan kejadian bentuk baru yang pernah terlihat (tanpa batas 12 ubin); kedua run di atas memakai skrip itu. Penolakan nama `NAMA_DIPAKAI` (5 di setiap run) terjadi saat beberapa bot memilih saran nama yang sama bersamaan, seperti di laporan sebelumnya. Lalu lintas lobi 2,95 MB di run 1 sesuai run lama (2,71 sampai 2,86 MB di JS-18 dan JS-25) dan di bawah 3 MB.

## Anggaran ukuran

Gzip level 9 per berkas (zlib Node), tiga build berurutan, dibandingkan dengan tiga build dari ZIP sebelum JS-27a.

| Berkas | Sebelum JS-27a | Sesudah JS-27a | Selisih |
|---|---|---|---|
| `pemain.js` | 60.717 B | 61.135 sampai 61.137 B | +418 sampai +420 B |
| `protokol.js` (bersama) | 79.800 B | 80.377 B | +577 B |
| `protokol.css` (bersama) | 7.276 B | 7.297 B | +21 B |
| `admin.js` | 48.248 B | 49.814 B | +1.566 B |
| `admin.css` | 6.062 B | 6.075 B | +13 B |
| `LayarKelas.js` | 11.662 B | 11.784 sampai 11.785 B | +122 sampai +123 B |

- Layar pemain (`pemain.js`, `protokol.js`, `protokol.css`): +1.018 B = **0,99 KB** (batas 1,5 KB).
- Konsol awal (`admin.js`, `admin.css`, `protokol.js`, `protokol.css`): +2.177 B = **2,13 KB** (batas 2,0 KB; Temuan 2).
- Layar kelas (`LayarKelas.js`): +123 B = **0,12 KB** (batas 0,4 KB).

`anggaran.mjs`: kode layar pemain 144,48 → 145,47 KB (batas 200 KB), kode konsol admin 138,07 → 140,20 KB (batas 350 KB).

## Tangkapan layar

Di `docs/jejak-setara/tests/JS-27a/` (26 berkas):

- HP 731 × 411: `dua-situasi`, `dua-pilihan`, `dua-umpan`, `kalimat-situasi`, `kalimat-pilihan`, `kalimat-umpan`, dan `rekap`;
- HP 610 × 343 (dunia): `dua-pilihan`, `dua-umpan`, `kalimat-pilihan`, dan `kalimat-umpan`;
- isi terpanjang di 640 × 360 dan 610 × 343: `dua-panjang-pilihan` dan `kalimat-panjang-pilihan` (Temuan 1);
- laptop 1280 × 720: `dua-petunjuk`, `dua-umpan`, `kalimat-petunjuk`, dan `kalimat-umpan`;
- layar kelas 1024 × 768 dan 1920 × 1080: `kelas-pembahasan-dua` dan `kelas-pembahasan-kalimat`;
- konsol 1280 × 720: `konsol-penyunting-dua`, `konsol-penyunting-kalimat`, dan `konsol-penyunting-kalimat-temuan`.

## Temuan

1. **Pilih kalimat dengan isi terpanjang perlu digulir 26 px di HP kecil.**
   - Isi terpanjang yang diizinkan (pertanyaan 99 karakter dan tiga kalimat 93 karakter) membuat pertanyaan dan setiap kalimat dua baris. Di HP 640 × 360 dan 610 × 343 (dunia), tampilan pilihan perlu digulir 26 px; AC-5 meminta 0 px. "Kunci jawaban" tetap terlihat dan semua target sentuh 44 px.
   - Kejadian uji K-902 (isi sebenarnya dari bank awal) tidak perlu digulir, kecuali 26 px pada kemunculan pertama di 610 × 343 karena baris arahan (diizinkan P-20).
   - Pilihan: (a, saran) terima; isi sepanjang itu jarang, dan naskah dari Sesi B bisa diperiksa dengan tangkapan layar pratinjau; (b) Plan berikutnya merapatkan jarak pilihan Pilih kalimat di HP pendek (mengubah Design System 3.5); (c) aturan naskah: setiap kalimat situasi untuk Pilih kalimat paling banyak sekitar 70 karakter (pemeriksaan baru di `periksa.ts`).
2. **Konsol awal naik 2,13 KB, sedikit di atas batas JS-27a 2,0 KB.**
   - Kenaikan terbesar ada di penyunting (pilihan bentuk, konfirmasi pindah bentuk, "Isi Benar dan Salah", kalimat dari situasi), teks konsol yang ditetapkan spesifikasi, dan pemeriksaan bentuk di `periksa.ts` dan `skema.ts`. Pemeriksaan jumlah dan panjang pilihan sudah dipakai bersama oleh protokol dan skema isi agar tidak ditulis dua kali.
   - Total kode konsol tetap 140,20 KB dari batas 350 KB (Architecture 11.3).
   - Pilihan: (a, saran) terima kelebihan 0,13 KB, dan batas JS-27b sampai JS-27d tetap; (b) terima, lalu kurangi batas JS-27b sebanyak 0,13 KB agar jumlah keempat bagian tetap; (c) Plan berikutnya memuat penyunting kejadian secara terpisah (seperti layar kelas), sehingga konsol awal kembali di bawah batas.
3. **Dua kalimat lama tentang pengacakan tidak tepat untuk bentuk baru.** Pita pratinjau ("Pratinjau. Di ronde, urutan pilihan diacak untuk setiap pemain.", JS-12) dan catatan statistik ("Huruf mengikuti urutan asli di bank kejadian. Di ronde, urutan pilihan diacak untuk setiap pemain.", JS-13) juga tampil untuk Dua pilihan dan Pilih kalimat, yang tidak diacak. Kedua teks tidak diubah karena tidak ada di bagian "Teks yang tampil" spesifikasi. Pilihan: (a, saran) Specify JS-27b menambahkan teks pengganti untuk bentuk berurutan tetap; (b) biarkan.
4. **Uji yang membuat paket aktif.** Uji `kelas.uji-server.ts` dan `kelas.uji.ts` mengharapkan daftar paket aktif tertentu. Uji JS-27a menonaktifkan paket "Uji variasi" sesudah dipakai (Catatan Build 7 spesifikasi); uji bagian berikutnya perlu melakukan hal yang sama.

5. **Uji waktu di mesin agen** (sama dengan Temuan 2 laporan JS-25). Di run penuh, uji kinerja `skill.uji.ts` dan uji layar kelas `teropong-angkot.uji.ts` sekali gagal, lalu lulus saat dijalankan ulang. Pemeriksaan penentu tetap "Jejak: uji" di GitHub.

## Keputusan: Lulus dengan catatan

Semua kriteria bagian a yang bisa diuji agen lulus, kecuali AC-5 (Temuan 1) dan AC-16 (Temuan 2) yang perlu diputuskan pemilik proyek. AC-19 diperiksa pemilik proyek di HP sungguhan sesudah "Jejak: uji" hijau.

**Keputusan pemilik proyek (13 Des 2026):** `Diterima: JS-27a, JS-27b, JS-27c`, semua temuan yang punya pilihan memakai saran (a). Temuan 1 dan 2 diterima apa adanya. Temuan 3: teks pengganti untuk bentuk yang tidak diacak ditambahkan lewat Specify tambahan (tindak lanjut di `PLAN.md`).
