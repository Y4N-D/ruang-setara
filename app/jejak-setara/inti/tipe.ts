// Tipe bersama Jejak Setara untuk klien dan server (Architecture 5.1 dan 11.1; spesifikasi JS-02).
// Berkas ini hanya berisi tipe, tanpa nilai. Satuan: posisi pemain dalam piksel logis,
// koordinat peta dalam ubin (16 piksel logis), waktu dalam milidetik jam server.

export type ZonaId = "z1" | "z2" | "z3" | "z4" | "z5" | "z6" | "z7" | "z8";
export type Masa = "pagi" | "siang" | "sore";
export type Tingkat = "tepat" | "kurang" | "berisiko";
export type SkillId = "lari" | "kompas" | "petunjuk" | "teropong" | "angkot";
export type Arah = "bawah" | "atas" | "kanan" | "kiri";
export type StatusRuang = "lobi" | "hitung_mundur" | "main" | "jeda" | "selesai" | "pembahasan" | "ditutup";

export interface Opsi1 {
  id: string;
  teks: string;
  benar: boolean;
  umpanBalik: string;
  /** JS-27b: tidak pernah ada di luar Kelompokkan; agar `opsi.find((o) => o.kelompok === k)` terbaca untuk semua bentuk. */
  kelompok?: undefined;
  /** JS-27c: tidak pernah ada di luar Pasangkan. */
  pasangan?: undefined;
}

export interface Opsi2 {
  id: string;
  teks: string;
  tingkat: Tingkat;
  terjadi: string;
}

/**
 * Bentuk Langkah 1 (spesifikasi JS-27, P-1). "satu" (Pilih satu) tidak pernah ditulis di isi: kejadian tanpa isian
 * `bentuk` adalah Pilih satu. JS-27a membangun `dua` dan `kalimat`; bentuk lain menyusul di JS-27b sampai JS-27d.
 */
export type BentukLangkah1 = "satu" | "dua" | "kalimat" | "beberapa" | "kelompok" | "urut" | "pasang" | "susun";
/** Bentuk baru yang boleh ditulis di isi kejadian (JS-27a sampai JS-27d). */
export type BentukBaru = "dua" | "kalimat" | "beberapa" | "kelompok" | "urut" | "pasang" | "susun";

/** Pilih satu (P-2): tepat 4 pilihan berid 1a–1d, tepat satu benar; tanpa isian `bentuk`. */
export interface Langkah1Satu {
  bentuk?: undefined;
  pertanyaan: string;
  opsi: [Opsi1, Opsi1, Opsi1, Opsi1];
  petunjuk: string;
}
/** Dua pilihan (P-3): tepat 2 pilihan berid 1a–1b, tepat satu benar, urutan tetap. */
export interface Langkah1Dua {
  bentuk: "dua";
  pertanyaan: string;
  opsi: [Opsi1, Opsi1];
  petunjuk: string;
}
/** Pilih kalimat (P-4): ketiga kalimat situasi menurut urutan cerita (id 1a–1c, teks ≤ 160), tepat satu benar. */
export interface Langkah1Kalimat {
  bentuk: "kalimat";
  pertanyaan: string;
  opsi: [Opsi1, Opsi1, Opsi1];
  petunjuk: string;
}
/** Pilih beberapa (P-5): tepat 4 pilihan berid 1a–1d seperti Pilih satu, 2 atau 3 di antaranya benar. */
export interface Langkah1Beberapa {
  bentuk: "beberapa";
  pertanyaan: string;
  opsi: [Opsi1, Opsi1, Opsi1, Opsi1];
  petunjuk: string;
}
/** Pernyataan Kelompokkan (P-6): `kelompok` menunjuk label 0 atau 1; tanpa isian `benar`. */
export interface OpsiKelompok {
  id: string;
  teks: string;
  kelompok: 0 | 1;
  umpanBalik: string;
  /** Tidak pernah ada; agar `opsi.find((o) => o.benar)` tetap terbaca untuk semua bentuk. */
  benar?: undefined;
  pasangan?: undefined;
}
/** Kelompokkan (P-6): dua label berbeda dan tepat 4 pernyataan berid 1a–1d; setiap kelompok berisi sedikitnya satu. */
export interface Langkah1Kelompok {
  bentuk: "kelompok";
  pertanyaan: string;
  kelompok: [string, string];
  opsi: [OpsiKelompok, OpsiKelompok, OpsiKelompok, OpsiKelompok];
  petunjuk: string;
}
/** Langkah Urutkan (P-7): urutan di isi adalah urutan benar; tanpa isian `benar`. */
export interface OpsiUrut {
  id: string;
  teks: string;
  umpanBalik: string;
  benar?: undefined;
  kelompok?: undefined;
  pasangan?: undefined;
}
/** Urutkan (P-7): tepat 4 langkah berid 1a–1d menurut urutan benar (teks ≤ 55). */
export interface Langkah1Urut {
  bentuk: "urut";
  pertanyaan: string;
  opsi: [OpsiUrut, OpsiUrut, OpsiUrut, OpsiUrut];
  petunjuk: string;
}
/** Butir kiri Pasangkan (P-8): `pasangan` menunjuk id butir kanan (1e–1h). */
export interface OpsiPasang {
  id: string;
  teks: string;
  pasangan: string;
  umpanBalik: string;
  benar?: undefined;
  kelompok?: undefined;
}
/** Butir kanan Pasangkan (P-8): id 1e–1h, teks ≤ 40. */
export interface ButirKanan {
  id: string;
  teks: string;
}
/** Pasangkan (P-8): 3 butir kiri berid 1a–1c dan 4 butir kanan berid 1e–1h; tepat satu butir kanan tidak berpasangan. */
export interface Langkah1Pasang {
  bentuk: "pasang";
  pertanyaan: string;
  opsi: [OpsiPasang, OpsiPasang, OpsiPasang];
  kanan: [ButirKanan, ButirKanan, ButirKanan, ButirKanan];
  petunjuk: string;
}
/** Kepingan Susun kata (P-9): id 1a–1f menurut urutan, teks ≤ 15. */
export interface Kepingan {
  id: string;
  teks: string;
}
/**
 * Susun kata (P-9): `awalan` (pilihan, ≤ 30) tampil tetap di depan kalimat; 4–6 kepingan; 1–3 susunan benar, masing-
 * masing memakai semua id kepingan tepat sekali; umpan balik untuk jawaban benar dan keliru (≤ 160). Tanpa `opsi`.
 */
