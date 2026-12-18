// Teks dialog "Cara bermain" (spesifikasi JS-28 Tambahan T-1, P-T30; D-22 a). Berkas sendiri agar hanya ikut potongan
// dinamis CaraBermain, bukan bundel utama layar pemain (D-21 a; Catatan Build T-1).
export const TEKS_CARA = {
  judul: "Cara bermain",
  wilayah: "Isi cara bermain",
  tujuanJudul: "Tujuan",
  tujuan: "Jelajahi kampung dan cari penanda kejadian. Di setiap kejadian, kenali hak dan kewajiban yang terlibat, lalu pilih tindakan yang paling adil.",
  kontrolJudul: "Kontrol",
  hpJudul: "Di HP",
  hpKet: "(posisi mendatar)",
  hp: [
    { kunci: "Jempol kiri", isi: "Sentuh separuh kiri layar lalu geser untuk berjalan." },
    { kunci: "Jempol kanan", isi: "Ketuk Periksa dan tombol skill." },
  ],
  laptopJudul: "Di laptop",
  laptop: [
    { tombol: ["W", "A", "S", "D"], dibaca: "W, A, S, D", isi: "Berjalan (atau tombol panah)" },
    { tombol: ["E"], dibaca: "E", isi: "Periksa (atau Enter)" },
    { tombol: ["1", "5"], dibaca: "1 sampai 5", isi: "Skill" },
    { tombol: ["M"], dibaca: "M", isi: "Suara" },
    { tombol: ["Esc"], dibaca: "Escape", isi: "Menu" },
  ],
  periksaJudul: "Periksa",
  periksa: "Dekati penanda kejadian sampai tombol Periksa menyala kuning, lalu ketuk Periksa.",
  langkahJudul: "Dua langkah menjawab",
  langkah: [
    "Langkah 1: tunjukkan hak atau kewajiban yang terlibat. Bentuknya berganti-ganti, misalnya memilih, mengelompokkan, atau menyusun kata.",
    "Langkah 2: pilih tindakanmu, lalu baca kartu dampaknya.",
  ],
  langkahKunci: "Setiap langkah baru dihitung sesudah kamu mengetuk Kunci jawaban.",
  skillJudul: "Skill dan kotak bantuan",
  skill: "Lewati kotak di peta untuk mengisi skill: Lari cepat, Kompas kejadian, Petunjuk, Teropong, dan Angkot. Ketuk tombol skill untuk memakainya. Gurumu bisa mematikan sebagian skill.",
  petaJudul: "Peta",
  peta: "Ketuk peta kecil di kanan atas untuk membuka peta besar. Peta menunjukkan letakmu, halte, dan kejadian yang sudah terlihat.",
  modeJudul: "Latihan dan mode kompetitif",
  modeLatihan: "Latihan: bermain sendiri kapan saja, tanpa nama dan tanpa peringkat. Hasilnya tidak disimpan.",
  modeKompetitif: "Mode kompetitif: bermain bersama kelas di ruang yang dibuat gurumu. Masuk dengan kode ruang dari layar guru, dan skormu bisa tampil di papan 10 besar.",
  tutup: "Tutup",
} as const;
