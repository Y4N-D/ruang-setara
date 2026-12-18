// Semua teks yang tampil di Jejak Setara (Architecture bagian 17; spesifikasi JS-01, JS-03, JS-07, JS-08, JS-04, JS-11, dan JS-09).
// Teks konsol ada di teks-konsol.ts (TEKS_KONSOL, JS-04 P-51), yang tidak diimpor layar pemain.
// Kedua judul tab ditulis di index.html; nilainya di sini dipakai uji untuk memastikan keduanya sama.
// Teks dengan {n} atau {kode} diisi lewat isiTeks().
import type { KodeGalat } from "./inti/protokol";

export const TEKS = {
  judulTabPemain: "Jejak Setara",
  judulTabKonsol: "Konsol admin · Jejak Setara",
  judul: "Jejak Setara",
  serverMemeriksa: "Memeriksa server…",
  serverSiap: "Server siap",
  serverBelum: "Server belum tersambung",
  tandaSiap: "✓",
  tandaBelum: "!",
  // JS-28 T-1 (P-T2, P-T8; D-14 a, D-24 a): beranda.
  beranda: {
    pengantar: "Jelajahi kampung, periksa kejadian, dan pilih tindakan yang menghormati hak dan kewajiban.",
    latihan: "Mulai latihan",
    kompetitif: "Mode kompetitif",
    cara: "Cara bermain",
    tentang: "Tentang",
    neraca: "Kembali ke Neraca Warga",
    situsLain: "(situs lain)",
  },
  kode: {
    judul: "Mode kompetitif", // JS-28 T-1 (P-T27; D-18 a)
    kembali: "Kembali", // JS-28 T-1 (P-T27)
    label: "Kode ruang",
    petunjuk: "Ketik 5 huruf atau angka dari layar guru.",
    tombol: "Masuk",
    memeriksa: "Memeriksa kode…",
    galatFormat: "Kode berisi 5 huruf atau angka.",
    galatJaringan: "Tidak bisa menghubungi server. Periksa wifi atau data selulermu.",
    galatTerlaluSering: "Terlalu banyak percobaan. Tunggu sebentar.",
    masukUlang: "Masuk dengan kode dari guru", // JS-16b (P-13)
  },
  // JS-16b (P-13 sampai P-15): masuk lagi di HP baru dengan kode dari guru.
  masukUlang: {
    judul: "Masuk dengan kode dari guru",
    petunjuk: "Pakai ini bila kamu pindah HP. Minta kode 6 huruf atau angka dari gurumu.",
    labelRuang: "Kode ruang",
    labelKode: "Kode dari guru",
    tombol: "Masuk",
    kembali: "Kembali",
    galatFormat: "Kode dari guru berisi 6 huruf atau angka.",
    galatSalah: "Kode dari guru salah atau sudah tidak berlaku. Minta kode baru.",
    galatTerlaluSering: "Terlalu banyak percobaan. Minta kode baru dari gurumu, lalu coba lagi.",
    diganti: "Kamu sudah masuk dari perangkat lain. Lanjutkan bermain di perangkat itu.",
  },
  absen: {
    judul: "Nomor absen",
    label: "Nomor absenmu",
    petunjuk: "Isi nomor absen dari daftar kelas (1–50).",
    tombol: "Lanjut",
    galatRentang: "Nomor absen harus 1 sampai 50.",
    privasi: "Nomor absen dipakai gurumu untuk melihat hasilmu.", // JS-14 (P-17)
  },
  menghubungkan: "Menghubungkan ke ruang…",
  identitas: {
    judul: "Pilih nama dan avatar",
    kelompokNama: "Nama samaran",
    acak: "Acak ulang",
    kelompokAvatar: "Avatar",
    avatar: "Avatar {n}",
    gabung: "Gabung",
  },
  lobi: {
    judul: "Lobi",
    labelKode: "Kode ruang",
    jumlah: "{n} pemain di ruang",
    menunggu: "Menunggu guru memulai…",
    saran: "Jangan tutup tab ini.",
  },
  ronde: {
    bersiap: "Bersiap",
    berjalan: "Ronde berjalan",
    sisaWaktu: "Sisa waktu",
    dijeda: "Dijeda oleh guru",
    selesai: "Ronde selesai",
    selesaiIsi: "Tunggu arahan guru.",
    ditutup: "Ruang ditutup",
    ditutupIsi: "Terima kasih sudah bermain.",
    skorAkhir: "Skormu {skor}",
    peringkatAkhir: "Peringkat {n} dari {jumlah}",
    tanpaSkor: "Belum ada kejadian yang kamu jawab di ronde ini.",
  },
  menyambung: {
    judul: "Menyambung ulang…",
    lama: "Periksa wifi atau data selulermu.",
  },
  // JS-07: dunia, bilah atas, dan peta (spesifikasi JS-07, bagian "Teks yang tampil").
  dunia: {
    label: "Dunia permainan. Gerakkan avatar dengan W, A, S, D atau tombol panah.",
    layarPenuh: "Layar penuh",
    putarHp: "Putar HP ke posisi mendatar",
    duaMenit: "Dua menit lagi",
    satuMenit: "Satu menit lagi", // JS-25 (P-6)
    jamCerita: "Jam cerita {jam}",
    sisaWaktu: "Sisa waktu {waktu}",
    masa: { pagi: "Pagi", siang: "Siang", sore: "Sore" },
    fps: "{fps} fps · p95 ≤ {kelompok} ms",
  },
  peta: {
    bukaBesar: "Buka peta besar",
    judul: "Peta kampung",
    tutup: "Tutup peta",
    kamuDiSini: "Kamu di sini",
    halte: "Halte",
    ringkasanKejadian: "Kejadian terlihat {n}, selesai {m}.",
    // JS-18 (P-21): mode "Pilih halte tujuan".
    judulHalte: "Pilih halte tujuan",
    batal: "Batal",
    dariHalte: "Kamu di Halte {n}.",
    halteNomor: "Halte {n}",
    halteTujuan: "Halte {n}, {zona}",
  },
  tombol: { kembali: "Kembali", muatUlang: "Muat ulang" },
  // JS-08: kejadian, dialog dua langkah, kartu dampak, dan skor (spesifikasi JS-08, bagian "Teks yang tampil").
  kejadian: {
    periksa: "Periksa",
    periksaLabel: "Periksa kejadian",
    periksaJauh: "Periksa. Dekati penanda kejadian dulu.",
  },
  dialog: {
    langkah: "Langkah {n} dari 2",
    tutup: "Tutup",
    kunci: "Kunci jawaban",
    lihatPilihan: "Lihat pilihan",
    situasi: "Situasi",
    lanjutLangkah2: "Lanjut ke Langkah 2",
    lanjutMenjelajah: "Lanjut menjelajah",
    jawabanTepat: "Jawaban tepat",
    pilihanmu: "Pilihanmu",
    tepat: "Tepat",
    belumTepat: "Belum tepat",
    poin: "+{poin}",
    // JS-27 (P-20): chip dan arahan bentuk Langkah 1 baru (JS-27a sampai JS-27c).
    langkahBentuk: "Langkah {n} dari 2 · {bentuk}",
    bentuk: { dua: "Dua pilihan", kalimat: "Pilih kalimat", beberapa: "Pilih beberapa", kelompok: "Kelompokkan", urut: "Urutkan", pasang: "Pasangkan", susun: "Susun kata" },
    arahan: {
      dua: "Pilih satu dari dua pilihan, lalu kunci jawaban.",
      kalimat: "Ketuk kalimat dari situasi yang menjawab pertanyaan, lalu kunci jawaban.",
      beberapa: "Pilih semua yang benar, bisa lebih dari satu, lalu kunci jawaban.",
      kelompok: "Pilih kelompok untuk setiap pernyataan, lalu kunci jawaban.",
      urut: "Ketuk langkah sesuai urutan. Ketuk lagi untuk melepas nomornya.",
      pasang: "Ketuk butir kiri, lalu pasangannya di kanan. Satu butir kanan tidak berpasangan.",
      susun: "Ketuk kepingan sesuai urutan kalimat. Ketuk lagi untuk mengembalikannya.",
    },
    // JS-27b (P-25, P-29 sampai P-31): Kelompokkan, butir dari Petunjuk, skor sebagian, dan status butir.
    sebagianBenar: "Sebagian benar",
    pernyataanKe: "Pernyataan {i} dari 4",
    penanda: "{i} · {label}",
    dariPetunjuk: "dari Petunjuk",
    // JS-27c (P-26, P-27, P-31): Urutkan dan Pasangkan.
    belumBernomor: "belum bernomor",
    nomor: "nomor {n}",
    berpasangan: "berpasangan dengan {nomor}",
    belumBerpasangan: "belum berpasangan",
    keKanan: "→ {nomor}",
    keKiri: "{huruf} ←",
    urutanTepat: "Urutan yang tepat",
    // JS-27d (P-31, P-36): Susun kata.
    susunanmu: "Susunanmu: {kalimat}",
    susunanTepat: "Susunan yang tepat: {kalimat}",
    status: {
      benarDipilih: "Benar, kamu pilih",
      benarTerlewat: "Benar, terlewat",
      keliruDipilih: "Keliru, kamu pilih",
      keliruDilewati: "Keliru, kamu lewati",
      kelompokBenar: "Benar: {label}",
      kelompokSeharusnya: "Seharusnya {label}",
      urutSama: "Sama denganmu",
      urutKamu: "Kamu: ke-{n}",
      pasangBenar: "{huruf} dengan {nomor}: benar",
      pasangSeharusnya: "{huruf} dengan {nomor}: seharusnya {tepat}",
    },
  },
  kartu: {
    tingkat: { tepat: "Tepat", kurang: "Kurang tepat", berisiko: "Berisiko" },
    terjadi: "Yang terjadi",
    hak: "Hak yang terdampak",
    kewajiban: "Kewajiban terkait",
    pilihanTepat: "Pilihan yang tepat",
    rujukan: "Rujukan",
    rujukanUji: "Rujukan di ruang uji belum tentu sudah diverifikasi Peninjau.",
  },
  skor: {
    label: "Skor {skor}, peringkat {n}",
    labelTanpaPeringkat: "Skor {skor}, belum ada peringkat",
  },
  // JS-11 (P-4 sampai P-8): layar rekap pribadi dan refleksi (D-1 a: Pasangan 1 naskah/refleksi.md).
  rekap: {
    keRefleksi: "Langsung ke refleksi",
    judul: "Kejadian yang kamu jawab ({n})",
    poin: "{poin} poin",
    langkah: "Langkah {n}",
    belumDijawab: "Belum dijawab",
    kamu: "Kamu: {teks}", // JS-27c (P-36): Pasangkan
    urutanTepat: "Urutan yang tepat", // JS-27c (P-36): Urutkan
    refleksiJudul: "Refleksi",
    refleksiPengantar: "Salin dan lengkapi kalimat ini di buku catatanmu.",
    refleksiHak: "Satu hak yang kupelajari hari ini adalah hak … untuk …",
    refleksiKewajiban: "Satu kewajiban yang akan kujalankan minggu ini adalah …",
    pitaMenyambung: "Menyambung ulang… Rekapmu tetap bisa dibaca.",
    pitaDitutup: "Ruang sudah ditutup. Rekapmu tetap tampil sampai halaman ini ditutup.",
    pitaBerhenti: "Sambungan ke ruang berhenti. Rekapmu tetap tampil sampai halaman ini ditutup.",
  },
  pengumuman: {
    lobi: "Kamu sudah masuk lobi.",
    mulai: "Ronde dimulai.",
    jeda: "Ronde dijeda.",
    lanjut: "Ronde dilanjutkan.",
    selesai: "Ronde selesai.",
    menyambung: "Menyambung ulang.",
    tersambung: "Tersambung kembali.",
    terlihat: "Kejadian baru terlihat.",
    dekat: "Kejadian di dekatmu. Tekan E atau tombol Periksa.",
    langkah1Tepat: "Langkah 1 tepat. Tambah 40 poin.",
    langkah1Belum: "Langkah 1 belum tepat.",
    langkah1Sebagian: "Langkah 1 sebagian benar. Tambah {poin} poin.", // JS-27 (P-32)
    kartu: "Kartu dampak: {tingkat}.",
    tambahPoin: "Tambah {poin} poin.",
  },
  galat: {
    RUANG_TIDAK_ADA: "Kode ruang tidak ditemukan. Periksa lagi kodenya.",
    RUANG_PENUH: "Ruang sudah penuh. Beri tahu gurumu.",
    RUANG_TERKUNCI: "Ruang sudah dikunci guru.",
    TERLAMBAT: "Ronde sudah berjalan terlalu lama untuk bergabung.",
    NAMA_DIPAKAI: "Nama itu baru saja dipakai pemain lain. Pilih nama lain.",
    VERSI_BERBEDA: "Ada pembaruan. Muat ulang halaman.",
    TERLALU_CEPAT: "Pesan terlalu cepat.",
    DIKELUARKAN: "Kamu dikeluarkan dari ruang oleh guru.",
    BUKAN_JANGKAUAN: "Terlalu jauh dari kejadian.",
    NOMOR_ABSEN_DIPAKAI: "Nomor absen ini sudah dipakai di ruang ini. Periksa lagi nomormu.",
    NAMA_DITOLAK: "Nama itu tidak bisa dipakai. Coba nama lain.", // JS-14 (P-42)
    KODE_MASUK_ULANG_SALAH: "Kode dari guru salah atau sudah tidak berlaku. Minta kode baru.", // JS-16b (P-14)
  } satisfies Record<KodeGalat, string>,
  api: {
    KUNCI_SALAH: "Kunci ruang coba tidak cocok.",
    PENGATURAN_SALAH: "Pengaturan ruang tidak sah.",
    PENGATURAN_ABSEN: "Mode nomor absen hanya untuk ruang sampai 50 pemain.",
    KODE_HABIS: "Gagal membuat kode ruang. Coba lagi.",
    RUANG_GAGAL: "Ruang gagal dibuat. Coba lagi.",
    PERLU_WEBSOCKET: "Alamat ini hanya untuk sambungan permainan.",
    ASAL_DITOLAK: "Permintaan ditolak.",
    PESAN_SALAH: "Pesan tidak sah.",
    TERLALU_SERING: "Terlalu banyak percobaan. Tunggu sebentar.",
    RUANG_TIDAK_ADA: "Kode ruang tidak ditemukan. Periksa lagi kodenya.",
    LAYANAN_BERHENTI: "Layanan sedang dihentikan sementara. Coba lagi nanti.",
  },
  // JS-28 (bagian "Teks yang tampil (final)"): galat latihan sendiri untuk pemain; dipakai server sejak JS-28a, layar
  // latihan menyusul di JS-28b.
  // JS-28b (bagian "Teks yang tampil (final)") dan T-1 (P-T22 sampai P-T24).
  latihan: {
    judul: "Latihan sendiri",
    galatFormat: "Kode latihan berisi 6 huruf atau angka.",
    menghubungkan: "Menghubungkan ke latihan…",
    skor: "Skor {skor}",
    menuJeda: "Jeda latihan",
    menuAkhiri: "Akhiri latihan",
    akhiriJudul: "Akhiri latihan?",
    akhiriIsi: "Kejadian yang belum kamu jawab tidak dihitung. Rekap langsung tampil.",
    akhiriYa: "Akhiri latihan",
    akhiriTidak: "Lanjut berlatih",
    jedaJudul: "Latihan dijeda",
    jedaPemain: "Jam latihan berhenti.",
    jedaPutus: "Latihan dijeda karena sambungan terputus.",
    jedaSisa: "Sisa waktu jeda {waktu}",
    jedaHabisKet: "Bila waktu jeda habis, latihan berakhir dan rekap tampil.",
    lanjutkan: "Lanjutkan",
    // T-1 (P-T22, P-T23; D-24 a)
    menyiapkan: "Menyiapkan latihan…",
    umumMati: "Latihan tanpa kode sedang tidak tersedia. Pakai kode latihan dari gurumu.",
    galat: {
      LATIHAN_TIDAK_ADA: "Kode latihan tidak ditemukan atau sudah tidak berlaku. Tanyakan kepada gurumu.",
      LATIHAN_BELUM_SIAP: "Latihan ini belum bisa dipakai. Beri tahu gurumu.",
      LATIHAN_KODE_PENUH: "Kode latihan ini sudah mencapai batas hari ini. Coba lagi besok.",
      LATIHAN_PENUH: "Latihan sedang penuh hari ini. Coba lagi besok.",
      LATIHAN_SIBUK: "Sedang banyak yang berlatih. Coba lagi beberapa menit lagi.",
      LATIHAN_MATI: "Latihan sendiri sedang tidak tersedia. Coba lagi nanti.",
      LATIHAN_GAGAL: "Latihan gagal dimulai. Coba lagi.",
      LATIHAN_BERAKHIR: "Latihan ini sudah berakhir.",
      LATIHAN_UMUM_MATI: "Latihan tanpa kode sedang tidak tersedia. Pakai kode latihan dari gurumu.", // T-1
      LATIHAN_UMUM_PENUH: "Latihan tanpa kode sudah penuh hari ini. Coba lagi besok, atau pakai kode latihan dari gurumu.", // T-1
    },
  },
  // JS-28 (P-75): panel Privasi selama latihan; T-1 (P-T29) mengubah "Untuk apa".
  privasiLatihan: {
    disimpan: "Tidak ada. Nama, skor, dan jawabanmu tidak disimpan.",
    untuk: "Rekap untukmu sendiri. Gurumu atau admin hanya melihat berapa kali latihan dipakai.",
    melihat: "Hanya kamu, di layar ini.",
    lama: "Rekap hilang saat halaman ditutup.",
    tidak: "Foto, lokasi, obrolan, dan alamat IP. Nama lengkap juga tidak diminta.",
  },
  // JS-22 (P-8 sampai P-10): layar berhenti di HP pemain.
  berhenti: {
    layananJudul: "Layanan berhenti sementara",
    layananIsi: "Guru atau admin sedang menghentikan layanan. Coba lagi nanti.",
    putusJudul: "Sambungan terputus terlalu lama",
    putusIsi: "Periksa internet HP, lalu ketuk Coba lagi.",
    cobaLagi: "Coba lagi",
  },
  // JS-09 (spesifikasi JS-09, bagian "Teks yang tampil (final)"): tombol skill, pita, pengumuman, dan Petunjuk di dialog.
  skill: {
    lari: "Lari cepat",
    kompas: "Kompas kejadian",
    petunjuk: "Petunjuk",
    kompasPendek: "Kompas",
    kelompok: "Skill",
    tombol: "{skill}, {n} muatan",
    tombolAktif: "{skill}, {n} muatan, sedang aktif",
    pita: "+1 {skill}",
    semuaSelesai: "Semua kejadian sudah selesai.",
    diLangkah1: "Petunjuk dipakai di Langkah 1.",
    cariLari: "Cari kotak sepatu.",
    cariKompas: "Cari kotak kompas.",
    cariPetunjuk: "Cari kotak buku.",
    penuh: "{skill} sudah penuh.",
    dapat: "Dapat satu muatan {skill}.",
    aktif: "{skill} aktif selama {n} detik.",
    selesai: "{skill} selesai.",
    tombolDialog: "Petunjuk ({n})",
    dipakai: "Petunjuk dipakai",
    dicoret: "dicoret Petunjuk",
    umumPetunjuk: "Petunjuk: {kalimat} Satu pilihan dicoret.",
    umumPetunjukSaja: "Petunjuk: {kalimat}", // JS-27 (P-29, P-32): Petunjuk tanpa coretan (Dua pilihan)
    jumlahBenar: "Ada {n} jawaban benar.", // JS-27 (P-29): Pilih beberapa
    umumPetunjukJumlah: "Petunjuk: {kalimat} Ada {n} jawaban benar.",
    umumPetunjukTetap: "Petunjuk: {kalimat} Satu jawaban sudah ditempatkan.",
    // JS-18 (spesifikasi JS-18, bagian "Teks yang tampil (final)"): Teropong dan Angkot.
    teropong: "Teropong",
    angkot: "Angkot",
    cariTeropong: "Cari kotak teropong.",
    cariAngkot: "Cari kotak karcis.",
    keHalte: "Naik angkot dari halte.",
    tombolHalte: "{skill}, {n} muatan, di halte",
    tiba: "Tiba di Halte {n}.",
  },
  // JS-12 (P-12): mode pratinjau untuk penyunting konsol.
  // JS-14 (spesifikasi JS-14, bagian "Teks yang tampil (final)"): Menu, suara, Pengaturan, Privasi, Tentang, dan nama.
  menu: { tombol: "Menu", label: "Buka menu pengaturan" },
  suara: {
    labelNyala: "Suara nyala. Tekan untuk mematikan.",
    labelMati: "Suara mati. Tekan untuk menyalakan.",
    umumNyala: "Suara dinyalakan.",
    umumMati: "Suara dimatikan.",
  },
  pengaturan: {
    judul: "Pengaturan",
    suara: "Suara",
    gerak: "Kurangi gerak",
    ketik: "Teks muncul per huruf",
    label: "Ukuran label nama",
    gerakIkut: "Awalnya mengikuti pengaturan perangkatmu.",
    ketikKet: "Ketuk teksnya untuk menampilkan semuanya.",
    mati: "Mati",
    nyala: "Nyala",
    biasa: "Biasa",
    besar: "Besar",
    privasi: "Privasi",
    tentang: "Tentang",
    tutup: "Tutup",
  },
  privasi: {
    singkat: "Jejak Setara tidak meminta nama lengkap, foto, atau lokasimu.",
    tombol: "Privasi",
    judul: "Privasi",
    disimpanJudul: "Yang disimpan",
    disimpan: "Nama pemain, avatar, jawaban, dan skormu. Nomor absen juga, bila gurumu memintanya.",
    untukJudul: "Untuk apa",
    untuk: "Rekap untukmu, hasil kelas untuk gurumu, dan statistik soal tanpa nama.",
    melihatJudul: "Siapa yang melihat",
    melihat: "Gurumu dan admin Jejak Setara. Teman melihat nama pemain dan avatarmu, juga skormu bila kamu masuk 10 besar di layar kelas.",
    lamaJudul: "Berapa lama",
    lama: "Paling lama 12 bulan, lalu dihapus otomatis.",
    tidakJudul: "Yang tidak disimpan",
    tidak: "Foto, lokasi, obrolan, dan alamat IP. Nama lengkap juga tidak diminta, jadi jangan menuliskannya.",
    perangkatJudul: "Di perangkat ini",
    perangkat: "Hanya tanda masuk dan pengaturan di tab ini. Keduanya hilang saat tab ditutup.",
  },
  // JS-14, diperluas JS-28 T-1 (P-T31; D-23 a).
  tentang: {
    judul: "Tentang",
    wilayah: "Isi tentang",
    tujuanJudul: "Tujuan",
    tujuan:
      "Jejak Setara melatih siswa mengenali hak dan kewajiban warga negara dalam kejadian sehari-hari, lalu memilih tindakan yang adil. Permainan ini bagian dari Ruang Setara untuk Pendidikan Pancasila kelas IX.",
    privasiJudul: "Privasi",
    privasi:
      "Jejak Setara tidak meminta nama lengkap, foto, atau lokasimu. Latihan tidak menyimpan nama, skor, atau jawaban. Di mode kompetitif, nama pemain, avatar, jawaban, dan skormu disimpan untuk gurumu paling lama 12 bulan.",
    versiJudul: "Versi",
    versi: "Versi {versi}",
    kreditJudul: "Kredit",
    tombolPrivasi: "Privasi",
    tutup: "Tutup",
    kreditAset: "Aset visual digambar dengan kode oleh Claude (Anthropic) berdasarkan arahan dan persetujuan YAN.",
    kreditSuara: "Efek suara dibuat dengan kode oleh Claude (Anthropic) berdasarkan arahan dan persetujuan YAN.",
    kreditHuruf: "Huruf VT323, SIL Open Font License 1.1.",
  },
  namaBebas: {
    label: "Nama pemain",
    hitung: "{n}/14",
    pesan: "Jangan memakai nama lengkap. Nama ini tampil di layar kelas.",
    samaran: "Pakai nama samaran",
    galatBentuk: "Nama berisi 3–14 huruf, angka, atau spasi.",
  },
  namaDiganti: "Gurumu mengganti namamu menjadi {nama}.",
  ketik: { label: "Situasi. Ketuk untuk menampilkan semuanya." },
  pratinjau: {
    pita: "Pratinjau. Di ronde, urutan pilihan diacak untuk setiap pemain.",
    pitaTetap: "Pratinjau. Di ronde, urutan pilihan sama dengan di sini.", // JS-27 T-1: Dua pilihan dan Pilih kalimat
    menunggu: "Menunggu isi kejadian…",
  },
} as const;

