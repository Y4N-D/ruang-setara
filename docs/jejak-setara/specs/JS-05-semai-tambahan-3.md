# JS-05 — Semai tambahan ketiga

| | |
|---|---|
| Status | Disetujui 18 Desember 2026 (Gerbang 2). **Dibangun dan diuji 18 Desember 2026** di atas `main` commit `1db80ad`, dengan keputusan Lulus ([tests/JS-05-semai-tambahan-3-hasil.md](../tests/JS-05-semai-tambahan-3-hasil.md)). Di-push sebagai commit `64cbcaa`. AC-12 dikonfirmasi pemilik proyek 18 Desember 2026 dengan balasan "Diterima: semai tambahan ketiga". **Selesai** |
| Keputusan Gerbang 2 | Balasan "Spesifikasi disetujui: semai tambahan ketiga" (18 Des 2026): D-1 sampai D-5 dan penyesuaian satu uji lama di P-23 diterima tanpa perubahan |
| Sesi | B (Naskah dan rujukan). Rencana dan status ada di `docs/jejak-setara/naskah/STATUS.md`, bagian "Plan PB-3" dan "Keputusan Plan PB-3", bukan di `PLAN.md` (AGENTS bagian 4.1) |
| Asal | Permintaan PB-3 pemilik proyek (18 Des 2026): satu paket baru "Paket variasi 40" berisi 40 kejadian dengan delapan cara menjawab. Plan PB-3 disetujui 18 Des 2026 ("Setuju: PB-3", semua saran a); KT-B41 menetapkan cara semai ini. Naskah K-57 sampai K-75 disetujui per giliran pada 18 Des 2026: PB-3a, PB-3b, PB-3c (termasuk peninjauan khusus keselamatan anak K-71), dan PB-3d |
| Acuan | Salinan `main` dari GitHub, commit `b5aec20` ("PB-3d disetujui; menunggu kode konsol (Sesi B)"), sama dengan folder lokal pemilik proyek |
| Batas berkas | `docs/jejak-setara/naskah/`, `server/jejak-setara/seed/`, `scripts/jejak-setara/semai.mjs`, berkas berawalan `naskah-` atau `bank-` di `app/jejak-setara/__tests__/konten/`, serta spesifikasi ini dan laporan ujinya. Perubahan berkas lain ditulis sebagai Permintaan untuk Sesi A di `STATUS.md` |
| Syarat sebelum Build | Nomor kode di kedua konsol (KT-B40). **Terpenuhi 18 Des 2026**: pemilik proyek memeriksa konsol uji dan konsol produksi; keduanya berhenti di K-56 dan JR-57, dan belum ada paket bernama "Paket variasi 40". Jadi K-57 sampai K-75 dan JR-58 sampai JR-73 dipakai tanpa digeser |

## Ringkasan

Semai tambahan ketiga memasukkan ke-19 kejadian baru (K-57 sampai K-75), 16 rujukan barunya (JR-58 sampai JR-73), dan "Paket variasi 40" ke D1. Caranya sama dengan semai tambahan kedua (spesifikasi `JS-05-semai-tambahan-2.md`): sekali per basis data, semua atau tidak sama sekali, dan tidak pernah menimpa baris yang sudah ada. Isinya empat bagian:

1. **Berkas data** `server/jejak-setara/seed/bank-tambahan-3.json`, sama huruf demi huruf dengan naskah di `naskah/tambahan/` dan `NASKAH-TAMBAHAN-3.md`. Bentuk Langkah 1-nya sudah dikenal sejak semai kedua (JS-27).
2. **Daftar bank tambahan** di `scripts/jejak-setara/semai.mjs`: entri ketiga dengan penanda sendiri. Semai ketiga hanya berjalan bila bank awal, bank tambahan pertama, dan bank tambahan kedua sudah disemai di basis data itu, karena "Paket variasi 40" memakai kejadian dari bank awal dan bank kedua. SQL ketiga bank lama tetap sama byte demi byte.
3. **Uji konten**: dua berkas uji baru, satu pembaca baru di pembantu uji, dan satu penyesuaian kecil di uji daftar bank tambahan yang sudah ada (P-23).
4. **Naskah**: tidak ada perubahan isi. Catatan "nomor sementara" di `NASKAH-TAMBAHAN-3.md` diganti "nomor tetap" bersama spesifikasi ini.

Tidak ada layar baru, perubahan server, perubahan protokol, migrasi, atau perubahan alur kerja. Langkah "Semai bank awal" di "Jejak: uji" dan "Semai bank" di "Jejak: produksi" sudah menjalankan `semai.mjs --jalankan`, jadi semai ketiga ikut berjalan sesudah push (lingkungan uji) dan saat "Jejak: produksi" berikutnya (produksi). Server uji lokal tetap menyemai bank awal saja, karena `JEJAK_SEMAI_TANPA_TAMBAHAN=1` melewati semua bank tambahan.

## Kaitan PRD dan spesifikasi lain

| Acuan | Yang dipenuhi |
|---|---|
| Permintaan PB-3 dan Plan PB-3 (KT-B32 sampai KT-B41) | 19 kejadian baru dan "Paket variasi 40": lima kejadian per zona dan lima per bentuk |
| JS-27 (variasi jawaban) | Isi Langkah 1 kedelapan bentuk; diperiksa skema dan `periksaKejadian` yang sama dengan konsol |
| JFR-15, JFR-16 | Kejadian tambahan dengan dialog dua langkah dan kartu dampak, persis naskah yang disetujui |
| JFR-43 | Status awal `tinjau` (Siap tinjau), dengan satu versi `kerja` |
| JFR-45 | 16 rujukan baru: teks, sumber, catatan untuk Peninjau, dan status `belum` |
| JFR-46 | "Paket variasi 40", aktif (KT-B39) |
| Architecture JA-10, 10.6 | Isi bank masuk dari repositori sekali per basis data, lalu disunting di konsol. Catatan semai ketiga untuk bagian 3 dan 10.6 diminta lewat A-20 |
| AGENTS 7 dan 8 | Rujukan tidak pernah disemai atau ditandai terverifikasi |

## Berkas yang dibuat dan diubah

