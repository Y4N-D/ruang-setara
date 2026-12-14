# NASKAH TAMBAHAN 2 — Kejadian K-41 sampai K-56 (variasi cara menjawab)

Daftar 16 kejadian untuk tujuh bentuk Langkah 1 baru (spesifikasi JS-27, Permintaan PB-2), beserta status naskahnya, pembagian bentuk, rencana posisi pilihan, pemantauan panjang, set tokoh dan latar, "Paket variasi 8", pustaka rujukan JR-44 sampai JR-57, dan tangkapan layar pratinjau. Rencananya ada di `../STATUS.md`, bagian "Plan PB-2 (K-41 sampai K-56, variasi cara menjawab)", yang disetujui pemilik proyek pada 13 Desember 2026 ("Setuju: PB-2", semua saran a). Format naskah sama dengan naskah tambahan pertama (`NASKAH-TAMBAHAN.md`), ditambah baris "Bentuk Langkah 1" di Ringkasan dan isi Langkah 1 menurut bentuknya (Plan PB-2, bagian "Format naskah bentuk baru").

Naskah di sini belum ada di basis data. Kejadian ini masuk ke basis data lewat semai tambahan kedua (`server/jejak-setara/seed/bank-tambahan-2.json`), yang dikerjakan sesudah giliran PB-2d. Uji `naskah-tambahan-cocok` hanya membaca K-17 sampai K-40; uji pencocok untuk K-41 sampai K-56 dibuat bersama semai tambahan kedua.

Semua rujukan baru berstatus **perlu verifikasi** (status `belum` di basis data). Tanda "Terverifikasi" hanya diberikan akun Peninjau di pustaka rujukan konsol sesudah mencocokkan dengan JDIH; agen dan skrip tidak pernah menandai rujukan terverifikasi.

## Kejadian

| Kode | Zona | Bentuk | Judul | Giliran | Status | Berkas |
|---|---|---|---|---|---|---|
| K-41 | Z1 | Dua pilihan (Benar atau salah) | Pajak dan jalan gang | PB-2a | Disetujui (14 Des 2026) | [K-41.md](K-41.md) |
| K-42 | Z2 | Pilih kalimat | Mengobrol saat lagu kebangsaan | PB-2a | Disetujui (14 Des 2026) | [K-42.md](K-42.md) |
| K-43 | Z3 | Dua pilihan (Siapa yang benar?) | Bangku halte untuk siapa? | PB-2a | Disetujui (14 Des 2026) | [K-43.md](K-43.md) |
| K-44 | Z4 | Pilih kalimat | Uang palsu dari pembeli | PB-2a | Disetujui (14 Des 2026) | [K-44.md](K-44.md) |
| K-45 | Z5 | Dua pilihan (Benar atau salah) | Siapa yang menjaga kampung? | PB-2a | Disetujui (14 Des 2026) | [K-45.md](K-45.md) |
| K-46 | Z7 | Dua pilihan (Siapa yang benar?) | Malu bertanya soal obat | PB-2a | Disetujui (14 Des 2026) | [K-46.md](K-46.md) |
| K-47 | Z3 | Kelompokkan (Hak dan Kewajiban) | Menyeberang lewat mana? | PB-2b | Disetujui (14 Des 2026) | [K-47.md](K-47.md) |
| K-48 | Z6 | Pilih beberapa (2 benar) | Komunitas skateboard diusir | PB-2b | Disetujui (14 Des 2026) | [K-48.md](K-48.md) |
| K-49 | Z6 | Kelompokkan (Hak dan Kewajiban) | Perpustakaan keliling | PB-2b | Disetujui (14 Des 2026) | [K-49.md](K-49.md) |
| K-50 | Z7 | Pilih beberapa (3 benar) | Iuran JKN saat sehat | PB-2b | Disetujui (14 Des 2026) | [K-50.md](K-50.md) |
| K-51 | Z2 | Urutkan | Simulasi gempa di sekolah | PB-2c | Disetujui (14 Des 2026) | [K-51.md](K-51.md) |
| K-52 | Z4 | Pasangkan | Lapak sayur yang jujur | PB-2c | Disetujui (14 Des 2026) | [K-52.md](K-52.md) |
| K-53 | Z5 | Urutkan | Pertama kali ke TPS | PB-2c | Disetujui (14 Des 2026) | [K-53.md](K-53.md) |
| K-54 | Z8 | Pasangkan | Video tugas di warung | PB-2c | Disetujui (14 Des 2026) | [K-54.md](K-54.md) |
| K-55 | Z1 | Susun kata | Antre di keran umum | PB-2d | Disetujui (14 Des 2026) | [K-55.md](K-55.md) |
| K-56 | Z8 | Susun kata | Ajakan judi daring | PB-2d | Disetujui (14 Des 2026) | [K-56.md](K-56.md) |

Perubahan judul dari Plan: K-44 "Uang kembalian palsu" menjadi "Uang palsu dari pembeli", karena uang itu pembayaran, bukan kembalian (catatan di `K-44.md`).

## Pembagian bentuk

| Zona | Naskah pertama | Naskah kedua |
|---|---|---|
| Z1 | K-41 Dua pilihan (Benar atau salah) | K-55 Susun kata |
| Z2 | K-42 Pilih kalimat | K-51 Urutkan |
| Z3 | K-43 Dua pilihan (Siapa yang benar?) | K-47 Kelompokkan |
| Z4 | K-44 Pilih kalimat | K-52 Pasangkan |
| Z5 | K-45 Dua pilihan (Benar atau salah) | K-53 Urutkan |
| Z6 | K-48 Pilih beberapa | K-49 Kelompokkan |
| Z7 | K-46 Dua pilihan (Siapa yang benar?) | K-50 Pilih beberapa |
| Z8 | K-54 Pasangkan | K-56 Susun kata |

## Rencana posisi pilihan

