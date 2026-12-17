// Protokol real-time Jejak Setara (Architecture 6; spesifikasi JS-02, P-33 sampai P-38). Sejak JS-10 (P-16) pesan
// layar kelas ada di `protokol-kelas.ts`, yang hanya diimpor server dan konsol; pembantu skema di sini diekspor untuknya.
// Satu sumber skema zod untuk klien dan server (JA-07). Setiap pesan berbentuk { v: PROTOKOL_VERSI, t: "<tipe>", … };
// kunci tambahan ditolak (.strict()). Batas ukuran 2 KB dan frekuensi pesan diperiksa di tingkat
// sambungan (JS-03), bukan di sini.
//
// Skema di tingkat atas modul ditandai /* @__PURE__ */ dan isinya dibuat oleh fungsi, sehingga halaman
// yang hanya mengimpor PROTOKOL_VERSI tidak ikut membawa zod dan skema ini saat dibundel.
import { z } from "zod";

// Versi protokol bersama klien dan server (Architecture JA-07); naikkan bila protokol berubah tidak kompatibel.
// Nilainya di versi.ts agar halaman tanpa skema tidak ikut membawa zod (JS-03).
import { PROTOKOL_VERSI } from "./versi";
import { POLA_KODE_MASUK_ULANG } from "./aturan";
export { PROTOKOL_VERSI };

/** Kode galat protokol (Architecture 6.7). Kalimat yang tampil ditetapkan di JS-03. */
export const KODE_GALAT = [
  "RUANG_TIDAK_ADA",
  "RUANG_PENUH",
  "RUANG_TERKUNCI",
  "TERLAMBAT",
  "NAMA_DIPAKAI",
  "VERSI_BERBEDA",
  "TERLALU_CEPAT",
  "DIKELUARKAN",
  "BUKAN_JANGKAUAN",
  "NOMOR_ABSEN_DIPAKAI", // JS-03
  "NAMA_DITOLAK", // JS-14 (P-42): nama buatan siswa tidak sah, tertangkap penyaring, atau diblokir
  "KODE_MASUK_ULANG_SALAH", // JS-16b (P-14): kode dari guru salah atau kedaluwarsa
] as const;
export type KodeGalat = (typeof KODE_GALAT)[number];

/** Batas angka dan larik di dalam pesan (Architecture 5.4 dan 6.6). */
export const BATAS_PESAN = {
  pemainMaks: 100, // sama dengan BATAS.pemainMaks (JS-03, Permintaan C-8)
  duniaMaks: 64, // isi `dunia` paling banyak 64 pemain
  kejadianMaks: 64,
  seqMaks: 1_000_000_000,
  rttMsMaks: 60_000, // JS-15 (P-27): waktu pulang-pergi di `ping`
  koordinatPxMaks: 8192, // peta terbesar: 512 ubin × 16 piksel
  koordinatUbinMaks: 511,
  avatarMaks: 7, // 8 avatar: 0–7
  nomorAbsenMin: 1,
  nomorAbsenMaks: 50,
  tambahWaktuDetikMaks: 600,
} as const;

/** Panjang teks paling banyak (Architecture 5.4; nama samaran 24). */
export const PANJANG_TEKS = {
  judul: 32,
  situasi: 280,
  pertanyaan: 100,
  opsi1: 90,
  opsiKalimat: 160, // JS-27 (P-4): pilihan Pilih kalimat adalah satu kalimat situasi
  pernyataan: 70, // JS-27 (P-6): pernyataan Kelompokkan
  labelKelompok: 16, // JS-27 (P-6): label kelompok Kelompokkan
  langkahUrut: 55, // JS-27 (P-7): langkah Urutkan
  butirKiri: 50, // JS-27 (P-8): butir kiri Pasangkan
  butirKanan: 40, // JS-27 (P-8): butir kanan Pasangkan
  kepingan: 15, // JS-27 (P-9): kepingan Susun kata
  awalan: 30, // JS-27 (P-9): awalan Susun kata
  opsi2: 140,
  umpanBalik: 160,
  terjadi: 160,
  petunjuk: 120,
  hak: 120,
  kewajiban: 120,
  rujukan: 160,
  nama: 24,
  pesanGalat: 160,
} as const;

