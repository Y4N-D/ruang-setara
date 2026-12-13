// Uji unit JS-27b (spesifikasi JS-27, bagian "Rencana uji", Unit; AC-2 sampai AC-4, AC-6, AC-9 sampai AC-14):
// Pilih beberapa dan Kelompokkan: skema dan validasi, skor sebagian (Lampiran B), protokol, keadaan dialog, inti ruang
// (urutan, kunci, Petunjuk, hasil, rekap, pembahasan), statistik, rincian dan CSV, pratinjau, dan penyunting konsol.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { isianHilang, ubahBentukIsi } from "../../admin/bank/bentuk";
import { bukaDialog, keButir, kunci, MASA_TUNGGU_DIALOG_MS, pilih, pilihKelompok, pilihNomor, siapKunci1, terimaHasil1, terimaPetunjuk, tekanPetunjuk } from "../../bersama/dialogKeadaan";
import { acakBerbenih } from "../../inti/acak";
import { barisLangkah1, langkah1Tepat, poinLangkah1, rincianLangkah1 } from "../../inti/aturan";
import { periksaKejadian } from "../../inti/konten/periksa";
import { skemaIsiKejadian } from "../../inti/konten/skema";
import { PROTOKOL_VERSI, skemaPemain, skemaServerPemain, type PesanServerPemain } from "../../inti/protokol";
import { skemaServerKelas } from "../../inti/protokol-kelas";
import { tambahanDiperlukan } from "../../inti/ruang";
import { skemaStatistik, susunStatistik } from "../../inti/statistik";
import type { IsiKejadian, PengaturanRuang } from "../../inti/tipe";
import { hasilLangkah1, pesanTerbuka as terbukaPratinjau, petunjukPratinjau } from "../../pemain/pratinjau";
import { teksStatusButir, TEKS } from "../../teks";
import { csvJawaban, rincianJawaban } from "../../../../server/jejak-setara/src/ekspor/csv";
import { alarm, buatKeadaan, pesanDataPembahasan, sambunganMasuk, terimaHalo, terimaKelas, terimaPemain, type KeadaanRuang, type Keluaran } from "../../../../server/jejak-setara/src/ruang/inti-ruang";
import { jawabanBaru, jawabanKunci1, kunciLangkah1, pesanHasil1, pesanPetunjuk, tempatkanRuang, urutanPilihan, type KejadianMasuk } from "../../../../server/jejak-setara/src/ruang/kejadian-ruang";
import { PETA_KAMPUNG, TITIK_PER_ZONA } from "../../../../server/jejak-setara/src/ruang/peta-kampung";
import { susunRekap } from "../../../../server/jejak-setara/src/ruang/rekap-ruang";
import { pilihCoretan, skillBaru } from "../../../../server/jejak-setara/src/ruang/skill-ruang";
import { bacaBankAwal, kunciAsetDisetujui } from "../konten/naskah-urai";
import { MASUK } from "../ruang/bankUji";

const V = PROTOKOL_VERSI;
type Pesan<T extends PesanServerPemain["t"]> = Extract<PesanServerPemain, { t: T }>;
const { bank } = bacaBankAwal();
const konteks = { rujukan: new Set(bank.rujukan.map((r) => r.id)), kunciAset: kunciAsetDisetujui() };
/** Kejadian uji P-70: K-903 Pilih beberapa (1a dan 1b benar), K-904 Kelompokkan (1a, 1c Hak; 1b, 1d Kewajiban). */
const UJI = (JSON.parse(readFileSync(new URL("../../../../e2e/jejak-setara/data/kejadian-variasi.json", import.meta.url), "utf8")) as { kejadian: IsiKejadian[] }).kejadian;
const BEBERAPA = UJI.find((k) => k.langkah1.bentuk === "beberapa")!;
const KELOMPOK = UJI.find((k) => k.langkah1.bentuk === "kelompok")!;
type Mentah = Record<string, unknown> & { langkah1: Record<string, unknown> & { opsi: Record<string, unknown>[] } };
const salin = (isi: IsiKejadian, f: (k: Mentah) => void): unknown => {
  const k = structuredClone(isi) as unknown as Mentah;
  f(k);
  return k;
};
const kode = (isi: unknown) => periksaKejadian(isi, konteks).map((t) => t.kode);
const l1 = (isi: IsiKejadian) => isi.langkah1;

