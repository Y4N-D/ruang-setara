// Aturan permainan bersama (spesifikasi JS-02, P-5 sampai P-23 dan P-39; PRD bagian 8; Architecture 8).
// Semua fungsi murni: waktu, keadaan pemain, dan benih masuk sebagai parameter, dan tidak ada yang
// disimpan di modul ini. Server memakainya sebagai sumber kebenaran; klien hanya untuk tampilan.
import { benih, kocok } from "./acak";
import type { IsiKejadian, KeadaanSkill, KotakJenis, Masa, PemainRingkas, Posisi, SkillId, Tingkat, TitikPeta, ZonaId } from "./tipe";

/** Galat aturan atau data yang dikenali, dengan kode tetap (misalnya `TITIK_TIDAK_CUKUP`, `PETA_CACAT`). */
export class GalatInti extends Error {
  readonly kode: "TITIK_TIDAK_CUKUP" | "PETA_CACAT";

  constructor(kode: "TITIK_TIDAK_CUKUP" | "PETA_CACAT", rincian: string) {
    super(`${kode}: ${rincian}`);
    this.name = "GalatInti";
    this.kode = kode;
  }
}

// ---------------------------------------------------------------------------------------------
// Masa dan jam cerita (PRD 8.1; P-5 sampai P-9)

export const HARI = {
  mulaiMenit: 360, // 06.00
  panjangMenit: 720, // 06.00–18.00
  ambangSiang: 0.3,
  ambangSore: 0.65,
  duaMenitDetik: 120,
  satuMenitDetik: 60, // JS-25 (P-6): peringatan akhir ronde 5 menit
} as const;

/** Bagian ronde yang sudah berjalan, tanpa lama jeda, dijepit ke 0–1. */
export function kemajuan(now: number, mulaiPada: number, jedaMs: number, durasiMs: number): number {
  if (!(durasiMs > 0) || !Number.isFinite(durasiMs)) throw new RangeError("kemajuan: durasiMs harus lebih dari 0");
  const k = (now - mulaiPada - jedaMs) / durasiMs;
  if (Number.isNaN(k)) throw new RangeError("kemajuan: waktu tidak sah");
  return Math.min(1, Math.max(0, k));
}

/**
 * Menit sejak tengah malam pada jam cerita: 360 + ⌊720 × kemajuan⌋, yaitu 06.00 sampai 18.00.
 * Tambahan 1e-9 menahan galat pembulatan biner (misalnya 720 × 0,7 = 503,99999999999994).
 */
export function menitCerita(k: number): number {
  const p = Math.min(1, Math.max(0, k));
  return HARI.mulaiMenit + Math.min(HARI.panjangMenit, Math.floor(HARI.panjangMenit * p + 1e-9));
}

/** Masa untuk kemajuan ronde. Batas bawah inklusif, batas atas eksklusif; 1 tetap sore. */
export function masa(k: number): Masa {
  if (k < HARI.ambangSiang) return "pagi";
  if (k < HARI.ambangSore) return "siang";
  return "sore";
}

/** "HH.MM" untuk menit sejak tengah malam (0–1439), misalnya 576 → "09.36". */
export function formatJam(menit: number): string {
  const m = Math.floor(menit);
  if (!(m >= 0 && m < 1440)) throw new RangeError("formatJam: menit di luar 0–1439");
  const jam = Math.floor(m / 60);
  return `${String(jam).padStart(2, "0")}.${String(m % 60).padStart(2, "0")}`;
}

/** Benar selama sisa waktu 1–120 detik; 0 detik berarti ronde selesai. */
export function duaMenitTerakhir(sisaDetik: number): boolean {
  return sisaDetik > 0 && sisaDetik <= HARI.duaMenitDetik;
}

/** JS-25 (P-6): ambang peringatan akhir ronde: 60 detik untuk ronde 5 menit, 120 detik untuk ronde 10, 15, dan 20 menit. */
export function ambangPeringatanDetik(durasiMenit: number): number {
  return durasiMenit === 5 ? HARI.satuMenitDetik : HARI.duaMenitDetik;
}

/** JS-25 (P-6): benar selama sisa waktu 1 detik sampai ambang peringatan ronde ini; 0 detik berarti ronde selesai. */
export function peringatanAkhir(sisaDetik: number, durasiMenit: number): boolean {
  return sisaDetik > 0 && sisaDetik <= ambangPeringatanDetik(durasiMenit);
}

// ---------------------------------------------------------------------------------------------
// Skor dan peringkat (PRD 8.4; Architecture 8.4; P-10 sampai P-13)

export const POIN = { langkah1Benar: 40, tepat: 60, kurang: 25, berisiko: 0 } as const;

/** Poin satu kejadian: Langkah 1 benar 40, ditambah poin tingkat Langkah 2; hasilnya 0–100. */
export function poinKejadian(langkah1Benar: boolean, tingkat: Tingkat): number {
  return (langkah1Benar ? POIN.langkah1Benar : 0) + POIN[tingkat];
}

