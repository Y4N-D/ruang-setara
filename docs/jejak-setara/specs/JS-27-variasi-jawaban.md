# JS-27 — Variasi cara menjawab

Status: **Disetujui (12 Des 2026)**: `Spesifikasi disetujui: JS-27` tanpa pilihan lain, jadi D-1 sampai D-4 = a. JS-27a dibangun dan diuji 12 Des 2026 ([laporan](../tests/JS-27a-hasil.md); bagian "Catatan Build JS-27a" di akhir dokumen ini). JS-27b dibangun dan diuji 13 Des 2026 ([laporan](../tests/JS-27b-hasil.md); bagian "Catatan Build JS-27b"). JS-27c dibangun dan diuji 13 Des 2026 ([laporan](../tests/JS-27c-hasil.md); bagian "Catatan Build JS-27c"). Temuan JS-27a sampai JS-27c diterima pemilik proyek 13 Des 2026 (`Diterima: JS-27a, JS-27b, JS-27c`, semua saran a). Bagian "Tambahan T-1" (teks urutan pilihan untuk Dua pilihan dan Pilih kalimat) disetujui 13 Des 2026 (`Spesifikasi disetujui: JS-27 T-1`, D-5 = a). JS-27d dibangun dan diuji bersama Tambahan T-1 pada 13 Des 2026 ([laporan](../tests/JS-27d-hasil.md); bagian "Catatan Build JS-27d"); temuannya diterima pemilik proyek 13 Des 2026 (`Diterima: JS-27d`, semua saran a), jadi Catatan Build JS-27d butir 6 (susunan benar terdekat) menjadi perilaku yang disetujui. Dasarnya Plan JS-27 yang disetujui 12 Des 2026 (`Setuju: JS-27`, usulan 1 sampai 15 dan KT-20 = a), ditambah dua perubahan Plan yang disetujui pada hari yang sama (`Setuju: perubahan JS-27`, usulan 16 sampai 19 dan 22 sampai 28 = a). Bila usulan lama dan baru berbeda, usulan baru yang berlaku: 16 (nama "Dua pilihan", kunci data `dua`), 22 (empat bagian), 27 (data bentuk baru), dan 28 (16 naskah). Bagian "Tambahan T-2" (jarak bingkai fokus Kelompokkan, temuan butir 33 `naskah/STATUS.md`) disetujui 16 Des 2026 (`Spesifikasi disetujui: JS-27 T-2`, D-6 = a), lalu dibangun dan diuji hari itu ([laporan](../tests/JS-27-T2-hasil.md); bagian "Catatan Build T-2"), dan diterima pemilik proyek 16 Des 2026 (`Diterima: JS-27 T-2`, commit `8da1690`).

## Ringkasan

Langkah 1 setiap kejadian kini bisa memakai salah satu dari delapan bentuk. "Pilih satu" (4 pilihan, satu benar) tetap menjadi bawaan, dan ke-40 kejadian yang sudah ada tidak berubah. Tujuh bentuk baru:

| Bentuk | Kunci data | Cara menjawab di HP | Skor Langkah 1 (paling banyak 40) | Bagian |
|---|---|---|---|---|
| Dua pilihan | `dua` | Ketuk satu dari dua pilihan, termasuk Benar atau salah dan "Siapa yang benar?" | 40 bila benar | JS-27a |
| Pilih kalimat | `kalimat` | Ketuk satu dari tiga kalimat situasi | 40 bila benar | JS-27a |
| Pilih beberapa | `beberapa` | Centang semua yang benar dari empat pilihan | Benar dikurangi keliru, sebagian | JS-27b |
| Kelompokkan | `kelompok` | Beri setiap pernyataan satu dari dua kelompok | 10 per pernyataan benar | JS-27b |
| Urutkan | `urut` | Ketuk empat langkah sesuai urutan | Dari pasangan langkah yang urutannya benar | JS-27c |
| Pasangkan | `pasang` | Ketuk butir kiri lalu butir kanan | 10, 25, atau 40 | JS-27c |
| Susun kata | `susun` | Ketuk kepingan sesuai urutan kalimat | 40 bila susunan benar | JS-27d |

Langkah 2 tetap 3 pilihan bertingkat dengan "yang terjadi". Satu kejadian tetap paling banyak 100 poin. "Langkah 1 benar" (untuk statistik, ringkasan, dan peringkat seri) berarti Langkah 1 mendapat 40 poin.

`PROTOKOL_VERSI` tetap 6, dan `PROTOKOL_TAMBAHAN` naik ke 2. Ruang yang memuat bentuk baru meminta HP dengan kode lama memuat ulang, sedangkan ruang lain tetap menerima kode v1.1 dan v1.2. Tanpa migrasi D1. Keempat bagian dibangun berurutan, masing-masing dengan ZIP dan laporan uji sendiri, lalu dirilis bersama sebagai v1.3 sesudah uji coba kelas (KT-20 a).

## Kaitan PRD

- JFR-16 (dialog dua langkah), JFR-17 (pilih lalu kunci), JFR-19 (skor), JFR-21 (huruf pilihan), JFR-31 (penyunting kejadian), JFR-32 (validasi), JFR-42 (pembahasan), JFR-49 dan JFR-53 (hasil dan CSV), dan JFR-50 (statistik per kejadian). Semuanya diubah.
- PRD 8.3 dan 8.4 (dialog dan skor), 8.5 (Petunjuk), 10 (aturan menulis kejadian), 11.2 (definisi statistik), 16 (ukuran keberhasilan), 17 (ruang lingkup v1.3), dan 20 (KT-20).
- Architecture 5.1 dan 5.4 (data dan validasi), 6.2 sampai 6.4 (protokol), 8.3 dan 8.4 (inti ruang), serta Design System 10 (dialog).
- Spesifikasi JS-08 (dialog, P-27 sampai P-46), JS-09 (Petunjuk, P-27 sampai P-30), JS-11 (rekap, hasil, CSV), JS-12 (penyunting dan validasi), JS-13 (statistik), dan JS-25 (tambahan protokol).

## Berkas

Kolom "Bagian" menyebut bagian yang pertama kali mengubah berkas itu. Bagian sesudahnya boleh mengubahnya lagi.

| Berkas | Jenis | Isi | Bagian |
|---|---|---|---|
| `app/jejak-setara/inti/tipe.ts` | Diubah | `BentukLangkah1` dan isi `langkah1` menurut bentuk (P-1 sampai P-9) | a |
| `app/jejak-setara/inti/konten/skema.ts` dan `konten/periksa.ts` | Diubah | Skema per bentuk, `pecahKalimat`, dan aturan validasi baru (P-10 sampai P-12) | a |
| `app/jejak-setara/inti/aturan.ts` | Diubah | `poinLangkah1` per bentuk (P-13) | a |
| `app/jejak-setara/inti/protokol.ts`, `protokol-kelas.ts`, `versi.ts` | Diubah | Isian pilihan per bentuk dan `PROTOKOL_TAMBAHAN` 2 (bagian "Data, protokol, API, dan migrasi") | a |
| `app/jejak-setara/inti/ruang.ts` | Diubah | `tambahanDiperlukan` menurut isi ruang (P-44) | a |
| `app/jejak-setara/inti/statistik.ts`, `inti/hasil.ts` | Diubah | Statistik dan rincian per bentuk (P-50 sampai P-53) | a |
| `app/jejak-setara/bersama/dialogKeadaan.ts`, `DialogKejadian.tsx`, `TombolPilihan.tsx` | Diubah | Keadaan dan tampilan dialog per bentuk (P-20 sampai P-35) | a |
| `app/jejak-setara/bersama/` (komponen baru per bentuk) | Baru | Misalnya `JawabKelompok.tsx`, `JawabUrut.tsx`, `JawabPasang.tsx`, `JawabSusun.tsx`; nama akhir saat Build | b, c, d |
| `app/jejak-setara/pemain/App.tsx`, `Rekap.tsx`, `rekapKeadaan.ts`, `pratinjau.ts`, `LayarPratinjau.tsx`, `jaringan.ts` | Diubah | Pesan baru, rekap, pratinjau, dan alamat `?tambahan=2` | a |
| `app/jejak-setara/teks.ts`, `teks-konsol.ts`, `styles/jejak.css` | Diubah | Teks final dan gaya | a |
| `app/jejak-setara/admin/bank/BagianPenyunting.tsx`, `Penyunting.tsx`, `Pratinjau.tsx` | Diubah | Penyunting per bentuk (P-60 sampai P-66) | a |
| `app/jejak-setara/admin/halaman/Statistik.tsx`, `HasilRuang.tsx`, `admin/kelas/KartuBahas.tsx`, `Pembahasan.tsx` | Diubah | Statistik, rincian pemain, dan pembahasan per bentuk | a |
| `server/jejak-setara/src/ruang/kejadian-ruang.ts`, `skill-ruang.ts`, `inti-ruang.ts`, `rekap-ruang.ts`, `RuangJejak.ts` | Diubah | Urutan dan id, kunci, poin, Petunjuk, rekap, pembahasan, dan penjaga | a |
| `server/jejak-setara/src/db/statistik.ts`, `ekspor/csv.ts`, `index.ts` | Diubah | Statistik, CSV, dan `/api/sehat` | a |
| `scripts/jejak-setara/simulasi-beban.mjs` | Diubah | Bot menjawab semua bentuk; pilihan `--variasi` (P-71) | a |
| `e2e/jejak-setara/data/kejadian-variasi.json` | Baru | Kejadian uji K-901 sampai K-907, satu per bentuk baru (P-70) | a |
| Uji unit, server, dan ujung ke ujung | Baru dan diubah | Rencana uji; berkas baru `e2e/jejak-setara/variasi-jawaban.uji.ts` | a |
| `docs/jejak-setara/tests/JS-27a-hasil.md` sampai `JS-27d-hasil.md` dan folder tangkapan layarnya | Baru | Laporan per bagian | a–d |
| `docs/jejak-setara/rilis/v1.3.md` | Baru | Catatan rilis | d |
| Dokumen utama | Diubah | P-72 | a–d |

Tidak disentuh: migrasi D1, `package.json`, lockfile, alur kerja, `wrangler.jsonc`, aset dan `manifest.ts`, berkas Sesi B (`naskah/`, `seed/`, `semai.mjs`), berkas Sesi C, Sehari Setara, galeri, dan `specs/JS-28-mode-solo.md`.

## Perilaku

### A. Isi kejadian per bentuk

- **P-1. Isian bentuk.** `langkah1.bentuk` bernilai `dua`, `kalimat`, `beberapa`, `kelompok`, `urut`, `pasang`, atau `susun`. Bila isian ini tidak ada, bentuknya "Pilih satu". Nilai `satu` tidak ditulis; penyunting menghapus isian `bentuk` saat admin memilih "Pilih satu", sehingga kejadian lama yang disimpan ulang tidak berubah. `langkah1.pertanyaan` (paling banyak 100 karakter) dan `langkah1.petunjuk` (paling banyak 120 karakter) ada di semua bentuk.
- **P-2. Pilih satu (tidak berubah).** `opsi`: tepat 4 pilihan berid `1a`–`1d` menurut urutan, masing-masing `teks` (≤ 90), `benar`, dan `umpanBalik` (≤ 160); tepat satu benar.
- **P-3. Dua pilihan (`dua`).** `opsi`: tepat 2 pilihan berid `1a` dan `1b`, dengan isian seperti Pilih satu; tepat satu benar. Dipakai untuk Benar atau salah (pertanyaan berupa pernyataan, pilihan "Benar" dan "Salah") dan "Siapa yang benar?" (teks pilihan berbentuk "{Nama}: …").
- **P-4. Pilih kalimat (`kalimat`).** `opsi`: tepat 3 pilihan berid `1a`–`1c`. `teks` setiap pilihan adalah satu kalimat situasi (≤ 160), menurut urutan cerita. Gabungan ketiga `teks` dengan satu spasi sama persis dengan `situasi`. Tepat satu benar, dan setiap pilihan punya `umpanBalik`.
- **P-5. Pilih beberapa (`beberapa`).** `opsi`: tepat 4 pilihan berid `1a`–`1d` dengan isian seperti Pilih satu; 2 atau 3 di antaranya benar.
- **P-6. Kelompokkan (`kelompok`).** `kelompok`: dua label (masing-masing ≤ 16 karakter, tidak sama). `opsi`: tepat 4 pernyataan berid `1a`–`1d`, masing-masing `teks` (≤ 70), `kelompok` (0 atau 1, menunjuk label), dan `umpanBalik`. Setiap kelompok berisi sedikitnya satu pernyataan.
- **P-7. Urutkan (`urut`).** `opsi`: tepat 4 langkah berid `1a`–`1d`, masing-masing `teks` (≤ 55) dan `umpanBalik`. Urutan di isi adalah urutan yang benar.
- **P-8. Pasangkan (`pasang`).** `opsi`: tepat 3 butir kiri berid `1a`–`1c`, masing-masing `teks` (≤ 50), `pasangan` (id butir kanan), dan `umpanBalik`. `kanan`: tepat 4 butir berid `1e`–`1h`, masing-masing `teks` (≤ 40). Setiap butir kiri berpasangan dengan butir kanan yang berbeda, dan tepat satu butir kanan tidak berpasangan.
- **P-9. Susun kata (`susun`).** `awalan` (pilihan, ≤ 30 karakter, ditampilkan tetap di depan kalimat). `kepingan`: 4 sampai 6 kepingan berid `1a`–`1f` menurut urutan, masing-masing `teks` (≤ 15). `susunan`: 1 sampai 3 susunan benar, masing-masing daftar semua id kepingan tepat sekali, dan tidak ada dua susunan yang sama. `umpanBalikBenar` dan `umpanBalikKeliru` (masing-masing ≤ 160).

Contoh isi `langkah1` untuk setiap bentuk ditulis di Lampiran A.

### B. Validasi (Architecture 5.4)

- **P-10. Skema.** `skemaIsiKejadian` memeriksa bentuk isi `langkah1` menurut `bentuk` (union berpembeda). Isian yang tidak dikenal tetap ditolak (`KOLOM_ASING`). Semua teks tetap teks polos (`TEKS_POLOS`), dan batas panjangnya mengikuti P-2 sampai P-9.
- **P-11. Aturan per bentuk** (kode temuan; galat kecuali disebut peringatan):

  | Kode | Berlaku untuk | Aturan |
  |---|---|---|
  | `OPSI_BENAR` (lama) | satu, dua, kalimat | Tepat satu pilihan benar |
  | `OPSI_BENAR_BEBERAPA` | beberapa | 2 atau 3 pilihan benar |
  | `BENTUK_JUMLAH` | semua | Jumlah pilihan, pernyataan, langkah, butir, atau kepingan sesuai P-2 sampai P-9 |
  | `OPSI_ID` (lama, diperluas) | semua | Id unik dan menurut urutan (`1a`, `1b`, … ; butir kanan `1e`–`1h`) |
  | `OPSI_KEMBAR` (lama, diperluas) | semua | Tidak ada dua teks yang sama di satu daftar (pilihan, pernyataan, langkah, butir kiri, butir kanan, atau kepingan) |
  | `KALIMAT_TIDAK_COCOK` | kalimat | Situasi tepat 3 kalimat, dan gabungan teks pilihan sama persis dengan situasi |
  | `KELOMPOK_LABEL` | kelompok | Dua label tidak sama, dan setiap kelompok berisi sedikitnya satu pernyataan |
  | `PASANGAN_SALAH` | pasang | Setiap `pasangan` menunjuk butir kanan yang ada, tidak ada butir kanan yang dipakai dua kali, dan tepat satu butir kanan tidak berpasangan |
  | `KATA_SAMA` (peringatan) | pasang | Butir kiri dan pasangannya tidak memakai kata yang sama sepanjang 5 huruf atau lebih (tanpa membedakan huruf besar dan kecil) |
  | `SUSUNAN_SALAH` | susun | Setiap susunan memakai semua kepingan tepat sekali, dan tidak ada susunan kembar |
  | `PETUNJUK_MENYALIN` (lama, diperluas) | satu, dua, kalimat, beberapa, susun | Petunjuk tidak menyalin lebih dari 20 karakter dari pilihan benar mana pun, atau dari kalimat susunan benar pertama (kepingan digabung dengan spasi) |