Dua pilihan dan Pilih kalimat tidak diacak di ronde (JS-27, P-39), jadi letak jawaban benarnya dibuat berbeda-beda. Bentuk lain diacak per pemain, jadi untuk bentuk itu kolom Langkah 1 hanya mencatat isi kunci. Pilihan tepat Langkah 2 (selalu diacak) dibagi rata: 2a dan 2b masing-masing 5 kali, 2c 6 kali.

| Kode | Benar (Langkah 1) | Tepat (Langkah 2) | Naskah |
|---|---|---|---|
| K-41 | 1b (Salah) | 2b | Ditulis |
| K-42 | 1b (kalimat ke-2) | 2c | Ditulis |
| K-43 | 1b (Sinta) | 2a | Ditulis |
| K-44 | 1c (kalimat ke-3) | 2c | Ditulis |
| K-45 | 1a (Benar) | 2b | Ditulis |
| K-46 | 1a (Nara) | 2a | Ditulis |
| K-47 | Hak 2, Kewajiban 2 | 2b | Ditulis |
| K-48 | 2 benar | 2c | Ditulis |
| K-49 | Hak 1, Kewajiban 3 | 2a | Ditulis |
| K-50 | 3 benar | 2b | Ditulis |
| K-51 | Urutan benar 1-2-3-4 | 2c | Ditulis |
| K-52 | Tiga pasangan, satu butir kanan tidak berpasangan | 2a | Ditulis |
| K-53 | Urutan benar 1-2-3-4 | 2b | Ditulis |
| K-54 | Tiga pasangan, satu butir kanan tidak berpasangan | 2c | Ditulis |
| K-55 | Satu susunan benar | 2a | Ditulis |
| K-56 | Satu susunan benar | 2c | Ditulis |

Sesudah PB-2a: Langkah 1 Dua pilihan benar di 1a dua kali dan 1b dua kali; Pilih kalimat benar di kalimat ke-2 dan ke-3. Langkah 2 tepat di 2a, 2b, dan 2c masing-masing dua kali.

Sesudah PB-2b: Kelompokkan berpembagian 2 dan 2 (K-47) serta 1 dan 3 (K-49); Pilih beberapa dengan 2 benar (K-48) dan 3 benar (K-50). Langkah 2 tepat di 2a tiga kali, 2b empat kali, dan 2c tiga kali, sesuai rencana.

Sesudah PB-2c: Urutkan dua kali (K-51, K-53) dan Pasangkan dua kali (K-52 dengan butir kanan ke-4 tidak berpasangan, K-54 dengan butir kanan ke-4 tidak berpasangan; urutan butir kanan diacak di ronde). Langkah 2 tepat di 2a empat kali, 2b lima kali, dan 2c lima kali, sesuai rencana.

Sesudah PB-2d (lengkap): Susun kata dua kali, masing-masing dengan satu susunan benar (K-55 enam kepingan, K-56 lima kepingan). Langkah 2 tepat di 2a lima kali, 2b lima kali, dan 2c enam kali, sama dengan rencana di Plan (2a×5, 2b×5, 2c×6).

## Pemantauan panjang pilihan (KT-B6)

Sasaran: selisih pilihan terpanjang dan terpendek paling banyak 20 karakter untuk pilihan sejajar di Langkah 1 ("Siapa yang benar?" dan Pilih beberapa) dan 35 karakter di Langkah 2, dan pilihan benar atau tepat tidak selalu yang terpanjang. Benar atau salah dan Pilih kalimat tidak dihitung di Langkah 1, karena teksnya tetap ("Benar" dan "Salah") atau berupa kalimat situasi.

| Kejadian | Selisih Langkah 1 | Pilihan benar terpanjang? | Selisih Langkah 2 | Pilihan tepat terpanjang? |
|---|---|---|---|---|
| K-41 | — (Benar atau salah) | — | 12 | Tidak |
| K-42 | — (Pilih kalimat) | — | 5 | Tidak |
| K-43 | 10 | Ya | 3 | Tidak |
| K-44 | — (Pilih kalimat) | — | 9 | Tidak |
| K-45 | — (Benar atau salah) | — | 8 | Tidak |
| K-46 | 9 | Tidak | 6 | Tidak |
| K-47 | — (Kelompokkan) | — | 15 | Tidak |
| K-48 | 4 | — (2 benar) | 1 | Tidak |
| K-49 | — (Kelompokkan) | — | 11 | Tidak |
| K-50 | 15 | — (3 benar) | 14 | Tidak |
| K-51 | — (Urutkan) | — | 7 | Tidak |
| K-52 | — (Pasangkan) | — | 26 | Tidak |
| K-53 | — (Urutkan) | — | 14 | Tidak |
| K-54 | — (Pasangkan) | — | 5 | Tidak |
| K-55 | — (Susun kata) | — | 7 | Tidak |
| K-56 | — (Susun kata) | — | 14 | Tidak |

Sampai PB-2d, pilihan benar "Siapa yang benar?" menjadi yang terpanjang di 1 dari 2 kejadian, dan pilihan tepat Langkah 2 di 0 dari 16 kejadian. Di Pilih beberapa, pilihan terpanjang adalah pilihan keliru di K-48 dan pilihan benar di K-50; karena ada 2 atau 3 pilihan benar, kolom "terpanjang" tidak dipakai. Kelompokkan tidak dihitung di Langkah 1, karena pernyataannya tidak bersaing satu sama lain (panjang 41–57 dan 43–55 karakter, batas 70). Urutkan dan Pasangkan juga tidak dihitung di Langkah 1, karena langkah dan butirnya tidak bersaing satu sama lain; panjangnya dicatat di naskah masing-masing (langkah 33–49 karakter, batas 55; butir kiri 32–43, batas 50; butir kanan 19–40, batas 40). Susun kata juga tidak dihitung di Langkah 1 (awalan 19 dan 21 karakter, batas 30; kepingan 3–11 karakter, batas 15). Keenam belas naskah lolos `periksaKejadian` (aturan validasi konsol) tanpa galat dan tanpa peringatan, termasuk `KATA_SAMA` di Pasangkan, dan lolos skema isi kejadian konsol (`skemaIsiKejadian`).

