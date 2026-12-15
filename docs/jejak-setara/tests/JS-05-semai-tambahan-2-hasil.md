# Hasil uji semai tambahan kedua (lanjutan JS-05) — 14 Desember 2026

Spesifikasi: [`specs/JS-05-semai-tambahan-2.md`](../specs/JS-05-semai-tambahan-2.md), disetujui 14 Desember 2026 ("Spesifikasi disetujui: semai tambahan kedua", KT-B31 a). Salinan kerja berasal dari `main` di GitHub, commit `751b813` ("JS-05: spesifikasi semai tambahan kedua (Sesi B)"). Di atasnya ditambahkan berkas Build Sesi B.

Sebelum Build, pemilik proyek memeriksa kedua konsol (KT-B31 a, 14 Desember 2026). Konsol uji dan konsol produksi sama-sama berisi 40 kejadian dengan kode terbesar K-40, dan 43 rujukan dengan id terbesar JR-43. Jadi nomor K-41 sampai K-56 dan JR-44 sampai JR-57 dipakai tanpa digeser, dan spesifikasi tidak memerlukan Revisi 1.

Lingkungan: Linux, Node 22.23.5, dan wrangler 4.92.0. Semua perintah dijalankan sungguhan. Agen tidak pernah menjalankan `--remote` dan tidak menandai rujukan apa pun terverifikasi.

**Keputusan: Lulus.** AC-1 sampai AC-13 lulus. AC-12 dikonfirmasi pemilik proyek 15 Desember 2026 dengan balasan "Diterima: semai tambahan kedua".

| Kriteria | Hasil | Bukti |
|---|---|---|
| AC-1 Berkas bank tambahan kedua | Lulus | `server/jejak-setara/seed/bank-tambahan-2.json`: 14 rujukan, 16 kejadian, dan 1 paket, 59.111 byte. `bank-tambahan-2.test.ts` memeriksa skema, format P-7, dan urutan kolom, termasuk kolom Langkah 1 per bentuk menurut Lampiran A JS-27 |
| AC-2 Sama dengan naskah | Lulus | `naskah-tambahan-2-cocok.test.ts` (57 uji) mengurai ke-16 naskah dengan pengurai baru untuk ketujuh bentuk, lalu mencocokkannya dengan bank: isi Langkah 1 dan 2, urutan dan id, set tokoh, paket, pustaka (teks, sumber, catatan, padanan, rujukan dipakai ulang), angka "Pemeriksaan panjang" yang dihitung ulang dengan batas dari `PANJANG_KONTEN`, dan keberadaan tangkapan layar |
| AC-3 Aturan bank | Lulus | Gabungan ketiga bank: `periksaBank` 0 galat dan 0 peringatan. Ke-16 kejadian sah menurut `skemaIsiKejadian` dan lolos `periksaKejadian` tanpa temuan. Tidak ada kode, id, atau nama paket kembar |
| AC-4 Paket | Lulus | "Paket variasi 8" sesuai D-1 (deskripsi 72 karakter): K-44, K-45, K-46, K-47, K-48, K-51, K-54, dan K-55, satu per zona. Paket ini lolos `periksaPaketPeta`, dan `tempatkanKejadian` menempatkan semua kejadiannya untuk tiga benih ruang |
| AC-5 SQL | Lulus | SHA-256 SQL bank awal, SQL bank tambahan pertama, dan kueri status bank pertama sama dengan nilai yang dicatat dari commit `1e1d328` sebelum `semai.mjs` diubah. SQL bank kedua berisi 58 pernyataan, sama setiap kali dibuat, total 68.147 byte, dan pernyataan terpanjang 3.134 byte (batas 100.000). Tidak ada `BEGIN`, `COMMIT`, atau "terverifikasi" |
| AC-6 Skenario SQLite | Lulus | Kedelapan skenario P-25 lulus, termasuk tiga jenis tabrakan, semai terputus di lima titik, dan basis data yang sudah berisi dua bank lama |
| AC-7 Status dan pesan | Lulus | Tabel nilai dan teks bank kedua lulus, termasuk awalan `::warning title=Semai tambahan kedua::`. Pesan bank pertama sama persis dengan sebelumnya, tanpa judul tambahan |
| AC-8 Perintah | Lulus | Uji pada salinan sementara repositori dengan wrangler tiruan: ketiga bank masuk dalam satu berkas SQL, lalu ada satu kueri status per bank tambahan dengan bendera yang sama. Bank kedua yang tidak sah menghasilkan pesan dan kode 1 tanpa menjalankan wrangler. Bank kedua tanpa bank pertama menghasilkan "tambahan pertama belum". Semai yang gagal tidak menjalankan kueri status. `JEJAK_SEMAI_TANPA_TAMBAHAN=1` melewati kedua bank dengan satu pesan "dilewati". `--sql` tetap menghasilkan 73.724 byte SQL bank awal |
| AC-9 Uji lama | Lulus | `naskah-cocok.test.ts`, `naskah-tambahan-cocok.test.ts`, `bank-tambahan.test.ts`, dan uji `bank-*` lain lulus tanpa diubah |
| AC-10 Perintah resmi | Lulus | Lihat "Perintah yang dijalankan" |
| AC-11 Semai lokal sungguhan | Lulus | Lihat "Semai lokal sungguhan" |
| AC-12 Sesudah push | Lulus | Pemilik proyek mem-push Build sebagai commit `81f03b6` ("JS-05: semai tambahan kedua K-41 sampai K-56 (Sesi B)"), menjalankan daftar periksa manual di bawah, lalu membalas "Diterima: semai tambahan kedua" (15 Desember 2026). Artinya alur kerja hijau dan isi konsol uji sesuai. Sesi B memastikan kedelapan berkas di commit itu sama persis dengan berkas Build |
| AC-13 Batas berkas | Lulus | Berkas yang berubah hanya yang ada di daftar berkas spesifikasi (lihat "Berkas yang diserahkan"). SHA-256 `bank-awal.json` dan `bank-tambahan-1.json` sama dengan commit `1e1d328`, dan uji memeriksanya |

