# JS-05 — Semai tambahan kedua

| | |
|---|---|
| Status | Disetujui 14 Desember 2026 (Gerbang 2). **Dibangun dan diuji 14 Desember 2026** di atas `main` commit `751b813`, dengan keputusan Lulus ([tests/JS-05-semai-tambahan-2-hasil.md](../tests/JS-05-semai-tambahan-2-hasil.md)). Di-push sebagai commit `81f03b6`. AC-12 dikonfirmasi pemilik proyek 15 Desember 2026 dengan balasan "Diterima: semai tambahan kedua". **Selesai** |
| Keputusan Gerbang 2 | Balasan "Spesifikasi disetujui: semai tambahan kedua" dengan KT-B31 dijawab a (14 Des 2026): D-1 sampai D-4 diterima tanpa perubahan. Hasil pemeriksaan KT-B31: konsol uji dan konsol produksi sama-sama berisi 40 kejadian (kode terbesar K-40) dan 43 rujukan (id terbesar JR-43), jadi nomor tidak digeser dan Revisi 1 tidak diperlukan |
| Sesi | B (Naskah dan rujukan). Rencana dan status ada di `docs/jejak-setara/naskah/STATUS.md`, bagian "Plan PB-2" dan "Keputusan Plan PB-2", bukan di `PLAN.md` (AGENTS bagian 4.1) |
| Asal | Permintaan PB-2 di spesifikasi JS-27 (P-1 sampai P-9, Lampiran A dan B). Plan PB-2 disetujui 13 Des 2026 ("Setuju: PB-2", semua saran a); KT-B29a menetapkan cara semai ini. Naskah K-41 sampai K-56 disetujui per giliran: PB-2a dan PB-2b (14 Des 2026), PB-2c (14 Des 2026), dan PB-2d (14 Des 2026) |
| Acuan | Salinan `main` dari GitHub, commit `1e1d328` ("PB-2d: naskah K-55 dan K-56 (Sesi B)") |
| Batas berkas | `docs/jejak-setara/naskah/`, `server/jejak-setara/seed/`, `scripts/jejak-setara/semai.mjs`, berkas berawalan `naskah-` atau `bank-` di `app/jejak-setara/__tests__/konten/`, serta spesifikasi ini dan laporan ujinya. Perubahan berkas lain ditulis sebagai Permintaan untuk Sesi A di `STATUS.md` |
| Syarat sebelum Build | Jawaban KT-B31 (kode di konsol uji). Bila ada kode yang bentrok dan tidak bisa dihapus, nomor naskah digeser lebih dulu (KT-B31 a), dan spesifikasi ini mendapat Revisi 1 yang hanya mengganti nomor. **Terpenuhi 14 Des 2026**: tidak ada kode yang bentrok |

## Ringkasan

Semai tambahan kedua memasukkan ke-16 kejadian bentuk baru (K-41 sampai K-56), 14 rujukan barunya (JR-44 sampai JR-57), dan "Paket variasi 8" ke D1. Caranya sama dengan semai tambahan pertama (spesifikasi `JS-05-semai-tambahan.md`): sekali per basis data, semua atau tidak sama sekali, dan tidak pernah menimpa baris yang sudah ada. Isinya empat bagian:

1. **Berkas data** `server/jejak-setara/seed/bank-tambahan-2.json`, sama huruf demi huruf dengan naskah di `naskah/tambahan/` dan `NASKAH-TAMBAHAN-2.md`, dengan Langkah 1 berbentuk JS-27 (P-1 sampai P-9).
2. **Daftar bank tambahan** di `scripts/jejak-setara/semai.mjs`: bank tambahan pertama lalu kedua, masing-masing dengan penanda sendiri. Semai kedua hanya berjalan bila bank awal dan bank tambahan pertama sudah disemai di basis data itu. SQL bank awal dan bank tambahan pertama tetap sama byte demi byte.
3. **Uji konten**: dua berkas uji baru dan pembantu uji yang diperluas untuk ketujuh bentuk, tanpa mengubah perilaku lamanya.
4. **Naskah**: tidak ada perubahan isi. Status K-55 dan K-56 di `NASKAH-TAMBAHAN-2.md` dicatat "Disetujui" bersama spesifikasi ini.

Tidak ada layar baru, perubahan server, perubahan protokol, migrasi, atau perubahan alur kerja. Langkah "Semai bank awal" di "Jejak: uji" dan "Semai bank" di "Jejak: produksi" sudah menjalankan `semai.mjs --jalankan`, jadi semai kedua ikut berjalan sesudah push (lingkungan uji) dan saat rilis v1.3 (produksi). Server uji lokal tetap menyemai bank awal saja, karena `JEJAK_SEMAI_TANPA_TAMBAHAN=1` kini melewati kedua bank tambahan.

## Kaitan PRD dan spesifikasi lain

| Acuan | Yang dipenuhi |
|---|---|
| JS-27 Permintaan PB-2 | 16 kejadian untuk ketujuh bentuk Langkah 1, masing-masing dua naskah per zona, dan "Paket variasi 8" |
| JS-27 P-1 sampai P-9 | Isi Langkah 1 per bentuk; diperiksa skema dan `periksaKejadian` yang sama dengan konsol |
| JFR-15, JFR-16 | Kejadian tambahan dengan dialog dua langkah dan kartu dampak, persis naskah yang disetujui |
| JFR-43 | Status awal `tinjau` (Siap tinjau), dengan satu versi `kerja` |
| JFR-45 | 14 rujukan baru: teks, sumber, catatan untuk Peninjau, dan status `belum` |
| JFR-46 | "Paket variasi 8", aktif (KT-B27a) |
| Architecture JA-10, 10.6 | Isi bank masuk dari repositori sekali per basis data, lalu disunting di konsol. Catatan semai kedua untuk bagian 3 dan 10.6 diminta lewat A-19 |
| AGENTS 7 dan 8 | Rujukan tidak pernah disemai atau ditandai terverifikasi |

## Berkas yang dibuat dan diubah

