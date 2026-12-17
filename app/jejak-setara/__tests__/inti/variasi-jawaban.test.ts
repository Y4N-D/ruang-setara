// Uji unit JS-27a (spesifikasi JS-27, bagian "Rencana uji", Unit; AC-1 sampai AC-4, AC-6 sampai AC-8, AC-10 sampai AC-14):
// bentuk Dua pilihan dan Pilih kalimat beserta jalur bersama bagian a: skema dan validasi, skor, protokol, tambahan
// protokol, keadaan dialog, inti ruang (urutan, kunci, Petunjuk, rekap, pembahasan), statistik, rincian dan CSV,
// pratinjau, dan penyunting konsol.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { bentukIsi, isianHilang, selaraskanKalimat, ubahBentukIsi } from "../../admin/bank/bentuk";
import { arahanPertama, bukaDialog, kunci, MASA_TUNGGU_DIALOG_MS, petunjukDipakai, pilih, pilihNomor, pilihanSatuKolom, tekanPetunjuk, terimaHasil1, terimaPetunjuk, tombolKaki } from "../../bersama/dialogKeadaan";
import { acakBerbenih } from "../../inti/acak";
import { langkah1Tepat, POIN, poinLangkah1 } from "../../inti/aturan";
import { hitungKalimat, pecahKalimat, periksaKejadian, type KodeTemuan } from "../../inti/konten/periksa";
import { bentukLangkah1, skemaIsiKejadian } from "../../inti/konten/skema";
import { PROTOKOL_VERSI, skemaServerPemain, type PesanServerPemain } from "../../inti/protokol";
import { skemaServerKelas } from "../../inti/protokol-kelas";
import { tambahanDiperlukan } from "../../inti/ruang";
import { skemaStatistik, susunStatistik } from "../../inti/statistik";
import type { IsiKejadian, PengaturanRuang } from "../../inti/tipe";
import { PROTOKOL_TAMBAHAN } from "../../inti/versi";
import { bacaPesanPratinjau, hasilLangkah1, pesanTerbuka as terbukaPratinjau, petunjukPratinjau } from "../../pemain/pratinjau";
import { csvJawaban, rincianJawaban } from "../../../../server/jejak-setara/src/ekspor/csv";
import {
  alarm,
  buatKeadaan,
  pesanDataPembahasan,
  sambunganMasuk,
  terimaHalo,
  terimaKelas,
  terimaPemain,
  type KeadaanRuang,
  type Keluaran,
} from "../../../../server/jejak-setara/src/ruang/inti-ruang";
import { barisJawabanD1, hitungSkor, jawabanBaru, kunciLangkah1, kunciLangkah2, tempatkanRuang, urutanPilihan, type KejadianMasuk } from "../../../../server/jejak-setara/src/ruang/kejadian-ruang";
import { PETA_KAMPUNG, TITIK_PER_ZONA } from "../../../../server/jejak-setara/src/ruang/peta-kampung";
import { susunRekap } from "../../../../server/jejak-setara/src/ruang/rekap-ruang";
import { pilihCoretan, skillBaru } from "../../../../server/jejak-setara/src/ruang/skill-ruang";
import { bacaBankAwal, kunciAsetDisetujui } from "../konten/naskah-urai";
import { MASUK } from "../ruang/bankUji";

const V = PROTOKOL_VERSI;
type Pesan<T extends PesanServerPemain["t"]> = Extract<PesanServerPemain, { t: T }>;
const { bank } = bacaBankAwal();
const konteks = { rujukan: new Set(bank.rujukan.map((r) => r.id)), kunciAset: kunciAsetDisetujui() };
/** Kejadian uji P-70 (K-901 Dua pilihan, K-902 Pilih kalimat). */
const UJI = (JSON.parse(readFileSync(new URL("../../../../e2e/jejak-setara/data/kejadian-variasi.json", import.meta.url), "utf8")) as { kejadian: IsiKejadian[] }).kejadian;
const DUA = UJI.find((k) => k.langkah1.bentuk === "dua")!;
const KALIMAT = UJI.find((k) => k.langkah1.bentuk === "kalimat")!;
const SATU = bank.kejadian.find((k) => k.kode === "K-03")!;
const salin = (isi: IsiKejadian, f: (k: Record<string, unknown> & { langkah1: Record<string, unknown> & { opsi: Record<string, unknown>[] } }) => void): unknown => {
  const k = structuredClone(isi) as unknown as Record<string, unknown> & { langkah1: Record<string, unknown> & { opsi: Record<string, unknown>[] } };
  f(k);
  return k;
};
const kode = (isi: unknown) => periksaKejadian(isi, konteks).map((t) => t.kode);

