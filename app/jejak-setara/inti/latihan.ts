// Latihan sendiri (spesifikasi JS-28, P-1 sampai P-18; bagian "Data, protokol, API, dan migrasi"). Satu sumber aturan
// kode latihan, isian API, batas lingkungan, dan hari WITA untuk konsol, Worker, dan uji. Murni: tanpa jam dan acak.
import { z } from "zod";
import { ABJAD_KODE } from "./aturan";

/** P-1: 6 karakter dari ABJAD_KODE. */
export const POLA_KODE_LATIHAN = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/;
export const LABEL_LATIHAN_MAKS = 40;
/** P-3 dan D-8: masa berlaku yang bisa dipilih; bawaan 7 hari. */
export const MASA_LATIHAN_HARI = [1, 3, 7, 14] as const;
export type MasaLatihan = (typeof MASA_LATIHAN_HARI)[number];
export const MASA_LATIHAN_BAWAAN: MasaLatihan = 7;
export const BATAS_HARIAN_LATIHAN = { min: 10, maks: 200, bawaan: 60 } as const;
/** P-4: kode aktif per guru; admin tidak dibatasi. */
export const KODE_AKTIF_GURU_MAKS = 5;
export const DURASI_LATIHAN = [5, 10] as const;
export type DurasiLatihan = (typeof DURASI_LATIHAN)[number];
/** P-27: total jeda satu sesi. */
export const JEDA_LATIHAN_MAKS_MS = 300_000;
/** P-16: sesi yang belum ditutup dan dibuat 30 menit terakhir dihitung aktif. */
export const LATIHAN_AKTIF_DIHITUNG_MS = 30 * 60_000;
/** P-31: ruang latihan ditutup bila belum ada `halo` 2 menit sesudah dibuat, dan 5 menit sesudah `selesai` (D-5). */
export const LATIHAN_TANPA_HALO_MS = 2 * 60_000;
export const LATIHAN_SESUDAH_SELESAI_MS = 5 * 60_000;
/** P-31: masa hidup = dibuat + 2 menit + lama latihan + 5 menit jeda + 5 menit. */
export function masaHidupLatihan(dibuatPada: number, durasiMenit: number): number {
  return dibuatPada + LATIHAN_TANPA_HALO_MS + durasiMenit * 60_000 + JEDA_LATIHAN_MAKS_MS + 5 * 60_000;
}
/** P-5, P-12, D-7: kode yang berakhir atau dicabut tampil dan disimpan 30 hari. */
export const LATIHAN_SIMPAN_MS = 30 * 86_400_000;
/** P-12: sesi yang belum ditutup dan dibuat lebih dari 1 jam lalu ditandai ditutup oleh pemicu harian. */
export const LATIHAN_SESI_LAMA_MS = 3_600_000;
/** P-37: perkiraan GB-detik dari waktu aktif (Durable Object ditagih 128 MB). */
export const GB_DURABLE_OBJECT = 0.125;
/** P-21: nama internal pemain latihan; tidak pernah tampil. */
export const NAMA_PEMAIN_LATIHAN = "Kamu";
/** P-38: tambahan protokol yang diminta rute latihan. */
export const TAMBAHAN_LATIHAN = 3;

export const KODE_GALAT_LATIHAN = [
  "LATIHAN_TIDAK_ADA",
  "LATIHAN_BELUM_SIAP",
  "LATIHAN_KODE_PENUH",
  "LATIHAN_PENUH",
  "LATIHAN_SIBUK",
  "LATIHAN_MATI",
  "LATIHAN_GAGAL",
  "LATIHAN_BERAKHIR",
  "LATIHAN_TERLALU_BANYAK",
  // T-1 (P-T12 sampai P-T17): latihan tanpa kode.
  "LATIHAN_UMUM_MATI",
  "LATIHAN_UMUM_PENUH",
  "LATIHAN_UMUM_TIDAK_BISA",
] as const;
export type KodeGalatLatihan = (typeof KODE_GALAT_LATIHAN)[number];

/** P-1: spasi dibuang dan huruf kecil menjadi kapital, sama dengan kode ruang. */
export function normalkanKodeLatihan(masukan: string): string {
  return masukan.replace(/\s+/g, "").toUpperCase();
}

export function kodeLatihanSah(kode: string): boolean {
  return POLA_KODE_LATIHAN.test(kode);
}