| Berkas | Baru atau diubah | Tahap | Isi |
|---|---|---|---|
| `docs/jejak-setara/specs/JS-05-semai-tambahan-2.md` | Baru | Gerbang 2 | Spesifikasi ini |
| `docs/jejak-setara/naskah/STATUS.md` | Diubah | Gerbang 2, Build, Test | Keputusan, riwayat, KT-B31 |
| `docs/jejak-setara/naskah/tambahan/NASKAH-TAMBAHAN-2.md` | Diubah | Gerbang 2 | Status K-55 dan K-56 "Disetujui", dan catatan RUU (P-27) |
| `server/jejak-setara/seed/bank-tambahan-2.json` | Baru | Build | Bank tambahan kedua (P-1 sampai P-8) |
| `scripts/jejak-setara/semai.mjs` | Diubah | Build | Daftar bank tambahan, semai kedua, dan statusnya (P-9 sampai P-20); bagian bank awal dan bank tambahan pertama tidak berubah |
| `app/jejak-setara/__tests__/konten/naskah-urai.ts` | Diubah | Build | Pengurai naskah ketujuh bentuk, pembaca `NASKAH-TAMBAHAN-2.md`, dan pembaca bank tambahan kedua (P-23) |
| `app/jejak-setara/__tests__/konten/naskah-tambahan-2-cocok.test.ts` | Baru | Build | Bank tambahan kedua sama dengan naskah (P-21) |
| `app/jejak-setara/__tests__/konten/bank-tambahan-2.test.ts` | Baru | Build | Aturan, paket, SQL, skenario SQLite, status, dan perintah (P-22) |
| `docs/jejak-setara/tests/JS-05-semai-tambahan-2-hasil.md` | Baru | Test | Laporan uji |

Tidak disentuh: `bank-awal.json`, `bank-tambahan-1.json`, uji yang sudah ada (`bank-*.test.ts`, `naskah-cocok.test.ts`, dan `naskah-tambahan-cocok.test.ts`), `app/jejak-setara/inti/`, `scripts/jejak-setara/server-lokal.mjs`, `package.json`, lockfile, alur kerja, `wrangler.jsonc`, migrasi, keempat dokumen utama, `PLAN.md`, `rilis/`, aset, serta kode dan dokumen Sehari Setara.

## Perilaku

### Bank tambahan kedua (`server/jejak-setara/seed/bank-tambahan-2.json`)

- **P-1** Bank berisi `versi: 1`, 14 rujukan JR-44 sampai JR-57 berurutan, 16 kejadian K-41 sampai K-56 berurutan, dan satu paket "Paket variasi 8" (D-1).
- **P-2** Setiap teks kejadian sama huruf demi huruf dengan naskahnya di `naskah/tambahan/K-xx.md`, dengan aturan baca yang sama seperti semai tambahan pertama (P-2 di sana): situasi satu paragraf, sel tabel dipangkas, dan petikan “…” dibiarkan apa adanya. Bagian yang dibandingkan: judul, situasi, kedua pertanyaan, isi Langkah 1 menurut bentuknya (P-3), petunjuk, pilihan dan "yang terjadi" Langkah 2, hak, kewajiban, topik, `zona`, `jenis`, dan `kartu.rujukan`.
- **P-3** **Langkah 1 per bentuk.** `bentuk` diambil dari baris "Bentuk Langkah 1" di Ringkasan naskah. Id diberikan menurut posisi baris tabel naskah (D-3), dan urutan kolom mengikuti contoh Lampiran A spesifikasi JS-27.

  | Bentuk di naskah | `bentuk` | Isi |
  |---|---|---|
  | Dua pilihan (Benar atau salah) dan Dua pilihan ("Siapa yang benar?") | `dua` | `pertanyaan` dari baris "Pertanyaan:"; dua `opsi` `1a` dan `1b` dari tabel `Pilihan · Benar · Umpan balik` ("Ya" menjadi `benar: true`) |
  | Pilih kalimat | `kalimat` | Tiga `opsi` `1a` sampai `1c` dari tabel `Kalimat situasi · Benar · Umpan balik`; gabungan ketiganya sama dengan situasi (`KALIMAT_TIDAK_COCOK` tidak boleh muncul) |
  | Pilih beberapa | `beberapa` | Empat `opsi` `1a` sampai `1d` dari tabel `Pilihan · Benar · Umpan balik`, dengan dua atau tiga "Ya" |
  | Kelompokkan | `kelompok` | `kelompok` dari baris "Kelompok: A · B"; empat `opsi` `1a` sampai `1d` dari tabel `Pernyataan · Kelompok · Umpan balik`, dengan `kelompok` berupa nomor label (0 untuk label pertama) |
  | Urutkan | `urut` | Empat `opsi` `1a` sampai `1d` dari tabel `Urutan · Langkah · Umpan balik`, berurutan menurut kolom Urutan (urutan benar) |
  | Pasangkan | `pasang` | Tiga `opsi` `1a` sampai `1c` dari tabel `Butir kiri · Pasangan · Umpan balik`, dengan `pasangan` `1e` sampai `1h` menurut nomor di kolom Pasangan; empat `kanan` `1e` sampai `1h` dari tabel `Nomor · Butir kanan`, tanpa tanda "(tidak berpasangan)" |
  | Susun kata | `susun` | `awalan` dari baris "Awalan:"; kepingan `1a` sampai `1f` dari tabel `Kepingan · Teks` (huruf A menjadi `1a`); `susunan` dari daftar "Susunan benar" (huruf menjadi id); `umpanBalikBenar` dan `umpanBalikKeliru` dari baris "Umpan balik bila benar:" dan "Umpan balik bila keliru:" |

  Petunjuk diambil dari bagian "Petunjuk". Langkah 2 sama dengan semai tambahan pertama: `2a` sampai `2c` menurut urutan baris, dan tingkat Tepat → `tepat`, Kurang tepat → `kurang`, Berisiko → `berisiko`.
- **P-4** `setTokoh` setiap kejadian sama dengan kolom kunci di tabel "Set tokoh dan latar titik" `NASKAH-TAMBAHAN-2.md`, berurutan seperti di tabel itu.
- **P-5** Setiap rujukan:
  - `teks` sama dengan kolom "Teks rujukan" tabel pustaka `NASKAH-TAMBAHAN-2.md` dan dengan teks rujukan di setiap naskah yang memakainya;
  - `sumber` dan `catatan` sama dengan kolom "Sumber" dan "Catatan untuk Peninjau" di tabel "Sumber dan catatan untuk pustaka konsol";
  - `kodeSehari` berisi `null`, karena kolom "Padanan Sehari" ke-14 rujukan itu "Baru".
