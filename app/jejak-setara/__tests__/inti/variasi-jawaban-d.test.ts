// Uji unit JS-27d (spesifikasi JS-27, bagian "Rencana uji", Unit; AC-2 sampai AC-4, AC-6, AC-9 sampai AC-14, AC-21):
// Susun kata: skema dan validasi, skor, protokol, keadaan dialog, inti ruang (urutan, kunci, Petunjuk, hasil, rekap,
// pembahasan), statistik, rincian dan CSV, pratinjau, penyunting konsol, dan Tambahan T-1 (teks urutan pilihan).
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BENTUK_PENYUNTING, isianHilang, ubahBentukIsi } from "../../admin/bank/bentuk";
import { hapusKepingan, hapusSusunan, idKepingan, ketukSusunan, tambahKepingan, tambahSusunan, ubahIsianSusun, ulangiSusunan } from "../../admin/bank/bentuk-susun";
import { batasKolom } from "../../admin/bank/BagianPenyunting";
import { bukaDialog, kunci, MASA_TUNGGU_DIALOG_MS, pilih, pilihNomor, siapKunci1, terimaHasil1, terimaPetunjuk, tekanPetunjuk, type KeadaanDialog } from "../../bersama/dialogKeadaan";
import { acakBerbenih } from "../../inti/acak";
import { barisLangkah1, butirTepat1, kalimatSusun, langkah1Tepat, poinLangkah1, rincianLangkah1, susunanTerdekat } from "../../inti/aturan";
import { KODE_TEMUAN, periksaKejadian } from "../../inti/konten/periksa";
import { skemaIsiKejadian } from "../../inti/konten/skema";
import { BENTUK_BARU, PROTOKOL_VERSI, skemaPemain, skemaServerPemain, urutanTetap, type PesanServerPemain } from "../../inti/protokol";
import { skemaServerKelas } from "../../inti/protokol-kelas";
import { tambahanDiperlukan } from "../../inti/ruang";
import { skemaStatistik, susunStatistik } from "../../inti/statistik";
import type { IsiKejadian, Langkah1Susun, PengaturanRuang } from "../../inti/tipe";
import { bacaPesanPratinjau, hasilLangkah1, pesanTerbuka as terbukaPratinjau, petunjukPratinjau } from "../../pemain/pratinjau";
import { TEKS, teksBaris1 } from "../../teks";
import { TEKS_KONSOL } from "../../teks-konsol";
import { csvJawaban, rincianJawaban } from "../../../../server/jejak-setara/src/ekspor/csv";
import { alarm, buatKeadaan, pesanDataPembahasan, sambunganMasuk, terimaHalo, terimaKelas, terimaPemain, type KeadaanRuang, type Keluaran } from "../../../../server/jejak-setara/src/ruang/inti-ruang";
import { barisJawabanD1, jawabanBaru, jawabanKunci1, kunciLangkah1, pesanHasil1, pesanPetunjuk, pesanTerbuka, tempatkanRuang, urutanPilihan, type KejadianMasuk } from "../../../../server/jejak-setara/src/ruang/kejadian-ruang";
import { PETA_KAMPUNG, TITIK_PER_ZONA } from "../../../../server/jejak-setara/src/ruang/peta-kampung";
import { susunRekap } from "../../../../server/jejak-setara/src/ruang/rekap-ruang";
import { pilihCoretan, skillBaru } from "../../../../server/jejak-setara/src/ruang/skill-ruang";
import { bacaBankAwal, kunciAsetDisetujui } from "../konten/naskah-urai";
import { MASUK } from "../ruang/bankUji";

const V = PROTOKOL_VERSI;
type Pesan<T extends PesanServerPemain["t"]> = Extract<PesanServerPemain, { t: T }>;
const { bank } = bacaBankAwal();
const konteks = { rujukan: new Set(bank.rujukan.map((r) => r.id)), kunciAset: kunciAsetDisetujui() };
/**
 * Kejadian uji P-70: K-907 Susun kata, awalan "Wayan tetap bisa", lima kepingan (belajar, di sekolah, dan, membantu,
 * orang tuanya) dan dua susunan benar: 1a-1b-1c-1d-1e dan 1d-1e-1c-1a-1b.
 */
const UJI = (JSON.parse(readFileSync(new URL("../../../../e2e/jejak-setara/data/kejadian-variasi.json", import.meta.url), "utf8")) as { kejadian: IsiKejadian[] }).kejadian;
const SUSUN = UJI.find((k) => k.langkah1.bentuk === "susun")!;
const L1 = SUSUN.langkah1 as Langkah1Susun;
type Mentah = Record<string, unknown> & { langkah1: Record<string, unknown> & { kepingan: Record<string, unknown>[]; susunan: string[][] } };
const salin = (isi: IsiKejadian, f: (k: Mentah) => void): unknown => {
  const k = structuredClone(isi) as unknown as Mentah;
  f(k);
  return k;
};
const temuan = (isi: unknown) => periksaKejadian(isi, konteks);
const kode = (isi: unknown) => temuan(isi).map((t) => t.kode);
const teks = (id: string) => L1.kepingan.find((k) => k.id === id)!.teks;
const SATU_ISI = bank.kejadian.find((x) => x.kode === "K-03")!;

