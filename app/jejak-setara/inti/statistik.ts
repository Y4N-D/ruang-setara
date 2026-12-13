// Statistik per kejadian lintas ruang (spesifikasi JS-13, P-5 sampai P-14 dan P-18): skema jawaban API, saringan,
// penyusun murni dari baris agregat, median dari hitungan per detik, kategori indeks kesulitan, dan urutan tabel.
// Murni: tanpa DOM, React, jam, atau API Workers; dipakai server, konsol, dan uji.
import { z } from "zod";
import { butirNilai1, butirTepat1, kalimatSusun, langkah1Tepat, poinLangkah1, tepatButir1, uraiJawaban1, type IsiNilai1 } from "./aturan";
import { persen, rataRata, WAKTU_MAKS } from "./hasil";
import { BENTUK_BARU, bentukBanyak } from "./protokol";
import { labelSah, normalkanLabel } from "./ruang";

/** Versi dengan jawaban selesai kurang dari ini bertanda "Data sedikit" (P-19, usulan 7a). */
export const STATISTIK_SEDIKIT = 10;
/** Rentang ringkasan dasbor (P-26) dan rentang bawaan halaman Statistik (P-17, D-2a), dalam hari. */
export const HARI_RINGKASAN = 30;
export const HARI_MS = 86_400_000;

const bulat = () => z.number().int().min(0);
const persenNull = z.number().min(0).max(100).nullable();
const tingkat = z.enum(["tepat", "kurang", "berisiko"]);

export const skemaStatistikKejadian = z.object({
  kode: z.string(),
  judul: z.string(),
  zona: z.string(),
  versi: z.number().int().min(1),
  pertanyaan1: z.string(),
  pertanyaan2: z.string(),
  dijawab: bulat(),
  selesai: bulat(),
  benar1: bulat(),
  ketepatan1: persenNull,
  // JS-27: 2–6 butir menurut bentuk; `tepat` = label kelompok benar (Kelompokkan), dan `n` = pemain yang benar untuk
  // bentuk yang dinilai per butir (Kelompokkan) atau pemain yang memilihnya (bentuk lain).
  pilihan1: z.array(z.object({ id: z.string(), teks: z.string(), benar: z.boolean(), n: bulat(), tepat: z.string().optional() })).min(2).max(6),
  pilihan2: z.array(z.object({ id: z.string(), teks: z.string(), tingkat, n: bulat() })).length(3),
  tingkat: z.object({ tepat: persenNull, kurang: persenNull, berisiko: persenNull }),
  penuh: bulat(),
  indeksKesulitan: z.number().min(0).max(1).nullable(),
  medianDetik: bulat().nullable(),
  keliruTerbanyak: z.string().nullable(),
  petunjuk: persenNull,
  // JS-27 (P-50): hanya untuk kejadian berbentuk baru; pilihan agar konsol tetap membaca Worker lama.
  bentuk1: z.enum(BENTUK_BARU).optional(),
  poin1Rata: z.number().min(0).max(40).nullable().optional(),
  terlewatTerbanyak: z.string().nullable().optional(), // JS-27b (P-50): Pilih beberapa
  salahTerbanyak: z.string().nullable().optional(), // JS-27b (P-50): Kelompokkan
  susunanKeliru: z.string().nullable().optional(), // JS-27d (P-50): kalimat Susun kata keliru terbanyak
});
export type StatistikKejadian = z.infer<typeof skemaStatistikKejadian>;

export const skemaStatistik = z.object({
  cakupan: z.object({ ruang: bulat(), pemain: bulat(), jawaban: bulat() }),
  kejadian: z.array(skemaStatistikKejadian),
  paket: z.array(z.object({ id: z.string(), nama: z.string() })),
});
export type Statistik = z.infer<typeof skemaStatistik>;

// ---------------------------------------------------------------------------------------------
// Saringan (P-11)

export interface SaringanStatistik {
  dari: number | null;
  sampai: number | null;
  label: string | null;
  guru: string | null;
  paket: string | null;
}

const POLA_ID_GURU = /^[A-Za-z0-9_-]{1,64}$/;
const POLA_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function bacaWaktu(nilai: string | null): number | null | "salah" {
  if (nilai === null) return null;
  if (!/^\d{1,16}$/.test(nilai)) return "salah";
  const n = Number(nilai);
  return n <= WAKTU_MAKS ? n : "salah";
}