- **P-12. Pemecah kalimat.** `pecahKalimat(teks)` di `konten/periksa.ts` memotong teks sesudah setiap akhir kalimat yang dikenali `hitungKalimat` (pola yang sama), lalu memangkas spasi. Penyunting, validasi, dan uji memakai fungsi yang sama.

### C. Skor

- **P-13. Poin Langkah 1** (`poinLangkah1` di `inti/aturan.ts`, dibulatkan ke bawah ke kelipatan 5 bila disebut):

  | Bentuk | Poin |
  |---|---|
  | satu, dua, kalimat | 40 bila pilihan benar, selain itu 0 |
  | beberapa | 40 × (benar yang dipilih ÷ jumlah benar − keliru yang dipilih ÷ jumlah keliru), paling kecil 0, dibulatkan ke bawah ke kelipatan 5 |
  | kelompok | 10 × pernyataan yang kelompoknya benar |
  | urut | 40 × pasangan langkah yang urutannya benar ÷ 6, dibulatkan ke bawah ke kelipatan 5 |
  | pasang | 40 × butir kiri yang pasangannya benar ÷ 3, dibulatkan ke bawah ke kelipatan 5 (0, 10, 25, atau 40) |
  | susun | 40 bila susunan sama dengan salah satu susunan benar, selain itu 0 |

  - Perhitungan memakai bilangan bulat, sehingga tidak ada galat pembulatan desimal (misalnya Pilih beberapa memakai 40 × (b × nK − k × nB) ÷ (nB × nK)).
  - "Pasangan langkah" Urutkan adalah setiap pasangan dua langkah (6 pasangan dari 4 langkah). Pasangan dihitung benar bila langkah yang lebih awal di urutan benar juga lebih awal di jawaban.
  - Contoh nilai ditulis di Lampiran B.
- **P-14. Langkah 1 benar.** `langkah1Benar` bernilai benar bila poin Langkah 1 = 40. Ringkasan hasil, peringkat seri, kolom "Langkah 1 benar", dan ketepatan Langkah 1 memakai arti ini untuk semua bentuk.
- **P-15. Poin kejadian.** Poin kejadian = poin Langkah 1 + poin tingkat Langkah 2 (60, 25, atau 0). Server menyimpan poin Langkah 1 di `poin` saat Langkah 1 dikunci, dan menambahkan poin tingkat saat Langkah 2 dikunci (`kunciLangkah2` memakai `poin` jawaban, bukan lagi `langkah1Benar ? 40 : 0`). Waktu skor (`waktuSkorMs`) juga bertambah saat Langkah 1 dikunci dengan poin lebih dari 0, tidak hanya saat 40.
- **P-16. Kompas.** +1 Kompas tetap hanya untuk Langkah 2 bertingkat tepat.

### D. Dialog di layar pemain

- **P-20. Chip dan arahan.**
  - Selama Langkah 1 (tampilan `langkah1`, `situasi1`, `pilihan1`, dan `umpan`), chip kepala dialog berbunyi "Langkah 1 dari 2 · {nama bentuk}" untuk bentuk baru, dan tetap "Langkah 1 dari 2" untuk Pilih satu.
  - Saat pertama kali pemain membuka kejadian berbentuk baru tertentu dalam satu ronde (dicatat per bentuk di memori tab, tidak dikirim ke server), baris arahan bentuk itu tampil di bawah pertanyaan di tampilan Langkah 1 yang memuat pertanyaan (DRAF D-2). Arahan yang sama selalu menjadi deskripsi kelompok pilihan untuk pembaca layar (`aria-describedby`).
  - Pada kemunculan pertama itu, isi dialog boleh tergulir sedikit (percobaan 3 Plan: sekitar 25 px di 610 × 343).
- **P-21. Masa tunggu dan tombol kunci.** Masa tunggu 600 ms sesudah dialog atau tampilan dibuka tetap berlaku. Tombol "Kunci jawaban" tetap di kaki dialog untuk semua bentuk, dan menunggu `petunjuk` paling lama 2 detik seperti sekarang (JS-09 P-27). Syarat tombol aktif per bentuk ditulis di P-22 sampai P-28.
- **P-22. Dua pilihan.** Dua tombol A dan B berdampingan dalam satu baris (kisi dua kolom yang sudah ada). Urutan tidak diacak. Perilaku memilih, mengunci, papan ketik (angka 1–2, `Enter` pada pilihan terpilih mengunci), dan umpan balik sama dengan Pilih satu.
- **P-23. Pilih kalimat.**
  - Di HP (mode ringkas), tampilan situasi tetap seperti sekarang dengan efek ketik. "Lihat pilihan" menampilkan pertanyaan dan tiga kalimat sebagai tombol A–C dalam satu kolom, menurut urutan cerita (tidak diacak).
  - Di laptop, kotak situasi tetap tampil di atas pertanyaan dan tiga tombol kalimat.
  - Perilaku memilih, mengunci, papan ketik (angka 1–3), dan umpan balik sama dengan Pilih satu.
- **P-24. Pilih beberapa.**
  - Empat tombol (urutan diacak per pemain seperti sekarang) dengan kotak di depan huruf: kotak kosong bila tidak dipilih, dan kotak terisi `sun` dengan ▶ bila dipilih. Ketukan, `Spasi`, `Enter`, atau angka 1–4 membalik pilihan itu; ketukan kedua tidak mengunci.
  - Pembaca layar mendengar kotak centang (`role="checkbox"`, `aria-checked`).
  - "Kunci jawaban" aktif bila sedikitnya satu pilihan terpilih.
- **P-25. Kelompokkan.**
  - Di laptop (mode penuh), keempat pernyataan tampil sebagai baris, masing-masing dengan dua tombol berlabel kelompok (sedikitnya 44 × 44 px). Tombol kelompok yang dipilih berlatar `sun` dan `aria-pressed="true"`.
  - Di HP (mode ringkas), tampil satu pernyataan per layar: baris "Pernyataan {i} dari 4", teks pernyataan, dan dua tombol kelompok besar berdampingan. Di bawahnya ada empat penanda, satu per pernyataan, yang menulis nomor dan label pilihan pemain ("1 · Hak") atau nomor saja bila belum dipilih. Memilih kelompok langsung menampilkan pernyataan berikutnya yang belum dipilih; mengetuk penanda membuka pernyataan itu. Tampilan "Situasi" tetap bisa dibuka lewat tombol kaki.
  - Urutan pernyataan diacak per pemain. "Kunci jawaban" aktif bila keempat pernyataan sudah diberi kelompok.
- **P-26. Urutkan.**
  - Empat tombol langkah dalam satu kolom, diacak per pemain. Langkah tanpa nomor menampilkan kotak nomor kosong. Mengetuk langkah tanpa nomor memberinya nomor berikutnya (1 sampai 4). Mengetuk langkah bernomor melepas nomornya, dan nomor yang lebih besar turun satu.
  - Pembaca layar membaca "{teks}, nomor {n}" atau "{teks}, belum bernomor".
  - "Kunci jawaban" aktif bila keempat langkah bernomor.
- **P-27. Pasangkan.**
  - Dua kolom: butir kiri berhuruf A–C dan butir kanan bernomor 1–4, masing-masing kolom diacak per pemain. Semua tombol sedikitnya 44 px tinggi.
  - Mengetuk butir kiri menandainya sebagai sedang dipilih (bingkai `sun`). Mengetuk butir kanan sesudahnya membuat pasangan: garis `ink` 3 px digambar dari tepi kanan butir kiri ke tepi kiri butir kanan, dan kedua butir menulis pasangannya ("→ 2" di butir kiri, "A ←" di butir kanan), sehingga makna tidak hanya dari garis.
  - Butir kanan yang sudah berpasangan dengan butir kiri lain berpindah pasangan bila dipilih untuk butir kiri yang baru. Mengetuk butir yang sudah berpasangan, tanpa butir kiri yang sedang dipilih, melepas pasangannya.
  - Papan ketik: `Enter` atau `Spasi` pada butir kiri memilihnya, lalu pada butir kanan memasangkannya. Pembaca layar membaca "A. {teks}, berpasangan dengan 2" atau "A. {teks}, belum berpasangan".
  - "Kunci jawaban" aktif bila ketiga butir kiri berpasangan.
- **P-28. Susun kata.**
  - Bagian atas berisi baris kalimat: `awalan` (bila ada, tidak bisa diketuk) diikuti kepingan yang sudah ditempatkan. Bagian bawah berisi kepingan yang belum ditempatkan, diacak per pemain, sebagai tombol sedikitnya 44 × 44 px yang membungkus ke baris berikutnya.
  - Mengetuk kepingan di bawah menambahkannya ke akhir kalimat. Mengetuk kepingan di kalimat mengembalikannya ke tempat semula di bawah.
  - Pembaca layar membaca kalimat yang sudah tersusun setiap kali berubah (`aria-live="polite"` pada baris kalimat).
  - "Kunci jawaban" aktif bila semua kepingan sudah ditempatkan.
- **P-29. Petunjuk per bentuk.** Muatan tetap terpakai satu, dan skor tidak berkurang. Setelah Petunjuk dipakai, tombolnya menjadi "Petunjuk dipakai" seperti sekarang.

  | Bentuk | Yang tampil | Efek |
  |---|---|---|
  | satu (tetap) | Kalimat petunjuk | Satu pilihan keliru dicoret |
  | dua | Kalimat petunjuk | Tanpa coretan |
  | kalimat | Kalimat petunjuk | Satu kalimat keliru dicoret; teksnya tetap terbaca |
  | beberapa | Kalimat petunjuk ditambah "Ada {n} jawaban benar." | Tanpa coretan |
  | kelompok | Kalimat petunjuk | Satu pernyataan langsung diberi kelompok yang benar dan dikunci, bertanda "dari Petunjuk" |
  | urut | Kalimat petunjuk | Semua nomor dilepas, lalu langkah pertama di urutan benar langsung bernomor 1 dan dikunci |
  | pasang | Kalimat petunjuk | Butir kanan yang tidak berpasangan dicoret dan tidak bisa dipilih; pasangan yang memakainya dilepas |
  | susun | Kalimat petunjuk | Semua kepingan dikembalikan, lalu kepingan pertama susunan benar pertama langsung ditempatkan di awal dan dikunci |

  - Butir yang dikunci Petunjuk tidak bisa diubah pemain, dan server menerapkan nilainya sebelum menilai (P-43). Poinnya dihitung seperti butir lain.
  - Pilihan, kalimat, atau butir yang dicoret tetap bisa difokus dan dibacakan "…, dicoret Petunjuk" seperti sekarang.
  - Pernyataan, langkah, atau kepingan yang dikunci dibacakan "…, dari Petunjuk".
- **P-30. Pita umpan balik.** Sesudah Langkah 1 dikunci, pita menulis "Tepat" bila poin 40, "Sebagian benar" bila poin lebih dari 0 tetapi kurang dari 40, dan "Belum tepat" bila 0. Poin ("+{poin}") tampil bila lebih dari 0. Ikon: `ikon_emosi_hati` untuk Tepat, ikon tingkat "kurang tepat" yang sudah ada untuk Sebagian benar, dan `ikon_emosi_tanya` untuk Belum tepat.
- **P-31. Isi umpan balik per bentuk.** Selalu ada satu paragraf umpan balik di pita, ditambah daftar status butir untuk bentuk berbutir banyak. Status ditulis dengan kata (DRAF D-1).

  | Bentuk | Paragraf umpan balik | Daftar status |
  |---|---|---|
  | satu, dua, kalimat | Seperti sekarang: umpan balik pilihan pemain, ditambah umpan balik pilihan benar bila pemain keliru | Seperti sekarang: "Pilihanmu" dan "Jawaban tepat" |
  | beberapa | Umpan balik pilihan pertama (urutan tampil) yang dinilai salah, yaitu keliru dipilih atau benar terlewat; bila semua tepat, pilihan benar pertama | Setiap pilihan: "Benar, kamu pilih", "Benar, terlewat", "Keliru, kamu pilih", atau "Keliru, kamu lewati" |
  | kelompok | Umpan balik pernyataan pertama yang kelompoknya salah; bila semua tepat, pernyataan pertama | Setiap pernyataan: "Benar: {label}" atau "Seharusnya {label}" |
  | urut | Umpan balik langkah pertama (urutan benar) yang posisinya berbeda; bila semua tepat, langkah pertama | Urutan benar 1–4, setiap langkah dengan "Sama denganmu" atau "Kamu: ke-{n}" |
  | pasang | Umpan balik butir kiri pertama yang pasangannya salah; bila semua tepat, butir kiri pertama | Setiap butir kiri: "{huruf} dengan {nomor}: benar" atau "{huruf} dengan {nomor}: seharusnya {nomor}" |
  | susun | `umpanBalikBenar` atau `umpanBalikKeliru` | "Susunanmu: …" dan, bila keliru, "Susunan yang tepat: …" (susunan benar pertama) |

  - Di HP (mode ringkas), daftar status Pilih beberapa, Kelompokkan, dan Pasangkan memakai kisi dua kolom berisi huruf atau nomor dan status, tanpa teks butir (percobaan 3 Plan). Urutkan dan Susun kata memakai daftar satu kolom.
  - Di laptop, teks butir tetap tampil bersama statusnya.
- **P-32. Pengumuman.** Saat `hasil_1` tiba, pembaca layar mendengar "Langkah 1 tepat. Tambah 40 poin.", "Langkah 1 sebagian benar. Tambah {poin} poin.", atau "Langkah 1 belum tepat." Saat `petunjuk` tiba, pengumumannya mengikuti P-29 (teks di bagian "Teks yang tampil").
- **P-33. Membuka ulang dan menyambung ulang.** Pilihan yang belum dikunci hilang bila dialog ditutup atau dibuka ulang, sama dengan Pilih satu. Petunjuk yang sudah dipakai dikirim ulang bersama efeknya (coretan, jumlah benar, atau butir yang dikunci). Sesudah Langkah 1 dikunci, `hasil_1` dikirim ulang dengan rincian butir (P-42), sehingga umpan balik tampil sama seperti sebelum terputus.
- **P-34. Langkah 2 dan kartu dampak.** Tidak berubah untuk semua bentuk.
- **P-35. Pratinjau konsol.** Pratinjau penyunting (`?pratinjau=1`) menampilkan semua bentuk dengan dialog sungguhan. Penilaian Langkah 1 dihitung di klien dengan `poinLangkah1` yang sama, dan Petunjuk di pratinjau memakai efek P-29 dengan pilihan acak tetap (bukan berbenih ruang).

### E. Rekap pemain, layar kelas, statistik, hasil, dan CSV

- **P-36. Rekap pemain.** Baris "Langkah 1" setiap kejadian menulis "Tepat", "Sebagian benar", atau "Belum tepat" (ikon seperti P-30) dan poin kejadian seperti sekarang. Isi di bawahnya:
  - satu, dua, kalimat: "Pilihanmu" dan, bila keliru, "Jawaban tepat" (seperti sekarang);
  - beberapa: setiap pilihan dengan statusnya (P-31);
  - kelompok: setiap pernyataan dengan "Benar: {label}" atau "Seharusnya {label}";
  - urut: "Urutan yang tepat", lalu langkah 1–4 dengan "Sama denganmu" atau "Kamu: ke-{n}";
  - pasang: setiap butir kiri dengan butir kanan pasangannya yang benar, ditambah "Kamu: {teks}" bila pemain memilih butir lain;
  - susun: "Susunanmu" dan, bila keliru, "Susunan yang tepat".
- **P-37. Pembahasan di layar kelas.** Kartu Langkah 1 per bentuk:
  - satu, dua, kalimat: batang persen per pilihan dan penanda "Jawaban tepat" (dua atau tiga batang);
  - beberapa: persen pemain yang memilih setiap pilihan, penanda "Jawaban tepat" pada pilihan benar, dan catatan "Persen pemain yang memilih setiap pilihan.";
  - kelompok, urut, dan pasang: persen pemain yang benar untuk setiap pernyataan, langkah, atau butir kiri, dengan jawaban benarnya ("Kewajiban", "Langkah ke-2", atau teks butir kanan);
  - susun: susunan benar pertama sebagai satu kalimat;
  - semua bentuk baru: baris "Tepat semua: {n}%".
  - Judul "Kejadian {i} dari {n} · {m} pemain menjawab" memakai jumlah pemain yang mengunci Langkah 1 (`menjawab1`), bukan jumlah batang.