describe("isi dan validasi Susun kata (P-9, P-10, P-11; AC-2)", () => {
  it("kejadian uji K-907 dan contoh Lampiran A lolos tanpa temuan; skema mengembalikan data yang sama persis", () => {
    expect(temuan(SUSUN)).toEqual([]);
    expect(skemaIsiKejadian.parse(SUSUN)).toEqual(SUSUN);
    const lampiran = salin(SUSUN, (k) => {
      k.langkah1 = {
        bentuk: "susun",
        pertanyaan: "Susun kepingan menjadi kalimat tentang hak.",
        petunjuk: "Mulai dari hak yang dimiliki.",
        awalan: "Setiap murid berhak",
        kepingan: [
          { id: "1a", teks: "atas" },
          { id: "1b", teks: "pendidikan" },
          { id: "1c", teks: "yang" },
          { id: "1d", teks: "layak" },
        ],
        susunan: [["1a", "1b", "1c", "1d"]],
        umpanBalikBenar: "Tepat. Pendidikan yang layak adalah hak setiap murid.",
        umpanBalikKeliru: "Belum tepat. Hak itu adalah atas pendidikan yang layak.",
      };
    });
    expect(temuan(lampiran)).toEqual([]);
  });

  it("4–6 kepingan sampai 15 karakter, awalan sampai 30 (boleh kosong), id 1a–1f menurut urutan, tanpa opsi", () => {
    expect(kode(salin(SUSUN, (k) => (k.langkah1.kepingan[0].teks = "x".repeat(16))))).toContain("TEKS_PANJANG");
    expect(kode(salin(SUSUN, (k) => (k.langkah1.kepingan[0].teks = "x".repeat(15))))).toEqual([]);
    expect(kode(salin(SUSUN, (k) => (k.langkah1.awalan = "x".repeat(31))))).toContain("TEKS_PANJANG");
    expect(kode(salin(SUSUN, (k) => delete k.langkah1.awalan))).toEqual([]);
    const enam = salin(SUSUN, (k) => {
      k.langkah1.kepingan.push({ id: "1f", teks: "lagi" });
      k.langkah1.susunan = k.langkah1.susunan.map((s) => [...s, "1f"]);
    });
    expect(kode(enam)).toEqual([]);
    const tujuh = salin(enam as IsiKejadian, (k) => {
      k.langkah1.kepingan.push({ id: "1g", teks: "pula" });
      k.langkah1.susunan = k.langkah1.susunan.map((s) => [...s, "1g"]);
    });
    expect(kode(tujuh)).toContain("BENTUK_JUMLAH");
    const tiga = salin(SUSUN, (k) => {
      k.langkah1.kepingan = k.langkah1.kepingan.slice(0, 3);
      k.langkah1.susunan = [["1a", "1b", "1c"]];
    });
    expect(kode(tiga)).toContain("BENTUK_JUMLAH");
    expect(kode(salin(SUSUN, (k) => (k.langkah1.opsi = [{ id: "1a", teks: "x", benar: true, umpanBalik: "y" }])))).toContain("KOLOM_ASING");
    expect(kode(salin(SUSUN, (k) => (k.langkah1.kanan = [])))).toContain("KOLOM_ASING");
    expect(kode(salin(SUSUN, (k) => delete k.langkah1.umpanBalikKeliru))).toContain("BENTUK");
    expect(kode(salin(SUSUN, (k) => delete (k.langkah1 as Record<string, unknown>).susunan))).toContain("BENTUK");
    expect(kode(salin(SUSUN, (k) => (k.langkah1.kepingan[1].teks = teks("1a"))))).toContain("OPSI_KEMBAR");
    expect(kode(salin(SUSUN, (k) => k.langkah1.kepingan.reverse()))).toContain("OPSI_ID");
    // Isian Susun kata di bentuk lain adalah kolom asing.
    expect(kode(salin(SATU_ISI, (k) => (k.langkah1.awalan = "Awalan")))).toContain("KOLOM_ASING");
  });

  it("1–3 susunan, masing-masing memakai semua kepingan tepat sekali, tanpa susunan kembar (SUSUNAN_SALAH)", () => {
    expect(kode(salin(SUSUN, (k) => (k.langkah1.susunan[1] = ["1a", "1b", "1c", "1d"])))).toContain("SUSUNAN_SALAH");
    expect(kode(salin(SUSUN, (k) => (k.langkah1.susunan[1] = ["1a", "1a", "1c", "1d", "1e"])))).toContain("SUSUNAN_SALAH");
    expect(kode(salin(SUSUN, (k) => (k.langkah1.susunan[1] = ["1a", "1b", "1c", "1d", "1x"])))).toContain("SUSUNAN_SALAH");
    expect(kode(salin(SUSUN, (k) => (k.langkah1.susunan[1] = [...k.langkah1.susunan[0]])))).toContain("SUSUNAN_SALAH");
    expect(kode(salin(SUSUN, (k) => (k.langkah1.susunan = [])))).toContain("BENTUK_JUMLAH");
    expect(kode(salin(SUSUN, (k) => k.langkah1.susunan.push(["1e", "1d", "1c", "1b", "1a"], ["1b", "1a", "1c", "1d", "1e"])))).toContain("BENTUK_JUMLAH");
    expect(kode(salin(SUSUN, (k) => k.langkah1.susunan.push(["1e", "1d", "1c", "1b", "1a"])))).toEqual([]);
    const t = temuan(salin(SUSUN, (k) => (k.langkah1.susunan[1] = ["1a"])));
    expect(t).toContainEqual(expect.objectContaining({ kode: "SUSUNAN_SALAH", tingkat: "galat", letak: "K-907/langkah1.susunan" }));
  });

  it("PETUNJUK_MENYALIN membandingkan petunjuk dengan kalimat susunan pertama", () => {
    expect(kode(salin(SUSUN, (k) => (k.langkah1.petunjuk = "Ingat: belajar di sekolah dan membantu orang tuanya.")))).toContain("PETUNJUK_MENYALIN");
    expect(kode(SUSUN)).not.toContain("PETUNJUK_MENYALIN");
  });

  it("34 kode temuan; SUSUNAN_SALAH punya kalimat konsol; ruang dengan Susun kata memerlukan tambahan 2 (P-44)", () => {
    expect(KODE_TEMUAN).toHaveLength(34);
    expect(KODE_TEMUAN).toContain("SUSUNAN_SALAH");
    expect(TEKS_KONSOL.temuan.SUSUNAN_SALAH).toBe("Setiap susunan harus memakai semua kepingan tepat sekali, tanpa susunan yang sama.");
    expect(tambahanDiperlukan({ durasiMenit: 15, kejadian: [{ isi: SUSUN }] })).toBe(2);
    expect(BENTUK_BARU).toEqual(["dua", "kalimat", "beberapa", "kelompok", "urut", "pasang", "susun"]);
  });
});

