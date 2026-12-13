// Uji unit JS-27c (spesifikasi JS-27, bagian "Rencana uji", Unit; AC-2 sampai AC-4, AC-6, AC-9 sampai AC-14):
// Urutkan dan Pasangkan: skema dan validasi, skor sebagian (Lampiran B), protokol, keadaan dialog, inti ruang (urutan,
// kunci, Petunjuk, hasil, rekap, pembahasan), statistik, rincian dan CSV, pratinjau, dan penyunting konsol.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { geserLangkah, isianHilang, kananTanpaPasangan, ubahBentukIsi, ubahKanan } from "../../admin/bank/bentuk";
import { batasKolom } from "../../admin/bank/BagianPenyunting";
import { bukaDialog, kunci, MASA_TUNGGU_DIALOG_MS, pilih, pilihNomor, siapKunci1, terimaHasil1, terimaPetunjuk, tekanPetunjuk, type KeadaanDialog } from "../../bersama/dialogKeadaan";
import { acakBerbenih } from "../../inti/acak";
import { barisLangkah1, butirTepat1, langkah1Tepat, poinLangkah1, rincianLangkah1 } from "../../inti/aturan";
import { periksaKejadian } from "../../inti/konten/periksa";
import { skemaIsiKejadian } from "../../inti/konten/skema";
import { PROTOKOL_VERSI, skemaPemain, skemaServerPemain, type PesanServerPemain } from "../../inti/protokol";
import { skemaServerKelas } from "../../inti/protokol-kelas";
import { tambahanDiperlukan } from "../../inti/ruang";
import { skemaStatistik, susunStatistik } from "../../inti/statistik";
import type { IsiKejadian, Langkah1Pasang, Langkah1Urut, PengaturanRuang } from "../../inti/tipe";
import { hasilLangkah1, pesanTerbuka as terbukaPratinjau, petunjukPratinjau } from "../../pemain/pratinjau";
import { TEKS, teksBaris1, teksStatusPasang, teksStatusUrut } from "../../teks";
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
/** Kejadian uji P-70: K-905 Urutkan (urutan benar 1a–1d), K-906 Pasangkan (1a→1e, 1b→1f, 1c→1g; 1h tanpa pasangan). */
const UJI = (JSON.parse(readFileSync(new URL("../../../../e2e/jejak-setara/data/kejadian-variasi.json", import.meta.url), "utf8")) as { kejadian: IsiKejadian[] }).kejadian;
const URUT = UJI.find((k) => k.langkah1.bentuk === "urut")!;
const PASANG = UJI.find((k) => k.langkah1.bentuk === "pasang")!;
const L1U = URUT.langkah1 as Langkah1Urut;
const L1P = PASANG.langkah1 as Langkah1Pasang;
type Mentah = Record<string, unknown> & { langkah1: Record<string, unknown> & { opsi: Record<string, unknown>[]; kanan?: Record<string, unknown>[] } };
const salin = (isi: IsiKejadian, f: (k: Mentah) => void): unknown => {
  const k = structuredClone(isi) as unknown as Mentah;
  f(k);
  return k;
};
const temuan = (isi: unknown) => periksaKejadian(isi, konteks);
const kode = (isi: unknown) => temuan(isi).map((t) => t.kode);

describe("isi dan validasi Urutkan dan Pasangkan (P-7, P-8, P-10, P-11; AC-2)", () => {
  it("kejadian uji K-905 dan K-906 lolos tanpa temuan; skema mengembalikan data yang sama persis", () => {
    for (const isi of [URUT, PASANG]) {
      expect(temuan(isi), isi.kode).toEqual([]);
      expect(skemaIsiKejadian.parse(isi)).toEqual(isi);
    }
  });

  it("Urutkan: 4 langkah, teks 55, tanpa benar, kelompok, pasangan, atau butir kanan", () => {
    expect(kode(salin(URUT, (k) => (k.langkah1.opsi[0].teks = "x".repeat(56))))).toContain("TEKS_PANJANG");
    expect(kode(salin(URUT, (k) => (k.langkah1.opsi[0].teks = "x".repeat(55))))).toEqual([]);
    expect(kode(salin(URUT, (k) => k.langkah1.opsi.pop()))).toContain("BENTUK_JUMLAH");
    expect(kode(salin(URUT, (k) => (k.langkah1.opsi[0].benar = true)))).toContain("KOLOM_ASING");
    expect(kode(salin(URUT, (k) => (k.langkah1.opsi[0].pasangan = "1e")))).toContain("KOLOM_ASING");
    expect(kode(salin(URUT, (k) => (k.langkah1.kanan = [{ id: "1e", teks: "x" }])))).toContain("KOLOM_ASING");
    expect(kode(salin(URUT, (k) => (k.langkah1.opsi[1].teks = L1U.opsi[0].teks)))).toContain("OPSI_KEMBAR");
    expect(kode(salin(URUT, (k) => k.langkah1.opsi.reverse()))).toContain("OPSI_ID");
  });

  it("Pasangkan: pasangan berbeda dan tepat satu butir kanan tanpa pasangan (PASANGAN_SALAH); kiri 50, kanan 40; id kanan 1e–1h", () => {
    expect(kode(salin(PASANG, (k) => (k.langkah1.opsi[1].pasangan = "1e")))).toContain("PASANGAN_SALAH");
    expect(kode(salin(PASANG, (k) => (k.langkah1.opsi[2].pasangan = "1h")))).toEqual([]);
    expect(kode(salin(PASANG, (k) => delete k.langkah1.opsi[0].pasangan))).toEqual(expect.arrayContaining(["BENTUK", "PASANGAN_SALAH"]));
    expect(kode(salin(PASANG, (k) => (k.langkah1.opsi[0].pasangan = "1x")))).toContain("FORMAT");
    expect(kode(salin(PASANG, (k) => (k.langkah1.opsi[0].teks = "x".repeat(51))))).toContain("TEKS_PANJANG");
    expect(kode(salin(PASANG, (k) => (k.langkah1.opsi[0].teks = "x".repeat(50))))).toEqual([]);
    expect(kode(salin(PASANG, (k) => (k.langkah1.kanan![3].teks = "x".repeat(41))))).toContain("TEKS_PANJANG");
    expect(kode(salin(PASANG, (k) => k.langkah1.kanan!.pop()))).toEqual(expect.arrayContaining(["BENTUK_JUMLAH"]));
    expect(kode(salin(PASANG, (k) => delete k.langkah1.kanan))).toContain("BENTUK");
    expect(kode(salin(PASANG, (k) => k.langkah1.kanan!.reverse()))).toContain("OPSI_ID");
    expect(kode(salin(PASANG, (k) => (k.langkah1.kanan![1].teks = L1P.kanan[0].teks)))).toContain("OPSI_KEMBAR");
    expect(kode(salin(PASANG, (k) => (k.langkah1.opsi[0].benar = true)))).toContain("KOLOM_ASING");
    expect(kode(salin(PASANG, (k) => k.langkah1.opsi.push({ id: "1d", teks: "x", pasangan: "1h", umpanBalik: "y" })))).toContain("BENTUK_JUMLAH");
  });

  it("KATA_SAMA hanya peringatan: kata sepanjang 5 huruf atau lebih di butir kiri dan pasangannya, tanpa membedakan huruf besar", () => {
    const t = temuan(salin(PASANG, (k) => (k.langkah1.opsi[0].teks = "Gangguan dihindari saat teman berdoa")));
    expect(t).toEqual([expect.objectContaining({ kode: "KATA_SAMA", tingkat: "peringatan", letak: "K-906/langkah1.opsi.0.teks" })]);
    // "hari" dan "adil" hanya 4 huruf; kata sama dengan butir kanan lain tidak dihitung.
    expect(kode(salin(PASANG, (k) => (k.langkah1.opsi[1].teks = "Mengatur piket supaya merayakan bersama")))).toEqual([]);
  });

  it("ruang dengan Urutkan atau Pasangkan memerlukan tambahan 2 (P-44)", () => {
    expect(tambahanDiperlukan({ durasiMenit: 15, kejadian: [{ isi: URUT }] })).toBe(2);
    expect(tambahanDiperlukan({ durasiMenit: 5, kejadian: [{ isi: PASANG }] })).toBe(2);
  });
});

