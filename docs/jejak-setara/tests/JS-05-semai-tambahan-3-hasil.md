# Hasil uji semai tambahan ketiga (lanjutan JS-05) — 18 Desember 2026

Spesifikasi: [`specs/JS-05-semai-tambahan-3.md`](../specs/JS-05-semai-tambahan-3.md), disetujui 18 Desember 2026 ("Spesifikasi disetujui: semai tambahan ketiga"), D-1 sampai D-5 diterima tanpa perubahan. Salinan kerja berasal dari `main` di GitHub, commit `1db80ad` ("Spesifikasi semai tambahan ketiga (Sesi B)"), sama dengan folder lokal pemilik proyek. Di atasnya ditambahkan berkas Build Sesi B.

Nomor kode sudah dipastikan sebelum spesifikasi ditulis (KT-B40, 18 Desember 2026): konsol uji dan konsol produksi sama-sama berhenti di K-56 dan JR-57, dan belum ada paket bernama "Paket variasi 40". Jadi K-57 sampai K-75 dan JR-58 sampai JR-73 dipakai tanpa digeser.

Lingkungan: Linux, Node 22.23.5, dan wrangler 4.92.0. Semua perintah dijalankan sungguhan. Agen tidak pernah menjalankan `--remote` dan tidak menandai rujukan apa pun terverifikasi.

**Keputusan: Lulus.** AC-1 sampai AC-13 lulus. AC-12 dikonfirmasi pemilik proyek 18 Desember 2026 dengan balasan "Diterima: semai tambahan ketiga".

| Kriteria | Hasil | Bukti |
|---|---|---|
| AC-1 Berkas bank tambahan ketiga | Lulus | `server/jejak-setara/seed/bank-tambahan-3.json`: 16 rujukan, 19 kejadian, dan 1 paket, 70.981 byte. `bank-tambahan-3.test.ts` memeriksa skema, format P-7 (UTF-8 tanpa BOM, indentasi dua spasi, satu baris baru di akhir), dan urutan kolom, termasuk kolom Langkah 1 per bentuk menurut Lampiran A JS-27 |
| AC-2 Sama dengan naskah | Lulus | `naskah-tambahan-3-cocok.test.ts` (67 uji) mengurai ke-19 naskah, lalu mencocokkannya dengan bank: isi Langkah 1 dan 2, urutan dan id, set tokoh, sebaran pilihan tepat Langkah 2 (2a enam, 2b enam, 2c tujuh), susunan dan isi "Paket variasi 40", pustaka (teks, sumber, catatan, padanan, rujukan dipakai ulang dari ketiga bank lama), angka "Pemeriksaan panjang" yang dihitung ulang dengan batas dari `PANJANG_KONTEN`, dan keberadaan tangkapan layar |
| AC-3 Aturan bank | Lulus | Gabungan keempat bank: `periksaBank` 0 galat dan 0 peringatan. Ke-19 kejadian sah menurut `skemaIsiKejadian` dan lolos `periksaKejadian` tanpa temuan. Tidak ada kode, id, atau nama paket kembar |
| AC-4 Paket | Lulus | "Paket variasi 40" sesuai D-1 (deskripsi 71 karakter): K-01, K-07, K-09, K-14, K-16, dan K-41 sampai K-75. Lima kejadian per zona, lima per bentuk, dan tidak ada dua bentuk sama di satu zona. Paket ini lolos `periksaPaketPeta`, dan `tempatkanKejadian` menempatkan ke-40 kejadiannya di zona yang benar tanpa titik kembar untuk tiga benih ruang |
| AC-5 SQL | Lulus | SHA-256 SQL bank awal, SQL bank tambahan pertama, SQL bank tambahan kedua, serta kueri status bank pertama dan kedua sama dengan "Catatan acuan" (commit `b5aec20`). SQL bank ketiga berisi 98 pernyataan, sama setiap kali dibuat, total 91.238 byte, dan pernyataan terpanjang 3.086 byte (batas 100.000). Tidak ada `BEGIN`, `COMMIT`, atau "terverifikasi" |
| AC-6 Skenario SQLite | Lulus | Kesembilan skenario P-25 lulus, termasuk tiga jenis tabrakan, tambahan kedua belum, tambahan pertama belum, bank awal belum, semai terputus di enam titik, dan basis data yang sudah berisi tiga bank lama |
| AC-7 Status dan pesan | Lulus | Kueri status bank ketiga berisi kolom `sudah`, `awal`, `sebelum`, `sebelum_2`, dan `ada` (D-5); kueri bank kedua tidak berubah. Tabel nilai dan teks bank ketiga lulus, termasuk pesan baru "tambahan kedua belum" dan awalan `::warning title=Semai tambahan ketiga::`. Pesan bank pertama dan kedua sama persis dengan sebelumnya |
| AC-8 Perintah | Lulus | Uji pada salinan sementara repositori dengan wrangler tiruan: keempat bank masuk dalam satu berkas SQL, lalu ada satu kueri status per bank tambahan dengan bendera yang sama. Bank ketiga yang tidak sah menghasilkan pesan dan kode 1 tanpa menjalankan wrangler. Bank ketiga tanpa bank kedua menghasilkan "tambahan kedua belum". Semai yang gagal tidak menjalankan kueri status. `JEJAK_SEMAI_TANPA_TAMBAHAN=1` melewati ketiga bank dengan satu pesan "dilewati". `--sql` tetap menghasilkan SQL bank awal saja |
| AC-9 Uji lama | Lulus | Semua uji konten lama lulus. Satu-satunya yang diubah adalah uji "daftar bank tambahan" di `bank-tambahan-2.test.ts` menurut P-23: sekarang memeriksa dua entri pertama dengan `DAFTAR_TAMBAHAN.slice(0, 2)`, karena daftar kini berisi tiga entri |
| AC-10 Perintah resmi | Lulus | Lihat "Perintah yang dijalankan" |
| AC-11 Semai lokal sungguhan | Lulus | Lihat "Semai lokal sungguhan" |
| AC-12 Sesudah push | Lulus | Pemilik proyek mem-push Build sebagai commit `64cbcaa` ("JS-05: semai tambahan ketiga K-57 sampai K-75 (Sesi B)"), menjalankan daftar periksa manual di bawah, lalu membalas "Diterima: semai tambahan ketiga" (18 Desember 2026). Artinya alur kerja hijau dan isi konsol uji sesuai. Sesi B memastikan kesembilan berkas di commit itu sama persis dengan berkas Build |
| AC-13 Batas berkas | Lulus | Berkas yang berubah hanya yang ada di daftar berkas spesifikasi (lihat "Berkas yang diserahkan"). SHA-256 `bank-awal.json`, `bank-tambahan-1.json`, dan `bank-tambahan-2.json` sama dengan "Catatan acuan", dan uji memeriksanya |

