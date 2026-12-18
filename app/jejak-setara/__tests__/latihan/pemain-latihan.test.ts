// Aturan murni layar pemain latihan dan beranda (spesifikasi JS-28, P-64, P-69; Tambahan T-1, P-T4, P-T12 sampai P-T14).
import { describe, expect, it } from "vitest";
import { batasUmumEfektif, JALUR_UMUM, POLA_KODE_LATIHAN, skemaPeriksaLatihan } from "../../inti/latihan";
import { ukuranLatar } from "../../pemain/Beranda";
import { alamatSambunganLatihan, kunciLatihan, kunciToken } from "../../pemain/jaringan";
import { formatJeda } from "../../pemain/LayarMenyambung";
import { teksGalatLatihan } from "../../pemain/LayarLatihan";
import { TEKS } from "../../teks";

describe("JS-28b: sambungan dan jeda latihan (P-64, P-69)", () => {
  it("alamat /ws/latihan/{sesiId} dengan tambahan 3 dan token di kunci khusus latihan", () => {
    expect(alamatSambunganLatihan("https:", "jejak.contoh", "1234-ab")).toBe("wss://jejak.contoh/ws/latihan/1234-ab?tambahan=3");
    expect(alamatSambunganLatihan("http:", "127.0.0.1:4310", "x")).toBe("ws://127.0.0.1:4310/ws/latihan/x?tambahan=3");
    expect(kunciToken(kunciLatihan("s-1"))).toBe("jejak:token:latihan:s-1");
    expect(kunciToken(kunciLatihan("s-1"))).not.toBe(kunciToken("ABCDE"));
  });

  it("sisa jeda m:ss dibulatkan ke atas, tidak pernah negatif", () => {
    expect(formatJeda(300_000)).toBe("5:00");
    expect(formatJeda(299_001)).toBe("5:00");
    expect(formatJeda(61_000)).toBe("1:01");
    expect(formatJeda(999)).toBe("0:01");
    expect(formatJeda(0)).toBe("0:00");
    expect(formatJeda(-5_000)).toBe("0:00");
  });

  it("galat latihan: kode yang dikenal memakai teks final, lainnya menurut status", () => {
    expect(teksGalatLatihan(503, "LATIHAN_UMUM_PENUH")).toBe(TEKS.latihan.galat.LATIHAN_UMUM_PENUH);
    expect(teksGalatLatihan(404, "LATIHAN_TIDAK_ADA")).toBe(TEKS.latihan.galat.LATIHAN_TIDAK_ADA);
    expect(teksGalatLatihan(429, "TERLALU_SERING")).toBe(TEKS.kode.galatTerlaluSering);
    expect(teksGalatLatihan(503, "LAYANAN_BERHENTI")).toBe(TEKS.api.LAYANAN_BERHENTI);
    expect(teksGalatLatihan(400, "PESAN_SALAH")).toBe(TEKS.kode.galatJaringan);
    // Kode konsol tidak pernah tampil di layar pemain.
    expect(teksGalatLatihan(409, "LATIHAN_UMUM_TIDAK_BISA")).toBe(TEKS.kode.galatJaringan);
  });
});

describe("JS-28 T-1: beranda dan latihan tanpa kode (P-T4, P-T12, P-T14)", () => {
  it("latar: skala bulat terkecil yang menutupi layar dalam piksel perangkat", () => {
    expect(ukuranLatar(1280, 720, 1)).toEqual({ k: 4, lebarCss: 1280, tinggiCss: 720 });
    expect(ukuranLatar(1024, 768, 1)).toEqual({ k: 5, lebarCss: 1600, tinggiCss: 900 });
    const hp = ukuranLatar(731, 411, 2.625);
    expect(hp.k).toBe(6);
    expect(hp.lebarCss * 2.625).toBeCloseTo(1920);
    expect(hp.lebarCss).toBeGreaterThanOrEqual(731);
    expect(hp.tinggiCss).toBeGreaterThanOrEqual(411);
    const tegak = ukuranLatar(360, 640, 3);
    expect(tegak.tinggiCss).toBeGreaterThanOrEqual(640);
    expect(tegak.k).toBe(11);
  });

  it("jalur umum tidak pernah cocok dengan pola kode latihan", () => {
    expect(POLA_KODE_LATIHAN.test(JALUR_UMUM)).toBe(false);
    expect(POLA_KODE_LATIHAN.test(JALUR_UMUM.toUpperCase())).toBe(false);
  });

  it("batas tanpa kode: kosong atau tidak sah berarti 0, dan dijepit ke batas lingkungan", () => {
    expect(batasUmumEfektif(undefined, 120)).toBe(0);
    expect(batasUmumEfektif("abc", 120)).toBe(0);
    expect(batasUmumEfektif("60", 120)).toBe(60);
    expect(batasUmumEfektif("200", 120)).toBe(120);
    expect(batasUmumEfektif("15", 0)).toBe(0);
  });

  it("jawaban periksa latihan tanpa kode lolos skema dengan umum true dan label kosong", () => {
    expect(skemaPeriksaLatihan.safeParse({ ada: true, umum: true, label: "", paket: { nama: "Paket inti", jumlahKejadian: 16 }, durasi: [5, 10] }).success).toBe(true);
    expect(skemaPeriksaLatihan.safeParse({ ada: true, umum: false, label: "", paket: { nama: "P", jumlahKejadian: 1 }, durasi: [5] }).success).toBe(false);
  });
});