describe("skor sebagian (P-13, Lampiran B; AC-3)", () => {
  it("Urutkan: 40 × pasangan langkah benar ÷ 6, kelipatan 5 ke bawah (tabel Lampiran B)", () => {
    const poin = (urutan: string) => poinLangkah1(URUT.langkah1, urutan.split("-").map((n) => `1${"abcd"[Number(n) - 1]}`).join(","));
    expect(poin("1-2-3-4")).toBe(40);
    expect(poin("2-1-3-4")).toBe(30);
    expect(poin("1-3-2-4")).toBe(30);
    expect(poin("2-3-4-1")).toBe(20);
    expect(poin("4-3-2-1")).toBe(0);
    expect(poin("1-2-4-3")).toBe(30);
    expect(poin("3-4-1-2")).toBe(10); // 2 dari 6 pasangan: 13,33 menjadi 10
    expect(poinLangkah1(URUT.langkah1, "")).toBe(0);
    expect(langkah1Tepat(poin("2-1-3-4"))).toBe(false);
    expect(langkah1Tepat(poin("1-2-3-4"))).toBe(true);
  });

  it("Pasangkan: 3, 2, 1, 0 pasangan benar menjadi 40, 25, 10, 0", () => {
    const l1 = PASANG.langkah1;
    expect(poinLangkah1(l1, "1a:1e,1b:1f,1c:1g")).toBe(40);
    expect(poinLangkah1(l1, "1a:1e,1b:1f,1c:1h")).toBe(25);
    expect(poinLangkah1(l1, "1a:1e,1b:1g,1c:1h")).toBe(10);
    expect(poinLangkah1(l1, "1a:1f,1b:1g,1c:1h")).toBe(0);
    expect(poinLangkah1(l1, "1a")).toBe(0);
  });

  it("rincian dan umpan balik: Urutkan menurut urutan benar, langkah pertama yang posisinya berbeda; Pasangkan butir kiri salah pertama menurut urutan tampil", () => {
    const r = rincianLangkah1(URUT.langkah1, "1b,1a,1c,1d", ["1d", "1c", "1b", "1a"]);
    expect(r.rincian).toEqual([
      { id: "1a", kamu: "2", tepat: "1" },
      { id: "1b", kamu: "1", tepat: "2" },
      { id: "1c", kamu: "3", tepat: "3" },
      { id: "1d", kamu: "4", tepat: "4" },
    ]);
    expect(r.umpanBalik).toBe(L1U.opsi[0].umpanBalik);
    expect(rincianLangkah1(URUT.langkah1, "1a,1b,1d,1c", []).umpanBalik).toBe(L1U.opsi[2].umpanBalik);
    expect(rincianLangkah1(URUT.langkah1, "1a,1b,1c,1d", []).umpanBalik).toBe(L1U.opsi[0].umpanBalik);
    const p = rincianLangkah1(PASANG.langkah1, "1a:1e,1b:1h,1c:1f", ["1c", "1a", "1b"]);
    expect(p.rincian).toEqual([
      { id: "1c", kamu: "1f", tepat: "1g" },
      { id: "1a", kamu: "1e", tepat: "1e" },
      { id: "1b", kamu: "1h", tepat: "1f" },
    ]);
    expect(p.umpanBalik).toBe(L1P.opsi[2].umpanBalik);
    expect(rincianLangkah1(PASANG.langkah1, "1a:1e,1b:1f,1c:1g", ["1b", "1a", "1c"]).umpanBalik).toBe(L1P.opsi[1].umpanBalik);
    expect(butirTepat1(URUT.langkah1, "1b,1a,1c,1d")).toEqual(["1c", "1d"]);
    expect(butirTepat1(PASANG.langkah1, "1a:1e,1b:1h,1c:1f")).toEqual(["1a"]);
  });

  it("baris rekap dan status dengan kata (P-31, P-36)", () => {
    const bu = barisLangkah1(URUT.langkah1, "1b,1a,1c,1d", ["1a", "1b", "1c", "1d"]);
    expect(bu[0]).toEqual({ teks: L1U.opsi[0].teks, benar: false, kamu: "2", tepat: "1" });
    expect(bu[2]).toMatchObject({ benar: true, kamu: "3", tepat: "3" });
    const bp = barisLangkah1(PASANG.langkah1, "1a:1e,1b:1h,1c:1g", ["1a", "1b", "1c"]);
    expect(bp[1]).toEqual({ teks: L1P.opsi[1].teks, benar: false, kamu: L1P.kanan[3].teks, tepat: L1P.kanan[1].teks });
    expect(teksStatusUrut("2", "2")).toBe("Sama denganmu");
    expect(teksStatusUrut("3", "1")).toBe("Kamu: ke-3");
    expect(teksStatusPasang("A", "2", "2")).toBe("A dengan 2: benar");
    expect(teksStatusPasang("B", "1", "4")).toBe("B dengan 1: seharusnya 4");
    expect(teksBaris1("urut", bu[0])).toBe(`1. ${L1U.opsi[0].teks}: Kamu: ke-2`);
    expect(teksBaris1("pasang", bp[1])).toBe(`${L1P.opsi[1].teks} → ${L1P.kanan[1].teks}. Kamu: ${L1P.kanan[3].teks}`);
    expect(teksBaris1("pasang", bp[0])).toBe(`${L1P.opsi[0].teks} → ${L1P.kanan[0].teks}`);
  });
});