- **P-38. Layar kelas saat bermain** (papan, kemajuan, peta kelas, podium): tidak berubah.
- **P-50. Statistik per kejadian (JS-13).**
  - "Langkah 1 benar" dan ketepatan Langkah 1 memakai P-14. Indeks kesulitan tetap proporsi jawaban selesai dengan poin 100.
  - Rincian Langkah 1 per bentuk:
    - satu, dua, kalimat: sebaran pilihan dan "Keliru terbanyak" seperti sekarang;
    - beberapa: persen pemilih setiap pilihan, "Keliru terbanyak" (pilihan keliru yang paling sering dipilih), dan "Paling sering terlewat" (pilihan benar yang paling jarang dipilih);
    - kelompok, urut, pasang: persen benar setiap pernyataan, langkah, atau butir kiri, dan "Paling sering salah";
    - susun: persen benar dan "Susunan keliru terbanyak";
    - semua bentuk baru: baris "Bentuk Langkah 1: {nama}" dan "rata-rata poin Langkah 1 {n}" di baris fakta.
  - Kejadian tetap dihitung per versi; mengubah bentuk menghasilkan versi baru saat diterbitkan, sehingga statistik tidak tercampur.
- **P-51. Hasil per ruang dan rincian pemain (JS-11).** Kolom Langkah 1 rincian pemain mengikuti P-36, ditambah "{n} poin" untuk Sebagian benar. Peringkat lengkap dan ringkasan tidak berubah selain arti P-14.
- **P-52. CSV jawaban.** Kolom "Langkah 1: huruf" dan "Langkah 1: pilihan" berisi jawaban ringkas menurut huruf dan nomor yang dilihat pemain:

  | Bentuk | "Langkah 1: huruf" | "Langkah 1: pilihan" |
  |---|---|---|
  | satu, dua, kalimat | `B` | Teks pilihan |
  | beberapa | `A, C` | Teks pilihan dipisah ` · ` |
  | kelompok | `A=Hak, B=Kewajiban, C=Hak, D=Kewajiban` | Teks pernyataan dipisah ` · ` menurut huruf |
  | urut | `C, A, B, D` (urutan pemain) | Teks langkah menurut urutan pemain, dipisah ` · ` |
  | pasang | `A-2, B-1, C-4` | Pasangan teks "{kiri} = {kanan}" dipisah ` · ` |
  | susun | Huruf kepingan menurut urutan pemain | Kalimat yang disusun pemain (dengan awalan) |

  - "Langkah 1: benar" bernilai "Ya" bila poin Langkah 1 = 40.
  - Dua kolom baru di ujung kanan, sesudah "Durasi (menit)": "Langkah 1: bentuk" (nama bentuk, termasuk "Pilih satu") dan "Langkah 1: poin" (0–40). Urutan kolom lama tidak berubah. CSV peserta tidak berubah.
- **P-53. Ringkasan dasbor.** Tidak berubah selain arti P-14.

### F. Server

- **P-39. Urutan dan id pilihan per pemain.**
  - Diacak per pemain dengan benih seperti sekarang: Pilih satu, Pilih beberapa, Kelompokkan, Urutkan, kedua kolom Pasangkan, dan kepingan Susun kata. Tidak diacak: Dua pilihan dan Pilih kalimat.
  - Tujuh id pemain yang lama tetap diambil pertama dari pembangkit berbenih (4 untuk Langkah 1 dan 3 untuk Langkah 2), sehingga Pilih satu menghasilkan urutan dan id yang sama persis dengan v1.2. Bentuk yang butuh lebih dari 4 id di Langkah 1 (Pasangkan 7, Susun kata sampai 6) mengambil id tambahan sesudah ketujuh id itu dari pembangkit yang sama.
  - `urutan_opsi_json` menyimpan id asli menurut urutan tampil: `langkah1` (pilihan, pernyataan, langkah, butir kiri, atau kepingan), `langkah1Kanan` (hanya Pasangkan), dan `langkah2`.
- **P-40. Kunci Langkah 1.** Server menerima `kunci_1` hanya bila bentuk isiannya cocok dengan bentuk kejadian (bagian "Data, protokol, API, dan migrasi"), semua id milik pemain itu untuk kejadian itu, dan syarat P-22 sampai P-28 terpenuhi (misalnya keempat langkah bernomor tepat sekali). Pesan yang tidak sah diabaikan tanpa balasan, seperti sekarang.
- **P-41. Penyimpanan jawaban.** Kolom yang sudah ada dipakai, dengan id asli:

  | Bentuk | `langkah1_opsi` |
  |---|---|
  | satu, dua, kalimat | `1b` |
  | beberapa | Id terpilih menurut urutan asli, dipisah koma: `1a,1c` |
  | kelompok | Setiap pernyataan menurut urutan asli: `1a:0,1b:1,1c:0,1d:1` |
  | urut | Id langkah menurut urutan jawaban pemain: `1c,1a,1b,1d` |
  | pasang | Setiap butir kiri menurut urutan asli: `1a:1f,1b:1e,1c:1h` |
  | susun | Id kepingan menurut urutan jawaban pemain: `1c,1a,1b,1d` |

  `langkah1_benar` 1 bila poin Langkah 1 = 40, selain itu 0. `poin` berisi total seperti sekarang. SQLite Durable Object memakai kolom yang sama. Tabel `petunjuk` Durable Object menyimpan `opsi` sebagai teks kosong (tanpa efek), id asli yang dicoret, atau `{id asli}:{nilai}` untuk butir yang dikunci (kelompok 0 atau 1, posisi 1 untuk urut dan susun).
- **P-42. Hasil Langkah 1.** `hasil_1` untuk bentuk baru memuat rincian per butir (P-45), dipakai dialog, umpan balik, dan rekap.
- **P-43. Petunjuk di server.** `pilihCoretan` (acak berbenih seperti sekarang) dipakai untuk Pilih satu dan Pilih kalimat (pilihan keliru). Untuk Kelompokkan, satu pernyataan dipilih acak berbenih. Urutkan memakai langkah pertama urutan benar, Pasangkan memakai butir kanan yang tidak berpasangan, dan Susun kata memakai kepingan pertama susunan benar pertama. Dua pilihan dan Pilih beberapa tidak punya efek. Saat `kunci_1` diterima, nilai butir yang dikunci Petunjuk diterapkan sebelum penilaian, menggantikan isian pemain untuk butir itu.
- **P-44. Penjaga tambahan protokol.** `tambahanDiperlukan(ruang)` bernilai 2 bila sedikitnya satu kejadian di ruang berbentuk baru, 1 bila ruang berdurasi 5 menit, dan 0 selain itu. Penjaga JS-25 P-9 memakai nilai ini tanpa perubahan lain: sambungan pemain dengan `tambahan` kurang dari nilai itu menerima `galat` `VERSI_BERBEDA` lalu ditutup 4005. Layar pemain menyambung dengan `?tambahan=2`. `/api/sehat` menjawab `"tambahan":2`.

### G. Penyunting kejadian di konsol

- **P-60. Pilihan bentuk.** Bagian "Langkah 1" penyunting diawali kelompok tombol "Bentuk Langkah 1" dengan delapan pilihan (P-1), satu terpilih (`aria-pressed`). Di bawahnya tampil satu kalimat penjelasan bentuk yang terpilih.
- **P-61. Pindah bentuk.** Pertanyaan dan kalimat petunjuk selalu dipertahankan. Teks dan umpan balik pilihan dipertahankan menurut urutan bila bentuk baru juga memakainya; isian lain dimulai kosong. Bila ada isian berisi yang akan hilang, konsol meminta konfirmasi "Ubah bentuk Langkah 1?" lebih dulu. Memilih Kelompokkan mengisi label "Hak" dan "Kewajiban" bila label masih kosong (DRAF D-3).
- **P-62. Isian per bentuk.**
  - Pilih satu dan Pilih beberapa: empat pilihan dengan teks, tanda kunci, dan umpan balik. Tanda kunci berupa tombol pilihan tunggal untuk Pilih satu, dan kotak centang untuk Pilih beberapa.
  - Dua pilihan: dua pilihan seperti di atas, ditambah tombol "Isi Benar dan Salah" yang aktif bila teks A dan B masih kosong.
  - Pilih kalimat: ketiga kalimat diambil dari isian Situasi dengan `pecahKalimat` dan tampil hanya baca, masing-masing dengan tanda kunci dan umpan balik. Bila situasi tidak tepat 3 kalimat, bagian Langkah 1 menampilkan temuan `KALIMAT_TIDAK_COCOK`. Umpan balik dipertahankan menurut urutan saat situasi diubah.
  - Kelompokkan: dua isian label, lalu empat pernyataan dengan teks, dua tombol pilihan tunggal berlabel kelompok, dan umpan balik.
  - Urutkan: empat langkah menurut urutan benar, masing-masing dengan teks, umpan balik, dan tombol "Naik" dan "Turun".
  - Pasangkan: tiga butir kiri (teks, daftar pilihan "Pasangan" berisi butir kanan, dan umpan balik), lalu empat butir kanan (teks). Butir kanan yang tidak dipakai butir kiri mana pun ditandai "Tidak berpasangan".
  - Susun kata: isian "Awalan (boleh kosong)", 4 sampai 6 kepingan dengan tombol "Tambah kepingan" dan "Hapus", lalu 1 sampai 3 susunan benar. Setiap susunan dibuat dengan mengetuk kepingan sesuai urutan, dengan tombol "Ulangi susunan ini", "Tambah susunan lain", dan "Hapus susunan". Di bawahnya isian "Umpan balik bila benar" dan "Umpan balik bila keliru".
- **P-63. Validasi langsung.** Temuan P-11 tampil di bagian dan isian yang bersangkutan seperti sekarang (JS-12), termasuk ringkasan "{n} galat". Peringatan `KATA_SAMA` tidak menolak penyimpanan.
- **P-64. Penghitung karakter.** Batas karakter setiap isian mengikuti P-2 sampai P-9.
- **P-65. Daftar kejadian.** Tidak berubah.
- **P-66. Kejadian lama.** Membuka dan menyimpan ulang kejadian Pilih satu tanpa perubahan tidak mengubah `isi_json`-nya (tanpa isian `bentuk`).

### H. Uji, simulasi, dan dokumen

- **P-70. Kejadian uji.** Berkas `e2e/jejak-setara/data/kejadian-variasi.json` memuat K-901 sampai K-907, satu per bentuk baru, dengan rujukan dari pustaka bank awal. Uji ujung ke ujung, uji server, dan simulasi beban memasukkannya lewat API konsol di server lokal ke paket uji "Uji variasi" bersama 9 kejadian Paket inti, lalu memakai ruang uji. Kejadian ini tidak pernah disemai ke lingkungan uji atau produksi.
- **P-71. Simulasi beban.** `simulasi-beban.mjs` mendapat pilihan `--variasi`: membuat paket "Uji variasi" (P-70) dan memakai ruang dengan paket itu. Bot menjawab setiap bentuk dengan isian acak yang sah, termasuk sesudah memakai Petunjuk, dan menyambung dengan `?tambahan=2`.
- **P-72. Dokumen.** Setiap ZIP Build mencatat bagiannya di PRD (JFR yang diubah, 8.3–8.5, 10, 11.2, 16, 17, 20, dan 21), Architecture (5.1, 5.4, 6.2–6.4, 8.3, dan 8.4), Design System 10, AGENTS (bagian 5 dan bagian 7 butir 14), dan `PLAN.md`. ZIP JS-27d menambahkan `rilis/v1.3.md`.

## Beberapa pemain sekaligus

- Setiap pemain menjawab kejadian sendiri dengan urutan dan id miliknya. Jawaban satu pemain tidak terlihat pemain lain sampai pembahasan.
- Pemain dengan kode lama tidak bisa masuk ruang yang memuat bentuk baru (P-44), dan penjaga berjalan sebelum `halo`, sehingga tidak memakan batas pemain. Pemain dengan kode lama dan kode baru tetap bisa bersama di ruang yang hanya berisi Pilih satu.
- Pembahasan dan statistik menghitung pemain yang tidak dikeluarkan, seperti sekarang.

## Status antarmuka

| Layar | Keadaan | Tampilan |
|---|---|---|
| Dialog, semua bentuk | Masa tunggu 600 ms | Tombol jawaban nonaktif sebentar seperti sekarang |
| Dialog, semua bentuk | Belum lengkap | "Kunci jawaban" nonaktif sampai syarat P-22 sampai P-28 terpenuhi |
| Dialog, semua bentuk | Mengunci | Semua tombol jawaban nonaktif sampai `hasil_1` tiba |
| Dialog, Petunjuk | Menunggu `petunjuk` | Tombol Petunjuk dan "Kunci jawaban" menunggu paling lama 2 detik |
| Dialog, Petunjuk | Sudah dipakai | Kotak petunjuk dan efek P-29 |
| Dialog | Kemunculan pertama bentuk dalam ronde | Baris arahan di bawah pertanyaan |
| Dialog, Kelompokkan di HP | Satu pernyataan per layar | "Pernyataan {i} dari 4", dua tombol besar, empat penanda |
| Dialog, Pasangkan | Butir kiri dipilih | Bingkai `sun` pada butir kiri itu |
| Dialog | Umpan balik | Pita P-30 dan isi P-31 |
| Dialog | Terputus dan menyambung ulang | Seperti sekarang; P-33 |
| Layar pemain dengan kode lama | Masuk ruang berbentuk baru | "Ada pembaruan. Muat ulang halaman." dan tombol "Muat ulang" |
| Penyunting | Pindah bentuk dengan isian berisi | Konfirmasi "Ubah bentuk Langkah 1?" |
| Penyunting, Pilih kalimat | Situasi bukan 3 kalimat | Temuan `KALIMAT_TIDAK_COCOK` |
| Layar kelas, pembahasan | Bentuk baru | Kartu P-37 dengan "Tepat semua: {n}%" |
| Statistik | Bentuk baru | Rincian P-50 |

## Teks yang tampil (final)

Kelompok `dialog` di `TEKS` (layar pemain):

| Kunci | Teks |
|---|---|
| `dialog.langkahBentuk` | Langkah {n} dari 2 · {bentuk} |
| `dialog.bentuk.dua` | Dua pilihan |
| `dialog.bentuk.kalimat` | Pilih kalimat |
| `dialog.bentuk.beberapa` | Pilih beberapa |
| `dialog.bentuk.kelompok` | Kelompokkan |
| `dialog.bentuk.urut` | Urutkan |
| `dialog.bentuk.pasang` | Pasangkan |
| `dialog.bentuk.susun` | Susun kata |
| `dialog.arahan.dua` | Pilih satu dari dua pilihan, lalu kunci jawaban. |
| `dialog.arahan.kalimat` | Ketuk kalimat dari situasi yang menjawab pertanyaan, lalu kunci jawaban. |
| `dialog.arahan.beberapa` | Pilih semua yang benar, bisa lebih dari satu, lalu kunci jawaban. |
| `dialog.arahan.kelompok` | Pilih kelompok untuk setiap pernyataan, lalu kunci jawaban. |
| `dialog.arahan.urut` | Ketuk langkah sesuai urutan. Ketuk lagi untuk melepas nomornya. |
| `dialog.arahan.pasang` | Ketuk butir kiri, lalu pasangannya di kanan. Satu butir kanan tidak berpasangan. |
| `dialog.arahan.susun` | Ketuk kepingan sesuai urutan kalimat. Ketuk lagi untuk mengembalikannya. |
| `dialog.sebagianBenar` | Sebagian benar |
| `dialog.pernyataanKe` | Pernyataan {i} dari 4 |
| `dialog.penanda` | {i} · {label} |
| `dialog.belumBernomor` | belum bernomor |
| `dialog.nomor` | nomor {n} |
| `dialog.berpasangan` | berpasangan dengan {nomor} |
| `dialog.belumBerpasangan` | belum berpasangan |
| `dialog.keKanan` | → {nomor} |
| `dialog.keKiri` | {huruf} ← |
| `dialog.dariPetunjuk` | dari Petunjuk |
| `dialog.status.benarDipilih` | Benar, kamu pilih |
| `dialog.status.benarTerlewat` | Benar, terlewat |
| `dialog.status.keliruDipilih` | Keliru, kamu pilih |
| `dialog.status.keliruDilewati` | Keliru, kamu lewati |
| `dialog.status.kelompokBenar` | Benar: {label} |
| `dialog.status.kelompokSeharusnya` | Seharusnya {label} |
| `dialog.status.urutSama` | Sama denganmu |
| `dialog.status.urutKamu` | Kamu: ke-{n} |
| `dialog.status.pasangBenar` | {huruf} dengan {nomor}: benar |
| `dialog.status.pasangSeharusnya` | {huruf} dengan {nomor}: seharusnya {tepat} |
| `dialog.urutanTepat` | Urutan yang tepat |
| `dialog.susunanmu` | Susunanmu: {kalimat} |
| `dialog.susunanTepat` | Susunan yang tepat: {kalimat} |

