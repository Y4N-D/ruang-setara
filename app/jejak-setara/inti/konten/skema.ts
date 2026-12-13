// Skema konten Jejak Setara (Architecture 5.4; spesifikasi JS-05). Satu sumber untuk bank awal
// (content:check:jejak dan semai) dan untuk isian konsol (JS-12): satu kejadian, satu rujukan, satu paket,
// dan berkas bank awal. Aturan yang tidak bisa ditulis sebagai skema ada di periksa.ts.
//
// Seperti protokol.ts, skema di tingkat atas modul ditandai /* @__PURE__ */ dan isinya dibuat oleh fungsi.
import { z } from "zod";
import { BATAS_PESAN, BENTUK_BARU, PANJANG_TEKS, periksaPilihanBentuk, PILIHAN_BENTUK } from "../protokol";
import type { BentukBaru, BentukLangkah1, IsiKejadian } from "../tipe";

/** Versi bentuk berkas bank awal. */
export const VERSI_BANK = 1;

/** Panjang teks paling banyak, dihitung sebagai `length` JavaScript, sama dengan protokol. */
export const PANJANG_KONTEN = {
  judul: PANJANG_TEKS.judul,
  situasi: PANJANG_TEKS.situasi,
  pertanyaan: PANJANG_TEKS.pertanyaan,
  opsi1: PANJANG_TEKS.opsi1,
  opsiKalimat: PANJANG_TEKS.opsiKalimat, // JS-27 (P-4): satu kalimat situasi di Pilih kalimat
  pernyataan: PANJANG_TEKS.pernyataan, // JS-27 (P-6): pernyataan Kelompokkan
  labelKelompok: PANJANG_TEKS.labelKelompok, // JS-27 (P-6): label kelompok
  langkahUrut: PANJANG_TEKS.langkahUrut, // JS-27 (P-7): langkah Urutkan
  butirKiri: PANJANG_TEKS.butirKiri, // JS-27 (P-8): butir kiri Pasangkan
  butirKanan: PANJANG_TEKS.butirKanan, // JS-27 (P-8): butir kanan Pasangkan
  kepingan: PANJANG_TEKS.kepingan, // JS-27 (P-9): kepingan Susun kata
  awalan: PANJANG_TEKS.awalan, // JS-27 (P-9): awalan Susun kata
  umpanBalik: PANJANG_TEKS.umpanBalik,
  petunjuk: PANJANG_TEKS.petunjuk,
  opsi2: PANJANG_TEKS.opsi2,
  terjadi: PANJANG_TEKS.terjadi,
  hak: PANJANG_TEKS.hak,
  kewajiban: PANJANG_TEKS.kewajiban,
  teksRujukan: PANJANG_TEKS.rujukan,
  topik: 40,
  sumber: 400,
  catatan: 600,
  namaPaket: 40,
  deskripsiPaket: 160,
} as const;

/** Batas jumlah (Architecture 5.4) dan ambang pemeriksaan. */
export const BATAS_KONTEN = {
  kalimatSituasiMin: 1,
  kalimatSituasiMaks: 3,
  setTokohMin: 1,
  setTokohMaks: 4,
  rujukanMin: 1,
  rujukanMaks: 4,
  petunjukSalinMaks: 20, // potongan sama terpanjang antara petunjuk dan pilihan benar yang masih boleh
  kejadianPaketMaks: BATAS_PESAN.kejadianMaks,
} as const;

/** Pola kode dan kunci. */
export const POLA_KONTEN = {
  kodeKejadian: /^K-\d{2,3}$/,
  idRujukan: /^JR-\d{2,3}$/,
  kodeSehari: /^R-\d{2}$/,
  kunciAset: /^(npc|obj)_[a-z0-9_]{1,28}$/,
  idOpsi1: /^1[a-d]$/,
  idKanan1: /^1[e-h]$/, // JS-27 (P-8): butir kanan Pasangkan
  idKepingan: /^1[a-f]$/, // JS-27 (P-9): kepingan Susun kata
  idOpsi2: /^2[a-c]$/,
  sumber: /^https:\/\/\S+( · https:\/\/\S+){0,2}$/,
} as const;

/** JS-27 (P-1): bentuk baru yang boleh ditulis di `langkah1.bentuk`; tanpa isian berarti Pilih satu. */
export { BENTUK_BARU };

/** JS-27 (P-2 sampai P-8): jumlah pilihan Langkah 1 dan batas panjang teks pilihannya menurut bentuk. */
export const ATURAN_BENTUK: Readonly<Record<"satu" | BentukBaru, { jumlah: number; panjangTeks: number }>> = PILIHAN_BENTUK;