/** JS-27: isi Langkah 1 bentuk apa pun, sebatas yang dibaca penilaian. */
export interface IsiNilai1 {
  bentuk?: string;
  kelompok?: readonly string[];
  /** Tidak ada hanya di Susun kata (JS-27d), yang memakai `kepingan`. */
  opsi?: readonly ButirNilai1[];
  /** JS-27c: butir kanan Pasangkan. */
  kanan?: readonly { id: string; teks?: string }[];
  /** JS-27d (P-9): Susun kata. */
  awalan?: string;
  kepingan?: readonly { id: string; teks?: string }[];
  susunan?: readonly (readonly string[])[];
  umpanBalikBenar?: string;
  umpanBalikKeliru?: string;
}
export interface ButirNilai1 {
  id: string;
  teks?: string;
  benar?: boolean;
  kelompok?: number;
  pasangan?: string;
  umpanBalik?: string;
}
/** JS-27d: butir Langkah 1 yang dinilai: `opsi`, atau kepingan Susun kata. */
export const butirNilai1 = (l1: IsiNilai1): readonly ButirNilai1[] => l1.opsi ?? l1.kepingan ?? [];

/**
 * JS-27d (P-42): indeks susunan benar yang paling dekat dengan jawaban Susun kata (posisi sama terbanyak; seri: yang
 * pertama).
 */
export function susunanTerdekat(l1: IsiNilai1, ids: readonly string[]): number {
  let terbaik = 0;
  let nilai = -1;
  (l1.susunan ?? []).forEach((s, i) => {
    const n = s.filter((x, p) => ids[p] === x).length;
    if (n > nilai) {
      nilai = n;
      terbaik = i;
    }
  });
  return terbaik;
}

/** JS-27d (P-36, P-52): kalimat Susun kata dari id kepingan: awalan (bila ada) lalu teks kepingan, dipisah spasi. */
export function kalimatSusun(l1: IsiNilai1, ids: readonly string[]): string {
  const keping = ids.map((id) => l1.kepingan?.find((k) => k.id === id)?.teks ?? "");
  return [l1.awalan ?? "", ...keping].filter((x) => x !== "").join(" ");
}

/**
 * JS-27 (P-41): urai jawaban ringkas `langkah1_opsi` menjadi pasangan [id asli, nilai]: `1a,1c` (Pilih beberapa)
 * menjadi [["1a"], ["1c"]], dan `1a:0,1b:1` (Kelompokkan) menjadi [["1a", "0"], ["1b", "1"]]. JS-27c: Urutkan
 * `1c,1a,1b,1d` (urutan jawaban) dan Pasangkan `1a:1f,1b:1e,1c:1h` (butir kiri dan butir kanan).
 */
export const uraiJawaban1 = (jawaban: string): string[][] => jawaban.split(",").map((x) => x.split(":"));

/** JS-27c: nomor urut (1–4) setiap id langkah di jawaban Urutkan `1c,1a,1b,1d`. */
export const nomorUrut = (jawaban: string): Map<string, number> => new Map(jawaban === "" ? [] : jawaban.split(",").map((id, i) => [id, i + 1]));

/**
 * JS-27 (P-13): poin Langkah 1 dari isi Langkah 1 dan jawaban ringkas berisi id asli (`langkah1_opsi`, P-41). Pilih
 * satu, Dua pilihan, dan Pilih kalimat: 40 bila pilihan itu benar. Pilih beberapa: 40 × (b × nK − k × nB) ÷ (nB × nK),
 * paling kecil 0, dibulatkan ke bawah ke kelipatan 5 (bilangan bulat). Kelompokkan: 10 per pernyataan yang kelompoknya
 * benar. Urutkan: 40 × pasangan langkah yang urutannya benar ÷ 6, dan Pasangkan: 40 × butir kiri yang pasangannya
 * benar ÷ 3, keduanya dibulatkan ke bawah ke kelipatan 5. Susun kata: 40 bila sama dengan salah satu susunan benar.
 * Jawaban yang tidak dikenal bernilai 0.
 */