/**
 * JS-27 (P-1): ketujuh bentuk Langkah 1 baru (JS-27a sampai JS-27d). Pilih satu tidak punya nilai `bentuk`, sehingga
 * pesan kejadian Pilih satu sama persis dengan v1.2.
 */
export const BENTUK_BARU = ["dua", "kalimat", "beberapa", "kelompok", "urut", "pasang", "susun"] as const;
/**
 * JS-27 (P-2 sampai P-9): jumlah pilihan Langkah 1 (`maks` bila jumlahnya rentang) dan batas teksnya menurut bentuk
 * ("satu" = tanpa isian `bentuk`). Pasangkan: butir kiri; butir kanan diperiksa terpisah (tepat 4, teks ≤ 40). Susun
 * kata: kepingan.
 */
export const PILIHAN_BENTUK = {
  satu: { jumlah: 4, panjangTeks: PANJANG_TEKS.opsi1 },
  dua: { jumlah: 2, panjangTeks: PANJANG_TEKS.opsi1 },
  kalimat: { jumlah: 3, panjangTeks: PANJANG_TEKS.opsiKalimat },
  beberapa: { jumlah: 4, panjangTeks: PANJANG_TEKS.opsi1 },
  kelompok: { jumlah: 4, panjangTeks: PANJANG_TEKS.pernyataan },
  urut: { jumlah: 4, panjangTeks: PANJANG_TEKS.langkahUrut },
  pasang: { jumlah: 3, panjangTeks: PANJANG_TEKS.butirKiri },
  susun: { jumlah: 4, maks: 6, panjangTeks: PANJANG_TEKS.kepingan }, // kepingan
} as const;
/** JS-27 (P-24 sampai P-28): bentuk berbutir banyak; jawabannya bukan satu id (P-41) dan `hasil_1` memuat `rincian1`. */
export const bentukBanyak = (b: string | undefined): b is "beberapa" | "kelompok" | "urut" | "pasang" | "susun" =>
  b === "beberapa" || b === "kelompok" || b === "urut" || b === "pasang" || b === "susun";
/** JS-27 (P-26, P-28): bentuk yang jawabannya urutan id (Urutkan dan Susun kata). */
export const bentukUrutan = (b: string | undefined): b is "urut" | "susun" => b === "urut" || b === "susun";
/**
 * JS-27 T-1: Dua pilihan dan Pilih kalimat tidak mengacak urutan pilihan, sehingga pratinjau dan statistik menyebut
 * bahwa pemain melihat urutan yang sama; bentuk lain dan Pilih satu diacak per pemain.
 */
export const urutanTetap = (b: string | undefined): boolean => b === "dua" || b === "kalimat";

const POLA_ID = /^[A-Za-z0-9_-]{1,32}$/;
const POLA_TOKEN = /^[A-Za-z0-9_-]{43}$/;
const POLA_KODE = /^[a-z0-9_]{1,32}$/;

