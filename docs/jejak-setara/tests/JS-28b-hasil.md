# Hasil uji JS-28b dan Tambahan T-1 — 18 Desember 2026

Bagian JS-28b (layar pemain latihan, P-60 sampai P-76) dan Tambahan T-1 (beranda dan latihan tanpa kode, P-T1 sampai P-T31) dari spesifikasi [`JS-28-mode-solo.md`](../specs/JS-28-mode-solo.md), dibangun dan diuji oleh Sesi A dalam mode folder lokal di atas `main` commit `6c2500f` (isi kodenya sama dengan `fce0def`; `6c2500f` hanya menambah dokumen Gerbang 2 T-1). Mesin agen: Linux dengan dua inti CPU, Google Chrome lewat `JEJAK_CHROMIUM`, serta Worker dan D1 lokal. Pembanding ukuran: build `40e789a` (v1.3) dan `fce0def` (JS-28a) di mesin yang sama.

Tidak ada deploy. Tidak ada rujukan yang ditandai terverifikasi di lingkungan uji atau produksi: uji yang butuh paket siap untuk ruang biasa memakai D1 lokal sekali pakai (port 4311, 4312, 4325, dan 4330), dan hanya di D1 itu versi kerja bank awal diterbitkan dan rujukannya ditandai terverifikasi.

## Kriteria JS-28 bagian b

| Kriteria | Hasil | Bukti |
|---|---|---|
| AC-17 Masuk latihan | Lulus (dengan alur T-1) | `latihan.uji.ts`: HP 640 × 360 lewat beranda → "Mulai latihan" (latihan tanpa kode) → avatar wajib (tombol nonaktif sampai avatar dipilih) → mulai → hitung mundur → bermain; laptop 1280 × 720 lewat `/?latihan=` huruf kecil: langsung ke layar masuk, alamat menjadi `/`, "Dari gurumu: …". Galat format dan `LATIHAN_TIDAK_ADA` di layar kode latihan, `LATIHAN_UMUM_PENUH` dan `LATIHAN_UMUM_MATI` tampil dengan teks final. Teks semua galat P-13 dan P-17 dibandingkan dengan tabel final di `kerangka.test.ts`. Tautan "Latihan sendiri" di layar Kode diganti alur T-1 (P-T26) |
| AC-18 Bermain, jeda, dan akhir | Lulus, dengan `J` | Bilah atas "Skor n" tanpa peringkat dan tanpa panel lobi; Menu memuat "Jeda latihan" dan "Akhiri latihan"; **`J`** menjeda di laptop (Catatan Build butir 1), `P` tetap membuka peta besar dan `J` tidak menjeda selama peta besar terbuka; lapisan jeda dengan sisa waktu yang berkurang (`data-sisa-ms` turun lebih dari 1 detik dalam 1,5 detik); putus sambungan lewat kait uji lokal `putuskan` → HP menyambung ulang dan menampilkan "Latihan dijeda karena sambungan terputus."; "Lanjutkan" melanjutkan; konfirmasi akhiri dengan fokus awal "Lanjut berlatih" dan `Esc` kembali ke Menu. Jeda habis → `akhir` `jeda` diuji di inti ruang (JS-28a AC-8 dan AC-9); kalimat rekapnya dipilih dari `akhir` yang sama |
| AC-19 Rekap | Lulus (alur T-1) | `akhir` `pemain` dua kali: tanpa jawaban (16 belum dijawab, "Belum ada kejadian…") dan dengan K-13 dijawab lewat papan ketik ("Skormu 100", "Dijawab 1 dari 16", "Langkah 1 tepat: 1", kartu dengan "Yang terjadi", "Hak yang terdampak", "Kewajiban terkait", 15 belum dijawab). "Latihan lagi" kembali ke layar masuk dengan avatar dan lama latihan sebelumnya; "Selesai" ke beranda (P-T28) dengan fokus di "Mulai latihan"; pita "Latihan sudah berakhir…" sesudah ruang ditutup; sesi yang ditutup sebelum rekap → layar "Latihan sudah berakhir" → "Kembali" ke beranda. `akhir` `waktu` dan `jeda` hanya diuji di tingkat server |
| AC-20 Tampilan | Lulus (batas T-1 +16 px) | Tangkapan layar layar masuk, lapisan jeda, dan rekap di kelima ukuran (`tests/JS-28b/`); tanpa gulir mendatar dan semua tombol ≥ 44 px di setiap ukuran yang dipotret. Gulir tegak layar masuk latihan tanpa kode 13, 64, dan 81 px di 731 × 411, 640 × 360, dan 610 × 343; layar identitas ruang kelas di server yang sama 1, 52, dan 69 px; selisih 12 px, di bawah batas T-1 +16 px (sama persis dengan maket Gerbang 2) |
| AC-21 Aksesibilitas | Lulus | Laptop dengan papan ketik saja: panah memilih lama latihan dan avatar, Enter memulai, `J` menjeda, Tab berputar di lapisan jeda (Lanjutkan ↔ Akhiri latihan), `E` membuka kejadian, angka dan Enter menjawab, `Esc` membuka Menu, Enter dan `Esc` di dialog akhiri. Pengumuman jeda sekali per jeda dijaga kode (`alasanJedaRef`); tidak ada uji otomatis yang menghitung pengumumannya |
| AC-22 Privasi | Lulus | Panel Privasi dari Menu layar masuk memakai teks latihan; sesudah latihan `sessionStorage` hanya memuat `jejak:token:latihan:{id}` dan `jejak:pengaturan`, `localStorage` kosong; tidak ada permintaan ke asal lain dan tidak ada galat konsol di seluruh uji latihan laptop |
| AC-23 Ukuran | **Di atas batas T-1** (Temuan 1) | Bagian "Anggaran ukuran". Semua butir `anggaran.mjs` lulus |
| AC-24 Dokumen | Lulus | Laporan ini; [`rilis/v1.4.md`](../rilis/v1.4.md); `PLAN.md`; status dan "Catatan Build JS-28b dan T-1" di spesifikasi; PRD, Architecture, dan Design System (AC-37) |
| AC-25 Manual di lingkungan uji | Diterima pemilik proyek (18 Des 2026, `Diterima: JS-28b`) | Daftar butir di bagian "Percobaan di HP (AC-25)". Merek, tipe, dan peramban HP tidak dilaporkan |