## Perintah yang dijalankan

| Perintah | Hasil |
|---|---|
| `content:check:jejak` | 17 berkas, 623 uji lulus (sebelumnya 15 berkas dan 506 uji) |
| `test:jejak` | 107 berkas, 1.897 uji lulus |
| `test:jejak:server` | 20 berkas, 90 uji lulus. Server uji lokal memasang `JEJAK_SEMAI_TANPA_TAMBAHAN=1` (A-18), jadi D1 ujinya tetap berisi bank awal saja |
| `build:jejak` | Berhasil |
| ESLint untuk berkas kode yang berubah | Bersih |
| `tsc --noEmit`, seluruh repositori | Lulus, 0 galat (`tsconfig.tsbuildinfo` dihapus sesudahnya) |

Uji konten per berkas:

| Berkas | Uji | Keterangan |
|---|---|---|
| `naskah-tambahan-3-cocok.test.ts` | 67 | Baru |
| `bank-tambahan-3.test.ts` | 50 | Baru |
| `bank-tambahan-2.test.ts` | 48 | Diubah satu uji (P-23); jumlah uji tetap |
| Ke-14 berkas uji konten lain | 458 | Tidak diubah |

### Semai lokal sungguhan

Perintahnya `node scripts/jejak-setara/semai.mjs --jalankan -- --local --persist-to <folder sementara>`, sesudah migrasi D1 lokal (`0001` sampai `0003`). Setiap basis data memakai folder sementara baru, yang dihapus sesudahnya.