export interface Langkah1Susun {
  bentuk: "susun";
  pertanyaan: string;
  awalan?: string;
  kepingan: Kepingan[];
  susunan: string[][];
  umpanBalikBenar: string;
  umpanBalikKeliru: string;
  petunjuk: string;
  opsi?: undefined;
}
export type IsiLangkah1 = Langkah1Satu | Langkah1Dua | Langkah1Kalimat | Langkah1Beberapa | Langkah1Kelompok | Langkah1Urut | Langkah1Pasang | Langkah1Susun;
/** Satu butir Langkah 1 bentuk apa pun, untuk kode yang membaca semua bentuk (`benar` hanya di bentuk pilihan). */
export interface Butir1 {
  id: string;
  teks: string;
  benar?: boolean;
  kelompok?: 0 | 1;
  pasangan?: string;
  umpanBalik: string;
}

/**
 * JS-27d: butir Langkah 1 bentuk apa pun sebagai daftar `Butir1`: `opsi`, atau kepingan Susun kata (tanpa umpan balik
 * per butir).
 */
export function butirLangkah1(l1: IsiLangkah1): readonly Butir1[] {
  return l1.bentuk === "susun" ? l1.kepingan.map((k) => ({ id: k.id, teks: k.teks, umpanBalik: "" })) : l1.opsi;
}

/** Satu versi kejadian (Architecture 5.1). */
export interface IsiKejadian {
  kode: string; // "K-13"
  judul: string;
  zona: ZonaId;
  setTokoh: string[]; // kunci tokoh dan properti dari manifest
  situasi: string; // paling banyak 3 kalimat
  langkah1: IsiLangkah1; // JS-27: menurut bentuk (P-1 sampai P-9)
  langkah2: { pertanyaan: string; opsi: [Opsi2, Opsi2, Opsi2] };
  kartu: { hak: string; kewajiban: string; rujukan: string[] }; // id rujukan JR-xx
  topik: string; // misalnya "Hak atas kesehatan"
  jenis: "pelanggaran_hak" | "pengabaian_kewajiban" | "keduanya";
}

/** JS-14: daftar nama samaran (bawaan) atau nama buatan siswa. */
export type ModeNama = "daftar" | "bebas";