## Kriteria Tambahan T-1

| Kriteria | Hasil | Bukti |
|---|---|---|
| AC-26 Beranda tampil | Lulus | `latihan.uji.ts`: judul, pengantar, dan kelima butir berurutan dengan teks final; "Kembali ke Neraca Warga (situs lain)" bertujuan `https://y4n-d.github.io/neraca-warga/` tanpa `target`; `/?kode=` dan `/?latihan=` tidak menampilkan beranda; `kerangka.test.ts`: alamat Neraca Warga hanya di `tautan-neraca-warga.ts` |
| AC-27 Tampilan beranda | Lulus | Enam ukuran termasuk 360 × 640: tanpa gulir tegak dan mendatar, tombol beranda ≥ 48 px (diukur di 610 × 343 dan 1280 × 720), latar potret tergambar sesudah aset siap (`data-tergambar="ya"`), tanpa ajakan memutar HP dan tanpa penanda server |
| AC-28 Navigasi | Lulus | Beranda → Mode kompetitif → "Kembali" (fokus kembali ke "Mode kompetitif"); Cara bermain dan Tentang → `Esc`/Tutup (fokus kembali ke pembukanya); latihan → "Kembali" dan "Selesai" ke beranda; Privasi dari Tentang kembali ke Tentang. Layar Kode berjudul "Mode kompetitif", tanpa "Latihan sendiri", dan tingginya di 610 × 343, 640 × 360, dan 731 × 411 **sama persis** dengan v1.3 (panel 421 px, gulir 110, 93, dan 42 px di kedua build) |
| AC-29 Latihan tanpa kode di layar pemain | Lulus | Layar masuk "Paket inti 16 · 16 kejadian" tanpa label guru dan dengan "Punya kode dari guru?"; mulai → bermain → rekap → "Latihan lagi" memakai latihan tanpa kode lagi; mati → layar kode latihan dengan pita `mist`; `LATIHAN_UMUM_PENUH` dengan teks final dan pilihan tetap; "Punya kode dari guru?" membuka layar kode latihan |
| AC-30 Server tanpa kode | Lulus | `api-latihan.test.ts` (D1 tiruan, 6 uji baru) dan `latihan.uji-server.ts` (Worker lokal, 1 uji baru: mati 404, menyalakan, satu sesi umum sampai baris `latihan_sesi` terisi, kode internal ditolak, hitungan, mematikan, log audit `latihan.umum_nyala` dan `latihan.umum_mati`) |
| AC-31 Konsol tanpa kode | Lulus | Uji API (D1 tiruan): menyalakan, mengganti paket, mematikan, paket belum siap, batas server 0, guru 403, tanpa CSRF 403, audit id paket saja, baris khusus tidak tampil dan tidak bisa dicabut. Ujung ke ujung: guru melihat satu baris ("…sedang mati.", lalu "…sedang nyala dengan paket Paket inti 16.") tanpa tombol; admin menyalakan, melihat hitungan, mematikan dengan konfirmasi (fokus awal "Batal"), dan menyalakan lagi |
| AC-32 Pembersihan | Lulus | `api-latihan.test.ts`: pemicu harian menghapus sesi tanpa kode yang lebih dari 30 hari, baris khusus dan penandanya tetap |
| AC-33 Cara bermain dan Tentang | Lulus | Teks dibandingkan dengan tabel final (`kerangka.test.ts`); pola lembar; wilayah isi digulir dengan `End`; judul dan "Tutup" tetap terlihat di 610 × 343; "Privasi" di Tentang membuka panel; "Versi 1.4" sama dengan berkas rilis terbaru |
| AC-34 Aksesibilitas | Lulus | Beranda dengan Tab berurutan, Cara bermain dibuka dengan Enter, fokus ke judul; nama tombol dan tautan terbaca ("(situs lain)" untuk pembaca layar); status Nyala dan Mati bertulisan |
| AC-35 Ukuran | **Di atas batas** (Temuan 1) | Bagian "Anggaran ukuran" |
| AC-36 Regresi | Lulus | Uji JS-28a lulus tanpa perubahan harapan; uji lama yang membuka `/` mendapat satu langkah "Mode kompetitif" (`gabung`, `kerangka`, `masuk-ulang`, `pengaturan`); `sim:beban` di bagian "Simulasi beban" |
| AC-37 Dokumen | Lulus | Lihat AC-24 |