## Tokoh dan properti per kejadian

| Kode | Zona | Tokoh | Properti |
|---|---|---|---|
| K-41 | Z1 | Tetangga (warga dewasa) yang menunjuk jalan | jalan berlubang, hanya disebut di situasi |
| K-42 | Z2 | Teman berseragam (siswa SMP umum) | —; teman kedua dan petugas upacara hanya disebut di situasi |
| K-43 | Z3 | Sinta, Wayan, nenek (warga lansia) | tas belanja dan remaja lain hanya disebut di situasi |
| K-44 | Z4 | Teman penjaga lapak (siswa SMP umum) | uang dan pembeli hanya disebut di situasi |
| K-45 | Z5 | Polisi yang bertugas di desa, warga dewasa | sandal, helm, dan jadwal ronda hanya disebut di teks |
| K-46 | Z7 | Nara, Dimas, nenek (warga lansia) | obat dan petugas puskesmas hanya disebut di teks |
| K-47 | Z3 | Gita dan temannya (anak SD) | trotoar dan zebra cross hanya disebut di situasi |
| K-48 | Z6 | Remaja anggota komunitas (siswa SMP umum, baju bebas), bapak (warga dewasa) | papan skateboard hanya disebut di teks |
| K-49 | Z6 | Komang (peminjam), petugas perpustakaan (warga dewasa) | mobil perpustakaan dan buku hanya disebut di teks |
| K-50 | Z7 | Ibumu (ibu Nara), tetangga (warga dewasa) | kartu jaminan kesehatan hanya disebut di teks |
| K-51 | Z2 | Bu Ratih (guru), Sinta | bel tanda gempa dan meja hanya disebut di situasi |
| K-52 | Z4 | Wayan, pedagang lapak sebelah (warga dewasa) | tomat dan lapak hanya disebut di teks |
| K-53 | Z5 | Bayu (tetangga, pemilih pemula), petugas TPS (warga dewasa) | bilik, kotak suara, dan tinta hanya disebut di teks |
| K-54 | Z8 | Nara, teman sekelompok (siswa SMP umum) | ponsel dan warung berwifi hanya disebut di teks |
| K-55 | Z1 | Tetangga (warga dewasa), ibu yang menggendong bayi | keran umum dan jeriken hanya disebut di situasi |
| K-56 | Z8 | Teman (siswa SMP umum) | ponsel, warung berwifi, dan tautan hanya disebut di teks |

## Set tokoh dan latar titik

Kunci `setTokoh` adalah nama berkas aset Disetujui tanpa `.png` (daftar `KUNCI_ASET_DISETUJUI`), 1–4 per kejadian. Tidak ada aset baru. Latar mengikuti tabel latar di `../NASKAH.md`.

| Kode | Zona | Kunci `setTokoh` | Latar di naskah | Catatan |
|---|---|---|---|---|
| K-41 | Z1 | `npc_warga1_bawah_menunjuk` | Jalan gang di depan rumah | Warga 1 menunjuk juga dipakai K-07 (Z4) dan K-23 (Z3) |
| K-42 | Z2 | `npc_siswa6_bawah_diam` | Upacara di halaman sekolah | S6 juga dipakai K-03 (Z2) dan K-38 (Z8) |
| K-43 | Z3 | `npc_sinta_bawah_diam`, `npc_wayan_bawah_diam`, `npc_nenek_bawah_diam` | Bangku halte | Nenek juga dipakai K-06 (Z3) dan K-19; Wayan juga dipakai K-24 (Z3) |
| K-44 | Z4 | `npc_siswa4_bawah_diam` | Lapak di lorong pasar | S4 belum dipakai di Z4 |
| K-45 | Z5 | `npc_polisi_bawah_diam`, `npc_warga2_bawah_diam` | Sekitar bale | Polisi belum dipakai set kejadian mana pun; warga 2 juga dipakai K-10 (Z5) |
| K-46 | Z7 | `npc_nara_bawah_diam`, `npc_dimas_bawah_diam`, `npc_nenek_bawah_diam` | Halaman puskesmas | Ketiganya belum dipakai di Z7 |
| K-47 | Z3 | `npc_gita_bawah_diam`, `npc_anak2_bawah_diam` | Jalan dekat halte | Gita juga dipakai K-01 (Z1) dan K-12 (Z6); anak 2 juga dipakai K-28 (Z4), K-34 (Z6), dan K-37 (Z7); keduanya belum di Z3 |
| K-48 | Z6 | `npc_siswa1_bawah_diam`, `npc_warga2_bawah_diam` | Sudut taman | S1 juga dipakai K-01 (Z1) dan K-36 (Z7); warga 2 juga dipakai K-10 dan K-45 (Z5), K-19 (Z1), dan K-23 (Z3); keduanya belum di Z6 |
| K-49 | Z6 | `npc_komang_bawah_diam`, `npc_warga1_bawah_diam` | Taman, dekat mobil perpustakaan | Komang diam belum dipakai set kejadian mana pun; warga 1 diam juga dipakai K-31 (Z5) dan K-37 (Z7) |
| K-50 | Z7 | `npc_ibu_bawah_diam`, `npc_warga3_bawah_diam` | Halaman puskesmas | Ibu juga dipakai K-26 (Z4); warga 3 juga dipakai K-35 (Z7), jadi tampil dua kali di Z7 di Paket lengkap kelak |
| K-51 | Z2 | `npc_ratih_bawah_diam`, `npc_sinta_bawah_diam` | Ruang kelas | Bu Ratih juga dipakai K-22 (Z2), jadi tampil dua kali di Z2 di Paket lengkap kelak; Sinta juga dipakai K-09 (Z5) dan K-43 (Z3) |
| K-52 | Z4 | `npc_wayan_bawah_diam`, `npc_pedagang_bawah_diam` | Lapak di lorong pasar | Wayan juga dipakai K-14 (Z7), K-24 dan K-43 (Z3); pedagang juga dipakai K-07 (Z4), jadi tampil dua kali di Z4 di Paket lengkap kelak |
| K-53 | Z5 | `npc_bayu_bawah_diam`, `npc_warga1_bawah_diam` | Bale warga (TPS) | Bayu juga dipakai K-07 (Z4); warga 1 diam juga dipakai K-31 (Z5), K-37 (Z7), dan K-49 (Z6), jadi tampil dua kali di Z5 di Paket lengkap kelak |
| K-54 | Z8 | `npc_nara_bawah_diam`, `npc_siswa3_bawah_diam` | Warung berwifi | Nara juga dipakai K-01, K-08, K-21, dan K-46; S3 juga dipakai K-10, K-11, dan K-28; keduanya belum di Z8 |
| K-55 | Z1 | `npc_warga2_bawah_diam`, `npc_ibubayi_bawah_diam` | Keran umum di ujung gang | Warga 2 juga dipakai K-10, K-19 (Z1), K-23, K-45, dan K-48, jadi tampil dua kali di Z1 di Paket lengkap kelak; ibu menggendong bayi juga dipakai K-13 (Z7) |
| K-56 | Z8 | `npc_siswa2_bawah_diam` | Warung berwifi | S2 juga dipakai K-08 (Z4), K-32 (Z6), dan K-40 (Z8), jadi tampil dua kali di Z8 di Paket lengkap kelak |

