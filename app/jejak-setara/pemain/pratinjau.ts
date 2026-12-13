// Mode pratinjau layar pemain untuk penyunting konsol (spesifikasi JS-12, P-11 dan P-12). Murni: menerjemahkan isi
// kejadian menjadi pesan yang biasanya datang dari server, sehingga dialog kejadian yang sungguhan bisa digambar tanpa
// menyambung ke ruang. Isi datang dari konsol di asal yang sama, yang sudah memakai skema kejadian; di sini hanya
// bentuk yang dibutuhkan untuk menggambar yang diperiksa.
// JS-09 (P-44, D-3a): Petunjuk tiruan bermuatan 2 yang mencoret pilihan keliru pertama menurut urutan asli A sampai D.
// JS-27a (P-35): Dua pilihan dan Pilih kalimat memakai dialog sungguhan; penilaian dengan `poinLangkah1` yang sama, dan
// Petunjuk tiruan memakai efek P-29 (Dua pilihan tanpa coretan; Pilih kalimat mencoret kalimat keliru pertama).
// JS-27b: Pilih beberapa (jumlah benar) dan Kelompokkan (pernyataan pertama ditempatkan); urutan tetap urutan asli, jadi
// id tampil sama dengan id asli dan jawaban ringkasnya disusun di sini.
// JS-27c: Urutkan dan butir kanan Pasangkan tampil dengan urutan acak tetap (bukan urutan benar), Petunjuk mengunci
// langkah pertama atau mencoret butir kanan yang tidak berpasangan.
import { langkah1Tepat, POIN, poinLangkah1, rincianLangkah1 } from "../inti/aturan";
import { BENTUK_BARU, bentukBanyak, PILIHAN_BENTUK } from "../inti/protokol";
import type { Hasil1, Hasil2, PesanKunci } from "../bersama/dialogKeadaan";
import type { PesanServerPemain } from "../inti/protokol";
import type { Butir1, IsiKejadian } from "../inti/tipe";
import { PROTOKOL_VERSI } from "../inti/versi";

export interface IsiPratinjau {
  isi: IsiKejadian;
  rujukan: string[];
  bentuk: "panel" | "lembar";
}
export type PesanPratinjau = ({ jenis: "isi" } & IsiPratinjau) | { jenis: "ulang" };

/** Pesan `postMessage` dari konsol; bentuk yang tidak bisa digambar ditolak (P-12). */
export function bacaPesanPratinjau(data: unknown): PesanPratinjau | null {
  const p = data as { jenis?: unknown; isi?: IsiKejadian; rujukan?: unknown; bentuk?: unknown } | null;
  if (p?.jenis === "jejak-pratinjau-ulang") return { jenis: "ulang" };
  const isi = p?.jenis === "jejak-pratinjau" ? p.isi : undefined;
  // JS-27 (P-35): jumlah pilihan Langkah 1 menurut bentuk (4, 2, atau 3); bentuk yang tidak dikenal ditolak.
  const bentuk = (isi?.langkah1 as { bentuk?: unknown } | undefined)?.bentuk;
  const aturan = bentuk === undefined ? PILIHAN_BENTUK.satu : (BENTUK_BARU as readonly unknown[]).includes(bentuk) ? PILIHAN_BENTUK[bentuk as (typeof BENTUK_BARU)[number]] : null;
  if (typeof isi?.judul !== "string" || !aturan || isi.langkah1?.opsi?.length !== aturan.jumlah || isi.langkah2?.opsi?.length !== 3 || !isi.kartu) return null;
  if (bentuk === "pasang" && (isi.langkah1 as { kanan?: unknown[] }).kanan?.length !== 4) return null;
  return { jenis: "isi", isi, rujukan: Array.isArray(p?.rujukan) ? p.rujukan.map(String) : [], bentuk: p?.bentuk === "lembar" ? "lembar" : "panel" };
}

/** JS-27c (P-35): urutan acak tetap untuk langkah Urutkan dan butir kanan Pasangkan di pratinjau. */
const URUTAN_TETAP = [1, 3, 0, 2] as const;

/** Pilihan Langkah 1 dalam urutan asli A–D (D-2); JS-27c: Urutkan dan butir kanan Pasangkan dalam urutan acak tetap. */
export function pesanTerbuka(isi: IsiKejadian): Extract<PesanServerPemain, { t: "kejadian_terbuka" }> {
  const { judul, situasi, setTokoh } = isi;
  const l1 = isi.langkah1;
  const bentuk = l1.bentuk ? { bentuk: l1.bentuk } : {};
  const asli = (l1.opsi as readonly Butir1[]).map(({ id, teks }) => ({ id, teks }));
  const opsi1 = l1.bentuk === "urut" ? URUTAN_TETAP.map((i) => asli[i]) : asli;
  const kelompok1 = l1.bentuk === "kelompok" ? { kelompok1: l1.kelompok } : {};
  const kanan1 = l1.bentuk === "pasang" ? { kanan1: URUTAN_TETAP.map((i) => ({ id: l1.kanan[i].id, teks: l1.kanan[i].teks })) } : {};
  return { v: PROTOKOL_VERSI, t: "kejadian_terbuka", kejadianId: "pratinjau", judul, situasi, setTokoh, pertanyaan1: l1.pertanyaan, ...bentuk, opsi1, ...kelompok1, ...kanan1, langkah: 1 };
}

