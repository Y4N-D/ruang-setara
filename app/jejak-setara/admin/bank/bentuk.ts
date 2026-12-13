// Bentuk Langkah 1 di penyunting kejadian (spesifikasi JS-27, P-60 sampai P-62 dan P-66). Murni: dipakai FormKejadian dan
// uji. JS-27a membangun Pilih satu, Dua pilihan, dan Pilih kalimat; JS-27b Pilih beberapa dan Kelompokkan; bentuk lain
// menyusul di JS-27c dan JS-27d.
import { pecahKalimat } from "../../inti/konten/periksa";
import { ATURAN_BENTUK, bentukLangkah1 } from "../../inti/konten/skema";
import type { Butir1, IsiKejadian } from "../../inti/tipe";
import { TEKS_KONSOL } from "../../teks-konsol";

/** Bentuk yang bisa dipilih di penyunting, menurut urutan tombol (P-60). */
export const BENTUK_PENYUNTING = ["satu", "dua", "kalimat", "beberapa", "kelompok"] as const;
/** JS-27b (P-61, D-3 a): label bawaan Kelompokkan. */
const LABEL_BAWAAN = [TEKS_KONSOL.sunting.labelHak, TEKS_KONSOL.sunting.labelKewajiban];
export type BentukPenyunting = (typeof BENTUK_PENYUNTING)[number];

/** Bentuk isi yang sedang disunting; bentuk yang belum dibangun dianggap Pilih satu. */
export function bentukIsi(isi: IsiKejadian): BentukPenyunting {
  const b = bentukLangkah1(isi);
  return (BENTUK_PENYUNTING as readonly string[]).includes(b) ? (b as BentukPenyunting) : "satu";
}

const idOpsi1 = (i: number) => `1${"abcd"[i]}`;
const berisi = (o: Butir1 | undefined) => o !== undefined && (o.teks.trim() !== "" || o.umpanBalik.trim() !== "");
const labelLama = (isi: IsiKejadian) => (isi.langkah1.bentuk === "kelompok" ? isi.langkah1.kelompok : undefined);

/**
 * Isi baru dengan Langkah 1 berisian `opsi` dan bentuk `bentuk`; Pilih satu tanpa isian `bentuk` (P-1, P-66). JS-27b:
 * Kelompokkan membawa label kelompok sesudah pertanyaan.
 */
function denganLangkah1(isi: IsiKejadian, bentuk: BentukPenyunting, opsi: Butir1[], kelompok?: readonly string[]): IsiKejadian {
  const { pertanyaan, petunjuk } = isi.langkah1;
  const langkah1 = bentuk === "satu" ? { pertanyaan, opsi, petunjuk } : bentuk === "kelompok" ? { bentuk, pertanyaan, kelompok, opsi, petunjuk } : { bentuk, pertanyaan, opsi, petunjuk };
  return { ...isi, langkah1: langkah1 as IsiKejadian["langkah1"] };
}

/**
 * P-62: Pilih kalimat mengambil ketiga kalimat dari isian Situasi dengan `pecahKalimat`; umpan balik dan kunci
 * dipertahankan menurut urutan. Bentuk lain dikembalikan apa adanya.
 */
export function selaraskanKalimat(isi: IsiKejadian): IsiKejadian {
  if (bentukLangkah1(isi) !== "kalimat") return isi;
  const kalimat = pecahKalimat(isi.situasi);
  const opsi = (isi.langkah1.opsi as readonly Butir1[]).map((o, i) => ({ ...o, teks: kalimat[i] ?? "" }));
  return denganLangkah1(isi, "kalimat", opsi);
}

/**
 * P-61: pindah bentuk. Pertanyaan dan kalimat petunjuk selalu dipertahankan; teks, kunci, dan umpan balik pilihan
 * dipertahankan menurut urutan bila bentuk baru juga memakainya, dan isian lain dimulai kosong. Id pilihan selalu
 * 1a, 1b, … menurut urutan. Pilih kalimat mengisi teks pilihan dari situasi.
 */
export function ubahBentukIsi(isi: IsiKejadian, baru: BentukPenyunting): IsiKejadian {
  const lama = isi.langkah1.opsi as readonly Butir1[];
  // JS-27b (P-61): Kelompokkan memakai `kelompok` per pernyataan (bawaan 0) dan label bawaan bila belum ada.
  const kel = baru === "kelompok";
  const opsi: Butir1[] = Array.from({ length: ATURAN_BENTUK[baru].jumlah }, (_, i) => ({
    id: idOpsi1(i),
    teks: lama[i]?.teks ?? "",
    ...(kel ? { kelompok: lama[i]?.kelompok ?? 0 } : { benar: lama[i]?.benar ?? false }),
    umpanBalik: lama[i]?.umpanBalik ?? "",
  }));
  return selaraskanKalimat(denganLangkah1(isi, baru, opsi, kel ? (labelLama(isi) ?? LABEL_BAWAAN) : undefined));
}

/**
 * P-61: benar bila pindah ke `baru` menghapus isian yang sudah berisi: pilihan sesudah jumlah bentuk baru, atau teks
 * pilihan yang diketik admin bila bentuk baru Pilih kalimat (teksnya diganti kalimat situasi).
 */
export function isianHilang(isi: IsiKejadian, baru: BentukPenyunting): boolean {
  const lama = isi.langkah1.opsi as readonly Butir1[];
  const n = ATURAN_BENTUK[baru].jumlah;
  if (lama.slice(n).some(berisi)) return true;
  // JS-27b (P-61): label kelompok yang sudah diubah dari bawaan ikut hilang saat keluar dari Kelompokkan.
  const label = labelLama(isi);
  if (baru !== "kelompok" && label?.some((x, i) => x.trim() !== "" && x !== LABEL_BAWAAN[i])) return true;
  return baru === "kalimat" && bentukIsi(isi) !== "kalimat" && lama.slice(0, n).some((o) => o.teks.trim() !== "");
}