/** Mengisi {nama} di dalam teks, misalnya isiTeks(TEKS.lobi.jumlah, { n: 3 }). */
export function isiTeks(teks: string, nilai: Record<string, string | number>): string {
  return teks.replace(/\{(\w+)\}/g, (asli, kunci: string) => (kunci in nilai ? String(nilai[kunci]) : asli));
}

/**
 * JS-27b (P-31, P-36): status satu butir Langkah 1 dengan kata, dipakai dialog, rekap, dan rincian konsol. Pilih
 * beberapa: `benar` = pilihan itu kunci, `dipilih` = dipilih pemain. Kelompokkan: `benar` = kelompok pemain sama dengan
 * kelompok benar, `label` = label kelompok benar.
 */
export function teksStatusButir(bentuk: string | undefined, benar: boolean, dipilih: boolean, label = ""): string {
  const s = TEKS.dialog.status;
  if (bentuk === "kelompok") return isiTeks(benar ? s.kelompokBenar : s.kelompokSeharusnya, { label });
  return benar ? (dipilih ? s.benarDipilih : s.benarTerlewat) : dipilih ? s.keliruDipilih : s.keliruDilewati;
}

/**
 * JS-27b (P-36, P-51): satu baris rekap atau rincian pemain dari `baris1`. JS-27c: Urutkan "{n}. {teks}: Sama denganmu"
 * menurut urutan benar; Pasangkan "{teks} → {pasangan benar}", ditambah "Kamu: {teks}" bila pemain memilih butir lain.
 */