```
A. Basis data baru
   semai pertama : Semai selesai. Bank awal (23 rujukan, 16 kejadian, 1 paket) hanya ditulis bila basis data ini belum pernah disemai.
                   Semai tambahan selesai. Kejadian tambahan (20 rujukan, 24 kejadian, 2 paket) sudah ada di basis data ini; baris yang sudah ada tidak pernah ditimpa.
                   Semai tambahan kedua selesai. Kejadian tambahan kedua (14 rujukan, 16 kejadian, 1 paket) sudah ada di basis data ini; baris yang sudah ada tidak pernah ditimpa.
                   Semai tambahan ketiga selesai. Kejadian tambahan ketiga (16 rujukan, 19 kejadian, 1 paket) sudah ada di basis data ini; baris yang sudah ada tidak pernah ditimpa.
                   rujukan 73, kejadian 75, versi 75, paket 5, isi paket 128 (40 di "Paket variasi 40"),
                   penanda semai_bank_awal, semai_tambahan_1, semai_tambahan_2, dan semai_tambahan_3;
                   K-57 sampai K-75 berstatus tinjau, JR-58 sampai JR-73 berstatus belum
   semai kedua   : keempat pesan yang sama, kode 0
   pemeriksaan   : potret seluruh isi keenam tabel semai (366 baris, termasuk waktu) sama persis
                   sebelum dan sesudah semai kedua, SHA-256 8110ce6a…

B. Basis data baru yang diberi K-57 buatan sendiri (draf)
   semai         : Semai selesai. Bank awal (…)
                   Semai tambahan selesai. Kejadian tambahan (…)
                   Semai tambahan kedua selesai. Kejadian tambahan kedua (…)
                   Semai tambahan ketiga ditunda: K-57 sudah ada di basis data ini. Hapus di konsol bila itu hanya
                   percobaan; bila tidak bisa dihapus, minta Sesi B menggeser nomornya. Deploy berikutnya akan mencoba lagi.
                   kejadian 57 (56 dari tiga bank lama dan K-57 buatan sendiri), rujukan 57,
                   penanda semai_bank_awal, semai_tambahan_1, dan semai_tambahan_2
   sesudah K-57 buatan sendiri dihapus, semai lagi:
                   Semai tambahan ketiga selesai. (…) — kejadian 75, rujukan 73, isi paket 128, keempat penanda

C. Basis data baru yang diberi JR-58 buatan sendiri, dengan GITHUB_ACTIONS=true
   semai         : ketiga pesan "selesai" bank lama, lalu
                   ::warning title=Semai tambahan ketiga::Semai tambahan ketiga ditunda: JR-58 sudah ada di basis data ini. (…)
```

Selama semai lokal, wrangler mencoba mengirim data pemakaian ke Cloudflare dan ditolak jaringan lingkungan agen. Itu tidak memengaruhi D1 lokal.

## Temuan

Tidak ada temuan yang menghalangi. Dua catatan kecil:

1. **Tabel paket berkepala kosong.** Tabel "Paket variasi 40" di `NASKAH-TAMBAHAN-3.md` memakai kepala kosong (`| | |`), jadi pembaca barunya di `naskah-urai.ts` membaca tabel itu langsung, tanpa melompati baris kepala.
2. **Status naskah berisi balasan.** Kolom Status di tabel Kejadian berbentuk `Disetujui (18 Des 2026, "Setuju: PB-3a")`, jadi uji pencocok menerima bentuk itu selain bentuk lama tanpa balasan.

## Berkas yang diserahkan

| Berkas | Baru atau diubah |
|---|---|
| `server/jejak-setara/seed/bank-tambahan-3.json` | Baru |
| `scripts/jejak-setara/semai.mjs` | Diubah (entri ketiga, kolom `sebelum_2`, pesan "tambahan kedua belum") |
| `app/jejak-setara/__tests__/konten/naskah-urai.ts` | Diubah (pembaca bank dan `NASKAH-TAMBAHAN-3.md`) |
| `app/jejak-setara/__tests__/konten/naskah-tambahan-3-cocok.test.ts` | Baru |
| `app/jejak-setara/__tests__/konten/bank-tambahan-3.test.ts` | Baru |
| `app/jejak-setara/__tests__/konten/bank-tambahan-2.test.ts` | Diubah (satu uji, P-23) |
| `docs/jejak-setara/specs/JS-05-semai-tambahan-3.md` | Diubah (status dan catatan Build) |
| `docs/jejak-setara/naskah/STATUS.md` | Diubah |
| `docs/jejak-setara/tests/JS-05-semai-tambahan-3-hasil.md` | Baru (laporan ini) |

## Daftar periksa manual (pemilik proyek, AC-12)

1. Sesudah push, buka tab Actions dan pastikan "Jejak: uji" hijau.
2. Buka ringkasan "Jejak: uji" dan lihat log langkah "Semai bank awal". Yang diharapkan: "Semai tambahan ketiga selesai". Bila ada peringatan "Semai tambahan ketiga ditunda", kirim isinya ke Sesi B.
3. Buka konsol uji, lalu menu Kejadian. Pastikan ada 75 kejadian, dan K-57 sampai K-75 berstatus Siap tinjau.
4. Buka menu Rujukan. Pastikan ada 73 rujukan, dan JR-58 sampai JR-73 berstatus Belum.
5. Buka menu Paket. Pastikan "Paket variasi 40" ada dengan 40 kejadian.
6. Buka satu kejadian dari setiap bentuk baru (misalnya K-57 urut, K-58 beberapa, K-59 dua, K-60 kelompok, K-61 susun, K-63 kalimat, dan K-64 pasang) dan lihat pratinjaunya. Jangan mengubah apa pun. Verifikasi rujukan dan penerbitan dilakukan Peninjau sesudahnya, di konsol.
7. Bila semuanya sesuai, balas "Diterima: semai tambahan ketiga".
