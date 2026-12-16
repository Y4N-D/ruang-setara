# Hasil uji JS-27 Tambahan T-2 — 16 Desember 2026

Spesifikasi: [`specs/JS-27-variasi-jawaban.md`](../specs/JS-27-variasi-jawaban.md), bagian "Tambahan T-2". Disetujui 16 Desember 2026 (`Spesifikasi disetujui: JS-27 T-2`, D-6 = a). Dibangun dan diuji Sesi A di atas `main` commit `ccd8c18` ("JS-27: spesifikasi Tambahan T-2 (bingkai fokus Kelompokkan)"), dalam mode folder lokal. Uji dijalankan di salinan `main` di ruang kerja agen, dan hasilnya ditulis ke folder repositori pemilik proyek.

Lingkungan: Linux, dua inti CPU, Node 22.23.5, pnpm 11.25.0, wrangler 4.92.0, dan Google Chrome sebagai Chromium Playwright (`JEJAK_CHROMIUM`).

**Keputusan: Lulus.** AC-22 sampai AC-25 lulus di mesin agen. AC-26 diperiksa pemilik proyek di konsol uji, yang lalu membalas `Diterima: JS-27 T-2` (16 Desember 2026, commit `8da1690`).

| Kriteria | Hasil | Bukti |
|---|---|---|
| AC-22 Bingkai fokus tidak menutup teks | Lulus | `variasi-jawaban-t2.uji.ts`, tabel "Pengukuran" di bawah. Di kelima ukuran, dengan K-904 dan isi terpanjangnya, jarak teks ke tombol 8 px, dan bingkai fokus tidak bersinggungan dengan teks barisnya (sebelumnya 6 px) maupun teks baris berikutnya. Setiap tombol kelompok yang tampil difokus dengan papan ketik, dan `:focus-visible` berlaku |
| AC-23 Tanpa gulir baru | Lulus | Gulir 0 px di kelima ukuran untuk isi sebenarnya dan isi terpanjang. Uji JS-27b: `GULIR_JS27B_SEMUA` sama dengan sebelum T-2 (Kelompokkan 0 px di semua ukuran, termasuk 610 × 343 dengan baris arahan; Pilih beberapa isi terpanjang tetap 2 px di 640 × 360 dan 610 × 343) |
| AC-24 Yang lain tidak berubah | Lulus | Di tampilan ringkas, jarak "Pernyataan {i} dari 4" ke pernyataan 2 px. `git diff` hanya menambah dua aturan CSS T-2; aturan bingkai fokus yang ada tidak berubah. Uji ujung ke ujung JS-27a sampai JS-27d (`variasi-jawaban*.uji.ts`) lulus tanpa diubah |
| AC-25 Perintah dan anggaran | Lulus | Lihat "Perintah yang dijalankan" dan "Anggaran ukuran". Galeri `build:pages` identik byte (178 berkas) |
| AC-26 Pemeriksaan pemilik proyek | Lulus | Dikonfirmasi pemilik proyek dengan `Diterima: JS-27 T-2` (16 Des 2026). Sesudah "Jejak: uji" hijau: pratinjau K-47 atau K-49 di konsol uji di laptop, Tab sampai tombol kelompok pertama berbingkai kuning, dan teks pernyataan A terbaca utuh |

## Perintah yang dijalankan dan hasilnya

| Perintah | Hasil |
|---|---|
| `content:check:jejak` | 15 berkas, 506 uji lulus |
| `test:jejak` | 101 berkas, 1.722 uji lulus |
| `tsc --noEmit` (seluruh repositori) | Lulus, 0 galat |
| `test:jejak:server` | 19 berkas, 86 uji lulus |
| `build:jejak` | Berhasil |
| `test:e2e:jejak` | **85 uji lulus** (32,3 menit), termasuk uji baru `variasi-jawaban-t2.uji.ts` |
| `build:pages` | Berhasil; 178 berkas `dist-pages/` identik byte dengan build sebelum T-2 (SHA-256 per berkas) |

`sim:beban` tidak dijalankan, karena T-2 tidak menyentuh protokol, inti ruang, atau kiriman ke D1 (AGENTS 4.4 butir 6).

## Pengukuran

Jarak dan tumpang tindih dalam px CSS, diukur `getBoundingClientRect` dengan fokus papan ketik. "Tertutup" adalah bagian bawah teks pernyataan yang tertutup bingkai fokus tombol di bawahnya. Laptop 1024 × 768 memakai tampilan ringkas di permainan (area dialog kurang dari 560 px), sama dengan HP.