export function poinLangkah1(langkah1: IsiNilai1, jawaban: string): number {
  if (langkah1.bentuk === "susun") return (langkah1.susunan ?? []).some((x) => x.join(",") === jawaban) ? POIN.langkah1Benar : 0; // JS-27d
  const opsi = butirNilai1(langkah1);
  if (langkah1.bentuk === "beberapa") {
    const pilih = new Set(uraiJawaban1(jawaban).map((x) => x[0]));
    const nB = opsi.filter((o) => o.benar).length;
    const nK = opsi.length - nB;
    const b = opsi.filter((o) => o.benar && pilih.has(o.id)).length;
    const k = opsi.filter((o) => !o.benar && pilih.has(o.id)).length;
    return nB > 0 && nK > 0 ? Math.max(0, Math.floor((POIN.langkah1Benar * (b * nK - k * nB)) / (5 * nB * nK)) * 5) : 0;
  }
  if (langkah1.bentuk === "kelompok") {
    const isian = new Map(uraiJawaban1(jawaban).map(([i, k]) => [i, Number(k)]));
    return 10 * opsi.filter((o) => isian.get(o.id) === o.kelompok).length;
  }
  if (langkah1.bentuk === "urut") {
    const nomor = nomorUrut(jawaban);
    let benar = 0;
    for (let i = 0; i < opsi.length; i++) {
      for (let j = i + 1; j < opsi.length; j++) {
        const a = nomor.get(opsi[i].id);
        const b = nomor.get(opsi[j].id);
        if (a !== undefined && b !== undefined && a < b) benar++;
      }
    }
    return Math.floor((POIN.langkah1Benar * benar) / (5 * 6)) * 5;
  }
  if (langkah1.bentuk === "pasang") {
    const isian = new Map(uraiJawaban1(jawaban).map(([i, k]) => [i, k]));
    const benar = opsi.filter((o) => o.pasangan !== undefined && isian.get(o.id) === o.pasangan).length;
    return Math.floor((POIN.langkah1Benar * benar) / (5 * 3)) * 5;
  }
  return opsi.some((o) => o.id === jawaban && o.benar) ? POIN.langkah1Benar : 0;
}

/**
 * JS-27 (P-31, P-42): rincian penilaian bentuk berbutir banyak menurut urutan tampil `urutan` (id asli). Setiap baris:
 * Pilih beberapa `kamu` dan `tepat` bernilai "1" (dipilih atau benar) atau "0"; Kelompokkan kelompok pemain dan kelompok
 * benar ("0" atau "1"). `umpanBalik` milik butir pertama yang dinilai salah, atau bila semua tepat, pilihan benar
 * pertama (Pilih beberapa) atau pernyataan pertama (Kelompokkan). JS-27c: Urutkan per langkah menurut urutan benar,
 * nomor pemain dan nomor benar ("1"–"4"); Pasangkan per butir kiri, id asli butir kanan pemain dan pasangan benar.
 * JS-27d: Susun kata per posisi, id kepingan pemain dan id kepingan susunan benar terdekat; umpan balik bila benar
 * atau bila keliru.
 */
export function rincianLangkah1(langkah1: IsiNilai1, jawaban: string, urutan: readonly string[]): { rincian: { id: string; kamu: string; tepat: string }[]; umpanBalik: string } {
  const opsi = butirNilai1(langkah1);
  if (langkah1.bentuk === "susun") {
    // JS-27d (P-42): per posisi, id kepingan pemain dan id kepingan susunan benar terdekat.
    const ids = jawaban === "" ? [] : jawaban.split(",");
    const tepat = langkah1.susunan?.[susunanTerdekat(langkah1, ids)] ?? [];
    const rincian = tepat.map((t, p) => ({ id: ids[p] ?? t, kamu: ids[p] ?? "", tepat: t }));
    return { rincian, umpanBalik: (poinLangkah1(langkah1, jawaban) > 0 ? langkah1.umpanBalikBenar : langkah1.umpanBalikKeliru) ?? "" };
  }
  if (langkah1.bentuk === "urut") {
    // JS-27c (P-31): per langkah menurut urutan benar, nomor pemain dan nomor benar.
    const nomor = nomorUrut(jawaban);
    const rincian = opsi.map((o, i) => ({ id: o.id, kamu: String(nomor.get(o.id) ?? ""), tepat: String(i + 1) }));
    const salah = rincian.findIndex((r) => r.kamu !== r.tepat);
    return { rincian, umpanBalik: opsi[Math.max(0, salah)]?.umpanBalik ?? "" };
  }
  const isian = new Map(uraiJawaban1(jawaban).map(([i, k]) => [i, k ?? "1"]));
  const beberapa = langkah1.bentuk === "beberapa";
  const butir = urutan.map((id) => opsi.find((o) => o.id === id) ?? opsi[0]);
  const rincian = butir.map((o) => ({
    id: o.id,
    kamu: beberapa ? (isian.has(o.id) ? "1" : "0") : (isian.get(o.id) ?? ""),
    tepat: beberapa ? (o.benar ? "1" : "0") : String(o.kelompok ?? o.pasangan),
  }));
  const salah = rincian.findIndex((r) => r.kamu !== r.tepat);
  const pilihan = salah >= 0 ? butir[salah] : ((beberapa ? butir.find((o) => o.benar) : undefined) ?? butir[0]);
  return { rincian, umpanBalik: pilihan?.umpanBalik ?? "" };
}

