// Keadaan dialog kejadian (spesifikasi JS-08, P-38 sampai P-49): tampilan aktif, pilihan, penguncian, masa tunggu
// 600 ms, dan mode ringkas. Modul murni tanpa React dan DOM, sehingga diuji di Node dan dipakai ulang pratinjau
// konsol JS-12. Komponen DialogKejadian hanya membaca keadaan ini dan meneruskan aksi pemain.
// JS-09: tombol Petunjuk di Langkah 1, pilihan yang dicoret, dan "+1 Kompas" di kartu dampak (spesifikasi JS-09, P-27
// sampai P-32, P-44).
// JS-27a (P-20 sampai P-23, P-29): bentuk Langkah 1 Dua pilihan dan Pilih kalimat, chip dan arahan bentuk, serta Petunjuk
// tanpa coretan. Kejadian Pilih satu tidak membawa isian `bentuk` dan `arahan`, sehingga keadaannya sama dengan v1.2.
// JS-27b (P-24, P-25, P-29): Pilih beberapa (centang), Kelompokkan (satu pernyataan per layar di mode ringkas), jumlah
// jawaban benar dan butir yang dikunci Petunjuk.
// JS-27c (P-26, P-27, P-29): Urutkan (nomor 1–4 dengan ketukan, nomor yang lebih besar turun saat dilepas) dan Pasangkan
// (butir kiri dipilih lalu butir kanan); Petunjuk mengunci langkah pertama atau mencoret butir kanan tanpa pasangan.
import { bentukBanyak, type PesanServerPemain } from "../inti/protokol";
import type { BentukBaru } from "../inti/tipe";

/** Mode ringkas dipakai bila tinggi area dialog kurang dari 560 px CSS (P-39; Design System 3.5). */
export const BATAS_DIALOG_RINGKAS_PX = 560;
/** Di setiap tampilan baru, tombol dialog mengabaikan tekanan selama 600 ms (P-48; Design System 11). */
export const MASA_TUNGGU_DIALOG_MS = 600;
/** Tinggi bilah atas yang tetap tampil di atas dialog (Design System 3.3). */
export const TINGGI_BILAH_PX = 28;
/** Tombol Petunjuk dan Kunci jawaban menunggu `petunjuk` paling lama 2 detik (JS-09, P-27). */
export const TUNGGU_PETUNJUK_MS = 2000;

type Pesan<T extends PesanServerPemain["t"]> = Extract<PesanServerPemain, { t: T }>;
export type Hasil1 = Omit<Pesan<"hasil_1">, "v" | "t">;
export type Hasil2 = Omit<Pesan<"hasil_2">, "v" | "t">;
export interface OpsiTampil {
  id: string;
  teks: string;
}

/**
 * Tampilan dialog. Mode penuh: langkah1, umpan, langkah2, kartu. Mode ringkas membagi Langkah 1 menjadi situasi1
 * dan pilihan1, dan Langkah 2 menjadi pilihan2 dan situasi2 (P-42, P-45).
 */
export type Tampilan = "langkah1" | "situasi1" | "pilihan1" | "umpan" | "langkah2" | "pilihan2" | "situasi2" | "kartu";
export type AksiKaki = "tutup" | "kunci" | "lihat" | "situasi" | "lanjut2" | "jelajah" | "petunjuk";

/** Petunjuk di dialog (JS-09, P-27 sampai P-30); null di keadaan dialog bila Petunjuk dimatikan di ruang. */
export interface KeadaanPetunjuk {
  /** Muatan Petunjuk dari `pribadi` terakhir. */
  muatan: number;
  /** Jam lokal saat tombol ditekan, sampai `petunjuk` tiba (paling lama 2 detik); 0 bila tidak menunggu. */
  menunggu: number;
  /**
   * Sudah dipakai untuk kejadian ini: kalimat petunjuk (boleh kosong di pratinjau) dan id pilihan yang dicoret. JS-27:
   * `kalimat` bukan null berarti Petunjuk sudah dipakai; `dicoret` tetap null untuk Petunjuk tanpa coretan (Dua pilihan).
   */
  kalimat: string | null;
  dicoret: string | null;
  /** JS-27b (P-29): jumlah jawaban benar (Pilih beberapa). */
  jumlah?: number;
  /** JS-27b (P-29): id pernyataan yang dikunci Petunjuk (Kelompokkan) atau langkah bernomor 1 (Urutkan). */
  tetap?: string;
}