## Perintah yang dijalankan dan hasilnya

| Perintah | Hasil |
|---|---|
| `content:check:jejak` | Lulus, 15 berkas, 506 uji |
| `test:jejak` | Lulus, 105 berkas, 1.780 uji. Baru: `latihan/pemain-latihan.test.ts` (7), 6 uji T-1 di `api-latihan.test.ts`, uji teks JS-28b dan T-1 di `kerangka.test.ts`; disesuaikan: izin `latihan.umum`, variabel `wrangler.jsonc`, dan uji teks Tentang JS-14 (kunci `tentang.isi` diganti bagian-bagian baru) |
| `test:jejak:server` | Lulus, 20 berkas, 90 uji (1 uji baru) |
| `build:jejak`, lalu `anggaran.mjs --ringkasan` | Lulus |
| `tsc --noEmit` | Lulus |
| ESLint `app/`, `server/`, `scripts/`, `e2e/`, dan `web/` Jejak, `--max-warnings 0` | Lulus, 0 masalah |
| `test:e2e:jejak` | Lulus, 90 uji (4 uji baru di `latihan.uji.ts`; `latihan-konsol.uji.ts` ditambah AC-31); lihat catatan di bawah |
| `sim:beban` 1 ruang × 50 bot; `--latihan 20`; `--latihan 20 --latihan-jeda`; `--latihan-umum 20`; `--latihan-umum 14 --latihan-umum-batas 10` | Lulus |