/** Kode 6 karakter tanpa bias modulo (248 = 31 × 8); `ambilByte` memberi byte acak. */
export function kodeLatihanAcak(ambilByte: (n: number) => Uint8Array): string {
  let hasil = "";
  while (hasil.length < 6) {
    for (const b of ambilByte(16)) if (b < 248 && hasil.length < 6) hasil += ABJAD_KODE[b % 31];
  }
  return hasil;
}

const KARAKTER_KENDALI = /[\u0000-\u001F\u007F-\u009F]/;

/** P-3: label 1–40 titik kode tanpa karakter kendali, sesudah dipangkas. */
export function labelLatihanSah(label: string): boolean {
  const n = [...label.trim()].length;
  return n >= 1 && n <= LABEL_LATIHAN_MAKS && !KARAKTER_KENDALI.test(label);
}

export function batasHarianSah(n: number): boolean {
  return Number.isInteger(n) && n >= BATAS_HARIAN_LATIHAN.min && n <= BATAS_HARIAN_LATIHAN.maks;
}

export type GalatIsianLatihan = "label" | "batas";

export const skemaLatihanBaru = z
  .object({
    label: z.string().max(200),
    paketId: z.string().min(1).max(64),
    masaHari: z.union([z.literal(1), z.literal(3), z.literal(7), z.literal(14)]),
    batasHarian: z.number().int(),
  })
  .strict();
export type IsiLatihanBaru = z.infer<typeof skemaLatihanBaru>;

/** P-3: galat isian menurut urutan isian; kosong bila sah. */
export function periksaLatihanBaru(isi: Pick<IsiLatihanBaru, "label" | "batasHarian">): GalatIsianLatihan[] {
  const galat: GalatIsianLatihan[] = [];
  if (!labelLatihanSah(isi.label)) galat.push("label");
  if (!batasHarianSah(isi.batasHarian)) galat.push("batas");
  return galat;
}

export const skemaMulaiLatihan = z
  .object({
    durasiMenit: z.union([z.literal(5), z.literal(10)]),
    avatar: z.number().int().min(0).max(7),
  })
  .strict();
export type IsiMulaiLatihan = z.infer<typeof skemaMulaiLatihan>;

/** P-8 dan D-3: tanggal WITA (UTC+8) `YYYY-MM-DD`; hari baru mulai pukul 00.00 WITA. */
export function hariWita(ms: number): string {
  return new Date(ms + 8 * 3_600_000).toISOString().slice(0, 10);
}

/** Tanggal WITA `n` hari sebelum `ms` (0 = hari ini). */
export function hariWitaMundur(ms: number, n: number): string {
  return hariWita(ms - n * 86_400_000);
}

/** P-18: bilangan bulat 0–10.000; kosong atau tidak sah berarti bawaan (harian 30, aktif 10). */
export const LATIHAN_HARIAN_BAWAAN = 30;
export const LATIHAN_AKTIF_BAWAAN = 10;
export function bacaBatasLatihan(nilai: string | undefined, bawaan: number): number {
  if (nilai === undefined || !/^\d{1,5}$/.test(nilai)) return bawaan;
  const n = Number(nilai);
  return n <= 10_000 ? n : bawaan;
}

/**
 * T-1 (P-T15): batas latihan tanpa kode; kosong atau tidak sah berarti 0 (tidak bisa dipakai). Nilai efektif dijepit ke
 * batas lingkungan yang sepadan (P-T14), sehingga latihan tanpa kode tidak pernah melebihi batas lingkungan.
 */
export function batasUmumEfektif(nilai: string | undefined, lingkungan: number): number {
  return Math.min(bacaBatasLatihan(nilai, 0), lingkungan);
}

// T-1 (P-T10 sampai P-T12): latihan tanpa kode.
/** Kata di jalur publik `/api/publik/latihan/umum`; tidak pernah cocok dengan POLA_KODE_LATIHAN. */
export const JALUR_UMUM = "umum";
/** Kunci baris `pengaturan` yang menunjuk baris `latihan` khusus. */
export const KUNCI_PENGATURAN_UMUM = "latihan_umum";
export const LABEL_LATIHAN_UMUM = "Latihan tanpa kode";
/** P-T10: baris tanpa kode berlaku 100 tahun sejak dibuat, jadi tidak pernah berakhir. */
export const MASA_UMUM_MS = 100 * 365 * 86_400_000;
export const skemaLatihanUmum = z.object({ paketId: z.string().min(1).max(64) }).strict();
export const skemaPenandaUmum = z.object({ latihanId: z.string().min(1).max(64), nyala: z.boolean() }).strict();
export type PenandaUmum = z.infer<typeof skemaPenandaUmum>;