- **P-6** "Paket variasi 8" memakai nama dan deskripsi D-1. Isinya delapan kode berurutan menurut kode: K-44, K-45, K-46, K-47, K-48, K-51, K-54, dan K-55, sama dengan tabel "Paket variasi 8" `NASKAH-TAMBAHAN-2.md` (satu kejadian per zona).
- **P-7** Format berkas sama dengan bank tambahan pertama: UTF-8 tanpa BOM, indentasi dua spasi, diakhiri satu baris baru, dan tanpa kata "terverifikasi". Urutan kolom kejadian sama dengan bank awal; `langkah1` mengikuti P-3.
- **P-8** Gabungan bank awal, bank tambahan pertama, dan bank tambahan kedua (berurutan begitu) diperiksa `periksaBank` dengan `KUNCI_ASET_DISETUJUI`. Hasilnya 0 galat dan 0 peringatan. Setiap kejadian bank kedua juga sah menurut `skemaIsiKejadian` dan lolos `periksaKejadian` tanpa temuan, seperti yang sudah diperiksa di setiap giliran naskah. Kode kejadian, id rujukan, dan nama paket bank kedua tidak sama dengan milik kedua bank sebelumnya. "Paket variasi 8" memuat paling banyak 6 kejadian per zona dan lolos `periksaPaketPeta` terhadap `app/jejak-setara/peta/kampung.json`.

### Daftar bank tambahan di `semai.mjs`

- **P-9** `semai.mjs` mengenal daftar bank tambahan berurutan (`DAFTAR_TAMBAHAN`):

  | Ke | Berkas | Penanda | Izin | Syarat penanda lain | Judul peringatan |
  |---|---|---|---|---|---|
  | 1 | `server/jejak-setara/seed/bank-tambahan-1.json` | `semai_tambahan_1` | `semai_tambahan_1_izin` | `semai_bank_awal` | `Semai tambahan` |
  | 2 | `server/jejak-setara/seed/bank-tambahan-2.json` | `semai_tambahan_2` | `semai_tambahan_2_izin` | `semai_bank_awal` dan `semai_tambahan_1` | `Semai tambahan kedua` |

  Ekspor lama (`JALUR_TAMBAHAN`, `PENANDA_TAMBAHAN`, `IZIN_TAMBAHAN`, `CATATAN_VERSI_TAMBAHAN`) tetap ada dengan nilai yang sama, yaitu milik bank ke-1.
- **P-10** **SQL bank lama tidak berubah.** `teksSql(bank awal)` dan `teksSqlTambahan(bank tambahan 1)` sama byte demi byte dengan keluaran `semai.mjs` di commit `1e1d328`. Fungsi lama tetap bisa dipanggil tanpa argumen baru dan menghasilkan SQL bank ke-1 seperti sekarang. Uji membandingkan SHA-256 keduanya dengan nilai yang dicatat di awal Build, sebelum `semai.mjs` diubah.
- **P-11** `sqlSemaiTambahan(bank, tambahan)` untuk bank ke-2 selalu menghasilkan pernyataan yang sama untuk bank yang sama: 58 pernyataan, berurutan satu izin, 14 rujukan, untuk setiap kejadian satu baris `kejadian` lalu satu versi, satu paket lalu 8 isinya, penanda, lalu penghapusan izin. Bentuknya sama dengan bank ke-1 (bagian "Data"), dengan tiga perbedaan:
  - nama penanda dan izin menurut P-9;
  - izin juga mensyaratkan penanda `semai_tambahan_1` (`{sebelum}`);
  - `catatan_perubahan` versi menurut D-2, dan nilai penanda `{"versi":1,"rujukan":14,"kejadian":16,"paket":1}`.
- **P-12** **Izin dan semua atau tidak sama sekali.** Izin bank ke-2 hanya ditulis bila empat syarat terpenuhi bersama: penanda `semai_tambahan_2` belum ada, penanda `semai_bank_awal` ada, penanda `semai_tambahan_1` ada, dan basis data belum memuat satu pun dari K-41 sampai K-56, JR-44 sampai JR-57, atau "Paket variasi 8". Aturan sisipan, penanda, semai ulang, dan semai terputus sama dengan P-11 dan P-12 semai tambahan pertama. Akibatnya, bank ke-2 tidak pernah menulis sebagian, tidak pernah menimpa suntingan konsol, dan tidak mengubah baris bank awal atau bank ke-1.
- **P-13** **Nilai yang ditulis** sama dengan semai tambahan pertama (P-13 di sana): id dengan `DASAR_ID` yang sama dan nama `kejadian/K-xx`, `kejadian_versi/K-xx/1`, serta `paket/<nama>`; rujukan berstatus `belum`; kejadian berstatus `tinjau`; satu versi `kerja` yang `isi_json`-nya sama dengan kejadian di berkas; paket aktif dengan isi berurutan 1–8. Contoh id: K-41 → `a7cddc9f-2783-5679-933e-d78ee0ac9b16`, versi kerja K-41 → `2e95f04c-be4f-5804-b6be-3a41b0c3e5b0`, K-56 → `ec8e7b16-2382-59e9-a964-9e6d67ff40ae`, dan "Paket variasi 8" → `b7af5efd-943a-53ff-b9e7-d58aee945bec`.
- **P-14** Aturan teks SQL tetap: semua teks lewat `kutip`; tidak ada `BEGIN`, `COMMIT`, atau kata "terverifikasi"; setiap `INSERT … SELECT` memiliki `WHERE`; dan setiap pernyataan paling besar 100.000 byte.
- **P-15** `sqlStatusTambahan(bank, tambahan)` untuk bank ke-2 menghasilkan satu kueri yang mengembalikan satu baris dengan empat kolom: `sudah` (penanda ke-2 ada), `awal` (penanda bank awal ada), `sebelum` (penanda ke-1 ada), dan `ada` (kode, id, dan nama paket bank ke-2 yang sudah ada, dipisah ", ", atau `NULL`). Kueri bank ke-1 tetap persis seperti sekarang, tanpa kolom `sebelum`.
- **P-16** `pesanStatusTambahan(baris, bank, tambahan)` untuk bank ke-2 memilih pesan dengan urutan ini: `sudah` > 0 → selesai; `awal` = 0 → ditunda karena bank awal; `sebelum` = 0 → ditunda karena tambahan pertama; ada kode yang bentrok → ditunda dengan daftar kode; selain itu, atau baris tidak terbaca → "tidak terbaca". Setiap pesan membawa judul peringatannya (P-9), dan `barisCetakStatus` memakai judul itu untuk awalan `::warning title=…::` (P-20). Pesan bank ke-1 tidak berubah.

