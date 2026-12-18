// Tabel izin dan penjaga rute (spesifikasi JS-04, P-17, P-20, P-21; PRD 11.1; Architecture 10.4). Fitur berikutnya
// menambah barisnya sendiri ke IZIN. Tanda Peninjau belum memberi aksi apa pun; ia dipakai `rujukan.verifikasi` (JS-12).
import type { KodeGalatAkun, Peran } from "../../../../app/jejak-setara/inti/akun";

export const IZIN = {
  "dasbor.lihat": ["admin", "guru"],
  "sandi.sendiri": ["admin", "guru"],
  "akun.kelola": ["admin"],
  // JS-10 (P-33): untuk guru, ruang.kelola juga mensyaratkan kepemilikan ruang (diperiksa di api/ruang.ts).
  "ruang.buat": ["admin", "guru"],
  "ruang.kelola": ["admin", "guru"],
  // JS-11 (P-33, D-3a): hanya admin yang menghapus data ruang yang sudah ditutup.
  "ruang.hapus": ["admin"],
  // JS-12 (P-2): kepemilikan kejadian dan tanda Peninjau diperiksa di api/bank.ts.
  "kejadian.lihat": ["admin", "guru"],
  "kejadian.sunting": ["admin", "guru"],
  "kejadian.terbitkan": ["admin"],
  "rujukan.lihat": ["admin", "guru"],
  "rujukan.tambah": ["admin", "guru"],
  "rujukan.sunting": ["admin"],
  "paket.kelola": ["admin"],
  // JS-13 (P-1): statistik per kejadian; guru hanya ruang miliknya (diperiksa di kueri).
  "statistik.lihat": ["admin", "guru"],
  // JS-28 (P-58): kode latihan; guru hanya kodenya sendiri (diperiksa di api/latihan.ts dan kueri).
  "latihan.kelola": ["admin", "guru"],
  // JS-28 T-1 (P-T17, P-T18): menyalakan, mengganti paket, dan mematikan latihan tanpa kode.
  "latihan.umum": ["admin"],
} as const satisfies Record<string, readonly Peran[]>;

export type Aksi = keyof typeof IZIN;

/** Bagian akun yang dibaca penjaga. */
export interface PemegangIzin {
  peran: Peran;
  aktif: boolean;
  wajibGantiSandi: boolean;
}

export type KodePenjaga = Extract<KodeGalatAkun, "PERLU_MASUK" | "WAJIB_GANTI_SANDI" | "TIDAK_BERWENANG">;
export type HasilIzin = { ok: true } | { ok: false; kode: KodePenjaga };

/** Peran tercantum di tabel untuk aksi itu. */
export function peranBoleh(peran: Peran, aksi: Aksi): boolean {
  return (IZIN[aksi] as readonly Peran[]).includes(peran);
}

/**
 * Penjaga yang dipanggil setiap rute (P-20, P-21). Tanpa akun atau akun nonaktif: `PERLU_MASUK`. Selama sandi
 * sementara belum diganti, hanya `sandi.sendiri` yang boleh (P-17): `WAJIB_GANTI_SANDI`. Peran tanpa izin:
 * `TIDAK_BERWENANG`.
 */
export function boleh(akun: PemegangIzin | null, aksi: Aksi): HasilIzin {
  if (!akun || !akun.aktif) return { ok: false, kode: "PERLU_MASUK" };
  if (akun.wajibGantiSandi && aksi !== "sandi.sendiri") return { ok: false, kode: "WAJIB_GANTI_SANDI" };
  return peranBoleh(akun.peran, aksi) ? { ok: true } : { ok: false, kode: "TIDAK_BERWENANG" };
}

/** Status HTTP jawaban penjaga (P-21). */
export const STATUS_PENJAGA: Record<KodePenjaga, number> = { PERLU_MASUK: 401, WAJIB_GANTI_SANDI: 403, TIDAK_BERWENANG: 403 };