/** Muatan Petunjuk tiruan di pratinjau (P-44). */
export const MUATAN_PETUNJUK_PRATINJAU = 2;

/**
 * Isi `petunjuk` tiruan (P-44, D-3a): kalimat dari isi yang disunting dan pilihan keliru pertama menurut urutan asli.
 * JS-27 (P-29, P-35): Dua pilihan tanpa coretan.
 */
export function petunjukPratinjau(isi: IsiKejadian): { kejadianId: string; kalimat: string; opsiDicoret?: string; jumlahBenar?: number; tetap?: { id: string; nilai: number } } {
  const l1 = isi.langkah1;
  const kalimat = typeof l1.petunjuk === "string" ? l1.petunjuk.trim() : "";
  if (l1.bentuk === "dua") return { kejadianId: "pratinjau", kalimat };
  // JS-27b (P-29, P-35): jumlah jawaban benar, atau pernyataan pertama dengan kelompok benarnya.
  if (l1.bentuk === "beberapa") return { kejadianId: "pratinjau", kalimat, jumlahBenar: l1.opsi.filter((o) => o.benar).length };
  if (l1.bentuk === "kelompok") return { kejadianId: "pratinjau", kalimat, tetap: { id: l1.opsi[0].id, nilai: l1.opsi[0].kelompok } };
  // JS-27c (P-29): langkah pertama urutan benar bernomor 1, atau butir kanan yang tidak berpasangan dicoret.
  if (l1.bentuk === "urut") return { kejadianId: "pratinjau", kalimat, tetap: { id: l1.opsi[0].id, nilai: 1 } };
  if (l1.bentuk === "pasang") return { kejadianId: "pratinjau", kalimat, opsiDicoret: l1.kanan.find((b) => !l1.opsi.some((o) => o.pasangan === b.id))?.id ?? l1.kanan[3].id };
  const opsi: readonly Butir1[] = l1.opsi;
  const keliru = opsi.find((o) => !o.benar) ?? opsi[0];
  return { kejadianId: "pratinjau", kalimat, opsiDicoret: keliru.id };
}

export function hasilLangkah1(isi: IsiKejadian, kunci: string | Pick<PesanKunci, "opsiId" | "pilihanIds" | "kelompokIsi" | "pasanganIsi">): Hasil1 {
  const k = typeof kunci === "string" ? { opsiId: kunci } : kunci;
  const l1 = isi.langkah1;
  const o: readonly Butir1[] = l1.opsi;
  const dasar = { ...(l1.bentuk ? { bentuk: l1.bentuk } : {}), pertanyaan2: isi.langkah2.pertanyaan, opsi2: isi.langkah2.opsi.map(({ id, teks }) => ({ id, teks })) };
  if (bentukBanyak(l1.bentuk)) {
    // JS-27b (P-35): jawaban ringkas seperti server (P-41), dinilai dengan fungsi yang sama.
    // JS-27c: Urutkan menurut urutan jawaban; Pasangkan `kiri:kanan` menurut urutan asli.
    const jawaban =
      l1.bentuk === "urut"
        ? (k.pilihanIds ?? []).join(",")
        : k.pasanganIsi
          ? o.map((x) => `${x.id}:${k.pasanganIsi?.find((p) => p.kiri === x.id)?.kanan ?? ""}`).join(",")
          : k.pilihanIds
            ? o.filter((x) => k.pilihanIds?.includes(x.id)).map((x) => x.id).join(",")
            : (k.kelompokIsi ?? []).map((x) => `${x.id}:${x.k}`).join(",");
    const poin = poinLangkah1(l1, jawaban);
    const r = rincianLangkah1(l1, jawaban, o.map((x) => x.id));
    return { ...dasar, benar: langkah1Tepat(poin), opsiBenar: r.rincian[0]?.id ?? o[0].id, umpanBalik: r.umpanBalik, poin, rincian1: r.rincian };
  }
  const dipilih = o.find((x) => x.id === k.opsiId) ?? o[0];
  const benar = o.find((x) => x.benar) ?? o[0];
  const poin = poinLangkah1(l1, dipilih.id); // JS-27 (P-35): penilaian yang sama dengan server
  return { ...dasar, benar: langkah1Tepat(poin), opsiBenar: benar.id, umpanBalik: dipilih.umpanBalik, umpanBalikBenar: dipilih.benar ? undefined : benar.umpanBalik, poin };
}

export function hasilLangkah2(isi: IsiKejadian, rujukan: string[], opsiId: string): Hasil2 {
  const o = isi.langkah2.opsi;
  const dipilih = o.find((x) => x.id === opsiId) ?? o[0];
  return {
    tingkat: dipilih.tingkat,
    poin: POIN[dipilih.tingkat],
    terjadi: dipilih.terjadi,
    opsiTepat: o.filter((x) => x.tingkat === "tepat").map((x) => x.id),
    kartu: { hak: isi.kartu.hak, kewajiban: isi.kartu.kewajiban, rujukan },
  };
}