/**
 * JS-27b (P-36, P-51): baris rekap dan rincian pemain per butir menurut urutan tampil (`baris1` di `selesai`). Pilih
 * beberapa: `benar` = pilihan itu kunci, `kamu` = teksnya bila dipilih. Kelompokkan: `benar` = kelompok pemain benar,
 * `kamu` dan `tepat` = label kelompok pemain dan label kelompok benar. JS-27c: Urutkan per langkah menurut urutan
 * benar, `kamu` dan `tepat` = nomor pemain dan nomor benar; Pasangkan per butir kiri, teks butir kanan pemain dan benar.
 * JS-27d: Susun kata satu baris kalimat pemain (`kamu`), ditambah satu baris kalimat susunan benar terdekat (`tepat`)
 * bila keliru.
 */
export function barisLangkah1(l1: IsiNilai1, jawaban: string, urutan: readonly string[]): { teks: string; benar: boolean; kamu: string | null; tepat: string | null }[] {
  const label = (x: string) => (x === "" ? null : (l1.kelompok?.[Number(x)] ?? null));
  const kanan = (x: string) => l1.kanan?.find((b) => b.id === x)?.teks ?? null;
  if (l1.bentuk === "susun") {
    // JS-27d (P-36): "Susunanmu" dan, bila keliru, "Susunan yang tepat" (susunan benar terdekat).
    const ids = jawaban === "" ? [] : jawaban.split(",");
    const benar = poinLangkah1(l1, jawaban) > 0;
    const kamu = kalimatSusun(l1, ids);
    const tepat = kalimatSusun(l1, l1.susunan?.[susunanTerdekat(l1, ids)] ?? []);
    return [{ teks: kamu, benar, kamu, tepat: null }, ...(benar ? [] : [{ teks: tepat, benar: true, kamu: null, tepat }])];
  }
  const opsi = butirNilai1(l1);
  return rincianLangkah1(l1, jawaban, urutan).rincian.map((r) => {
    const teks = opsi.find((o) => o.id === r.id)?.teks ?? "";
    if (l1.bentuk === "urut") return { teks, benar: r.kamu === r.tepat, kamu: r.kamu || null, tepat: r.tepat };
    if (l1.bentuk === "pasang") return { teks, benar: r.kamu === r.tepat, kamu: kanan(r.kamu), tepat: kanan(r.tepat) };
    return l1.bentuk === "kelompok" ? { teks, benar: r.kamu === r.tepat, kamu: label(r.kamu), tepat: label(r.tepat) } : { teks, benar: r.tepat === "1", kamu: r.kamu === "1" ? teks : null, tepat: null };
  });
}

/**
 * JS-27 (P-37, P-50): id butir yang dinilai benar untuk bentuk yang dinilai per butir (Kelompokkan: pernyataan,
 * Urutkan: langkah di posisi benar, Pasangkan: butir kiri dengan pasangan benar, Susun kata: kepingan di posisi yang
 * sama dengan susunan benar terdekat).
 */
export function butirTepat1(l1: IsiNilai1, jawaban: string): string[] {
  return rincianLangkah1(l1, jawaban, butirNilai1(l1).map((o) => o.id))
    .rincian.filter((r) => r.kamu === r.tepat)
    .map((r) => r.id);
}

/** JS-27c (P-37): teks "Langkah ke-{n}" untuk jawaban benar langkah Urutkan di pembahasan dan statistik. */
export const teksLangkahKe = (n: number): string => `Langkah ke-${n}`;

/**
 * JS-27 (P-37, P-50): jawaban benar satu butir untuk bentuk yang dinilai per butir: label kelompok (Kelompokkan),
 * "Langkah ke-{n}" (Urutkan, `i` = posisi di urutan benar), atau teks butir kanan pasangannya (Pasangkan).
 */
export function tepatButir1(l1: IsiNilai1, o: ButirNilai1, i: number): { tepat?: string } {
  if (l1.bentuk === "kelompok" && l1.kelompok) return { tepat: l1.kelompok[o.kelompok ?? 0] };
  if (l1.bentuk === "urut") return { tepat: teksLangkahKe(i + 1) };
  if (l1.bentuk === "pasang") return { tepat: l1.kanan?.find((b) => b.id === o.pasangan)?.teks ?? "" };
  return {};
}

/** JS-27 (P-14): "Langkah 1 benar" berarti Langkah 1 mendapat 40 poin, untuk semua bentuk. */
export function langkah1Tepat(poin: number): boolean {
  return poin === POIN.langkah1Benar;
}

/** Nilai yang menentukan peringkat. */
export type DataPeringkat = Pick<PemainRingkas, "skor" | "waktuSkorMs" | "langkah1Benar" | "urutanGabung">;

/** Pembanding untuk `Array.prototype.sort`: skor, lalu waktu skor, lalu Langkah 1 benar, lalu urutan bergabung. */
export function bandingkanPeringkat(a: DataPeringkat, b: DataPeringkat): number {
  return (
    b.skor - a.skor || // 1) skor lebih tinggi
    a.waktuSkorMs - b.waktuSkorMs || // 2) lebih dulu mencapai skor itu
    b.langkah1Benar - a.langkah1Benar || // 3) lebih banyak Langkah 1 benar
    a.urutanGabung - b.urutanGabung // 4) lebih dulu bergabung
  );
}