Kelompok `skill` dan `pengumuman`:

| Kunci | Teks |
|---|---|
| `skill.jumlahBenar` | Ada {n} jawaban benar. |
| `skill.umumPetunjukSaja` | Petunjuk: {kalimat} |
| `skill.umumPetunjukJumlah` | Petunjuk: {kalimat} Ada {n} jawaban benar. |
| `skill.umumPetunjukTetap` | Petunjuk: {kalimat} Satu jawaban sudah ditempatkan. |
| `skill.umumPetunjuk` (tetap) | Petunjuk: {kalimat} Satu pilihan dicoret. |
| `pengumuman.langkah1Sebagian` | Langkah 1 sebagian benar. Tambah {poin} poin. |

Kelompok `rekap`:

| Kunci | Teks |
|---|---|
| `rekap.kamu` | Kamu: {teks} |
| `rekap.urutanTepat` | Urutan yang tepat |

`TEKS_KONSOL`:

| Kunci | Teks |
|---|---|
| `sunting.bentuk` | Bentuk Langkah 1 |
| `sunting.bentukNama.satu` | Pilih satu |
| `sunting.bentukNama.dua` | Dua pilihan |
| `sunting.bentukNama.kalimat` | Pilih kalimat |
| `sunting.bentukNama.beberapa` | Pilih beberapa |
| `sunting.bentukNama.kelompok` | Kelompokkan |
| `sunting.bentukNama.urut` | Urutkan |
| `sunting.bentukNama.pasang` | Pasangkan |
| `sunting.bentukNama.susun` | Susun kata |
| `sunting.bentukKet.satu` | Empat pilihan, satu benar. Urutan pilihan diacak untuk setiap pemain. |
| `sunting.bentukKet.dua` | Dua pilihan, satu benar, urutan tetap. Cocok untuk Benar atau salah dan "Siapa yang benar?". Petunjuk hanya menampilkan kalimat petunjuk. |
| `sunting.bentukKet.kalimat` | Situasi harus tepat 3 kalimat. Pemain mengetuk satu kalimat yang menjawab pertanyaan. Petunjuk mencoret satu kalimat yang keliru. |
| `sunting.bentukKet.beberapa` | Empat pilihan, 2 atau 3 benar. Pemain yang memakai Petunjuk melihat jumlah jawaban benar, jadi jangan sebut jumlahnya di kalimat petunjuk. |
| `sunting.bentukKet.kelompok` | Empat pernyataan dan dua kelompok. Setiap kelompok berisi sedikitnya satu pernyataan. |
| `sunting.bentukKet.urut` | Empat langkah, ditulis menurut urutan yang benar. Pakai hanya untuk tindakan yang urutannya benar-benar satu. |
| `sunting.bentukKet.pasang` | Tiga butir kiri dan empat butir kanan; satu butir kanan tidak berpasangan. Hindari kata yang sama pada butir dan pasangannya. |
| `sunting.bentukKet.susun` | 4–6 kepingan dan 1–3 susunan benar. Tulis semua susunan lain yang tetap benar. |
| `sunting.ubahBentukJudul` | Ubah bentuk Langkah 1? |
| `sunting.ubahBentukIsi` | Isian pilihan yang tidak dipakai bentuk baru akan dihapus. Pertanyaan dan kalimat petunjuk tetap. |
| `sunting.ubahBentukYa` | Ubah bentuk |
| `sunting.isiBenarSalah` | Isi Benar dan Salah |
| `sunting.teksBenar` | Benar |
| `sunting.teksSalah` | Salah |
| `sunting.kalimatKe` | Kalimat {huruf} (dari situasi) |
| `sunting.labelKelompok` | Label kelompok {n} |
| `sunting.labelHak` | Hak |
| `sunting.labelKewajiban` | Kewajiban |
| `sunting.pernyataan` | Pernyataan {huruf} |
| `sunting.langkahKe` | Langkah ke-{n} |
| `sunting.naik` | Naik |
| `sunting.turun` | Turun |
| `sunting.butirKiri` | Butir kiri {huruf} |
| `sunting.butirKanan` | Butir kanan {nomor} |
| `sunting.pasangan` | Pasangan |
| `sunting.tidakBerpasangan` | Tidak berpasangan |
| `sunting.awalan` | Awalan (boleh kosong) |
| `sunting.kepingan` | Kepingan {huruf} |
| `sunting.tambahKepingan` | Tambah kepingan |
| `sunting.hapus` | Hapus |
| `sunting.susunanKe` | Susunan benar {n} |
| `sunting.ulangiSusunan` | Ulangi susunan ini |
| `sunting.tambahSusunan` | Tambah susunan lain |
| `sunting.hapusSusunan` | Hapus susunan |
| `sunting.susunanKosong` | Ketuk kepingan sesuai urutan kalimat yang benar. |
| `sunting.umpanBalikBenar` | Umpan balik bila benar |
| `sunting.umpanBalikKeliru` | Umpan balik bila keliru |
| `temuan.OPSI_BENAR_BEBERAPA` | Tandai 2 atau 3 pilihan Langkah 1 sebagai kunci. |
| `temuan.BENTUK_JUMLAH` | Jumlah isian Langkah 1 tidak sesuai bentuknya. |
| `temuan.KALIMAT_TIDAK_COCOK` | Untuk Pilih kalimat, situasi harus tepat 3 kalimat. |
| `temuan.KELOMPOK_LABEL` | Dua label kelompok harus berbeda, dan setiap kelompok berisi sedikitnya satu pernyataan. |
| `temuan.PASANGAN_SALAH` | Setiap butir kiri butuh pasangan yang berbeda, dan tepat satu butir kanan tidak berpasangan. |
| `temuan.KATA_SAMA` | Butir ini memakai kata yang sama dengan pasangannya, jadi jawabannya mudah ditebak. |
| `temuan.SUSUNAN_SALAH` | Setiap susunan harus memakai semua kepingan tepat sekali, tanpa susunan yang sama. |
| `statistik.bentuk` | Bentuk Langkah 1: {bentuk} |
| `statistik.faktaPoin1` | rata-rata poin Langkah 1 {n} |
| `statistik.persenPemilih` | Persen pemain yang memilih setiap pilihan; jumlahnya bisa lebih dari 100%. |
| `statistik.persenBenarButir` | Persen pemain yang benar untuk setiap butir. |
| `statistik.terlewatTerbanyak` | Paling sering terlewat |
| `statistik.salahTerbanyak` | Paling sering salah |
| `statistik.susunanKeliru` | Susunan keliru terbanyak: {kalimat} |
| `kelas.tepatSemua` | Tepat semua: {n}% |
| `kelas.persenPemilih` | Persen pemain yang memilih setiap pilihan. |
| `kelas.persenBenarButir` | Persen pemain yang benar untuk setiap butir. |
| `kelas.jawabanButir` | Jawaban: {teks} |
| `kelas.langkahKe` | Langkah ke-{n} |
| `hasil.rSebagian` | Sebagian benar |
| `hasil.rPoin1` | {n} poin |
| `csv.bentukL1` | Langkah 1: bentuk |
| `csv.poinL1` | Langkah 1: poin |

Nama bentuk di CSV, statistik, dan rincian memakai `sunting.bentukNama.*`. Teks yang dipakai ulang: `dialog.tepat`, `dialog.belumTepat`, `dialog.poin`, `dialog.jawabanTepat`, `dialog.pilihanmu`, `skill.dicoret`, `skill.dipakai`, `kelas.jawabanTepat`, `konfirmasi` (tombol Batal), dan `galat.VERSI_BERBEDA`.

## Data, protokol, API, dan migrasi

- **Tipe** (`inti/tipe.ts`): `BentukLangkah1 = "satu" | "dua" | "kalimat" | "beberapa" | "kelompok" | "urut" | "pasang" | "susun"`. `IsiKejadian.langkah1` menjadi union berpembeda menurut `bentuk` (tidak ada `bentuk` = Pilih satu, dengan bentuk data seperti sekarang). Fungsi `bentukLangkah1(isi)` mengembalikan `"satu"` bila isian tidak ada.
- **Protokol** (`PROTOKOL_VERSI` 6, `PROTOKOL_TAMBAHAN` 2). Semua isian baru pilihan (`optional`) dan hanya dikirim untuk kejadian berbentuk baru, sehingga pesan kejadian Pilih satu sama persis dengan v1.2. Batas angka mengikuti P-2 sampai P-9.

  ```ts
  const bentukBaru = () => z.enum(["dua", "kalimat", "beberapa", "kelompok", "urut", "pasang", "susun"]);
  const butir = (maks: number) => z.object({ id: id(), teks: teks(maks) }).strict();

  // kejadian_terbuka
  bentuk: bentukBaru().optional(),
  opsi1: z.array(butir(160)).min(2).max(6), // superRefine: tanpa bentuk tepat 4 dan teks ≤ 90; per bentuk sesuai P-2 sampai P-9
  kanan1: z.array(butir(40)).length(4).optional(), // hanya pasang
  kelompok1: z.tuple([teks(16), teks(16)]).optional(), // hanya kelompok
  awalan1: teks(30).optional(), // hanya susun, bila ada

  // kunci_1 (opsiId tetap wajib: id pertama dari isian di bawah untuk bentuk baru)
  pilihanIds: z.array(id()).min(1).max(6).optional(), // beberapa (himpunan), urut dan susun (urutan)
  kelompokIsi: z.array(z.object({ id: id(), k: z.union([z.literal(0), z.literal(1)]) }).strict()).length(4).optional(),
  pasanganIsi: z.array(z.object({ kiri: id(), kanan: id() }).strict()).length(3).optional(),

  // petunjuk (opsiDicoret menjadi pilihan)
  opsiDicoret: id().optional(),
  jumlahBenar: z.union([z.literal(2), z.literal(3)]).optional(),
  tetap: z.object({ id: id(), nilai: angkaBulat(0, 6) }).strict().optional(),

  // hasil_1 (opsiBenar tetap wajib: untuk bentuk berbutir banyak berisi id butir pertama di rincian1)
  bentuk: bentukBaru().optional(),
  rincian1: z.array(z.object({ id: id(), kamu: z.string().max(8), tepat: z.string().max(8) }).strict()).max(6).optional(),

  // selesai.rekap[] (pilihan1 dan opsiBenar1 tetap wajib: teks butir pertama)
  bentuk1: bentukBaru().optional(),
  poin1: angkaBulat(0, 40).optional(),
  baris1: z.array(z.object({ teks: teks(160), benar: z.boolean(), kamu: teks(160).nullable(), tepat: teks(160).nullable() }).strict()).max(6).optional(),

  // data_pembahasan (protokol kelas)
  bentuk1: bentukBaru().optional(),
  opsi1: array 2–6 berisi { id, teks (≤ 160), benar, jumlah, tepat?: teks(160) },
  kanan1: z.array(butir(40)).length(4).optional(),
  menjawab1: angkaBulat(0, BATAS_PESAN.pemainMaks).optional(),
  tepatSemua1: angkaBulat(0, BATAS_PESAN.pemainMaks).optional(),
  ```

  Arti `rincian1.kamu` dan `rincian1.tepat` per bentuk, dan arti `jumlah`, `benar`, serta `tepat` di `data_pembahasan`:

  | Bentuk | `rincian1` (satu baris per butir) | `data_pembahasan.opsi1` |
  |---|---|---|
  | dua, kalimat | Tidak dikirim | Seperti Pilih satu: `jumlah` = pemilih, `benar` = kunci |
  | beberapa | Per pilihan (urutan tampil): `kamu` dan `tepat` bernilai `1` (dipilih atau benar) atau `0` | `jumlah` = pemain yang memilihnya, `benar` = kunci |
  | kelompok | Per pernyataan (urutan tampil): kelompok pemain dan kelompok benar (`0` atau `1`) | `jumlah` = pemain yang benar, `tepat` = label kelompok benar |
  | urut | Per langkah menurut urutan benar: nomor pemain dan nomor benar (`1`–`4`) | `jumlah` = pemain yang menempatkannya di posisi benar, `tepat` = "Langkah ke-{n}" |
  | pasang | Per butir kiri (urutan tampil): id butir kanan pilihan pemain dan id pasangan benar (id milik pemain) | `jumlah` = pemain yang benar, `tepat` = teks butir kanan pasangannya |
  | susun | Per posisi: id kepingan pemain dan id kepingan susunan benar terdekat (susunan dengan posisi sama terbanyak; seri: yang pertama) | `opsi1` = kepingan menurut susunan benar pertama, `jumlah` 0; susunan dibaca dari urutan `opsi1` |

  `baris1` di rekap memakai teks yang siap ditampilkan: teks butir, `kamu` (teks pilihan pemain, label, atau nomor), dan `tepat` (teks benar, label, atau nomor), dengan `null` bila tidak berlaku.
- **Alamat sambungan.** `/ws/ruang/{KODE}?tambahan=2`.
- **API konsol.**
  - Simpan kejadian (`PUT /api/kejadian/{id}`, dan rute buat baru) menerima isi per bentuk dengan validasi P-10 dan P-11.
  - `GET /api/statistik/kejadian`: `pilihan1` berisi 2 sampai 6 butir; isian baru `bentuk1`, `poin1Rata`, `terlewatTerbanyak`, `salahTerbanyak`, dan `susunanKeliru` (semuanya pilihan, skema tidak ketat).
  - Rincian peserta (`GET /api/ruang/{id}/peserta/{peserta}`): isian baru `bentuk1`, `poin1`, dan `baris1` (pilihan).
  - CSV jawaban: dua kolom terakhir P-52.
- **D1.** Tanpa migrasi (P-41). Statistik tetap dihitung dari baris agregat per versi, `langkah1_opsi`, dan `langkah2_opsi`. Jawaban bentuk baru dikelompokkan per teks `langkah1_opsi` dan diurai di `susunStatistik`.
- **Fungsi murni untuk uji unit:** `bentukLangkah1`, `pecahKalimat`, `poinLangkah1` per bentuk, penilaian jawaban per bentuk (dari isi dan jawaban ke poin dan rincian), penerapan butir Petunjuk, penyandian dan penguraian `langkah1_opsi`, `tambahanDiperlukan`, serta keadaan dialog per bentuk (pilih, lepas, pindah, kunci). Nama akhirnya ditetapkan saat Build.

## Aset

Tidak ada aset baru. Kotak centang, kotak nomor, garis pasangan, dan kepingan digambar CSS dan SVG dengan token Design System yang sudah ada (`ink`, `sun`, `cream`, `mist`, `leaf`, dan `mango`). Ikon yang dipakai ulang: `ikon_petunjuk`, `ikon_emosi_hati`, `ikon_emosi_tanya`, ikon tingkat "kurang tepat", dan `ikon_centang`.

## Keamanan dan privasi

- Jawaban bentuk baru divalidasi di server (P-40). Isian yang tidak dikenal atau tidak cocok dengan bentuk kejadian diabaikan, dan semua id harus milik pemain itu.
- Kunci jawaban tidak dikirim ke HP sebelum Langkah 1 dikunci: `kejadian_terbuka` hanya memuat teks butir, dan `petunjuk` hanya memuat efek P-29.
- Tidak ada data pribadi baru. CSV hanya mendapat bentuk dan poin Langkah 1.
- Teks naskah tetap teks polos (P-10), sehingga tidak ada HTML dari isi yang tampil di layar.