### Perintah semai

- **P-17** `--sql`, cara pakai, dan status perintah JS-05 tidak berubah. `--sql` tetap mencetak SQL bank awal saja.
- **P-18** Ketika `semai.mjs --jalankan [-- <bendera>]` dijalankan, maka berurutan:
  1. Langkah 1 sampai 3 JS-05 P-33 dijalankan apa adanya.
  2. Setiap berkas di `DAFTAR_TAMBAHAN` yang ada dibaca dengan `bacaBank`, berurutan. Bila salah satu tidak sah, pesan "tidak sah" bank itu (tabel teks) dicetak, dan skrip selesai dengan kode 1 sebelum apa pun dijalankan.
  3. Satu berkas SQL sementara berisi SQL bank awal, lalu SQL setiap bank tambahan yang ada, berurutan, dan dijalankan sekali seperti sekarang. Karena urutannya begitu, basis data kosong mendapat ketiga bank dalam satu kali jalan.
  4. Bila `wrangler` gagal, pesan gagal JS-05 dicetak, tidak ada kueri status yang dijalankan, dan kode keluarnya mengikuti `wrangler`.
  5. Bila berhasil, pesan selesai bank awal dicetak tanpa perubahan. Lalu, untuk setiap bank tambahan yang ada dan berurutan, kueri statusnya dijalankan dengan bendera yang sama, dan satu pesan status dicetak. Kueri yang gagal atau keluaran yang tidak terbaca menghasilkan pesan "tidak terbaca" bank itu. Kode keluar tetap 0.
  6. Folder sementara dihapus, berhasil ataupun gagal.

  Bila tidak ada bank tambahan, perintah berjalan persis seperti JS-05. Bila hanya bank ke-1 yang ada, perintah berjalan persis seperti sekarang.
- **P-19** **Server uji lokal.** Bila `JEJAK_SEMAI_TANPA_TAMBAHAN` bernilai tepat `1`, semua bank tambahan dilewati: berkasnya tidak dibaca (juga bila tidak sah), SQL berisi bank awal saja, dan tidak ada kueri status. Pesan "dilewati" yang sekarang dicetak satu kali bila sedikitnya satu berkas bank tambahan ada. Nilai lain tidak melewati apa pun. `server-lokal.mjs` sudah memasang variabel ini (A-18), jadi uji server, uji ujung ke ujung, dan `sim:beban` tetap memakai bank awal saja tanpa perubahan kode Sesi A.
- **P-20** **Peringatan di GitHub.** Bila `GITHUB_ACTIONS` bernilai `true`, pesan status yang berupa peringatan diawali `::warning title={judul}::`, dengan `{judul}` menurut P-9. Peringatan bank ke-1 tetap berjudul "Semai tambahan".
- **P-20a** Basis data yang dituju hanya ditentukan oleh bendera. Agen tidak pernah menjalankan semai dengan `--remote`.

### Uji dan pembantu uji

- **P-21** Uji `naskah-tambahan-2-cocok` membaca ke-16 naskah K-41 sampai K-56 dan `NASKAH-TAMBAHAN-2.md`, lalu memastikan:
  - setiap naskah tercantum di tabel "Kejadian" dengan judul dan bentuk yang sama dan status "Disetujui", dan tidak ada naskah K-41 ke atas di folder yang tidak tercantum;
  - isi bank tambahan kedua memenuhi P-2 sampai P-6;
  - angka di "Pemeriksaan panjang" setiap naskah sama dengan hitungan ulang, untuk semua nama baris yang dipakai ketujuh bentuk (P-24);
  - setiap teks rujukan di naskah sama dengan pustaka, dan setiap rujukan yang dipakai ulang ada di pustaka bank sebelumnya dengan teks yang sama;
  - tangkapan layar yang disebut di bagian "Tangkapan layar pratinjau" ada di `tambahan/pratinjau/`.
- **P-22** Uji `bank-tambahan-2` memeriksa:
  - skema, format, dan P-8;
  - SQL (P-10 sampai P-14), termasuk SHA-256 SQL bank lama;
  - skenario SQLite (P-25);
  - `sqlStatusTambahan` dan `pesanStatusTambahan` di setiap skenario, termasuk judul peringatan;
  - perintah `--jalankan` pada salinan sementara repositori dengan wrangler tiruan, seperti uji bank tambahan pertama: ketiga bank, bank kedua tidak sah, bank kedua tanpa bank pertama, semai gagal, dan `JEJAK_SEMAI_TANPA_TAMBAHAN=1`.
- **P-23** `naskah-urai.ts`:
  - `uraiNaskah` dan pembantu yang sudah ada tidak berubah perilakunya, jadi uji bank awal dan bank tambahan pertama tetap lulus tanpa diubah;
  - pembantu baru mengurai naskah ketujuh bentuk menjadi isi `langkah1` menurut P-3, membaca tabel `NASKAH-TAMBAHAN-2.md` (kejadian, set tokoh, paket, pustaka, sumber dan catatan, rujukan yang dipakai ulang), dan membaca bank tambahan kedua.