## Perintah yang dijalankan

| Perintah | Hasil |
|---|---|
| `content:check:jejak` | 15 berkas, 506 uji lulus (sebelumnya 13 berkas dan 401 uji) |
| `test:jejak` | 101 berkas, 1.722 uji lulus |
| `test:jejak:server` | 19 berkas, 86 uji lulus, tanpa variabel apa pun di lingkungan agen. Server uji lokal memasang `JEJAK_SEMAI_TANPA_TAMBAHAN=1` (A-18), jadi D1 ujinya tetap berisi bank awal saja |
| `build:jejak` | Berhasil |
| ESLint untuk berkas kode yang berubah | Bersih |
| `tsc --noEmit`, seluruh repositori | Lulus, 0 galat (`tsconfig.tsbuildinfo` dihapus sesudahnya) |

Uji konten per berkas:

| Berkas | Uji | Keterangan |
|---|---|---|
| `naskah-tambahan-2-cocok.test.ts` | 57 | Baru |
| `bank-tambahan-2.test.ts` | 48 | Baru |
| Ke-13 berkas uji konten lain | 401 | Tidak diubah |

### Semai lokal sungguhan

Perintahnya `node scripts/jejak-setara/semai.mjs --jalankan -- --local --persist-to <folder sementara>`, sesudah migrasi D1 lokal (`0001_awal.sql` dan `0002_peserta_dikeluarkan.sql`). Setiap basis data memakai folder sementara baru, yang dihapus sesudahnya.