describe("protokol (bagian Data, protokol; P-40 sampai P-42)", () => {
  const ids = ["aaaaaaaa", "bbbbbbbb", "cccccccc", "dddddddd", "eeeeeeee", "ffffffff", "gggggggg"];
  const terbuka = (lain: Record<string, unknown>) => ({
    v: V,
    t: "kejadian_terbuka",
    kejadianId: "K-905",
    judul: "Uji",
    situasi: "Situasi.",
    setTokoh: [],
    pertanyaan1: "Urutkan.",
    bentuk: "urut",
    opsi1: ids.slice(0, 4).map((id) => ({ id, teks: "x".repeat(55) })),
    langkah: 1,
    ...lain,
  });
  const sah = (p: unknown) => skemaServerPemain.safeParse(p).success;
  const kanan1 = ids.slice(3).map((id) => ({ id, teks: "y".repeat(40) }));

  it("kejadian_terbuka: Urutkan 4 langkah ≤ 55; Pasangkan 3 butir kiri ≤ 50 dengan kanan1 tepat 4 butir ≤ 40", () => {
    expect(sah(terbuka({}))).toBe(true);
    expect(sah(terbuka({ opsi1: ids.slice(0, 4).map((id) => ({ id, teks: "x".repeat(56) })) }))).toBe(false);
    expect(sah(terbuka({ kanan1 }))).toBe(false);
    const pas = { bentuk: "pasang", opsi1: ids.slice(0, 3).map((id) => ({ id, teks: "x".repeat(50) })), kanan1 };
    expect(sah(terbuka(pas))).toBe(true);
    expect(sah(terbuka({ ...pas, kanan1: undefined }))).toBe(false);
    expect(sah(terbuka({ ...pas, kanan1: kanan1.slice(1) }))).toBe(false);
    expect(sah(terbuka({ ...pas, kanan1: [...kanan1.slice(1), { id: "hhhhhhhh", teks: "y".repeat(41) }] }))).toBe(false);
    expect(sah(terbuka({ ...pas, opsi1: ids.slice(0, 3).map((id) => ({ id, teks: "x".repeat(51) })) }))).toBe(false);
    expect(sah(terbuka({ ...pas, opsi1: ids.slice(0, 4).map((id) => ({ id, teks: "x" })) }))).toBe(false);
  });

  it("kunci_1 dengan pasanganIsi (tepat 3) atau pilihanIds; petunjuk dengan tetap; hasil_1 dengan rincian1; data_pembahasan dengan kanan1", () => {
    const k = (lain: Record<string, unknown>) => skemaPemain.safeParse({ v: V, t: "kunci_1", kejadianId: "K-906", opsiId: "aaaaaaaa", ...lain }).success;
    const pasangan = ids.slice(0, 3).map((kiri, i) => ({ kiri, kanan: ids[3 + i] }));
    expect(k({ pasanganIsi: pasangan })).toBe(true);
    expect(k({ pasanganIsi: pasangan.slice(1) })).toBe(false);
    expect(k({ pasanganIsi: [{ ...pasangan[0], lain: 1 }, ...pasangan.slice(1)] })).toBe(false);
    expect(k({ pilihanIds: ids.slice(0, 4) })).toBe(true);
    expect(sah({ v: V, t: "petunjuk", kejadianId: "K-905", kalimat: "x", tetap: { id: "aaaaaaaa", nilai: 1 } })).toBe(true);
    expect(sah({ v: V, t: "hasil_1", bentuk: "urut", benar: false, opsiBenar: "aaaaaaaa", umpanBalik: "u", poin: 30, rincian1: ids.slice(0, 4).map((id, i) => ({ id, kamu: String(i + 1), tepat: "1" })), pertanyaan2: "p", opsi2: ids.slice(0, 3).map((id) => ({ id, teks: "t" })) })).toBe(true);
    const bahas = {
      v: V,
      t: "data_pembahasan",
      kejadianId: "K-906",
      judul: "J",
      situasi: "S.",
      pertanyaan1: "P",
      bentuk1: "pasang",
      opsi1: ["1a", "1b", "1c"].map((id) => ({ id, teks: "t", benar: true, jumlah: 1, tepat: "Hak beribadah tanpa gangguan" })),
      kanan1: ["1e", "1f", "1g", "1h"].map((id) => ({ id, teks: "k" })),
      menjawab1: 2,
      tepatSemua1: 1,
      pertanyaan2: "P2",
      opsi2: ["2a", "2b", "2c"].map((id) => ({ id, teks: "t", tingkat: "tepat", terjadi: "x", jumlah: 0 })),
      kartu: { hak: "h", kewajiban: "k", rujukan: ["r"] },
    };
    expect(skemaServerKelas.safeParse(bahas).success).toBe(true);
    expect(skemaServerKelas.safeParse({ ...bahas, kanan1: bahas.kanan1.slice(1) }).success).toBe(false);
  });
});