describe("skor, rincian, dan baris (P-13, P-31, P-36, P-42, Lampiran B; AC-3)", () => {
  it("40 bila sama dengan salah satu susunan benar, selain itu 0", () => {
    expect(poinLangkah1(L1, "1a,1b,1c,1d,1e")).toBe(40);
    expect(poinLangkah1(L1, "1d,1e,1c,1a,1b")).toBe(40);
    expect(poinLangkah1(L1, "1b,1a,1c,1d,1e")).toBe(0);
    expect(poinLangkah1(L1, "1a,1b,1c,1d")).toBe(0);
    expect(poinLangkah1(L1, "")).toBe(0);
    expect(langkah1Tepat(poinLangkah1(L1, "1d,1e,1c,1a,1b"))).toBe(true);
  });

  it("susunan terdekat: posisi sama terbanyak, seri memakai yang pertama", () => {
    expect(susunanTerdekat(L1, ["1d", "1e", "1c", "1b", "1a"])).toBe(1);
    expect(susunanTerdekat(L1, ["1a", "1b", "1c", "1e", "1d"])).toBe(0);
    expect(susunanTerdekat(L1, ["1e", "1d", "1b", "1c", "1a"])).toBe(0); // 0 dan 0: seri
    expect(kalimatSusun(L1, ["1a", "1b", "1c", "1d", "1e"])).toBe("Wayan tetap bisa belajar di sekolah dan membantu orang tuanya");
    expect(kalimatSusun({ ...L1, awalan: undefined }, ["1c", "1a"])).toBe("dan belajar");
  });

  it("rincian per posisi dengan susunan terdekat; umpan balik bila benar atau keliru", () => {
    const r = rincianLangkah1(L1, "1d,1e,1c,1b,1a", []);
    expect(r.rincian).toEqual([
      { id: "1d", kamu: "1d", tepat: "1d" },
      { id: "1e", kamu: "1e", tepat: "1e" },
      { id: "1c", kamu: "1c", tepat: "1c" },
      { id: "1b", kamu: "1b", tepat: "1a" },
      { id: "1a", kamu: "1a", tepat: "1b" },
    ]);
    expect(r.umpanBalik).toBe(L1.umpanBalikKeliru);
    expect(rincianLangkah1(L1, "1a,1b,1c,1d,1e", []).umpanBalik).toBe(L1.umpanBalikBenar);
    expect(butirTepat1(L1, "1d,1e,1c,1b,1a")).toEqual(["1d", "1e", "1c"]);
  });

  it("baris rekap: Susunanmu dan, bila keliru, Susunan yang tepat (terdekat)", () => {
    const keliru = barisLangkah1(L1, "1b,1a,1c,1d,1e", []);
    expect(keliru).toEqual([
      { teks: "Wayan tetap bisa di sekolah belajar dan membantu orang tuanya", benar: false, kamu: "Wayan tetap bisa di sekolah belajar dan membantu orang tuanya", tepat: null },
      { teks: "Wayan tetap bisa belajar di sekolah dan membantu orang tuanya", benar: true, kamu: null, tepat: "Wayan tetap bisa belajar di sekolah dan membantu orang tuanya" },
    ]);
    expect(barisLangkah1(L1, "1d,1e,1c,1a,1b", [])).toHaveLength(1);
    expect(teksBaris1("susun", keliru[0])).toBe("Susunanmu: Wayan tetap bisa di sekolah belajar dan membantu orang tuanya");
    expect(teksBaris1("susun", keliru[1])).toBe("Susunan yang tepat: Wayan tetap bisa belajar di sekolah dan membantu orang tuanya");
  });
});

describe("protokol (bagian Data, protokol; P-40 sampai P-42)", () => {
  const ids = ["aaaaaaaa", "bbbbbbbb", "cccccccc", "dddddddd", "eeeeeeee", "ffffffff", "gggggggg"];
  const sah = (p: unknown) => skemaServerPemain.safeParse(p).success;
  const terbuka = (lain: Record<string, unknown>) => ({
    v: V,
    t: "kejadian_terbuka",
    kejadianId: "K-907",
    judul: "Uji",
    situasi: "Situasi.",
    setTokoh: [],
    pertanyaan1: "Susun.",
    bentuk: "susun",
    opsi1: ids.slice(0, 5).map((id) => ({ id, teks: "x".repeat(15) })),
    awalan1: "y".repeat(30),
    langkah: 1,
    ...lain,
  });

  it("kejadian_terbuka: 4–6 kepingan sampai 15 karakter; awalan1 sampai 30 dan hanya untuk Susun kata", () => {
    expect(sah(terbuka({}))).toBe(true);
    expect(sah(terbuka({ awalan1: undefined }))).toBe(true);
    expect(sah(terbuka({ opsi1: ids.slice(0, 6).map((id) => ({ id, teks: "x" })) }))).toBe(true);
    expect(sah(terbuka({ opsi1: ids.slice(0, 7).map((id) => ({ id, teks: "x" })) }))).toBe(false);
    expect(sah(terbuka({ opsi1: ids.slice(0, 3).map((id) => ({ id, teks: "x" })) }))).toBe(false);
    expect(sah(terbuka({ opsi1: ids.slice(0, 4).map((id) => ({ id, teks: "x".repeat(16) })) }))).toBe(false);
    expect(sah(terbuka({ awalan1: "y".repeat(31) }))).toBe(false);
    expect(sah(terbuka({ bentuk: "urut", opsi1: ids.slice(0, 4).map((id) => ({ id, teks: "x" })) }))).toBe(false); // awalan1 di bentuk lain
  });

  it("kunci_1 dengan pilihanIds sampai 6; petunjuk dengan tetap; hasil_1 dengan rincian1 per posisi; data_pembahasan dengan awalan1", () => {
    const k = (lain: Record<string, unknown>) => skemaPemain.safeParse({ v: V, t: "kunci_1", kejadianId: "K-907", opsiId: "aaaaaaaa", ...lain }).success;
    expect(k({ pilihanIds: ids.slice(0, 6) })).toBe(true);
    expect(k({ pilihanIds: ids })).toBe(false);
    expect(sah({ v: V, t: "petunjuk", kejadianId: "K-907", kalimat: "x", tetap: { id: "aaaaaaaa", nilai: 1 } })).toBe(true);
    const rincian1 = ids.slice(0, 6).map((id) => ({ id, kamu: id, tepat: id }));
    expect(sah({ v: V, t: "hasil_1", bentuk: "susun", benar: true, opsiBenar: "aaaaaaaa", umpanBalik: "u", poin: 40, rincian1, pertanyaan2: "p", opsi2: ids.slice(0, 3).map((id) => ({ id, teks: "t" })) })).toBe(true);
    const bahas = {
      v: V,
      t: "data_pembahasan",
      kejadianId: "K-907",
      judul: "J",
      situasi: "S.",
      pertanyaan1: "P",
      bentuk1: "susun",
      opsi1: ["1a", "1b", "1c", "1d", "1e", "1f"].map((id) => ({ id, teks: "t", benar: true, jumlah: 0 })),
      awalan1: "Wayan tetap bisa",
      menjawab1: 2,
      tepatSemua1: 1,
      pertanyaan2: "P2",
      opsi2: ["2a", "2b", "2c"].map((id) => ({ id, teks: "t", tingkat: "tepat", terjadi: "x", jumlah: 0 })),
      kartu: { hak: "h", kewajiban: "k", rujukan: ["r"] },
    };
    expect(skemaServerKelas.safeParse(bahas).success).toBe(true);
    expect(skemaServerKelas.safeParse({ ...bahas, awalan1: "x".repeat(31) }).success).toBe(false);
  });
});