describe("isi dan validasi per bentuk (P-1 sampai P-4, P-10 sampai P-12; AC-1, AC-2)", () => {
  it("kejadian uji Dua pilihan dan Pilih kalimat lolos tanpa temuan; skema mengembalikan data yang sama persis", () => {
    for (const isi of [DUA, KALIMAT]) {
      expect(periksaKejadian(isi, konteks), isi.kode).toEqual([]);
      expect(skemaIsiKejadian.parse(isi)).toEqual(isi);
    }
    expect(bentukLangkah1(DUA)).toBe("dua");
    expect(bentukLangkah1(KALIMAT)).toBe("kalimat");
  });

  it("Pilih satu tanpa isian bentuk: semua kejadian bank tetap sah dan bentuknya satu; nilai satu tidak boleh ditulis", () => {
    for (const k of bank.kejadian) {
      expect(bentukLangkah1(k)).toBe("satu");
      expect(k.langkah1).not.toHaveProperty("bentuk");
    }
    expect(kode(salin(SATU, (k) => (k.langkah1.bentuk = "satu")))).toContain("NILAI");
  });

  it("JS-27d: Susun kata tanpa kepingan dan susunan ditolak (BENTUK), dengan opsi sebagai kolom asing", () => {
    expect(kode(salin(SATU, (k) => (k.langkah1.bentuk = "susun")))).toEqual(expect.arrayContaining(["BENTUK", "KOLOM_ASING"]));
    expect(kode(salin(SATU, (k) => (k.langkah1.bentuk = "pilih")))).toContain("NILAI");
  });

  const CACAT: [KodeTemuan, string, unknown][] = [
    ["BENTUK_JUMLAH", "Dua pilihan dengan tiga pilihan", salin(DUA, (k) => k.langkah1.opsi.push({ id: "1c", teks: "Mungkin", benar: false, umpanBalik: "Tidak ada." }))],
    ["BENTUK_JUMLAH", "Pilih satu dengan dua pilihan", salin(SATU, (k) => k.langkah1.opsi.splice(2))],
    ["BENTUK_JUMLAH", "Pilih kalimat dengan dua pilihan", salin(KALIMAT, (k) => k.langkah1.opsi.pop())],
    ["OPSI_BENAR", "Dua pilihan dengan dua jawaban benar", salin(DUA, (k) => k.langkah1.opsi.forEach((o) => (o.benar = true)))],
    ["OPSI_BENAR", "Pilih kalimat tanpa jawaban benar", salin(KALIMAT, (k) => k.langkah1.opsi.forEach((o) => (o.benar = false)))],
    ["OPSI_ID", "Dua pilihan dengan id terbalik", salin(DUA, (k) => ((k.langkah1.opsi[0].id = "1b"), (k.langkah1.opsi[1].id = "1a")))],
    ["OPSI_ID", "Dua pilihan dengan id 1a dan 1c", salin(DUA, (k) => (k.langkah1.opsi[1].id = "1c"))],
    ["OPSI_KEMBAR", "Dua pilihan berteks sama", salin(DUA, (k) => (k.langkah1.opsi[1].teks = "Benar"))],
    ["TEKS_PANJANG", "teks Dua pilihan 91 karakter", salin(DUA, (k) => (k.langkah1.opsi[0].teks = "x".repeat(91)))],
    ["TEKS_PANJANG", "teks Pilih satu 91 karakter", salin(SATU, (k) => (k.langkah1.opsi[0].teks = "x".repeat(91)))],
    ["TEKS_PANJANG", "teks Pilih kalimat 161 karakter", salin(KALIMAT, (k) => (k.langkah1.opsi[0].teks = "x".repeat(161)))],
    ["KALIMAT_TIDAK_COCOK", "situasi dua kalimat", salin(KALIMAT, (k) => (k.situasi = "Ibu pergi ke puskesmas. Nara menjaga Gita di rumah."))],
    ["KALIMAT_TIDAK_COCOK", "teks pilihan berbeda dari kalimat situasi", salin(KALIMAT, (k) => (k.langkah1.opsi[2].teks = "Teman itu pergi sendiri."))],
    ["KALIMAT_TIDAK_COCOK", "kalimat situasi tertukar urutannya", salin(KALIMAT, (k) => k.langkah1.opsi.reverse().forEach((o, i) => (o.id = `1${"abc"[i]}`)))],
    ["PETUNJUK_MENYALIN", "petunjuk menyalin kalimat benar Pilih kalimat", salin(KALIMAT, (k) => (k.langkah1.petunjuk = String(k.langkah1.opsi[0].teks).slice(0, 40)))],
  ];

  for (const [harap, uraian, isi] of CACAT) {
    it(`${harap}: ${uraian}`, () => {
      expect(kode(isi)).toContain(harap);
    });
  }

  it("teks Pilih kalimat 160 karakter tetap sah menurut skema; teks Dua pilihan 90 karakter sah", () => {
    expect(kode(salin(DUA, (k) => (k.langkah1.opsi[0].teks = "x".repeat(90))))).not.toContain("TEKS_PANJANG");
    const panjang = salin(KALIMAT, (k) => (k.langkah1.opsi[0].teks = "x".repeat(160)));
    expect(periksaKejadian(panjang, konteks).filter((t) => t.kode === "TEKS_PANJANG")).toEqual([]);
  });

  it("temuan Pilih kalimat dan jumlah per bentuk diletakkan di langkah1.opsi (bagian Langkah 1 penyunting)", () => {
    const t = periksaKejadian(salin(KALIMAT, (k) => (k.situasi = "Satu kalimat saja.")), konteks).find((x) => x.kode === "KALIMAT_TIDAK_COCOK");
    expect(t?.letak).toBe("K-902/langkah1.opsi");
    expect(periksaKejadian(salin(DUA, (k) => k.langkah1.opsi.pop()), konteks).find((x) => x.kode === "BENTUK_JUMLAH")?.letak).toBe("K-901/langkah1.opsi");
  });

  it("pecahKalimat memotong sesudah tanda titik, seru, dan tanya, termasuk tanda kutip penutup, dengan pola hitungKalimat", () => {
    expect(pecahKalimat("Ibu pergi. “Ayo ikut, Gita bisa ditinggal sebentar,” katanya. Benarkah?")).toEqual(["Ibu pergi.", "“Ayo ikut, Gita bisa ditinggal sebentar,” katanya.", "Benarkah?"]);
    expect(pecahKalimat("Awas!” teriaknya. “Ada motor!” Ia berhenti.")).toEqual(["Awas!”", "teriaknya.", "“Ada motor!”", "Ia berhenti."]);
    expect(pecahKalimat("Apa kabar?? Baik!! Sisa tanpa titik")).toEqual(["Apa kabar??", "Baik!!", "Sisa tanpa titik"]);
    expect(pecahKalimat("  ")).toEqual([]);
    for (const k of bank.kejadian) expect(pecahKalimat(k.situasi).length, k.kode).toBe(hitungKalimat(k.situasi));
    expect(pecahKalimat(KALIMAT.situasi)).toEqual((KALIMAT.langkah1.opsi as readonly { teks: string }[]).map((o) => o.teks));
  });
});