```
A. Basis data baru
   semai pertama : Semai selesai. Bank awal (23 rujukan, 16 kejadian, 1 paket) hanya ditulis bila basis data ini belum pernah disemai.
                   Semai tambahan selesai. Kejadian tambahan (20 rujukan, 24 kejadian, 2 paket) sudah ada di basis data ini; baris yang sudah ada tidak pernah ditimpa.
                   Semai tambahan kedua selesai. Kejadian tambahan kedua (14 rujukan, 16 kejadian, 1 paket) sudah ada di basis data ini; baris yang sudah ada tidak pernah ditimpa.
                   rujukan 57 (semuanya belum), kejadian 56, versi 56, paket 4, isi paket 88,
                   penanda semai_bank_awal, semai_tambahan_1, dan semai_tambahan_2; K-41 sampai K-56 berstatus tinjau
   semai kedua   : ketiga pesan yang sama, kode 0
   semai ketiga  : potret isi (kejadian, versi, rujukan, isi paket, dan pengaturan, termasuk waktu) sama persis
                   sebelum dan sesudah semai, SHA-256 349797e3…

B. Basis data baru yang diberi K-41 buatan sendiri (draf)
   semai         : Semai selesai. Bank awal (…)
                   Semai tambahan selesai. Kejadian tambahan (…)
                   Semai tambahan kedua ditunda: K-41 sudah ada di basis data ini. Hapus di konsol bila itu hanya
                   percobaan; bila tidak bisa dihapus, minta Sesi B menggeser nomornya. Deploy berikutnya akan mencoba lagi.
                   kejadian 41 (40 dari dua bank lama dan K-41 buatan sendiri), rujukan 43, penanda semai_bank_awal dan semai_tambahan_1
```

Pemulihan sesudah K-41 dihapus dibuktikan uji SQLite (skenario 4), tidak diulang dengan wrangler.

## Temuan

Tidak ada temuan yang menghalangi. Dua catatan kecil:

1. **Tipe `bentuk`.** `IsiLangkah1["bentuk"]` juga bisa kosong (Pilih satu tanpa `bentuk`), jadi kedua uji baru memakai `?? "satu"` saat bentuk dipakai sebagai kunci objek. `tsc` menemukan ini sebelum diserahkan.
2. **Format kode.** Prettier tidak dipasang sebagai pemeriksaan di repositori, dan `semai.mjs` serta uji konten lama memang tidak berformat Prettier. Berkas Build mengikuti gaya berkas di sekitarnya, dan ESLint bersih.

## Berkas yang diserahkan

| Berkas | Baru atau diubah |
|---|---|
| `server/jejak-setara/seed/bank-tambahan-2.json` | Baru |
| `scripts/jejak-setara/semai.mjs` | Diubah |
| `app/jejak-setara/__tests__/konten/naskah-urai.ts` | Diubah |
| `app/jejak-setara/__tests__/konten/naskah-tambahan-2-cocok.test.ts` | Baru |
| `app/jejak-setara/__tests__/konten/bank-tambahan-2.test.ts` | Baru |
| `docs/jejak-setara/specs/JS-05-semai-tambahan-2.md` | Diubah (status dan catatan Build) |
| `docs/jejak-setara/naskah/STATUS.md` | Diubah |
| `docs/jejak-setara/tests/JS-05-semai-tambahan-2-hasil.md` | Baru (laporan ini) |

## Daftar periksa manual (pemilik proyek, AC-12)

1. Sesudah push, buka tab Actions dan pastikan "Jejak: uji" hijau.
2. Buka ringkasan "Jejak: uji" dan lihat log langkah "Semai bank awal". Yang diharapkan: "Semai tambahan kedua selesai". Bila ada peringatan "Semai tambahan kedua ditunda", kirim isinya ke Sesi B.
3. Buka konsol uji, lalu menu Kejadian. Pastikan ada 56 kejadian, dan K-41 sampai K-56 berstatus Siap tinjau.
4. Buka menu Rujukan. Pastikan ada 57 rujukan, dan JR-44 sampai JR-57 berstatus Belum.
5. Buka menu Paket. Pastikan "Paket variasi 8" ada dengan 8 kejadian.
6. Buka satu kejadian dari setiap bentuk (misalnya K-41, K-42, K-47, K-48, K-51, K-52, dan K-55) dan lihat pratinjaunya. Jangan mengubah apa pun. Verifikasi rujukan dan penerbitan dilakukan Peninjau sesudahnya, di konsol.
7. Bila semuanya sesuai, balas "Diterima: semai tambahan kedua".