| Berkas | Baru atau diubah | Tahap | Isi |
|---|---|---|---|
| `docs/jejak-setara/specs/JS-05-semai-tambahan-3.md` | Baru | Gerbang 2 | Spesifikasi ini |
| `docs/jejak-setara/naskah/STATUS.md` | Diubah | Gerbang 2, Build, Test | Keputusan KT-B40, riwayat, Permintaan A-20 |
| `docs/jejak-setara/naskah/tambahan/NASKAH-TAMBAHAN-3.md` | Diubah | Gerbang 2 | Catatan "nomor tetap" (P-27) |
| `server/jejak-setara/seed/bank-tambahan-3.json` | Baru | Build | Bank tambahan ketiga (P-1 sampai P-8) |
| `scripts/jejak-setara/semai.mjs` | Diubah | Build | Entri ketiga daftar bank tambahan, kolom status `sebelum_2`, dan pesan "tambahan kedua belum" (P-9 sampai P-16); bagian ketiga bank lama tidak berubah |
| `app/jejak-setara/__tests__/konten/naskah-urai.ts` | Diubah | Build | Pembaca `NASKAH-TAMBAHAN-3.md` dan bank tambahan ketiga (P-24) |
| `app/jejak-setara/__tests__/konten/naskah-tambahan-3-cocok.test.ts` | Baru | Build | Bank tambahan ketiga sama dengan naskah (P-21) |
| `app/jejak-setara/__tests__/konten/bank-tambahan-3.test.ts` | Baru | Build | Aturan, paket, SQL, skenario SQLite, status, dan perintah (P-22) |
| `app/jejak-setara/__tests__/konten/bank-tambahan-2.test.ts` | Diubah | Build | Hanya uji "daftar bank tambahan" (P-9 di sana): memeriksa dua entri pertama, bukan seluruh daftar (P-23) |
| `docs/jejak-setara/tests/JS-05-semai-tambahan-3-hasil.md` | Baru | Test | Laporan uji |

Tidak disentuh: `bank-awal.json`, `bank-tambahan-1.json`, `bank-tambahan-2.json`, uji lain yang sudah ada (`bank-*.test.ts` selain satu uji di atas, `naskah-cocok.test.ts`, `naskah-tambahan-cocok.test.ts`, dan `naskah-tambahan-2-cocok.test.ts`), `app/jejak-setara/inti/`, `scripts/jejak-setara/server-lokal.mjs`, `package.json`, lockfile, alur kerja, `wrangler.jsonc`, migrasi, keempat dokumen utama, `PLAN.md`, `rilis/`, aset, serta kode dan dokumen Sehari Setara.

## Perilaku

### Bank tambahan ketiga (`server/jejak-setara/seed/bank-tambahan-3.json`)

- **P-1** Bank berisi `versi: 1`, 16 rujukan JR-58 sampai JR-73 berurutan, 19 kejadian K-57 sampai K-75 berurutan, dan satu paket "Paket variasi 40" (D-1).
- **P-2** Setiap teks kejadian sama huruf demi huruf dengan naskahnya di `naskah/tambahan/K-xx.md`, dengan aturan baca yang sama seperti semai tambahan kedua (P-2 di sana). Bagian yang dibandingkan: judul, situasi, kedua pertanyaan, isi Langkah 1 menurut bentuknya (P-3), petunjuk, pilihan dan "yang terjadi" Langkah 2, hak, kewajiban, topik, `zona`, `jenis`, dan `kartu.rujukan`.
- **P-3** **Langkah 1 per bentuk** sama dengan P-3 semai tambahan kedua (tabel bentuk, id menurut posisi baris, dan urutan kolom). Ke-19 naskah memakai tujuh bentuk: Dua pilihan ("Siapa yang benar?", K-59), Pilih kalimat (K-63, K-69, K-74), Pilih beberapa (K-58, K-66, K-75), Kelompokkan (K-60, K-68, K-72), Urutkan (K-57, K-62, K-73), Pasangkan (K-64, K-67, K-70), dan Susun kata (K-61, K-65, K-71). Label Kelompokkan K-72 adalah "Warga" dan "Petugas"; nomor labelnya tetap 0 untuk label pertama. Susun kata K-65 punya dua susunan benar, dan disimpan berurutan seperti di naskah.
- **P-4** `setTokoh` setiap kejadian sama dengan kolom kunci di tabel "Set tokoh dan latar titik" `NASKAH-TAMBAHAN-3.md`, berurutan seperti di tabel itu.
- **P-5** Setiap rujukan:
  - `teks` sama dengan kolom "Teks rujukan" tabel pustaka `NASKAH-TAMBAHAN-3.md` dan dengan teks rujukan di setiap naskah yang memakainya;
  - `sumber` dan `catatan` sama dengan kolom "Sumber" dan "Catatan untuk Peninjau" di tabel "Sumber dan catatan untuk pustaka konsol";
  - `kodeSehari` berisi `null`, karena kolom "Padanan Sehari" ke-16 rujukan itu "Baru".
- **P-6** "Paket variasi 40" memakai nama dan deskripsi D-1. Isinya 40 kode berurutan menurut kode: K-01, K-07, K-09, K-14, K-16, K-41 sampai K-56, dan K-57 sampai K-75, sama dengan tabel "Susunan Paket variasi 40" dan baris "Isi" di `NASKAH-TAMBAHAN-3.md`.
- **P-7** Format berkas sama dengan bank tambahan kedua: UTF-8 tanpa BOM, indentasi dua spasi, diakhiri satu baris baru, dan tanpa kata "terverifikasi". Urutan kolom kejadian sama dengan bank awal; `langkah1` mengikuti P-3.
- **P-8** Gabungan keempat bank (bank awal, ke-1, ke-2, lalu ke-3) diperiksa `periksaBank` dengan `KUNCI_ASET_DISETUJUI`. Hasilnya 0 galat dan 0 peringatan. Setiap kejadian bank ketiga sah menurut `skemaIsiKejadian` dan lolos `periksaKejadian` tanpa temuan, seperti yang sudah diperiksa di setiap giliran naskah. Kode kejadian, id rujukan, dan nama paket bank ketiga tidak sama dengan milik ketiga bank sebelumnya. "Paket variasi 40" memuat tepat lima kejadian per zona (Z1 sampai Z8) dan tepat lima per bentuk Langkah 1, dan lolos `periksaPaketPeta` terhadap `app/jejak-setara/peta/kampung.json`.

### Daftar bank tambahan di `semai.mjs`