- **P-24** Nama baris "Pemeriksaan panjang" yang dikenali, beserta batasnya: Judul (32), Situasi (n kalimat) (280), Pertanyaan Langkah 1 dan Pernyataan Langkah 1 (100; "Pernyataan" untuk Benar atau salah), Pilihan Langkah 1 X (benar/keliru) (90), Umpan balik X (160), Kalimat situasi n (benar/keliru) (160), Umpan balik kalimat n (160), Label kelompok n (16), Pernyataan n (label) (70), Umpan balik pernyataan n (160), Langkah n (55), Umpan balik langkah n (160), Butir kiri X (50), Butir kanan n (40), Umpan balik butir X (160), Awalan (30), Kepingan X (15), Umpan balik bila benar dan bila keliru (160), Petunjuk (120), Pertanyaan Langkah 2 (100), Pilihan Langkah 2 (tingkat) (140), Yang terjadi (tingkat) (160), Kartu: hak yang terdampak (120), dan Kartu: kewajiban terkait (120). Batas ini sama dengan `PANJANG_KONTEN`; uji membandingkannya dengan nilai di kode, bukan dengan angka yang ditulis ulang.
- **P-25** Skenario SQLite memakai `node:sqlite` dan semua migrasi, dengan kondisi lewati yang sama seperti uji bank tambahan pertama:
  1. **Semai pertama:** bank awal, ke-1, lalu ke-2 di basis data kosong menghasilkan 57 rujukan berstatus `belum`, 56 kejadian `tinjau`, 56 versi `kerja` yang isinya sama dengan berkas, 4 paket (16, 24, 40, dan 8 isi), serta tiga penanda, tanpa izin. Isi versi K-41 sampai K-56 yang dibaca kembali sah menurut `skemaIsiKejadian`.
  2. **Ulang:** semai ulang tidak mengubah apa pun.
  3. **Suntingan konsol:** rujukan JR-44 ditandai terverifikasi, isi versi K-41 diubah, K-56 diarsipkan, dan isi "Paket variasi 8" dikurangi. Semua suntingan bertahan sesudah semai diulang.
  4. **Tabrakan:** dicoba satu per satu dengan kejadian K-41, rujukan JR-44, dan paket bernama "Paket variasi 8" yang sudah ada. Tidak ada baris bank ke-2 yang ditulis, penanda dan izin ke-2 tidak ada, bank ke-1 tetap lengkap, dan `ada` menyebut baris yang bentrok. Sesudah baris itu dihapus, semai berikutnya menulis semuanya.
  5. **Tambahan pertama belum disemai:** bank awal dan ke-2 saja tidak menulis baris bank ke-2, dan pesannya "tambahan pertama belum". Sesudah ketiga bank dijalankan, hasilnya sama dengan skenario 1.
  6. **Bank awal belum disemai:** bank ke-2 saja tidak menulis apa pun, dan pesannya "bank awal belum".
  7. **Terputus:** izin ke-2 dan sebagian baris bank ke-2 sudah ada. Semai berikutnya melengkapi semuanya, sehingga hasilnya sama dengan skenario 1.
  8. **Basis data dengan dua bank lama:** basis data yang sudah berisi bank awal dan ke-1 (seperti lingkungan uji dan produksi sekarang) mendapat bank ke-2 saja, dan baris bank lama tidak berubah sama sekali.

### Naskah

- **P-26** Tidak ada isi naskah yang berubah. Status K-55 dan K-56 di tabel "Kejadian" `NASKAH-TAMBAHAN-2.md` menjadi "Disetujui (14 Des 2026)" bersama spesifikasi ini.
- **P-27** Catatan RUU di `NASKAH-TAMBAHAN-2.md` diperbarui dengan pemeriksaan 14 Desember 2026 (bagian "Risiko" butir 4).

## Beberapa pemain sekaligus

Tidak berlaku: semai tidak menyentuh ruang atau protokol. Dua semai bersamaan pada basis data yang sama tetap aman, karena sisipan yang bertabrakan tidak melakukan apa pun dan penanda ditulis sekali. Kejadian baru berstatus Siap tinjau, jadi tidak ada ruang yang bisa memakainya sebelum Peninjau menerbitkannya.

## Status antarmuka

Tidak ada layar. Status perintah semai yang baru (status JS-05 dan semai tambahan pertama lainnya tetap):

| Status | Kapan | Keluaran | Kode keluar |
|---|---|---|---|
| Bank tambahan kedua tidak sah | `--jalankan`, berkas bank ke-2 ada tetapi bentuk dasarnya salah | Pesan galat beserta alasannya | 1 |
| Berhasil, tambahan kedua selesai | `wrangler` berhasil, penanda ke-2 ada | Pesan bank awal, pesan bank ke-1 (bila berkasnya ada), lalu pesan selesai bank ke-2 | 0 |
| Berhasil, tambahan kedua ditunda | `wrangler` berhasil, penanda ke-2 belum ada | Pesan sebelumnya, lalu peringatan "ditunda" dengan alasannya | 0 |
| Berhasil, status kedua tidak terbaca | Kueri status ke-2 gagal atau keluarannya tidak terbaca | Pesan sebelumnya, lalu peringatan "tidak terbaca" | 0 |
| Tambahan dilewati | `JEJAK_SEMAI_TANPA_TAMBAHAN` bernilai `1` dan sedikitnya satu berkas bank tambahan ada | Pesan bank awal, lalu pesan "dilewati" yang sudah ada, satu kali | Seperti JS-05 |

## Teks yang tampil (final)

1. **Isi 16 kejadian dan 14 rujukan:** persis naskah yang sudah disetujui. Semai tidak menambah atau mengubah satu kata pun.
2. **Paket dan catatan versi:** D-1 dan D-2. Teks ini tampil di konsol (daftar paket dan riwayat versi), dan nama paket juga tampil di dialog ruang baru.
3. **Pesan perintah semai** untuk bank ke-2, untuk pengembang dan log alur kerja (D-4). Pesan bank ke-1 tidak berubah.

| Status | Teks |
|---|---|
| Keterangan di baris pertama SQL bank ke-2 | `-- Semai tambahan kedua Jejak Setara (lanjutan JS-05), dibuat oleh scripts/jejak-setara/semai.mjs dari server/jejak-setara/seed/bank-tambahan-2.json.` |
| Tidak sah (stderr) | `Bank tambahan kedua tidak sah: {alasan}. Jalankan content:check:jejak untuk rinciannya.` |
| Selesai (stdout) | `Semai tambahan kedua selesai. Kejadian tambahan kedua (14 rujukan, 16 kejadian, 1 paket) sudah ada di basis data ini; baris yang sudah ada tidak pernah ditimpa.` (angka diambil dari bank) |
| Ditunda, kode sudah terpakai (peringatan) | `Semai tambahan kedua ditunda: {daftar} sudah ada di basis data ini. Hapus di konsol bila itu hanya percobaan; bila tidak bisa dihapus, minta Sesi B menggeser nomornya. Deploy berikutnya akan mencoba lagi.` `{daftar}` berurutan seperti di bank: kejadian, rujukan, lalu paket |
| Ditunda, bank awal belum (peringatan) | `Semai tambahan kedua ditunda: bank awal belum disemai di basis data ini.` |
| Ditunda, tambahan pertama belum (peringatan) | `Semai tambahan kedua ditunda: semai tambahan pertama belum ada di basis data ini.` |
| Tidak terbaca (peringatan) | `Status semai tambahan kedua tidak terbaca. Lihat daftar kejadian di konsol untuk memastikan K-41 sampai K-56 sudah ada.` (kode pertama dan terakhir diambil dari bank) |