describe("keadaan dialog (P-28, P-29; AC-4, AC-6)", () => {
  const T = 10_000;
  const lewat = T + MASA_TUNGGU_DIALOG_MS;
  const ids = ["aaaaaaaa", "bbbbbbbb", "cccccccc", "dddddddd", "eeeeeeee"];
  const dasar: Pesan<"kejadian_terbuka"> = {
    v: V,
    t: "kejadian_terbuka",
    kejadianId: "K-907",
    judul: "Wayan",
    situasi: "Situasi.",
    setTokoh: [],
    pertanyaan1: "Susun.",
    bentuk: "susun",
    opsi1: ids.map((id, i) => ({ id, teks: `kata${i}` })),
    awalan1: "Wayan tetap bisa",
    langkah: 1,
  };
  const ketuk = (d: KeadaanDialog, ...x: string[]) => x.reduce((a, id) => pilih(a, id, lewat), d);

  it("kepingan di bawah masuk ke akhir kalimat; kepingan di kalimat kembali ke tempat semula; kunci aktif bila semuanya terpasang", () => {
    let d = bukaDialog(dasar, 7, false, T, 1);
    expect(d).toMatchObject({ awalan: "Wayan tetap bisa", isian1: {} });
    expect(pilih(d, ids[0], T).isian1).toEqual({}); // masa tunggu
    d = ketuk(d, ids[3], ids[0], ids[4]);
    expect(d.isian1).toEqual({ [ids[3]]: 1, [ids[0]]: 2, [ids[4]]: 3 });
    expect(siapKunci1(d)).toBe(false);
    expect(kunci(d, lewat).pesan).toBeNull();
    d = ketuk(d, ids[3]); // kembali ke bawah; kepingan sesudahnya maju
    expect(d.isian1).toEqual({ [ids[0]]: 1, [ids[4]]: 2 });
    d = pilihNomor(d, 2, lewat);
    d = ketuk(d, ids[2], ids[3]);
    expect(siapKunci1(d)).toBe(true);
    const k = kunci(d, lewat);
    expect(k.pesan).toEqual({ t: "kunci_1", kejadianId: "K-907", opsiId: ids[0], pilihanIds: [ids[0], ids[4], ids[1], ids[2], ids[3]] });
    expect(skemaPemain.safeParse({ v: V, ...k.pesan }).success).toBe(true);
    expect(bukaDialog({ ...dasar, awalan1: undefined }, 7, false, T, 1)).not.toHaveProperty("awalan");
  });

  it("Petunjuk mengembalikan semua kepingan dan menempatkan kepingan pertama susunan benar di awal, terkunci", () => {
    let d = ketuk(bukaDialog(dasar, 7, false, T, 1), ids[1], ids[2]);
    d = terimaPetunjuk(tekanPetunjuk(d, lewat)!, { kejadianId: "K-907", kalimat: "Hak atas pendidikan.", tetap: { id: ids[3], nilai: 1 } });
    expect(d.isian1).toEqual({ [ids[3]]: 1 });
    expect(d.petunjuk).toMatchObject({ tetap: ids[3], dicoret: null });
    expect(ketuk(d, ids[3]).isian1).toEqual({ [ids[3]]: 1 });
    d = ketuk(d, ids[0], ids[4], ids[1], ids[2]);
    expect(kunci(d, lewat).pesan?.pilihanIds).toEqual([ids[3], ids[0], ids[4], ids[1], ids[2]]);
    // Coretan (bukan `tetap`) ditolak untuk Susun kata.
    expect(terimaPetunjuk(tekanPetunjuk(bukaDialog(dasar, 7, false, T, 1), lewat)!, { kejadianId: "K-907", kalimat: "x", opsiDicoret: ids[1] }).petunjuk?.kalimat).toBeNull();
  });

  it("hasil_1 membuka umpan balik", () => {
    const d = ketuk(bukaDialog(dasar, 7, false, T, null), ...ids);
    const h = { bentuk: "susun" as const, benar: false, opsiBenar: ids[0], umpanBalik: "u", poin: 0, rincian1: ids.map((id) => ({ id, kamu: id, tepat: id })), pertanyaan2: "p", opsi2: [] };
    expect(terimaHasil1(kunci(d, lewat).d, h, lewat + 10)).toMatchObject({ tampilan: "umpan", mengunci: false, hasil1: { poin: 0 } });
  });
});