// Pembuat skema kecil. Berupa fungsi agar tidak ada panggilan zod di tingkat atas modul.
export const id = () => z.string().regex(POLA_ID);
export const teks = (maks: number) => z.string().min(1).max(maks);
export const angkaBulat = (min: number, maks: number) => z.number().int().min(min).max(maks);
export const waktu = () => z.number().finite().nonnegative(); // milidetik
export const waktuAtauKosong = () => waktu().nullable();
export const koordinatPx = () => z.number().finite().min(0).max(BATAS_PESAN.koordinatPxMaks);
const koordinatUbin = () => angkaBulat(0, BATAS_PESAN.koordinatUbinMaks);
const arah = () => z.enum(["bawah", "atas", "kanan", "kiri"]);
const skill = () => z.enum(["lari", "kompas", "petunjuk", "teropong", "angkot"]);
export const tingkat = () => z.enum(["tepat", "kurang", "berisiko"]);
export const avatar = () => angkaBulat(0, BATAS_PESAN.avatarMaks);
export const warnaTas = () => z.enum(["sun", "mango", "coral", "rose", "berry", "teal", "leaf", "sky-d"]);
export const statusRuang = () => z.enum(["lobi", "hitung_mundur", "main", "jeda", "selesai", "pembahasan", "ditutup"]);
export const nama = () => teks(PANJANG_TEKS.nama);
/** JS-14 (P-58): mode nama ruang, daftar nama samaran atau nama buatan siswa. */
export const modeNama = () => z.enum(["daftar", "bebas"]);
export const skor = () => angkaBulat(0, 1_000_000);
export const peringkat = () => angkaBulat(1, BATAS_PESAN.pemainMaks);
const poin = () => angkaBulat(0, 100);
/** JS-27: isian `bentuk` pilihan, hanya untuk kejadian berbentuk baru. */
export const bentukBaru = () => z.enum(BENTUK_BARU);
/** JS-27: teks pilihan Langkah 1 paling panjang semua bentuk; batas per bentuk diperiksa `periksaPilihanBentuk`. */
export const teksOpsi1 = () => teks(PANJANG_TEKS.opsiKalimat);

/**
 * JS-27 (bagian "Data, protokol, API, dan migrasi"; P-10, P-11): jumlah pilihan Langkah 1 dan panjang teksnya harus
 * sesuai bentuk. Tanpa `bentuk` berarti Pilih satu: tepat 4 pilihan dan teks paling banyak 90 karakter, seperti v1.2.
 * Dipakai protokol dan skema isi kejadian; `params.kode` menjadi kode temuan `BENTUK_JUMLAH` atau `TEKS_PANJANG`.
 */
export function periksaPilihanBentuk(bentuk: (typeof BENTUK_BARU)[number] | undefined, opsi: readonly { teks: string }[], ctx: z.RefinementCtx, jalur: (string | number)[]): void {
  const aturan: { jumlah: number; maks?: number; panjangTeks: number } = PILIHAN_BENTUK[bentuk ?? "satu"];
  const { jumlah, panjangTeks } = aturan;
  const maks = aturan.maks ?? jumlah;
  const isu = (path: (string | number)[], message: string, kode: string) => ctx.addIssue({ code: z.ZodIssueCode.custom, path, message, params: { kode } });
  if (opsi.length < jumlah || opsi.length > maks) isu(jalur, `${opsi.length} pilihan; bentuk ini memakai ${maks === jumlah ? `tepat ${jumlah}` : `${jumlah} sampai ${maks}`}.`, "BENTUK_JUMLAH");
  opsi.forEach((o, i) => {
    if (o.teks.length > panjangTeks) isu([...jalur, i, "teks"], `Teks ${o.teks.length} karakter, batasnya ${panjangTeks}.`, "TEKS_PANJANG");
  });
}

export const kartu = () =>
  z
    .object({
      hak: teks(PANJANG_TEKS.hak),
      kewajiban: teks(PANJANG_TEKS.kewajiban),
      rujukan: z.array(teks(PANJANG_TEKS.rujukan)).min(1).max(4),
    })
    .strict();
const pengaturan = () =>
  z
    .object({
      durasiMenit: z.union([z.literal(5), z.literal(10), z.literal(15), z.literal(20)]), // 5 sejak JS-25 (tambahan 1)
      batasPemain: angkaBulat(1, BATAS_PESAN.pemainMaks), // 1 hanya di ruang latihan (JS-28, tambahan 3)
      batasTerlambatMenit: angkaBulat(0, 10),
      skillAktif: z
        .array(skill())
        .max(5)
        .refine((daftar) => new Set(daftar).size === daftar.length, "skill ganda"),
      modeNomorAbsen: z.boolean(),
      uji: z.boolean(),
      modeNama: modeNama(), // JS-14: mode yang berlaku untuk pemain ini (P-34, P-41)
    })
    .strict();