Bila `GITHUB_ACTIONS` bernilai `true`, setiap teks peringatan bank ke-2 diawali `::warning title=Semai tambahan kedua::` (P-20).

## Data, protokol, API, dan migrasi

### Bentuk `bank-tambahan-2.json`

Sama dengan bank tambahan pertama (`versi`, `rujukan[]`, `kejadian[]`, `paket[]`). `kejadian[]` persis `IsiKejadian` JS-27, dengan `langkah1` berbentuk `dua`, `kalimat`, `beberapa`, `kelompok`, `urut`, `pasang`, atau `susun` (P-3). Perkiraan dari naskah: sekitar 60 KB.

### SQL semai tambahan kedua

Sama dengan bagian "SQL semai tambahan" spesifikasi semai tambahan pertama, dengan `semai_tambahan_1` diganti `semai_tambahan_2`, `semai_tambahan_1_izin` diganti `semai_tambahan_2_izin`, catatan versi D-2, dan satu syarat tambahan pada izin:

- `{sebelum}` = `EXISTS (SELECT 1 FROM pengaturan WHERE kunci = 'semai_tambahan_1')`

```sql
INSERT INTO pengaturan (kunci, nilai_json) SELECT 'semai_tambahan_2_izin', '{}' WHERE {belum} AND {awal} AND {sebelum} AND {bebas} ON CONFLICT (kunci) DO NOTHING;
… (rujukan, kejadian dan versi, paket dan isinya, seperti bank ke-1)
INSERT INTO pengaturan (kunci, nilai_json) SELECT 'semai_tambahan_2', '{"versi":1,"rujukan":14,"kejadian":16,"paket":1}' WHERE {izin} ON CONFLICT (kunci) DO NOTHING;
DELETE FROM pengaturan WHERE kunci = 'semai_tambahan_2_izin';
```

Kueri status bank ke-2:

```sql
SELECT (SELECT count(*) FROM pengaturan WHERE kunci = 'semai_tambahan_2') AS sudah, (SELECT count(*) FROM pengaturan WHERE kunci = 'semai_bank_awal') AS awal, (SELECT count(*) FROM pengaturan WHERE kunci = 'semai_tambahan_1') AS sebelum, (SELECT group_concat(x, ', ') FROM (SELECT kode AS x FROM kejadian WHERE kode IN ({kode}) UNION ALL SELECT id FROM rujukan WHERE id IN ({id}) UNION ALL SELECT nama FROM paket WHERE nama IN ({nama}))) AS ada;
```

Isi "Paket variasi 8" mencari kejadian lewat kodenya, seperti paket bank ke-1. Penyusunan SQL sebagai teks tetap pengecualian Architecture 17, seperti JS-05.

### `scripts/jejak-setara/semai.mjs`

Ekspor yang sudah ada tetap, dengan isi dan keluaran yang sama bila dipanggil seperti sekarang. Perubahan dan ekspor baru:

| Ekspor | Isi |
|---|---|
| `DAFTAR_TAMBAHAN` | Larik dua entri P-9: `ke`, `jalur`, `penanda`, `izin`, `catatanVersi`, `syarat` (penanda lain yang wajib ada), `judul` (judul peringatan), `nama` ("tambahan" atau "tambahan kedua", untuk pesan), dan `keterangan` (baris pertama SQL) |
| `sqlSemaiTambahan(bank, tambahan?)`, `teksSqlTambahan(bank, tambahan?)`, `sqlStatusTambahan(bank, tambahan?)`, `pesanStatusTambahan(baris, bank, tambahan?)` | Argumen kedua (ketiga untuk pesan) bawaannya entri ke-1, jadi pemanggilan lama tidak berubah |
| `barisCetakStatus(pesan, lingkungan)` | Memakai `pesan.judul` bila ada, atau "Semai tambahan" bila tidak (bank ke-1, seperti sekarang) |

Skrip tetap hanya memakai modul bawaan Node.

### Protokol, API, dan migrasi

Tidak ada. Tabelnya dari migrasi yang sudah ada. Isi kejadian bentuk baru sudah didukung server dan klien sejak JS-27 (`PROTOKOL_VERSI` 6).

## Aset

Tidak ada aset baru. Semua kunci `setTokoh` K-41 sampai K-56 sudah ada di `KUNCI_ASET_DISETUJUI`, dan sudah diperiksa `periksaKejadian` di setiap giliran naskah.

## Keamanan dan privasi

- Tidak ada data pribadi, akun, atau rahasia di berkas data maupun SQL.
- Rujukan selalu disemai berstatus `belum`, dan kata "terverifikasi" tidak ada di bank maupun SQL (AGENTS 7). Hanya Peninjau yang memverifikasi di konsol, sesudah mencocokkan dengan JDIH.
- Agen tidak pernah menjalankan semai dengan `--remote`. Semai ke lingkungan uji dan produksi hanya dijalankan alur kerja yang dipicu pemilik proyek.
- K-56 (judi daring) melewati peninjauan khusus keselamatan anak di giliran PB-2d; semai tidak mengubah isinya.

## Risiko