Catatan ujung ke ujung: run penuh (37,8 menit) memuat 85 lulus dan 5 gagal. Kelimanya varian "belum tersambung" di `kerangka.uji.ts`, karena saat menambah langkah "Mode kompetitif" saya menyisipkannya dua kali di uji itu, sehingga klik kedua menunggu tombol yang sudah tidak ada. Baris ganda dihapus, lalu `kerangka.uji.ts`, `latihan-konsol.uji.ts`, dan `latihan.uji.ts` dijalankan lagi: 19 dari 19 lulus. Tangkapan layar fitur lama yang ditimpa run uji dikembalikan ke versi di repositori, jadi tidak ikut diserahkan.

## Simulasi beban

Server lokal, port 4330, kode final.

| Ukuran | 1 ruang × 50 bot (regresi) | `--latihan 20` | `--latihan 20 --latihan-jeda` | `--latihan-umum 20` |
|---|---|---|---|---|
| Sesi atau bot | 50 bergabung, 50 menerima `selesai`, rekap 50 lolos skema, 50 baris peserta di D1 | 20 dari 20 sesi; 20 `selesai` lolos skema | 20 dari 20; 20 jeda diterima | 20 dari 20 lewat `/api/publik/latihan/umum/mulai`; 20 `selesai` lolos skema |
| Putus tak terduga, gagal pulih, pesan ditolak | 0, 0, 0 | 0, 0, 0 | 0, 0, 0 | 0, 0, 0 |
| Gerak dikoreksi | 0 dari 45.528 | 0 dari 18.522 | 0 dari 13.531; 0 dalam 2 detik sesudah lanjut | 0 dari 18.799 |
| Pesan naik per pemain per detik (menjelajah) | 7,91 | 8,05 | 5,94 | 8,14 |
| Data turun per pemain per 15 menit | 1,75 MB menjelajah; 2,94 MB lobi | 0,10 MB | 0,07 MB | 0,08 MB |
| Perkiraan permintaan Durable Object | 17.848 per sesi 15 menit per ruang | 245 per sesi 10 menit | 181 per sesi 10 menit | 247 per sesi 10 menit |
| Pemakaian dari `latihan_sesi.pemakaian_json` (rata-rata per sesi) | — | 51,9 permintaan, `aktifMs` 132,4 detik (16,6 GB-detik) | 39,3 permintaan, `aktifMs` 132,9 detik | 52,3 permintaan, `aktifMs` 133,1 detik |
| Waktu pulang-pergi p95 | 19 ms | 9 ms | 11 ms | 8 ms |

- `--latihan-umum 14 --latihan-umum-batas 10 --detik 20` (Worker lokal dengan `LATIHAN_UMUM_HARIAN_MAKS` dan `LATIHAN_UMUM_AKTIF_MAKS` 10): 10 sesi dimulai, 4 ditolak `LATIHAN_UMUM_PENUH`, dan 10 baris `latihan_sesi` terisi.
- Angka regresi ruang kelas sebanding dengan laporan JS-28a (7,90 pesan naik per detik; 1,82 dan 2,78 MB; 0 koreksi).
- Run pertama `--latihan-umum 20` berjalan sebagai ruang kelas biasa, karena skrip hanya menerima `--latihan-umum` sebagai penanda di samping `--latihan n`. Skrip kini menerima `--latihan-umum <n>` seperti di spesifikasi dan menolak `--latihan-umum` tanpa jumlah; kedua run tanpa kode di atas memakai skrip yang sudah diperbaiki.

## Anggaran ukuran

`anggaran.mjs` (gzip per berkas), dibandingkan dengan build v1.3 (`40e789a`) dan JS-28a (`fce0def`) di mesin yang sama.

| Butir | v1.3 | JS-28a | JS-28b + T-1 | Selisih dari v1.3 | Batas T-1 | Hasil |
|---|---|---|---|---|---|---|
| Kode layar pemain | 150,30 KB | 150,59 KB | 155,58 KB | **+5,28 KB** | ≤ +3,0 KB | Di atas |
| Potongan `LayarLatihan` (JS + CSS) | — | — | 3,75 KB + 0,62 KB | — | ≤ 3,5 KB | Di atas |
| Potongan `CaraBermain` (JS + CSS) | — | — | 1,47 KB + 0,42 KB | — | ≤ 1,5 KB | JS lulus; dengan CSS di atas |
| Kode konsol admin | 146,23 KB | 149,83 KB | 152,44 KB | **+6,21 KB** | ≤ +5,5 KB | Di atas |
| Potongan `LayarKelas` | 11,72 KB | 11,73 KB | 11,74 KB | +0,02 KB | Tidak naik | Naik 0,02 KB (teks QR konsol yang lebih panjang) |