export interface KeadaanDialog {
  kejadianId: string;
  judul: string;
  situasi: string;
  /** Nomor zona 1–8 untuk ikon zona di kepala dialog (P-40). */
  zona: number;
  pertanyaan1: string;
  opsi1: OpsiTampil[];
  hasil1: Hasil1 | null;
  hasil2: Hasil2 | null;
  /** Id pilihan milik pemain yang sedang dipilih atau sudah dikunci. */
  pilihan1: string | null;
  pilihan2: string | null;
  tampilan: Tampilan;
  ringkas: boolean;
  /** Kunci jawaban sudah dikirim dan hasilnya belum tiba: semua tombol nonaktif (P-43). */
  mengunci: boolean;
  /** Jam lokal saat tampilan terakhir berganti, untuk masa tunggu (P-48). */
  sejak: number;
  /** Dibuka lagi di Langkah 2 (KT-13): ulangan hasil_1 langsung membuka Langkah 2. */
  bukaLangkah2: boolean;
  /** JS-09 (P-27): Petunjuk, atau null bila dimatikan di ruang. */
  petunjuk: KeadaanPetunjuk | null;
  /** JS-09 (P-32): "+1 Kompas" di kepala kartu dampak. */
  tambahKompas: boolean;
  /** JS-27 (P-1, P-20): bentuk Langkah 1 baru; tidak ada untuk Pilih satu. */
  bentuk?: BentukBaru;
  /** JS-27 (P-20, D-2 a): baris arahan tampil karena ini kemunculan pertama bentuk itu dalam ronde. */
  arahan?: boolean;
  /** JS-27b (P-25): dua label kelompok (Kelompokkan). */
  kelompok?: [string, string];
  /** JS-27b (P-24, P-25): isian yang belum dikunci; Pilih beberapa id → 1 (dipilih), Kelompokkan id → 0 atau 1. */
  isian1?: Record<string, number>;
  /** JS-27b (P-25): nomor pernyataan (0–3) yang tampil di mode ringkas Kelompokkan. */
  ke?: number;
  /** JS-27c (P-27): butir kanan Pasangkan menurut urutan tampil (bernomor 1–4). */
  kanan1?: OpsiTampil[];
  /** JS-27c (P-27): pasangan yang belum dikunci, id butir kiri → id butir kanan. */
  pasangan1?: Record<string, string>;
  /** JS-27c (P-27): butir kiri yang sedang dipilih (bingkai sun), atau null. */
  kiriDipilih?: string | null;
  /** JS-27d (P-28): awalan kalimat Susun kata (tidak bisa diketuk), bila ada. */
  awalan?: string;
}

export function modeRingkas(tinggiAreaPx: number): boolean {
  return tinggiAreaPx < BATAS_DIALOG_RINGKAS_PX;
}

const tampilanLangkah2 = (ringkas: boolean): Tampilan => (ringkas ? "pilihan2" : "langkah2");

/**
 * Dialog baru dari `kejadian_terbuka` (P-28, P-41, P-42). JS-09: `muatanPetunjuk` bernilai null bila Petunjuk dimatikan
 * di ruang, sehingga tombolnya tidak tampil (P-10, P-27).
 */