/** P-27: sisa jeda pada `sekarang`; `jedaMs` = jeda yang sudah selesai, `jedaSejak` = jeda yang sedang berjalan. */
export function sisaJedaLatihan(jedaMs: number, jedaSejak: number | null, sekarang: number): number {
  const berjalan = jedaSejak === null ? 0 : Math.max(0, sekarang - jedaSejak);
  return Math.max(0, JEDA_LATIHAN_MAKS_MS - jedaMs - berjalan);
}

export const STATUS_LATIHAN = ["aktif", "berakhir", "dicabut"] as const;
export type StatusLatihan = (typeof STATUS_LATIHAN)[number];

/** P-7 dan P-57. */
export function statusLatihan(berlakuSampai: number, dicabutPada: number | null, sekarang: number): StatusLatihan {
  if (dicabutPada !== null) return "dicabut";
  return berlakuSampai <= sekarang ? "berakhir" : "aktif";
}

/** P-53: tautan latihan `{asal}/?latihan={KODE}`. */
export function tautanLatihan(asal: string, kode: string): string {
  return new URL(`/?latihan=${encodeURIComponent(kode)}`, asal).href;
}

// ---------------------------------------------------------------------------------------------
// Jawaban API

export const skemaKodeLatihan = z.object({
  id: z.string(),
  kode: z.string().regex(POLA_KODE_LATIHAN),
  label: z.string(),
  paket: z.object({ id: z.string(), nama: z.string() }),
  guru: z.string().nullable().optional(),
  batasHarian: z.number().int(),
  dibuatPada: z.number(),
  berlakuSampai: z.number(),
  dicabutPada: z.number().nullable(),
  status: z.enum(STATUS_LATIHAN),
  hariIni: z.number().int().min(0),
  tujuhHari: z.object({ mulai: z.number().int().min(0), selesai: z.number().int().min(0) }),
});
export type KodeLatihan = z.infer<typeof skemaKodeLatihan>;

export const skemaRingkasanLatihan = z.object({
  sesi: z.number().int().min(0),
  permintaan: z.number().int().min(0),
  gbDetik: z.number().min(0),
  hariIni: z.number().int().min(0),
  harianMaks: z.number().int().min(0),
});
export type RingkasanLatihan = z.infer<typeof skemaRingkasanLatihan>;

/** T-1 (P-T16): keadaan latihan tanpa kode di konsol; `hariIni` dan `tujuhHari` hanya untuk admin. */
export const skemaUmumLatihan = z.object({
  nyala: z.boolean(),
  paket: z.object({ id: z.string(), nama: z.string(), siap: z.boolean() }).nullable(),
  harianMaks: z.number().int().min(0),
  aktifMaks: z.number().int().min(0),
  hariIni: z.number().int().min(0).optional(),
  tujuhHari: z.object({ mulai: z.number().int().min(0), selesai: z.number().int().min(0) }).optional(),
});
export type UmumLatihan = z.infer<typeof skemaUmumLatihan>;

export const skemaDaftarLatihan = z.object({
  latihan: z.array(skemaKodeLatihan),
  ringkasan: skemaRingkasanLatihan.optional(),
  umum: skemaUmumLatihan.optional(),
});
export const skemaJawabanUmum = z.object({ umum: skemaUmumLatihan });
export type DaftarLatihan = z.infer<typeof skemaDaftarLatihan>;
export const skemaJawabanLatihan = z.object({ latihan: skemaKodeLatihan });

/** P-13: jawaban pemeriksaan kode untuk pemain. */
export const skemaPeriksaLatihan = z.object({
  ada: z.literal(true),
  umum: z.literal(true).optional(), // T-1 (P-T12)
  label: z.string(),
  paket: z.object({ nama: z.string(), jumlahKejadian: z.number().int().min(1) }),
  durasi: z.array(z.union([z.literal(5), z.literal(10)])),
});
export type PeriksaLatihan = z.infer<typeof skemaPeriksaLatihan>;

/** P-14: jawaban mulai latihan. */
export const skemaMulaiLatihanJawaban = z.object({ sesiId: z.string().uuid(), tambahan: z.literal(TAMBAHAN_LATIHAN) });