- **P-9** `DAFTAR_TAMBAHAN` mendapat entri ketiga. Dua entri pertama tidak berubah sama sekali.

  | Ke | Berkas | Penanda | Izin | Syarat penanda lain | Judul peringatan | `nama` |
  |---|---|---|---|---|---|---|
  | 3 | `server/jejak-setara/seed/bank-tambahan-3.json` | `semai_tambahan_3` | `semai_tambahan_3_izin` | `semai_bank_awal`, `semai_tambahan_1`, dan `semai_tambahan_2` | `Semai tambahan ketiga` | `tambahan ketiga` |

  Catatan versinya D-2, dan keterangan baris pertama SQL-nya ada di tabel teks.
- **P-10** **SQL bank lama tidak berubah.** `teksSql(bank awal)`, `teksSqlTambahan(bank ke-1)`, `teksSqlTambahan(bank ke-2, entri ke-2)`, `sqlStatusTambahan(bank ke-1)`, dan `sqlStatusTambahan(bank ke-2, entri ke-2)` sama byte demi byte dengan keluaran `semai.mjs` di commit `b5aec20`. Uji membandingkan SHA-256 kelimanya dengan nilai di bagian "Catatan acuan", yang dicatat sebelum `semai.mjs` diubah.
- **P-11** `sqlSemaiTambahan(bank, tambahan)` untuk bank ke-3 selalu menghasilkan pernyataan yang sama untuk bank yang sama: **98 pernyataan**, berurutan satu izin, 16 rujukan, untuk setiap kejadian satu baris `kejadian` lalu satu versi (38), satu paket lalu 40 isinya, penanda, lalu penghapusan izin. Bentuknya sama dengan bank ke-2, dengan tiga perbedaan:
  - nama penanda dan izin menurut P-9;
  - izin mensyaratkan ketiga penanda lama, berurutan seperti di kolom syarat P-9;
  - `catatan_perubahan` versi menurut D-2, dan nilai penanda `{"versi":1,"rujukan":16,"kejadian":19,"paket":1}`.

  Kode itu sudah menyusun syarat izin dari daftar `syarat`, jadi bagian ini cukup dengan entri baru, tanpa mengubah fungsi.
- **P-12** **Izin dan semua atau tidak sama sekali.** Izin bank ke-3 hanya ditulis bila lima syarat terpenuhi bersama: penanda `semai_tambahan_3` belum ada; penanda `semai_bank_awal`, `semai_tambahan_1`, dan `semai_tambahan_2` ada; dan basis data belum memuat satu pun dari K-57 sampai K-75, JR-58 sampai JR-73, atau "Paket variasi 40". Aturan sisipan, penanda, semai ulang, dan semai terputus sama dengan semai tambahan kedua. Akibatnya, bank ke-3 tidak pernah menulis sebagian, tidak pernah menimpa suntingan konsol, dan tidak mengubah baris ketiga bank lama.
- **P-13** **Nilai yang ditulis** sama dengan semai tambahan kedua (P-13 di sana): id dengan `DASAR_ID` yang sama; rujukan berstatus `belum`; kejadian berstatus `tinjau`; satu versi `kerja` yang `isi_json`-nya sama dengan kejadian di berkas; paket aktif dengan isi berurutan 1–40. Isi paket mencari kejadian lewat kodenya, jadi K-01 sampai K-16 dan K-41 sampai K-56 yang sudah ada ikut tertaut tanpa diubah. Contoh id: K-57 → `c55fc502-85fe-5c1e-9ac3-e3cecf05367b`, versi kerja K-57 → `88d075f7-050e-58b8-9595-0010eb299205`, K-75 → `6c0ba495-b73d-5dd3-9753-814f62995963`, dan "Paket variasi 40" → `ca862158-aa96-5d6f-be0e-4a6556bc5f45`.
- **P-14** Aturan teks SQL tetap: semua teks lewat `kutip`; tidak ada `BEGIN`, `COMMIT`, atau kata "terverifikasi"; setiap `INSERT … SELECT` memiliki `WHERE`; dan setiap pernyataan paling besar 100.000 byte.
- **P-15** **Kueri status.** `sqlStatusTambahan(bank, tambahan)` untuk bank ke-3 menghasilkan satu kueri yang mengembalikan satu baris dengan lima kolom: `sudah` (penanda ke-3 ada), `awal` (penanda bank awal ada), `sebelum` (penanda ke-1 ada), `sebelum_2` (penanda ke-2 ada), dan `ada` (kode, id, dan nama paket bank ke-3 yang sudah ada, dipisah ", ", atau `NULL`). Kolom penanda lama diberi nama menurut urutannya di `syarat`: penanda tambahan pertama `sebelum`, penanda tambahan kedua `sebelum_2` (D-5). Kueri bank ke-1 dan ke-2 tetap persis seperti sekarang (P-10).
- **P-16** `pesanStatusTambahan(baris, bank, tambahan)` untuk bank ke-3 memilih pesan dengan urutan ini: `sudah` > 0 → selesai; `awal` = 0 → ditunda karena bank awal; `sebelum` = 0 → ditunda karena tambahan pertama; `sebelum_2` = 0 → ditunda karena tambahan kedua; ada kode yang bentrok → ditunda dengan daftar kode; selain itu, atau baris tidak terbaca → "tidak terbaca". Kolom `sebelum_2` hanya dibaca untuk bank yang syaratnya memuat penanda tambahan kedua, jadi pesan bank ke-2 tidak berubah. Setiap pesan membawa judul peringatan P-9. Pesan bank ke-1 dan ke-2 tidak berubah.

### Perintah semai