export function bukaDialog(p: Pesan<"kejadian_terbuka">, zona: number, ringkas: boolean, sekarang: number, muatanPetunjuk: number | null = null, arahan = false): KeadaanDialog {
  const l2 = p.langkah === 2;
  const d: KeadaanDialog = {
    kejadianId: p.kejadianId,
    judul: p.judul,
    situasi: p.situasi,
    zona,
    pertanyaan1: p.pertanyaan1,
    opsi1: p.opsi1.map((o) => ({ id: o.id, teks: o.teks })),
    hasil1: null,
    hasil2: null,
    pilihan1: null,
    pilihan2: null,
    tampilan: l2 ? tampilanLangkah2(ringkas) : ringkas ? "situasi1" : "langkah1",
    ringkas,
    mengunci: l2, // Langkah 2 menunggu ulangan hasil_1
    sejak: sekarang,
    bukaLangkah2: l2,
    petunjuk: muatanPetunjuk === null ? null : { muatan: muatanPetunjuk, menunggu: 0, kalimat: null, dicoret: null },
    tambahKompas: false,
  };
  // JS-27 (P-20): isian bentuk dan arahan hanya untuk bentuk baru.
  if (p.bentuk) {
    d.bentuk = p.bentuk;
    d.arahan = arahan;
  }
  if (bentukBanyak(p.bentuk)) {
    d.isian1 = {};
    d.ke = 0;
    if (p.kelompok1) d.kelompok = p.kelompok1;
  }
  if (p.awalan1) d.awalan = p.awalan1; // JS-27d
  if (p.kanan1) {
    d.kanan1 = p.kanan1.map((o) => ({ id: o.id, teks: o.teks }));
    d.pasangan1 = {};
    d.kiriDipilih = null;
  }
  return d;
}

/** JS-27b (P-24 sampai P-27): syarat "Kunci jawaban" Langkah 1 per bentuk. */
export function siapKunci1(d: KeadaanDialog): boolean {
  const isian = d.isian1;
  if (!isian) return d.pilihan1 !== null;
  if (d.bentuk === "pasang") return d.opsi1.every((o) => d.pasangan1?.[o.id] !== undefined);
  return bentukPenuh(d.bentuk) ? d.opsi1.every((o) => isian[o.id] !== undefined) : Object.keys(isian).length > 0;
}

/** JS-27d: bentuk yang semua butirnya harus diisi sebelum dikunci (Kelompokkan, Urutkan, Susun kata). */
function bentukPenuh(b: BentukBaru | undefined): boolean {
  return b === "kelompok" || b === "urut" || b === "susun";
}

/**
 * JS-27c (P-26): ketukan pada langkah Urutkan. Langkah tanpa nomor mendapat nomor berikutnya; langkah bernomor dilepas,
 * dan nomor yang lebih besar turun satu. Langkah yang dikunci Petunjuk tidak berubah.
 * JS-27d (P-28): Susun kata sama: kepingan di bawah masuk ke ujung kalimat, kepingan di kalimat kembali ke bawah.
 */
function ketukUrut(d: KeadaanDialog, id: string): KeadaanDialog {
  if (d.petunjuk?.tetap === id) return d;
  const isian = d.isian1 ?? {};
  const n = isian[id];
  if (n === undefined) return { ...d, isian1: { ...isian, [id]: Object.keys(isian).length + 1 } };
  const isian1: Record<string, number> = {};
  for (const [x, m] of Object.entries(isian)) if (x !== id) isian1[x] = m > n ? m - 1 : m;
  return { ...d, isian1 };
}

/**
 * JS-27c (P-27): ketukan pada butir Pasangkan. Butir kiri: dipilih (atau batal dipilih); bila sudah berpasangan dan tidak
 * ada butir kiri yang dipilih, pasangannya dilepas dan butir itu dipilih. Butir kanan: dipasangkan dengan butir kiri yang dipilih (pindah dari
 * pasangan lamanya), atau dilepas bila sudah berpasangan dan tidak ada butir kiri yang dipilih. Butir dicoret: diam.
 */