/** Skema satu pesan: amplop { v: PROTOKOL_VERSI, t } ditambah isi, tanpa kunci tambahan (versi 2 sejak JS-08). */
export function pesan<T extends string, S extends z.ZodRawShape>(t: T, isi: () => S) {
  return z.object({ v: z.literal(PROTOKOL_VERSI), t: z.literal(t), ...isi() }).strict();
}

// ---------------------------------------------------------------------------------------------
// Pemain → server (Architecture 6.3)

const pHalo = /* @__PURE__ */ pesan("halo", () => ({
  peran: z.literal("pemain"),
  token: z.string().regex(POLA_TOKEN).optional(), // 32 byte acak, base64url tanpa padding
  nomorAbsen: angkaBulat(BATAS_PESAN.nomorAbsenMin, BATAS_PESAN.nomorAbsenMaks).optional(),
  kodeMasukUlang: z.string().regex(POLA_KODE_MASUK_ULANG).optional(), // JS-16b (P-13)
}));
const pPilihIdentitas = /* @__PURE__ */ pesan("pilih_identitas", () => ({ nama: nama(), avatar: avatar() }));
const pMintaNama = /* @__PURE__ */ pesan("minta_nama", () => ({})); // tombol "Acak ulang" (JS-03)
const pGerak = /* @__PURE__ */ pesan("gerak", () => ({
  x: koordinatPx(),
  y: koordinatPx(),
  arah: arah(),
  jalan: z.boolean(),
  seq: angkaBulat(0, BATAS_PESAN.seqMaks),
}));
const pPeriksa = /* @__PURE__ */ pesan("periksa", () => ({ kejadianId: id() }));
// JS-27 (P-40): `opsiId` tetap wajib (id pertama isian); Pilih beberapa, Urutkan, dan Susun kata mengirim `pilihanIds`, Kelompokkan
// `kelompokIsi`, dan Pasangkan `pasanganIsi`.
const pKunci1 = /* @__PURE__ */ pesan("kunci_1", () => ({
  kejadianId: id(),
  opsiId: id(),
  pilihanIds: z.array(id()).min(1).max(6).optional(),
  kelompokIsi: z
    .array(z.object({ id: id(), k: z.union([z.literal(0), z.literal(1)]) }).strict())
    .length(4)
    .optional(),
  pasanganIsi: z
    .array(z.object({ kiri: id(), kanan: id() }).strict())
    .length(3)
    .optional(),
}));
const pKunci2 = /* @__PURE__ */ pesan("kunci_2", () => ({ kejadianId: id(), opsiId: id() }));
const pTutupDialog = /* @__PURE__ */ pesan("tutup_dialog", () => ({ kejadianId: id() }));
const pPakaiSkill = /* @__PURE__ */ pesan("pakai_skill", () => ({
  skill: skill(),
  kejadianId: id().optional(),
  halteId: z.string().regex(/^halte-[0-9]{1,2}$/).optional(), // JS-18 (P-40): hanya untuk Angkot, sejak versi 6
}));
const pAmbilKotak = /* @__PURE__ */ pesan("ambil_kotak", () => ({ kotakId: id() }));
// JS-15 (P-27): `rttMs` = waktu pulang-pergi terakhir yang diukur HP; `ping` pertama tanpa nilai ini.
const pPing = /* @__PURE__ */ pesan("ping", () => ({ tKlien: waktu(), rttMs: angkaBulat(0, BATAS_PESAN.rttMsMaks).optional() }));
// JS-28 (P-43): jeda, lanjut, dan akhiri oleh pemain latihan sendiri; di ruang kelas diabaikan (tambahan 3).
const pLatihan = /* @__PURE__ */ pesan("latihan", () => ({ aksi: z.enum(["jeda", "lanjut", "akhiri"]) }));

export const skemaPemain = /* @__PURE__ */ z.discriminatedUnion("t", [
  pHalo,
  pPilihIdentitas,
  pMintaNama,
  pGerak,
  pPeriksa,
  pKunci1,
  pKunci2,
  pTutupDialog,
  pPakaiSkill,
  pAmbilKotak,
  pPing,
  pLatihan,
]);

// ---------------------------------------------------------------------------------------------
// Server → pemain (Architecture 6.3)