describe("keadaan dialog (P-26, P-27, P-29; AC-4, AC-6)", () => {
  const T = 10_000;
  const lewat = T + MASA_TUNGGU_DIALOG_MS;
  const ids = ["aaaaaaaa", "bbbbbbbb", "cccccccc", "dddddddd"];
  const kanan = ["eeeeeeee", "ffffffff", "gggggggg", "hhhhhhhh"];
  const dasar: Pesan<"kejadian_terbuka"> = {
    v: V,
    t: "kejadian_terbuka",
    kejadianId: "K-905",
    judul: "Melapor perundungan",
    situasi: "Situasi.",
    setTokoh: [],
    pertanyaan1: "Urutkan.",
    bentuk: "urut",
    opsi1: ids.map((id, i) => ({ id, teks: `Langkah ${i}` })),
    langkah: 1,
  };
  const terbukaPasang: Pesan<"kejadian_terbuka"> = { ...dasar, kejadianId: "K-906", bentuk: "pasang", opsi1: ids.slice(0, 3).map((id, i) => ({ id, teks: `Kiri ${i}` })), kanan1: kanan.map((id, i) => ({ id, teks: `Kanan ${i}` })) };
  const ketuk = (d: KeadaanDialog, ...x: string[]) => x.reduce((a, id) => pilih(a, id, lewat), d);

  it("Urutkan: ketukan memberi nomor berikutnya; melepas menurunkan nomor yang lebih besar; kunci aktif bila keempatnya bernomor", () => {
    let d = bukaDialog(dasar, 2, false, T, 1);
    expect(d.isian1).toEqual({});
    expect(pilih(d, ids[0], T).isian1).toEqual({}); // masa tunggu
    d = ketuk(d, ids[2], ids[0], ids[3]);
    expect(d.isian1).toEqual({ [ids[2]]: 1, [ids[0]]: 2, [ids[3]]: 3 });
    expect(siapKunci1(d)).toBe(false);
    expect(kunci(d, lewat).pesan).toBeNull();
    d = ketuk(d, ids[2]);
    expect(d.isian1).toEqual({ [ids[0]]: 1, [ids[3]]: 2 });
    d = pilihNomor(d, 2, lewat); // tombol angka 2 = langkah kedua menurut urutan tampil
    d = ketuk(d, ids[2]);
    expect(d.isian1).toEqual({ [ids[0]]: 1, [ids[3]]: 2, [ids[1]]: 3, [ids[2]]: 4 });
    expect(siapKunci1(d)).toBe(true);
    const k = kunci(d, lewat);
    expect(k.pesan).toEqual({ t: "kunci_1", kejadianId: "K-905", opsiId: ids[0], pilihanIds: [ids[0], ids[3], ids[1], ids[2]] });
    expect(k.d.mengunci).toBe(true);
    expect(skemaPemain.safeParse({ v: V, ...k.pesan }).success).toBe(true);
  });

  it("Urutkan: Petunjuk melepas semua nomor, memberi langkah pertama urutan benar nomor 1, dan menguncinya", () => {
    let d = ketuk(bukaDialog(dasar, 2, false, T, 1), ids[0], ids[1]);
    d = tekanPetunjuk(d, lewat)!;
    d = terimaPetunjuk(d, { kejadianId: "K-905", kalimat: "Utamakan keselamatan.", tetap: { id: ids[2], nilai: 1 } });
    expect(d.isian1).toEqual({ [ids[2]]: 1 });
    expect(d.petunjuk).toMatchObject({ tetap: ids[2], dicoret: null, menunggu: 0 });
    expect(ketuk(d, ids[2]).isian1).toEqual({ [ids[2]]: 1 });
    d = ketuk(d, ids[3], ids[0], ids[1]);
    expect(kunci(d, lewat).pesan?.pilihanIds).toEqual([ids[2], ids[3], ids[0], ids[1]]);
    // Tanpa `tetap` (Petunjuk bentuk lain) ditolak.
    expect(terimaPetunjuk(tekanPetunjuk(bukaDialog(dasar, 2, false, T, 1), lewat)!, { kejadianId: "K-905", kalimat: "x", opsiDicoret: ids[1] }).petunjuk?.kalimat).toBeNull();
  });

  it("Pasangkan: butir kiri dipilih lalu butir kanan; butir kanan pindah pasangan; ketukan tanpa pilihan melepas; kunci bila ketiganya berpasangan", () => {
    let d = bukaDialog(terbukaPasang, 1, false, T, 1);
    expect(d).toMatchObject({ kanan1: terbukaPasang.kanan1, pasangan1: {}, kiriDipilih: null });
    d = ketuk(d, ids[0]);
    expect(d.kiriDipilih).toBe(ids[0]);
    expect(ketuk(d, ids[0]).kiriDipilih).toBeNull(); // ketuk lagi: batal
    d = ketuk(d, kanan[1]);
    expect(d).toMatchObject({ pasangan1: { [ids[0]]: kanan[1] }, kiriDipilih: null });
    d = ketuk(d, ids[1], kanan[1]); // kanan[1] pindah ke butir kiri B
    expect(d.pasangan1).toEqual({ [ids[1]]: kanan[1] });
    d = ketuk(d, ids[0], kanan[2], ids[2], kanan[0]);
    expect(siapKunci1(d)).toBe(true);
    expect(pilihNomor(d, 1, lewat)).toBe(d); // tanpa tombol angka
    expect(ketuk(d, kanan[0]).pasangan1).toEqual({ [ids[1]]: kanan[1], [ids[0]]: kanan[2] }); // butir kanan berpasangan: dilepas
    // Butir kiri berpasangan: dilepas dan langsung dipilih, sehingga ketukan berikutnya memasangkannya lagi.
    expect(ketuk(d, ids[1])).toMatchObject({ pasangan1: { [ids[0]]: kanan[2], [ids[2]]: kanan[0] }, kiriDipilih: ids[1] });
    expect(ketuk(d, ids[1], kanan[3]).pasangan1).toEqual({ [ids[0]]: kanan[2], [ids[1]]: kanan[3], [ids[2]]: kanan[0] });
    expect(ketuk(d, kanan[3])).toBe(d); // butir kanan tanpa pasangan tanpa pilihan: diam
    const k = kunci(d, lewat);
    expect(k.pesan).toEqual({
      t: "kunci_1",
      kejadianId: "K-906",
      opsiId: ids[0],
      pasanganIsi: [
        { kiri: ids[0], kanan: kanan[2] },
        { kiri: ids[1], kanan: kanan[1] },
        { kiri: ids[2], kanan: kanan[0] },
      ],
    });
    expect(skemaPemain.safeParse({ v: V, ...k.pesan }).success).toBe(true);
  });

  it("Pasangkan: Petunjuk mencoret butir kanan, melepas pasangan yang memakainya, dan butir itu tidak bisa dipilih", () => {
    let d = ketuk(bukaDialog(terbukaPasang, 1, false, T, 1), ids[0], kanan[3], ids[1], kanan[0]);
    d = terimaPetunjuk(tekanPetunjuk(d, lewat)!, { kejadianId: "K-906", kalimat: "Pikirkan.", opsiDicoret: kanan[3] });
    expect(d.petunjuk).toMatchObject({ dicoret: kanan[3], kalimat: "Pikirkan." });
    expect(d.pasangan1).toEqual({ [ids[1]]: kanan[0] });
    expect(ketuk(d, ids[0], kanan[3])).toMatchObject({ pasangan1: { [ids[1]]: kanan[0] }, kiriDipilih: ids[0] });
    // Coretan pada butir kiri atau id asing ditolak.
    const awal = tekanPetunjuk(bukaDialog(terbukaPasang, 1, false, T, 1), lewat)!;
    expect(terimaPetunjuk(awal, { kejadianId: "K-906", kalimat: "x", opsiDicoret: ids[0] }).petunjuk?.kalimat).toBeNull();
  });

  it("hasil_1 dengan rincian dan poin sebagian membuka umpan balik", () => {
    const d = ketuk(bukaDialog(dasar, 2, false, T, null), ids[1], ids[0], ids[2], ids[3]);
    const h = { bentuk: "urut" as const, benar: false, opsiBenar: ids[0], umpanBalik: "u", poin: 30, rincian1: ids.map((id, i) => ({ id, kamu: String([2, 1, 3, 4][i]), tepat: String(i + 1) })), pertanyaan2: "p", opsi2: [] };
    const u = terimaHasil1(kunci(d, lewat).d, h, lewat + 10);
    expect(u).toMatchObject({ tampilan: "umpan", mengunci: false, hasil1: { poin: 30 } });
  });
});