describe("skor (P-13, P-14; AC-3)", () => {
  it("Dua pilihan dan Pilih kalimat: 40 bila pilihan benar, selain itu 0; Langkah 1 benar hanya pada 40", () => {
    expect(poinLangkah1(DUA.langkah1, "1b")).toBe(40);
    expect(poinLangkah1(DUA.langkah1, "1a")).toBe(0);
    expect(poinLangkah1(KALIMAT.langkah1, "1a")).toBe(40);
    expect(poinLangkah1(KALIMAT.langkah1, "1c")).toBe(0);
    expect(poinLangkah1(KALIMAT.langkah1, "1d")).toBe(0);
    expect(poinLangkah1(SATU.langkah1, SATU.langkah1.opsi!.find((o) => o.benar)!.id)).toBe(POIN.langkah1Benar);
    expect([0, 10, 39, 40].map(langkah1Tepat)).toEqual([false, false, false, true]);
  });
});

describe("protokol dan tambahan (bagian Data, protokol; P-44; AC-8)", () => {
  const terbuka = (lain: Record<string, unknown>) => ({
    v: V,
    t: "kejadian_terbuka",
    kejadianId: "K-901",
    judul: "Judul",
    situasi: "Situasi.",
    setTokoh: [],
    pertanyaan1: "Pertanyaan?",
    opsi1: [
      { id: "aaaaaaaa", teks: "A" },
      { id: "bbbbbbbb", teks: "B" },
      { id: "cccccccc", teks: "C" },
      { id: "dddddddd", teks: "D" },
    ],
    langkah: 1,
    ...lain,
  });
  const sah = (p: unknown) => skemaServerPemain.safeParse(p).success;
  const dua = [
    { id: "aaaaaaaa", teks: "Benar" },
    { id: "bbbbbbbb", teks: "Salah" },
  ];

  it("kejadian_terbuka: Pilih satu tetap tepat 4 pilihan; bentuk baru dengan jumlah dan panjang menurut bentuknya", () => {
    expect(sah(terbuka({}))).toBe(true);
    expect(sah(terbuka({ opsi1: dua }))).toBe(false); // tanpa bentuk: tepat 4
    expect(sah(terbuka({ bentuk: "dua", opsi1: dua }))).toBe(true);
    expect(sah(terbuka({ bentuk: "dua" }))).toBe(false);
    expect(sah(terbuka({ bentuk: "kalimat", opsi1: [...dua, { id: "cccccccc", teks: "x".repeat(160) }] }))).toBe(true);
    expect(sah(terbuka({ bentuk: "kalimat", opsi1: [...dua, { id: "cccccccc", teks: "x".repeat(161) }] }))).toBe(false);
    expect(sah(terbuka({ bentuk: "dua", opsi1: [dua[0], { id: "bbbbbbbb", teks: "x".repeat(91) }] }))).toBe(false);
    expect(sah(terbuka({ opsi1: [{ id: "aaaaaaaa", teks: "x".repeat(91) }, ...terbuka({}).opsi1.slice(1)] }))).toBe(false);
    expect(sah(terbuka({ bentuk: "susun" }))).toBe(true); // JS-27d: 4 kepingan
    expect(sah(terbuka({ bentuk: "susun", opsi1: dua }))).toBe(false);
    expect(sah(terbuka({ bentuk: undefined, opsi1: [...terbuka({}).opsi1, { id: "eeeeeeee", teks: "E" }] }))).toBe(false);
  });

  it("petunjuk tanpa opsiDicoret, hasil_1 dengan bentuk, dan rekap dengan bentuk1 dan poin1 lolos; poin1 lebih dari 40 ditolak", () => {
    expect(sah({ v: V, t: "petunjuk", kejadianId: "K-901", kalimat: "Ingat." })).toBe(true);
    const h1 = { v: V, t: "hasil_1", bentuk: "dua", benar: true, opsiBenar: "aaaaaaaa", umpanBalik: "Tepat.", poin: 40, pertanyaan2: "Lalu?", opsi2: [{ id: "x1", teks: "a" }, { id: "x2", teks: "b" }, { id: "x3", teks: "c" }] };
    expect(sah(h1)).toBe(true);
    expect(sah({ ...h1, bentuk: "satu" })).toBe(false);
    const butir = { kejadianId: "K-902", judul: "J", pilihan1: "x".repeat(160), benar1: true, opsiBenar1: "x".repeat(160), bentuk1: "kalimat", poin1: 40, pilihan2: null, tingkat2: null, opsiTepat2: ["t"], poin: 40, rujukan: ["R"] };
    const selesai = { v: V, t: "selesai", skor: 40, peringkat: 1, jumlahPemain: 1, rekap: [butir] };
    expect(sah(selesai)).toBe(true);
    expect(sah({ ...selesai, rekap: [{ ...butir, poin1: 41 }] })).toBe(false);
  });

  it("data_pembahasan: 2 sampai 4 pilihan; bentuk1, menjawab1, dan tepatSemua1 pilihan", () => {
    const opsi = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `1${"abcd"[i]}`, teks: `T${i}`, benar: i === 0, jumlah: 1 }));
    const bahas = (lain: Record<string, unknown>) => ({
      v: V,
      t: "data_pembahasan",
      kejadianId: "K-901",
      judul: "J",
      situasi: "S.",
      pertanyaan1: "P?",
      opsi1: opsi(4),
      pertanyaan2: "Q?",
      opsi2: [0, 1, 2].map((i) => ({ id: `2${"abc"[i]}`, teks: "t", tingkat: "tepat", terjadi: "x", jumlah: 0 })),
      kartu: { hak: "h", kewajiban: "k", rujukan: ["r"] },
      ...lain,
    });
    const sahKelas = (p: unknown) => skemaServerKelas.safeParse(p).success;
    expect(sahKelas(bahas({}))).toBe(true);
    expect(sahKelas(bahas({ bentuk1: "dua", opsi1: opsi(2), menjawab1: 3, tepatSemua1: 2 }))).toBe(true);
    expect(sahKelas(bahas({ opsi1: opsi(1) }))).toBe(false);
  });

  it("PROTOKOL_TAMBAHAN 3 sejak JS-28; ruang dengan bentuk baru memerlukan 2, ruang 5 menit Pilih satu 1, lainnya 0", () => {
    expect(PROTOKOL_TAMBAHAN).toBe(3);
    const satu = [{ isi: SATU }];
    expect(tambahanDiperlukan({ durasiMenit: 15, kejadian: satu })).toBe(0);
    expect(tambahanDiperlukan({ durasiMenit: 5, kejadian: satu })).toBe(1);
    expect(tambahanDiperlukan({ durasiMenit: 15, kejadian: [...satu, { isi: DUA }] })).toBe(2);
    expect(tambahanDiperlukan({ durasiMenit: 5, kejadian: [{ isi: KALIMAT }] })).toBe(2);
    expect(tambahanDiperlukan(5)).toBe(1);
    // JS-28 (P-38): ruang latihan memerlukan 3; tanda latihan false tidak mengubah aturan ruang kelas.
    expect(tambahanDiperlukan({ durasiMenit: 10, kejadian: satu, latihan: true })).toBe(3);
    expect(tambahanDiperlukan({ durasiMenit: 5, kejadian: satu, latihan: false })).toBe(1);
  });
});