describe("isi dan validasi Pilih beberapa dan Kelompokkan (P-5, P-6, P-10, P-11; AC-2)", () => {
  it("kejadian uji K-903 dan K-904 lolos tanpa temuan; skema mengembalikan data yang sama persis", () => {
    for (const isi of [BEBERAPA, KELOMPOK]) {
      expect(periksaKejadian(isi, konteks), isi.kode).toEqual([]);
      expect(skemaIsiKejadian.parse(isi)).toEqual(isi);
    }
  });

  it("Pilih beberapa: 2 atau 3 benar (OPSI_BENAR_BEBERAPA), 4 pilihan, teks 90, tanpa label kelompok", () => {
    expect(kode(salin(BEBERAPA, (k) => (k.langkah1.opsi[1].benar = false)))).toContain("OPSI_BENAR_BEBERAPA");
    expect(kode(salin(BEBERAPA, (k) => k.langkah1.opsi.forEach((o) => (o.benar = true))))).toContain("OPSI_BENAR_BEBERAPA");
    expect(kode(salin(BEBERAPA, (k) => (k.langkah1.opsi[2].benar = true)))).toEqual([]);
    expect(kode(salin(BEBERAPA, (k) => k.langkah1.opsi.pop()))).toContain("BENTUK_JUMLAH");
    expect(kode(salin(BEBERAPA, (k) => (k.langkah1.opsi[0].teks = "x".repeat(91))))).toContain("TEKS_PANJANG");
    expect(kode(salin(BEBERAPA, (k) => (k.langkah1.kelompok = ["A", "B"])))).toContain("KOLOM_ASING");
    expect(kode(salin(BEBERAPA, (k) => (k.langkah1.opsi[0].kelompok = 0)))).toContain("KOLOM_ASING");
    expect(kode(salin(BEBERAPA, (k) => delete k.langkah1.opsi[0].benar))).toContain("BENTUK");
    // Kalimat petunjuk yang menyalin pilihan benar tetap ditolak.
    expect(kode(salin(BEBERAPA, (k) => (k.langkah1.petunjuk = BEBERAPA.langkah1.opsi![1].teks)))).toContain("PETUNJUK_MENYALIN");
  });

  it("Kelompokkan: label berbeda dan kelompok tidak kosong (KELOMPOK_LABEL), pernyataan 70, label 16, tanpa isian benar", () => {
    expect(kode(salin(KELOMPOK, (k) => (k.langkah1.kelompok = ["Hak", " hak "])))).toContain("KELOMPOK_LABEL");
    expect(kode(salin(KELOMPOK, (k) => k.langkah1.opsi.forEach((o) => (o.kelompok = 1))))).toContain("KELOMPOK_LABEL");
    expect(kode(salin(KELOMPOK, (k) => (k.langkah1.opsi[0].teks = "x".repeat(71))))).toContain("TEKS_PANJANG");
    expect(kode(salin(KELOMPOK, (k) => (k.langkah1.opsi[0].teks = "x".repeat(70))))).not.toContain("TEKS_PANJANG");
    expect(kode(salin(KELOMPOK, (k) => (k.langkah1.kelompok = ["x".repeat(17), "Kewajiban"])))).toContain("TEKS_PANJANG");
    expect(kode(salin(KELOMPOK, (k) => delete k.langkah1.kelompok))).toContain("BENTUK");
    expect(kode(salin(KELOMPOK, (k) => (k.langkah1.opsi[0].benar = true)))).toContain("KOLOM_ASING");
    expect(kode(salin(KELOMPOK, (k) => delete k.langkah1.opsi[0].kelompok))).toContain("BENTUK");
    expect(kode(salin(KELOMPOK, (k) => (k.langkah1.opsi[0].kelompok = 2)))).not.toEqual([]);
    expect(kode(salin(KELOMPOK, (k) => k.langkah1.opsi.pop()))).toContain("BENTUK_JUMLAH");
    expect(kode(salin(KELOMPOK, (k) => (k.langkah1.opsi[1].teks = KELOMPOK.langkah1.opsi![0].teks)))).toContain("OPSI_KEMBAR");
  });

  it("ruang dengan Pilih beberapa atau Kelompokkan memerlukan tambahan 2 (P-44)", () => {
    expect(tambahanDiperlukan({ durasiMenit: 15, kejadian: [{ isi: BEBERAPA }] })).toBe(2);
    expect(tambahanDiperlukan({ durasiMenit: 5, kejadian: [{ isi: KELOMPOK }] })).toBe(2);
  });
});

describe("skor sebagian (P-13, Lampiran B; AC-3)", () => {
  const isi4 = (benar: string[]) => ({ bentuk: "beberapa", opsi: ["1a", "1b", "1c", "1d"].map((id) => ({ id, benar: benar.includes(id) })) });
  it("Pilih beberapa dengan 2 benar (1a, 1b): tabel Lampiran B", () => {
    const l = isi4(["1a", "1b"]);
    const kasus: [string, number][] = [
      ["1a,1b", 40],
      ["1a", 20],
      ["1a,1b,1c", 20],
      ["1a,1c", 0],
      ["1c", 0],
      ["1a,1b,1c,1d", 0],
      ["1c,1d", 0],
    ];
    for (const [j, p] of kasus) expect([j, poinLangkah1(l, j)]).toEqual([j, p]);
  });
  it("Pilih beberapa dengan 3 benar (1a, 1b, 1c): kelipatan 5, dibulatkan ke bawah", () => {
    const l = isi4(["1a", "1b", "1c"]);
    const kasus: [string, number][] = [
      ["1a,1b,1c", 40],
      ["1a,1b", 25],
      ["1a", 10],
      ["1a,1b,1c,1d", 0],
      ["1a,1b,1d", 0],
      ["1d", 0],
    ];
    for (const [j, p] of kasus) expect([j, poinLangkah1(l, j)]).toEqual([j, p]);
    expect(langkah1Tepat(25)).toBe(false);
    expect(langkah1Tepat(40)).toBe(true);
  });
  it("Kelompokkan: 10 per pernyataan yang tepat; jawaban asing 0", () => {
    const l = l1(KELOMPOK);
    expect(poinLangkah1(l, "1a:0,1b:1,1c:0,1d:1")).toBe(40);
    expect(poinLangkah1(l, "1a:0,1b:1,1c:0,1d:0")).toBe(30);
    expect(poinLangkah1(l, "1a:1,1b:0,1c:1,1d:0")).toBe(0);
    expect(poinLangkah1(l, "salah")).toBe(0);
    expect(poinLangkah1(l1(BEBERAPA), "1z")).toBe(0);
  });
  it("rincian dan umpan balik: butir salah pertama menurut urutan tampil; bila tepat semua, benar pertama atau pernyataan pertama", () => {
    const b = l1(BEBERAPA);
    const urutan = ["1d", "1a", "1c", "1b"];
    const r = rincianLangkah1(b, "1a,1c", urutan);
    expect(r.rincian).toEqual([
      { id: "1d", kamu: "0", tepat: "0" },
      { id: "1a", kamu: "1", tepat: "1" },
      { id: "1c", kamu: "1", tepat: "0" },
      { id: "1b", kamu: "0", tepat: "1" },
    ]);
    expect(r.umpanBalik).toBe(b.opsi![2]!.umpanBalik);
    expect(rincianLangkah1(b, "1a,1b", urutan).umpanBalik).toBe(b.opsi![0].umpanBalik);
    const k = l1(KELOMPOK);
    expect(rincianLangkah1(k, "1a:0,1b:1,1c:1,1d:1", ["1b", "1c", "1a", "1d"]).umpanBalik).toBe(k.opsi![2]!.umpanBalik);
    expect(rincianLangkah1(k, "1a:0,1b:1,1c:0,1d:1", ["1b", "1c", "1a", "1d"]).umpanBalik).toBe(k.opsi![1].umpanBalik);
    expect(barisLangkah1(k, "1a:0,1b:0,1c:0,1d:1", ["1a", "1b", "1c", "1d"])[1]).toEqual({ teks: k.opsi![1].teks, benar: false, kamu: "Hak", tepat: "Kewajiban" });
    expect(barisLangkah1(b, "1a", ["1a", "1b"])).toEqual([
      { teks: b.opsi![0].teks, benar: true, kamu: b.opsi![0].teks, tepat: null },
      { teks: b.opsi![1].teks, benar: true, kamu: null, tepat: null },
    ]);
  });
  it("status butir dengan kata (P-31)", () => {
    const s = TEKS.dialog.status;
    expect([teksStatusButir("beberapa", true, true), teksStatusButir("beberapa", true, false), teksStatusButir("beberapa", false, true), teksStatusButir("beberapa", false, false)]).toEqual([
      s.benarDipilih,
      s.benarTerlewat,
      s.keliruDipilih,
      s.keliruDilewati,
    ]);
    expect(teksStatusButir("kelompok", true, false, "Hak")).toBe("Benar: Hak");
    expect(teksStatusButir("kelompok", false, false, "Kewajiban")).toBe("Seharusnya Kewajiban");
  });
});

