// Bentuk Langkah 1 di penyunting kejadian (spesifikasi JS-27, P-60 sampai P-62 dan P-66). Murni: dipakai FormKejadian dan
// uji. JS-27a membangun Pilih satu, Dua pilihan, dan Pilih kalimat; JS-27b Pilih beberapa dan Kelompokkan; JS-27c
// Urutkan (tombol Naik dan Turun) dan Pasangkan (pasangan dan butir kanan); JS-27d Susun kata (pindah bentuk di sini,
// isiannya di bentuk-susun.ts).
import { pecahKalimat } from "../../inti/konten/periksa";
import { ATURAN_BENTUK, bentukLangkah1 } from "../../inti/konten/skema";
import type { Butir1, ButirKanan, IsiKejadian } from "../../inti/tipe";
import { TEKS_KONSOL } from "../../teks-konsol";

/** Bentuk yang bisa dipilih di penyunting, menurut urutan tombol (P-60). */
export const BENTUK_PENYUNTING = ["satu", "dua", "kalimat", "beberapa", "kelompok", "urut", "pasang", "susun"] as const;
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
/** JS-27c (P-8): id butir kanan Pasangkan menurut urutan. */
export const idKanan = (i: number) => `1${"efgh"[i]}`;
const kananLama = (isi: IsiKejadian): readonly ButirKanan[] | undefined => (isi.langkah1.bentuk === "pasang" ? isi.langkah1.kanan : undefined);

/**
 * Isi baru dengan Langkah 1 berisian `opsi` dan bentuk `bentuk`; Pilih satu tanpa isian `bentuk` (P-1, P-66). JS-27b:
 * Kelompokkan membawa label kelompok sesudah pertanyaan.
 */
function denganLangkah1(isi: IsiKejadian, bentuk: BentukPenyunting, opsi: Butir1[], kelompok?: readonly string[], kanan?: readonly ButirKanan[]): IsiKejadian {
  const { pertanyaan, petunjuk } = isi.langkah1;
  const langkah1 =
    bentuk === "satu"
      ? { pertanyaan, opsi, petunjuk }
      : bentuk === "kelompok"
        ? { bentuk, pertanyaan, kelompok, opsi, petunjuk }
        : bentuk === "pasang"
          ? { bentuk, pertanyaan, opsi, kanan, petunjuk }
          : { bentuk, pertanyaan, opsi, petunjuk };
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
  // JS-27d (P-61): Susun kata tidak memakai pilihan, jadi kepingan, susunan, dan umpan balik dimulai kosong.
  if (baru === "susun") {
    if (isi.langkah1.bentuk === "susun") return isi;
    const { pertanyaan, petunjuk } = isi.langkah1;
    const kepingan = Array.from({ length: ATURAN_BENTUK.susun.jumlah }, (_, i) => ({ id: idOpsi1(i), teks: "" }));
    return { ...isi, langkah1: { bentuk: "susun", pertanyaan, awalan: "", kepingan, susunan: [[]], umpanBalikBenar: "", umpanBalikKeliru: "", petunjuk } };
  }
  const lama: readonly Butir1[] = isi.langkah1.opsi ?? [];
  // JS-27b (P-61): Kelompokkan memakai `kelompok` per pernyataan (bawaan 0) dan label bawaan bila belum ada. JS-27c:
  // Urutkan tanpa kunci; Pasangkan memasangkan butir kiri ke-i dengan butir kanan ke-i (butir kanan keempat tanpa pasangan).
  const kel = baru === "kelompok";
  const pas = baru === "pasang";
  const kunci = (o: Butir1 | undefined, i: number) =>
    kel ? { kelompok: o?.kelompok ?? 0 } : pas ? { pasangan: o?.pasangan ?? idKanan(i) } : baru === "urut" ? {} : { benar: o?.benar ?? false };
  const opsi: Butir1[] = Array.from({ length: ATURAN_BENTUK[baru].jumlah }, (_, i) => ({
    id: idOpsi1(i),
    teks: lama[i]?.teks ?? "",
    ...kunci(lama[i], i),
    umpanBalik: lama[i]?.umpanBalik ?? "",
  }));
  const kanan = pas ? Array.from({ length: 4 }, (_, i) => ({ id: idKanan(i), teks: kananLama(isi)?.[i]?.teks ?? "" })) : undefined;
  return selaraskanKalimat(denganLangkah1(isi, baru, opsi, kel ? (labelLama(isi) ?? LABEL_BAWAAN) : undefined, kanan));
}