Di antara ke-16 kejadian baru, satu zona tidak memuat tokoh yang sama dua kali sejauh ini (Z6 memuat K-48 dan K-49 dengan tokoh berbeda). Bila bank lama ikut dihitung, beberapa tokoh tampil dua kali di satu zona: warga 3 di Z7 (K-35 dan K-50), Bu Ratih di Z2 (K-22 dan K-51), pedagang di Z4 (K-07 dan K-52), dan warga 1 diam di Z5 (K-31 dan K-53), warga 2 di Z1 (K-19 dan K-55), dan S2 di Z8 (K-40 dan K-56), seperti tokoh kembar yang sudah ada di Paket lengkap. Di "Paket variasi 8" (satu kejadian per zona) tidak ada tokoh kembar dalam satu zona.

## Paket variasi 8

Disetujui di Plan PB-2 (usulan 7a). Disemai aktif bersama semai tambahan kedua, dengan urutan menurut kode.

| Zona | Kode | Bentuk | Naskah |
|---|---|---|---|
| Z1 | K-55 Antre di keran umum | Susun kata | Ditulis |
| Z2 | K-51 Simulasi gempa di sekolah | Urutkan | Ditulis |
| Z3 | K-47 Menyeberang lewat mana? | Kelompokkan | Ditulis |
| Z4 | K-44 Uang palsu dari pembeli | Pilih kalimat | Ditulis |
| Z5 | K-45 Siapa yang menjaga kampung? | Dua pilihan (Benar atau salah) | Ditulis |
| Z6 | K-48 Komunitas skateboard diusir | Pilih beberapa | Ditulis |
| Z7 | K-46 Malu bertanya soal obat | Dua pilihan ("Siapa yang benar?") | Ditulis |
| Z8 | K-54 Video tugas di warung | Pasangkan | Ditulis |

## Pustaka rujukan tambahan kedua

Teks mengikuti gaya KT-B4, dan nomor JR tetap (KT-B3). Baris ditambahkan per giliran.

| JR | Teks rujukan | Dokumen sumber | Padanan Sehari | Dipakai di | Pra-pemeriksaan agen | Status |
|---|---|---|---|---|---|---|
| JR-44 | Pasal 23A UUD NRI 1945 | UUD Perubahan Ketiga | Baru | K-41 | 13 Des 2026 (K-41.md) | Perlu verifikasi |
| JR-45 | UU No. 1 Tahun 2022, Pasal 1 angka 21 | UU 1/2022 | Baru | K-41 | 13 Des 2026 (K-41.md) | Perlu verifikasi |
| JR-46 | UU No. 24 Tahun 2009, Pasal 62 dan Pasal 65 | UU 24/2009 | Baru | K-42 | 13 Des 2026, sumber sekunder (K-42.md) | Perlu verifikasi |
| JR-47 | UU No. 7 Tahun 2011, Pasal 26 ayat (3) | UU 7/2011 | Baru | K-44 | 13 Des 2026 (K-44.md) | Perlu verifikasi |
| JR-48 | Pasal 30 ayat (1) dan ayat (2) UUD NRI 1945 | UUD Perubahan Kedua | Baru | K-45 | 13 Des 2026 (K-45.md) | Perlu verifikasi |
| JR-49 | UU No. 17 Tahun 2023, Pasal 276 huruf a dan huruf b serta Pasal 277 huruf b | UU 17/2023 | Baru | K-46 | 13 Des 2026, sumber sekunder (K-46.md) | Perlu verifikasi |
| JR-50 | UU No. 22 Tahun 2009 tentang LLAJ, Pasal 131 ayat (1) dan Pasal 132 ayat (1) | UU 22/2009 | Baru | K-47 | 14 Des 2026 (K-47.md) | Perlu verifikasi |
| JR-51 | UU No. 43 Tahun 2007, Pasal 5 ayat (1) huruf a serta Pasal 6 ayat (1) huruf a dan huruf e | UU 43/2007 | Baru | K-49 | 14 Des 2026 (K-49.md) | Perlu verifikasi |
| JR-52 | Pasal 28H ayat (3) UUD NRI 1945 | UUD Perubahan Kedua | Baru | K-50 | 14 Des 2026 (K-50.md) | Perlu verifikasi |
| JR-53 | UU No. 24 Tahun 2011, Pasal 14 serta Pasal 19 ayat (3) dan ayat (4) | UU 24/2011 | Baru | K-50 | 14 Des 2026 (K-50.md) | Perlu verifikasi |
| JR-54 | UU No. 8 Tahun 1999, Pasal 4 huruf c dan huruf g serta Pasal 7 huruf b dan huruf c | UU 8/1999 | Baru | K-52 | 14 Des 2026 (K-52.md) | Perlu verifikasi |
| JR-55 | Pasal 22E ayat (1) UUD NRI 1945 | UUD Perubahan Ketiga | Baru | K-53 | 14 Des 2026 (K-53.md) | Perlu verifikasi |
| JR-56 | UU No. 17 Tahun 2019, Pasal 6 | UU 17/2019 | Baru | K-55 | 14 Des 2026 (K-55.md) | Perlu verifikasi |
| JR-57 | UU No. 11 Tahun 2008 sebagaimana telah diubah terakhir dengan UU No. 1 Tahun 2024, Pasal 27 ayat (2) | UU 1/2024 | Baru | K-56 | 14 Des 2026 (K-56.md) | Perlu verifikasi |