const PENGATURAN: PengaturanRuang = { durasiMenit: 15, batasPemain: 40, batasTerlambatMenit: 5, skillAktif: ["lari", "kompas", "petunjuk"], modeNomorAbsen: false, modeNama: "daftar", uji: true };
const DIBUAT = 1_000_000;
/** Paket inti dengan K-01 diganti Susun kata (K-907), di zona yang sama. */
const MASUK_VARIASI: KejadianMasuk[] = MASUK.map((m) =>
  m.kode === "K-01" ? { kode: SUSUN.kode, versiId: `versi-${SUSUN.kode}`, isi: { ...SUSUN, zona: m.isi.zona }, rujukan: SUSUN.kartu.rujukan.map(() => "Rujukan uji") } : m,
);
const acak = acakBerbenih(19);
let nomor = 0;
function semuaSah(o: Keluaran): Keluaran {
  for (const { pesan } of o.kirim) expect(skemaServerPemain.safeParse(pesan).success, JSON.stringify(pesan)).toBe(true);
  for (const pesan of o.kelas) expect(skemaServerKelas.safeParse(pesan).success, JSON.stringify(pesan)).toBe(true);
  return o;
}
const ke = (o: Keluaran, sid: string) => o.kirim.filter((x) => x.sambunganId === sid).map((x) => x.pesan);
const satu = <T extends PesanServerPemain["t"]>(o: Keluaran, sid: string, t: T) => ke(o, sid).find((p) => p.t === t) as Pesan<T> | undefined;
function ruangVariasi(): KeadaanRuang {
  return buatKeadaan({ ruangId: "r-27d", kode: "K7MPD", pengaturan: PENGATURAN, benih: 7, dibuatPada: DIBUAT }, PETA_KAMPUNG, tempatkanRuang(7, TITIK_PER_ZONA, MASUK_VARIASI, 1));
}
function masuk(k: KeadaanRuang, sid: string) {
  sambunganMasuk(k, sid, DIBUAT + 100);
  nomor++;
  const token = `d${nomor}`.padEnd(43, "A");
  const o = semuaSah(terimaHalo(k, sid, { v: V, t: "halo", peran: "pemain" }, DIBUAT + 100, acak, { pemainId: `r${nomor}`, token, hashToken: `h:${token}` }, null));
  const datang = ke(o, sid)[0] as Pesan<"selamat_datang">;
  semuaSah(terimaPemain(k, sid, { v: V, t: "pilih_identitas", nama: datang.saranNama[0], avatar: 1 }, DIBUAT + 100, acak));
  return `r${nomor}`;
}
function mulai(k: KeadaanRuang): number {
  semuaSah(terimaKelas(k, { v: V, t: "mulai" }, DIBUAT + 1000));
  const m = k.waktu.mulaiPada as number;
  semuaSah(alarm(k, m, true));
  return m;
}
function buka(k: KeadaanRuang, sid: string, pid: string, kodeKejadian: string, t: number) {
  const kj = k.kejadian.find((x) => x.kode === kodeKejadian)!;
  const p = k.pemain.get(pid)!;
  p.posisi = { x: kj.titik[0].x * 16 + 8, y: (kj.titik[0].y + 1) * 16 + 12, arah: "atas" };
  return semuaSah(terimaPemain(k, sid, { v: V, t: "periksa", kejadianId: kodeKejadian }, t, acak));
}
const kirim = (k: KeadaanRuang, sid: string, pesan: Parameters<typeof terimaPemain>[2], t: number) => semuaSah(terimaPemain(k, sid, pesan, t, acak));
/** id kepingan milik pemain untuk id asli, lewat teks. */
const idLewatTeks = (daftar: { id: string; teks: string }[], asli: string) => daftar.find((o) => o.teks === teks(asli))!.id;