/** Parameter `GET /api/statistik/kejadian`; `guru` hanya dibaca untuk admin. Parameter tidak sah menghasilkan null (400). */
export function bacaSaringanStatistik(p: URLSearchParams, admin: boolean): SaringanStatistik | null {
  const dari = bacaWaktu(p.get("dari"));
  const sampai = bacaWaktu(p.get("sampai"));
  if (dari === "salah" || sampai === "salah" || (dari !== null && sampai !== null && dari >= sampai)) return null;
  let label: string | null = null;
  const labelMentah = p.get("label");
  if (labelMentah !== null) {
    label = normalkanLabel(labelMentah);
    if (!labelSah(label)) return null;
  }
  let guru: string | null = null;
  const guruMentah = p.get("guru");
  if (guruMentah !== null && admin) {
    if (!POLA_ID_GURU.test(guruMentah)) return null;
    guru = guruMentah;
  }
  let paket: string | null = null;
  const paketMentah = p.get("paket");
  if (paketMentah !== null) {
    if (!POLA_UUID.test(paketMentah)) return null;
    paket = paketMentah;
  }
  return { dari, sampai, label, guru, paket };
}

// ---------------------------------------------------------------------------------------------
// Penyusun (P-5 sampai P-10, P-14)

/** Satu baris hasil kueri statistik: jenis 0 = jumlah per versi dan pilihan; jenis 1 = jumlah per versi dan detik. */
export interface BarisAgregat {
  jenis: number;
  v: string;
  o1: string | null;
  o2: string | null;
  detik: number | null;
  n: number;
  np: number | null;
  pt: number | null;
}

const skemaIsiStatistik = z.object({
  judul: z.string(),
  zona: z.string(),
  langkah1: z.object({
    bentuk: z.enum(BENTUK_BARU).optional(), // JS-27: tanpa isian berarti Pilih satu
    pertanyaan: z.string(),
    kelompok: z.array(z.string()).optional(), // JS-27b: label Kelompokkan
    opsi: z.array(z.object({ id: z.string(), teks: z.string(), benar: z.boolean().optional(), kelompok: z.number().optional(), pasangan: z.string().optional() })).min(2).max(6).optional(),
    kanan: z.array(z.object({ id: z.string(), teks: z.string() })).optional(), // JS-27c: butir kanan Pasangkan
    // JS-27d (P-9): Susun kata memakai kepingan dan susunan sebagai ganti `opsi`.
    awalan: z.string().optional(),
    kepingan: z.array(z.object({ id: z.string(), teks: z.string() })).min(4).max(6).optional(),
    susunan: z.array(z.array(z.string())).min(1).max(3).optional(),
  }).refine((l) => (l.bentuk === "susun" ? l.kepingan !== undefined && l.susunan !== undefined : l.opsi !== undefined)),
  langkah2: z.object({ pertanyaan: z.string(), opsi: z.array(z.object({ id: z.string(), teks: z.string(), tingkat })).length(3) }),
});

/** Isi versi terbit dari D1 (`kejadian_versi`), dengan `isi_json` yang belum diurai. */
export interface VersiStatistik {
  id: string;
  kode: string;
  nomor: number;
  isi_json: string;
}

/** Nomor urut kode kejadian (`K-13` → 13); kode lain di akhir. */
export function nomorKode(kode: string): number {
  const m = /^K-(\d{1,4})$/.exec(kode);
  return m ? Number(m[1]) : Number.MAX_SAFE_INTEGER;
}

/** Median dari hitungan per detik [detik, jumlah] (P-6); jumlah genap: rata-rata dua nilai tengah, dibulatkan. */
export function medianDetik(hitungan: readonly (readonly [number, number])[]): number | null {
  const urut = hitungan.filter(([, n]) => n > 0).sort((a, b) => a[0] - b[0]);
  const total = urut.reduce((s, [, n]) => s + n, 0);
  if (total === 0) return null;
  const ke = (k: number) => {
    let lewat = 0;
    for (const [d, n] of urut) {
      if (k < lewat + n) return d;
      lewat += n;
    }
    return urut[urut.length - 1][0];
  };
  return Math.round((ke(Math.floor((total - 1) / 2)) + ke(Math.floor(total / 2))) / 2);
}

/** Kategori dari indeks yang sudah dibulatkan dua angka (P-9). */
export function kategoriKesulitan(indeks: number): "sulit" | "sedang" | "mudah" {
  return indeks < 0.3 ? "sulit" : indeks <= 0.7 ? "sedang" : "mudah";
}

