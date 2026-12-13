// Isian Susun kata di penyunting kejadian (spesifikasi JS-27, P-62; JS-27d). Murni: dipakai PenyuntingSusun (dimuat
// hanya saat kejadian Susun kata disunting) dan uji.
import { ATURAN_BENTUK } from "../../inti/konten/skema";
import type { IsiKejadian, Kepingan, Langkah1Susun } from "../../inti/tipe";

/** Batas jumlah kepingan dan susunan Susun kata (P-9). */
const PANJANG_SUSUN = { maks: 6, susunan: 3 } as const;

/** JS-27d (P-9): id kepingan menurut urutan, 1a sampai 1f. */
export const idKepingan = (i: number) => `1${"abcdef"[i]}`;

/** Isi dengan Langkah 1 Susun kata diubah `f`; bentuk lain dikembalikan apa adanya. */
function ubahSusun(isi: IsiKejadian, f: (l: Langkah1Susun) => Partial<Langkah1Susun>): IsiKejadian {
  const l1 = isi.langkah1;
  return l1.bentuk === "susun" ? { ...isi, langkah1: { ...l1, ...f(l1) } } : isi;
}

/** Mengubah awalan, kedua umpan balik, atau teks kepingan ke-`i`. */
export function ubahIsianSusun(isi: IsiKejadian, kolom: "awalan" | "umpanBalikBenar" | "umpanBalikKeliru" | number, teks: string): IsiKejadian {
  return ubahSusun(isi, (l) => (typeof kolom === "number" ? { kepingan: l.kepingan.map((k, j) => (j === kolom ? { ...k, teks } : k)) } : { [kolom]: teks }));
}

/** "Tambah kepingan": kepingan kosong di akhir, paling banyak 6. Susunan yang sudah ada tidak berubah. */
export function tambahKepingan(isi: IsiKejadian): IsiKejadian {
  return ubahSusun(isi, (l) => (l.kepingan.length >= PANJANG_SUSUN.maks ? {} : { kepingan: [...l.kepingan, { id: idKepingan(l.kepingan.length), teks: "" }] }));
}

/**
 * "Hapus" kepingan ke-`i`, sedikitnya tersisa 4. Kepingan sesudahnya diberi id ulang agar tetap 1a, 1b, … menurut
 * urutan, dan susunan ikut diperbarui: kepingan yang dihapus keluar dari setiap susunan.
 */
export function hapusKepingan(isi: IsiKejadian, i: number): IsiKejadian {
  return ubahSusun(isi, (l) => {
    if (l.kepingan.length <= ATURAN_BENTUK.susun.jumlah || i < 0 || i >= l.kepingan.length) return {};
    const dibuang = l.kepingan[i].id;
    const sisa = l.kepingan.filter((_, j) => j !== i);
    const peta = new Map(sisa.map((k, j) => [k.id, idKepingan(j)]));
    const kepingan: Kepingan[] = sisa.map((k, j) => ({ ...k, id: idKepingan(j) }));
    const susunan = l.susunan.map((x) => x.filter((id) => id !== dibuang).map((id) => peta.get(id) ?? id));
    return { kepingan, susunan };
  });
}

/** Mengetuk kepingan `id` saat membuat susunan ke-`s`: kepingan masuk ke akhir susunan itu bila belum ada di sana. */
export function ketukSusunan(isi: IsiKejadian, s: number, id: string): IsiKejadian {
  return ubahSusun(isi, (l) => (l.susunan[s] === undefined || l.susunan[s].includes(id) || !l.kepingan.some((k) => k.id === id) ? {} : { susunan: l.susunan.map((x, j) => (j === s ? [...x, id] : x)) }));
}

/** "Ulangi susunan ini": susunan ke-`s` dikosongkan. */
export function ulangiSusunan(isi: IsiKejadian, s: number): IsiKejadian {
  return ubahSusun(isi, (l) => ({ susunan: l.susunan.map((x, j) => (j === s ? [] : x)) }));
}

/** "Tambah susunan lain": susunan kosong baru, paling banyak 3. */
export function tambahSusunan(isi: IsiKejadian): IsiKejadian {
  return ubahSusun(isi, (l) => (l.susunan.length >= PANJANG_SUSUN.susunan ? {} : { susunan: [...l.susunan, []] }));
}

/** "Hapus susunan": susunan ke-`s` dihapus, sedikitnya tersisa satu. */
export function hapusSusunan(isi: IsiKejadian, s: number): IsiKejadian {
  return ubahSusun(isi, (l) => (l.susunan.length <= 1 ? {} : { susunan: l.susunan.filter((_, j) => j !== s) }));
}