describe("server: urutan, kunci, Petunjuk, hasil (P-39 sampai P-43; AC-6, AC-9)", () => {
  const kj = { kode: "K-907", versiId: "v", isi: SUSUN, rujukan: ["R"], titik: [] };

  it("kepingan diacak per pemain; 7 id lama lebih dulu, id kepingan kelima dan keenam sesudahnya; urutan D1 menurut tampilan", () => {
    for (const p of ["p1", "p2", "p3"]) {
      const s = urutanPilihan(7, p, "K-907");
      const u = urutanPilihan(7, p, "K-907", "susun", 4);
      expect(u).toEqual(s); // empat kepingan: sama dengan Pilih satu
      const l = urutanPilihan(7, p, "K-907", "susun", 6);
      expect(l.id1.slice(0, 4)).toEqual(s.id1);
      expect(l.id2).toEqual(s.id2);
      expect(new Set([...l.id1, ...l.id2]).size).toBe(9);
      expect([...l.urutan1].sort()).toEqual([0, 1, 2, 3, 4, 5]);
    }
    expect(new Set(["p1", "p2", "p3", "p4", "p5", "p6"].map((p) => urutanPilihan(7, p, "K-907", "susun", 5).urutan1.join())).size).toBeGreaterThan(1);
    const j = jawabanBaru(7, "p1", "K-907", 100, SUSUN);
    expect(j.id1).toHaveLength(5);
    expect(j).not.toHaveProperty("urutanKanan");
    const d1 = JSON.parse(barisJawabanD1("r", { ...kj }, j).urutanOpsiJson) as Record<string, string[]>;
    expect(d1.langkah1).toEqual(j.urutan1.map((i) => L1.kepingan[i].id));
    const t = pesanTerbuka({ ...kj }, j);
    expect(t).toMatchObject({ bentuk: "susun", awalan1: "Wayan tetap bisa" });
    expect(t.opsi1.map((o) => o.id)).toEqual(j.id1);
    expect(t.opsi1.map((o) => o.teks)).toEqual(j.urutan1.map((i) => L1.kepingan[i].teks));
    expect(pesanTerbuka({ ...kj, isi: { ...SUSUN, langkah1: { ...L1, awalan: undefined } } }, j)).not.toHaveProperty("awalan1");
  });

  it("semua kepingan tepat sekali menurut urutan jawaban; kepingan dari Petunjuk ditempatkan di awal", () => {
    const j = jawabanBaru(7, "p1", "K-907", 100, SUSUN);
    const id = (asli: string) => j.id1[j.urutan1.indexOf(L1.kepingan.findIndex((o) => o.id === asli))];
    const isian = (x: string[]) => ({ opsiId: id(x[0]), pilihanIds: x.map(id) });
    expect(jawabanKunci1(kj, j, isian(["1d", "1e", "1c", "1a", "1b"]))).toBe("1d,1e,1c,1a,1b");
    expect(jawabanKunci1(kj, j, isian(["1d", "1e", "1c", "1a"]))).toBeNull();
    expect(jawabanKunci1(kj, j, isian(["1d", "1d", "1c", "1a", "1b"]))).toBeNull();
    expect(jawabanKunci1(kj, j, { ...isian(["1d", "1e", "1c", "1a", "1b"]), opsiId: id("1a") })).toBeNull();
    expect(jawabanKunci1(kj, j, { opsiId: id("1a"), pilihanIds: [id("1a"), id("1b"), id("1c"), id("1d"), "zzzzzzzz"] })).toBeNull();
    expect(jawabanKunci1(kj, j, { ...isian(["1a", "1b", "1c", "1d", "1e"]), kelompokIsi: [] as never })).toBeNull();
    expect(jawabanKunci1(kj, j, isian(["1b", "1c", "1a", "1d", "1e"]), "1a:1")).toBe("1a,1b,1c,1d,1e");
    const b = kunciLangkah1(kj, j, isian(["1d", "1e", "1c", "1b", "1a"]), 200)!;
    expect(b).toMatchObject({ langkah1Opsi: "1d,1e,1c,1b,1a", langkah1Benar: false, poin: 0 });
    const h = pesanHasil1(kj, b);
    expect(h).toMatchObject({ bentuk: "susun", benar: false, poin: 0, opsiBenar: id("1d"), umpanBalik: L1.umpanBalikKeliru });
    expect(h.rincian1).toEqual(
      [
        ["1d", "1d"],
        ["1e", "1e"],
        ["1c", "1c"],
        ["1b", "1a"],
        ["1a", "1b"],
      ].map(([kamu, tepat]) => ({ id: id(kamu), kamu: id(kamu), tepat: id(tepat) })),
    );
    const benar = pesanHasil1(kj, kunciLangkah1(kj, j, isian(["1a", "1b", "1c", "1d", "1e"]), 200)!);
    expect(benar).toMatchObject({ benar: true, poin: 40, umpanBalik: L1.umpanBalikBenar });
  });

  it("Petunjuk: kepingan pertama susunan benar pertama, nilai 1 (P-29, P-43)", () => {
    expect(pilihCoretan(7, "p1", "K-907", SUSUN)).toBe("1a:1");
    expect(pilihCoretan(9, "p7", "K-907", SUSUN)).toBe("1a:1");
    const j = jawabanBaru(7, "p1", "K-907", 100, SUSUN);
    expect(pesanPetunjuk(kj, j, "1a:1")).toMatchObject({ tetap: { id: j.id1[j.urutan1.indexOf(0)], nilai: 1 }, kalimat: L1.petunjuk });
    expect(pesanPetunjuk(kj, j, "1x:1")).toBeNull();
  });

  it("ruang: kejadian_terbuka dengan awalan1, Petunjuk dikirim ulang, kunci, dan hasil_1 dikirim ulang", () => {
    const k = ruangVariasi();
    const a = masuk(k, "s1");
    const m = mulai(k);
    const s = k.skill.get(a) ?? skillBaru();
    s.keadaan.muatan.petunjuk = 2;
    k.skill.set(a, s);
    const t = satu(buka(k, "s1", a, "K-907", m + 100), "s1", "kejadian_terbuka")!;
    expect(t).toMatchObject({ bentuk: "susun", awalan1: L1.awalan });
    expect(t.opsi1).toHaveLength(5);
    const pet = satu(kirim(k, "s1", { v: V, t: "pakai_skill", skill: "petunjuk", kejadianId: "K-907" }, m + 200), "s1", "petunjuk")!;
    expect(pet.tetap).toEqual({ id: idLewatTeks(t.opsi1, "1a"), nilai: 1 });
    kirim(k, "s1", { v: V, t: "tutup_dialog", kejadianId: "K-907" }, m + 300);
    expect(satu(buka(k, "s1", a, "K-907", m + 400), "s1", "petunjuk")).toEqual(pet);
    // Kepingan dari Petunjuk dikirim di belakang: tetap dinilai di awal.
    const pilihanIds = ["1b", "1c", "1d", "1e", "1a"].map((x) => idLewatTeks(t.opsi1, x));
    const h1 = satu(kirim(k, "s1", { v: V, t: "kunci_1", kejadianId: "K-907", opsiId: pilihanIds[0], pilihanIds }, m + 500), "s1", "hasil_1")!;
    expect(h1).toMatchObject({ bentuk: "susun", benar: true, poin: 40 });
    kirim(k, "s1", { v: V, t: "tutup_dialog", kejadianId: "K-907" }, m + 600);
    expect(satu(buka(k, "s1", a, "K-907", m + 700), "s1", "hasil_1")).toEqual(h1);
  });

  it("rekap baris1 dan pembahasan: kalimat pemain dan susunan tepat; pembahasan menurut susunan benar pertama (P-36, P-37; AC-10, AC-11)", () => {
    const k = ruangVariasi();
    const pemain = ["s1", "s2", "s3"].map((sid) => ({ sid, id: masuk(k, sid) }));
    const m = mulai(k);
    const urutan = [
      ["1a", "1b", "1c", "1d", "1e"],
      ["1d", "1e", "1c", "1a", "1b"],
      ["1b", "1a", "1c", "1d", "1e"],
    ];
    pemain.forEach(({ sid, id }, i) => {
      const t = satu(buka(k, sid, id, "K-907", m + 100 + i), sid, "kejadian_terbuka")!;
      const ids = urutan[i].map((x) => idLewatTeks(t.opsi1, x));
      kirim(k, sid, { v: V, t: "kunci_1", kejadianId: "K-907", opsiId: ids[0], pilihanIds: ids }, m + 200 + i);
    });
    const r = susunRekap(k.kejadian, k.jawaban.get(pemain[2].id)).find((b) => b.kejadianId === "K-907")!;
    expect(r).toMatchObject({ bentuk1: "susun", poin1: 0, benar1: false });
    expect(r.baris1?.map((b) => [b.kamu, b.tepat])).toEqual([
      ["Wayan tetap bisa di sekolah belajar dan membantu orang tuanya", null],
      [null, "Wayan tetap bisa belajar di sekolah dan membantu orang tuanya"],
    ]);
    expect(susunRekap(k.kejadian, k.jawaban.get(pemain[1].id)).find((b) => b.kejadianId === "K-907")?.baris1).toHaveLength(1);
    const bahas = pesanDataPembahasan(k, k.kejadian.find((x) => x.kode === "K-907")!) as Extract<ReturnType<typeof pesanDataPembahasan>, { t: "data_pembahasan" }>;
    expect(bahas).toMatchObject({ bentuk1: "susun", menjawab1: 3, tepatSemua1: 2, awalan1: "Wayan tetap bisa" });
    expect(bahas.opsi1).toEqual(L1.susunan[0].map((id) => ({ id, teks: teks(id), benar: true, jumlah: 0 })));
  });
});