describe("protokol (bagian Data, protokol; P-40 sampai P-42)", () => {
  const terbuka = (lain: Record<string, unknown>) => ({
    v: V,
    t: "kejadian_terbuka",
    kejadianId: "K-904",
    judul: "J",
    situasi: "S.",
    setTokoh: [],
    pertanyaan1: "P?",
    opsi1: ["aaaaaaaa", "bbbbbbbb", "cccccccc", "dddddddd"].map((id) => ({ id, teks: "t".repeat(70) })),
    langkah: 1,
    ...lain,
  });
  const sah = (p: unknown) => skemaServerPemain.safeParse(p).success;
  it("kejadian_terbuka: kelompok1 wajib dan hanya untuk Kelompokkan; pernyataan paling panjang 70", () => {
    expect(sah(terbuka({ bentuk: "kelompok", kelompok1: ["Hak", "Kewajiban"] }))).toBe(true);
    expect(sah(terbuka({ bentuk: "kelompok" }))).toBe(false);
    expect(sah(terbuka({ bentuk: "beberapa", kelompok1: ["Hak", "Kewajiban"] }))).toBe(false);
    expect(sah(terbuka({ bentuk: "beberapa" }))).toBe(true);
    expect(sah(terbuka({ bentuk: "kelompok", kelompok1: ["Hak", "Kewajiban"], opsi1: terbuka({}).opsi1.map((o) => ({ ...o, teks: "t".repeat(71) })) }))).toBe(false);
  });
  it("kunci_1 dengan pilihanIds atau kelompokIsi; petunjuk dengan jumlahBenar atau tetap; hasil_1 dengan rincian1", () => {
    const k = (lain: Record<string, unknown>) => skemaPemain.safeParse({ v: V, t: "kunci_1", kejadianId: "K-903", opsiId: "aaaaaaaa", ...lain }).success;
    expect(k({ pilihanIds: ["aaaaaaaa", "cccccccc"] })).toBe(true);
    expect(k({ pilihanIds: [] })).toBe(false);
    expect(k({ kelompokIsi: ["aaaaaaaa", "bbbbbbbb", "cccccccc", "dddddddd"].map((id) => ({ id, k: 1 })) })).toBe(true);
    expect(k({ kelompokIsi: [{ id: "aaaaaaaa", k: 2 }] })).toBe(false);
    expect(sah({ v: V, t: "petunjuk", kejadianId: "K-903", kalimat: "x", jumlahBenar: 2 })).toBe(true);
    expect(sah({ v: V, t: "petunjuk", kejadianId: "K-903", kalimat: "x", jumlahBenar: 4 })).toBe(false);
    expect(sah({ v: V, t: "petunjuk", kejadianId: "K-904", kalimat: "x", tetap: { id: "aaaaaaaa", nilai: 1 } })).toBe(true);
    const opsi2 = ["eeeeeeee", "ffffffff", "gggggggg"].map((id) => ({ id, teks: "t" }));
    const h = { v: V, t: "hasil_1", bentuk: "beberapa", benar: false, opsiBenar: "aaaaaaaa", umpanBalik: "u", poin: 20, pertanyaan2: "q", opsi2 };
    expect(sah({ ...h, rincian1: [{ id: "aaaaaaaa", kamu: "1", tepat: "1" }] })).toBe(true);
  });
});