function ketukPasang(d: KeadaanDialog, id: string): KeadaanDialog {
  const pasangan = d.pasangan1 ?? {};
  const dipilih = d.kiriDipilih ?? null;
  if (d.opsi1.some((o) => o.id === id)) {
    if (dipilih === null && pasangan[id] !== undefined) {
      // Pasangannya dilepas, dan butir itu langsung dipilih agar bisa dipasangkan lagi dengan satu ketukan.
      const sisa = { ...pasangan };
      delete sisa[id];
      return { ...d, pasangan1: sisa, kiriDipilih: id };
    }
    return { ...d, kiriDipilih: dipilih === id ? null : id };
  }
  if (!d.kanan1?.some((o) => o.id === id) || d.petunjuk?.dicoret === id) return d;
  const sisa = Object.fromEntries(Object.entries(pasangan).filter(([, k]) => k !== id));
  if (dipilih === null) return Object.keys(sisa).length === Object.keys(pasangan).length ? d : { ...d, pasangan1: sisa };
  return { ...d, pasangan1: { ...sisa, [dipilih]: id }, kiriDipilih: null };
}

/**
 * JS-27b (P-25): memberi pernyataan `id` kelompok `k`. Pernyataan yang dikunci Petunjuk tidak berubah. Di mode ringkas,
 * pernyataan berikutnya yang belum diberi kelompok langsung tampil (dengan masa tunggu tampilan baru).
 */
export function pilihKelompok(d: KeadaanDialog, id: string, k: number, sekarang: number): KeadaanDialog {
  if (d.bentuk !== "kelompok" || langkahPilihan(d) !== 1 || !bolehTekan(d, sekarang) || d.petunjuk?.tetap === id || !d.opsi1.some((o) => o.id === id)) return d;
  const isian1 = { ...d.isian1, [id]: k };
  if (!d.ringkas) return { ...d, isian1 };
  const n = d.opsi1.length;
  const ke = d.ke ?? 0;
  for (let i = 1; i < n; i++) {
    const j = (ke + i) % n;
    if (isian1[d.opsi1[j].id] === undefined) return { ...d, isian1, ke: j, sejak: sekarang };
  }
  return { ...d, isian1 };
}

/** JS-27b (P-25): penanda pernyataan di mode ringkas membuka pernyataan ke-`i`. */
export function keButir(d: KeadaanDialog, i: number): KeadaanDialog {
  return d.bentuk === "kelompok" && i >= 0 && i < d.opsi1.length ? { ...d, ke: i } : d;
}

/**
 * JS-27 (P-20, D-2 a): benar bila ini kemunculan pertama bentuk baru itu dalam ronde, lalu mencatatnya di `dilihat`
 * (memori tab, tidak dikirim ke server). Pilih satu tidak punya arahan.
 */
export function arahanPertama(dilihat: Set<string>, bentuk: BentukBaru | undefined): boolean {
  if (!bentuk || dilihat.has(bentuk)) return false;
  dilihat.add(bentuk);
  return true;
}

/** JS-27 (P-23): Pilih kalimat menampilkan pilihan Langkah 1 dalam satu kolom menurut urutan cerita. */
export function pilihanSatuKolom(d: Pick<KeadaanDialog, "bentuk">): boolean {
  return d.bentuk === "kalimat";
}

/** JS-27 (P-29): Petunjuk sudah dipakai untuk kejadian ini, dengan atau tanpa coretan. */
export function petunjukDipakai(d: Pick<KeadaanDialog, "petunjuk">): boolean {
  return d.petunjuk !== null && d.petunjuk.kalimat !== null;
}

/** Ukuran layar berubah: tampilan dipetakan ke mode baru tanpa menghapus pilihan. */
export function aturRingkas(d: KeadaanDialog, ringkas: boolean): KeadaanDialog {
  if (d.ringkas === ringkas) return d;
  const peta: Record<Tampilan, Tampilan> = ringkas
    ? { langkah1: d.pilihan1 ? "pilihan1" : "situasi1", situasi1: "situasi1", pilihan1: "pilihan1", umpan: "umpan", langkah2: "pilihan2", pilihan2: "pilihan2", situasi2: "situasi2", kartu: "kartu" }
    : { langkah1: "langkah1", situasi1: "langkah1", pilihan1: "langkah1", umpan: "umpan", langkah2: "langkah2", pilihan2: "langkah2", situasi2: "langkah2", kartu: "kartu" };
  return { ...d, ringkas, tampilan: peta[d.tampilan] };
}