/**
 * Salinan berurut dengan nomor peringkat 1..n. Larik dan objek asal tidak diubah.
 * Dua pemain dengan keempat nilai sama adalah kesalahan pemakaian (`urutanGabung` selalu unik).
 */
export function hitungPeringkat<T extends DataPeringkat>(pemain: readonly T[]): (T & { peringkat: number })[] {
  const urut = pemain.slice().sort(bandingkanPeringkat);
  for (let i = 1; i < urut.length; i++) {
    if (bandingkanPeringkat(urut[i - 1], urut[i]) === 0) {
      throw new RangeError("hitungPeringkat: dua pemain tidak bisa dibedakan (urutanGabung ganda)");
    }
  }
  return urut.map((p, i) => ({ ...p, peringkat: i + 1 }));
}

// ---------------------------------------------------------------------------------------------
// Skill (PRD 8.5; P-14 sampai P-17 dan P-19)

/** Muatan maksimum dan lama aktif setiap skill. `lamaMs` null berarti sekali pakai. */
export const SKILL = {
  lari: { muatanMaks: 2, lamaMs: 6000 },
  kompas: { muatanMaks: 2, lamaMs: 20000 },
  petunjuk: { muatanMaks: 2, lamaMs: null },
  teropong: { muatanMaks: 1, lamaMs: 30000 },
  angkot: { muatanMaks: 1, lamaMs: null },
} as const satisfies Record<SkillId, { muatanMaks: number; lamaMs: number | null }>;

/** Jeda paling singkat antarpemakaian skill yang sama. */
export const JEDA_SKILL_MS = 2000;

export interface PermintaanSkill {
  skill: SkillId;
  now: number;
  /** Dari `PengaturanRuang.skillAktif`: skill yang tidak dimatikan guru. */
  skillAktif: readonly SkillId[];
  keadaan: KeadaanSkill;
  /** Langkah dialog kejadian yang sedang terbuka, atau null bila tidak ada dialog. */
  langkahDialog: 1 | 2 | null;
}

/**
 * Skill boleh dipakai bila aktif di ruang, muatannya ada, jeda 2 detik sejak pemakaian skill yang sama
 * sudah lewat, dan tidak ada dialog terbuka. Petunjuk sebaliknya hanya dipakai di Langkah 1 dialog.
 * JS-09 (P-2, D-1a): skill berdurasi yang masih aktif tidak bisa dipakai lagi sampai selesai.
 */
export function bolehPakaiSkill(p: PermintaanSkill): boolean {
  if (!p.skillAktif.includes(p.skill)) return false;
  if (!(p.keadaan.muatan[p.skill] > 0)) return false;
  const terakhir = p.keadaan.terakhirPakaiMs[p.skill];
  if (terakhir !== undefined && p.now - terakhir < JEDA_SKILL_MS) return false;
  const aktifSampai = p.keadaan.aktifSampaiMs[p.skill];
  if (aktifSampai !== undefined && aktifSampai > p.now) return false;
  return p.skill === "petunjuk" ? p.langkahDialog === 1 : p.langkahDialog === null;
}

/**
 * Memakai skill: muatan berkurang 1, waktu pakai dicatat, dan skill berdurasi aktif sampai now + lama.
 * Pemakaian yang ditolak mengembalikan objek keadaan yang sama, tanpa perubahan.
 */
export function pakaiSkill(p: PermintaanSkill): { diterima: boolean; keadaan: KeadaanSkill } {
  if (!bolehPakaiSkill(p)) return { diterima: false, keadaan: p.keadaan };
  const { lamaMs } = SKILL[p.skill];
  return {
    diterima: true,
    keadaan: {
      muatan: { ...p.keadaan.muatan, [p.skill]: p.keadaan.muatan[p.skill] - 1 },
      aktifSampaiMs: lamaMs === null ? { ...p.keadaan.aktifSampaiMs } : { ...p.keadaan.aktifSampaiMs, [p.skill]: p.now + lamaMs },
      terakhirPakaiMs: { ...p.keadaan.terakhirPakaiMs, [p.skill]: p.now },
    },
  };
}

/** Muatan Kompas sesudah jawaban Langkah 2 "tepat": bertambah 1, paling banyak 2. */
export function tambahMuatanKompas(muatan: number): number {
  return Math.min(SKILL.kompas.muatanMaks, muatan + 1);
}

/** JS-09 (P-1): skill P0. Sejak JS-18 dipakai untuk kolom kanan tombol laptop (P-28); urutan tampil memakai SKILL_URUT. */
export const SKILL_P0 = ["lari", "kompas", "petunjuk"] as const satisfies readonly SkillId[];
export type SkillP0 = (typeof SKILL_P0)[number];

/**
 * JS-18 (P-1): kelima skill menurut urutan tampil di HUD, tanda tombol papan ketik (`1` sampai `5`), dialog Ruang baru,
 * detail ruang, dan hasil.
 */