describe("keadaan dialog (P-20 sampai P-23, P-29; AC-4, AC-7)", () => {
  const T = 10_000;
  const lewat = T + MASA_TUNGGU_DIALOG_MS;
  const terbukaDua: Pesan<"kejadian_terbuka"> = {
    v: V,
    t: "kejadian_terbuka",
    kejadianId: "K-901",
    judul: "Musik saat ibadah",
    situasi: "Situasi.",
    setTokoh: [],
    pertanyaan1: "Pernyataan.",
    bentuk: "dua",
    opsi1: [
      { id: "aaaaaaaa", teks: "Benar" },
      { id: "bbbbbbbb", teks: "Salah" },
    ],
    langkah: 1,
  };
  const terbukaKalimat: Pesan<"kejadian_terbuka"> = {
    ...terbukaDua,
    kejadianId: "K-902",
    bentuk: "kalimat",
    opsi1: [
      { id: "aaaaaaaa", teks: "Satu." },
      { id: "bbbbbbbb", teks: "Dua." },
      { id: "cccccccc", teks: "Tiga." },
    ],
  };
  const terbukaSatu: Pesan<"kejadian_terbuka"> = { ...terbukaDua, bentuk: undefined, opsi1: [...terbukaKalimat.opsi1, { id: "dddddddd", teks: "Empat." }] };
  delete (terbukaSatu as { bentuk?: unknown }).bentuk;

  it("bentuk dan arahan hanya untuk bentuk baru; Pilih satu tanpa isian tambahan", () => {
    const d = bukaDialog(terbukaDua, 1, false, T, 1, true);
    expect(d.bentuk).toBe("dua");
    expect(d.arahan).toBe(true);
    expect(bukaDialog(terbukaKalimat, 1, false, T, 1).arahan).toBe(false);
    const satu = bukaDialog(terbukaSatu, 1, false, T, 1, true);
    expect(satu).not.toHaveProperty("bentuk");
    expect(satu).not.toHaveProperty("arahan");
    expect(pilihanSatuKolom(bukaDialog(terbukaKalimat, 1, false, T))).toBe(true);
    expect(pilihanSatuKolom(d)).toBe(false);
  });

  it("arahan tampil sekali per bentuk per ronde (D-2 a), tidak untuk Pilih satu", () => {
    const dilihat = new Set<string>();
    expect([arahanPertama(dilihat, "dua"), arahanPertama(dilihat, "dua"), arahanPertama(dilihat, "kalimat"), arahanPertama(dilihat, undefined)]).toEqual([true, false, true, false]);
    dilihat.clear();
    expect(arahanPertama(dilihat, "kalimat")).toBe(true);
  });

  it("memilih, angka 1–2 dan 1–3, mengunci, dan umpan balik sama dengan Pilih satu", () => {
    const d = bukaDialog(terbukaDua, 1, false, T, null);
    expect(pilihNomor(d, 3, lewat)).toBe(d);
    const dipilih = pilihNomor(d, 2, lewat);
    expect(dipilih.pilihan1).toBe("bbbbbbbb");
    const k = kunci(dipilih, lewat);
    expect(k.pesan).toEqual({ t: "kunci_1", kejadianId: "K-901", opsiId: "bbbbbbbb" });
    const h = terimaHasil1(k.d, { bentuk: "dua", benar: true, opsiBenar: "bbbbbbbb", umpanBalik: "Tepat.", poin: 40, pertanyaan2: "Lalu?", opsi2: [] }, lewat + 10);
    expect(h.tampilan).toBe("umpan");
    expect(pilihNomor(bukaDialog(terbukaKalimat, 1, false, T, null), 3, lewat).pilihan1).toBe("cccccccc");
    expect(pilihNomor(bukaDialog(terbukaKalimat, 1, false, T, null), 4, lewat).pilihan1).toBeNull();
  });

  it("Petunjuk Dua pilihan: kalimat saja tanpa coretan; tombol menjadi dipakai dan tidak bisa ditekan lagi", () => {
    const d = pilih(bukaDialog(terbukaDua, 1, false, T, 2), "aaaaaaaa", lewat);
    const tunggu = tekanPetunjuk(d, lewat)!;
    const baru = terimaPetunjuk(tunggu, { kejadianId: "K-901", kalimat: "Ingat." });
    expect(baru.petunjuk).toEqual({ muatan: 2, menunggu: 0, kalimat: "Ingat.", dicoret: null });
    expect(baru.pilihan1).toBe("aaaaaaaa");
    expect(petunjukDipakai(baru)).toBe(true);
    expect(tekanPetunjuk(baru, lewat + 5000)).toBeNull();
    expect(tombolKaki(baru).find((b) => b.aksi === "petunjuk")?.aktif).toBe(false);
    // Pilih satu dan Pilih kalimat tidak menerima petunjuk tanpa coretan.
    expect(terimaPetunjuk(bukaDialog(terbukaKalimat, 1, false, T, 2), { kejadianId: "K-902", kalimat: "Ingat." }).petunjuk?.kalimat).toBeNull();
    expect(terimaPetunjuk(bukaDialog(terbukaSatu, 1, false, T, 2), { kejadianId: "K-901", kalimat: "Ingat." }).petunjuk?.kalimat).toBeNull();
  });

  it("Petunjuk Pilih kalimat mencoret satu kalimat dan melepasnya bila sedang terpilih", () => {
    const d = pilih(bukaDialog(terbukaKalimat, 1, false, T, 1), "bbbbbbbb", lewat);
    const baru = terimaPetunjuk(d, { kejadianId: "K-902", kalimat: "Ingat.", opsiDicoret: "bbbbbbbb" });
    expect(baru.petunjuk?.dicoret).toBe("bbbbbbbb");
    expect(baru.pilihan1).toBeNull();
    expect(pilih(baru, "bbbbbbbb", lewat + 100).pilihan1).toBeNull();
  });
});