/** Langkah yang pilihannya tampil dan bisa dipilih di tampilan ini. */
export function langkahPilihan(d: KeadaanDialog): 1 | 2 | null {
  if (d.tampilan === "langkah1" || d.tampilan === "pilihan1") return 1;
  if ((d.tampilan === "langkah2" || d.tampilan === "pilihan2") && d.hasil1) return 2;
  return null;
}

/** Langkah untuk chip "Langkah n dari 2" (P-40). */
export function langkahChip(d: KeadaanDialog): 1 | 2 {
  return d.tampilan === "langkah1" || d.tampilan === "situasi1" || d.tampilan === "pilihan1" || d.tampilan === "umpan" ? 1 : 2;
}

export function opsiLangkah(d: KeadaanDialog, langkah: 1 | 2): OpsiTampil[] {
  return langkah === 1 ? d.opsi1 : (d.hasil1?.opsi2 ?? []);
}

export function bolehTekan(d: KeadaanDialog, sekarang: number): boolean {
  return !d.mengunci && sekarang - d.sejak >= MASA_TUNGGU_DIALOG_MS;
}

/** Pilihan Langkah 1 yang dicoret Petunjuk (JS-09, P-29). */
export function dicoret(d: KeadaanDialog, id: string): boolean {
  return d.petunjuk?.dicoret === id;
}

/**
 * Memilih pilihan dengan id (ketuk, klik); bisa diganti sampai dikunci (P-43). Pilihan yang dicoret ditolak (JS-09).
 * JS-27b (P-24): di Pilih beberapa, ketukan membalik pilihan itu.
 */
export function pilih(d: KeadaanDialog, id: string, sekarang: number): KeadaanDialog {
  const l = langkahPilihan(d);
  if (l === 1 && d.bentuk === "pasang") return bolehTekan(d, sekarang) ? ketukPasang(d, id) : d;
  if (l === null || !bolehTekan(d, sekarang) || !opsiLangkah(d, l).some((o) => o.id === id)) return d;
  if (l === 1 && (d.bentuk === "urut" || d.bentuk === "susun")) return ketukUrut(d, id);
  if (l === 1 && dicoret(d, id)) return d;
  if (l === 1 && d.bentuk === "beberapa") {
    const isian1 = { ...d.isian1 };
    if (isian1[id]) delete isian1[id];
    else isian1[id] = 1;
    return { ...d, isian1 };
  }
  if (l === 1 && d.bentuk === "kelompok") return d;
  return l === 1 ? { ...d, pilihan1: id } : { ...d, pilihan2: id };
}

/** Tombol angka 1–4 (Langkah 1) atau 1–3 (Langkah 2) memilih pilihan ke-n menurut urutan tampil (P-43, P-49). */
export function pilihNomor(d: KeadaanDialog, n: number, sekarang: number): KeadaanDialog {
  const l = langkahPilihan(d);
  if (l === null || (l === 1 && d.bentuk === "pasang")) return d; // JS-27c: Pasangkan tanpa tombol angka
  const opsi = opsiLangkah(d, l)[n - 1];
  return opsi ? pilih(d, opsi.id, sekarang) : d;
}

export interface PesanKunci {
  t: "kunci_1" | "kunci_2";
  kejadianId: string;
  opsiId: string;
  /** JS-27b (P-40): Pilih beberapa, id terpilih menurut urutan tampil. */
  pilihanIds?: string[];
  /** JS-27b (P-40): Kelompokkan, kelompok setiap pernyataan menurut urutan tampil. */
  kelompokIsi?: { id: string; k: 0 | 1 }[];
  /** JS-27c (P-40): Pasangkan, butir kanan setiap butir kiri menurut urutan tampil. */
  pasanganIsi?: { kiri: string; kanan: string }[];
}