export const SKILL_URUT = ["lari", "kompas", "petunjuk", "teropong", "angkot"] as const satisfies readonly SkillId[];

/** JS-09 (P-1): isi setiap jenis kotak bantuan. Kotak teropong dan karcis ada di peta sejak JS-18 (PC-2). */
export const SKILL_KOTAK = {
  sepatu: "lari",
  kompas: "kompas",
  buku: "petunjuk",
  teropong: "teropong",
  karcis: "angkot",
} as const satisfies Record<KotakJenis, SkillId>;

/** JS-09 (P-4): server tetap memakai kecepatan lari untuk laporan gerak sampai 500 ms sesudah Lari cepat berakhir. */
export const TOLERANSI_LARI_MS = 500;

export function lariBerlaku(aktifSampai: number | undefined, now: number): boolean {
  return aktifSampai !== undefined && now <= aktifSampai + TOLERANSI_LARI_MS;
}

// ---------------------------------------------------------------------------------------------
// Kotak bantuan (PRD 8.5; Architecture 8.5; P-18)

export const KOTAK = { munculLagiMs: 90_000, jangkauanPx: 12 } as const;

/** Kotak siap diambil pemain ini bila belum pernah diambilnya, atau 90 detik sudah lewat. */
export function kotakSiap(waktuAmbilMs: number, now: number, sudahDiambil: boolean): boolean {
  return !sudahDiambil || now - waktuAmbilMs >= KOTAK.munculLagiMs;
}

/** Jarak posisi pemain (titik kaki) ke pusat ubin kotak paling jauh 12 piksel. */
export function dapatMengambilKotak(jarakPx: number): boolean {
  return jarakPx <= KOTAK.jangkauanPx;
}

/** Pusat ubin (x, y) dalam piksel logis (ubin 16 piksel). */
function pusatUbinPx(u: { x: number; y: number }): Posisi {
  return { x: u.x * 16 + 8, y: u.y * 16 + 8 };
}

/** JS-09 (P-3): jarak terdekat titik `p` ke ruas lurus `a` ke `b`; ruas sepanjang 0 diperlakukan sebagai titik `a`. */
export function jarakRuas(a: Posisi, b: Posisi, p: Posisi): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const panjang2 = dx * dx + dy * dy;
  const s = panjang2 > 0 ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / panjang2)) : 0;
  return Math.hypot(a.x + s * dx - p.x, a.y + s * dy - p.y);
}

/** JS-09 (P-3): ruas gerak dari `dari` ke `ke` (titik kaki) lewat paling jauh 12 piksel dari pusat ubin kotak. */
export function kotakDilewati(dari: Posisi, ke: Posisi, kotak: { x: number; y: number }): boolean {
  return dapatMengambilKotak(jarakRuas(dari, ke, pusatUbinPx(kotak)));
}

// ---------------------------------------------------------------------------------------------
// Kejadian: penempatan, keterlihatan, jangkauan (PRD 8.3; Architecture 8.3; P-20 sampai P-23)

/** Kotak pandangan yang sama untuk semua pemain (Design System 3.2). */
export const PANDANGAN = { lebar: 320, tinggi: 180 } as const;

/** 1,5 ubin (24 piksel) ditambah toleransi 8 piksel. */
export const JANGKAUAN_PERIKSA_PX = 32;
/** Layar pemain menganggap kejadian dalam jangkauan pada 24 piksel, di bawah batas server (JS-08, P-21). */
export const JANGKAUAN_KLIEN_PX = 24;

/** Jarak lurus dua titik dalam piksel logis. */
export function jarak(a: Posisi, b: Posisi): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/**
 * Memberi setiap kejadian satu titik di zonanya, atau dua titik berbeda bila `jumlahTitik` 2 (ruang lebih dari
 * 50 pemain; JS-08, P-8), tanpa titik terpakai dua kali. Kejadian diproses menurut kode; calon titik dikocok
 * dengan `kocok` berbenih (benihRuang, kode), lalu calon pertama (dan kedua) dipakai. Dengan `jumlahTitik` 1
 * hasilnya sama persis dengan JS-02. Hasil mengikuti urutan daftar masukan dan selalu sama untuk benih dan
 * daftar yang sama.
 */