1. **Kode sudah terpakai di konsol uji (KT-B31).** Kejadian uji K-901 sampai K-907 tidak pernah disemai ke lingkungan uji (`rilis/v1.3.md`), jadi bila pemeriksaan AC-19 JS-27 memakai kejadian yang disimpan di konsol uji, kejadian itu dibuat konsol. Konsol memberi kode berikutnya (angka terbesar + 1), sehingga kejadian seperti itu kemungkinan berkode K-41 ke atas. Kejadian yang pernah dipakai ruang tidak bisa dihapus, hanya diarsipkan (Architecture 10.5), dan pola semua atau tidak sama sekali membuat satu kode yang bentrok menunda ke-16 kejadian. Akibatnya bukan kerusakan data, melainkan peringatan "ditunda" yang terus muncul di setiap deploy.
2. **Produksi.** Produksi mendapat bank ke-2 saat rilis v1.3, lewat "Semai bank" sebelum "Deploy Worker produksi". Karena kejadian baru berstatus Siap tinjau dan "Periksa ruang produksi" memastikan tidak ada ruang terbuka, server v1.2 tidak pernah memakai kejadian bentuk baru sebelum kode v1.3 terpasang. Bila produksi juga punya kejadian buatan konsol berkode K-41 ke atas, risiko butir 1 berlaku juga di sana.
3. **Rujukan belum diverifikasi.** JR-44 sampai JR-57 dipra-periksa Sesi B dari salinan naskah undang-undang, teks lengkap JDIH Kemenkeu, dan sumber sekunder (catatan per naskah). Peninjau tetap mencocokkan semuanya dengan JDIH di konsol.
4. **Perubahan undang-undang.** Prolegnas Prioritas 2027 (ditetapkan DPR 8 Des 2026) memuat RUU perubahan ketiga UU LLAJ (JR-50, juga JR-19), RUU perubahan UU Hak Cipta (JR-28), RUU perubahan UU Penanggulangan Bencana (JR-35), RUU perubahan UU Pemilu (bukan rujukan, tetapi tema K-53), dan RUU Pengelolaan Air Minum dan Sanitasi (bukan perubahan UU 17/2019, tetapi tema K-55). Bila salah satunya disahkan sebelum semai produksi, rujukan atau naskahnya ditinjau ulang. Pemeriksaan ini berdasarkan judul RUU saja.
5. **Pekerjaan Peninjau.** 14 rujukan dan 16 kejadian per basis data, perkiraannya 35–45 menit.

## Di luar cakupan

- Catatan Architecture 3 dan 10.6, `rilis/v1.3.md`, dan `PLAN.md` (A-19, Sesi A).
- Alur kerja dan nama langkah "Semai bank awal" di "Jejak: uji".
- Verifikasi rujukan dan penerbitan kejadian (Peninjau, di konsol).
- Perubahan bank awal dan bank tambahan pertama.
- Paket lain dari ke-16 kejadian (misalnya paket variasi kedua); bisa dibuat di konsol.

## DRAF untuk ditinjau pemilik proyek

### D-1 Teks paket

| Nama paket | Deskripsi | Isi |
|---|---|---|
| Paket variasi 8 | Delapan kejadian dengan cara menjawab yang beragam, satu di setiap zona. | K-44, K-45, K-46, K-47, K-48, K-51, K-54, K-55 |

Nama sudah disetujui di Plan (KT-B27a). Deskripsi (72 karakter, batas 160) dibuat mirip deskripsi paket lain, misalnya "Dua puluh empat kejadian tambahan, tiga di setiap zona."

### D-2 Catatan versi

Catatan perubahan versi pertama setiap kejadian K-41 sampai K-56: `Kejadian tambahan dari repositori (semai tambahan 2)`.

### D-3 Urutan pilihan disimpan menurut naskah

Sama dengan semai tambahan pertama: urutan baris di naskah disimpan apa adanya, karena letak pilihan benar dan tepat sudah direncanakan di "Rencana posisi pilihan" `NASKAH-TAMBAHAN-2.md` (Langkah 2 tepat di 2a lima kali, 2b lima kali, dan 2c enam kali). Dua pilihan dan Pilih kalimat tampil dengan urutan tetap di ronde (JS-27); bentuk lain diacak per pemain. Urutkan disimpan menurut urutan benar, dan Susun kata menurut huruf kepingan, seperti yang diwajibkan JS-27 P-7 dan P-9.

### D-4 Pesan semai tambahan kedua

Teks di tabel "Teks yang tampil", butir 3. Pesan ini terbaca di log dan ringkasan alur kerja, bukan oleh siswa atau guru. Kata "kedua" membedakannya dari pesan bank tambahan pertama (KT-B29a).

## Keputusan yang diperlukan di gerbang ini

### KT-B31 Kode K-41 sampai K-56 di konsol uji

- **(a, saran)** Pemilik proyek memeriksa sekarang, di konsol uji dan konsol produksi: kode kejadian terbesar di daftar kejadian, dan id rujukan terbesar di pustaka rujukan. Bila tidak ada K-41 ke atas dan JR-44 ke atas, Build memakai nomor sekarang. Bila ada dan semuanya bisa dihapus (draf yang belum pernah terbit), pemilik proyek menghapusnya sebelum push Build. Bila ada yang tidak bisa dihapus, Sesi B menggeser ke-16 kejadian (dan rujukan bila perlu) ke blok bebas sesudah kode terbesar itu, misalnya K-61 sampai K-76, sebelum Build. Yang berubah hanya kode, nama berkas naskah dan gambar, serta tautan; isi naskah tidak berubah, dan pergeseran itu dicatat sebagai Revisi 1 spesifikasi ini.
- **(b)** Nomor tetap K-41 sampai K-56. Lingkungan uji menampilkan peringatan "ditunda" di setiap deploy dan tidak pernah mendapat bank ke-2, sehingga ke-16 kejadian baru bisa dicoba di lingkungan uji hanya bila dibuat ulang manual. Produksi tetap mendapat bank ke-2 bila di sana tidak ada bentrokan.
- **(c)** Langsung menggeser ke K-61 sampai K-76 dan JR-61 sampai JR-74 tanpa memeriksa. Aman bila konsol uji belum sampai K-61, tetapi nomor menyimpang dari PB-2, dan kode buatan konsol berikutnya menjadi K-77.

## Catatan Build (14 Desember 2026)

- SHA-256 yang dicatat dari commit `1e1d328` sebelum `semai.mjs` diubah (P-10): SQL bank awal `aef83746…`, SQL bank tambahan pertama `7027835d…`, dan kueri status bank pertama `b193084b…`. Ketiganya tetap sama sesudah Build.
- Pembantu baru di `naskah-urai.ts` (P-23): `uraiNaskahBentuk`, `uraiNaskahTambahan2Md`, `bacaBankTambahan2`, `nilaiBagianPanjangBentuk`, dan `BENTUK_NASKAH`. Pembantu lama tidak berubah.
- Pesan status bank kedua membawa isian `judul`; pesan bank pertama tidak, sehingga hasil `pesanStatusTambahan` lama tetap sama persis (P-16).
- Uji perintah memakai wrangler tiruan yang menjawab kueri status bank kedua dan bank pertama secara terpisah.