/**
 * "Kunci jawaban" atau Enter: mengirim kunci bila syaratnya terpenuhi; semua tombol nonaktif sampai hasil tiba (P-43).
 * JS-27b (P-40): `opsiId` bentuk berbutir banyak adalah id pertama isiannya.
 */
export function kunci(d: KeadaanDialog, sekarang: number): { d: KeadaanDialog; pesan: PesanKunci | null } {
  const l = langkahPilihan(d);
  if (l === null || !bolehTekan(d, sekarang) || (l === 1 ? !siapKunci1(d) || d.petunjuk?.menunggu : d.pilihan2 === null)) return { d, pesan: null }; // JS-09 (P-27): menunggu `petunjuk`
  const dasar = { t: l === 1 ? ("kunci_1" as const) : ("kunci_2" as const), kejadianId: d.kejadianId };
  const isian = d.isian1 ?? {};
  let pesan: PesanKunci;
  if (l === 2) pesan = { ...dasar, opsiId: d.pilihan2 as string };
  else if (d.bentuk === "beberapa") {
    const ids = d.opsi1.filter((o) => isian[o.id]).map((o) => o.id);
    pesan = { ...dasar, opsiId: ids[0], pilihanIds: ids };
  } else if (d.bentuk === "kelompok") pesan = { ...dasar, opsiId: d.opsi1[0].id, kelompokIsi: d.opsi1.map((o) => ({ id: o.id, k: isian[o.id] === 1 ? 1 : 0 })) };
  else if (d.bentuk === "urut" || d.bentuk === "susun") {
    // JS-27c (P-40): id langkah menurut nomor pemain. JS-27d: id kepingan menurut urutan kalimat pemain.
    const ids = [...d.opsi1].sort((a, b) => (isian[a.id] ?? 9) - (isian[b.id] ?? 9)).map((o) => o.id);
    pesan = { ...dasar, opsiId: ids[0], pilihanIds: ids };
  } else if (d.bentuk === "pasang") pesan = { ...dasar, opsiId: d.opsi1[0].id, pasanganIsi: d.opsi1.map((o) => ({ kiri: o.id, kanan: d.pasangan1?.[o.id] ?? "" })) };
  else pesan = { ...dasar, opsiId: d.pilihan1 as string };
  return { d: { ...d, mengunci: true }, pesan };
}

/** Pindah tampilan lewat tombol kaki: Lihat pilihan, Situasi, dan Lanjut ke Langkah 2 (P-42, P-44, P-45). */
export function pindah(d: KeadaanDialog, aksi: "lihat" | "situasi" | "lanjut2", sekarang: number): KeadaanDialog {
  if (!bolehTekan(d, sekarang)) return d;
  let ke: Tampilan | null = null;
  if (aksi === "lihat") ke = d.tampilan === "situasi1" ? "pilihan1" : d.tampilan === "situasi2" ? "pilihan2" : null;
  else if (aksi === "situasi") ke = d.tampilan === "pilihan1" ? "situasi1" : d.tampilan === "pilihan2" ? "situasi2" : null;
  else if (d.tampilan === "umpan") ke = tampilanLangkah2(d.ringkas);
  return ke ? { ...d, tampilan: ke, sejak: sekarang } : d;
}

/** `hasil_1`: umpan balik, atau langsung Langkah 2 bila dialog dibuka lagi sesudah Langkah 1 dikunci (P-44; KT-13). */
export function terimaHasil1(d: KeadaanDialog, h: Hasil1, sekarang: number): KeadaanDialog {
  const pilihan1 = d.pilihan1 ?? (h.benar ? h.opsiBenar : null);
  const tampilan = d.bukaLangkah2 ? tampilanLangkah2(d.ringkas) : "umpan";
  return { ...d, hasil1: h, pilihan1, tampilan, mengunci: false, sejak: sekarang };
}