export const isiStatusRuang = () => ({
  status: statusRuang(),
  mulaiPada: waktuAtauKosong(),
  berakhirPada: waktuAtauKosong(),
  jedaSejak: waktuAtauKosong(),
});
export const isiGalat = () => ({ kode: z.enum(KODE_GALAT), pesan: z.string().max(PANJANG_TEKS.pesanGalat) });

const sSelamatDatang = /* @__PURE__ */ pesan("selamat_datang", () => ({
  pemainId: id(),
  token: z.string().regex(POLA_TOKEN),
  status: statusRuang(),
  pengaturan: pengaturan(),
  waktuServer: waktu(),
  versiPeta: angkaBulat(1, 1_000_000),
  saranNama: z.array(nama()).max(3),
  avatarTersedia: z.array(avatar()).max(BATAS_PESAN.avatarMaks + 1),
  // JS-28 (P-40): hanya di ruang latihan sendiri (tambahan 3).
  latihan: z
    .object({ judulPaket: teks(40), jumlahKejadian: angkaBulat(1, BATAS_PESAN.kejadianMaks), jedaMaksDetik: angkaBulat(0, 600) })
    .strict()
    .optional(),
}));
// JS-28 (P-42): sisa jeda dan alasan jeda hanya di ruang latihan sendiri; layar kelas tetap memakai isiStatusRuang.
const sStatusRuang = /* @__PURE__ */ pesan("status_ruang", () => ({
  ...isiStatusRuang(),
  sisaJedaMs: angkaBulat(0, 600_000).optional(),
  alasanJeda: z.enum(["pemain", "putus"]).optional(),
}));
const sDunia = /* @__PURE__ */ pesan("dunia", () => ({
  w: waktu(),
  // [id, x, y, arah, jalan, dialog]; unsur keenam `dialog` sejak versi 2 (JS-08, P-64).
  p: z.array(z.tuple([id(), koordinatPx(), koordinatPx(), arah(), z.boolean(), z.boolean()])).max(BATAS_PESAN.duniaMaks),
  n: angkaBulat(0, BATAS_PESAN.pemainMaks), // jumlah pemain berkeidentitas di ruang
}));
const sPemainBaru = /* @__PURE__ */ pesan("pemain_baru", () => ({ id: id(), nama: nama(), avatar: avatar(), warnaTas: warnaTas() }));
const sPemainPergi = /* @__PURE__ */ pesan("pemain_pergi", () => ({ id: id() }));
const sPribadi = /* @__PURE__ */ pesan("pribadi", () => ({
  skor: skor(),
  peringkat: peringkat(),
  selesai: z.array(id()).max(BATAS_PESAN.kejadianMaks),
  terlihat: z.array(id()).max(BATAS_PESAN.kejadianMaks),
  muatan: z
    .object({
      lari: angkaBulat(0, 2),
      kompas: angkaBulat(0, 2),
      petunjuk: angkaBulat(0, 2),
      teropong: angkaBulat(0, 1),
      angkot: angkaBulat(0, 1),
    })
    .strict(),
  aktifSampai: z
    .object({
      lari: waktu().optional(),
      kompas: waktu().optional(),
      petunjuk: waktu().optional(),
      teropong: waktu().optional(),
      angkot: waktu().optional(),
    })
    .strict(),
  kotakMenunggu: z.array(z.object({ id: id(), siapPada: waktu() }).strict()).max(BATAS_PESAN.kejadianMaks),
}));
const sKejadianTerlihat = /* @__PURE__ */ pesan("kejadian_terlihat", () => ({
  kejadianId: id(),
  x: koordinatUbin(),
  y: koordinatUbin(),
  setTokoh: z.array(id()).min(1).max(4), // tokoh dan properti di titik itu, sejak versi 2 (JS-08, P-64)
}));
const sKompas = /* @__PURE__ */ pesan("kompas", () => ({ x: koordinatUbin(), y: koordinatUbin(), berakhirPada: waktu() }));
const sKejadianTerbuka = /* @__PURE__ */ pesan("kejadian_terbuka", () => ({
  kejadianId: id(),
  judul: teks(PANJANG_TEKS.judul),
  situasi: teks(PANJANG_TEKS.situasi),
  setTokoh: z.array(id()).max(4),
  pertanyaan1: teks(PANJANG_TEKS.pertanyaan),
  // JS-27: `bentuk` hanya untuk kejadian berbentuk baru; jumlah dan panjang `opsi1` menurut bentuk (periksaPilihanBentuk).
  bentuk: bentukBaru().optional(),
  opsi1: z
    .array(z.object({ id: id(), teks: teksOpsi1() }).strict())
    .min(2)
    .max(6), // JS-27d: Susun kata sampai 6 kepingan
  kelompok1: z.tuple([teks(PANJANG_TEKS.labelKelompok), teks(PANJANG_TEKS.labelKelompok)]).optional(), // JS-27: hanya kelompok
  kanan1: z
    .array(z.object({ id: id(), teks: teks(PANJANG_TEKS.butirKanan) }).strict())
    .length(4)
    .optional(), // JS-27: hanya pasang
  awalan1: teks(PANJANG_TEKS.awalan).optional(), // JS-27: hanya susun, bila ada
  langkah: z.union([z.literal(1), z.literal(2)]),
}));
const sPetunjuk = /* @__PURE__ */ pesan("petunjuk", () => ({
  kejadianId: id(),
  kalimat: teks(PANJANG_TEKS.petunjuk),
  opsiDicoret: id().optional(), // JS-27 (P-29): tidak ada untuk Petunjuk tanpa coretan (Dua pilihan, Pilih beberapa)
  jumlahBenar: z.union([z.literal(2), z.literal(3)]).optional(), // JS-27 (P-29): hanya Pilih beberapa
  tetap: z.object({ id: id(), nilai: angkaBulat(0, 6) }).strict().optional(), // JS-27 (P-29): butir yang dikunci Petunjuk
}));
const sHasil1 = /* @__PURE__ */ pesan("hasil_1", () => ({
  bentuk: bentukBaru().optional(), // JS-27 (P-42): hanya untuk kejadian berbentuk baru
  benar: z.boolean(),
  opsiBenar: id(),
  umpanBalik: teks(PANJANG_TEKS.umpanBalik), // untuk pilihan pemain
  umpanBalikBenar: teks(PANJANG_TEKS.umpanBalik).optional(), // untuk pilihan benar, bila pemain keliru
  poin: poin(),
  // JS-27 (P-42): rincian per butir menurut urutan tampil, hanya untuk bentuk berbutir banyak.
  rincian1: z
    .array(z.object({ id: id(), kamu: z.string().max(8), tepat: z.string().max(8) }).strict())
    .max(6)
    .optional(),
  pertanyaan2: teks(PANJANG_TEKS.pertanyaan),
  opsi2: z
    .array(z.object({ id: id(), teks: teks(PANJANG_TEKS.opsi2) }).strict())
    .length(3),
}));
const sHasil2 = /* @__PURE__ */ pesan("hasil_2", () => ({
  tingkat: tingkat(),
  poin: poin(),
  terjadi: teks(PANJANG_TEKS.terjadi),
  opsiTepat: z.array(id()).min(1).max(3), // semua pilihan bertingkat tepat
  kartu: kartu(),
}));
const sKoreksi = /* @__PURE__ */ pesan("koreksi", () => ({
  x: koordinatPx(),
  y: koordinatPx(),
  seq: angkaBulat(0, BATAS_PESAN.seqMaks),
}));
const sPemberitahuan = /* @__PURE__ */ pesan("pemberitahuan", () => ({ kode: z.string().regex(POLA_KODE) }));
const sSelesai = /* @__PURE__ */ pesan("selesai", () => ({
  skor: skor(),
  peringkat: peringkat(),
  jumlahPemain: angkaBulat(1, BATAS_PESAN.pemainMaks),
  rekap: z
    .array(
      z
        .object({
          kejadianId: id(),
          judul: teks(PANJANG_TEKS.judul),
          pilihan1: teksOpsi1(), // JS-27: sampai 160 karakter untuk Pilih kalimat
          benar1: z.boolean(),
          opsiBenar1: teksOpsi1(),
          bentuk1: bentukBaru().optional(), // JS-27 (P-36): hanya untuk kejadian berbentuk baru
          poin1: angkaBulat(0, 40).optional(),
          // JS-27 (P-36): baris per butir, hanya untuk bentuk berbutir banyak.
          baris1: z
            .array(z.object({ teks: teksOpsi1(), benar: z.boolean(), kamu: teksOpsi1().nullable(), tepat: teksOpsi1().nullable() }).strict())
            .max(6)
            .optional(),
          pilihan2: teks(PANJANG_TEKS.opsi2).nullable(), // null bila Langkah 2 belum dijawab
          tingkat2: tingkat().nullable(),
          opsiTepat2: z.array(teks(PANJANG_TEKS.opsi2)).min(1).max(3),
          poin: poin(),
          rujukan: z.array(teks(PANJANG_TEKS.rujukan)).min(1).max(4),
          // JS-28 (P-41): kartu dampak, hanya di ruang latihan sendiri.
          terjadi2: teks(PANJANG_TEKS.terjadi).nullable().optional(),
          hak: teks(PANJANG_TEKS.hak).optional(),
          kewajiban: teks(PANJANG_TEKS.kewajiban).optional(),
        })
        .strict(),
    )
    .max(BATAS_PESAN.kejadianMaks),
  // JS-28 (P-41): alasan akhir dan kejadian yang belum dijawab, hanya di ruang latihan sendiri.
  akhir: z.enum(["waktu", "pemain", "jeda"]).optional(),
  belum: z.array(teks(PANJANG_TEKS.judul)).max(BATAS_PESAN.kejadianMaks).optional(),
}));
const sGalat = /* @__PURE__ */ pesan("galat", isiGalat);
const sPong = /* @__PURE__ */ pesan("pong", () => ({ tKlien: waktu(), waktuServer: waktu() }));
const sSaranNama = /* @__PURE__ */ pesan("saran_nama", () => ({ saranNama: z.array(nama()).max(3) })); // JS-03
const sNamaBaru = /* @__PURE__ */ pesan("nama_baru", () => ({ id: id(), nama: nama() })); // JS-14 (P-46)
const sModeNama = /* @__PURE__ */ pesan("mode_nama", () => ({ modeNama: modeNama() })); // JS-14 (P-44, P-48)