describe("keadaan dialog (P-24, P-25, P-29; AC-4, AC-6)", () => {
  const T = 10_000;
  const lewat = T + MASA_TUNGGU_DIALOG_MS;
  const ids = ["aaaaaaaa", "bbbbbbbb", "cccccccc", "dddddddd"];
  const terbukaBeberapa: Pesan<"kejadian_terbuka"> = {
    v: V,
    t: "kejadian_terbuka",
    kejadianId: "K-903",
    judul: "Boncengan Dimas",
    situasi: "Situasi.",
    setTokoh: [],
    pertanyaan1: "Apa saja?",
    bentuk: "beberapa",
    opsi1: ids.map((id, i) => ({ id, teks: `Pilihan ${i}` })),
    langkah: 1,
  };
  const terbukaKelompok: Pesan<"kejadian_terbuka"> = { ...terbukaBeberapa, kejadianId: "K-904", bentuk: "kelompok", kelompok1: ["Hak", "Kewajiban"] };

  it("Pilih beberapa: ketukan dan angka membalik pilihan; kunci aktif bila sedikitnya satu; pesan memuat pilihanIds menurut urutan tampil", () => {
    let d = bukaDialog(terbukaBeberapa, 1, false, T, null);
    expect(siapKunci1(d)).toBe(false);
    expect(kunci(d, lewat).pesan).toBeNull();
    d = pilih(d, "cccccccc", lewat);
    d = pilihNomor(d, 1, lewat);
    expect(d.isian1).toEqual({ cccccccc: 1, aaaaaaaa: 1 });
    d = pilihNomor(d, 3, lewat);
    expect(d.isian1).toEqual({ aaaaaaaa: 1 });
    d = pilih(d, "dddddddd", lewat);
    expect(d.pilihan1).toBeNull();
    const k = kunci(d, lewat);
    expect(k.pesan).toEqual({ t: "kunci_1", kejadianId: "K-903", opsiId: "aaaaaaaa", pilihanIds: ["aaaaaaaa", "dddddddd"] });
    expect(pilih(k.d, "bbbbbbbb", lewat).isian1).toEqual(k.d.isian1); // terkunci
  });

  it("Pilih beberapa: Petunjuk menampilkan jumlah benar tanpa coretan; coretan ditolak", () => {
    const d = tekanPetunjuk(bukaDialog(terbukaBeberapa, 1, false, T, 2), lewat)!;
    expect(terimaPetunjuk(d, { kejadianId: "K-903", kalimat: "Ingat.", jumlahBenar: 2 }).petunjuk).toMatchObject({ kalimat: "Ingat.", jumlah: 2, dicoret: null });
    expect(terimaPetunjuk(d, { kejadianId: "K-903", kalimat: "Ingat.", opsiDicoret: "aaaaaaaa" }).petunjuk?.kalimat).toBeNull();
    expect(terimaPetunjuk(d, { kejadianId: "K-903", kalimat: "Ingat." }).petunjuk?.kalimat).toBeNull();
  });

  it("Kelompokkan penuh: memberi kelompok setiap pernyataan, angka tidak berlaku, kunci aktif bila keempatnya terisi", () => {
    let d = bukaDialog(terbukaKelompok, 1, false, T, null);
    expect(d.kelompok).toEqual(["Hak", "Kewajiban"]);
    expect(pilihNomor(d, 1, lewat)).toEqual(d);
    for (const [i, id] of ids.entries()) d = pilihKelompok(d, id, i % 2, lewat);
    expect(siapKunci1(d)).toBe(true);
    d = pilihKelompok(d, "bbbbbbbb", 0, lewat);
    expect(kunci(d, lewat).pesan).toEqual({
      t: "kunci_1",
      kejadianId: "K-904",
      opsiId: "aaaaaaaa",
      kelompokIsi: [
        { id: "aaaaaaaa", k: 0 },
        { id: "bbbbbbbb", k: 0 },
        { id: "cccccccc", k: 0 },
        { id: "dddddddd", k: 1 },
      ],
    });
  });

  it("Kelompokkan ringkas: satu pernyataan per layar, pindah ke pernyataan berikutnya yang belum terisi, penanda membuka pernyataan", () => {
    let d = bukaDialog(terbukaKelompok, 1, true, T, null);
    d = { ...d, tampilan: "pilihan1" };
    expect(d.ke).toBe(0);
    d = pilihKelompok(d, "aaaaaaaa", 1, lewat);
    expect(d.ke).toBe(1);
    expect(pilihKelompok(d, "bbbbbbbb", 0, lewat + 10)).toBe(d); // masa tunggu tampilan baru
    d = keButir(d, 3);
    d = pilihKelompok(d, "dddddddd", 0, lewat * 2);
    expect(d.ke).toBe(1);
    d = pilihKelompok(d, "bbbbbbbb", 0, lewat * 3);
    expect(d.ke).toBe(2);
    d = pilihKelompok(d, "cccccccc", 1, lewat * 4);
    expect(d.ke).toBe(2); // semua terisi: tetap
    expect(siapKunci1(d)).toBe(true);
  });

  it("Kelompokkan: Petunjuk menempatkan satu pernyataan dan menguncinya", () => {
    const d = tekanPetunjuk(bukaDialog(terbukaKelompok, 1, false, T, 2), lewat)!;
    const baru = terimaPetunjuk(d, { kejadianId: "K-904", kalimat: "Ingat.", tetap: { id: "cccccccc", nilai: 1 } });
    expect(baru.petunjuk).toMatchObject({ tetap: "cccccccc" });
    expect(baru.isian1).toEqual({ cccccccc: 1 });
    expect(pilihKelompok(baru, "cccccccc", 0, lewat + 5000).isian1).toEqual({ cccccccc: 1 });
    expect(terimaPetunjuk(d, { kejadianId: "K-904", kalimat: "Ingat.", tetap: { id: "zzzzzzzz", nilai: 1 } }).petunjuk?.kalimat).toBeNull();
  });

  it("hasil_1 dengan rincian dan poin sebagian membuka umpan balik", () => {
    const k = kunci(pilih(bukaDialog(terbukaBeberapa, 1, false, T, null), "aaaaaaaa", lewat), lewat);
    const h = terimaHasil1(k.d, { bentuk: "beberapa", benar: false, opsiBenar: "aaaaaaaa", umpanBalik: "U.", poin: 20, pertanyaan2: "Lalu?", opsi2: [], rincian1: [{ id: "aaaaaaaa", kamu: "1", tepat: "1" }] }, lewat + 10);
    expect(h.tampilan).toBe("umpan");
    expect(h.hasil1?.rincian1).toHaveLength(1);
  });
});