/** Mengubah sebagian keadaan Petunjuk (JS-09): muatan dari `pribadi`, atau menunggu yang berakhir sesudah 2 detik. */
export function aturPetunjuk(d: KeadaanDialog, ubah: Partial<KeadaanPetunjuk>): KeadaanDialog {
  return d.petunjuk ? { ...d, petunjuk: { ...d.petunjuk, ...ubah } } : d;
}

/**
 * Menekan tombol Petunjuk (JS-09, P-27): hanya di `langkah1` dan `pilihan1`, bermuatan, belum dipakai untuk kejadian
 * ini, dan tidak sedang menunggu. Mengembalikan keadaan menunggu bila `pakai_skill` perlu dikirim, selain itu null.
 */
export function tekanPetunjuk(d: KeadaanDialog, sekarang: number): KeadaanDialog | null {
  const pt = d.petunjuk;
  return pt && pt.muatan > 0 && pt.kalimat === null && !pt.menunggu && (d.tampilan === "langkah1" || d.tampilan === "pilihan1") && bolehTekan(d, sekarang) ? aturPetunjuk(d, { menunggu: sekarang }) : null;
}

/**
 * `petunjuk` (JS-09, P-29, P-30): kalimat dan pilihan yang dicoret untuk dialog kejadian itu selama Langkah 1 belum
 * dikunci; pilihan yang dicoret dilepas bila sedang terpilih. Untuk kejadian lain atau sesudah Langkah 1: diabaikan.
 * JS-27 (P-29): Dua pilihan menerima Petunjuk tanpa `opsiDicoret` (kalimat saja); bentuk lain wajib membawa coretan.
 */
export function terimaPetunjuk(d: KeadaanDialog, p: { kejadianId: string; kalimat: string; opsiDicoret?: string; jumlahBenar?: number; tetap?: { id: string; nilai: number } }): KeadaanDialog {
  const pt = d.petunjuk;
  if (!pt || d.kejadianId !== p.kejadianId || d.hasil1 !== null || d.bukaLangkah2) return d;
  const dicoretBaru = p.opsiDicoret ?? null;
  const ada = (id: string | undefined) => d.opsi1.some((o) => o.id === id);
  // JS-27 (P-29): Dua pilihan tanpa efek, Pilih beberapa dengan jumlah benar, Kelompokkan dan Urutkan dengan butir yang
  // dikunci, dan Pasangkan dengan butir kanan yang dicoret.
  const sah =
    d.bentuk === "pasang"
      ? d.kanan1?.some((o) => o.id === dicoretBaru) === true
      : dicoretBaru !== null
        ? ada(dicoretBaru) && !bentukBanyak(d.bentuk)
        : d.bentuk === "beberapa"
          ? p.jumlahBenar !== undefined
          : bentukPenuh(d.bentuk)
            ? ada(p.tetap?.id)
            : d.bentuk === "dua";
  if (!sah) return d;
  const baru: KeadaanDialog = { ...d, petunjuk: { ...pt, menunggu: 0, kalimat: p.kalimat, dicoret: dicoretBaru, jumlah: p.jumlahBenar, tetap: p.tetap?.id }, pilihan1: dicoretBaru !== null && d.pilihan1 === dicoretBaru ? null : d.pilihan1 };
  // JS-27c (P-29): Urutkan melepas semua nomor lebih dulu; Pasangkan melepas pasangan yang memakai butir yang dicoret.
  // JS-27d (P-29): Susun kata mengembalikan semua kepingan, lalu kepingan dari Petunjuk berada di awal.
  if (p.tetap) baru.isian1 = d.bentuk === "urut" || d.bentuk === "susun" ? { [p.tetap.id]: 1 } : { ...d.isian1, [p.tetap.id]: p.tetap.nilai };
  if (d.bentuk === "pasang") baru.pasangan1 = Object.fromEntries(Object.entries(d.pasangan1 ?? {}).filter(([, k]) => k !== dicoretBaru));
  return baru;
}