- **P-17** `--sql`, cara pakai, dan status perintah JS-05 tidak berubah. `--sql` tetap mencetak SQL bank awal saja.
- **P-18** `semai.mjs --jalankan [-- <bendera>]` tetap berjalan seperti P-18 semai tambahan kedua, kini dengan tiga bank tambahan: setiap berkas di `DAFTAR_TAMBAHAN` yang ada dibaca berurutan (bank yang tidak sah menghentikan perintah dengan kode 1 sebelum `wrangler` dijalankan, dengan pesan "tidak sah" bank itu); satu berkas SQL sementara berisi bank awal lalu setiap bank tambahan yang ada, berurutan, dijalankan sekali; lalu satu kueri status per bank tambahan yang ada, berurutan, masing-masing dengan satu pesan. Basis data kosong mendapat keempat bank dalam satu kali jalan. Bila hanya bank ke-1 dan ke-2 yang ada, perintah berjalan persis seperti sekarang.
- **P-19** **Server uji lokal.** `JEJAK_SEMAI_TANPA_TAMBAHAN=1` melewati ketiga bank tambahan, dengan perilaku yang sama seperti sekarang (P-19 semai tambahan kedua): berkas tidak dibaca, SQL berisi bank awal saja, tidak ada kueri status, dan pesan "dilewati" dicetak satu kali. Tidak perlu Permintaan perubahan `server-lokal.mjs`.
- **P-20** **Peringatan di GitHub.** Bila `GITHUB_ACTIONS` bernilai `true`, pesan peringatan bank ke-3 diawali `::warning title=Semai tambahan ketiga::`.
- **P-20a** Basis data yang dituju hanya ditentukan oleh bendera. Agen tidak pernah menjalankan semai dengan `--remote`.

### Uji dan pembantu uji

- **P-21** Uji `naskah-tambahan-3-cocok` membaca ke-19 naskah K-57 sampai K-75 dan `NASKAH-TAMBAHAN-3.md`, lalu memastikan:
  - setiap naskah tercantum di tabel "Kejadian" dengan judul dan bentuk yang sama dan status "Disetujui", dan tidak ada naskah K-57 ke atas di folder yang tidak tercantum;
  - isi bank tambahan ketiga memenuhi P-2 sampai P-6;
  - angka di "Pemeriksaan panjang" setiap naskah sama dengan hitungan ulang (`nilaiBagianPanjangBentuk`);
  - setiap teks rujukan di naskah sama dengan pustaka, dan setiap rujukan yang dipakai ulang ada di pustaka bank sebelumnya dengan teks yang sama;
  - tabel "Susunan Paket variasi 40" sama dengan isi paket di bank, termasuk bentuk setiap kejadian lama (K-01, K-07, K-09, K-14, dan K-16 berbentuk Pilih satu; K-41 sampai K-56 menurut bank tambahan kedua);
  - tangkapan layar yang disebut di bagian "Tangkapan layar pratinjau" ada di `tambahan/pratinjau/`.
- **P-22** Uji `bank-tambahan-3` memeriksa:
  - skema, format, dan P-8, termasuk `tempatkanKejadian` yang menempatkan ke-40 kejadian paket untuk tiga benih ruang;
  - SQL (P-10 sampai P-14), termasuk SHA-256 SQL dan kueri status bank lama;
  - skenario SQLite (P-25);
  - `sqlStatusTambahan` dan `pesanStatusTambahan` bank ketiga di setiap skenario, termasuk judul peringatan;
  - perintah `--jalankan` pada salinan sementara repositori dengan wrangler tiruan, seperti uji bank tambahan kedua: keempat bank, bank ketiga tidak sah, bank ketiga tanpa bank kedua, semai gagal, dan `JEJAK_SEMAI_TANPA_TAMBAHAN=1`.
- **P-23** **Satu uji lama disesuaikan.** Uji "daftar bank tambahan di semai.mjs (P-9)" di `bank-tambahan-2.test.ts` sekarang membandingkan seluruh `DAFTAR_TAMBAHAN` dengan tepat dua entri, sehingga gagal begitu entri ketiga ditambahkan. Uji itu diubah agar membandingkan dua entri pertama (`DAFTAR_TAMBAHAN.slice(0, 2)`), dengan nilai yang sama persis; pemeriksaan `Object.isFrozen` tetap untuk seluruh daftar. Uji lain di berkas itu tidak berubah: salinan repositorinya hanya berisi bank ke-1 dan ke-2, jadi perilakunya tetap sama. Uji yang sudah ada lainnya lulus tanpa diubah.
- **P-24** `naskah-urai.ts`: pembantu yang sudah ada tidak berubah perilakunya. Pembantu baru membaca tabel `NASKAH-TAMBAHAN-3.md` (kejadian, susunan paket, set tokoh, pustaka "Pustaka rujukan tambahan ketiga", sumber dan catatan, rujukan yang dipakai ulang, dan gambar) dan membaca bank tambahan ketiga. Pengurai naskah bentuk (`uraiNaskahBentuk`) dan hitungan panjang (`nilaiBagianPanjangBentuk`) dipakai apa adanya, karena kedelapan bentuk sudah dikenalinya.
- **P-25** Skenario SQLite memakai `node:sqlite` dan semua migrasi, dengan kondisi lewati yang sama seperti uji bank tambahan kedua:
  1. **Semai pertama:** bank awal, ke-1, ke-2, lalu ke-3 di basis data kosong menghasilkan 73 rujukan berstatus `belum`, 75 kejadian `tinjau`, 75 versi `kerja` yang isinya sama dengan berkas, 5 paket (16, 24, 40, 8, dan 40 isi), serta empat penanda, tanpa izin. Isi versi K-57 sampai K-75 yang dibaca kembali sah menurut `skemaIsiKejadian`, dan isi "Paket variasi 40" berurutan sama dengan P-6.
  2. **Ulang:** semai ulang tidak mengubah apa pun.
  3. **Suntingan konsol:** rujukan JR-58 ditandai terverifikasi, isi versi K-57 diubah, K-75 diarsipkan, dan isi "Paket variasi 40" dikurangi. Semua suntingan bertahan sesudah semai diulang.
  4. **Tabrakan:** dicoba satu per satu dengan kejadian K-57, rujukan JR-58, dan paket bernama "Paket variasi 40" yang sudah ada. Tidak ada baris bank ke-3 yang ditulis, penanda dan izin ke-3 tidak ada, ketiga bank lama tetap lengkap, dan `ada` menyebut baris yang bentrok. Sesudah baris itu dihapus, semai berikutnya menulis semuanya.
  5. **Tambahan kedua belum disemai:** bank awal, ke-1, dan ke-3 saja tidak menulis baris bank ke-3, dan pesannya "tambahan kedua belum". Sesudah keempat bank dijalankan, hasilnya sama dengan skenario 1.
  6. **Tambahan pertama belum disemai:** bank awal dan ke-3 saja tidak menulis baris bank ke-3, dan pesannya "tambahan pertama belum".
  7. **Bank awal belum disemai:** bank ke-3 saja tidak menulis apa pun, dan pesannya "bank awal belum".
  8. **Terputus:** izin ke-3 dan sebagian baris bank ke-3 sudah ada. Semai berikutnya melengkapi semuanya, sehingga hasilnya sama dengan skenario 1.
  9. **Basis data dengan tiga bank lama:** basis data yang sudah berisi bank awal, ke-1, dan ke-2 (seperti lingkungan uji dan produksi sekarang) mendapat bank ke-3 saja, dan baris bank lama tidak berubah sama sekali.