// ---------------------------------------------------------------------------------------------
// Inti ruang

const PENGATURAN: PengaturanRuang = { durasiMenit: 15, batasPemain: 40, batasTerlambatMenit: 5, skillAktif: ["lari", "kompas", "petunjuk"], modeNomorAbsen: false, modeNama: "daftar", uji: true };
const DIBUAT = 1_000_000;
/** Paket inti dengan K-01 diganti Dua pilihan (K-901) dan K-02 diganti Pilih kalimat (K-902), di zona yang sama. */
const MASUK_VARIASI: KejadianMasuk[] = MASUK.map((m) => {
  const ganti = m.kode === "K-01" ? DUA : m.kode === "K-02" ? KALIMAT : null;
  if (!ganti) return m;
  return { kode: ganti.kode, versiId: `versi-${ganti.kode}`, isi: { ...ganti, zona: m.isi.zona }, rujukan: ganti.kartu.rujukan.map(() => "Rujukan uji") };
});
const acak = acakBerbenih(11);
let nomor = 0;

function semuaSah(o: Keluaran): Keluaran {
  for (const { pesan } of o.kirim) expect(skemaServerPemain.safeParse(pesan).success, JSON.stringify(pesan)).toBe(true);
  for (const pesan of o.kelas) expect(skemaServerKelas.safeParse(pesan).success, JSON.stringify(pesan)).toBe(true);
  return o;
}
const ke = (o: Keluaran, sid: string) => o.kirim.filter((x) => x.sambunganId === sid).map((x) => x.pesan);
const satu = <T extends PesanServerPemain["t"]>(o: Keluaran, sid: string, t: T) => ke(o, sid).find((p) => p.t === t) as Pesan<T> | undefined;