// ---------------------------------------------------------------------------------------------
// Inti ruang

const PENGATURAN: PengaturanRuang = { durasiMenit: 15, batasPemain: 40, batasTerlambatMenit: 5, skillAktif: ["lari", "kompas", "petunjuk"], modeNomorAbsen: false, modeNama: "daftar", uji: true };
const DIBUAT = 1_000_000;
/** Paket inti dengan K-01 diganti Pilih beberapa (K-903) dan K-02 diganti Kelompokkan (K-904), di zona yang sama. */
const MASUK_VARIASI: KejadianMasuk[] = MASUK.map((m) => {
  const ganti = m.kode === "K-01" ? BEBERAPA : m.kode === "K-02" ? KELOMPOK : null;
  if (!ganti) return m;
  return { kode: ganti.kode, versiId: `versi-${ganti.kode}`, isi: { ...ganti, zona: m.isi.zona }, rujukan: ganti.kartu.rujukan.map(() => "Rujukan uji") };
});
const acak = acakBerbenih(13);
let nomor = 0;
function semuaSah(o: Keluaran): Keluaran {
  for (const { pesan } of o.kirim) expect(skemaServerPemain.safeParse(pesan).success, JSON.stringify(pesan)).toBe(true);
  for (const pesan of o.kelas) expect(skemaServerKelas.safeParse(pesan).success, JSON.stringify(pesan)).toBe(true);
  return o;
}
const ke = (o: Keluaran, sid: string) => o.kirim.filter((x) => x.sambunganId === sid).map((x) => x.pesan);
const satu = <T extends PesanServerPemain["t"]>(o: Keluaran, sid: string, t: T) => ke(o, sid).find((p) => p.t === t) as Pesan<T> | undefined;
function ruangVariasi(): KeadaanRuang {
  return buatKeadaan({ ruangId: "r-27b", kode: "K7MPB", pengaturan: PENGATURAN, benih: 7, dibuatPada: DIBUAT }, PETA_KAMPUNG, tempatkanRuang(7, TITIK_PER_ZONA, MASUK_VARIASI, 1));
}
function masuk(k: KeadaanRuang, sid: string) {
  sambunganMasuk(k, sid, DIBUAT + 100);
  nomor++;
  const token = `b${nomor}`.padEnd(43, "A");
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
/** id milik pemain untuk id asli. */
const idPemain = (t: Pesan<"kejadian_terbuka">, isi: IsiKejadian, asli: string) => t.opsi1[t.opsi1.findIndex((o) => o.teks === isi.langkah1.opsi!.find((x) => x.id === asli)!.teks)].id;

describe("server: urutan, kunci, Petunjuk, hasil (P-39 sampai P-43; AC-6, AC-9)", () => {
  const kjB = { kode: "K-903", versiId: "v", isi: BEBERAPA, rujukan: ["R"], titik: [] };
  const kjK = { kode: "K-904", versiId: "v", isi: KELOMPOK, rujukan: ["R"], titik: [] };

  it("urutan diacak seperti Pilih satu; id 4 pilihan sama dengan Pilih satu", () => {
    for (const p of ["p1", "p2", "p3"]) expect(urutanPilihan(7, p, "K-903", "beberapa")).toEqual(urutanPilihan(7, p, "K-903"));
    expect(new Set(["p1", "p2", "p3", "p4", "p5"].map((p) => urutanPilihan(7, p, "K-904", "kelompok").urutan1.join())).size).toBeGreaterThan(1);
  });

  it("isian kunci harus cocok dengan bentuk, memakai id milik pemain, tanpa id ganda, dan opsiId = id pertama", () => {
    const j = jawabanBaru(7, "p1", "K-903", 100, BEBERAPA);
    const id = (asli: string) => j.id1[j.urutan1.indexOf(BEBERAPA.langkah1.opsi!.findIndex((o) => o.id === asli))];
    expect(jawabanKunci1(kjB, j, { opsiId: id("1b"), pilihanIds: [id("1b"), id("1a")] })).toBe("1a,1b");
    expect(jawabanKunci1(kjB, j, { opsiId: id("1a"), pilihanIds: [id("1b"), id("1a")] })).toBeNull();
    expect(jawabanKunci1(kjB, j, { opsiId: id("1a"), pilihanIds: [id("1a"), id("1a")] })).toBeNull();
    expect(jawabanKunci1(kjB, j, { opsiId: id("1a"), pilihanIds: [id("1a"), "zzzzzzzz"] })).toBeNull();
    expect(jawabanKunci1(kjB, j, { opsiId: id("1a") })).toBeNull();
    expect(jawabanKunci1(kjB, j, { opsiId: id("1a"), pilihanIds: [id("1a")], kelompokIsi: j.id1.map((x) => ({ id: x, k: 0 as const })) })).toBeNull();
    const b = kunciLangkah1(kjB, j, { opsiId: id("1a"), pilihanIds: [id("1a"), id("1c")] }, 200)!;
    expect(b).toMatchObject({ langkah1Opsi: "1a,1c", langkah1Benar: false, poin: 0 });
    expect(kunciLangkah1(kjB, j, { opsiId: id("1a"), pilihanIds: [id("1a")] }, 200)).toMatchObject({ poin: 20, langkah1Benar: false });
    const h = pesanHasil1(kjB, kunciLangkah1(kjB, j, { opsiId: id("1a"), pilihanIds: [id("1a"), id("1b")] }, 200)!);
    expect(h).toMatchObject({ bentuk: "beberapa", benar: true, poin: 40, opsiBenar: j.id1[0] });
    expect(h.rincian1?.map((r) => r.id)).toEqual(j.id1.slice(0, 4));
    expect(h).not.toHaveProperty("umpanBalikBenar");
    // Pilih satu tidak menerima isian baru.
    const js = jawabanBaru(7, "p1", "K-03", 100);
    const kjS = { kode: "K-03", versiId: "v", isi: bank.kejadian.find((x) => x.kode === "K-03")!, rujukan: ["R"], titik: [] };
    expect(kunciLangkah1(kjS, js, { opsiId: js.id1[0], pilihanIds: [js.id1[0]] }, 200)).toBeNull();
  });

  it("Kelompokkan: keempat pernyataan wajib; butir dari Petunjuk diterapkan sebelum menilai", () => {
    const j = jawabanBaru(7, "p2", "K-904", 100, KELOMPOK);
    const isi = (k: number[]) => j.id1.slice(0, 4).map((id, p) => ({ id, k: k[p] as 0 | 1 }));
    expect(jawabanKunci1(kjK, j, { opsiId: j.id1[0], kelompokIsi: isi([0, 0, 0, 0]).slice(0, 3).concat(isi([0, 0, 0, 0])[0]) })).toBeNull();
    expect(jawabanKunci1(kjK, j, { opsiId: j.id1[1], kelompokIsi: isi([0, 0, 0, 0]) })).toBeNull();
    const semua0 = jawabanKunci1(kjK, j, { opsiId: j.id1[0], kelompokIsi: isi([0, 0, 0, 0]) });
    expect(semua0).toBe("1a:0,1b:0,1c:0,1d:0");
    expect(jawabanKunci1(kjK, j, { opsiId: j.id1[0], kelompokIsi: isi([0, 0, 0, 0]) }, "1b:1")).toBe("1a:0,1b:1,1c:0,1d:0");
    const terkunci = kunciLangkah1(kjK, j, { opsiId: j.id1[0], kelompokIsi: isi([0, 0, 0, 0]) }, 200, "1d:1")!;
    expect(terkunci).toMatchObject({ poin: 30, langkah1Benar: false });
    const h = pesanHasil1(kjK, terkunci);
    expect(h.rincian1?.find((r) => r.kamu !== r.tepat)).toBeDefined();
    expect(h.rincian1?.every((r) => ["0", "1"].includes(r.kamu))).toBe(true);
  });

  it("Petunjuk: Pilih beberapa mengirim jumlahBenar tanpa efek; Kelompokkan mengunci satu pernyataan acak berbenih (P-29, P-41)", () => {
    expect(pilihCoretan(7, "p1", "K-903", BEBERAPA)).toBe("");
    const tetap = ["p1", "p2", "p3", "p4", "p5"].map((p) => pilihCoretan(7, p, "K-904", KELOMPOK));
    for (const t of tetap) expect(KELOMPOK.langkah1.opsi!.map((o) => `${o.id}:${o.kelompok}`)).toContain(t);
    expect(pilihCoretan(7, "p1", "K-904", KELOMPOK)).toBe(tetap[0]);
    const j = jawabanBaru(7, "p1", "K-904", 100, KELOMPOK);
    const p = pesanPetunjuk(kjK, j, "1c:0")!;
    expect(p.tetap).toEqual({ id: j.id1[j.urutan1.indexOf(2)], nilai: 0 });
    expect(pesanPetunjuk(kjB, jawabanBaru(7, "p1", "K-903", 100, BEBERAPA), "")).toMatchObject({ jumlahBenar: 2 });
    expect(pesanPetunjuk(kjB, jawabanBaru(7, "p1", "K-903", 100, BEBERAPA), "")).not.toHaveProperty("opsiDicoret");
  });

  it("ruang: kejadian_terbuka dengan kelompok1, Petunjuk dikirim ulang, kunci dengan butir Petunjuk, hasil_1 dikirim ulang", () => {
    const k = ruangVariasi();
    const a = masuk(k, "s1");
    const m = mulai(k);
    const s = k.skill.get(a) ?? skillBaru();
    s.keadaan.muatan.petunjuk = 2;
    k.skill.set(a, s);
    const t = satu(buka(k, "s1", a, "K-904", m + 100), "s1", "kejadian_terbuka")!;
    expect(t).toMatchObject({ bentuk: "kelompok", kelompok1: ["Hak", "Kewajiban"] });
    const pet = satu(kirim(k, "s1", { v: V, t: "pakai_skill", skill: "petunjuk", kejadianId: "K-904" }, m + 200), "s1", "petunjuk")!;
    expect(pet.tetap).toBeDefined();
    kirim(k, "s1", { v: V, t: "tutup_dialog", kejadianId: "K-904" }, m + 300);
    expect(satu(buka(k, "s1", a, "K-904", m + 400), "s1", "petunjuk")).toEqual(pet);
    // Pemain mengirim kelompok yang salah untuk butir dari Petunjuk; server memakai nilai Petunjuk.
    const kelompokIsi = t.opsi1.map((o) => {
      const asli = KELOMPOK.langkah1.opsi!.find((x) => x.teks === o.teks)!;
      return { id: o.id, k: (o.id === pet.tetap!.id ? 1 - pet.tetap!.nilai : asli.kelompok) as 0 | 1 };
    });
    const h1 = satu(kirim(k, "s1", { v: V, t: "kunci_1", kejadianId: "K-904", opsiId: t.opsi1[0].id, kelompokIsi }, m + 500), "s1", "hasil_1")!;
    expect(h1).toMatchObject({ bentuk: "kelompok", benar: true, poin: 40 });
    kirim(k, "s1", { v: V, t: "tutup_dialog", kejadianId: "K-904" }, m + 600);
    expect(satu(buka(k, "s1", a, "K-904", m + 700), "s1", "hasil_1")).toEqual(h1);
  });

  it("rekap baris1 dan Sebagian benar; pembahasan menghitung pemilih (beberapa) dan pemain yang benar (kelompok) (P-36, P-37; AC-10, AC-11)", () => {
    const k = ruangVariasi();
    const pemain = ["s1", "s2", "s3"].map((sid) => ({ sid, id: masuk(k, sid) }));
    const m = mulai(k);
    const pilihan = [["1a", "1b"], ["1a"], ["1c"]];
    pemain.forEach(({ sid, id }, i) => {
      const t = satu(buka(k, sid, id, "K-903", m + 100 + i), sid, "kejadian_terbuka")!;
      const ids = t.opsi1.filter((o) => pilihan[i].some((a) => idPemain(t, BEBERAPA, a) === o.id)).map((o) => o.id);
      kirim(k, sid, { v: V, t: "kunci_1", kejadianId: "K-903", opsiId: ids[0], pilihanIds: ids }, m + 200 + i);
      kirim(k, sid, { v: V, t: "tutup_dialog", kejadianId: "K-903" }, m + 250 + i);
      const tk = satu(buka(k, sid, id, "K-904", m + 300 + i), sid, "kejadian_terbuka")!;
      const kelompokIsi = tk.opsi1.map((o) => ({ id: o.id, k: (i === 2 ? 0 : KELOMPOK.langkah1.opsi!.find((x) => x.teks === o.teks)!.kelompok) as 0 | 1 }));
      kirim(k, sid, { v: V, t: "kunci_1", kejadianId: "K-904", opsiId: tk.opsi1[0].id, kelompokIsi }, m + 400 + i);
    });
    const rekap = susunRekap(k.kejadian, k.jawaban.get(pemain[1].id));
    const r = rekap.find((b) => b.kejadianId === "K-903")!;
    expect(r).toMatchObject({ bentuk1: "beberapa", poin1: 20, benar1: false });
    expect(r.baris1).toHaveLength(4);
    expect(r.baris1?.filter((b) => b.kamu !== null).map((b) => b.teks)).toEqual([BEBERAPA.langkah1.opsi![0].teks]);
    const rk = susunRekap(k.kejadian, k.jawaban.get(pemain[2].id)).find((b) => b.kejadianId === "K-904")!;
    expect(rk).toMatchObject({ bentuk1: "kelompok", poin1: 20 });
    expect(rk.baris1?.filter((b) => !b.benar).every((b) => b.kamu === "Hak" && b.tepat === "Kewajiban")).toBe(true);
    const bahas = pesanDataPembahasan(k, k.kejadian.find((x) => x.kode === "K-903")!) as Extract<ReturnType<typeof pesanDataPembahasan>, { t: "data_pembahasan" }>;
    expect(bahas).toMatchObject({ bentuk1: "beberapa", menjawab1: 3, tepatSemua1: 1 });
    expect(bahas.opsi1.map((o) => o.jumlah)).toEqual([2, 1, 1, 0]);
    const bk = pesanDataPembahasan(k, k.kejadian.find((x) => x.kode === "K-904")!) as typeof bahas;
    expect(bk).toMatchObject({ bentuk1: "kelompok", menjawab1: 3, tepatSemua1: 2 });
    expect(bk.opsi1.map((o) => [o.jumlah, o.tepat])).toEqual([
      [3, "Hak"],
      [2, "Kewajiban"],
      [3, "Hak"],
      [2, "Kewajiban"],
    ]);
  });
});

describe("statistik, rincian, CSV, pratinjau, dan penyunting (P-35, P-50 sampai P-52, P-60 sampai P-62; AC-12 sampai AC-14)", () => {
  const versi = [
    { id: "v-b", kode: "K-903", nomor: 1, isi_json: JSON.stringify(BEBERAPA) },
    { id: "v-k", kode: "K-904", nomor: 1, isi_json: JSON.stringify(KELOMPOK) },
  ];
  it("statistik: persen pemilih, terlewat terbanyak, persen benar per butir, salah terbanyak, rata-rata poin", () => {
    const baris = [
      { jenis: 0, v: "v-b", o1: "1a,1b", o2: null, detik: null, n: 2, np: 0, pt: 0 },
      { jenis: 0, v: "v-b", o1: "1a,1c", o2: null, detik: null, n: 1, np: 0, pt: 0 },
      { jenis: 0, v: "v-k", o1: "1a:0,1b:1,1c:0,1d:1", o2: null, detik: null, n: 1, np: 0, pt: 0 },
      { jenis: 0, v: "v-k", o1: "1a:0,1b:0,1c:0,1d:1", o2: null, detik: null, n: 3, np: 0, pt: 0 },
    ];
    const hasil = susunStatistik(baris, versi);
    expect(skemaStatistik.safeParse({ cakupan: { ruang: 1, pemain: 4, jawaban: 7 }, kejadian: hasil, paket: [] }).success).toBe(true);
    const b = hasil.find((x) => x.kode === "K-903")!;
    expect(b.pilihan1.map((o) => o.n)).toEqual([3, 2, 1, 0]);
    expect(b).toMatchObject({ bentuk1: "beberapa", terlewatTerbanyak: "1b", keliruTerbanyak: "1c", benar1: 2 });
    expect(b.poin1Rata).toBeCloseTo((40 * 2 + 0) / 3, 1);
    const k = hasil.find((x) => x.kode === "K-904")!;
    expect(k.pilihan1.map((o) => [o.n, o.tepat])).toEqual([
      [4, "Hak"],
      [1, "Kewajiban"],
      [4, "Hak"],
      [4, "Kewajiban"],
    ]);
    expect(k).toMatchObject({ bentuk1: "kelompok", salahTerbanyak: "1b", keliruTerbanyak: null, benar1: 1, poin1Rata: 32.5 });
  });

  it("rincian dan CSV: huruf menurut urutan pemain; baris status; bentuk dan poin di dua kolom terakhir", () => {
    const baris = (v: string, o1: string, urutan: string[], poin: number) => ({
      peserta_id: "p1",
      kejadian_versi_id: v,
      urutan_opsi_json: JSON.stringify({ langkah1: urutan, langkah2: ["2a", "2b", "2c"] }),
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
    const rinci = rincianJawaban([baris("v-b", "1a,1c", ["1c", "1d", "1a", "1b"], 0), baris("v-k", "1a:0,1b:0,1c:0,1d:1", ["1b", "1a", "1d", "1c"], 30)], versi.map((v) => ({ ...v, jenis: "terbit" })));
    const rb = rinci.find((r) => r.kode === "K-903")!;
    expect(rb).toMatchObject({ huruf1: "A, C", pilihan1: `${BEBERAPA.langkah1.opsi![2]!.teks} · ${BEBERAPA.langkah1.opsi![0].teks}`, bentukL1: "beberapa", poinL1: 0 });
    expect(rb.baris1?.map((b) => b.teks)).toEqual(["1c", "1d", "1a", "1b"].map((id) => BEBERAPA.langkah1.opsi!.find((o) => o.id === id)!.teks));
    const rk = rinci.find((r) => r.kode === "K-904")!;
    expect(rk).toMatchObject({ huruf1: "A=Hak, B=Hak, C=Kewajiban, D=Hak", jawabanTepat1: "A=Kewajiban, B=Hak, C=Kewajiban, D=Hak", poinL1: 30, bentukL1: "kelompok" });
    const csv = csvJawaban({ labelKelas: "IX A", dibuatPada: Date.UTC(2026, 11, 13), durasiMenit: 15 }, [{ id: "p1", nama: "Pemain", nomorAbsen: null, dikeluarkan: false, peringkat: 1, skor: 30, selesai: 0, langkah1Dijawab: 2, langkah1Benar: 0, tepat: 0, kurang: 0, berisiko: 0, waktuSkorMs: 1, gabungPada: 0 }], rinci);
    const b = csv.slice(1).split("\r\n").map((x) => x.split(";"));
    expect(b.find((x) => x[4] === "K-903")?.slice(-2)).toEqual(["Pilih beberapa", "0"]);
    expect(b.find((x) => x[4] === "K-904")?.slice(-2)).toEqual(["Kelompokkan", "30"]);
  });

  it("pratinjau: kelompok1, Petunjuk tiruan, dan penilaian sama dengan server", () => {
    expect(terbukaPratinjau(KELOMPOK)).toMatchObject({ bentuk: "kelompok", kelompok1: ["Hak", "Kewajiban"] });
    expect(terbukaPratinjau(BEBERAPA)).not.toHaveProperty("kelompok1");
    expect(petunjukPratinjau(BEBERAPA)).toMatchObject({ jumlahBenar: 2 });
    expect(petunjukPratinjau(KELOMPOK)).toMatchObject({ tetap: { id: "1a", nilai: 0 } });
    const h = hasilLangkah1(BEBERAPA, { opsiId: "1a", pilihanIds: ["1a"] });
    expect(h).toMatchObject({ benar: false, poin: 20, opsiBenar: "1a" });
    expect(h.rincian1).toHaveLength(4);
    expect(hasilLangkah1(KELOMPOK, { opsiId: "1a", kelompokIsi: KELOMPOK.langkah1.opsi!.map((o) => ({ id: o.id, k: o.kelompok as 0 | 1 })) })).toMatchObject({ benar: true, poin: 40 });
  });

  it("penyunting: pindah ke Kelompokkan mengisi label bawaan dan kelompok 0; kembali ke Pilih satu memakai benar; label yang diubah perlu konfirmasi", () => {
    const satuIsi = bank.kejadian.find((x) => x.kode === "K-03")!;
    const kel = ubahBentukIsi(satuIsi, "kelompok");
    expect(kel.langkah1).toMatchObject({ bentuk: "kelompok", kelompok: ["Hak", "Kewajiban"] });
    expect(kel.langkah1.opsi!.every((o) => o.kelompok === 0 && !("benar" in o))).toBe(true);
    expect(kel.langkah1.opsi!.map((o) => o.teks)).toEqual(satuIsi.langkah1.opsi!.map((o) => o.teks));
    const balik = ubahBentukIsi(kel, "satu");
    expect(balik.langkah1).not.toHaveProperty("kelompok");
    expect(balik.langkah1.opsi!.every((o) => o.benar === false && !("kelompok" in o))).toBe(true);
    expect(isianHilang(kel, "beberapa")).toBe(false);
    expect(isianHilang({ ...kel, langkah1: { ...kel.langkah1, kelompok: ["Boleh", "Tidak boleh"] } } as IsiKejadian, "beberapa")).toBe(true);
    expect(ubahBentukIsi(KELOMPOK, "kelompok").langkah1).toEqual(KELOMPOK.langkah1);
    expect(ubahBentukIsi(satuIsi, "beberapa").langkah1.opsi!.map((o) => o.benar)).toEqual(satuIsi.langkah1.opsi!.map((o) => o.benar));
  });
});