Batas mutlak `anggaran.mjs` tetap jauh terpenuhi: layar pemain 155,58 dari 200 KB, konsol 152,44 dari 350 KB.

Penyebab kenaikan muatan awal (gzip per berkas sumber, dibanding JS-28a): `App.tsx` +1,56 KB (keadaan sesi latihan, sambungan `/ws/latihan/`, jeda, rekap, dan beranda), `Beranda.tsx` +1,06 KB, `teks.ts` +0,62 KB (teks beranda, Tentang, dan latihan yang dipakai di luar potongan), `LayarMenyambung.tsx` +0,49 KB (lapisan jeda), `PanelPengaturan.tsx` +0,47 KB (Tentang baru, dialog akhiri, tombol Menu latihan), CSS +0,44 KB, dan `inti/latihan.ts` +0,20 KB. Konsol ikut naik karena memuat seluruh `teks.ts` (+0,62 KB) dan kotak tanpa kode (`Latihan.tsx` +0,83 KB, teks konsol +0,29 KB).

## Tangkapan layar

Di `docs/jejak-setara/tests/JS-28b/`: beranda (enam ukuran), Cara bermain dan Tentang, layar Kode "Mode kompetitif", layar masuk latihan (lima ukuran), latihan tanpa kode penuh dan mati, layar kode latihan dengan galat, lapisan jeda (lima ukuran), rekap dengan dan tanpa jawaban, layar "Latihan sudah berakhir", dan kotak latihan tanpa kode di konsol.

## Temuan

1. **Ukuran kode di atas batas T-1** (AC-23, AC-35). Muatan awal layar pemain +5,28 KB dibanding v1.3 (batas +3,0), konsol +6,21 KB (batas +5,5), potongan `LayarLatihan` 3,75 KB (batas 3,5), dan `LayarKelas` +0,02 KB. Perkiraan di spesifikasi terlalu rendah, terutama untuk logika latihan di `App.tsx` dan teks yang ikut konsol. Yang sudah dilakukan: teks khusus latihan dan Cara bermain dipindah ke berkas sendiri yang ikut potongan, gaya latihan dan Cara bermain ikut potongannya, dan alur sebelum bermain ikut potongan `LayarLatihan`. Pemangkasan lebih lanjut berarti memecah alur sambungan di `App.tsx` dan memindah teks beranda dan Tentang dari `teks.ts`, yang menyentuh banyak uji lama. Pilihan: (a, saran) terima kenaikan ini dan longgarkan batas AC-23/AC-35 menjadi pemain ≤ +5,5 KB, konsol ≤ +6,5 KB, `LayarLatihan` ≤ 4,5 KB (JS dan CSS), `CaraBermain` ≤ 2 KB, dan `LayarKelas` ≤ +0,05 KB; (b) pemangkasan lanjutan dalam satu perbaikan kecil sebelum rilis.
2. **Tombol jeda `J` (sudah diputuskan).** `P` sudah membuka peta besar sejak JS-07. Pemilik proyek memilih `J` saat Build (18 Des 2026). Spesifikasi P-67 diberi catatan, dan PRD, Architecture, serta Design System memakai `J`.
3. **Teks QR konsol diubah** (P-54; Catatan Build butir 5), karena tautan "Latihan sendiri" di layar Kode dihapus. Teks baru: `Pindai untuk membuka latihan. Bisa juga lewat halaman Jejak Setara: ketuk "Mulai latihan", lalu "Punya kode dari guru?", dan ketik kodenya.` Mohon disetujui atau diganti.
4. **Layar "Latihan sudah berakhir" untuk sesi tanpa kode.** Isinya tetap `Mulai latihan baru dengan kode dari gurumu.` (tabel final), padahal siswa yang memulai tanpa kode bisa memulai lagi dari beranda. Usul perubahan teks bila diinginkan: `Mulai latihan baru dari halaman awal.` Tidak diubah tanpa persetujuan.
5. **Penyimpangan kecil lainnya** dicatat di "Catatan Build JS-28b dan T-1" (butir 2, 3, 4, 6 sampai 9): pusat potret beranda, letak teks dan gaya di berkas potongan, layar galat latihan kembali ke beranda, `role="status"` di layar menghubungkan, pilihan `--var` di `server-lokal.mjs` untuk `--latihan-umum-batas`, dan uji beranda di `latihan.uji.ts`.
6. **Yang belum diuji otomatis:** rekap untuk `akhir` `waktu` dan `jeda` di layar pemain (diuji di inti ruang), jumlah pengumuman jeda untuk pembaca layar, dan pemutusan wifi sungguhan (diganti kait `putuskan` yang menutup soket dari server). Ketiganya masuk daftar percobaan di HP.