interface Kumpulan {
  versi: VersiStatistik;
  isi: z.infer<typeof skemaIsiStatistik>;
  n1: Map<string, number>;
  n2: Map<string, number>;
  dijawab: number;
  selesai: number;
  benar1: number;
  /** JS-27 (P-50): jumlah poin Langkah 1 semua jawaban, untuk rata-rata. */
  poin1: number;
  penuh: number;
  np: number;
  pt: number;
  detik: [number, number][];
  /** JS-27d (P-50): jumlah per jawaban Susun kata yang keliru. */
  keliru: Map<string, number>;
}

/** JS-27 (P-37, P-50): bentuk yang dinilai per butir; `n` setiap butir = pemain yang benar. */
const PER_BUTIR: ReadonlySet<string> = new Set(["kelompok", "urut", "pasang", "susun"]);

/** JS-27d (P-50): kalimat Susun kata keliru terbanyak; seri diputus jawaban ringkas terkecil supaya tetap. */
function susunanKeliru(l1: IsiNilai1, keliru: ReadonlyMap<string, number>): string | null {
  let terbaik: [string, number] | null = null;
  for (const [j, n] of keliru) if (terbaik === null || n > terbaik[1] || (n === terbaik[1] && j < terbaik[0])) terbaik = [j, n];
  return terbaik ? kalimatSusun(l1, terbaik[0].split(",")) : null;
}

/** Menyusun statistik per versi dari baris agregat dan isi versi; baris tanpa isi versi yang sah dilewati (P-14). */
export function susunStatistik(baris: readonly BarisAgregat[], versi: readonly VersiStatistik[]): StatistikKejadian[] {
  const isi = new Map<string, Kumpulan>();
  for (const v of versi) {
    let data: unknown;
    try {
      data = JSON.parse(v.isi_json);
    } catch {
      continue;
    }
    const hasil = skemaIsiStatistik.safeParse(data);
    if (!hasil.success) continue;
    isi.set(v.id, { versi: v, isi: hasil.data, n1: new Map(), n2: new Map(), dijawab: 0, selesai: 0, benar1: 0, poin1: 0, penuh: 0, np: 0, pt: 0, detik: [], keliru: new Map() });
  }
  for (const b of baris) {
    const x = isi.get(b.v);
    if (!x) continue;
    if (b.jenis === 1) {
      if (b.detik !== null) x.detik.push([Math.max(0, b.detik), b.n]);
      continue;
    }
    const l1 = x.isi.langkah1;
    // JS-27b (P-41, P-50): Pilih beberapa dan Kelompokkan menyimpan jawaban ringkas berisi beberapa id; `n1` menghitung
    // pemilih (Pilih beberapa) atau pemain yang benar (Kelompokkan) setiap butir. Bentuk lain memakai satu id.
    // JS-27c: Urutkan dan Pasangkan dihitung seperti Kelompokkan (pemain yang benar setiap langkah atau butir kiri).
    const isian = bentukBanyak(l1.bentuk) ? uraiJawaban1(b.o1 ?? "") : [[b.o1 ?? ""]];
    const butir = isian.map(([id]) => butirNilai1(l1).find((o) => o.id === id));
    if (butir.some((o) => !o)) continue;
    const poin1 = poinLangkah1(l1, b.o1 ?? "");
    const tepat1 = langkah1Tepat(poin1);
    x.dijawab += b.n;
    const dihitung = PER_BUTIR.has(l1.bentuk ?? "") ? butirTepat1(l1, b.o1 ?? "") : butir.map((o) => o?.id ?? "");
    for (const id of dihitung) x.n1.set(id, (x.n1.get(id) ?? 0) + b.n);
    // JS-27d (P-50): kalimat Susun kata yang keliru dihitung per jawaban ringkas.
    if (l1.bentuk === "susun" && !tepat1) x.keliru.set(b.o1 ?? "", (x.keliru.get(b.o1 ?? "") ?? 0) + b.n);
    x.poin1 += poin1 * b.n;
    if (tepat1) x.benar1 += b.n;
    x.np += b.np ?? 0;
    x.pt += b.pt ?? 0;
    const o2 = b.o2 === null ? undefined : x.isi.langkah2.opsi.find((o) => o.id === b.o2);
    if (!o2) continue;
    x.selesai += b.n;
    x.n2.set(o2.id, (x.n2.get(o2.id) ?? 0) + b.n);
    if (tepat1 && o2.tingkat === "tepat") x.penuh += b.n;
  }
  const daftar: StatistikKejadian[] = [];
  for (const x of isi.values()) {
    if (x.dijawab === 0) continue;
    const l1 = x.isi.langkah1;
    // JS-27d (P-50): kepingan Susun kata menurut urutan asli di bank; `n` = pemain yang menaruhnya di posisi yang sama
    // dengan susunan benar terdekat.
    const pilihan1 = butirNilai1(l1).map((o, i) => ({ id: o.id, teks: o.teks ?? "", benar: o.benar ?? false, n: x.n1.get(o.id) ?? 0, ...tepatButir1(l1, o, i) }));
    // JS-27b (P-50): benar yang paling jarang dipilih (Pilih beberapa) dan butir yang paling jarang benar (Kelompokkan).
    const palingJarang = (daftar: typeof pilihan1) => daftar.reduce<(typeof pilihan1)[number] | null>((m, o) => (o.n < x.dijawab && (m === null || o.n < m.n) ? o : m), null)?.id ?? null;
    const pilihan2 = x.isi.langkah2.opsi.map((o) => ({ id: o.id, teks: o.teks, tingkat: o.tingkat, n: x.n2.get(o.id) ?? 0 }));
    const perTingkat = (t: string) => pilihan2.filter((o) => o.tingkat === t).reduce((s, o) => s + o.n, 0);
    let keliru: { id: string; n: number } | null = null;
    if (!PER_BUTIR.has(l1.bentuk ?? "")) for (const o of pilihan1) if (!o.benar && o.n > 0 && (keliru === null || o.n > keliru.n)) keliru = { id: o.id, n: o.n };
    daftar.push({
      kode: x.versi.kode,
      judul: x.isi.judul,
      zona: x.isi.zona,
      versi: x.versi.nomor,
      pertanyaan1: x.isi.langkah1.pertanyaan,
      pertanyaan2: x.isi.langkah2.pertanyaan,
      dijawab: x.dijawab,
      selesai: x.selesai,
      benar1: x.benar1,
      ketepatan1: persen(x.benar1, x.dijawab),
      pilihan1,
      pilihan2,
      tingkat: { tepat: persen(perTingkat("tepat"), x.selesai), kurang: persen(perTingkat("kurang"), x.selesai), berisiko: persen(perTingkat("berisiko"), x.selesai) },
      penuh: x.penuh,
      indeksKesulitan: x.selesai > 0 ? Math.round((x.penuh / x.selesai) * 100) / 100 : null,
      medianDetik: x.selesai > 0 ? medianDetik(x.detik) : null,
      keliruTerbanyak: keliru?.id ?? null,
      petunjuk: persen(x.pt, x.np),
      ...(l1.bentuk ? { bentuk1: l1.bentuk, poin1Rata: rataRata(x.poin1, x.dijawab) } : {}),
      ...(l1.bentuk === "beberapa" ? { terlewatTerbanyak: palingJarang(pilihan1.filter((o) => o.benar)) } : {}),
      ...(PER_BUTIR.has(l1.bentuk ?? "") && l1.bentuk !== "susun" ? { salahTerbanyak: palingJarang(pilihan1) } : {}),
      ...(l1.bentuk === "susun" ? { susunanKeliru: susunanKeliru(l1, x.keliru) } : {}),
    });
  }
  return urutStatistik(daftar, "kode");
}