describe("statistik, rincian, CSV, pratinjau, penyunting, dan T-1 (P-35, P-50 sampai P-52, P-60 sampai P-62; AC-12 sampai AC-14, AC-21)", () => {
  const versi = [{ id: "v-s", kode: "K-907", nomor: 1, isi_json: JSON.stringify(SUSUN) }];

  it("statistik: benar per kepingan menurut urutan bank, susunan keliru terbanyak, dan rata-rata poin", () => {
    const baris = [
      { jenis: 0, v: "v-s", o1: "1a,1b,1c,1d,1e", o2: null, detik: null, n: 1, np: 0, pt: 0 },
      { jenis: 0, v: "v-s", o1: "1d,1e,1c,1a,1b", o2: null, detik: null, n: 1, np: 0, pt: 0 },
      { jenis: 0, v: "v-s", o1: "1b,1a,1c,1d,1e", o2: null, detik: null, n: 3, np: 0, pt: 0 },
      { jenis: 0, v: "v-s", o1: "1e,1d,1c,1b,1a", o2: null, detik: null, n: 1, np: 0, pt: 0 },
    ];
    const hasil = susunStatistik(baris, versi);
    expect(skemaStatistik.safeParse({ cakupan: { ruang: 1, pemain: 6, jawaban: 6 }, kejadian: hasil, paket: [] }).success).toBe(true);
    const s = hasil[0];
    expect(s.pilihan1.map((o) => [o.id, o.n])).toEqual([
      ["1a", 2],
      ["1b", 2],
      ["1c", 6],
      ["1d", 5],
      ["1e", 5],
    ]);
    expect(s).toMatchObject({ bentuk1: "susun", benar1: 2, poin1Rata: 13.3, susunanKeliru: "Wayan tetap bisa di sekolah belajar dan membantu orang tuanya", keliruTerbanyak: null });
    expect(s).not.toHaveProperty("salahTerbanyak");
    expect(susunStatistik(baris.slice(0, 2), versi)[0].susunanKeliru).toBeNull();
  });

  it("rincian dan CSV: huruf kepingan menurut urutan pemain; pilihan = kalimat pemain; jawaban tepat = susunan terdekat", () => {
    const rinci = rincianJawaban(
      [
        {
          peserta_id: "p1",
          kejadian_versi_id: "v-s",
          urutan_opsi_json: JSON.stringify({ langkah1: ["1c", "1e", "1a", "1d", "1b"], langkah2: ["2a", "2b", "2c"] }),
          langkah1_opsi: "1d,1e,1c,1b,1a",
          langkah1_benar: 0,
          langkah2_opsi: null,
          tingkat: null,
          poin: 0,
          dibuka_pada: Date.UTC(2026, 11, 13, 2),
          langkah1_pada: Date.UTC(2026, 11, 13, 2),
          langkah2_pada: null,
          petunjuk_dipakai: 0,
        },
      ],
      versi.map((v) => ({ ...v, jenis: "terbit" })),
    );
    expect(rinci[0]).toMatchObject({
      huruf1: "D, B, A, E, C",
      pilihan1: "Wayan tetap bisa membantu orang tuanya dan di sekolah belajar",
      jawabanTepat1: "Wayan tetap bisa membantu orang tuanya dan belajar di sekolah",
      bentukL1: "susun",
      poinL1: 0,
    });
    const csv = csvJawaban({ labelKelas: "IX A", dibuatPada: Date.UTC(2026, 11, 13), durasiMenit: 15 }, [{ id: "p1", nama: "Pemain", nomorAbsen: null, dikeluarkan: false, peringkat: 1, skor: 0, selesai: 0, langkah1Dijawab: 1, langkah1Benar: 0, tepat: 0, kurang: 0, berisiko: 0, waktuSkorMs: 1, gabungPada: 0 }], rinci);
    const b = csv.slice(1).split("\r\n").map((x) => x.split(";"));
    expect(b.find((x) => x[4] === "K-907")?.slice(-2)).toEqual(["Susun kata", "0"]);
  });

  it("pratinjau: urutan acak tetap, awalan1, Petunjuk tiruan, penilaian sama dengan server; isi tanpa kepingan atau susunan ditolak", () => {
    const t = terbukaPratinjau(SUSUN);
    expect(t.opsi1.map((o) => o.id)).toEqual(["1b", "1d", "1a", "1e", "1c"]);
    expect(t).toMatchObject({ bentuk: "susun", awalan1: "Wayan tetap bisa" });
    expect(skemaServerPemain.safeParse(t).success).toBe(true);
    const empat = { ...SUSUN, langkah1: { ...L1, kepingan: L1.kepingan.slice(0, 4), susunan: [["1a", "1b", "1c", "1d"]] } };
    expect(terbukaPratinjau(empat).opsi1.map((o) => o.id)).toEqual(["1b", "1d", "1a", "1c"]);
    expect(petunjukPratinjau(SUSUN)).toMatchObject({ tetap: { id: "1a", nilai: 1 } });
    expect(hasilLangkah1(SUSUN, { opsiId: "1d", pilihanIds: ["1d", "1e", "1c", "1a", "1b"] })).toMatchObject({ benar: true, poin: 40, umpanBalik: L1.umpanBalikBenar });
    const h = hasilLangkah1(SUSUN, { opsiId: "1b", pilihanIds: ["1b", "1a", "1c", "1d", "1e"] });
    expect(h).toMatchObject({ benar: false, poin: 0, umpanBalik: L1.umpanBalikKeliru });
    expect(h.rincian1).toHaveLength(5);
    const pesan = (isi: unknown) => bacaPesanPratinjau({ jenis: "jejak-pratinjau", isi, rujukan: [], bentuk: "lembar" });
    expect(pesan(SUSUN)).not.toBeNull();
    expect(pesan(salin(SUSUN, (k) => (k.langkah1.susunan = [])))).toBeNull();
    expect(pesan(salin(SUSUN, (k) => (k.langkah1.kepingan = k.langkah1.kepingan.slice(0, 3))))).toBeNull();
  });

  it("penyunting: pindah ke dan dari Susun kata; tambah dan hapus kepingan; susunan dengan mengetuk; batas kolom", () => {
    expect(BENTUK_PENYUNTING).toContain("susun");
    const s = ubahBentukIsi(SATU_ISI, "susun");
    expect(s.langkah1).toEqual({ bentuk: "susun", pertanyaan: SATU_ISI.langkah1.pertanyaan, awalan: "", kepingan: ["1a", "1b", "1c", "1d"].map((id) => ({ id, teks: "" })), susunan: [[]], umpanBalikBenar: "", umpanBalikKeliru: "", petunjuk: SATU_ISI.langkah1.petunjuk });
    expect(isianHilang(SATU_ISI, "susun")).toBe(true);
    expect(isianHilang(s, "satu")).toBe(false);
    expect(isianHilang(ubahIsianSusun(s, 0, "kata"), "satu")).toBe(true);
    expect(isianHilang(ketukSusunan(s, 0, "1b"), "urut")).toBe(true);
    expect(ubahBentukIsi(SUSUN, "susun")).toBe(SUSUN);
    const kembali = ubahBentukIsi(SUSUN, "satu");
    expect(kembali.langkah1).toEqual({ pertanyaan: L1.pertanyaan, opsi: ["1a", "1b", "1c", "1d"].map((id) => ({ id, teks: "", benar: false, umpanBalik: "" })), petunjuk: L1.petunjuk });
    // Tambah sampai 6; hapus sampai 4 dengan id ulang dan susunan yang ikut diperbarui.
    let x = tambahKepingan(SUSUN);
    expect((x.langkah1 as Langkah1Susun).kepingan.map((k) => k.id)).toEqual(["1a", "1b", "1c", "1d", "1e", "1f"]);
    expect(tambahKepingan(x)).toEqual(x);
    x = hapusKepingan(SUSUN, 1);
    const l = x.langkah1 as Langkah1Susun;
    expect(l.kepingan).toEqual([
      { id: "1a", teks: "belajar" },
      { id: "1b", teks: "dan" },
      { id: "1c", teks: "membantu" },
      { id: "1d", teks: "orang tuanya" },
    ]);
    expect(l.susunan).toEqual([
      ["1a", "1b", "1c", "1d"],
      ["1c", "1d", "1b", "1a"],
    ]);
    expect(hapusKepingan(x, 0)).toEqual(x);
    // Susunan: ketuk menambah di akhir (sekali), ulangi, tambah sampai 3, hapus sedikitnya tersisa 1.
    let y = ulangiSusunan(SUSUN, 1);
    expect((y.langkah1 as Langkah1Susun).susunan[1]).toEqual([]);
    y = ketukSusunan(ketukSusunan(ketukSusunan(y, 1, "1e"), 1, "1a"), 1, "1e");
    expect((y.langkah1 as Langkah1Susun).susunan[1]).toEqual(["1e", "1a"]);
    expect(ketukSusunan(y, 1, "1x")).toEqual(y);
    y = tambahSusunan(y);
    expect((y.langkah1 as Langkah1Susun).susunan).toHaveLength(3);
    expect(tambahSusunan(y)).toEqual(y);
    y = hapusSusunan(hapusSusunan(y, 0), 0);
    expect((y.langkah1 as Langkah1Susun).susunan).toEqual([[]]);
    expect(hapusSusunan(y, 0)).toEqual(y);
    expect(ubahIsianSusun(SUSUN, "awalan", "Wayan boleh").langkah1).toMatchObject({ awalan: "Wayan boleh" });
    expect(ubahIsianSusun(SATU_ISI, "awalan", "x")).toBe(SATU_ISI);
    expect(idKepingan(5)).toBe("1f");
    expect(batasKolom("langkah1.kepingan.2.teks", "susun")).toBe(15);
    expect(batasKolom("langkah1.awalan", "susun")).toBe(30);
    expect(batasKolom("langkah1.umpanBalikKeliru", "susun")).toBe(160);
    expect(TEKS.dialog.bentuk.susun).toBe("Susun kata");
  });

  it("T-1: urutan tetap hanya untuk Dua pilihan dan Pilih kalimat (ketujuh bentuk dan bentuk kosong)", () => {
    const tetap = Object.fromEntries([undefined, ...BENTUK_BARU].map((b) => [b ?? "satu", urutanTetap(b)]));
    expect(tetap).toEqual({ satu: false, dua: true, kalimat: true, beberapa: false, kelompok: false, urut: false, pasang: false, susun: false });
    expect(TEKS.pratinjau.pitaTetap).toBe("Pratinjau. Di ronde, urutan pilihan sama dengan di sini.");
    expect(TEKS_KONSOL.statistik.hurufTetap).toBe("Huruf mengikuti urutan asli di bank kejadian. Bentuk ini tidak diacak, jadi pemain melihat urutan yang sama.");
  });
});