## Di luar cakupan

- Bentuk baru di Langkah 2.
- Isian bebas (siswa mengetik), menyeret di HP, garis seret, dan Pasangkan 4 + 4.
- Mengubah ke-40 kejadian lama ke bentuk baru.
- Tingkat keyakinan, alasan bertingkat, dan "coba lagi" (calon fitur sesudah uji coba kelas).
- Saringan menurut bentuk di daftar bank kejadian dan di halaman Statistik.
- Naskah K-41 sampai K-56 dan semai tambahan kedua (pekerjaan Sesi B, lihat PB-2).
- Mode solo (JS-28).

## DRAF untuk ditinjau pemilik proyek

- **D-1. Label status di umpan balik Pilih beberapa.**
  - (a, saran) "Benar, kamu pilih", "Benar, terlewat", "Keliru, kamu pilih", dan "Keliru, kamu lewati".
  - (b) "Tepat dipilih", "Seharusnya dipilih", "Tidak tepat dipilih", dan "Tepat dilewati".
- **D-2. Kapan arahan cara menjawab tampil.**
  - (a, saran) Hanya saat pertama kali bertemu bentuk itu dalam satu ronde; sesudahnya chip bentuk sudah cukup.
  - (b) Setiap kali: lebih jelas, tetapi dialog di HP terkecil selalu tergulir sedikit.
- **D-3. Label bawaan Kelompokkan.**
  - (a, saran) "Hak" dan "Kewajiban" diisi otomatis saat memilih bentuk, dan bisa diubah.
  - (b) Label selalu kosong dan wajib diisi penulis.
- **D-4. Penanda kolom Pasangkan.**
  - (a, saran) Butir kiri berhuruf A–C dan butir kanan bernomor 1–4, sehingga pasangan bisa disebut "A dengan 2" di layar, rekap, CSV, dan pembahasan.
  - (b) Kedua kolom berhuruf (A–C dan E–H).

## Kriteria penerimaan

Setiap kriteria diberi tanda bagian: [a], [b], [c], [d], atau [semua] (diperiksa ulang di setiap bagian).

- [ ] AC-1 [a] **Kejadian lama tetap.** `content:check:jejak` lulus untuk bank awal dan bank tambahan tanpa perubahan data; uji unit: urutan, id, pesan, dan `isi_json` kejadian Pilih satu sama persis dengan v1.2 (P-1, P-39, P-66); semua uji JS-08, JS-09, JS-11, dan JS-13 yang sudah ada lulus tanpa diubah, selain daftar bentuk dan arti P-14.
- [ ] AC-2 [a, b, c, d] **Skema dan validasi.** Untuk setiap bentuk bagian itu: contoh Lampiran A lolos, dan setiap kode P-11 tertangkap oleh sedikitnya satu contoh salah (uji unit `periksa.test.ts`); `pecahKalimat` diuji dengan tanda kutip penutup, tanda seru, dan tanda tanya.
- [ ] AC-3 [a, b, c, d] **Skor.** `poinLangkah1` untuk setiap bentuk bagian itu sama dengan tabel Lampiran B, termasuk memilih keempatnya di Pilih beberapa (0) dan jawaban 2-1-3-4 di Urutkan (30); `langkah1Benar` benar hanya pada 40.
- [ ] AC-4 [a, b, c, d] **Dialog.** Uji unit keadaan dialog per bentuk (pilih, lepas, pindah, syarat kunci, dan penerapan Petunjuk), dan uji ujung ke ujung di HP 731 × 411 dan laptop 1280 × 720 untuk setiap bentuk bagian itu: menjawab dengan sentuhan, menjawab dengan papan ketik, mengunci, umpan balik P-30 dan P-31, lalu Langkah 2 dan kartu dampak.
- [ ] AC-5 [a, b, c, d] **Tampilan HP.** Untuk setiap bentuk bagian itu di HP 731 × 411, 640 × 360, dan 610 × 343 (dunia), dengan isi terpanjang yang diizinkan: tombol "Kunci jawaban" selalu terlihat, semua target sentuh sedikitnya 44 × 44 px, dan tinggi yang harus digulir di tampilan pilihan tidak lebih dari angka percobaan Plan (Dua pilihan, Pilih kalimat, Pilih beberapa, Kelompokkan per layar, dan Susun kata 0 px; Pasangkan 16 px; Urutkan 32 px).
- [ ] AC-6 [a, b, c, d] **Petunjuk.** P-29 dan P-43 untuk setiap bentuk bagian itu di uji inti ruang (efek berbenih dan penerapan butir yang dikunci) dan di uji ujung ke ujung (kotak petunjuk, efek, dan pengumuman); Petunjuk dikirim ulang bersama efeknya saat dialog dibuka ulang (P-33).
- [ ] AC-7 [a] **Arahan dan chip.** Chip bentuk tampil selama Langkah 1 bentuk baru dan tidak tampil untuk Pilih satu; arahan tampil sekali per bentuk per ronde (atau setiap kali bila D-2 b) dan selalu menjadi deskripsi kelompok untuk pembaca layar.
- [ ] AC-8 [a] **Tambahan dan penjaga.** `/api/sehat` memuat `tambahan` 2; layar pemain menyambung dengan `?tambahan=2`; sambungan dengan `tambahan=1` ke ruang yang memuat bentuk baru menerima `VERSI_BERBEDA` lalu ditutup 4005, dan jumlah pemain ruang tidak berubah; sambungan dengan `tambahan=1` ke ruang yang hanya berisi Pilih satu, termasuk ruang 5 menit, tetap diterima; sambungan tanpa `tambahan` ke ruang 15 menit yang hanya berisi Pilih satu tetap diterima.
- [ ] AC-9 [a, b, c, d] **Server.** Uji inti ruang per bentuk bagian itu: urutan dan id per pemain (diacak atau tetap sesuai P-39), `kunci_1` sah dan tidak sah (P-40), `langkah1_opsi` (P-41), poin, waktu skor, dan `hasil_1` (P-42), serta kiriman ke D1.
- [ ] AC-10 [a, b, c, d] **Rekap.** Rekap pemain per bentuk bagian itu (P-36) lolos skema `selesai` dan tampil di uji ujung ke ujung.
- [ ] AC-11 [a, b, c, d] **Pembahasan layar kelas.** P-37 per bentuk bagian itu: `data_pembahasan` lolos skema, persen dan "Tepat semua" benar di uji server dengan beberapa pemain, dan kartu tampil di layar kelas 1024 × 768 dan 1920 × 1080.
- [ ] AC-12 [a, b, c, d] **Statistik.** P-50 per bentuk bagian itu di uji server dengan jawaban dari beberapa ruang, termasuk "Paling sering terlewat" (Pilih beberapa), "Paling sering salah" (Kelompokkan, Urutkan, Pasangkan), dan "Susunan keliru terbanyak" (Susun kata).
- [ ] AC-13 [a, b, c, d] **Hasil dan CSV.** P-51 dan P-52 per bentuk bagian itu: rincian pemain, kolom huruf dan pilihan, "Langkah 1: benar", dan dua kolom terakhir "Langkah 1: bentuk" dan "Langkah 1: poin"; kolom lama tidak bergeser (uji unit `csv.ts` dan unduhan di uji ujung ke ujung).
- [ ] AC-14 [a, b, c, d] **Penyunting.** P-60 sampai P-64 untuk setiap bentuk bagian itu di uji ujung ke ujung: membuat kejadian baru, mengisi, melihat temuan langsung, pratinjau, menyimpan, dan membuka lagi; pindah bentuk dengan konfirmasi; peringatan `KATA_SAMA` tidak menolak penyimpanan.
- [ ] AC-15 [semua] **Beban.** `sim:beban --variasi`, 1 ruang × 50 bot selama 120 detik, sekali tanpa tunda dan sekali dengan `--latensi-ms 80 --jitter-eksp-ms 40`: tanpa sambungan putus tak terduga, pelanggaran, dan galat; setiap bentuk yang sudah dibangun dijawab sedikitnya 20 kali; 50 dari 50 bot menerima `selesai` dengan rekap yang lolos skema; lalu lintas turun paling banyak 3 MB per pemain per 15 menit.
- [ ] AC-16 [semua] **Ukuran.** Dibandingkan dengan keadaan sebelum bagian itu (gzip level 9, tiga build), kenaikan paling banyak:

  | Bagian | Layar pemain | Konsol awal (termasuk `protokol.js` dan `protokol.css`) | Layar kelas |
  |---|---|---|---|
  | JS-27a | 1,5 KB | 2,0 KB | 0,4 KB |
  | JS-27b | 1,5 KB | 1,5 KB | 0,4 KB |
  | JS-27c | 2,0 KB | 2,0 KB | 0,4 KB |
  | JS-27d | 1,0 KB | 1,2 KB | 0,2 KB |

- [ ] AC-17 [semua] **Perintah resmi.** `content:check:jejak`, `test:jejak`, `test:jejak:server`, `build:jejak`, dan `test:e2e:jejak` lulus; `tsc --noEmit` dan ESLint Jejak bersih; `build:pages` menghasilkan 178 berkas yang identik byte.
- [ ] AC-18 [semua] **Tangkapan layar.** Folder `tests/JS-27x/` setiap bagian memuat, untuk setiap bentuk bagian itu: tampilan pilihan dan umpan balik di HP 731 × 411 dan 610 × 343, dialog di laptop 1280 × 720, pembahasan di layar kelas 1024 × 768 dan 1920 × 1080, dan penyunting di 1280 × 720.
- [ ] AC-19 [semua] **Manual di lingkungan uji.** Butir "Manual di lingkungan uji" untuk bentuk bagian itu diperiksa pemilik proyek di HP sungguhan sesudah "Jejak: uji" hijau.
- [ ] AC-20 [semua] **Dokumen.** P-72 untuk bagian itu; ZIP JS-27d memuat `rilis/v1.3.md` (templat 12.4) dengan ketujuh bentuk, tambahan protokol 2, tanpa migrasi D1, dan cara kembali ke v1.2.

## Rencana uji

### Unit (`test:jejak`)

- `inti/konten/periksa.test.ts` dan `skema.test.ts`: contoh Lampiran A per bentuk, setiap kode P-11, `pecahKalimat`, dan kejadian Pilih satu tanpa isian `bentuk`.
- `inti/aturan.test.ts`: `poinLangkah1` per bentuk dengan semua baris Lampiran B, dan `langkah1Benar` pada 40.
- `inti/protokol.test.ts`: setiap isian baru lolos; pesan Pilih satu dengan isian baru ditolak `superRefine` (misalnya `opsi1` 2 butir tanpa `bentuk`); `kunci_1` dengan isian yang tidak cocok bentuknya ditolak di server.
- `bersama/dialogKeadaan.test.ts`: keadaan per bentuk (pilih, lepas, nomor turun di Urutkan, pindah pasangan di Pasangkan, kepingan kembali ke tempat semula di Susun kata, pindah pernyataan di Kelompokkan HP), syarat kunci, penerapan `petunjuk`, dan pengulangan `hasil_1`.
- `inti/statistik.test.ts` dan `inti/hasil.test.ts`: penguraian `langkah1_opsi` dan ukuran P-50 per bentuk; rincian P-51.
- Uji `csv.ts`: kolom P-52.
- `kerangka.test.ts`: teks final JS-27 dan isi `/api/sehat`.

### Server (`test:jejak:server`)

- Inti ruang per bentuk: urutan dan id (P-39), kunci sah dan tidak sah (P-40), penyimpanan (P-41), poin dan waktu skor, `hasil_1`, Petunjuk dan penerapan butir yang dikunci (P-43), pengiriman ulang saat dibuka lagi (P-33), rekap, dan `data_pembahasan` dengan tiga pemain.
- Penjaga P-44 lewat WebSocket sungguhan: ruang dengan bentuk baru dan `tambahan=1`, ruang Pilih satu dengan `tambahan=1`, dan ruang Pilih satu tanpa `tambahan`.
- API konsol: simpan kejadian per bentuk, statistik, rincian peserta, dan CSV dengan kejadian uji P-70.

### Ujung ke ujung (`test:e2e:jejak`), berkas `variasi-jawaban.uji.ts`

1. Konsol 1280 × 720: buat kejadian berbentuk bagian itu di penyunting (P-60 sampai P-64), pratinjau, dan simpan. Buat ruang uji dengan paket "Uji variasi" (P-70).
2. HP 731 × 411 dan HP 610 × 343 (dunia) bergabung, laptop 1280 × 720 bergabung, dan layar kelas dibuka. Setiap pemain menjawab setiap bentuk bagian itu: satu dengan sentuhan, satu dengan papan ketik, dan satu dengan Petunjuk.
3. Guru mengakhiri ronde: rekap pemain, pembahasan di layar kelas, hasil, rincian pemain, CSV jawaban, dan statistik memuat bentuk itu dengan benar.

### Beban

- AC-15 dengan `--variasi`, sekali tanpa tunda dan sekali dengan tunda.

### Manual di lingkungan uji

Untuk setiap bagian, sesudah "Jejak: uji" hijau:

1. Muat ulang konsol, buka bank kejadian, lalu buat satu kejadian berbentuk bagian itu (status kerja). Periksa penjelasan bentuk, temuan langsung, dan pratinjau.
2. Buat ruang uji dengan paket yang memuat kejadian itu, lalu buka layar kelas.
3. Gabung dengan HP sungguhan. Saat pertama membuka kejadian itu, chip dan baris arahan tampil. Jawab dengan sentuhan: semua tombol mudah diketuk, dan "Kunci jawaban" selalu terlihat.
4. Pakai Petunjuk di kejadian berbentuk sama yang lain: efeknya sesuai tabel P-29.
5. Akhiri ronde: rekap di HP, pembahasan di layar kelas, dan CSV jawaban memuat jawaban itu.
6. Coba masuk ruang itu dengan tab HP yang dibuka sebelum pembaruan: muncul "Ada pembaruan. Muat ulang halaman."

## Permintaan untuk Sesi B (PB-2)

Berlaku sesudah `Spesifikasi disetujui: JS-27`. Format berkas naskah (`naskah/NASKAH.md`, `naskah/tambahan/`) dan semai (`semai.mjs`, `seed/`) tetap milik Sesi B; Sesi B menyesuaikannya dengan isian P-1 sampai P-9.

- **Jumlah dan zona.** 16 naskah, K-41 sampai K-56, dua per zona:

  | Bentuk | Jumlah | Catatan |
  |---|---|---|
  | Dua pilihan | 4 | 2 Benar atau salah dan 2 "Siapa yang benar?" |
  | Pilih kalimat | 2 | |
  | Pilih beberapa | 2 | Satu soal 2 benar dan satu soal 3 benar |
  | Kelompokkan | 2 | Sedikitnya satu dengan label "Hak" dan "Kewajiban" |
  | Urutkan | 2 | |
  | Pasangkan | 2 | |
  | Susun kata | 2 | |

  Sesi B memilih zona setiap naskah, asal setiap zona mendapat tepat dua naskah dan tidak ada dua naskah berbentuk sama di satu zona.
- **Tahap**, mengikuti Build:
  - PB-2a sesudah `Spesifikasi disetujui: JS-27`: 6 naskah Dua pilihan dan Pilih kalimat;
  - PB-2b sesudah ZIP JS-27a di-commit: 4 naskah Pilih beberapa dan Kelompokkan;
  - PB-2c sesudah ZIP JS-27b di-commit: 4 naskah Urutkan dan Pasangkan;
  - PB-2d sesudah ZIP JS-27c di-commit: 2 naskah Susun kata;
  - sesudah ZIP JS-27d di-commit: semai tambahan kedua `bank-tambahan-2.json` dengan ke-16 kejadian dan paket aktif "Paket variasi 8" (satu kejadian per zona, ketujuh bentuk terwakili).