### Naskah

- **P-26** Tidak ada isi naskah yang berubah.
- **P-27** Catatan "Nomor sementara" di awal `NASKAH-TAMBAHAN-3.md` diganti catatan "Nomor tetap" dengan hasil pemeriksaan kedua konsol (KT-B40), dan tanda "nomor sementara" di bagian paket dan pustaka dihapus. Perubahan ini dibuat bersama spesifikasi ini.

## Beberapa pemain sekaligus

Tidak berlaku: semai tidak menyentuh ruang atau protokol. Dua semai bersamaan pada basis data yang sama tetap aman, karena sisipan yang bertabrakan tidak melakukan apa pun dan penanda ditulis sekali. Kejadian baru berstatus Siap tinjau, jadi tidak ada ruang biasa yang bisa memakainya sebelum Peninjau menerbitkannya.

## Status antarmuka

Tidak ada layar. Status perintah semai yang baru (status lain tetap):

| Status | Kapan | Keluaran | Kode keluar |
|---|---|---|---|
| Bank tambahan ketiga tidak sah | `--jalankan`, berkas bank ke-3 ada tetapi bentuk dasarnya salah | Pesan galat beserta alasannya | 1 |
| Berhasil, tambahan ketiga selesai | `wrangler` berhasil, penanda ke-3 ada | Pesan bank awal, pesan bank ke-1 dan ke-2, lalu pesan selesai bank ke-3 | 0 |
| Berhasil, tambahan ketiga ditunda | `wrangler` berhasil, penanda ke-3 belum ada | Pesan sebelumnya, lalu peringatan "ditunda" dengan alasannya | 0 |
| Berhasil, status ketiga tidak terbaca | Kueri status ke-3 gagal atau keluarannya tidak terbaca | Pesan sebelumnya, lalu peringatan "tidak terbaca" | 0 |
| Tambahan dilewati | `JEJAK_SEMAI_TANPA_TAMBAHAN` bernilai `1` dan sedikitnya satu berkas bank tambahan ada | Pesan bank awal, lalu pesan "dilewati" yang sudah ada, satu kali | Seperti JS-05 |

## Teks yang tampil (final)

1. **Isi 19 kejadian dan 16 rujukan:** persis naskah yang sudah disetujui. Semai tidak menambah atau mengubah satu kata pun.
2. **Paket dan catatan versi:** D-1 dan D-2. Teks ini tampil di konsol (daftar paket dan riwayat versi), dan nama paket juga tampil di dialog ruang baru dan latihan sendiri.
3. **Pesan perintah semai** untuk bank ke-3, untuk pengembang dan log alur kerja (D-4). Pesan bank ke-1 dan ke-2 tidak berubah.

| Status | Teks |
|---|---|
| Keterangan di baris pertama SQL bank ke-3 | `-- Semai tambahan ketiga Jejak Setara (lanjutan JS-05), dibuat oleh scripts/jejak-setara/semai.mjs dari server/jejak-setara/seed/bank-tambahan-3.json.` |
| Tidak sah (stderr) | `Bank tambahan ketiga tidak sah: {alasan}. Jalankan content:check:jejak untuk rinciannya.` |
| Selesai (stdout) | `Semai tambahan ketiga selesai. Kejadian tambahan ketiga (16 rujukan, 19 kejadian, 1 paket) sudah ada di basis data ini; baris yang sudah ada tidak pernah ditimpa.` (angka diambil dari bank) |
| Ditunda, kode sudah terpakai (peringatan) | `Semai tambahan ketiga ditunda: {daftar} sudah ada di basis data ini. Hapus di konsol bila itu hanya percobaan; bila tidak bisa dihapus, minta Sesi B menggeser nomornya. Deploy berikutnya akan mencoba lagi.` `{daftar}` berurutan seperti di bank: kejadian, rujukan, lalu paket |
| Ditunda, bank awal belum (peringatan) | `Semai tambahan ketiga ditunda: bank awal belum disemai di basis data ini.` |
| Ditunda, tambahan pertama belum (peringatan) | `Semai tambahan ketiga ditunda: semai tambahan pertama belum ada di basis data ini.` |
| Ditunda, tambahan kedua belum (peringatan, baru) | `Semai tambahan ketiga ditunda: semai tambahan kedua belum ada di basis data ini.` |
| Tidak terbaca (peringatan) | `Status semai tambahan ketiga tidak terbaca. Lihat daftar kejadian di konsol untuk memastikan K-57 sampai K-75 sudah ada.` (kode pertama dan terakhir diambil dari bank) |

Bila `GITHUB_ACTIONS` bernilai `true`, setiap teks peringatan bank ke-3 diawali `::warning title=Semai tambahan ketiga::` (P-20). Semua teks kecuali "tambahan kedua belum" sudah dihasilkan fungsi pesan bank lanjutan yang ada sekarang dari isian `nama`.

## Data, protokol, API, dan migrasi

### Bentuk `bank-tambahan-3.json`

Sama dengan bank tambahan kedua (`versi`, `rujukan[]`, `kejadian[]`, `paket[]`). `kejadian[]` persis `IsiKejadian` JS-27, dengan `langkah1` berbentuk `dua`, `kalimat`, `beberapa`, `kelompok`, `urut`, `pasang`, atau `susun` (P-3). Perkiraan dari naskah: sekitar 75 KB.

### SQL semai tambahan ketiga

Sama dengan bagian "SQL semai tambahan kedua" spesifikasi semai tambahan kedua, dengan `semai_tambahan_2` diganti `semai_tambahan_3`, `semai_tambahan_2_izin` diganti `semai_tambahan_3_izin`, catatan versi D-2, dan syarat izin yang memuat ketiga penanda lama:

```sql
INSERT INTO pengaturan (kunci, nilai_json) SELECT 'semai_tambahan_3_izin', '{}' WHERE {belum} AND EXISTS (SELECT 1 FROM pengaturan WHERE kunci = 'semai_bank_awal') AND EXISTS (SELECT 1 FROM pengaturan WHERE kunci = 'semai_tambahan_1') AND EXISTS (SELECT 1 FROM pengaturan WHERE kunci = 'semai_tambahan_2') AND {bebas} ON CONFLICT (kunci) DO NOTHING;
… (16 rujukan, 19 kejadian dan versinya, paket dan 40 isinya, seperti bank ke-2)
INSERT INTO pengaturan (kunci, nilai_json) SELECT 'semai_tambahan_3', '{"versi":1,"rujukan":16,"kejadian":19,"paket":1}' WHERE {izin} ON CONFLICT (kunci) DO NOTHING;
DELETE FROM pengaturan WHERE kunci = 'semai_tambahan_3_izin';
```

Kueri status bank ke-3:

```sql
SELECT (SELECT count(*) FROM pengaturan WHERE kunci = 'semai_tambahan_3') AS sudah, (SELECT count(*) FROM pengaturan WHERE kunci = 'semai_bank_awal') AS awal, (SELECT count(*) FROM pengaturan WHERE kunci = 'semai_tambahan_1') AS sebelum, (SELECT count(*) FROM pengaturan WHERE kunci = 'semai_tambahan_2') AS sebelum_2, (SELECT group_concat(x, ', ') FROM (SELECT kode AS x FROM kejadian WHERE kode IN ({kode}) UNION ALL SELECT id FROM rujukan WHERE id IN ({id}) UNION ALL SELECT nama FROM paket WHERE nama IN ({nama}))) AS ada;
```

Penyusunan SQL sebagai teks tetap pengecualian Architecture 17, seperti JS-05.

### `scripts/jejak-setara/semai.mjs`

Ekspor yang sudah ada tetap, dengan isi dan keluaran yang sama bila dipanggil seperti sekarang. Perubahan:

| Bagian | Perubahan |
|---|---|
| `DAFTAR_TAMBAHAN` | Entri ketiga P-9; dua entri pertama tidak berubah, dan seluruh daftar tetap dibekukan |
| `sqlStatusTambahan` | Kolom penanda lama diberi nama `sebelum`, `sebelum_2`, dan seterusnya menurut urutan di `syarat` (D-5). Untuk bank ke-2 hasilnya tetap `sebelum` saja, jadi kuerinya sama byte demi byte |
| Pesan status bank lanjutan | Membaca `sebelum_2` hanya untuk bank yang syaratnya memuat penanda tambahan kedua, dan menambah pesan "tambahan kedua belum" |

Skrip tetap hanya memakai modul bawaan Node.

### Protokol, API, dan migrasi

Tidak ada. Tabelnya dari migrasi yang sudah ada. Isi kejadian bentuk baru sudah didukung server dan klien sejak JS-27, dan paket berisi 40 kejadian sudah ada sejak semai tambahan pertama ("Paket lengkap 40").

## Aset

Tidak ada aset baru. Semua kunci `setTokoh` K-57 sampai K-75 sudah ada di `KUNCI_ASET_DISETUJUI` (KT-B38) dan sudah diperiksa `periksaKejadian` di setiap giliran naskah.

## Keamanan dan privasi

- Tidak ada data pribadi, akun, atau rahasia di berkas data maupun SQL.
- Rujukan selalu disemai berstatus `belum`, dan kata "terverifikasi" tidak ada di bank maupun SQL (AGENTS 7). Hanya Peninjau yang memverifikasi di konsol, sesudah mencocokkan dengan JDIH.
- Agen tidak pernah menjalankan semai dengan `--remote`. Semai ke lingkungan uji dan produksi hanya dijalankan alur kerja yang dipicu pemilik proyek.
- K-71 (ikan disetrum) melewati peninjauan khusus keselamatan anak di giliran PB-3c; semai tidak mengubah isinya.

## Risiko

1. **Kode terpakai di antara pemeriksaan dan semai.** Pada 18 Des 2026 kedua konsol berhenti di K-56 dan JR-57. Bila sebelum push Build ada kejadian atau rujukan baru dibuat di konsol mana pun, konsol memberinya K-57 atau JR-58, dan pola semua atau tidak sama sekali menunda ke-19 kejadian di basis data itu. Akibatnya bukan kerusakan data, melainkan peringatan "ditunda" di setiap deploy. Karena itu, sampai semai ketiga berjalan di kedua basis data, jangan membuat kejadian atau rujukan baru di konsol (usulan 9a Plan PB-3).
2. **Produksi.** Produksi mendapat bank ke-3 saat "Jejak: produksi" berikutnya, lewat "Semai bank" sebelum "Deploy Worker produksi". Kejadian baru berstatus Siap tinjau, jadi ruang biasa tidak memakainya sampai Peninjau menerbitkannya. "Paket variasi 40" juga memuat K-41 sampai K-56: bila verifikasi JR-44 sampai JR-57 dan penerbitan K-41 sampai K-56 di produksi ("Yang masih ditunggu" butir 41) belum selesai, langkah itu juga harus selesai sebelum paket dipakai ruang biasa. Catatan untuk rilis berikutnya diminta lewat A-20.
3. **Rujukan belum diverifikasi.** JR-58 sampai JR-73 dipra-periksa Sesi B dari salinan naskah undang-undang (JDIH Kemenkeu, peraturan.go.id, BPK, kompilasi DPR) dan beberapa sumber sekunder (catatan per naskah). JR-68 (Pasal 24 ayat (1) UUD) dibaca dari ingatan dan harus dicocokkan dengan naskah Perubahan Ketiga. Peninjau tetap mencocokkan semuanya dengan JDIH di konsol.
4. **Perubahan undang-undang.** Diperiksa 18 Des 2026: RUU Perubahan Ketiga UU LLAJ masih dibahas Panja Komisi V (JR-62 sampai JR-64); RUU perubahan UU 8/1999 masih disusun DPR, dan Pasal 8 UU itu sedang diuji di MK (JR-66, tidak memakai Pasal 8); RUU perubahan UU Sisdiknas (JR-60); revisi UU 14/2008 sedang disiapkan pemerintah (JR-73). RUU Perubahan Kedua UU Kejaksaan sudah dicabut dari Prolegnas Prioritas 2026 (JR-67). Bila salah satunya disahkan sebelum semai produksi, rujukannya ditinjau ulang.
5. **Pekerjaan Peninjau.** 16 rujukan dan 19 kejadian per basis data, perkiraannya 40–50 menit.