const PENGATURAN: PengaturanRuang = { durasiMenit: 15, batasPemain: 40, batasTerlambatMenit: 5, skillAktif: ["lari", "kompas", "petunjuk"], modeNomorAbsen: false, modeNama: "daftar", uji: true };
const DIBUAT = 1_000_000;
/** Paket inti dengan K-01 diganti Urutkan (K-905) dan K-02 diganti Pasangkan (K-906), di zona yang sama. */
const MASUK_VARIASI: KejadianMasuk[] = MASUK.map((m) => {
  const ganti = m.kode === "K-01" ? URUT : m.kode === "K-02" ? PASANG : null;
  if (!ganti) return m;
  return { kode: ganti.kode, versiId: `versi-${ganti.kode}`, isi: { ...ganti, zona: m.isi.zona }, rujukan: ganti.kartu.rujukan.map(() => "Rujukan uji") };
});
const acak = acakBerbenih(17);
let nomor = 0;
function semuaSah(o: Keluaran): Keluaran {
  for (const { pesan } of o.kirim) expect(skemaServerPemain.safeParse(pesan).success, JSON.stringify(pesan)).toBe(true);
  for (const pesan of o.kelas) expect(skemaServerKelas.safeParse(pesan).success, JSON.stringify(pesan)).toBe(true);
  return o;
}
const ke = (o: Keluaran, sid: string) => o.kirim.filter((x) => x.sambunganId === sid).map((x) => x.pesan);
const satu = <T extends PesanServerPemain["t"]>(o: Keluaran, sid: string, t: T) => ke(o, sid).find((p) => p.t === t) as Pesan<T> | undefined;
function ruangVariasi(): KeadaanRuang {
  return buatKeadaan({ ruangId: "r-27c", kode: "K7MPC", pengaturan: PENGATURAN, benih: 7, dibuatPada: DIBUAT }, PETA_KAMPUNG, tempatkanRuang(7, TITIK_PER_ZONA, MASUK_VARIASI, 1));
}
function masuk(k: KeadaanRuang, sid: string) {
  sambunganMasuk(k, sid, DIBUAT + 100);
  nomor++;
  const token = `c${nomor}`.padEnd(43, "A");
  const o = semuaSah(terimaHalo(k, sid, { v: V, t: "halo", peran: "pemain" }, DIBUAT + 100, acak, { pemainId: `q${nomor}`, token, hashToken: `h:${token}` }, null));
  const datang = ke(o, sid)[0] as Pesan<"selamat_datang">;
  semuaSah(terimaPemain(k, sid, { v: V, t: "pilih_identitas", nama: datang.saranNama[0], avatar: 1 }, DIBUAT + 100, acak));
  return `q${nomor}`;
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
/** id milik pemain untuk id asli, lewat teks. */
const idLewatTeks = (daftar: { id: string; teks: string }[], butir: readonly { id: string; teks: string }[], asli: string) => daftar.find((o) => o.teks === butir.find((x) => x.id === asli)!.teks)!.id;

describe("server: urutan, kunci, Petunjuk, hasil (P-39 sampai P-43; AC-6, AC-9)", () => {
  const kjU = { kode: "K-905", versiId: "v", isi: URUT, rujukan: ["R"], titik: [] };
  const kjP = { kode: "K-906", versiId: "v", isi: PASANG, rujukan: ["R"], titik: [] };

  it("Urutkan diacak seperti Pilih satu; Pasangkan memakai 7 id lama lalu 3 id tambahan, kedua kolom diacak", () => {
    for (const p of ["p1", "p2", "p3"]) expect(urutanPilihan(7, p, "K-905", "urut")).toEqual(urutanPilihan(7, p, "K-905"));
    for (const p of ["p1", "p2", "p3", "p4"]) {
      const s = urutanPilihan(7, p, "K-906");
      const u = urutanPilihan(7, p, "K-906", "pasang");
      expect(u.id1).toEqual(s.id1.slice(0, 3));
      expect(u.id2).toEqual(s.id2);
      expect(u.idKanan?.[0]).toBe(s.id1[3]);
      expect(new Set([...u.id1, ...(u.idKanan ?? []), ...u.id2]).size).toBe(10);
      expect([...u.urutan1].sort()).toEqual([0, 1, 2]);
      expect([...(u.urutanKanan ?? [])].sort()).toEqual([0, 1, 2, 3]);
    }
    expect(urutanPilihan(7, "p1", "K-905")).not.toHaveProperty("urutanKanan");
    expect(new Set(["p1", "p2", "p3", "p4", "p5", "p6"].map((p) => urutanPilihan(7, p, "K-906", "pasang").urutanKanan?.join())).size).toBeGreaterThan(1);
    const j = jawabanBaru(7, "p1", "K-906", 100, PASANG);
    const d1 = JSON.parse(barisJawabanD1("r", { ...kjP }, j).urutanOpsiJson) as Record<string, string[]>;
    expect(d1.langkah1Kanan).toEqual(j.urutanKanan!.map((i) => L1P.kanan[i].id));
    expect(JSON.parse(barisJawabanD1("r", { ...kjU }, jawabanBaru(7, "p1", "K-905", 100, URUT)).urutanOpsiJson)).not.toHaveProperty("langkah1Kanan");
    const t = pesanTerbuka({ ...kjP }, j);
    expect(t.kanan1?.map((b) => b.id)).toEqual(j.idKanan);
    expect(t.opsi1).toHaveLength(3);
  });

  it("Urutkan: keempat langkah tepat sekali menurut urutan jawaban; langkah dari Petunjuk menjadi nomor 1", () => {
    const j = jawabanBaru(7, "p1", "K-905", 100, URUT);
    const id = (asli: string) => j.id1[j.urutan1.indexOf(L1U.opsi.findIndex((o) => o.id === asli))];
    const urutan = (x: string[]) => ({ opsiId: id(x[0]), pilihanIds: x.map(id) });
    expect(jawabanKunci1(kjU, j, urutan(["1b", "1a", "1c", "1d"]))).toBe("1b,1a,1c,1d");
    expect(jawabanKunci1(kjU, j, urutan(["1b", "1a", "1c"]))).toBeNull();
    expect(jawabanKunci1(kjU, j, urutan(["1b", "1b", "1c", "1d"]))).toBeNull();
    expect(jawabanKunci1(kjU, j, { ...urutan(["1b", "1a", "1c", "1d"]), opsiId: id("1a") })).toBeNull();
    expect(jawabanKunci1(kjU, j, { opsiId: id("1a"), pilihanIds: [id("1a"), id("1b"), id("1c"), "zzzzzzzz"] })).toBeNull();
    expect(jawabanKunci1(kjU, j, { ...urutan(["1a", "1b", "1c", "1d"]), kelompokIsi: j.id1.map((x) => ({ id: x, k: 0 as const })) })).toBeNull();
    expect(jawabanKunci1(kjU, j, { ...urutan(["1a", "1b", "1c", "1d"]), pasanganIsi: [] as never })).toBeNull();
    expect(jawabanKunci1(kjU, j, urutan(["1b", "1c", "1a", "1d"]), "1a:1")).toBe("1a,1b,1c,1d");
    const b = kunciLangkah1(kjU, j, urutan(["1b", "1a", "1c", "1d"]), 200)!;
    expect(b).toMatchObject({ langkah1Opsi: "1b,1a,1c,1d", langkah1Benar: false, poin: 30 });
    const h = pesanHasil1(kjU, b);
    expect(h).toMatchObject({ bentuk: "urut", benar: false, poin: 30, opsiBenar: id("1a"), umpanBalik: L1U.opsi[0].umpanBalik });
    expect(h.rincian1).toEqual(["1a", "1b", "1c", "1d"].map((x, i) => ({ id: id(x), kamu: ["2", "1", "3", "4"][i], tepat: String(i + 1) })));
  });

  it("Pasangkan: ketiga butir kiri dengan butir kanan berbeda; butir kanan yang dicoret Petunjuk ditolak; hasil memakai id kanan milik pemain", () => {
    const j = jawabanBaru(7, "p2", "K-906", 100, PASANG);
    const kiri = (asli: string) => j.id1[j.urutan1.indexOf(L1P.opsi.findIndex((o) => o.id === asli))];
    const kanan = (asli: string) => j.idKanan![j.urutanKanan!.indexOf(L1P.kanan.findIndex((o) => o.id === asli))];
    const isian = (x: [string, string][]) => ({ opsiId: kiri(x[0][0]), pasanganIsi: x.map(([a, b]) => ({ kiri: kiri(a), kanan: kanan(b) })) });
    const benar: [string, string][] = [
      ["1b", "1f"],
      ["1a", "1e"],
      ["1c", "1g"],
    ];
    expect(jawabanKunci1(kjP, j, isian(benar))).toBe("1a:1e,1b:1f,1c:1g");
    expect(jawabanKunci1(kjP, j, { ...isian(benar), opsiId: kiri("1a") })).toBeNull();
    expect(jawabanKunci1(kjP, j, isian([["1a", "1e"], ["1b", "1e"], ["1c", "1g"]]))).toBeNull();
    expect(jawabanKunci1(kjP, j, isian([["1a", "1e"], ["1a", "1f"], ["1c", "1g"]]))).toBeNull();
    expect(jawabanKunci1(kjP, j, { opsiId: kiri("1a"), pasanganIsi: [{ kiri: kiri("1a"), kanan: "zzzzzzzz" }, ...isian(benar).pasanganIsi.slice(1)] })).toBeNull();
    expect(jawabanKunci1(kjP, j, { ...isian(benar), pilihanIds: [kiri("1a")] })).toBeNull();
    expect(jawabanKunci1(kjP, j, isian([["1a", "1e"], ["1b", "1h"], ["1c", "1g"]]))).toBe("1a:1e,1b:1h,1c:1g");
    expect(jawabanKunci1(kjP, j, isian([["1a", "1e"], ["1b", "1h"], ["1c", "1g"]]), "1h")).toBeNull();
    const b = kunciLangkah1(kjP, j, isian([["1a", "1e"], ["1b", "1h"], ["1c", "1g"]]), 200)!;
    expect(b).toMatchObject({ poin: 25, langkah1Benar: false });
    const h = pesanHasil1(kjP, b);
    expect(h.opsiBenar).toBe(j.id1[0]);
    expect(h.rincian1?.map((r) => r.id)).toEqual(j.id1);
    const r1b = h.rincian1!.find((r) => r.id === kiri("1b"))!;
    expect(r1b).toEqual({ id: kiri("1b"), kamu: kanan("1h"), tepat: kanan("1f") });
    // Pilih satu dan Urutkan tidak menerima pasanganIsi.
    const js = jawabanBaru(7, "p1", "K-03", 100);
    const kjS = { kode: "K-03", versiId: "v", isi: bank.kejadian.find((x) => x.kode === "K-03")!, rujukan: ["R"], titik: [] };
    expect(kunciLangkah1(kjS, js, { opsiId: js.id1[0], pasanganIsi: isian(benar).pasanganIsi }, 200)).toBeNull();
  });

  it("Petunjuk: Urutkan mengunci langkah pertama di nomor 1; Pasangkan mencoret butir kanan tanpa pasangan (P-29, P-43)", () => {
    expect(pilihCoretan(7, "p1", "K-905", URUT)).toBe("1a:1");
    expect(pilihCoretan(9, "p7", "K-905", URUT)).toBe("1a:1");
    expect(pilihCoretan(7, "p1", "K-906", PASANG)).toBe("1h");
    const j = jawabanBaru(7, "p1", "K-905", 100, URUT);
    expect(pesanPetunjuk(kjU, j, "1a:1")).toMatchObject({ tetap: { id: j.id1[j.urutan1.indexOf(0)], nilai: 1 }, kalimat: URUT.langkah1.petunjuk });
    const jp = jawabanBaru(7, "p1", "K-906", 100, PASANG);
    const p = pesanPetunjuk(kjP, jp, "1h")!;
    expect(p.opsiDicoret).toBe(jp.idKanan![jp.urutanKanan!.indexOf(3)]);
    expect(p).not.toHaveProperty("tetap");
    expect(pesanPetunjuk(kjP, jp, "1x")).toBeNull();
  });

  it("ruang: kejadian_terbuka dengan kanan1, Petunjuk dikirim ulang, kunci, dan hasil_1 dikirim ulang", () => {
    const k = ruangVariasi();
    const a = masuk(k, "s1");
    const m = mulai(k);
    const s = k.skill.get(a) ?? skillBaru();
    s.keadaan.muatan.petunjuk = 2;
    k.skill.set(a, s);
    const t = satu(buka(k, "s1", a, "K-906", m + 100), "s1", "kejadian_terbuka")!;
    expect(t).toMatchObject({ bentuk: "pasang" });
    expect(t.kanan1).toHaveLength(4);
    const pet = satu(kirim(k, "s1", { v: V, t: "pakai_skill", skill: "petunjuk", kejadianId: "K-906" }, m + 200), "s1", "petunjuk")!;
    expect(pet.opsiDicoret).toBe(idLewatTeks(t.kanan1!, L1P.kanan, "1h"));
    kirim(k, "s1", { v: V, t: "tutup_dialog", kejadianId: "K-906" }, m + 300);
    expect(satu(buka(k, "s1", a, "K-906", m + 400), "s1", "petunjuk")).toEqual(pet);
    const pasanganIsi = t.opsi1.map((o) => {
      const asli = L1P.opsi.find((x) => x.teks === o.teks)!;
      return { kiri: o.id, kanan: idLewatTeks(t.kanan1!, L1P.kanan, asli.pasangan) };
    });
    const h1 = satu(kirim(k, "s1", { v: V, t: "kunci_1", kejadianId: "K-906", opsiId: t.opsi1[0].id, pasanganIsi }, m + 500), "s1", "hasil_1")!;
    expect(h1).toMatchObject({ bentuk: "pasang", benar: true, poin: 40 });
    kirim(k, "s1", { v: V, t: "tutup_dialog", kejadianId: "K-906" }, m + 600);
    expect(satu(buka(k, "s1", a, "K-906", m + 700), "s1", "hasil_1")).toEqual(h1);
    kirim(k, "s1", { v: V, t: "tutup_dialog", kejadianId: "K-906" }, m + 750);
    // Urutkan: Petunjuk mengunci langkah pertama; urutan yang dikirim pemain dengan langkah itu di belakang tetap dinilai
    // dengan langkah itu di nomor 1.
    // (jeda 2 detik antarpemakaian Petunjuk, JS-09)
    const tu = satu(buka(k, "s1", a, "K-905", m + 2800), "s1", "kejadian_terbuka")!;
    const pu = satu(kirim(k, "s1", { v: V, t: "pakai_skill", skill: "petunjuk", kejadianId: "K-905" }, m + 2900), "s1", "petunjuk")!;
    expect(pu.tetap).toEqual({ id: idLewatTeks(tu.opsi1, L1U.opsi, "1a"), nilai: 1 });
    const pilihanIds = ["1b", "1c", "1d", "1a"].map((x) => idLewatTeks(tu.opsi1, L1U.opsi, x));
    const hu = satu(kirim(k, "s1", { v: V, t: "kunci_1", kejadianId: "K-905", opsiId: pilihanIds[0], pilihanIds }, m + 3000), "s1", "hasil_1")!;
    expect(hu).toMatchObject({ bentuk: "urut", benar: true, poin: 40 });
  });

  it("rekap baris1 dan pembahasan: pemain yang benar setiap langkah atau butir kiri, dengan jawabannya (P-36, P-37; AC-10, AC-11)", () => {
    const k = ruangVariasi();
    const pemain = ["s1", "s2", "s3"].map((sid) => ({ sid, id: masuk(k, sid) }));
    const m = mulai(k);
    const urutan = [
      ["1a", "1b", "1c", "1d"],
      ["1b", "1a", "1c", "1d"],
      ["1d", "1c", "1b", "1a"],
    ];
    const pasang = [
      { "1a": "1e", "1b": "1f", "1c": "1g" },
      { "1a": "1e", "1b": "1h", "1c": "1g" },
      { "1a": "1f", "1b": "1g", "1c": "1h" },
    ] as Record<string, string>[];
    pemain.forEach(({ sid, id }, i) => {
      const t = satu(buka(k, sid, id, "K-905", m + 100 + i), sid, "kejadian_terbuka")!;
      const ids = urutan[i].map((x) => idLewatTeks(t.opsi1, L1U.opsi, x));
      kirim(k, sid, { v: V, t: "kunci_1", kejadianId: "K-905", opsiId: ids[0], pilihanIds: ids }, m + 200 + i);
      kirim(k, sid, { v: V, t: "tutup_dialog", kejadianId: "K-905" }, m + 250 + i);
      const tp = satu(buka(k, sid, id, "K-906", m + 300 + i), sid, "kejadian_terbuka")!;
      const pasanganIsi = tp.opsi1.map((o) => {
        const asli = L1P.opsi.find((x) => x.teks === o.teks)!.id;
        return { kiri: o.id, kanan: idLewatTeks(tp.kanan1!, L1P.kanan, pasang[i][asli]) };
      });
      kirim(k, sid, { v: V, t: "kunci_1", kejadianId: "K-906", opsiId: tp.opsi1[0].id, pasanganIsi }, m + 400 + i);
    });
    const ru = susunRekap(k.kejadian, k.jawaban.get(pemain[1].id)).find((b) => b.kejadianId === "K-905")!;
    expect(ru).toMatchObject({ bentuk1: "urut", poin1: 30, benar1: false });
    expect(ru.baris1?.map((b) => [b.kamu, b.tepat])).toEqual([
      ["2", "1"],
      ["1", "2"],
      ["3", "3"],
      ["4", "4"],
    ]);
    const rp = susunRekap(k.kejadian, k.jawaban.get(pemain[1].id)).find((b) => b.kejadianId === "K-906")!;
    expect(rp).toMatchObject({ bentuk1: "pasang", poin1: 25 });
    expect(rp.baris1?.find((b) => !b.benar)).toEqual({ teks: L1P.opsi[1].teks, benar: false, kamu: L1P.kanan[3].teks, tepat: L1P.kanan[1].teks });
    const bu = pesanDataPembahasan(k, k.kejadian.find((x) => x.kode === "K-905")!) as Extract<ReturnType<typeof pesanDataPembahasan>, { t: "data_pembahasan" }>;
    expect(bu).toMatchObject({ bentuk1: "urut", menjawab1: 3, tepatSemua1: 1 });
    expect(bu).not.toHaveProperty("kanan1");
    expect(bu.opsi1.map((o) => [o.jumlah, o.tepat])).toEqual([
      [1, "Langkah ke-1"],
      [1, "Langkah ke-2"],
      [2, "Langkah ke-3"],
      [2, "Langkah ke-4"],
    ]);
    const bp = pesanDataPembahasan(k, k.kejadian.find((x) => x.kode === "K-906")!) as typeof bu;
    expect(bp).toMatchObject({ bentuk1: "pasang", menjawab1: 3, tepatSemua1: 1 });
    expect(bp.opsi1.map((o) => [o.jumlah, o.tepat])).toEqual([
      [2, L1P.kanan[0].teks],
      [1, L1P.kanan[1].teks],
      [2, L1P.kanan[2].teks],
    ]);
    expect(bp.kanan1).toEqual(L1P.kanan);
  });
});

describe("statistik, rincian, CSV, pratinjau, dan penyunting (P-35, P-50 sampai P-52, P-60 sampai P-62; AC-12 sampai AC-14)", () => {
  const versi = [
    { id: "v-u", kode: "K-905", nomor: 1, isi_json: JSON.stringify(URUT) },
    { id: "v-p", kode: "K-906", nomor: 1, isi_json: JSON.stringify(PASANG) },
  ];
  it("statistik: persen benar per langkah dan butir kiri, jawaban benarnya, salah terbanyak, dan rata-rata poin", () => {
    const baris = [
      { jenis: 0, v: "v-u", o1: "1a,1b,1c,1d", o2: null, detik: null, n: 1, np: 0, pt: 0 },
      { jenis: 0, v: "v-u", o1: "1b,1a,1c,1d", o2: null, detik: null, n: 3, np: 0, pt: 0 },
      { jenis: 0, v: "v-p", o1: "1a:1e,1b:1f,1c:1g", o2: null, detik: null, n: 2, np: 0, pt: 0 },
      { jenis: 0, v: "v-p", o1: "1a:1e,1b:1h,1c:1f", o2: null, detik: null, n: 2, np: 0, pt: 0 },
    ];
    const hasil = susunStatistik(baris, versi);
    expect(skemaStatistik.safeParse({ cakupan: { ruang: 1, pemain: 8, jawaban: 8 }, kejadian: hasil, paket: [] }).success).toBe(true);
    const u = hasil.find((x) => x.kode === "K-905")!;
    expect(u.pilihan1.map((o) => [o.n, o.tepat])).toEqual([
      [1, "Langkah ke-1"],
      [1, "Langkah ke-2"],
      [4, "Langkah ke-3"],
      [4, "Langkah ke-4"],
    ]);
    expect(u).toMatchObject({ bentuk1: "urut", salahTerbanyak: "1a", keliruTerbanyak: null, benar1: 1, poin1Rata: 32.5 });
    const p = hasil.find((x) => x.kode === "K-906")!;
    expect(p.pilihan1.map((o) => [o.n, o.tepat])).toEqual([
      [4, L1P.kanan[0].teks],
      [2, L1P.kanan[1].teks],
      [2, L1P.kanan[2].teks],
    ]);
    expect(p).toMatchObject({ bentuk1: "pasang", salahTerbanyak: "1b", benar1: 2, poin1Rata: 25 });
  });

  it("rincian dan CSV: Urutkan C, A, B, D menurut urutan pemain; Pasangkan A-2, B-1, C-4 dengan {kiri} = {kanan}", () => {
    const baris = (v: string, o1: string, u: Record<string, string[]>, poin: number) => ({
      peserta_id: "p1",
      kejadian_versi_id: v,
      urutan_opsi_json: JSON.stringify({ ...u, langkah2: ["2a", "2b", "2c"] }),
      langkah1_opsi: o1,
      langkah1_benar: poin === 40 ? 1 : 0,
      langkah2_opsi: null,
      tingkat: null,
      poin,
      dibuka_pada: Date.UTC(2026, 11, 13, 2),
      langkah1_pada: Date.UTC(2026, 11, 13, 2),
      langkah2_pada: null,
      petunjuk_dipakai: 0,
    });
    const rinci = rincianJawaban(
      [baris("v-u", "1c,1a,1b,1d", { langkah1: ["1a", "1b", "1c", "1d"] }, 25), baris("v-p", "1a:1f,1b:1e,1c:1h", { langkah1: ["1a", "1b", "1c"], langkah1Kanan: ["1e", "1f", "1g", "1h"] }, 0)],
      versi.map((v) => ({ ...v, jenis: "terbit" })),
    );
    const ru = rinci.find((r) => r.kode === "K-905")!;
    const o = L1U.opsi;
    expect(ru).toMatchObject({ huruf1: "C, A, B, D", pilihan1: [o[2], o[0], o[1], o[3]].map((x) => x.teks).join(" · "), jawabanTepat1: "A, B, C, D", bentukL1: "urut", poinL1: 25 });
    expect(ru.baris1?.map((b) => b.kamu)).toEqual(["2", "3", "1", "4"]);
    const rp = rinci.find((r) => r.kode === "K-906")!;
    const l = L1P;
    expect(rp).toMatchObject({ huruf1: "A-2, B-1, C-4", jawabanTepat1: "A-1, B-2, C-3", bentukL1: "pasang", poinL1: 0 });
    expect(rp.pilihan1).toBe(`${l.opsi[0].teks} = ${l.kanan[1].teks} · ${l.opsi[1].teks} = ${l.kanan[0].teks} · ${l.opsi[2].teks} = ${l.kanan[3].teks}`);
    const csv = csvJawaban({ labelKelas: "IX A", dibuatPada: Date.UTC(2026, 11, 13), durasiMenit: 15 }, [{ id: "p1", nama: "Pemain", nomorAbsen: null, dikeluarkan: false, peringkat: 1, skor: 25, selesai: 0, langkah1Dijawab: 2, langkah1Benar: 0, tepat: 0, kurang: 0, berisiko: 0, waktuSkorMs: 1, gabungPada: 0 }], rinci);
    const b = csv.slice(1).split("\r\n").map((x) => x.split(";"));
    expect(b.find((x) => x[4] === "K-905")?.slice(-2)).toEqual(["Urutkan", "25"]);
    expect(b.find((x) => x[4] === "K-906")?.slice(-2)).toEqual(["Pasangkan", "0"]);
  });

  it("pratinjau: urutan tetap yang bukan urutan benar, kanan1, Petunjuk tiruan, dan penilaian sama dengan server", () => {
    const tu = terbukaPratinjau(URUT);
    expect(tu.opsi1.map((o) => o.id)).toEqual(["1b", "1d", "1a", "1c"]);
    expect(tu).not.toHaveProperty("kanan1");
    const tp = terbukaPratinjau(PASANG);
    expect(tp.opsi1.map((o) => o.id)).toEqual(["1a", "1b", "1c"]);
    expect(tp.kanan1?.map((o) => o.id)).toEqual(["1f", "1h", "1e", "1g"]);
    expect(skemaServerPemain.safeParse(tp).success).toBe(true);
    expect(petunjukPratinjau(URUT)).toMatchObject({ tetap: { id: "1a", nilai: 1 } });
    expect(petunjukPratinjau(PASANG)).toMatchObject({ opsiDicoret: "1h" });
    expect(hasilLangkah1(URUT, { opsiId: "1b", pilihanIds: ["1b", "1a", "1c", "1d"] })).toMatchObject({ benar: false, poin: 30, opsiBenar: "1a" });
    const h = hasilLangkah1(PASANG, { opsiId: "1a", pasanganIsi: [{ kiri: "1a", kanan: "1e" }, { kiri: "1b", kanan: "1f" }, { kiri: "1c", kanan: "1g" }] });
    expect(h).toMatchObject({ benar: true, poin: 40 });
    expect(h.rincian1).toHaveLength(3);
  });

  it("penyunting: pindah ke Urutkan tanpa kunci; Pasangkan dengan pasangan bawaan dan butir kanan; Naik dan Turun; tidak berpasangan; batas kolom", () => {
    const satuIsi = bank.kejadian.find((x) => x.kode === "K-03")!;
    const u = ubahBentukIsi(satuIsi, "urut");
    expect(u.langkah1).toMatchObject({ bentuk: "urut" });
    expect(u.langkah1.opsi!.every((o) => !("benar" in o) && !("pasangan" in o))).toBe(true);
    const p = ubahBentukIsi(satuIsi, "pasang");
    expect(p.langkah1.opsi!.map((o) => o.pasangan)).toEqual(["1e", "1f", "1g"]);
    expect(p.langkah1.bentuk === "pasang" && p.langkah1.kanan.map((b) => [b.id, b.teks])).toEqual([
      ["1e", ""],
      ["1f", ""],
      ["1g", ""],
      ["1h", ""],
    ]);
    expect(kananTanpaPasangan(p)).toEqual(["1h"]);
    expect(isianHilang(satuIsi, "pasang")).toBe(true); // pilihan D berisi
    const p2 = ubahKanan(p, 2, "Hak bermain");
    expect(p2.langkah1.bentuk === "pasang" && p2.langkah1.kanan[2].teks).toBe("Hak bermain");
    expect(isianHilang(p2, "urut")).toBe(true);
    expect(isianHilang(p, "kelompok")).toBe(false);
    expect(ubahBentukIsi(PASANG, "pasang").langkah1).toEqual(PASANG.langkah1);
    expect(ubahBentukIsi(URUT, "urut").langkah1).toEqual(URUT.langkah1);
    const g = geserLangkah(URUT, 1, -1);
    expect(g.langkah1.opsi!.map((o) => o.id)).toEqual(["1a", "1b", "1c", "1d"]);
    expect(g.langkah1.opsi!.map((o) => o.teks)).toEqual([1, 0, 2, 3].map((i) => L1U.opsi[i].teks));
    expect(g.langkah1.opsi![0].umpanBalik).toBe(L1U.opsi[1].umpanBalik);
    expect(geserLangkah(URUT, 0, -1)).toBe(URUT);
    expect(geserLangkah(URUT, 3, 1)).toBe(URUT);
    expect(batasKolom("langkah1.opsi.0.teks", "urut")).toBe(55);
    expect(batasKolom("langkah1.opsi.0.teks", "pasang")).toBe(50);
    expect(batasKolom("langkah1.kanan.3.teks", "pasang")).toBe(40);
    expect(TEKS.dialog.bentuk.urut).toBe("Urutkan");
  });
});