Perubahan dari Plan: JR-49 dipersempit menjadi "Pasal 277 huruf b" (alasan di `K-46.md`). JR-51 bertambah "huruf e" (mematuhi ketentuan pemanfaatan fasilitas, untuk pernyataan soal aturan peminjaman di K-49), dan JR-53 bertambah "ayat (4)" (pemerintah membayar iuran penerima bantuan iuran, untuk pilihan benar ketiga di K-50). Teks JR-44 sampai JR-48, JR-50, JR-52, dan JR-54 sampai JR-57 sama dengan Plan.

### Rujukan yang dipakai ulang

Rujukan ini sudah ada di pustaka konsol. Cukup pastikan isinya cocok dengan kejadian baru.

| JR | Teks rujukan | Dipakai di kejadian baru |
|---|---|---|
| JR-01 | Pasal 28B ayat (2) UUD NRI 1945 | K-56 |
| JR-04 | Pasal 28J ayat (1) UUD NRI 1945 | K-43, K-48, K-54, K-55 |
| JR-05 | Pasal 28G ayat (1) UUD NRI 1945 | K-44, K-54 |
| JR-07 | Pasal 28H ayat (2) UUD NRI 1945 | K-43 |
| JR-11 | Pasal 28E ayat (3) UUD NRI 1945 | K-41, K-48 |
| JR-13 | Pasal 28H ayat (1) UUD NRI 1945 | K-46 |
| JR-14 | Pasal 28F UUD NRI 1945 | K-54 |
| JR-15 | Pasal 28J ayat (2) UUD NRI 1945 | K-48 |
| JR-19 | UU No. 22 Tahun 2009 tentang LLAJ, Pasal 131 ayat (2) | K-47 |
| JR-28 | UU No. 28 Tahun 2014, Pasal 5 ayat (1) huruf a | K-54 |
| JR-31 | UU No. 8 Tahun 1999, Pasal 4 huruf b dan Pasal 7 huruf g | K-52 |
| JR-35 | UU No. 24 Tahun 2007, Pasal 26 ayat (1) huruf a dan Pasal 27 huruf b | K-51 |

### Sumber dan catatan untuk pustaka konsol

Isian pustaka rujukan konsol (spesifikasi JS-12, P-18): sumber berisi 1–3 alamat `https://` dipisah " · " (paling banyak 400 karakter), dan catatan paling banyak 600 karakter, dengan bentuk "Yang dibutuhkan kejadian: …" seperti bank sebelumnya.

