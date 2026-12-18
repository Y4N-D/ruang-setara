// Versi protokol bersama klien dan server (Architecture JA-07), dipisah agar halaman yang hanya butuh
// angka ini (konsol, penanda server) tidak ikut membawa zod dan skema protokol (JS-03).
// Versi 2 sejak JS-08 (P-64): `kejadian_terlihat` membawa `setTokoh`, dan butir `dunia` membawa unsur keenam `dialog`.
// Versi 3 sejak JS-14 (P-58): mode nama ruang, `nama_baru`, `mode_nama`, `NAMA_DITOLAK`, dan ganti nama dari layar kelas.
// Versi 4 sejak JS-15 (P-30): `ping` membawa `rttMs` pilihan, waktu pulang-pergi terakhir yang diukur HP.
// Versi 5 sejak JS-16b (P-16): `halo` membawa `kodeMasukUlang` pilihan dan galat `KODE_MASUK_ULANG_SALAH`.
// Versi 6 sejak JS-18 (P-40): `pakai_skill` membawa `halteId` pilihan untuk Angkot.
export const PROTOKOL_VERSI = 6;
// Tambahan protokol (JS-25, P-8): naik bila pesan yang sudah ada mendapat nilai baru yang tidak dikenal kode lama, tetapi
// kode lama tetap sah untuk ruang yang tidak memakai nilai itu. Tambahan 1 sejak JS-25: `durasiMenit` 5 di
// `selamat_datang` dan `info_kelas`. Layar pemain menyambung dengan `?tambahan=1`, dan `/api/sehat` memuat angka ini.
// Tambahan 2 sejak JS-27 (P-44): bentuk Langkah 1 baru di `kejadian_terbuka`, `petunjuk`, `hasil_1`, dan `selesai`.
// Ruang yang memuat bentuk baru memerlukan tambahan 2; layar pemain menyambung dengan `?tambahan=2`.
// Tambahan 3 sejak JS-28: rute latihan, pesan `latihan`, dan isian latihan di `selamat_datang`, `status_ruang`, dan
// `selesai`. Hanya ruang latihan yang memerlukan tambahan 3; layar pemain menyambung dengan `?tambahan=3`.
export const PROTOKOL_TAMBAHAN = 3;
// JS-28 T-1 (P-T31): versi rilis yang tampil di panel Tentang; dinaikkan di setiap catatan rilis `rilis/vX.Y.md`.
export const VERSI_RILIS = "1.4.1";