## Di luar cakupan

- Catatan Architecture 3 dan 10.6, catatan rilis berikutnya, dan `PLAN.md` (A-20, Sesi A).
- Alur kerja dan nama langkah semai di "Jejak: uji" dan "Jejak: produksi".
- Verifikasi rujukan dan penerbitan kejadian (Peninjau, di konsol).
- Perubahan ketiga bank lama.
- Paket lain dari ke-19 kejadian; bisa dibuat di konsol.

## DRAF untuk ditinjau pemilik proyek

### D-1 Teks paket

| Nama paket | Deskripsi | Isi |
|---|---|---|
| Paket variasi 40 | Empat puluh kejadian dengan delapan cara menjawab, lima di setiap zona. | K-01, K-07, K-09, K-14, K-16, K-41 sampai K-56, K-57 sampai K-75 |

Nama dan deskripsi (71 karakter, batas 160) sudah disetujui di Plan PB-3 (KT-B39).

### D-2 Catatan versi

Catatan perubahan versi pertama setiap kejadian K-57 sampai K-75: `Kejadian tambahan dari repositori (semai tambahan 3)`.

### D-3 Urutan pilihan disimpan menurut naskah

Sama dengan semai tambahan kedua: urutan baris di naskah disimpan apa adanya, karena letak pilihan benar dan tepat sudah direncanakan di "Rencana posisi pilihan" `NASKAH-TAMBAHAN-3.md` (Langkah 2 tepat di 2a enam kali, 2b enam kali, dan 2c tujuh kali). Dua pilihan dan Pilih kalimat tampil dengan urutan tetap di ronde (JS-27); bentuk lain diacak per pemain. Urutkan disimpan menurut urutan benar, dan Susun kata menurut huruf kepingan.

### D-4 Pesan semai tambahan ketiga

Teks di tabel "Teks yang tampil", butir 3. Pesan ini terbaca di log dan ringkasan alur kerja, bukan oleh siswa atau guru. Kata "ketiga" membedakannya dari pesan bank tambahan pertama dan kedua.

### D-5 Nama kolom status `sebelum_2`

Kueri status bank ke-2 sudah memakai kolom `sebelum` untuk penanda tambahan pertama. Bank ke-3 memakai kolom yang sama untuk penanda tambahan pertama, dan kolom baru `sebelum_2` untuk penanda tambahan kedua, agar kueri bank ke-2 tidak berubah dan pesan bisa menyebut bank mana yang belum disemai.

## Keputusan yang diperlukan di gerbang ini

Tidak ada pilihan baru. KT-B40 (nomor kode) sudah terjawab 18 Des 2026, dan cara semai sudah ditetapkan KT-B41. Pemilik proyek cukup menilai spesifikasi ini, termasuk D-1 sampai D-5 dan penyesuaian satu uji lama di P-23, lalu membalas "Spesifikasi disetujui: semai tambahan ketiga" atau menulis revisi.

## Catatan acuan (18 Desember 2026)

SHA-256 dari `main` commit `b5aec20`, sebelum `semai.mjs` diubah (P-10). Kelimanya harus tetap sama sesudah Build:

| Keluaran | SHA-256 |
|---|---|
| `teksSql(bank awal)` | `aef837464bcdde4940b7d80a676521fd36d7feafae577c448b82b50c52a60abe` |
| `teksSqlTambahan(bank ke-1)` | `7027835d8502a4aa405a10c84dba836e4c74dee6d65f2d7ce89460ba7b4a0f78` |
| `teksSqlTambahan(bank ke-2, entri ke-2)` | `316f70be5b23567d44f3274240964c4c439bef6ad23ac9db441cb1061c24a887` |
| `sqlStatusTambahan(bank ke-1)` | `b193084b666eec04262086623a3d485cad2e5ff55c13421f2efa10fda5479bc8` |
| `sqlStatusTambahan(bank ke-2, entri ke-2)` | `1f7158452fa3173206de3ec85db973c3d929ea94d85ba90f68dc7051e7b048c2` |

SHA-256 berkas bank lama (AC-13): `bank-awal.json` `f8cdc4b26e329defe14d7a05f63c0896c1e4fd98feb53fa67d3226239a09ddd1`, `bank-tambahan-1.json` `8c6a1f7f856b732527694b4bcf3acb1fd2ee9688d0b580a1f3647098db87e1e5`, dan `bank-tambahan-2.json` `8d33d250501d7b2b77d177d76a4b09a3e165923b6e53cdbd62db2677a92e5369`.

Pembanding uji konten sebelum Build: `content:check:jejak` 15 berkas dan 506 uji lulus.

## Catatan Build (18 Desember 2026)

- Kelima SHA-256 di "Catatan acuan" tetap sama sesudah `semai.mjs` diubah, dan `bank-tambahan-3.test.ts` memeriksanya bersama SHA-256 ketiga berkas bank lama.
- `bank-tambahan-3.json` dibuat dari naskah lewat pengurai uji (`uraiNaskahBentuk` dan `uraiNaskahTambahan3Md`), lalu ditulis dengan `JSON.stringify(bank, null, 2)` dan satu baris baru (P-7). Skrip pembuatnya sementara dan tidak ikut diserahkan; `naskah-tambahan-3-cocok.test.ts` menjaga kesamaannya dengan naskah.
- Kolom status bank tambahan ke-n diberi nama `sebelum` untuk syarat tambahan pertama dan `sebelum_2` untuk syarat tambahan kedua (D-5). Kueri status bank kedua tidak memuat `sebelum_2`, jadi SHA-256-nya tetap.
- Pembantu baru di `naskah-urai.ts`: `JALUR_BANK_TAMBAHAN_3`, `bacaBankTambahan3`, dan `uraiNaskahTambahan3Md`. Pembantu lama tidak berubah. Tabel "Paket variasi 40" berkepala kosong, jadi dibaca langsung tanpa melompati baris kepala.
- Wrangler tiruan di uji perintah membedakan kueri status bank ketiga dari kata `semai_tambahan_3`, karena kueri bank ketiga juga menyebut penanda kedua.