| JR | Sumber | Catatan untuk Peninjau |
|---|---|---|
| JR-44 | https://jdih.jabarprov.go.id/page/eksekusi_download/1/uud3-2006.pdf · https://jdih.kemenkeu.go.id/download/9d9e91bd-e9f0-4e8c-86f1-c6841cf834f3/UUD1945dlmsatunaskah.pdf | Yang dibutuhkan kejadian: pajak dan pungutan lain yang bersifat memaksa untuk keperluan negara diatur dengan undang-undang, sebagai dasar kewajiban membayar pajak (K-41). Rujukan baru: baca pasalnya di naskah Perubahan Ketiga (2001). Naskah gabungan UUD di JDIH Kemenkeu hanya dipakai untuk melihat pasal mana yang diubah. |
| JR-45 | https://peraturan.go.id/files/uu1-2022bt.pdf · https://jdih.kemenkeu.go.id/dok/uu-1-tahun-2022/view | Yang dibutuhkan kejadian: pajak daerah adalah kontribusi wajib yang bersifat memaksa berdasarkan undang-undang, tanpa imbalan secara langsung, dan dipakai untuk keperluan daerah (K-41). Rujukan baru: baca Pasal 1 angka 21 di naskah resmi. Pasal 4 ayat (2) (PBB-P2 termasuk pajak kabupaten/kota) hanya latar. |
| JR-46 | https://peraturan.bpk.go.id/Details/38661/uu-no-24-tahun-2009 | Yang dibutuhkan kejadian: setiap orang yang hadir saat lagu kebangsaan diperdengarkan atau dinyanyikan wajib berdiri tegak dengan sikap hormat (Pasal 62), serta hak dan kewajiban warga negara memelihara dan menggunakan lagu kebangsaan (Pasal 65) (K-42). Rujukan baru: pra-pemeriksaan agen hanya memakai salinan teks, jadi baca kedua pasal langsung di naskah resmi. Pasal 66 sampai 71 dicabut UU 1/2023 (KUHP), jadi naskah tidak menyebut sanksi. |
| JR-47 | https://peraturan.bpk.go.id/Details/39182/uu-no-7-tahun-2011 · https://jdih.kemenkeu.go.id/fulltext/2011/7TAHUN2011UU.htm | Yang dibutuhkan kejadian: larangan mengedarkan dan/atau membelanjakan rupiah yang diketahui palsu (K-44). Rujukan baru: baca pasalnya penuh di naskah resmi, dan pastikan Pasal 26 tidak diubah UU 4/2023 (P2SK). Ayat (2) (larangan menyimpan) dan panduan Bank Indonesia tentang melaporkan uang yang diragukan keasliannya hanya latar. |
| JR-48 | https://peraturan.go.id/files/UUD+1945+Perubahan+Kedua.pdf | Yang dibutuhkan kejadian: setiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara, dengan TNI dan Polri sebagai kekuatan utama dan rakyat sebagai kekuatan pendukung (K-45). Rujukan baru: baca kedua ayat di naskah Perubahan Kedua. Ronda di lingkungan adalah contoh wujud ayat (1), bukan bunyi pasal. |
| JR-49 | https://peraturan.bpk.go.id/Details/258028/uu-no-17-tahun-2023 | Yang dibutuhkan kejadian: hak pasien mendapatkan informasi mengenai kesehatannya dan penjelasan yang memadai mengenai pelayanan yang diterimanya (Pasal 276 huruf a dan b), serta kewajiban pasien mematuhi nasihat dan petunjuk tenaga medis dan tenaga kesehatan (Pasal 277 huruf b) (K-46). Rujukan baru: pra-pemeriksaan agen memakai salinan teks, jadi baca kedua pasal langsung di naskah resmi. |
| JR-50 | https://peraturan.bpk.go.id/Details/38654/uu-no-22-tahun-2009 · https://jdih.kemenkeu.go.id/fullText/2009/22TAHUN2009UU.htm | Yang dibutuhkan kejadian: pejalan kaki berhak atas trotoar dan tempat penyeberangan (Pasal 131 ayat (1)), serta wajib memakai bagian jalan untuk pejalan kaki dan menyeberang di tempat yang telah ditentukan (Pasal 132 ayat (1) huruf a dan huruf b) (K-47). Rujukan baru: baca kedua pasal di naskah resmi. Hak didahulukan saat menyeberang ada di JR-19 (Pasal 131 ayat (2)). RUU perubahan UU LLAJ sedang dibahas. |
| JR-51 | https://peraturan.go.id/files/uu43-2007.pdf · https://peraturan.bpk.go.id/Details/39968/uu-no-43-tahun-2007 | Yang dibutuhkan kejadian: setiap orang punya hak yang sama memperoleh layanan dan memanfaatkan fasilitas perpustakaan (Pasal 5 ayat (1) huruf a), serta wajib menjaga kelestarian koleksi (Pasal 6 ayat (1) huruf a) dan mematuhi ketentuan pemanfaatan fasilitas perpustakaan (Pasal 6 ayat (1) huruf e) (K-49). Rujukan baru: baca ketiga huruf di naskah resmi. Pernyataan "memberi tahu petugas bila buku rusak" adalah penerapan huruf a dan e, bukan bunyi pasal. |
| JR-52 | https://peraturan.go.id/files/UUD+1945+Perubahan+Kedua.pdf | Yang dibutuhkan kejadian: setiap orang berhak atas jaminan sosial yang memungkinkan pengembangan dirinya secara utuh sebagai manusia yang bermartabat (K-50). Rujukan baru: baca ayat (3) di naskah Perubahan Kedua (2000). |
| JR-53 | https://jdih.kemenkeu.go.id/fullText/2011/24TAHUN2011UU.htm | Yang dibutuhkan kejadian: setiap orang wajib menjadi peserta jaminan sosial (Pasal 14), peserta bukan pekerja dan bukan penerima bantuan iuran wajib membayar iurannya (Pasal 19 ayat (3)), dan pemerintah membayar iuran penerima bantuan iuran (Pasal 19 ayat (4)) (K-50). Rujukan baru: baca di naskah resmi, dan pastikan kedua pasal tidak diubah UU Cipta Kerja (anotasi DPR: hanya Pasal 6, 9, dan 42 yang diubah). Asas gotong royong dan Pasal 1 angka 7 hanya latar. |
| JR-54 | https://peraturan.go.id/files/uu8-1999.pdf · https://jdih.kemenkeu.go.id/fulltext/1999/8TAHUN~1999UU.htm | Yang dibutuhkan kejadian: hak konsumen atas informasi yang benar, jelas, dan jujur tentang kondisi barang (Pasal 4 huruf c) dan dilayani tanpa diskriminasi (huruf g), serta kewajiban pelaku usaha memberi informasi itu (Pasal 7 huruf b) dan melayani tanpa diskriminasi (huruf c) (K-52). Rujukan baru: baca keempat huruf di naskah resmi. RUU perubahan UU ini masuk Prolegnas Prioritas 2026. |
| JR-55 | https://jdih.jabarprov.go.id/page/eksekusi_download/1/uud3-2006.pdf · https://id.wikisource.org/wiki/Undang-Undang_Dasar_Negara_Republik_Indonesia_Tahun_1945/Perubahan_III | Yang dibutuhkan kejadian: pemilihan umum dilaksanakan secara langsung, umum, bebas, rahasia, jujur, dan adil (K-53). Rujukan baru: baca ayat (1) di naskah Perubahan Ketiga (2001). Larangan membawa ponsel ke bilik suara dan memotret pilihan diatur peraturan KPU, jadi hanya latar dan tidak dirujuk. |
| JR-56 | https://peraturan.go.id/files/uu17-2019bt.pdf · https://peraturan.bpk.go.id/Details/122742/uu-no-17-tahun-2019 | Yang dibutuhkan kejadian: negara menjamin hak rakyat atas air guna memenuhi kebutuhan pokok minimal sehari-hari bagi kehidupan yang sehat dan bersih (K-55). Rujukan baru: baca Pasal 6 di naskah resmi, dan pastikan pasal itu tidak diubah UU 6/2023 (Cipta Kerja). Menurut salinan UU 11/2020, perubahan UU ini dimulai dari Pasal 8. |
| JR-57 | https://peraturan.bpk.go.id/Details/274494/uu-no-1-tahun-2024 · https://jdih.komdigi.go.id/index.php/produk_hukum/view/id/884/t/undangundang+nomor+1+tahun+2024 | Yang dibutuhkan kejadian: larangan dengan sengaja dan tanpa hak mendistribusikan, mentransmisikan, atau membuat dapat diaksesnya informasi elektronik yang bermuatan perjudian (K-56). Rujukan baru: baca bunyi ayat (2) di salinan resmi UU 1/2024. "Menyebarkan tautan" di naskah adalah penerapan. Pidana di Pasal 45 ayat (3) hanya latar. |