| Ukuran | Tampilan | Sebelum: jarak / tertutup | Sesudah: jarak / tertutup | "Pernyataan {i} dari 4" ke pernyataan | Gulir sesudah |
|---|---|---|---|---|---|
| 1280 × 720 | Penuh (4 baris) | 0 / 6 px | 8 / 0 px | — | 0 px |
| 1024 × 768 | Ringkas | 0 / 6 px | 8 / 0 px | 8 → 2 px | 0 px |
| 731 × 411 | Ringkas | 0 / 6 px | 8 / 0 px | 8 → 2 px | 0 px |
| 640 × 360 | Ringkas | 0 / 6 px | 8 / 0 px | 8 → 2 px | 0 px |
| 610 × 343 (HP 915 × 356) | Ringkas | 0 / 6 px | 8 / 0 px | 8 → 2 px | 0 px |

Angka yang sama berlaku untuk K-904 dan isi terpanjang (pertanyaan 100, pernyataan 70, dan label 16 karakter). Di tampilan penuh, bingkai fokus juga tidak menyentuh teks baris berikutnya (0 px sebelum dan sesudah). Tinggi isi dialog penuh bertambah 32 px, dan dialog ringkas 2 px.

## Anggaran ukuran dan kinerja

| Butir | Sebelum T-2 | Sesudah T-2 | Batas |
|---|---|---|---|
| Kode layar pemain (gzip) | 150,28 KB | 150,30 KB | 200 KB |
| Kode konsol admin (gzip) | 146,21 KB | 146,23 KB | 350 KB |
| CSS bersama `preload-helper-*.css` | 44,88 KB (gzip 7,95 KB) | 45,02 KB (gzip 7,97 KB) | — |

Butir lain di `anggaran.mjs --ringkasan` tidak berubah. Kenaikan 0,02 KB pada kedua kode berasal dari berkas CSS bersama yang ikut dihitung di kedua butir.

## Tangkapan layar

Di `tests/JS-27-T2/`, semuanya dengan tombol kelompok pertama berbingkai fokus:

- `sebelum-kelompok-fokus-{ukuran}.png` dan `sebelum-kelompok-panjang-fokus-{ukuran}.png`: `main` `ccd8c18` sebelum CSS diubah (`JEJAK_T2_AWALAN=sebelum`);
- `sesudah-kelompok-fokus-{ukuran}.png` dan `sesudah-kelompok-panjang-fokus-{ukuran}.png`: sesudah T-2, dari run `test:e2e:jejak` lengkap.

Ukuran: `1280x720`, `1024x768`, `731x411`, `640x360`, dan `610x343`. Pernyataan A di setiap gambar bisa berbeda, karena urutan pernyataan Kelompokkan diacak per pemain.

## Temuan

Tidak ada temuan baru. Catatan:

1. **Tampilan ringkas di laptop 1024 × 768.** Di permainan, laptop 1024 × 768 memakai tampilan ringkas (satu pernyataan per layar), bukan tampilan penuh. Ini perilaku lama P-39, dan menjadi alasan T-2 juga memperbaiki tampilan ringkas (D-6 a).
2. **Uji ujung ke ujung lengkap juga menulis ulang tangkapan layar fitur lain** di salinan agen. Tangkapan layar itu dikembalikan ke isi `main` dan tidak diserahkan. Yang diserahkan hanya folder `tests/JS-27-T2/`.

## Berkas yang diserahkan

| Berkas | Baru atau diubah |
|---|---|
| `app/jejak-setara/styles/jejak.css` | Diubah: dua aturan T-2 |
| `e2e/jejak-setara/variasi-jawaban-t2.uji.ts` | Baru |
| `docs/jejak-setara/tests/JS-27-T2-hasil.md` | Baru: laporan ini |
| `docs/jejak-setara/tests/JS-27-T2/` (20 gambar) | Baru |
| `docs/jejak-setara/specs/JS-27-variasi-jawaban.md` | Diubah: status T-2 dan "Catatan Build T-2" |
| `docs/jejak-setara/Design_System.md` | Diubah: baris "Pilih beberapa dan Kelompokkan" |
| `docs/jejak-setara/rilis/v1.3.md` | Diubah: Tambahan T-2 |
| `docs/jejak-setara/PLAN.md` | Diubah: baris JS-27 dan bagian "Build dan Test T-2" |

## Keputusan: Lulus

Semua kriteria lulus. Pemilik proyek mem-push hasil Build sebagai commit `8da1690`, memeriksa AC-26, lalu membalas `Diterima: JS-27 T-2` (16 Desember 2026).