/** `hasil_2`: kartu dampak (P-46). */
export function terimaHasil2(d: KeadaanDialog, h: Hasil2, sekarang: number): KeadaanDialog {
  return { ...d, hasil2: h, tampilan: "kartu", mengunci: false, sejak: sekarang };
}

export interface TombolKaki {
  aksi: AksiKaki;
  utama: boolean;
  /** Kunci jawaban tanpa pilihan: tampak nonaktif (`mist`, aria-disabled). */
  aktif: boolean;
}

/**
 * Tombol kaki setiap tampilan, dari kiri ke kanan (P-41, P-42, P-44 sampai P-46). JS-09 (P-27): Tutup, Situasi (hanya di
 * `pilihan1`), Petunjuk, lalu Kunci jawaban di Langkah 1 bila Petunjuk aktif di ruang.
 */
export function tombolKaki(d: KeadaanDialog): TombolKaki[] {
  const tutup: TombolKaki = { aksi: "tutup", utama: false, aktif: true };
  const kunciTombol = (ada: boolean): TombolKaki => ({ aksi: "kunci", utama: true, aktif: ada });
  const pt = d.petunjuk;
  const petunjuk: TombolKaki[] = pt ? [{ aksi: "petunjuk", utama: false, aktif: pt.muatan > 0 && pt.kalimat === null && !pt.menunggu }] : [];
  const kunci1 = kunciTombol(siapKunci1(d) && !pt?.menunggu);
  switch (d.tampilan) {
    case "langkah1":
      return [tutup, ...petunjuk, kunci1];
    case "situasi1":
    case "situasi2":
      return [tutup, { aksi: "lihat", utama: true, aktif: true }];
    case "pilihan1":
      return [tutup, { aksi: "situasi", utama: false, aktif: true }, ...petunjuk, kunci1];
    case "umpan":
      return [tutup, { aksi: "lanjut2", utama: true, aktif: true }];
    case "langkah2":
      return [tutup, kunciTombol(d.pilihan2 !== null)];
    case "pilihan2":
      return [tutup, { aksi: "situasi", utama: false, aktif: true }, kunciTombol(d.pilihan2 !== null)];
    case "kartu":
      return [{ aksi: "jelajah", utama: true, aktif: true }];
  }
}

/** Sasaran fokus saat tampilan muncul (P-49): pilihan pertama, atau tombol utama. */
export function fokusAwal(d: KeadaanDialog): "pilihan" | AksiKaki {
  if (langkahPilihan(d) !== null) return "pilihan";
  if (d.tampilan === "situasi1" || d.tampilan === "situasi2") return "lihat";
  if (d.tampilan === "umpan") return "lanjut2";
  if (d.tampilan === "kartu") return "jelajah";
  return "tutup";
}

/** Pilihan di tampilan umpan balik: semua pilihan (mode penuh), atau pilihan pemain dan pilihan benar saja (P-44). */
export function opsiUmpanBalik(d: KeadaanDialog): (OpsiTampil & { label: "tepat" | "pilihanmu" | null })[] {
  const h = d.hasil1;
  if (!h) return [];
  const semua = d.opsi1.map((o) => ({ ...o, label: o.id === h.opsiBenar ? ("tepat" as const) : o.id === d.pilihan1 ? ("pilihanmu" as const) : null }));
  return d.ringkas ? semua.filter((o) => o.label !== null) : semua;
}

/** Teks pilihan bertingkat tepat untuk bagian "Pilihan yang tepat" kartu dampak (D-3a). */
export function teksPilihanTepat(d: KeadaanDialog): string[] {
  const h2 = d.hasil2;
  if (!h2 || h2.tingkat === "tepat") return [];
  const opsi2 = d.hasil1?.opsi2 ?? [];
  return h2.opsiTepat.map((id) => opsi2.find((o) => o.id === id)?.teks ?? "").filter((t) => t !== "");
}