### Dokumen sumber

| Dokumen | Tautan |
|---|---|
| UUD Perubahan Ketiga | https://jdih.jabarprov.go.id/page/eksekusi_download/1/uud3-2006.pdf |
| UUD Perubahan Kedua | https://peraturan.go.id/files/UUD+1945+Perubahan+Kedua.pdf |
| UU 1/2022 | https://peraturan.go.id/files/uu1-2022bt.pdf · https://jdih.kemenkeu.go.id/dok/uu-1-tahun-2022/view |
| UU 24/2009 | https://peraturan.bpk.go.id/Details/38661/uu-no-24-tahun-2009 |
| UU 7/2011 | https://peraturan.bpk.go.id/Details/39182/uu-no-7-tahun-2011 · teks lengkap: https://jdih.kemenkeu.go.id/fulltext/2011/7TAHUN2011UU.htm |
| UU 17/2023 | https://peraturan.bpk.go.id/Details/258028/uu-no-17-tahun-2023 |
| UU 22/2009 | https://peraturan.bpk.go.id/Details/38654/uu-no-22-tahun-2009 · teks lengkap: https://jdih.kemenkeu.go.id/fullText/2009/22TAHUN2009UU.htm |
| UU 43/2007 | https://peraturan.go.id/files/uu43-2007.pdf · https://peraturan.bpk.go.id/Details/39968/uu-no-43-tahun-2007 |
| UU 24/2011 | teks lengkap: https://jdih.kemenkeu.go.id/fullText/2011/24TAHUN2011UU.htm |
| UU 8/1999 | https://peraturan.go.id/files/uu8-1999.pdf · teks lengkap: https://jdih.kemenkeu.go.id/fulltext/1999/8TAHUN~1999UU.htm |
| UU 17/2019 | https://peraturan.go.id/files/uu17-2019bt.pdf · https://peraturan.bpk.go.id/Details/122742/uu-no-17-tahun-2019 |
| UU 1/2024 | https://peraturan.bpk.go.id/Details/274494/uu-no-1-tahun-2024 · https://jdih.komdigi.go.id/index.php/produk_hukum/view/id/884/t/undangundang+nomor+1+tahun+2024 |

### RUU yang sedang dibahas

Daftar di `NASKAH-TAMBAHAN.md` tetap berlaku untuk rujukan lama. Pemeriksaan 14 Desember 2026, sebelum spesifikasi semai tambahan kedua, berdasarkan judul RUU di Prolegnas Prioritas 2027 yang ditetapkan DPR pada 8 Desember 2026:

| RUU | Rujukan atau naskah yang terkait |
|---|---|
| Perubahan ketiga atas UU 22/2009 tentang Lalu Lintas dan Angkutan Jalan | JR-50 dan JR-19 (K-47) |
| Perubahan atas UU 28/2014 tentang Hak Cipta | JR-28 (K-54) |
| Perubahan atas UU 24/2007 tentang Penanggulangan Bencana | JR-35 (K-51) |
| Perubahan atas UU 7/2017 tentang Pemilihan Umum | Bukan rujukan; tema K-53 (tata cara di TPS diatur peraturan KPU) |
| Pengelolaan Air Minum dan Sanitasi (RUU baru) | Bukan perubahan UU 17/2019; tema K-55 |

RUU perubahan UU Perlindungan Konsumen (JR-54, juga JR-31) sudah dicatat sejak Plan, tetapi judulnya tidak terlihat di daftar Prolegnas Prioritas 2027 yang terbaca. Rujukan lain (UUD, UU 1/2022, UU 24/2009, UU 7/2011, UU 17/2023, UU 43/2007, UU 24/2011, UU 17/2019, dan UU 1/2024) tidak cocok dengan judul RUU di daftar itu. Bila salah satu RUU di atas disahkan sebelum semai produksi, rujukannya ditinjau ulang.

## Tangkapan layar pratinjau

Diambil Sesi B dari halaman pratinjau sungguhan (`?pratinjau=1`, sama dengan bingkai pratinjau penyunting konsol): K-41 sampai K-46 pada 13 Desember 2026 di salinan kerja `main` commit `4523af8`, K-47 sampai K-50 pada 14 Desember 2026 di commit `a64977b`, K-51 sampai K-54 pada 14 Desember 2026 di commit `d310e22`, dan K-55 sampai K-56 pada 14 Desember 2026 di commit `52c53ba` (semuanya dengan kode permainan JS-27d), dengan Chromium, gerak dikurangi, dan isi setiap naskah dikirim seperti konsol mengirimnya (bentuk "lembar"). Ukuran: HP 915 × 356 piksel layar, yang sama dengan dunia 610 × 343 (seperti uji JS-27), dengan sentuhan; dan laptop 1280 × 720. Gambar ada di folder [`pratinjau/`](pratinjau/).