export function tempatkanKejadian(
  benihRuang: number | string,
  titikPerZona: Readonly<Partial<Record<ZonaId, readonly TitikPeta[]>>>,
  kejadian: readonly Pick<IsiKejadian, "kode" | "zona">[],
  jumlahTitik: 1 | 2 = 1,
): { kode: string; titik: TitikPeta; titikKedua?: TitikPeta }[] {
  if (jumlahTitik !== 1 && jumlahTitik !== 2) throw new RangeError("tempatkanKejadian: jumlahTitik harus 1 atau 2");
  const terpakai = new Set<string>();
  const hasil = new Map<string, TitikPeta[]>();
  const urut = kejadian.slice().sort((a, b) => (a.kode < b.kode ? -1 : a.kode > b.kode ? 1 : 0));
  for (const k of urut) {
    if (hasil.has(k.kode)) throw new RangeError(`tempatkanKejadian: kode ${k.kode} ganda`);
    const calon = (titikPerZona[k.zona] ?? []).filter((t) => !terpakai.has(t.id));
    if (calon.length < jumlahTitik) {
      throw new GalatInti("TITIK_TIDAK_CUKUP", `zona ${k.zona} kekurangan titik untuk ${k.kode}`);
    }
    const pilihan = kocok(calon, benih(benihRuang, k.kode)).slice(0, jumlahTitik);
    for (const t of pilihan) terpakai.add(t.id);
    hasil.set(k.kode, pilihan);
  }
  return kejadian.map((k) => {
    const [titik, titikKedua] = hasil.get(k.kode) as TitikPeta[];
    return jumlahTitik === 2 ? { kode: k.kode, titik, titikKedua } : { kode: k.kode, titik };
  });
}

/**
 * Titik terlihat bila berada di kotak pandangan 320 × 180 yang berpusat di posisi pemain dan dijepit
 * ke tepi peta. Tepi kotak termasuk. Semua nilai dalam piksel logis.
 */
export function terlihatDiLayar(posPemain: Posisi, titik: Posisi, lebarPetaPx: number, tinggiPetaPx: number): boolean {
  const kiri = Math.max(0, Math.min(posPemain.x - PANDANGAN.lebar / 2, lebarPetaPx - PANDANGAN.lebar));
  const atas = Math.max(0, Math.min(posPemain.y - PANDANGAN.tinggi / 2, tinggiPetaPx - PANDANGAN.tinggi));
  return titik.x >= kiri && titik.x <= kiri + PANDANGAN.lebar && titik.y >= atas && titik.y <= atas + PANDANGAN.tinggi;
}

/** Kejadian belum selesai yang paling dekat (jarak lurus); bila sama jauh, kode terkecil. */
export function kejadianTerdekat<T extends { kode: string; x: number; y: number; selesai: boolean }>(
  posPemain: Posisi,
  daftar: readonly T[],
): T | null {
  let terbaik: T | null = null;
  let jarakTerbaik = Infinity;
  for (const k of daftar) {
    if (k.selesai) continue;
    const d = (k.x - posPemain.x) ** 2 + (k.y - posPemain.y) ** 2;
    if (d < jarakTerbaik || (d === jarakTerbaik && terbaik !== null && k.kode < terbaik.kode)) {
      terbaik = k;
      jarakTerbaik = d;
    }
  }
  return terbaik;
}

/**
 * JS-09 (P-5): sasaran Kompas, yaitu titik dengan jarak lurus terkecil dari `pos` ke pusat titik di antara semua titik
 * kejadian yang belum selesai; seri diputus kode kejadian terkecil, lalu id titik terkecil. Null bila semua selesai.
 */
export function sasaranKompas(
  pos: Posisi,
  daftar: readonly { kode: string; selesai: boolean; titik: readonly { id: string; x: number; y: number }[] }[],
): { kode: string; titikId: string; x: number; y: number } | null {
  const calon: { kode: string; titikId: string; x: number; y: number; ux: number; uy: number; selesai: boolean }[] = [];
  for (const k of daftar) {
    if (k.selesai) continue;
    for (const t of k.titik) {
      const p = pusatUbinPx(t);
      calon.push({ kode: k.kode, titikId: t.id, x: p.x, y: p.y, ux: t.x, uy: t.y, selesai: false });
    }
  }
  calon.sort((a, b) => (a.kode < b.kode ? -1 : a.kode > b.kode ? 1 : a.titikId < b.titikId ? -1 : a.titikId > b.titikId ? 1 : 0));
  const t = kejadianTerdekat(pos, calon);
  return t ? { kode: t.kode, titikId: t.titikId, x: t.ux, y: t.uy } : null;
}

/** JS-09 (P-5): pemain tiba di sasaran Kompas bila jaraknya ke pusat titik paling jauh 32 piksel. */
export function kompasTiba(pos: Posisi, titik: { x: number; y: number }): boolean {
  return jarak(pos, pusatUbinPx(titik)) <= JANGKAUAN_PERIKSA_PX;
}

/** Tombol Periksa aktif bila jarak pemain ke titik kejadian paling jauh 32 piksel. */
export function dapatMemeriksa(jarakPx: number): boolean {
  return jarakPx <= JANGKAUAN_PERIKSA_PX;
}

// ---------------------------------------------------------------------------------------------
// Teropong, Angkot, dan lompatan (JS-18, P-2, P-3, dan P-5)