export interface PengaturanRuang {
  durasiMenit: 5 | 10 | 15 | 20; // 5 sejak JS-25
  batasPemain: number; // 2–100, bawaan 40; mode nomor absen hanya sampai 50 (JS-03)
  batasTerlambatMenit: number; // 0–10, bawaan 5
  skillAktif: SkillId[];
  modeNomorAbsen: boolean;
  uji: boolean; // ruang uji: tidak masuk statistik
  modeNama: ModeNama; // JS-14 (P-32)
}

// Tipe tambahan JS-02.

/** Isi kotak bantuan menurut tempatnya (PRD 8.5). */
export type KotakJenis = "sepatu" | "kompas" | "buku" | "teropong" | "karcis";

/** Warna tas penanda pemain, delapan aksen Design System bagian 8. */
export type WarnaTas = "sun" | "mango" | "coral" | "rose" | "berry" | "teal" | "leaf" | "sky-d";

/** Titik dalam piksel logis. Posisi pemain adalah titik kakinya: x di tengah, y di bawah. */
export interface Posisi {
  x: number;
  y: number;
}

/** Titik di peta dalam ubin: titik kejadian atau halte. */
export interface TitikPeta {
  id: string;
  zona: ZonaId;
  x: number;
  y: number;
}

/**
 * Peta kampung (Architecture 11.1.1). `kampung.json` berbentuk `PetaJejak<string>`: lapisan `ubin`
 * dan `tabrakan` berupa teks RLE. `bacaPeta` memeriksanya lalu mengembalikan `PetaJejak` dengan
 * kedua lapisan terurai menjadi satu byte per sel, baris demi baris dari kiri-atas.
 */
export interface PetaJejak<Lapisan = Uint8Array> {
  versi: 1;
  lebar: number; // ubin
  tinggi: number; // ubin
  ukuranUbin: 16;
  ubin: Lapisan; // nilai 0–63 per sel
  tabrakan: Lapisan; // 0 kosong, 1 padat
  objek: { id: string; jenis: string; x: number; y: number; arah?: Arah }[];
  zona: { id: ZonaId; nama: string; kiri: number; atas: number; kanan: number; bawah: number }[]; // batas inklusif
  titikKejadian: TitikPeta[];
  kotak: { id: string; jenis: KotakJenis; zona: ZonaId; x: number; y: number }[];
  halte: TitikPeta[];
  gerbangLobi: { kiri: number; atas: number; kanan: number; bawah: number }; // ubin gerbang, batas inklusif
  titikMuncul: { x: number; y: number }[];
}

/** Ringkasan pemain untuk peringkat, papan, dan lobi. */
export interface PemainRingkas {
  id: string;
  nama: string;
  avatar: number; // 0–7
  warnaTas: WarnaTas;
  skor: number;
  waktuSkorMs: number; // waktu ronde (tanpa jeda) saat skor terakhir bertambah
  langkah1Benar: number;
  urutanGabung: number; // unik di dalam satu ruang
  terhubung: boolean;
}

/** Keadaan skill satu pemain; dipegang pemanggil, bukan inti. */
export interface KeadaanSkill {
  muatan: Record<SkillId, number>;
  aktifSampaiMs: Partial<Record<SkillId, number>>;
  terakhirPakaiMs: Partial<Record<SkillId, number>>;
}

export type StatusPemainKejadian = "belum" | "langkah1" | "langkah2" | "selesai";

/** Hasil pemeriksaan satu laporan `gerak` di server. */
export interface HasilPeriksaGerak {
  diterima: boolean;
  x: number; // posisi baru bila diterima; posisi sah terakhir bila ditolak
  y: number;
  arah: Arah;
  seq: number; // seq laporan yang diperiksa
  alasan: "seq" | "status" | "dialog" | "waktu" | "kecepatan" | "tabrakan" | null; // null bila diterima
  /** Anggaran jarak sesudah laporan ini, hanya bila pemeriksaan memakai anggaran jarak (JS-07, P-52). */
  anggaranPx?: number;
}

/**
 * Satu kejadian di ruang (JS-08, P-3 dan P-9): isi versi yang disalin saat ruang dibuat, id versinya di D1,
 * teks rujukan menurut urutan `kartu.rujukan`, dan titik aktifnya (satu, atau dua di ruang lebih dari 50 pemain).
 */
export interface KejadianRuang {
  kode: string;
  versiId: string;
  isi: IsiKejadian;
  rujukan: string[];
  titik: TitikPeta[];
}