// ---------------------------------------------------------------------------------------------
// Urutan tabel (P-18) dan tanggal bawaan (P-17)

export type UrutanStatistik = "kode" | "sulit" | "ketepatan" | "dijawab";

export function urutStatistik(daftar: readonly StatistikKejadian[], urutan: UrutanStatistik): StatistikKejadian[] {
  const kode = (a: StatistikKejadian, b: StatistikKejadian) => nomorKode(a.kode) - nomorKode(b.kode) || (a.kode < b.kode ? -1 : a.kode > b.kode ? 1 : 0) || b.versi - a.versi;
  const nilai = (x: number | null) => (x === null ? Number.POSITIVE_INFINITY : x);
  return [...daftar].sort((a, b) => {
    if (urutan === "sulit") return nilai(a.indeksKesulitan) - nilai(b.indeksKesulitan) || kode(a, b);
    if (urutan === "ketepatan") return nilai(a.ketepatan1) - nilai(b.ketepatan1) || kode(a, b);
    if (urutan === "dijawab") return b.dijawab - a.dijawab || kode(a, b);
    return kode(a, b);
  });
}

/** Tanggal `YYYY-MM-DD` sejumlah hari sebelum tanggal kalender yang diberikan (bulan 0–11), tanpa zona waktu. */
export function tanggalMundur(tahun: number, bulan: number, tanggal: number, hari: number): string {
  const d = new Date(Date.UTC(tahun, bulan, tanggal - hari));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
}