## Percobaan di HP (AC-25)

Sesudah commit ini di-push dan "Jejak: uji" hijau, di HP sungguhan (posisi mendatar) dan konsol uji:

1. Buka alamat Jejak Setara uji tanpa kode. Beranda tampil dengan latar kampung dan lima tombol, tanpa perlu digulir. Coba "Cara bermain" (geser isinya) dan "Tentang" (ketuk "Privasi", lalu "Tutup"), lalu tutup.
2. Di konsol uji sebagai admin: menu Latihan → kotak "Latihan tanpa kode" → pilih paket yang siap → "Nyalakan".
3. Di HP: "Mulai latihan" → pilih avatar dan 5 menit → "Mulai latihan". Jawab sedikitnya dua kejadian, satu di antaranya berbentuk baru JS-27. Pakai Petunjuk dan satu skill lain.
4. Menu → "Jeda latihan", tunggu sisa jeda berkurang, lalu "Lanjutkan".
5. Matikan wifi HP sekitar 10 detik, lalu nyalakan lagi. Latihan tampil dijeda karena sambungan terputus. Ketuk "Lanjutkan".
6. Menu → "Akhiri latihan" → "Akhiri latihan". Rekap tampil dengan kartu dampak dan daftar yang belum dijawab. Ketuk "Latihan lagi", lalu mulai lagi dan biarkan waktu habis: rekap berbunyi "Waktu latihan habis.". Ketuk "Selesai": kembali ke beranda.
7. Di konsol, buat kode latihan (masa 1 hari). Di HP: "Mulai latihan" → "Punya kode dari guru?" → ketik kodenya → mulai sebentar → akhiri. Hitungan kode di konsol: 1 dimulai, 1 selesai. Cabut kodenya, lalu ketik kode itu lagi di HP: tampil "Kode latihan tidak ditemukan atau sudah tidak berlaku. Tanyakan kepada gurumu.".
8. Matikan latihan tanpa kode di konsol. Di HP ketuk "Mulai latihan": layar kode latihan dengan pita "Latihan tanpa kode sedang tidak tersedia…".
9. Ketuk "Kembali", lalu "Mode kompetitif": layar Kode berjudul "Mode kompetitif" dengan tombol "Kembali". Gabung ke satu ruang uji biasa dari konsol untuk memastikan mode kompetitif tetap berjalan.
10. Ketuk "Kembali ke Neraca Warga": halaman Neraca Warga terbuka di tab yang sama.
11. Bila sempat, di laptop: mulai latihan, tekan `P` (peta besar terbuka, latihan tidak dijeda), tekan `P` lagi, lalu `J` (latihan dijeda).
12. Catat merek, tipe, dan peramban HP.

## Keputusan: Lulus dengan temuan — diterima

JS-28b dan T-1 di-commit sebagai `db97b54`. Pemilik proyek membalas `Diterima: JS-28b` (18 Des 2026). Temuan 1, 3, dan 4 tidak dijawab terpisah, jadi keadaan yang dibangun diterima apa adanya: ukuran kode seperti terukur di atas, teks QR konsol yang baru, dan teks layar "Latihan sudah berakhir" yang tetap. Ketiganya masih bisa diubah lewat perbaikan kecil bila pemilik proyek memintanya.