function buatSkemaServerPemain() {
  return z
    .discriminatedUnion("t", [
  sSelamatDatang,
  sStatusRuang,
  sDunia,
  sPemainBaru,
  sPemainPergi,
  sPribadi,
  sKejadianTerlihat,
  sKompas,
  sKejadianTerbuka,
  sPetunjuk,
  sHasil1,
  sHasil2,
  sKoreksi,
  sPemberitahuan,
  sSelesai,
  sGalat,
  sPong,
  sSaranNama,
  sNamaBaru,
  sModeNama,
    ])
    .superRefine((p, ctx) => {
      // JS-27: jumlah dan panjang pilihan Langkah 1 menurut bentuk.
      if (p.t !== "kejadian_terbuka") return;
      periksaPilihanBentuk(p.bentuk, p.opsi1, ctx, ["opsi1"]);
      if ((p.bentuk === "kelompok") !== (p.kelompok1 !== undefined)) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["kelompok1"], message: "kelompok1 hanya untuk kelompok" });
      if ((p.bentuk === "pasang") !== (p.kanan1 !== undefined)) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["kanan1"], message: "kanan1 hanya untuk pasang" });
      if (p.awalan1 !== undefined && p.bentuk !== "susun") ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["awalan1"], message: "awalan1 hanya untuk susun" });
    });
}
export const skemaServerPemain = /* @__PURE__ */ buatSkemaServerPemain();

export type PesanPemain = z.infer<typeof skemaPemain>;
export type PesanServerPemain = z.infer<typeof skemaServerPemain>;