## Kriteria penerimaan

- [ ] AC-1 `bank-tambahan-2.json` ada, sah menurut skema, dan berisi 14 rujukan, 16 kejadian, serta 1 paket berurutan, dengan format P-7 (P-1, P-7).
- [ ] AC-2 Isi bank kedua sama huruf demi huruf dengan naskah dan `NASKAH-TAMBAHAN-2.md` untuk ketujuh bentuk, termasuk urutan dan id, dan angka "Pemeriksaan panjang" sama dengan hitungan ulang (P-2 sampai P-6, P-21, P-24).
- [ ] AC-3 Gabungan ketiga bank lolos `periksaBank` dengan 0 galat dan 0 peringatan, setiap kejadian bank kedua lolos `skemaIsiKejadian` dan `periksaKejadian` tanpa temuan, dan tidak ada kode, id, atau nama paket kembar (P-8).
- [ ] AC-4 "Paket variasi 8" sesuai D-1 dan P-6, lolos `periksaPaketPeta`, dan `tempatkanKejadian` menempatkan semua kejadiannya untuk tiga benih ruang.
- [ ] AC-5 SQL bank awal dan bank tambahan pertama sama byte demi byte dengan commit `1e1d328` (P-10), dan SQL bank kedua sesuai P-11 sampai P-14: 58 pernyataan, selalu sama, tiap pernyataan paling besar 100.000 byte, tanpa `BEGIN`, `COMMIT`, atau "terverifikasi".
- [ ] AC-6 Kedelapan skenario SQLite P-25 lulus.
- [ ] AC-7 Di setiap skenario, `sqlStatusTambahan` dan `pesanStatusTambahan` bank kedua menghasilkan nilai dan teks menurut tabel teks, termasuk awalan `::warning title=Semai tambahan kedua::` bila `GITHUB_ACTIONS` bernilai `true`, dan pesan bank pertama tidak berubah (P-15, P-16, P-20).
- [ ] AC-8 Perintah sesuai P-17 sampai P-19: `--sql` tidak berubah; ketiga bank dalam satu berkas SQL; satu kueri status per bank tambahan; bank kedua tidak sah menghasilkan pesan dan kode 1 tanpa menjalankan wrangler; dan `JEJAK_SEMAI_TANPA_TAMBAHAN=1` melewati kedua bank dengan satu pesan "dilewati".
- [ ] AC-9 Uji yang sudah ada (`bank-*.test.ts`, `naskah-cocok.test.ts`, `naskah-tambahan-cocok.test.ts`) lulus tanpa diubah (P-23).
- [ ] AC-10 Perintah resmi lulus: `content:check:jejak`, `test:jejak`, `test:jejak:server`, dan `build:jejak`.
- [ ] AC-11 Semai lokal sungguhan dengan `wrangler`, `--local`, dan folder sementara: semai pertama menulis ketiga bank dan mencetak kedua pesan "selesai"; semai kedua tidak mengubah apa pun; di folder lain yang sudah diberi K-41 buatan sendiri, bank kedua mencetak peringatan "ditunda" yang menyebut K-41, dan bank pertama tetap "selesai". Bila lingkungan agen tidak bisa menjalankan D1 lokal, laporan uji mencatatnya, dan AC-12 menjadi buktinya.
- [ ] AC-12 Sesudah pemilik proyek push, "Jejak: uji" hijau, dan salah satu dari dua hal berikut terlihat: konsol uji menampilkan K-41 sampai K-56 Siap tinjau, JR-44 sampai JR-57 belum diverifikasi, dan "Paket variasi 8"; atau ringkasan alur kerja memuat peringatan "Semai tambahan kedua ditunda" yang menyebut kode yang bentrok.
- [ ] AC-13 Tidak ada berkas di luar batas berkas yang berubah, dan `bank-awal.json` serta `bank-tambahan-1.json` tetap sama.

## Rencana uji

### Uji konten (Vitest di Node, `app/jejak-setara/__tests__/konten/`)

| Berkas | Isi |
|---|---|
| `naskah-tambahan-2-cocok.test.ts` | P-21: daftar dan status naskah, isi kejadian per naskah (16 uji, ketujuh bentuk), set tokoh, paket, pustaka (teks, sumber, catatan, padanan, rujukan dipakai ulang), angka "Pemeriksaan panjang", dan tangkapan layar |
| `bank-tambahan-2.test.ts` | P-7, P-8, D-1; SHA-256 SQL bank lama (P-10); bentuk dan aturan SQL bank kedua (P-11 sampai P-14); skenario SQLite P-25; status dan pesan (P-15, P-16, P-20); perintah pada salinan sementara repositori (P-18, P-19) |
| Uji yang sudah ada | Dijalankan tanpa perubahan, sebagai bukti AC-9 |

### Perintah di tahap Test

1. `content:check:jejak`
2. `test:jejak`
3. `test:jejak:server`
4. `build:jejak`
5. Semai lokal sungguhan (AC-11): `node scripts/jejak-setara/semai.mjs --jalankan -- --local --persist-to <folder sementara>`, dijalankan dua kali, lalu sekali lagi di folder lain yang sudah diberi K-41. Agen tidak menjalankan `--remote`.

`test:e2e:jejak` dan `sim:beban` tidak diperlukan, karena tidak ada layar, protokol, atau inti ruang yang berubah, dan server uji lokalnya tetap menyemai bank awal saja (AGENTS 4.4 butir 6).

### Daftar periksa manual (pemilik proyek)

- Sesudah push, buka tab Actions dan pastikan "Jejak: uji" hijau. Lihat juga apakah ringkasannya memuat peringatan "Semai tambahan kedua".
- Buka konsol uji. Pastikan K-41 sampai K-56 berstatus Siap tinjau, JR-44 sampai JR-57 belum diverifikasi, dan "Paket variasi 8" ada. Buka satu kejadian dari setiap bentuk dan lihat pratinjaunya. Jangan mengubah apa pun; verifikasi dan penerbitan dilakukan Peninjau sesudahnya.