/** Bentuk Langkah 1 sebuah isi (P-1): "satu" bila isian `bentuk` tidak ada atau tidak dikenal. */
export function bentukLangkah1(isi: { langkah1?: { bentuk?: unknown } } | null | undefined): BentukLangkah1 {
  const b = isi?.langkah1?.bentuk;
  return (BENTUK_BARU as readonly unknown[]).includes(b) ? (b as BentukBaru) : "satu";
}

/** Rujukan di berkas bank awal. Tanpa kolom status: semai selalu menulis `belum` (Architecture 10.6). */
export interface RujukanBank {
  id: string;
  teks: string;
  sumber: string;
  kodeSehari: string | null;
  catatan: string;
}

/** Paket di berkas bank awal: kode kejadian berurutan. Paket bank awal selalu disemai aktif. */
export interface PaketBank {
  nama: string;
  deskripsi: string;
  kejadian: string[];
}

export interface BankAwal {
  versi: typeof VERSI_BANK;
  rujukan: RujukanBank[];
  kejadian: IsiKejadian[];
  paket: PaketBank[];
}

// Teks polos (Architecture 5.4): tanpa spasi di tepi atau spasi ganda, tanpa karakter kendali atau tak
// terlihat, dan tanpa tanda HTML, Markdown, atau tautan.
const POLA_SPASI = /^\s|\s$| {2}/;
const POLA_KENDALI = /[\p{Cc}\p{Cf}]/u;
const POLA_MARKAH = /[<>*_`#[\]]|https?:|www\./i;

/** Alasan sebuah teks tidak polos, atau null bila polos. */
export function alasanTidakPolos(teks: string): string | null {
  if (POLA_SPASI.test(teks)) return "spasi di awal, di akhir, atau spasi ganda";
  if (POLA_KENDALI.test(teks)) return "karakter kendali atau karakter tak terlihat";
  if (POLA_MARKAH.test(teks)) return "tanda HTML atau Markdown, atau tautan";
  return null;
}

// Pembuat skema kecil. Berupa fungsi agar tidak ada panggilan zod di tingkat atas modul.
const teksPolos = (maks: number) =>
  z
    .string()
    .min(1)
    .max(maks)
    .superRefine((teks, ctx) => {
      const alasan = alasanTidakPolos(teks);
      if (alasan) ctx.addIssue({ code: z.ZodIssueCode.custom, message: `Bukan teks polos: ${alasan}.`, params: { kode: "TEKS_POLOS" } });
    });
const pola = (p: RegExp, pesan: string) => z.string().regex(p, pesan);
const kodeKejadian = () => pola(POLA_KONTEN.kodeKejadian, "Kode kejadian berbentuk K-01.");
const idRujukan = () => pola(POLA_KONTEN.idRujukan, "Id rujukan berbentuk JR-01.");

// JS-27 (P-10): batas teks pilihan terpanjang semua bentuk; batas per bentuk diperiksa `langkah1`. `benar` (bentuk
// pilihan), `kelompok` (hanya Kelompokkan), dan `pasangan` (hanya Pasangkan) diwajibkan menurut bentuk di `langkah1`.
const opsi1 = () =>
  z
    .object({
      id: pola(POLA_KONTEN.idOpsi1, "Id pilihan Langkah 1 adalah 1a, 1b, 1c, atau 1d."),
      teks: teksPolos(PANJANG_KONTEN.opsiKalimat),
      benar: z.boolean().optional(),
      kelompok: z.union([z.literal(0), z.literal(1)]).optional(),
      pasangan: pola(POLA_KONTEN.idKanan1, "Pasangan menunjuk butir kanan 1e, 1f, 1g, atau 1h.").optional(),
      umpanBalik: teksPolos(PANJANG_KONTEN.umpanBalik),
    })
    .strict();
// JS-27 (P-8): butir kanan Pasangkan.
const butirKanan = () =>
  z
    .object({
      id: pola(POLA_KONTEN.idKanan1, "Id butir kanan adalah 1e, 1f, 1g, atau 1h."),
      teks: teksPolos(PANJANG_KONTEN.butirKanan),
    })
    .strict();
// JS-27 (P-9): kepingan Susun kata.
const kepingan = () =>
  z
    .object({
      id: pola(POLA_KONTEN.idKepingan, "Id kepingan adalah 1a sampai 1f."),
      teks: teksPolos(PANJANG_KONTEN.kepingan),
    })
    .strict();
/** JS-27d (P-9): isian Langkah 1 yang hanya dipakai Susun kata. */
const ISIAN_SUSUN = ["awalan", "kepingan", "susunan", "umpanBalikBenar", "umpanBalikKeliru"] as const;
/** JS-27 (P-2 sampai P-8): isian wajib setiap pilihan Langkah 1 menurut bentuk (Urutkan tidak punya). */
const ISIAN_OPSI = ["benar", "kelompok", "pasangan"] as const;
const isianWajib = (b: BentukBaru | undefined) => (b === "kelompok" ? "kelompok" : b === "pasang" ? "pasangan" : b === "urut" ? null : "benar");

/**
 * JS-27 (P-1 sampai P-4, P-10, P-11): isi Langkah 1 menurut `bentuk`. Jumlah pilihan yang tidak sesuai bentuk menjadi
 * `BENTUK_JUMLAH`, dan teks pilihan Pilih satu atau Dua pilihan yang lebih dari 90 karakter menjadi `TEKS_PANJANG`.
 * Kejadian tanpa `bentuk` (Pilih satu) tetap sah dengan data yang sama persis seperti sebelum JS-27.
 */
const langkah1 = () =>
  z
    .object({
      bentuk: z.enum(BENTUK_BARU).optional(),
      pertanyaan: teksPolos(PANJANG_KONTEN.pertanyaan),
      kelompok: z.tuple([teksPolos(PANJANG_KONTEN.labelKelompok), teksPolos(PANJANG_KONTEN.labelKelompok)]).optional(),
      opsi: z.array(opsi1()).min(1).max(6).optional(), // JS-27d: tidak ada di Susun kata
      kanan: z.array(butirKanan()).min(1).max(6).optional(),
      // JS-27d (P-9): Susun kata.
      awalan: teksPolos(PANJANG_KONTEN.awalan).optional(),
      kepingan: z.array(kepingan()).min(1).max(8).optional(),
      susunan: z.array(z.array(z.string().max(4)).max(8)).max(6).optional(),
      umpanBalikBenar: teksPolos(PANJANG_KONTEN.umpanBalik).optional(),
      umpanBalikKeliru: teksPolos(PANJANG_KONTEN.umpanBalik).optional(),
      petunjuk: teksPolos(PANJANG_KONTEN.petunjuk),
    })
    .strict()
    .superRefine((l, ctx) => {
      const isu = (path: (string | number)[], message: string, kode: string) => ctx.addIssue({ code: z.ZodIssueCode.custom, path, message, params: { kode } });
      const wajib = "Kolom wajib tidak ada.";
      // JS-27d (P-9): Susun kata memakai kepingan, 1–3 susunan, dan dua umpan balik, tanpa `opsi`; bentuk lain sebaliknya.
      if (l.bentuk === "susun") {
        if (l.opsi) isu([], "Kolom tidak dikenal: opsi.", "KOLOM_ASING");
        for (const k of ["kepingan", "susunan", "umpanBalikBenar", "umpanBalikKeliru"] as const) if (l[k] === undefined) isu([k], wajib, "BENTUK");
        if (l.kepingan) periksaPilihanBentuk("susun", l.kepingan, ctx, ["kepingan"]);
        if (l.susunan && (l.susunan.length < 1 || l.susunan.length > 3)) isu(["susunan"], `${l.susunan.length} susunan; Susun kata memakai 1 sampai 3.`, "BENTUK_JUMLAH");
        if (l.kanan || l.kelompok) isu([], `Kolom tidak dikenal: ${l.kanan ? "kanan" : "kelompok"}.`, "KOLOM_ASING");
        return;
      }
      for (const k of ISIAN_SUSUN) if (l[k] !== undefined) isu([], `Kolom tidak dikenal: ${k}.`, "KOLOM_ASING");
      if (!l.opsi) {
        isu(["opsi"], wajib, "BENTUK");
        return;
      }
      periksaPilihanBentuk(l.bentuk, l.opsi, ctx, ["opsi"]);
      // JS-27 (P-6 sampai P-10): label kelompok dan `kelompok` per pernyataan hanya di Kelompokkan, `pasangan` dan `kanan`
      // hanya di Pasangkan, Urutkan tanpa ketiganya, dan `benar` di bentuk lain.
      const kel = l.bentuk === "kelompok";
      if (kel && !l.kelompok) isu(["kelompok"], wajib, "BENTUK");
      if (!kel && l.kelompok) isu([], "Kolom tidak dikenal: kelompok.", "KOLOM_ASING");
      // JS-27c (P-8): butir kanan hanya di Pasangkan, tepat 4.
      const pas = l.bentuk === "pasang";
      if (pas && !l.kanan) isu(["kanan"], wajib, "BENTUK");
      if (!pas && l.kanan) isu([], "Kolom tidak dikenal: kanan.", "KOLOM_ASING");
      if (pas && l.kanan && l.kanan.length !== 4) isu(["kanan"], `${l.kanan.length} butir kanan; Pasangkan memakai tepat 4.`, "BENTUK_JUMLAH");
      const ada = isianWajib(l.bentuk);
      l.opsi.forEach((o, i) => {
        if (ada && o[ada] === undefined) isu(["opsi", i, ada], wajib, "BENTUK");
        for (const lain of ISIAN_OPSI) if (lain !== ada && o[lain] !== undefined) isu(["opsi", i], `Kolom tidak dikenal: ${lain}.`, "KOLOM_ASING");
      });
    });
const opsi2 = () =>
  z
    .object({
      id: pola(POLA_KONTEN.idOpsi2, "Id pilihan Langkah 2 adalah 2a, 2b, atau 2c."),
      teks: teksPolos(PANJANG_KONTEN.opsi2),
      tingkat: z.enum(["tepat", "kurang", "berisiko"]),
      terjadi: teksPolos(PANJANG_KONTEN.terjadi),
    })
    .strict();

function buatSkemaIsiKejadian() {
  return z
    .object({
      kode: kodeKejadian(),
      judul: teksPolos(PANJANG_KONTEN.judul),
      zona: z.enum(["z1", "z2", "z3", "z4", "z5", "z6", "z7", "z8"]),
      setTokoh: z
        .array(pola(POLA_KONTEN.kunciAset, "Kunci aset berbentuk npc_… atau obj_…, huruf kecil, paling banyak 32 karakter."))
        .min(BATAS_KONTEN.setTokohMin)
        .max(BATAS_KONTEN.setTokohMaks),
      situasi: teksPolos(PANJANG_KONTEN.situasi),
      langkah1: langkah1(),
      langkah2: z
        .object({
          pertanyaan: teksPolos(PANJANG_KONTEN.pertanyaan),
          opsi: z.tuple([opsi2(), opsi2(), opsi2()]),
        })
        .strict(),
      kartu: z
        .object({
          hak: teksPolos(PANJANG_KONTEN.hak),
          kewajiban: teksPolos(PANJANG_KONTEN.kewajiban),
          rujukan: z.array(idRujukan()).min(BATAS_KONTEN.rujukanMin).max(BATAS_KONTEN.rujukanMaks),
        })
        .strict(),
      topik: teksPolos(PANJANG_KONTEN.topik),
      jenis: z.enum(["pelanggaran_hak", "pengabaian_kewajiban", "keduanya"]),
    })
    .strict();
}

function buatSkemaRujukanBank() {
  return z
    .object({
      id: idRujukan(),
      teks: teksPolos(PANJANG_KONTEN.teksRujukan),
      sumber: z
        .string()
        .max(PANJANG_KONTEN.sumber)
        .regex(POLA_KONTEN.sumber, "Sumber berupa 1–3 alamat https:// yang dipisah \" · \"."),
      kodeSehari: pola(POLA_KONTEN.kodeSehari, "Kode Sehari Setara berbentuk R-01.").nullable(),
      catatan: teksPolos(PANJANG_KONTEN.catatan),
    })
    .strict();
}

function buatSkemaPaketBank() {
  return z
    .object({
      nama: teksPolos(PANJANG_KONTEN.namaPaket),
      deskripsi: teksPolos(PANJANG_KONTEN.deskripsiPaket),
      kejadian: z.array(kodeKejadian()).min(1).max(BATAS_KONTEN.kejadianPaketMaks),
    })
    .strict();
}

function buatSkemaBankAwal() {
  return z
    .object({
      versi: z.literal(VERSI_BANK),
      rujukan: z.array(buatSkemaRujukanBank()).min(1),
      kejadian: z.array(buatSkemaIsiKejadian()).min(1),
      paket: z.array(buatSkemaPaketBank()).min(1),
    })
    .strict();
}

/** Satu versi kejadian (Architecture 5.1 dan 5.4). Dipakai bank awal dan penyunting konsol. */
// JS-27: jumlah pilihan per bentuk diperiksa `superRefine`, jadi hasil yang lolos selalu berbentuk `IsiKejadian`.
export const skemaIsiKejadian: z.ZodType<IsiKejadian> = /* @__PURE__ */ buatSkemaIsiKejadian() as unknown as z.ZodType<IsiKejadian>;
/** Satu rujukan di berkas bank awal. */
export const skemaRujukanBank: z.ZodType<RujukanBank> = /* @__PURE__ */ buatSkemaRujukanBank();
/** Satu paket di berkas bank awal. */
export const skemaPaketBank: z.ZodType<PaketBank> = /* @__PURE__ */ buatSkemaPaketBank();
/** Seluruh berkas `server/jejak-setara/seed/bank-awal.json`. */
export const skemaBankAwal: z.ZodType<BankAwal> = /* @__PURE__ */ buatSkemaBankAwal() as unknown as z.ZodType<BankAwal>;