/**
 * P-61: benar bila pindah ke `baru` menghapus isian yang sudah berisi: pilihan sesudah jumlah bentuk baru, atau teks
 * pilihan yang diketik admin bila bentuk baru Pilih kalimat (teksnya diganti kalimat situasi).
 */
export function isianHilang(isi: IsiKejadian, baru: BentukPenyunting): boolean {
  const lama: readonly Butir1[] = isi.langkah1.opsi ?? [];
  // JS-27d (P-61): pindah ke Susun kata menghapus semua pilihan; keluar dari Susun kata menghapus kepingan, awalan,
  // susunan, dan kedua umpan balik.
  if (baru === "susun") return bentukIsi(isi) !== "susun" && lama.some(berisi);
  const l1 = isi.langkah1;
  if (l1.bentuk === "susun") return [l1.awalan ?? "", l1.umpanBalikBenar, l1.umpanBalikKeliru, ...l1.kepingan.map((k) => k.teks)].some((x) => x.trim() !== "") || l1.susunan.some((x) => x.length > 0);
  const n = ATURAN_BENTUK[baru].jumlah;
  if (lama.slice(n).some(berisi)) return true;
  // JS-27b (P-61): label kelompok yang sudah diubah dari bawaan ikut hilang saat keluar dari Kelompokkan.
  const label = labelLama(isi);
  if (baru !== "kelompok" && label?.some((x, i) => x.trim() !== "" && x !== LABEL_BAWAAN[i])) return true;
  // JS-27c (P-61): teks butir kanan ikut hilang saat keluar dari Pasangkan.
  if (baru !== "pasang" && kananLama(isi)?.some((b) => b.teks.trim() !== "")) return true;
  return baru === "kalimat" && bentukIsi(isi) !== "kalimat" && lama.slice(0, n).some((o) => o.teks.trim() !== "");
}

/**
 * JS-27c (P-62): memindah langkah Urutkan ke-`i` satu tempat naik (-1) atau turun (+1). Teks dan umpan balik ikut pindah;
 * id tetap 1a–1d menurut urutan, karena urutan isi adalah urutan benar.
 */
export function geserLangkah(isi: IsiKejadian, i: number, arah: -1 | 1): IsiKejadian {
  const lama = isi.langkah1.opsi as readonly Butir1[];
  const j = i + arah;
  if (isi.langkah1.bentuk !== "urut" || j < 0 || j >= lama.length) return isi;
  const opsi = lama.map((o, k) => {
    const asal = k === i ? lama[j] : k === j ? lama[i] : o;
    return { ...asal, id: o.id };
  });
  return denganLangkah1(isi, "urut", opsi);
}

/** JS-27c (P-62): mengubah teks butir kanan Pasangkan ke-`i`. */
export function ubahKanan(isi: IsiKejadian, i: number, teks: string): IsiKejadian {
  if (isi.langkah1.bentuk !== "pasang") return isi;
  const kanan = isi.langkah1.kanan.map((b, k) => (k === i ? { ...b, teks } : b));
  return denganLangkah1(isi, "pasang", isi.langkah1.opsi as Butir1[], undefined, kanan);
}

/** JS-27c (P-62): butir kanan Pasangkan yang tidak dipakai butir kiri mana pun ("Tidak berpasangan"). */
export function kananTanpaPasangan(isi: IsiKejadian): string[] {
  if (isi.langkah1.bentuk !== "pasang") return [];
  const l1 = isi.langkah1;
  return l1.kanan.filter((b) => !l1.opsi.some((o) => o.pasangan === b.id)).map((b) => b.id);
}