function ruangVariasi(): KeadaanRuang {
  return buatKeadaan({ ruangId: "r-27", kode: "K7MPA", pengaturan: PENGATURAN, benih: 7, dibuatPada: DIBUAT }, PETA_KAMPUNG, tempatkanRuang(7, TITIK_PER_ZONA, MASUK_VARIASI, 1));
}
function masuk(k: KeadaanRuang, sid: string) {
  sambunganMasuk(k, sid, DIBUAT + 100);
  nomor++;
  const token = `v${nomor}`.padEnd(43, "A");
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

describe("server: urutan, id, dan kunci (P-39 sampai P-42; AC-9)", () => {
  it("Dua pilihan dan Pilih kalimat tidak diacak; id Langkah 1 adalah id pertama Pilih satu; Pilih satu sama dengan v1.2", () => {
    for (const pemain of ["p1", "p2", "p3"]) {
      const s = urutanPilihan(7, pemain, "K-901");
      const d = urutanPilihan(7, pemain, "K-901", "dua");
      const c = urutanPilihan(7, pemain, "K-901", "kalimat");
      expect(d.urutan1).toEqual([0, 1]);
      expect(c.urutan1).toEqual([0, 1, 2]);
      expect(d.id1).toEqual(s.id1.slice(0, 2));
      expect(c.id1).toEqual(s.id1.slice(0, 3));
      expect(d.id2).toEqual(s.id2);
      expect(d.urutan2).toEqual(s.urutan2);
      expect(urutanPilihan(7, pemain, "K-901", "satu")).toEqual(s);
    }
    expect(jawabanBaru(7, "p1", "K-03", 5, SATU)).toEqual(jawabanBaru(7, "p1", "K-03", 5));
  });

  it("kunci, poin, Langkah 2 memakai poin tersimpan, waktu skor, dan baris D1", () => {
    const kj = { kode: "K-902", versiId: "v", isi: KALIMAT, rujukan: ["R"], titik: [] };
    const j = jawabanBaru(7, "p1", "K-902", 100, KALIMAT);
    expect(kunciLangkah1(kj, j, "salah", 200)).toBeNull();
    const benar = kunciLangkah1(kj, j, j.id1[0], 200)!;
    expect(benar).toMatchObject({ status: "langkah2", langkah1Opsi: "1a", langkah1Benar: true, poin: 40 });
    const keliru = kunciLangkah1(kj, j, j.id1[2], 200)!;
    expect(keliru).toMatchObject({ langkah1Opsi: "1c", langkah1Benar: false, poin: 0 });
    const tingkat = KALIMAT.langkah2.opsi.findIndex((o) => o.tingkat === "kurang");
    const selesai = kunciLangkah2(kj, benar, benar.id2[benar.urutan2.indexOf(tingkat)], 300)!;
    expect(selesai.poin).toBe(40 + POIN.kurang);
    const skor = hitungSkor([selesai, kunciLangkah2(kj, { ...keliru, pemainId: "x" }, keliru.id2[0], 400)!], (t) => t);
    expect(skor.langkah1Benar).toBe(1);
    expect(skor.waktuSkorMs).toBe(300);
    expect(JSON.parse(barisJawabanD1("r", kj, selesai).urutanOpsiJson).langkah1).toEqual(["1a", "1b", "1c"]);
  });

  it("ruang: kejadian_terbuka berbentuk, kunci_1 dengan id dari luar dua pilihan diabaikan, hasil_1 berbentuk dan dikirim ulang", () => {
    const k = ruangVariasi();
    const a = masuk(k, "s1");
    const m = mulai(k);
    const o = buka(k, "s1", a, "K-901", m + 100);
    const t = satu(o, "s1", "kejadian_terbuka")!;
    expect(t.bentuk).toBe("dua");
    expect(t.opsi1.map((x) => x.teks)).toEqual(["Benar", "Salah"]);
    const ids = urutanPilihan(7, a, "K-901");
    expect(t.opsi1.map((x) => x.id)).toEqual(ids.id1.slice(0, 2));
    expect(ke(kirim(k, "s1", { v: V, t: "kunci_1", kejadianId: "K-901", opsiId: ids.id1[3] }, m + 200), "s1")).toEqual([]);
    const h1 = satu(kirim(k, "s1", { v: V, t: "kunci_1", kejadianId: "K-901", opsiId: t.opsi1[1].id }, m + 300), "s1", "hasil_1")!;
    expect(h1).toMatchObject({ bentuk: "dua", benar: true, opsiBenar: t.opsi1[1].id, poin: 40 });
    kirim(k, "s1", { v: V, t: "tutup_dialog", kejadianId: "K-901" }, m + 400);
    const ulang = buka(k, "s1", a, "K-901", m + 500);
    expect(ke(ulang, "s1").map((p) => p.t)).toEqual(["kejadian_terbuka", "hasil_1"]);
    expect(satu(ulang, "s1", "hasil_1")).toEqual(h1);
    // Pilih satu di ruang yang sama tetap tanpa isian bentuk.
    kirim(k, "s1", { v: V, t: "tutup_dialog", kejadianId: "K-901" }, m + 550);
    expect(satu(buka(k, "s1", a, "K-03", m + 600), "s1", "kejadian_terbuka")).not.toHaveProperty("bentuk");
  });

  it("Petunjuk: Dua pilihan tanpa coretan, Pilih kalimat mencoret kalimat keliru; dikirim ulang saat dialog dibuka lagi (P-29, P-33, P-43)", () => {
    expect(pilihCoretan(7, "p1", "K-901", DUA)).toBe("");
    for (const p of ["p1", "p2", "p3", "p4"]) expect(["1b", "1c"]).toContain(pilihCoretan(7, p, "K-902", KALIMAT));
    const k = ruangVariasi();
    const a = masuk(k, "s1");
    const m = mulai(k);
    const s = k.skill.get(a) ?? skillBaru();
    s.keadaan.muatan.petunjuk = 2;
    k.skill.set(a, s);
    buka(k, "s1", a, "K-901", m + 100);
    const o = kirim(k, "s1", { v: V, t: "pakai_skill", skill: "petunjuk", kejadianId: "K-901" }, m + 200);
    const pet = satu(o, "s1", "petunjuk")!;
    expect(pet).toEqual({ v: V, t: "petunjuk", kejadianId: "K-901", kalimat: DUA.langkah1.petunjuk });
    expect(o.simpan.find((x) => x.jenis === "petunjuk")).toMatchObject({ opsi: "" });
    kirim(k, "s1", { v: V, t: "tutup_dialog", kejadianId: "K-901" }, m + 300);
    expect(satu(buka(k, "s1", a, "K-901", m + 400), "s1", "petunjuk")).toEqual(pet);
    // Pilih kalimat.
    kirim(k, "s1", { v: V, t: "tutup_dialog", kejadianId: "K-901" }, m + 500);
    const t2 = satu(buka(k, "s1", a, "K-902", m + 600), "s1", "kejadian_terbuka")!;
    const pet2 = satu(kirim(k, "s1", { v: V, t: "pakai_skill", skill: "petunjuk", kejadianId: "K-902" }, m + 3000), "s1", "petunjuk")!;
    const coret = t2.opsi1.findIndex((x) => x.id === pet2.opsiDicoret);
    expect(coret).toBeGreaterThan(0); // kalimat pertama adalah jawaban benar
  });

  it("rekap memuat bentuk1 dan poin1 untuk bentuk baru saja; pembahasan memuat menjawab1 dan tepatSemua1 (P-36, P-37; AC-10, AC-11)", () => {
    const k = ruangVariasi();
    const pemain = ["s1", "s2", "s3"].map((sid) => ({ sid, id: masuk(k, sid) }));
    const m = mulai(k);
    pemain.forEach(({ sid, id }, i) => {
      const t = satu(buka(k, sid, id, "K-902", m + 100 + i), sid, "kejadian_terbuka")!;
      kirim(k, sid, { v: V, t: "kunci_1", kejadianId: "K-902", opsiId: t.opsi1[i === 2 ? 1 : 0].id }, m + 200 + i);
      kirim(k, sid, { v: V, t: "tutup_dialog", kejadianId: "K-902" }, m + 250 + i);
      const t3 = satu(buka(k, sid, id, "K-03", m + 300 + i), sid, "kejadian_terbuka")!;
      kirim(k, sid, { v: V, t: "kunci_1", kejadianId: "K-03", opsiId: t3.opsi1[0].id }, m + 400 + i);
    });
    const rekap = susunRekap(k.kejadian, k.jawaban.get(pemain[0].id));
    expect(rekap.find((b) => b.kejadianId === "K-902")).toMatchObject({ bentuk1: "kalimat", poin1: 40, benar1: true, pilihan1: KALIMAT.langkah1.opsi![0].teks });
    expect(rekap.find((b) => b.kejadianId === "K-03")).not.toHaveProperty("bentuk1");
    const bahas = pesanDataPembahasan(k, k.kejadian.find((x) => x.kode === "K-902")!) as Extract<ReturnType<typeof pesanDataPembahasan>, { t: "data_pembahasan" }>;
    expect(skemaServerKelas.safeParse(bahas).success).toBe(true);
    expect(bahas).toMatchObject({ bentuk1: "kalimat", menjawab1: 3, tepatSemua1: 2 });
    expect(bahas.opsi1.map((o) => o.jumlah)).toEqual([2, 1, 0]);
    expect(pesanDataPembahasan(k, k.kejadian.find((x) => x.kode === "K-03")!)).not.toHaveProperty("bentuk1");
  });
});

// ---------------------------------------------------------------------------------------------
// Statistik, rincian, CSV, pratinjau, dan penyunting

describe("statistik, rincian, dan CSV (P-50 sampai P-52; AC-12, AC-13)", () => {
  const versi = [
    { id: "v-dua", kode: "K-901", nomor: 1, isi_json: JSON.stringify(DUA) },
    { id: "v-satu", kode: "K-03", nomor: 2, isi_json: JSON.stringify(SATU) },
  ];
  const benarSatu = SATU.langkah1.opsi!.find((o) => o.benar)!.id;

  it("statistik Dua pilihan: dua pilihan, bentuk1, rata-rata poin Langkah 1, keliru terbanyak; Pilih satu tanpa isian baru", () => {
    const baris = [
      { jenis: 0, v: "v-dua", o1: "1b", o2: "2b", detik: null, n: 3, np: 3, pt: 1 },
      { jenis: 0, v: "v-dua", o1: "1a", o2: "2a", detik: null, n: 1, np: 1, pt: 0 },
      { jenis: 0, v: "v-satu", o1: benarSatu, o2: null, detik: null, n: 2, np: 0, pt: 0 },
    ];
    const hasil = susunStatistik(baris, versi);
    expect(skemaStatistik.safeParse({ cakupan: { ruang: 1, pemain: 4, jawaban: 6 }, kejadian: hasil, paket: [] }).success).toBe(true);
    const dua = hasil.find((x) => x.kode === "K-901")!;
    expect(dua.pilihan1.map((o) => o.n)).toEqual([1, 3]);
    expect(dua).toMatchObject({ bentuk1: "dua", poin1Rata: 30, benar1: 3, ketepatan1: 75, keliruTerbanyak: "1a" });
    const s = hasil.find((x) => x.kode === "K-03")!;
    expect(s).not.toHaveProperty("bentuk1");
    expect(s).not.toHaveProperty("poin1Rata");
  });

  it("rincian dan CSV jawaban: dua kolom terakhir Langkah 1: bentuk dan Langkah 1: poin; huruf sesuai urutan tetap", () => {
    const baris = (peserta: string, v: string, o1: string, benar: number) => ({
      peserta_id: peserta,
      kejadian_versi_id: v,
      urutan_opsi_json: JSON.stringify({ langkah1: v === "v-dua" ? ["1a", "1b"] : ["1a", "1b", "1c", "1d"], langkah2: ["2a", "2b", "2c"] }),
      langkah1_opsi: o1,
      langkah1_benar: benar,
      langkah2_opsi: null,
      tingkat: null,
      poin: benar ? 40 : 0,
      dibuka_pada: Date.UTC(2026, 11, 12, 2),
      langkah1_pada: Date.UTC(2026, 11, 12, 2),
      langkah2_pada: null,
      petunjuk_dipakai: 0,
    });
    const rinci = rincianJawaban([baris("p1", "v-dua", "1b", 1), baris("p1", "v-satu", benarSatu, 1)], versi.map((v) => ({ ...v, jenis: "terbit" })));
    expect(rinci.find((r) => r.kode === "K-901")).toMatchObject({ huruf1: "B", pilihan1: "Salah", benar1: true, jawabanTepat1: "Salah", bentukL1: "dua", poinL1: 40 });
    const csv = csvJawaban({ labelKelas: "IX A", dibuatPada: Date.UTC(2026, 11, 12), durasiMenit: 15 }, [{ id: "p1", nama: "Pemain", nomorAbsen: null, dikeluarkan: false, peringkat: 1, skor: 80, selesai: 0, langkah1Dijawab: 2, langkah1Benar: 2, tepat: 0, kurang: 0, berisiko: 0, waktuSkorMs: 1, gabungPada: 0 }], rinci);
    const b = csv.slice(1).split("\r\n").map((x) => x.split(";"));
    expect(b[0].slice(-2)).toEqual(["Langkah 1: bentuk", "Langkah 1: poin"]);
    expect(b.find((x) => x[4] === "K-03")?.slice(-2)).toEqual(["Pilih satu", "40"]);
    expect(b.find((x) => x[4] === "K-901")?.slice(-2)).toEqual(["Dua pilihan", "40"]);
  });
});

describe("pratinjau konsol (P-35)", () => {
  it("menerima isi per bentuk dan menolak jumlah yang tidak sesuai; Dua pilihan tanpa coretan; penilaian sama dengan server", () => {
    const pesan = (isi: unknown) => bacaPesanPratinjau({ jenis: "jejak-pratinjau", isi, rujukan: [], bentuk: "lembar" });
    expect(pesan(DUA)?.jenis).toBe("isi");
    expect(pesan(KALIMAT)?.jenis).toBe("isi");
    expect(pesan(salin(DUA, (k) => k.langkah1.opsi.push({ id: "1c", teks: "x", benar: false, umpanBalik: "y" })))).toBeNull();
    expect(pesan(salin(SATU, (k) => (k.langkah1.bentuk = "susun")))).toBeNull(); // JS-27d: tanpa kepingan dan susunan
    expect(terbukaPratinjau(DUA)).toMatchObject({ bentuk: "dua", opsi1: [{ id: "1a", teks: "Benar" }, { id: "1b", teks: "Salah" }] });
    expect(terbukaPratinjau(SATU)).not.toHaveProperty("bentuk");
    expect(petunjukPratinjau(DUA)).toEqual({ kejadianId: "pratinjau", kalimat: DUA.langkah1.petunjuk });
    expect(petunjukPratinjau(KALIMAT).opsiDicoret).toBe("1b");
    expect(hasilLangkah1(DUA, "1b")).toMatchObject({ bentuk: "dua", benar: true, poin: 40 });
    expect(hasilLangkah1(KALIMAT, "1c")).toMatchObject({ bentuk: "kalimat", benar: false, poin: 0, opsiBenar: "1a" });
  });
});

describe("penyunting: pindah bentuk (P-60 sampai P-62, P-66; AC-14)", () => {
  it("Pilih satu ke Dua pilihan mempertahankan dua pilihan pertama dan meminta konfirmasi bila C atau D berisi", () => {
    expect(bentukIsi(SATU)).toBe("satu");
    expect(isianHilang(SATU, "dua")).toBe(true);
    const dua = ubahBentukIsi(SATU, "dua");
    expect(dua.langkah1).toMatchObject({ bentuk: "dua", pertanyaan: SATU.langkah1.pertanyaan, petunjuk: SATU.langkah1.petunjuk });
    expect(dua.langkah1.opsi).toEqual(SATU.langkah1.opsi!.slice(0, 2));
    const kosong = structuredClone(SATU);
    for (const o of kosong.langkah1.opsi!.slice(2)) Object.assign(o, { teks: "", umpanBalik: "" });
    expect(isianHilang(kosong, "dua")).toBe(false);
  });

  it("kembali ke Pilih satu menghapus isian bentuk; isi lama yang tidak diubah sama persis (P-66)", () => {
    const kembali = ubahBentukIsi(ubahBentukIsi(SATU, "dua"), "satu");
    expect(kembali.langkah1).not.toHaveProperty("bentuk");
    expect(kembali.langkah1.opsi!.map((o) => o.id)).toEqual(["1a", "1b", "1c", "1d"]);
    expect(kembali.langkah1.opsi!.slice(2).every((o) => o.teks === "" && o.umpanBalik === "")).toBe(true);
    expect(ubahBentukIsi(SATU, "satu")).toEqual(SATU);
  });

  it("Pilih kalimat mengambil kalimat dari situasi dan mengikuti situasi yang diubah; umpan balik tetap", () => {
    const awal = structuredClone(KALIMAT);
    const satuIsi = ubahBentukIsi(awal, "satu");
    expect(isianHilang(satuIsi, "kalimat")).toBe(true); // teks pilihan diganti kalimat situasi
    const k = ubahBentukIsi(satuIsi, "kalimat");
    expect(k.langkah1.opsi!.map((o) => o.teks)).toEqual(pecahKalimat(KALIMAT.situasi));
    expect(periksaKejadian(k, konteks)).toEqual([]);
    const ubahSituasi = selaraskanKalimat({ ...k, situasi: "Satu. Dua!" });
    expect(ubahSituasi.langkah1.opsi!.map((o) => o.teks)).toEqual(["Satu.", "Dua!", ""]);
    expect(ubahSituasi.langkah1.opsi!.map((o) => o.umpanBalik)).toEqual(KALIMAT.langkah1.opsi!.map((o) => o.umpanBalik));
    expect(periksaKejadian(ubahSituasi, konteks).map((t) => t.kode)).toContain("KALIMAT_TIDAK_COCOK");
    expect(selaraskanKalimat(DUA)).toBe(DUA);
  });
});