| Kode | HP 610 × 343: pilihan | HP 610 × 343: umpan balik jawaban benar | Laptop 1280 × 720: dialog Langkah 1 | Gulir tampilan pilihan di HP |
|---|---|---|---|---|
| K-41 | [gambar](pratinjau/K-41-hp-pilihan-610x343.png) | [gambar](pratinjau/K-41-hp-umpan-610x343.png) | [gambar](pratinjau/K-41-laptop-1280x720.png) | 0 px |
| K-42 | [gambar](pratinjau/K-42-hp-pilihan-610x343.png) | [gambar](pratinjau/K-42-hp-umpan-610x343.png) | [gambar](pratinjau/K-42-laptop-1280x720.png) | 0 px |
| K-43 | [gambar](pratinjau/K-43-hp-pilihan-610x343.png) | [gambar](pratinjau/K-43-hp-umpan-610x343.png) | [gambar](pratinjau/K-43-laptop-1280x720.png) | 0 px |
| K-44 | [gambar](pratinjau/K-44-hp-pilihan-610x343.png) | [gambar](pratinjau/K-44-hp-umpan-610x343.png) | [gambar](pratinjau/K-44-laptop-1280x720.png) | 0 px |
| K-45 | [gambar](pratinjau/K-45-hp-pilihan-610x343.png) | [gambar](pratinjau/K-45-hp-umpan-610x343.png) | [gambar](pratinjau/K-45-laptop-1280x720.png) | 0 px |
| K-46 | [gambar](pratinjau/K-46-hp-pilihan-610x343.png) | [gambar](pratinjau/K-46-hp-umpan-610x343.png) | [gambar](pratinjau/K-46-laptop-1280x720.png) | 0 px |
| K-47 | [gambar](pratinjau/K-47-hp-pilihan-610x343.png) | [gambar](pratinjau/K-47-hp-umpan-610x343.png) | [gambar](pratinjau/K-47-laptop-1280x720.png) | 0 px |
| K-48 | [gambar](pratinjau/K-48-hp-pilihan-610x343.png) | [gambar](pratinjau/K-48-hp-umpan-610x343.png) | [gambar](pratinjau/K-48-laptop-1280x720.png) | 0 px |
| K-49 | [gambar](pratinjau/K-49-hp-pilihan-610x343.png) | [gambar](pratinjau/K-49-hp-umpan-610x343.png) | [gambar](pratinjau/K-49-laptop-1280x720.png) | 0 px |
| K-50 | [gambar](pratinjau/K-50-hp-pilihan-610x343.png) | [gambar](pratinjau/K-50-hp-umpan-610x343.png) | [gambar](pratinjau/K-50-laptop-1280x720.png) | 0 px |
| K-51 | [gambar](pratinjau/K-51-hp-pilihan-610x343.png) | [gambar](pratinjau/K-51-hp-umpan-610x343.png) | [gambar](pratinjau/K-51-laptop-1280x720.png) | 0 px |
| K-52 | [gambar](pratinjau/K-52-hp-pilihan-610x343.png) | [gambar](pratinjau/K-52-hp-umpan-610x343.png) | [gambar](pratinjau/K-52-laptop-1280x720.png) | 0 px |
| K-53 | [gambar](pratinjau/K-53-hp-pilihan-610x343.png) | [gambar](pratinjau/K-53-hp-umpan-610x343.png) | [gambar](pratinjau/K-53-laptop-1280x720.png) | 0 px |
| K-54 | [gambar](pratinjau/K-54-hp-pilihan-610x343.png) | [gambar](pratinjau/K-54-hp-umpan-610x343.png) | [gambar](pratinjau/K-54-laptop-1280x720.png) | 0 px |
| K-55 | [gambar](pratinjau/K-55-hp-pilihan-610x343.png) | [gambar](pratinjau/K-55-hp-umpan-610x343.png) | [gambar](pratinjau/K-55-laptop-1280x720.png) | 0 px |
| K-56 | [gambar](pratinjau/K-56-hp-pilihan-610x343.png) | [gambar](pratinjau/K-56-hp-umpan-610x343.png) | [gambar](pratinjau/K-56-laptop-1280x720.png) | 0 px |

Kelompokkan di HP menampilkan satu pernyataan sekaligus; gambar pernyataan kedua sesudah pernyataan pertama dikelompokkan: [K-47](pratinjau/K-47-hp-pernyataan2-610x343.png) dan [K-49](pratinjau/K-49-hp-pernyataan2-610x343.png). Umpan balik Kelompokkan di HP menampilkan kunci per huruf ("Benar: Hak") dan satu kalimat umpan balik pernyataan (di gambar, milik pernyataan A). Di laptop, bingkai fokus kuning tombol kelompok pertama sedikit menutupi bagian bawah teks pernyataan A (terlihat di gambar laptop K-47 dan K-49); ini tampilan kode permainan, bukan isi naskah, dan dicatat sebagai temuan di `../STATUS.md`.

Urutkan dan Pasangkan juga punya gambar HP sesudah dua langkah diberi nomor atau dua butir dipasangkan: [K-51](pratinjau/K-51-hp-proses-610x343.png), [K-52](pratinjau/K-52-hp-proses-610x343.png), [K-53](pratinjau/K-53-hp-proses-610x343.png), dan [K-54](pratinjau/K-54-hp-proses-610x343.png). Susun kata punya gambar HP sesudah tiga kepingan ditempatkan: [K-55](pratinjau/K-55-hp-proses-610x343.png) dan [K-56](pratinjau/K-56-hp-proses-610x343.png). Pratinjau menampilkan langkah Urutkan dan butir kanan Pasangkan dengan urutan tetap 2-4-1-3 (Catatan Build JS-27c butir 12). Pasangkan di HP tidak bergulir, berbeda dengan isi terpanjang di uji JS-27c (Temuan 1, 54 px), karena butir di naskah ini lebih pendek.

Di keenam belas naskah, tombol "Kunci jawaban" terlihat tanpa digulir, dan umpan balik serta dialog laptop juga tidak bergulir. Pratinjau tidak menampilkan baris arahan yang muncul saat siswa pertama kali bertemu sebuah bentuk dalam ronde (JS-27, P-20); menurut Plan JS-27, baris itu bisa menambah gulir sekitar 25 px di HP terkecil.