export function teksBaris1(bentuk: string | undefined, x: { teks: string; benar: boolean; kamu: string | null; tepat: string | null }): string {
  if (bentuk === "urut") return `${x.tepat ?? ""}. ${x.teks}: ${teksStatusUrut(x.kamu ?? "", x.tepat ?? "")}`;
  if (bentuk === "susun") return isiTeks(x.kamu !== null ? TEKS.dialog.susunanmu : TEKS.dialog.susunanTepat, { kalimat: x.teks }); // JS-27d
  if (bentuk === "pasang") return `${x.teks} → ${x.tepat ?? ""}${x.benar ? "" : `. ${isiTeks(TEKS.rekap.kamu, { teks: x.kamu ?? "–" })}`}`;
  return `${x.teks}: ${bentuk === "kelompok" ? teksStatusButir("kelompok", x.benar, false, x.tepat ?? "") : teksStatusButir(bentuk, x.benar, x.kamu !== null)}`;
}

/** JS-27c (P-31, P-36): status satu langkah Urutkan; `kamu` dan `tepat` nomor pemain dan nomor benar. */
export function teksStatusUrut(kamu: string, tepat: string): string {
  return kamu === tepat ? TEKS.dialog.status.urutSama : isiTeks(TEKS.dialog.status.urutKamu, { n: kamu || "–" });
}

/** JS-27c (P-31): status satu butir kiri Pasangkan dengan huruf dan nomor yang dilihat pemain. */
export function teksStatusPasang(huruf: string, nomor: string, tepat: string): string {
  return isiTeks(nomor === tepat ? TEKS.dialog.status.pasangBenar : TEKS.dialog.status.pasangSeharusnya, { huruf, nomor: nomor || "–", tepat });
}