/** JS-18 (P-2): layar pemain menganggap pemain di halte pada 24 piksel; server menerima sampai 32 (24 + 8, seperti Periksa). */
export const JANGKAUAN_HALTE_KLIEN_PX = 24;
export const JANGKAUAN_HALTE_PX = 32;
/** JS-18 (P-3): radius Teropong 12 ubin. */
export const RADIUS_TEROPONG_PX = 192;

/** JS-18 (P-2): titik kaki di ubin halte (16x + 8, 16y + 12), tempat pemain tiba sesudah naik Angkot. */
export function titikHalte(h: { x: number; y: number }): Posisi {
  return { x: h.x * 16 + 8, y: h.y * 16 + 12 };
}

/**
 * JS-18 (P-2): halte yang pusat ubinnya paling dekat dengan titik kaki `pos` dan berjarak paling jauh `batasPx` piksel,
 * atau null; seri diputus id terkecil.
 */
export function halteDekat<T extends { id: string; x: number; y: number }>(pos: Posisi, daftar: readonly T[], batasPx: number): T | null {
  let terbaik: T | null = null;
  let jarakTerbaik = Infinity;
  for (const h of daftar) {
    const d = jarak(pos, pusatUbinPx(h));
    if (d > batasPx) continue;
    if (d < jarakTerbaik || (d === jarakTerbaik && terbaik !== null && h.id < terbaik.id)) {
      terbaik = h;
      jarakTerbaik = d;
    }
  }
  return terbaik;
}

/** JS-18 (P-3): titik kejadian di dalam radius Teropong: jarak titik kaki ke pusat ubin titik paling jauh 192 piksel. */
export function dalamTeropong(pos: Posisi, titik: { x: number; y: number }): boolean {
  return jarak(pos, pusatUbinPx(titik)) <= RADIUS_TEROPONG_PX;
}

/**
 * JS-18 (P-5): dua posisi berselang `dtMs` lebih jauh daripada yang mungkin dengan Lari cepat dan anggaran jarak, yaitu
 * lebih dari 64 + 144 × dtMs / 1000 piksel (136 piksel untuk dtMs 500). Dipakai untuk pemain lain dan titik layar kelas.
 */
export function melompat(a: Posisi, b: Posisi, dtMs: number): boolean {
  return jarak(a, b) > 64 + (144 * dtMs) / 1000;
}

// ---------------------------------------------------------------------------------------------
// Batas pesan dan ruang (Architecture 6.6; PRD JFR-01; P-39)

export const BATAS = {
  pesanByte: 2048,
  pesanPerDetik: 20,
  // JS-15 (D-7 a): semula 40. Jaringan yang tersendat bisa mengirim belasan detik gerak sekaligus; 200 menampungnya,
  // sedangkan rata-rata tetap 20 per detik dan banjir sungguhan tetap ditutup sesudah 10 pelanggaran.
  lonjakan: 200,
  pelanggaranGalat: 3,
  jendelaPelanggaranMs: 10_000,
  pelanggaranTutup: 10,
  pemainMaks: 100, // JS-03, Permintaan C-8 (bawaan tetap 40)
  pemainMaksNomorAbsen: 50, // mode nomor absen hanya untuk ruang sampai 50 pemain (KT-02)
  ruangBesarLebihDari: 50, // ruang lebih dari 50 pemain memakai frekuensi gerak lebih rendah
  durasiMenit: [5, 10, 15, 20], // 5 sejak JS-25
  terlambatMenit: 5,
  nomorAbsenMin: 1,
  nomorAbsenMaks: 50,
  duniaTerdekat: 24, // isi `dunia` paling banyak 24 pemain terdekat
  gerakPerDetik: 10,
  gerakPerDetikRuangBesar: 6,
  gerakDiamPerDetik: 1,
  pingMs: 5000,
  haloMs: 10_000,
} as const;

/** 31 huruf dan angka kode ruang, tanpa 0, O, 1, I, dan L (spesifikasi JS-03, P-10). */
export const ABJAD_KODE = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export const POLA_KODE_RUANG = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{5}$/;

/** Kode yang diketik: huruf kecil menjadi besar; spasi dan tanda hubung dibuang (P-11). */
/** JS-16b (P-12, P-13): kode masuk ulang 6 karakter dari ABJAD_KODE; huruf kecil diterima lalu dinormalkan. */
export const PANJANG_KODE_MASUK_ULANG = 6;
export const POLA_KODE_MASUK_ULANG = /^[A-Za-z0-9]{6}$/;
export function normalkanKodeMasukUlang(masukan: string): string {
  return masukan.trim().toUpperCase();
}

export function normalkanKode(masukan: string): string {
  return masukan.toUpperCase().replace(/[\s-]+/g, "");
}

/** Frekuensi laporan `gerak` saat bergerak: 10 per detik, atau 6 per detik di ruang lebih dari 50 pemain. */
export function frekuensiGerak(batasPemain: number): number {
  return batasPemain > BATAS.ruangBesarLebihDari ? BATAS.gerakPerDetikRuangBesar : BATAS.gerakPerDetik;
}
