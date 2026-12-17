// Aturan murni latihan sendiri (spesifikasi JS-28, P-1, P-3, P-7, P-8, P-18, P-27, P-31, P-53; AC-2, AC-6).
import { describe, expect, it } from "vitest";
import { ABJAD_KODE } from "../../inti/aturan";
import {
  bacaBatasLatihan,
  BATAS_HARIAN_LATIHAN,
  hariWita,
  hariWitaMundur,
  JEDA_LATIHAN_MAKS_MS,
  kodeLatihanAcak,
  kodeLatihanSah,
  labelLatihanSah,
  masaHidupLatihan,
  MASA_LATIHAN_HARI,
  normalkanKodeLatihan,
  periksaLatihanBaru,
  POLA_KODE_LATIHAN,
  sisaJedaLatihan,
  skemaLatihanBaru,
  skemaMulaiLatihan,
  skemaPeriksaLatihan,
  statusLatihan,
  tautanLatihan,
} from "../../inti/latihan";

describe("kode latihan (P-1)", () => {
  it("6 karakter dari ABJAD_KODE; normalisasi membuang spasi dan membuat kapital", () => {
    expect(POLA_KODE_LATIHAN.source).toBe(`^[${ABJAD_KODE}]{6}$`);
    expect(kodeLatihanSah("K7MPA2")).toBe(true);
    for (const salah of ["K7MPA", "K7MPA22", "K7MPAO", "K7MPA1", "K7MPAI", "k7mpa2", ""]) expect(kodeLatihanSah(salah), salah).toBe(false);
    expect(normalkanKodeLatihan(" k7m pa2 ")).toBe("K7MPA2");
  });

  it("kode acak membuang byte ≥ 248 dan selalu sah", () => {
    let n = 0;
    const urutan = [255, 248, 0, 30, 31, 247, 62, 93];
    const kode = kodeLatihanAcak((jumlah) => Uint8Array.from({ length: jumlah }, () => urutan[n++ % urutan.length]));
    expect(kode).toBe(`${ABJAD_KODE[0]}${ABJAD_KODE[30]}${ABJAD_KODE[0]}${ABJAD_KODE[30]}${ABJAD_KODE[0]}${ABJAD_KODE[0]}`);
    for (let i = 0; i < 200; i++) expect(kodeLatihanSah(kodeLatihanAcak((j) => crypto.getRandomValues(new Uint8Array(j))))).toBe(true);
  });
});

describe("isian kode baru (P-3; AC-2)", () => {
  it("label 1–40 titik kode sesudah dipangkas, tanpa karakter kendali; batas 10–200", () => {
    expect(labelLatihanSah("IX B")).toBe(true);
    expect(labelLatihanSah("  ")).toBe(false);
    expect(labelLatihanSah("😀".repeat(40))).toBe(true);
    expect(labelLatihanSah("a".repeat(41))).toBe(false);
    expect(labelLatihanSah("IX\u0007B")).toBe(false);
    expect(periksaLatihanBaru({ label: "IX B", batasHarian: 60 })).toEqual([]);
    expect(periksaLatihanBaru({ label: "", batasHarian: 9 })).toEqual(["label", "batas"]);
    expect(periksaLatihanBaru({ label: "x", batasHarian: 201 })).toEqual(["batas"]);
    expect(periksaLatihanBaru({ label: "x", batasHarian: 10 })).toEqual([]);
    expect(periksaLatihanBaru({ label: "x", batasHarian: 200 })).toEqual([]);
    expect(BATAS_HARIAN_LATIHAN.bawaan).toBe(60);
    expect(MASA_LATIHAN_HARI).toEqual([1, 3, 7, 14]);
  });

  it("skema: masa hanya 1, 3, 7, atau 14; batas bilangan bulat; tanpa isian lain", () => {
    const dasar = { label: "IX B", paketId: "paket-inti", masaHari: 7, batasHarian: 60 };
    expect(skemaLatihanBaru.safeParse(dasar).success).toBe(true);
    for (const masaHari of [0, 2, 5, 15, "7"]) expect(skemaLatihanBaru.safeParse({ ...dasar, masaHari }).success, String(masaHari)).toBe(false);
    expect(skemaLatihanBaru.safeParse({ ...dasar, batasHarian: 60.5 }).success).toBe(false);
    expect(skemaLatihanBaru.safeParse({ ...dasar, batasHarian: 5 }).success).toBe(true); // ditolak periksaLatihanBaru dengan isian
    expect(skemaLatihanBaru.safeParse({ ...dasar, lain: 1 }).success).toBe(false);
    expect(skemaLatihanBaru.safeParse({ ...dasar, label: "a".repeat(201) }).success).toBe(false);
  });

  it("skema mulai: durasi 5 atau 10, avatar 0–7", () => {
    expect(skemaMulaiLatihan.safeParse({ durasiMenit: 5, avatar: 0 }).success).toBe(true);
    expect(skemaMulaiLatihan.safeParse({ durasiMenit: 10, avatar: 7 }).success).toBe(true);
    for (const salah of [{ durasiMenit: 15, avatar: 1 }, { durasiMenit: 5, avatar: 8 }, { durasiMenit: 5, avatar: -1 }, { durasiMenit: 5 }, { durasiMenit: 5, avatar: 1, nama: "x" }]) {
      expect(skemaMulaiLatihan.safeParse(salah).success, JSON.stringify(salah)).toBe(false);
    }
    expect(skemaPeriksaLatihan.safeParse({ ada: true, label: "IX B", paket: { nama: "Paket", jumlahKejadian: 16 }, durasi: [5, 10] }).success).toBe(true);
  });
});