- **Aturan penulisan umum.** Aturan naskah yang ada tetap berlaku: situasi 1–3 kalimat, Langkah 2 tiga pilihan bertingkat dengan "yang terjadi", kartu dampak, rujukan dari pustaka yang ada, dan rujukan baru berstatus `belum` dengan catatan "perlu verifikasi". Batas panjang mengikuti P-2 sampai P-9.
- **Aturan per bentuk:**
  - **Dua pilihan, Benar atau salah:** pertanyaan berupa satu pernyataan yang jelas, tanpa sangkalan ganda ("tidak … tidak"). Pilihan A "Benar" dan B "Salah". Dari dua naskah, satu pernyataan Benar dan satu Salah. Umpan balik kedua pilihan menjelaskan alasannya.
  - **Dua pilihan, "Siapa yang benar?":** pertanyaan "Siapa yang benar?". Teks pilihan berbentuk "{Nama}: …" (paling banyak 90 karakter termasuk nama), dan kedua tokoh ada di set tokoh kejadian. Pendapat yang keliru tetap masuk akal bagi siswa.
  - **Pilih kalimat:** situasi tepat 3 kalimat, setiap kalimat paling banyak 160 karakter. Hanya satu kalimat yang menjawab pertanyaan, dan kalimat lain tetap bagian cerita yang wajar, bukan pengecoh yang jelas salah. Umpan balik setiap kalimat menjelaskan mengapa kalimat itu menjawab atau tidak menjawab pertanyaan.
  - **Pilih beberapa:** pertanyaan memakai "Mana saja …?". Pilihan keliru masuk akal. Umpan balik setiap pilihan menjelaskan mengapa pilihan itu benar atau keliru, dan tetap masuk akal dibaca baik saat pilihan itu dipilih maupun dilewati. Kalimat petunjuk tidak menyebut jumlah jawaban benar.
  - **Kelompokkan:** empat pernyataan pendek (paling banyak 70 karakter), dan setiap kelompok berisi sedikitnya satu pernyataan. Setiap pernyataan hanya cocok untuk satu kelompok.
  - **Urutkan:** hanya untuk tindakan yang urutannya benar-benar satu, misalnya cara melapor. Empat langkah paling banyak 55 karakter, ditulis menurut urutan benar.
  - **Pasangkan:** tiga butir kiri (paling banyak 50 karakter) dan empat butir kanan (paling banyak 40 karakter), satu butir kanan tidak berpasangan. Butir dan pasangannya tidak memakai kata yang sama sepanjang 5 huruf atau lebih (konsol memberi peringatan `KATA_SAMA`).
  - **Susun kata:** kalimat menyatakan hak atau kewajiban yang ada di kartu dampak kejadian itu. Awalan paling banyak 30 karakter, dan 4 sampai 6 kepingan masing-masing paling banyak 15 karakter. Semua susunan lain yang tetap benar wajib ditulis (paling banyak 3). Tulis satu umpan balik untuk jawaban benar dan satu untuk jawaban keliru.

## Bahan panduan guru (JS-16d)

- Langkah 1 kini punya beberapa bentuk. Nama bentuk tampil di chip dialog, dan saat siswa pertama kali bertemu sebuah bentuk dalam satu ronde, dialog menulis arahan singkat cara menjawabnya.
- Pilih beberapa, Kelompokkan, Urutkan, dan Pasangkan memberi skor sebagian. Contoh: di Pilih beberapa dengan 2 jawaban benar, memilih satu jawaban benar saja mendapat 20 poin, dan mencentang semua pilihan mendapat 0 poin.
- Di pembahasan, bentuk baru menampilkan persen benar setiap butir dan "Tepat semua". Bahas butir dengan persen terendah lebih dulu.
- HP yang tabnya terbuka sejak sebelum pembaruan diminta memuat ulang saat masuk ruang yang memuat bentuk baru.

## Lampiran A. Contoh isi `langkah1`

Contoh ini untuk uji dan penjelasan, bukan naskah. Isinya tidak memuat rujukan dan tidak diterbitkan.

```json
{ "bentuk": "dua", "pertanyaan": "Siapa yang benar?", "petunjuk": "Ingat bahwa setiap orang boleh beribadah menurut agamanya.",
  "opsi": [
    { "id": "1a", "teks": "Raka: Doa teman sebaiknya ditunda sampai presentasi selesai.", "benar": false, "umpanBalik": "Menunda ibadah orang lain demi kenyamanan kelompok tidak menghormati haknya." },
    { "id": "1b", "teks": "Sinta: Kita tunggu dia selesai berdoa, lalu mulai bersama.", "benar": true, "umpanBalik": "Menunggu dengan tenang menghormati hak teman untuk beribadah." } ] }

{ "bentuk": "beberapa", "pertanyaan": "Mana saja sikap yang menghormati teman yang sedang beribadah?", "petunjuk": "Pikirkan sikap yang tidak mengganggu.",
  "opsi": [
    { "id": "1a", "teks": "Mengecilkan suara musik", "benar": true, "umpanBalik": "Suara pelan membantu teman tetap khusyuk." },
    { "id": "1b", "teks": "Menunggu dengan tenang", "benar": true, "umpanBalik": "Menunggu tanpa gaduh menghormati ibadah teman." },
    { "id": "1c", "teks": "Memotret teman diam-diam", "benar": false, "umpanBalik": "Memotret tanpa izin mengganggu dan melanggar privasi." },
    { "id": "1d", "teks": "Menyuruhnya cepat selesai", "benar": false, "umpanBalik": "Mendesak teman tidak menghormati waktu ibadahnya." } ] }

{ "bentuk": "kelompok", "pertanyaan": "Mana yang hak, mana yang kewajiban?", "petunjuk": "Hak adalah yang boleh kita terima.", "kelompok": ["Hak", "Kewajiban"],
  "opsi": [
    { "id": "1a", "teks": "Mendapat waktu beribadah tanpa diganggu", "kelompok": 0, "umpanBalik": "Waktu beribadah adalah hak setiap orang." },
    { "id": "1b", "teks": "Menjaga ketenangan saat teman berdoa", "kelompok": 1, "umpanBalik": "Menjaga ketenangan adalah kewajiban kita." },
    { "id": "1c", "teks": "Menyelesaikan bagian tugas kelompok", "kelompok": 1, "umpanBalik": "Mengerjakan bagian sendiri adalah kewajiban." },
    { "id": "1d", "teks": "Didengar pendapatnya saat berunding", "kelompok": 0, "umpanBalik": "Didengar pendapatnya adalah hak setiap anggota." } ] }

{ "bentuk": "urut", "pertanyaan": "Urutkan langkah melapor perundungan.", "petunjuk": "Utamakan keselamatan teman.",
  "opsi": [
    { "id": "1a", "teks": "Ajak teman yang dirundung menjauh dari kerumunan", "umpanBalik": "Keselamatan teman didahulukan." },
    { "id": "1b", "teks": "Catat waktu dan tempat tanpa menyebar foto", "umpanBalik": "Catatan membantu guru menindaklanjuti." },
    { "id": "1c", "teks": "Ceritakan kepada wali kelas atau guru BK", "umpanBalik": "Guru berwenang menangani perundungan." },
    { "id": "1d", "teks": "Tanyakan perkembangan laporan kemudian", "umpanBalik": "Menindaklanjuti memastikan laporan ditangani." } ] }

{ "bentuk": "pasang", "pertanyaan": "Pasangkan tindakan dengan hak yang dijaganya.", "petunjuk": "Satu hak tidak dipakai.",
  "opsi": [
    { "id": "1a", "teks": "Menunggu tenang sampai teman selesai berdoa", "pasangan": "1e", "umpanBalik": "…" },
    { "id": "1b", "teks": "Mengatur giliran piket secara adil", "pasangan": "1f", "umpanBalik": "…" },
    { "id": "1c", "teks": "Meminta lomba tidak jatuh pada hari raya", "pasangan": "1g", "umpanBalik": "…" } ],
  "kanan": [ { "id": "1e", "teks": "Hak beribadah tanpa gangguan" }, { "id": "1f", "teks": "Hak atas perlakuan adil" },
             { "id": "1g", "teks": "Hak merayakan hari besar agama" }, { "id": "1h", "teks": "Hak memperoleh pendidikan" } ] }

{ "bentuk": "susun", "pertanyaan": "Susun kepingan menjadi kalimat tentang hak.", "petunjuk": "Mulai dari hak yang dimiliki.", "awalan": "Setiap murid berhak",
  "kepingan": [ { "id": "1a", "teks": "atas" }, { "id": "1b", "teks": "pendidikan" }, { "id": "1c", "teks": "yang" }, { "id": "1d", "teks": "layak" } ],
  "susunan": [ ["1a", "1b", "1c", "1d"] ],
  "umpanBalikBenar": "Tepat. Pendidikan yang layak adalah hak setiap murid.", "umpanBalikKeliru": "Belum tepat. Hak itu adalah atas pendidikan yang layak." }
```

Contoh Pilih kalimat memakai situasi tiga kalimat dengan `opsi[].teks` berisi ketiga kalimat itu (P-4). "…" di contoh Pasangkan hanya penyingkat; di uji, semua isian terisi.

## Lampiran B. Contoh nilai Langkah 1

| Bentuk | Jawaban | Poin |
|---|---|---|
| beberapa, 2 benar dan 2 keliru | Tepat semua | 40 |
| | 1 benar, tanpa keliru | 20 |
| | 2 benar dan 1 keliru | 20 |
| | 1 benar dan 1 keliru | 0 |
| | Keempatnya | 0 |
| beberapa, 3 benar dan 1 keliru | Tepat semua | 40 |
| | 2 benar, tanpa keliru | 25 |
| | 1 benar, tanpa keliru | 10 |
| | Ada pilihan keliru yang dipilih | 0 |
| kelompok | 4, 3, 2, 1, 0 pernyataan benar | 40, 30, 20, 10, 0 |
| urut (urutan benar 1-2-3-4) | 1-2-3-4 | 40 |
| | 2-1-3-4 (5 dari 6 pasangan) | 30 |
| | 1-3-2-4 (5 dari 6 pasangan) | 30 |
| | 2-3-4-1 (3 dari 6 pasangan) | 20 |
| | 4-3-2-1 (0 dari 6 pasangan) | 0 |
| pasang | 3, 2, 1, 0 pasangan benar | 40, 25, 10, 0 |
| susun | Sama dengan salah satu susunan benar | 40 |
| | Selain itu | 0 |

## Catatan Build JS-27a (12 Des 2026)

Penafsiran Sesi A saat Build JS-27a, tanpa mengubah perilaku yang disetujui:

1. **Hanya bentuk yang sudah dibangun.** Skema isi (`skema.ts`) dan protokol (`BENTUK_BARU` di `protokol.ts`) menerima `bentuk` `dua` dan `kalimat` saja; nilai bentuk JS-27b sampai JS-27d ditolak (`NILAI`) sampai bagiannya dibangun. Penyunting (P-60) menampilkan tiga tombol bentuk (Pilih satu, Dua pilihan, Pilih kalimat), dan tombol bentuk lain ditambahkan bagiannya masing-masing. `PROTOKOL_TAMBAHAN` tetap 2 untuk seluruh JS-27, karena keempat bagian dirilis bersama.
2. **Isian protokol khusus bentuk lain ditunda** ke bagian yang membangunnya: `kanan1`, `kelompok1`, `awalan1`, `pilihanIds`, `kelompokIsi`, `pasanganIsi`, `jumlahBenar`, `tetap`, `rincian1`, `baris1`, dan `tepat` di `data_pembahasan`. JS-27a memasang `bentuk` di `kejadian_terbuka` dan `hasil_1`, `opsi1` 2 sampai 4 pilihan (teks sampai 160), `opsiDicoret` pilihan, `bentuk1` dan `poin1` di rekap, serta `bentuk1`, `menjawab1`, dan `tepatSemua1` di `data_pembahasan`. Jumlah dan panjang `opsi1` menurut bentuk diperiksa `superRefine` pada `skemaServerPemain`.
3. **Teks.** Hanya kunci yang dipakai JS-27a ditambahkan (daftar `KUNCI_JS27A_*` di `kerangka.test.ts`). Teks "Sebagian benar" dan teks bentuk lain masuk bersama bagiannya, karena Dua pilihan dan Pilih kalimat tidak punya skor sebagian.
4. **`tambahanDiperlukan`** menerima angka durasi (pemanggilan JS-25) atau `{ durasiMenit, kejadian }` (P-44), agar uji JS-25 tetap sah.
5. **Kode temuan.** `BENTUK_JUMLAH` juga berlaku untuk Pilih satu, jadi contoh lama "tiga pilihan Langkah 1" di uji JS-05 kini menghasilkan `BENTUK_JUMLAH`, bukan `JUMLAH`; jumlah kode temuan menjadi 29. `KALIMAT_TIDAK_COCOK` selalu diletakkan di `langkah1.opsi`, sehingga tampil di bagian Langkah 1 penyunting. Urutan id (`OPSI_ID`) diperiksa untuk id Langkah 1; bank awal dan bank tambahan sudah memenuhinya.
6. **Uji lama yang disesuaikan** hanya karena keluaran yang memang berubah: isi `/api/sehat` (`tambahan` 2), alamat sambungan `?tambahan=2`, jumlah kolom CSV jawaban (21), jumlah kode temuan, daftar kunci teks per spesifikasi, dan cara `protokol.test.ts` membaca daftar pesan `skemaServerPemain` (lewat `innerType`, karena skema itu kini dibungkus `superRefine`).
7. **Kejadian uji P-70** di `e2e/jejak-setara/data/kejadian-variasi.json` memuat K-901 (Dua pilihan, Benar atau salah) dan K-902 (Pilih kalimat); K-903 sampai K-907 ditambahkan bagian berikutnya. Uji server dan ujung ke ujung menonaktifkan paket ujinya sesudah dipakai, agar uji lain yang membaca daftar paket aktif tidak terpengaruh.
8. **Pita pratinjau** konsol tetap "Pratinjau. Di ronde, urutan pilihan diacak untuk setiap pemain." (teks JS-12), walaupun Dua pilihan dan Pilih kalimat tidak diacak. Teks itu tidak diubah karena tidak ada di bagian "Teks yang tampil" spesifikasi ini (Temuan 2 laporan JS-27a).

## Catatan Build JS-27b (13 Des 2026)

Penafsiran Sesi A saat Build JS-27b, tanpa mengubah perilaku yang disetujui:

1. **Bentuk yang diterima** kini `dua`, `kalimat`, `beberapa`, dan `kelompok`; nilai bentuk JS-27c dan JS-27d tetap ditolak (`NILAI`). Penyunting menampilkan lima tombol bentuk.
2. **Skema isi Kelompokkan.** Pernyataan memakai isian `kelompok` (0 atau 1) tanpa `benar`, dan label ada di `langkah1.kelompok`. Agar kode temuan tetap sederhana, skema menerima `benar` dan `kelompok` sebagai isian pilihan, lalu memeriksa menurut bentuk: isian wajib yang tidak ada menjadi `BENTUK`, dan isian milik bentuk lain menjadi `KOLOM_ASING`. Label yang sama dibandingkan sesudah dipangkas dan tanpa beda huruf besar (`KELOMPOK_LABEL`). Di tipe TypeScript, `Opsi1.kelompok` dan `OpsiKelompok.benar` ditulis sebagai `undefined` pilihan, agar kode yang membaca `opsi.find((o) => o.benar)` tetap berlaku untuk semua bentuk; dua uji lama (`inti-akhir-ronde.test.ts` dan `inti-kelas.test.ts`) hanya diubah dari `opsi[0].benar` menjadi `opsi[0].benar === true` supaya lolos pemeriksaan tipe, tanpa mengubah perilakunya.
3. **Jawaban ringkas (P-41).** `langkah1_opsi` Pilih beberapa berisi id asli terpilih menurut urutan isi (`1a,1c`), dan Kelompokkan keempat pernyataan menurut urutan isi (`1a:0,1b:1,1c:0,1d:1`). `uraiJawaban1`, `poinLangkah1`, `rincianLangkah1`, dan `barisLangkah1` di `inti/aturan.ts` dipakai server, statistik, CSV, dan pratinjau, jadi penilaiannya satu.
4. **`kunci_1` (P-40).** `opsiId` harus id pertama isian (Pilih beberapa: id terpilih pertama menurut urutan tampil; Kelompokkan: pernyataan pertama). Isian yang tidak cocok dengan bentuk, id ganda, id yang bukan milik pemain, atau Kelompokkan tanpa keempat pernyataan diabaikan seperti `kunci_1` tidak sah lainnya.
5. **`baris1` (P-36).** Pilih beberapa: `benar` = pilihan itu kunci, `kamu` = teks pilihan bila dipilih (null bila dilewati), `tepat` = null. Kelompokkan: `benar` = kelompok pemain sama dengan kelompok benar, `kamu` dan `tepat` = label kelompok pemain dan label benar. Status dengan kata disusun di klien dengan `teksStatusButir` (`teks.ts`). Rincian pemain di konsol memakai baris yang sama (isian `baris1` di `GET /api/ruang/:id/hasil/:pesertaId`), dan kolom pilihan diganti daftar status itu.
6. **`rincian1` (P-42).** Pilih beberapa: `kamu` dan `tepat` bernilai "1" (dipilih, atau benar) atau "0". Kelompokkan: "0" atau "1" untuk kelompok pemain dan kelompok benar. `opsiBenar` berisi id butir pertama dan tidak dipakai klien untuk bentuk ini.
7. **Pembahasan dan statistik.** `data_pembahasan` Kelompokkan menulis `benar: true` dan `tepat` (label benar) di setiap pernyataan; layar kelas memakai `tepat` untuk "Jawaban: {label}". Statistik `pilihan1` mendapat `tepat` dengan arti yang sama, dan `terlewatTerbanyak` atau `salahTerbanyak` hanya terisi bila ada pemain yang melewatkan atau salah. Kelompokkan tidak punya `keliruTerbanyak` (null).
8. **Kelompokkan di HP.** Memilih kelompok yang membuka pernyataan berikutnya memakai masa tunggu 600 ms tampilan baru (JS-08 P-48), agar ketukan ganda tidak langsung mengisi pernyataan berikutnya. Penanda pernyataan yang sedang tampil memakai garis dalam `sky-d`, bukan `sun`, agar tidak tertukar dengan kelompok yang dipilih. Angka 1–4 di papan ketik tidak berlaku untuk Kelompokkan; tombol kelompok dipakai dengan Tab, Enter, atau Spasi.
9. **Kotak centang (P-24)** menempati tempat ▶ di kolom huruf, dan ▶ tampil di dalam kotak yang terisi, sehingga lebar teks pilihan hampir sama dengan Pilih satu.
10. **Kejadian uji P-70:** K-903 (Pilih beberapa, dari K-05, 1a dan 1b benar) dan K-904 (Kelompokkan Hak dan Kewajiban, dari K-11). Paket uji tetap dinonaktifkan sesudah dipakai.

## Catatan Build JS-27c (13 Des 2026)

Penafsiran Sesi A saat Build JS-27c, tanpa mengubah perilaku yang disetujui:

1. **Bentuk yang diterima** kini `dua`, `kalimat`, `beberapa`, `kelompok`, `urut`, dan `pasang`; nilai `susun` tetap ditolak (`NILAI`). Penyunting menampilkan tujuh tombol bentuk.
2. **Skema isi.** Langkah Urutkan tidak memakai `benar`, `kelompok`, atau `pasangan`. Butir kiri Pasangkan memakai `pasangan` (pola `1e`–`1h`, selain itu `FORMAT`), dan `langkah1.kanan` hanya ada di Pasangkan (tepat 4, selain itu `BENTUK_JUMLAH`; tidak ada menjadi `BENTUK`; di bentuk lain `KOLOM_ASING`). Id butir kanan yang tidak menurut urutan menjadi `OPSI_ID`, dan teks butir kanan yang sama menjadi `OPSI_KEMBAR`. `PASANGAN_SALAH` hanya diperiksa bila butir kanan ada. `KATA_SAMA` membandingkan kata huruf (`\p{L}`) sepanjang 5 huruf atau lebih tanpa beda huruf besar, hanya antara butir kiri dan pasangannya, dan letaknya teks butir kiri.
3. **Jawaban ringkas (P-41).** `nomorUrut` di `inti/aturan.ts` mengubah `1c,1a,1b,1d` menjadi nomor 1–4; jawaban yang tidak lengkap dinilai dari pasangan langkah yang keduanya ada. Pasangkan memakai `uraiJawaban1` seperti Kelompokkan.
4. **Id per pemain (P-39).** Pasangkan mengambil 10 id dari pembangkit berbenih: tujuh id lama lebih dulu (id ke-1 sampai ke-3 untuk butir kiri, ke-4 untuk butir kanan pertama, ke-5 sampai ke-7 untuk Langkah 2), lalu tiga id tambahan untuk butir kanan lainnya. Urutan butir kanan diacak dengan benih `"1k"`. Durable Object menyimpan `urutanKanan` dan `idKanan` di `urutan_json` yang sudah ada (tanpa kolom baru), dan `urutan_opsi_json` D1 mendapat `langkah1Kanan`.
5. **`kunci_1` (P-40).** Urutkan: `pilihanIds` berisi keempat langkah tepat sekali dan `opsiId` = langkah bernomor 1. Pasangkan: `pasanganIsi` berisi ketiga butir kiri tepat sekali dengan butir kanan yang berbeda, dan `opsiId` = butir kiri pertama `pasanganIsi`. Butir kanan yang dicoret Petunjuk tidak boleh dipakai; `pasanganIsi` di bentuk lain diabaikan seperti isian tidak sah lainnya. Langkah yang dikunci Petunjuk dipindah ke nomor 1 sebelum menilai.
6. **`rincian1` (P-42).** Urutkan: satu baris per langkah menurut urutan benar, `kamu` dan `tepat` = nomor pemain dan nomor benar ("1"–"4"). Pasangkan: satu baris per butir kiri menurut urutan tampil, `kamu` dan `tepat` = id butir kanan milik pemain. `opsiBenar` = id baris pertama `rincian1`.
7. **`baris1` (P-36, P-51).** Urutkan: `kamu` dan `tepat` = nomor pemain dan nomor benar, menurut urutan benar. Pasangkan: `kamu` dan `tepat` = teks butir kanan pemain dan teks pasangan benar. Rekap dan rincian konsol menulis "{n}. {teks}: Sama denganmu" atau "…: Kamu: ke-{n}", dan "{kiri} → {pasangan benar}" ditambah ". Kamu: {teks}" bila keliru (`teksBaris1` di `teks.ts`). Judul daftar di rekap: "Urutan yang tepat" (Urutkan) dan "Jawaban tepat" (Pasangkan).
8. **Pembahasan, statistik, dan CSV.** `tepat` Urutkan ditulis server sebagai "Langkah ke-{n}" (`teksLangkahKe`), dan Pasangkan berisi teks butir kanan pasangannya; `data_pembahasan` Pasangkan juga membawa `kanan1` menurut urutan asli. Statistik menghitung pemain yang benar setiap langkah atau butir kiri, seperti Kelompokkan. CSV: kolom jawaban tepat berisi huruf menurut urutan benar (Urutkan, misalnya `A, B, C, D`) atau `A-1, B-2, C-3` (Pasangkan) menurut huruf dan nomor yang dilihat pemain.
9. **Dialog.** Urutkan memakai kotak nomor (24 px, `ink` 3 px, latar putih) di tempat huruf, tanpa huruf A–D karena urutan tampil acak; nama tombol untuk pembaca layar ditulis lewat `aria-label` agar persis "{teks}, nomor {n}". Angka 1–4 dan Enter pada langkah memberi atau melepas nomor. Pasangkan: butir kiri terpilih berbingkai `sun` (`aria-pressed`), butir yang sudah berpasangan berlatar putih, dan garis digambar SVG di atas kedua kolom (diukur ulang saat ukuran berubah). Mengetuk butir kiri yang sudah berpasangan tanpa butir kiri terpilih melepas pasangannya **dan langsung memilih butir itu**, agar bisa dipasangkan lagi dengan satu ketukan. Angka di papan ketik tidak berlaku untuk Pasangkan.
10. **Umpan balik.** Urutkan: judul "Urutan yang tepat", lalu langkah 1–4 dengan statusnya (satu kolom, juga di HP). Pasangkan di mode penuh: huruf, teks butir kiri, "→ {pasangan benar}", dan status; di HP hanya status dalam kisi dua kolom (statusnya sudah memuat huruf).
11. **Lembar HP (AC-5).** Tombol Urutkan dan Pasangkan memakai tinggi 44 px dengan jarak 2 px (Urutkan) atau 4 px (Pasangkan), dan butir Pasangkan berlapis dalam 2 px dengan tinggi baris 1,15. Pasangkan dengan isi terpanjang tetap bergulir 54 px di HP 640 × 360 dan 610 × 343 (Temuan 1 laporan JS-27c).
12. **Pratinjau konsol (P-35).** Langkah Urutkan dan butir kanan Pasangkan tampil dengan urutan tetap 2-4-1-3, agar pratinjau tidak menampilkan urutan benar; butir kiri tetap urutan asli. Petunjuk tiruan memakai efek P-29.
13. **Penyunting (P-61, P-62).** Pindah ke Pasangkan memasangkan butir kiri ke-i dengan butir kanan ke-i (butir kanan keempat tidak berpasangan) dan mempertahankan teks butir kanan yang sudah ada; teks butir kanan yang berisi ikut dihitung sebagai isian yang hilang saat keluar dari Pasangkan. "Naik" dan "Turun" memindah teks dan umpan balik; id tetap 1a–1d menurut urutan.
14. **Kejadian uji P-70:** K-905 (Urutkan langkah melapor perundungan, dari K-03) dan K-906 (Pasangkan tindakan dengan hak yang dijaganya, dari K-02; 1h tidak berpasangan).

## Tambahan T-1. Teks urutan pilihan untuk bentuk yang tidak diacak (13 Des 2026)

Status: **Disetujui (13 Des 2026)**: `Spesifikasi disetujui: JS-27 T-1` tanpa pilihan lain, jadi D-5 = a. Tindak lanjut Temuan 3 laporan JS-27a, saran (a). Dibangun bersama JS-27d (13 Des 2026; Catatan Build JS-27d butir 15) dan menggantikan Catatan Build JS-27a butir 8.

### Masalah

Dua teks lama menyebut bahwa urutan pilihan diacak di ronde, padahal menurut P-39 Dua pilihan dan Pilih kalimat **tidak** diacak:

| Tempat | Kunci teks | Teks sekarang |
|---|---|---|
| Pita di atas pratinjau penyunting (JS-12) | `pratinjau.pita` | Pratinjau. Di ronde, urutan pilihan diacak untuk setiap pemain. |
| Catatan di bawah kartu statistik per kejadian (JS-13) | `statistik.huruf` | Huruf mengikuti urutan asli di bank kejadian. Di ronde, urutan pilihan diacak untuk setiap pemain. |

Untuk Pilih satu, Pilih beberapa, Kelompokkan, Urutkan, Pasangkan, dan Susun kata, kedua teks itu sudah benar dan tidak berubah. Tidak ada teks lain di layar pemain, layar kelas, atau konsol yang menyebut pengacakan.

### Perilaku

- **T-1.1. Pita pratinjau.** Bila kejadian yang dipratinjau berbentuk Dua pilihan atau Pilih kalimat, pita memakai `pratinjau.pitaTetap`. Bentuk lain, dan saat pratinjau masih menunggu isi dari penyunting, memakai `pratinjau.pita` seperti sekarang. Pita berganti langsung saat penulis mengubah bentuk di penyunting.
- **T-1.2. Catatan statistik.** Kartu statistik kejadian berbentuk Dua pilihan atau Pilih kalimat memakai `statistik.hurufTetap`; kartu lain memakai `statistik.huruf` seperti sekarang. Bentuk dibaca dari `bentuk1` statistik per versi (P-50), sehingga versi lama berbentuk Pilih satu tetap memakai teks lama.
- **T-1.3. Tanpa perubahan lain.** Tidak ada perubahan protokol, server, D1, atau tata letak. Kedua teks tetap satu baris di tempatnya sekarang (pita pratinjau ≤ 64 karakter seperti teks lama).

### Teks yang tampil (final, D-5 = a)

| Kunci | Teks |
|---|---|
| `pratinjau.pitaTetap` | Pratinjau. Di ronde, urutan pilihan sama dengan di sini. |
| `statistik.hurufTetap` | Huruf mengikuti urutan asli di bank kejadian. Bentuk ini tidak diacak, jadi pemain melihat urutan yang sama. |

### DRAF untuk ditinjau pemilik proyek

- **D-5. Isi teks untuk bentuk yang tidak diacak.**
  - (a, saran) Kalimat kedua diganti dengan keterangan yang benar, seperti tabel di atas. Penulis tahu bahwa yang dilihat di pratinjau sama persis dengan yang dilihat siswa, dan guru tahu huruf di statistik sama dengan huruf di layar siswa.
  - (b) Kalimat kedua dihapus saja: "Pratinjau." dan "Huruf mengikuti urutan asli di bank kejadian." Lebih pendek, tetapi tidak menjelaskan bahwa urutannya sama untuk semua pemain.
  - (c) Satu teks umum untuk semua bentuk, tanpa membedakan bentuk: "Pratinjau. Di ronde, urutan pilihan bisa berbeda dari di sini." dan "Huruf mengikuti urutan asli di bank kejadian; di ronde urutannya bisa diacak." Tidak perlu kunci baru, tetapi kurang tepat untuk kedua bentuk itu.

### Kriteria penerimaan

- [ ] AC-21 [d] **Teks urutan pilihan.** Pratinjau K-901 (Dua pilihan) dan K-902 (Pilih kalimat) menampilkan `pratinjau.pitaTetap`, pratinjau K-903 (Pilih beberapa) tetap menampilkan `pratinjau.pita`, dan pita berganti saat bentuk diubah di penyunting. Statistik K-901 dan K-902 menampilkan `statistik.hurufTetap`, statistik kejadian Pilih satu dan K-903 tetap menampilkan `statistik.huruf`. Kedua kunci baru ada di `TEKS` dan `TEKS_KONSOL` persis seperti tabel teks (uji `kerangka.test.ts`).
- Ukuran T-1 masuk batas JS-27d di AC-16 (perkiraan kurang dari 0,1 KB di layar pemain dan di konsol).

### Rencana uji

- **Unit:** `kerangka.test.ts` memeriksa dua kunci baru; uji pemilihan teks menurut bentuk (fungsi kecil yang dipakai pratinjau dan statistik) untuk ketujuh bentuk dan bentuk kosong.
- **Ujung ke ujung:** di uji konsol JS-27d, pratinjau K-901 lalu pindah bentuk ke Pilih beberapa memperlihatkan kedua pita; halaman Statistik dengan paket "Uji variasi" memperlihatkan kedua catatan. Satu tangkapan layar pita pratinjau Dua pilihan di 1280 × 720 masuk `tests/JS-27d/`.
- **Dokumen:** Design System (pita pratinjau dan catatan statistik) dan Architecture tidak berubah kecuali tabel teks; PRD baris JFR pratinjau dan statistik tidak berubah karena perilakunya tetap.

## Catatan Build JS-27d (13 Des 2026)

Penafsiran Sesi A saat Build JS-27d dan Tambahan T-1, tanpa mengubah perilaku yang disetujui kecuali bila disebut:

1. **Bentuk yang diterima** kini ketujuh bentuk baru. Penyunting menampilkan delapan tombol bentuk.
2. **Skema isi.** Susun kata tidak memakai `opsi`: isiannya `awalan` (pilihan), `kepingan`, `susunan`, `umpanBalikBenar`, dan `umpanBalikKeliru`. `opsi`, `kelompok`, atau `kanan` di Susun kata, dan isian Susun kata di bentuk lain, menjadi `KOLOM_ASING`; isian wajib yang tidak ada menjadi `BENTUK`. Jumlah kepingan di luar 4–6 dan jumlah susunan di luar 1–3 menjadi `BENTUK_JUMLAH`. `SUSUNAN_SALAH` (galat, kode temuan ke-34) diletakkan di `langkah1.susunan` dan berlaku untuk susunan yang tidak memakai semua kepingan tepat sekali, memakai id asing, atau kembar. Id kepingan `1a`–`1f` menurut urutan (`OPSI_ID`) dan teks kepingan yang sama (`OPSI_KEMBAR`) diperiksa seperti pilihan. `PETUNJUK_MENYALIN` membandingkan petunjuk dengan kepingan susunan benar pertama yang digabung spasi, tanpa awalan.
3. **Tipe.** `Langkah1Susun` tidak punya `opsi`. `butirLangkah1` (`inti/tipe.ts`) dan `butirNilai1` (`inti/aturan.ts`) memberi `opsi`, atau kepingan untuk Susun kata, sehingga kode yang membaca pilihan Langkah 1 (server, CSV, pratinjau, statistik) tidak perlu cabang tersendiri.
4. **Id per pemain (P-39).** Kepingan diacak dengan benih `"1"`. Untuk empat kepingan, urutan dan id sama persis dengan Pilih satu; kepingan kelima dan keenam mengambil id ke-8 dan ke-9 dari pembangkit berbenih, sesudah ketujuh id lama. `urutan_opsi_json` D1 berisi id kepingan menurut urutan tampil.
5. **`kunci_1` (P-40).** Seperti Urutkan: `pilihanIds` berisi semua kepingan tepat sekali menurut urutan kalimat pemain, dan `opsiId` = kepingan pertama. Kepingan dari Petunjuk dipindah ke awal sebelum menilai.
6. **Susunan yang tepat (P-31, P-36, P-42).** `rincian1` berisi, per posisi, id kepingan pemain dan id kepingan dari susunan benar terdekat (posisi sama terbanyak; seri: yang pertama), seperti P-42. Dialog hanya menerima `rincian1`, jadi "Susunan yang tepat" di dialog, rekap, rincian pemain, dan kolom jawaban tepat CSV memakai susunan terdekat itu juga, bukan selalu susunan pertama seperti tertulis di tabel P-31. Untuk kejadian dengan satu susunan keduanya sama; untuk lebih dari satu susunan, pemain melihat susunan benar yang paling mirip dengan jawabannya. Pemain yang benar hanya melihat "Susunanmu".
7. **`baris1`.** Satu baris kalimat pemain dengan awalan (`kamu`), ditambah satu baris susunan yang tepat (`tepat`) bila keliru. `teksBaris1` menulis "Susunanmu: …" dan "Susunan yang tepat: …".
8. **Pembahasan (P-37).** `data_pembahasan` mendapat isian pilihan `awalan1` (≤ 30 karakter), agar kalimat di layar kelas lengkap; `opsi1` berisi kepingan menurut susunan benar pertama dengan `jumlah` 0 dan `benar` true, paling banyak 6. Layar kelas menampilkan kalimat itu dalam satu kotak, tanpa batang dan tanpa catatan persen, lalu "Tepat semua".
9. **Statistik (P-50).** "Persen benar" ditafsirkan per kepingan, seperti Urutkan: pemain yang menaruh kepingan itu di posisi yang sama dengan susunan benar terdekatnya. Kepingan ditulis menurut urutan asli di bank (huruf A–F), sesuai catatan huruf statistik. `susunanKeliru` berisi kalimat jawaban keliru yang paling sering (seri: jawaban ringkas yang lebih kecil); "Paling sering salah" dan "Keliru terbanyak" tidak dipakai untuk Susun kata.
10. **CSV (P-52).** "Langkah 1: huruf" berisi huruf kepingan menurut urutan tampil pemain (A–F), "Langkah 1: pilihan" berisi kalimat pemain dengan awalan, dan jawaban tepat berisi kalimat susunan terdekat. `HURUF_PILIHAN` diperpanjang sampai F.
11. **Dialog (P-28).** Baris kalimat (`aria-live="polite"`) berisi awalan dan kepingan yang ditempatkan; kepingan yang belum ditempatkan di bawahnya menurut urutan tampil. Keadaan dialog memakai `isian1` seperti Urutkan, jadi kepingan yang dikembalikan kembali ke tempat semula di bawah dan kepingan sesudahnya maju. Angka 1–6 menempatkan atau mengembalikan kepingan ke-n menurut urutan tampil, dan Enter pada kepingan juga; fokus mengikuti kepingan yang pindah. Kepingan dari Petunjuk berlatar `mist`, berlabel "dari Petunjuk", dan `aria-disabled`.
12. **Lembar HP (AC-5).** Kepingan 44 px dengan jarak 4 px. Isi terpanjang (awalan 30, enam kepingan 15 karakter, pertanyaan 100) tidak bergulir di 731 × 411, 640 × 360, dan 610 × 343, juga dengan baris arahan.
13. **Pratinjau konsol (P-35).** Kepingan tampil dengan urutan tetap 2-4-1-3 (empat), 2-4-1-5-3 (lima), atau 2-4-6-1-3-5 (enam); Petunjuk tiruan menempatkan kepingan pertama susunan benar pertama. Pesan pratinjau Susun kata tanpa susunan atau dengan jumlah kepingan di luar 4–6 ditolak.
14. **Penyunting (P-61, P-62).** Pindah ke Susun kata dimulai dengan awalan kosong, empat kepingan kosong, satu susunan kosong, dan dua umpan balik kosong; pilihan yang berisi ikut hilang (konfirmasi). Keluar dari Susun kata meminta konfirmasi bila ada kepingan, awalan, susunan, atau umpan balik yang berisi. "Hapus" kepingan memberi id ulang 1a, 1b, … menurut urutan dan mengeluarkan kepingan itu dari setiap susunan. Tombol kepingan di sebuah susunan nonaktif sesudah dipakai di susunan itu.
15. **Tambahan T-1.** `urutanTetap` (`inti/protokol.ts`) bernilai benar hanya untuk Dua pilihan dan Pilih kalimat, dan dipakai pita pratinjau (dari bentuk isi yang sedang ditampilkan; pita lama selama menunggu isi) dan catatan huruf statistik (dari `bentuk1` versi).
16. **Ukuran (AC-16).** Layar pratinjau penyunting (`?pratinjau=1` di halaman pemain) dan isian Susun kata di penyunting kini dimuat dinamis di potongan kode sendiri, seperti layar kelas (JS-15). Isian Susun kata yang gagal dimuat menampilkan "Versi konsol yang baru sudah tersedia…" dengan tombol "Muat ulang". Konsol awal tetap naik lebih dari batas (Temuan 1 laporan JS-27d).
17. **Bot `sim:beban --variasi`** menjawab Susun kata seperti Urutkan: semua kepingan acak, dengan kepingan dari Petunjuk di awal.
18. **Kejadian uji P-70:** K-907 (Susun kata "Wayan tetap bisa … belajar di sekolah dan membantu orang tuanya", dari K-14; lima kepingan dan dua susunan benar).

## Tambahan T-2. Jarak bingkai fokus Kelompokkan (16 Des 2026)

Status: **Disetujui (16 Des 2026)**: `Spesifikasi disetujui: JS-27 T-2` tanpa pilihan lain, jadi D-6 = a. Dibangun dan diuji 16 Des 2026 di atas `main` commit `ccd8c18` ([laporan](../tests/JS-27-T2-hasil.md)), di-push sebagai commit `8da1690`, dan diterima pemilik proyek 16 Des 2026 (`Diterima: JS-27 T-2`; AC-26 lulus). Asal: butir 33 `naskah/STATUS.md`, temuan Sesi B pada gambar pratinjau laptop K-47 dan K-49 di `naskah/tambahan/pratinjau/`. Pemilik proyek memilih memperbaikinya sebelum rilis v1.3 ("Lanjut: perbaikan fokus", 16 Des 2026). Ditulis Sesi A di atas `main` commit `dafaa2c`.

### Masalah

- Di dialog Kelompokkan, bingkai fokus kuning tombol kelompok menutup bagian bawah teks pernyataan di atasnya. Contohnya gambar K-47 dan K-49 di laptop 1280 × 720.
- **Penyebab:** baris pernyataan (`.js-baris-kelompok`) berupa blok biasa. Teks pernyataan (`margin: 0`) langsung menempel di atas kisi dua tombol, tanpa jarak. Bingkai fokus semua pilihan dialog (`.js-pilihan-dialog:focus-visible`: garis `sun` 4 px dengan jarak 2 px) digambar di luar tombol, jadi menjorok 6 px ke atas dan menutup 6 px terbawah baris teks. Jarak antarbaris tidak bermasalah, karena `.js-susun-opsi` memberi jarak 8 px.
- **Pengukuran** (16 Des 2026, K-904 dan versi isi terpanjangnya, fokus papan ketik): bingkai menutup teks 6 px di kelima ukuran, yaitu 1280 × 720 (tampilan penuh, empat baris), serta 1024 × 768, 731 × 411, 640 × 360, dan 610 × 343 (tampilan ringkas, satu pernyataan per layar). Di permainan, laptop 1024 × 768 juga memakai tampilan ringkas karena area dialognya kurang dari 560 px (P-39). Dengan sentuhan, bingkai fokus tidak tampil, jadi di HP masalah ini hanya muncul bila memakai papan ketik.
- **Percobaan:** jarak 8 px di kedua tampilan tanpa penyeimbang membuat dialog Kelompokkan di HP 610 × 343 perlu digulir 5 px pada kemunculan pertama (dengan baris arahan), padahal AC-5 JS-27b mensyaratkan 0 px.

### Perilaku

- **T-2.1. Jarak teks dan tombol.** Di setiap baris pernyataan Kelompokkan, teks pernyataan dan dua tombol kelompoknya berjarak 8 px, di tampilan penuh maupun ringkas. Bingkai fokus kini berakhir 2 px di bawah kotak teks.
- **T-2.2. Penyeimbang di tampilan ringkas.** Di tampilan ringkas, jarak antara baris "Pernyataan {i} dari 4" dan teks pernyataan berkurang dari 8 px menjadi 2 px. Tinggi isi dialog ringkas hanya bertambah 2 px, sehingga tidak ada gulir baru. Di tampilan penuh, tinggi isi bertambah 32 px (empat baris × 8 px), tetap tanpa gulir di 1280 × 720.
- **T-2.3. Tanpa perubahan lain.** Bingkai fokus (warna, tebal, dan jarak) tetap sama untuk semua tombol. Yang berubah hanya dua aturan CSS untuk baris pernyataan Kelompokkan di dialog kejadian (`styles/jejak.css`). Pratinjau penyunting konsol ikut berubah karena memakai dialog yang sama. Yang tidak berubah: bentuk lain, tampilan umpan balik (termasuk judul "Urutan yang tepat" yang juga memakai kelas `js-kelompok-ke`), penanda pernyataan, layar kelas, rekap, konsol lain, protokol, server, D1, dan teks.

### DRAF untuk ditinjau pemilik proyek

- **D-6. Cara menghilangkan tumpang tindih.**
  - (a, saran) T-2.1 dan T-2.2: jarak 8 px di kedua tampilan, dengan penyeimbang di tampilan ringkas. Hasil pengukuran: bingkai tidak menutup teks di kelima ukuran, tidak ada gulir (termasuk 610 × 343 dengan arahan), dan uji JS-27b lulus tanpa diubah. Di HP, "Pernyataan 1 dari 4" menjadi lebih dekat ke pernyataannya, dan pernyataan sedikit lebih jauh dari tombolnya.
  - (b) Jarak 8 px di tampilan penuh saja. Hanya laptop 1280 × 720 dan pratinjau konsol yang membaik. Laptop 1024 × 768 dan HP dengan papan ketik tetap tertutup 6 px. Tampilan HP sama sekali tidak berubah.
  - (c) Bingkai fokus tombol kelompok digambar di dalam tombol (jarak negatif). Tata letak tidak berubah, tetapi menyimpang dari Design System (bingkai fokus sama di semua tombol). Selain itu, pada tombol yang sudah dipilih (latar `sun` dengan cincin dalam `white`), bingkai `sun` di dalam tombol hampir tidak terlihat.

### Kriteria penerimaan

- [ ] AC-22 [T-2] **Bingkai fokus tidak menutup teks.** Dengan fokus papan ketik di setiap tombol kelompok K-904 dan versi isi terpanjangnya, di 1280 × 720, 1024 × 768, 731 × 411, 640 × 360, dan 610 × 343: jarak teks pernyataan ke tombolnya 8 px, dan kotak bingkai fokus (tombol diperluas 6 px) tidak bersinggungan dengan kotak teks pernyataan barisnya maupun baris berikutnya. Diukur uji ujung ke ujung.
- [ ] AC-23 [T-2] **Tanpa gulir baru.** Di kelima ukuran itu dialog Kelompokkan tidak perlu digulir, baik dengan isi sebenarnya maupun isi terpanjang. Nilai gulir uji JS-27b sama dengan sebelum T-2: Kelompokkan 0 px, dan Pilih beberapa dengan isi terpanjang tetap 2 px di 640 × 360 dan 610 × 343.
- [ ] AC-24 [T-2] **Yang lain tidak berubah.** Di tampilan ringkas, jarak "Pernyataan {i} dari 4" ke pernyataan 2 px. Aturan bingkai fokus yang ada (`.js-pilihan-dialog:focus-visible`, `.js-tombol:focus-visible`, dan lainnya) tidak berubah; perubahan CSS hanya dua aturan T-2; dan uji ujung ke ujung JS-27a sampai JS-27d lulus tanpa diubah.
- [ ] AC-25 [T-2] **Perintah dan anggaran.** `content:check:jejak`, `test:jejak`, `test:jejak:server`, `build:jejak`, dan `test:e2e:jejak` lulus. `build:pages` menghasilkan galeri yang identik byte. Anggaran ukuran Architecture 11.3 terpenuhi (perkiraan CSS layar pemain +0,1 KB).
- [ ] AC-26 [T-2] **Pemeriksaan pemilik proyek.** Sesudah "Jejak: uji" hijau, buka pratinjau K-47 atau K-49 di konsol uji di laptop, lalu tekan Tab sampai tombol kelompok pertama berbingkai kuning. Teks pernyataan A terbaca utuh.

### Rencana uji

- **Ujung ke ujung:** berkas baru `e2e/jejak-setara/variasi-jawaban-t2.uji.ts`. Ruang uji berisi K-904 dan versi isi terpanjangnya, dengan pemain di kelima ukuran (laptop memakai papan ketik; HP memakai sentuhan, lalu fokus papan ketik). Uji mengukur AC-22 sampai AC-24 dari `getBoundingClientRect`, dan menyimpan tangkapan layar `sebelum-…` (dijalankan pada `main` sebelum T-2) serta `sesudah-…` di `tests/JS-27-T2/`. `variasi-jawaban-b.uji.ts` dijalankan tanpa perubahan (AC-23).
- **Unit dan server:** tidak ada uji baru, karena yang berubah hanya CSS. Kedua perintah tetap dijalankan sebagai pemeriksaan.
- **Dokumen:** Design System baris "Pilih beberapa dan Kelompokkan" (jarak 8 px dan penyeimbang), `rilis/v1.3.md` (Tambahan T-2), `PLAN.md`, dan laporan `tests/JS-27-T2-hasil.md`.

### Catatan Build T-2 (16 Des 2026)

1. Perubahan kode hanya dua aturan baru di `app/jejak-setara/styles/jejak.css`, tepat sesudah `.js-tombol-kelompok`: `.js-baris-kelompok` menjadi kolom flex dengan jarak 8 px (T-2.1), dan `.js-dialog[data-ringkas="ya"] .js-kelompok-ke + .js-baris-kelompok` mendapat `margin-top: -6px` (T-2.2). Penyeimbang memakai pemilih "saudara berikutnya", jadi hanya berlaku bila "Pernyataan {i} dari 4" langsung diikuti baris pernyataan. Judul "Urutan yang tepat" di umpan balik Urutkan, yang juga memakai `js-kelompok-ke`, tidak terkena.
2. Uji `variasi-jawaban-t2.uji.ts` memfokus setiap tombol kelompok yang tampil dengan papan ketik, termasuk di HP (sesudah dialog dibuka dengan sentuhan), dan memastikan `:focus-visible` berlaku sebelum mengukur. Tangkapan layar `sebelum-…` diambil dengan berkas uji yang sama pada `main` `ccd8c18` sebelum CSS diubah (`JEJAK_T2_AWALAN=sebelum`).