## Kriteria penerimaan

- [ ] AC-1 `bank-tambahan-3.json` ada, sah menurut skema, dan berisi 16 rujukan, 19 kejadian, serta 1 paket berurutan, dengan format P-7 (P-1, P-7).
- [ ] AC-2 Isi bank ketiga sama huruf demi huruf dengan naskah dan `NASKAH-TAMBAHAN-3.md` untuk ketujuh bentuk, termasuk urutan dan id, dan angka "Pemeriksaan panjang" sama dengan hitungan ulang (P-2 sampai P-6, P-21).
- [ ] AC-3 Gabungan keempat bank lolos `periksaBank` dengan 0 galat dan 0 peringatan, setiap kejadian bank ketiga lolos `skemaIsiKejadian` dan `periksaKejadian` tanpa temuan, dan tidak ada kode, id, atau nama paket kembar (P-8).
- [ ] AC-4 "Paket variasi 40" sesuai D-1 dan P-6: lima kejadian per zona dan lima per bentuk, lolos `periksaPaketPeta`, dan `tempatkanKejadian` menempatkan ke-40 kejadiannya untuk tiga benih ruang.
- [ ] AC-5 SQL dan kueri status ketiga bank lama sama byte demi byte dengan "Catatan acuan" (P-10), dan SQL bank ketiga sesuai P-11 sampai P-14: 98 pernyataan, selalu sama, tiap pernyataan paling besar 100.000 byte, tanpa `BEGIN`, `COMMIT`, atau "terverifikasi".
- [ ] AC-6 Kesembilan skenario SQLite P-25 lulus.
- [ ] AC-7 Di setiap skenario, `sqlStatusTambahan` dan `pesanStatusTambahan` bank ketiga menghasilkan nilai dan teks menurut tabel teks, termasuk awalan `::warning title=Semai tambahan ketiga::` bila `GITHUB_ACTIONS` bernilai `true`, dan pesan bank pertama dan kedua tidak berubah (P-15, P-16, P-20).
- [ ] AC-8 Perintah sesuai P-17 sampai P-19: `--sql` tidak berubah; keempat bank dalam satu berkas SQL; satu kueri status per bank tambahan; bank ketiga tidak sah menghasilkan pesan dan kode 1 tanpa menjalankan wrangler; dan `JEJAK_SEMAI_TANPA_TAMBAHAN=1` melewati ketiga bank tambahan dengan satu pesan "dilewati".
- [ ] AC-9 Uji yang sudah ada lulus; satu-satunya yang diubah adalah uji "daftar bank tambahan" di `bank-tambahan-2.test.ts` menurut P-23.
- [ ] AC-10 Perintah resmi lulus: `content:check:jejak`, `test:jejak`, `test:jejak:server`, dan `build:jejak`.
- [ ] AC-11 Semai lokal sungguhan dengan `wrangler`, `--local`, dan folder sementara: semai pertama menulis keempat bank dan mencetak ketiga pesan "selesai"; semai kedua tidak mengubah apa pun; di folder lain yang sudah diberi K-57 buatan sendiri, bank ketiga mencetak peringatan "ditunda" yang menyebut K-57, dan bank pertama dan kedua tetap "selesai". Bila lingkungan agen tidak bisa menjalankan D1 lokal, laporan uji mencatatnya, dan AC-12 menjadi buktinya.
- [ ] AC-12 Sesudah pemilik proyek push, "Jejak: uji" hijau, dan salah satu dari dua hal berikut terlihat: konsol uji menampilkan K-57 sampai K-75 Siap tinjau, JR-58 sampai JR-73 belum diverifikasi, dan "Paket variasi 40"; atau ringkasan alur kerja memuat peringatan "Semai tambahan ketiga ditunda" yang menyebut kode yang bentrok.
- [ ] AC-13 Tidak ada berkas di luar batas berkas yang berubah, dan `bank-awal.json`, `bank-tambahan-1.json`, serta `bank-tambahan-2.json` tetap sama (SHA-256 di "Catatan acuan").

## Rencana uji

### Uji konten (Vitest di Node, `app/jejak-setara/__tests__/konten/`)

| Berkas | Isi |
|---|---|
| `naskah-tambahan-3-cocok.test.ts` | P-21: daftar dan status naskah, isi kejadian per naskah (19 uji, ketujuh bentuk), susunan paket, set tokoh, pustaka (teks, sumber, catatan, padanan, rujukan dipakai ulang), angka "Pemeriksaan panjang", dan tangkapan layar |
| `bank-tambahan-3.test.ts` | P-7, P-8, D-1; SHA-256 SQL dan kueri status bank lama (P-10); bentuk dan aturan SQL bank ketiga (P-11 sampai P-14); skenario SQLite P-25; status dan pesan (P-15, P-16, P-20); perintah pada salinan sementara repositori (P-18, P-19) |
| `bank-tambahan-2.test.ts` | Hanya uji daftar bank tambahan, disesuaikan menurut P-23 |
| Uji lain yang sudah ada | Dijalankan tanpa perubahan, sebagai bukti AC-9 |

### Perintah di tahap Test

1. `content:check:jejak`
2. `test:jejak`
3. `test:jejak:server`
4. `build:jejak`
5. Semai lokal sungguhan (AC-11): `node scripts/jejak-setara/semai.mjs --jalankan -- --local --persist-to <folder sementara>`, dijalankan dua kali, lalu sekali lagi di folder lain yang sudah diberi K-57. Agen tidak menjalankan `--remote`.

`test:e2e:jejak` dan `sim:beban` tidak diperlukan, karena tidak ada layar, protokol, atau inti ruang yang berubah, dan server uji lokalnya tetap menyemai bank awal saja (AGENTS 4.4 butir 6).

### Daftar periksa manual (pemilik proyek)

- Sesudah push, buka tab Actions dan pastikan "Jejak: uji" hijau. Lihat juga apakah ringkasannya memuat peringatan "Semai tambahan ketiga".
- Buka konsol uji. Pastikan K-57 sampai K-75 berstatus Siap tinjau, JR-58 sampai JR-73 belum diverifikasi, dan "Paket variasi 40" ada dengan 40 kejadian. Buka satu kejadian dari setiap bentuk dan lihat pratinjaunya. Jangan mengubah apa pun; verifikasi dan penerbitan dilakukan Peninjau sesudahnya.