describe("hari WITA (P-8, D-3; AC-6)", () => {
  it("hari berganti pukul 00.00 WITA (16.00 UTC)", () => {
    const utc = (jam: string) => Date.parse(`2026-12-16T${jam}Z`);
    expect(hariWita(utc("15:59:59.999"))).toBe("2026-12-16");
    expect(hariWita(utc("16:00:00.000"))).toBe("2026-12-17");
    expect(hariWita(utc("16:01:00.000"))).toBe("2026-12-17");
    expect(hariWita(utc("00:00:00.000"))).toBe("2026-12-16");
    expect(hariWitaMundur(utc("16:00:00.000"), 6)).toBe("2026-12-11");
    expect(hariWita(Date.parse("2026-12-31T16:00:00Z"))).toBe("2027-01-01");
  });
});

describe("batas lingkungan, status, jeda, masa hidup, dan tautan (P-7, P-18, P-27, P-31, P-53)", () => {
  it("variabel 0–10.000; kosong atau tidak sah memakai bawaan", () => {
    expect(["0", "30", "10000", undefined, "", "-1", "1.5", "10001", "abc", "100000"].map((v) => bacaBatasLatihan(v, 30))).toEqual([0, 30, 10000, 30, 30, 30, 30, 30, 30, 30]);
  });

  it("status: dicabut, berakhir, atau aktif", () => {
    expect(statusLatihan(2000, null, 1000)).toBe("aktif");
    expect(statusLatihan(2000, null, 2000)).toBe("berakhir");
    expect(statusLatihan(2000, 1500, 1000)).toBe("dicabut");
  });

  it("sisa jeda = 5 menit − jeda terpakai − jeda berjalan, paling kecil 0", () => {
    expect(JEDA_LATIHAN_MAKS_MS).toBe(300_000);
    expect(sisaJedaLatihan(0, null, 999)).toBe(300_000);
    expect(sisaJedaLatihan(60_000, 1000, 31_000)).toBe(210_000);
    expect(sisaJedaLatihan(200_000, 0, 200_000)).toBe(0);
  });

  it("masa hidup = dibuat + 2 menit + lama latihan + 5 menit jeda + 5 menit", () => {
    expect(masaHidupLatihan(0, 5)).toBe(17 * 60_000);
    expect(masaHidupLatihan(1000, 10)).toBe(1000 + 22 * 60_000);
  });

  it("tautan {asal}/?latihan={KODE}", () => {
    expect(tautanLatihan("https://jejak.contoh", "K7MPA2")).toBe("https://jejak.contoh/?latihan=K7MPA2");
    expect(tautanLatihan("http://127.0.0.1:4310", "K7MPA2")).toBe("http://127.0.0.1:4310/?latihan=K7MPA2");
  });
});
