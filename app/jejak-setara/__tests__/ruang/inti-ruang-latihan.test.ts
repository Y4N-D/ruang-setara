// Inti ruang mode latihan sendiri (spesifikasi JS-28, P-20 sampai P-38 dan P-40 sampai P-43; AC-7 sampai AC-11).
// Jam tiruan: waktu selalu diberikan uji.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { acakBerbenih } from "../../inti/acak";
import { JEDA_LATIHAN_MAKS_MS, masaHidupLatihan, NAMA_PEMAIN_LATIHAN } from "../../inti/latihan";
import { PROTOKOL_VERSI, skemaServerPemain, type PesanServerPemain } from "../../inti/protokol";
import { butirLangkah1 } from "../../inti/tipe";
import type { IsiKejadian, KejadianRuang, PengaturanRuang } from "../../inti/tipe";
import {
  alarm,
  buatKeadaan,
  KODE_TUTUP,
  pulihkanKeadaan,
  sambunganMasuk,
  sambunganPutus,
  tenggatBerikut,
  terimaHalo,
  terimaKelas,
  terimaPemain,
  type KeadaanRuang,
  type Keluaran,
} from "../../../../server/jejak-setara/src/ruang/inti-ruang";
import { jawabanBaru, kunciLangkah1, kunciLangkah2, tempatkanRuang, type IsianKunci1, type JawabanRuang, type KejadianMasuk } from "../../../../server/jejak-setara/src/ruang/kejadian-ruang";
import { PETA_KAMPUNG, TITIK_PER_ZONA } from "../../../../server/jejak-setara/src/ruang/peta-kampung";
import { susunRekap } from "../../../../server/jejak-setara/src/ruang/rekap-ruang";
import { MASUK } from "./bankUji";

const V = PROTOKOL_VERSI as 6;
const DIBUAT = 5_000_000;
const PENGATURAN: PengaturanRuang = {
  durasiMenit: 5,
  batasPemain: 1,
  batasTerlambatMenit: 0,
  skillAktif: ["lari", "kompas", "petunjuk", "teropong", "angkot"],
  modeNomorAbsen: false,
  uji: false,
  modeNama: "daftar",
};
const LATIHAN = { sesiId: "6f1c2a10-0000-4000-8000-000000000001", latihanId: "l-1", judulPaket: "Paket inti kelas IX", avatar: 5 };
type Pesan<T extends PesanServerPemain["t"]> = Extract<PesanServerPemain, { t: T }>;

function semuaSah(o: Keluaran): Keluaran {
  for (const { pesan } of o.kirim) expect(skemaServerPemain.safeParse(pesan).success, JSON.stringify(pesan)).toBe(true);
  return o;
}
const ke = (o: Keluaran, sid: string) => o.kirim.filter((x) => x.sambunganId === sid).map((x) => x.pesan);
const satu = <T extends PesanServerPemain["t"]>(o: Keluaran, sid: string, t: T) => ke(o, sid).find((p) => p.t === t) as Pesan<T> | undefined;
const acak = acakBerbenih(3);

function ruangLatihan(masuk: readonly KejadianMasuk[] = MASUK, durasiMenit: 5 | 10 = 5): KeadaanRuang {
  const kejadian = tempatkanRuang(11, TITIK_PER_ZONA, masuk, 1);
  return buatKeadaan({ ruangId: "", kode: "", pengaturan: { ...PENGATURAN, durasiMenit }, benih: 11, dibuatPada: DIBUAT, latihan: LATIHAN }, PETA_KAMPUNG, kejadian);
}

const TOKEN = "tokenlatihan".padEnd(43, "A");
function halo(k: KeadaanRuang, sid: string, t: number, token?: string): Keluaran {
  sambunganMasuk(k, sid, t);
  const calon = { pemainId: "p-latihan", token: TOKEN, hashToken: `h:${TOKEN}` };
  const pesan = token ? { v: V, t: "halo" as const, peran: "pemain" as const, token } : { v: V, t: "halo" as const, peran: "pemain" as const };
  return semuaSah(terimaHalo(k, sid, pesan, t, acak, calon, token ? `h:${token}` : null));
}

/** Halo pertama lalu alarm hitung mundur; mengembalikan jam mulai. */
function mulaiLatihan(k: KeadaanRuang, t = DIBUAT + 1000): number {
  halo(k, "s1", t);
  const mulaiPada = k.waktu.mulaiPada as number;
  semuaSah(alarm(k, mulaiPada, true));
  expect(k.status).toBe("main");
  return mulaiPada;
}
const latihan = (k: KeadaanRuang, sid: string, aksi: "jeda" | "lanjut" | "akhiri", t: number) =>
  semuaSah(terimaPemain(k, sid, { v: V, t: "latihan", aksi }, t, acak));

const kirimanD1 = (o: Keluaran) => o.kiriman.map((b) => b.jenis);

describe("halo dan mulai otomatis (P-21, P-22, P-35, P-40; AC-7)", () => {
  it("halo pertama: pemain berkeidentitas dengan avatar dari data ruang, selamat_datang latihan, hitung mundur, lalu main", () => {
    const k = ruangLatihan();
    const o = halo(k, "s1", DIBUAT + 1000);
    const datang = satu(o, "s1", "selamat_datang")!;
    expect(datang.latihan).toEqual({ judulPaket: "Paket inti kelas IX", jumlahKejadian: k.kejadian.length, jedaMaksDetik: 300 });
    expect(datang.saranNama).toEqual([]);
    expect(datang.pengaturan.batasPemain).toBe(1);
    expect(ke(o, "s1").map((p) => p.t)).not.toContain("pemain_baru");
    const p = k.pemain.get("p-latihan")!;
    expect(p).toMatchObject({ nama: NAMA_PEMAIN_LATIHAN, avatar: 5, warnaTas: "sun", terhubung: true });
    expect(k.status).toBe("hitung_mundur");
    expect(k.waktu.mulaiPada).toBe(DIBUAT + 1000 + 3000);
    const status = ke(o, "s1").filter((x) => x.t === "status_ruang") as Pesan<"status_ruang">[];
    expect(status.at(-1)).toMatchObject({ status: "hitung_mundur" });
    expect(status.every((s) => s.sisaJedaMs === undefined)).toBe(true); // P-42: hanya selama jeda
    expect(kirimanD1(o)).toEqual([]);
    const om = semuaSah(alarm(k, DIBUAT + 4000, true));
    expect(k.status).toBe("main");
    expect(satu(om, "s1", "pribadi")?.peringkat).toBe(1);
    expect(kirimanD1(om)).toEqual([]);
  });

  it("halo kedua tanpa token ditolak RUANG_PENUH dan ditutup 4003; token yang benar menyambung ulang", () => {
    const k = ruangLatihan();
    mulaiLatihan(k);
    const o = halo(k, "s2", DIBUAT + 6000);
    expect(satu(o, "s2", "galat")?.kode).toBe("RUANG_PENUH");
    expect(o.tutup).toEqual([expect.objectContaining({ sambunganId: "s2", kode: KODE_TUTUP.ditolak })]);
    expect(k.pemain.size).toBe(1);
    const ulang = halo(k, "s3", DIBUAT + 7000, TOKEN);
    expect(satu(ulang, "s3", "selamat_datang")?.pemainId).toBe("p-latihan");
    expect(ulang.tutup).toEqual([expect.objectContaining({ sambunganId: "s1", kode: KODE_TUTUP.diganti })]);
  });

  it("kodeMasukUlang dan nomorAbsen diabaikan di ruang latihan", () => {
    const k = ruangLatihan();
    sambunganMasuk(k, "s1", DIBUAT + 100);
    const o = semuaSah(
      terimaHalo(k, "s1", { v: V, t: "halo", peran: "pemain", kodeMasukUlang: "ABCDEF" }, DIBUAT + 100, acak, { pemainId: "p-latihan", token: TOKEN, hashToken: "h" }, null, "x"),
    );
    expect(satu(o, "s1", "selamat_datang")).toBeDefined();
    expect(k.status).toBe("hitung_mundur");
  });
});

describe("jeda dan lanjut (P-24 sampai P-28; AC-8)", () => {
  it("jeda oleh pemain membawa sisa dan alasan; lanjut menggeser berakhirPada dan menambah jeda terpakai", () => {
    const k = ruangLatihan();
    const m = mulaiLatihan(k);
    const berakhir = k.waktu.berakhirPada as number;
    const oj = latihan(k, "s1", "jeda", m + 10_000);
    expect(k.status).toBe("jeda");
    expect(oj.putaran).toBe("henti");
    expect(satu(oj, "s1", "status_ruang")).toMatchObject({ status: "jeda", sisaJedaMs: 300_000, alasanJeda: "pemain", jedaSejak: m + 10_000 });
    expect(tenggatBerikut(k, true)).toBe(m + 10_000 + JEDA_LATIHAN_MAKS_MS);
    const ol = latihan(k, "s1", "lanjut", m + 70_000);
    expect(k.status).toBe("main");
    expect(k.waktu.berakhirPada).toBe(berakhir + 60_000);
    expect(k.waktu.jedaMs).toBe(60_000);
    const st = satu(ol, "s1", "status_ruang")!;
    expect(st).toMatchObject({ status: "main", berakhirPada: berakhir + 60_000 });
    expect(st.alasanJeda).toBeUndefined();
    // Jeda kedua: sisa 4 menit.
    expect(satu(latihan(k, "s1", "jeda", m + 80_000), "s1", "status_ruang")?.sisaJedaMs).toBe(240_000);
    expect(kirimanD1(ol)).toEqual([]);
  });

  it("pesan yang diabaikan tanpa pelanggaran: jeda di luar main, lanjut di luar jeda, dan latihan di ruang kelas", () => {
    const k = ruangLatihan();
    halo(k, "s1", DIBUAT + 1000);
    for (const aksi of ["jeda", "lanjut"] as const) {
      const o = latihan(k, "s1", aksi, DIBUAT + 1500);
      expect(o.kirim).toEqual([]);
      expect(o.tutup).toEqual([]);
    }
    expect(k.status).toBe("hitung_mundur");
    semuaSah(alarm(k, k.waktu.mulaiPada as number, true));
    expect(latihan(k, "s1", "lanjut", DIBUAT + 5000).kirim).toEqual([]);
    // Ruang kelas biasa.
    const kelas = buatKeadaan({ ruangId: "r-1", kode: "K7MPA", pengaturan: { ...PENGATURAN, batasPemain: 40 }, benih: 1, dibuatPada: DIBUAT }, PETA_KAMPUNG, []);
    sambunganMasuk(kelas, "k1", DIBUAT);
    const calon = { pemainId: "p-k", token: TOKEN, hashToken: "h" };
    const d = ke(terimaHalo(kelas, "k1", { v: V, t: "halo", peran: "pemain" }, DIBUAT, acak, calon, null), "k1")[0] as Pesan<"selamat_datang">;
    expect(d.latihan).toBeUndefined();
    terimaPemain(kelas, "k1", { v: V, t: "pilih_identitas", nama: d.saranNama[0], avatar: 1 }, DIBUAT, acak);
    semuaSah(terimaKelas(kelas, { v: V, t: "mulai" }, DIBUAT + 100));
    semuaSah(alarm(kelas, kelas.waktu.mulaiPada as number, true));
    const ok = semuaSah(terimaPemain(kelas, "k1", { v: V, t: "latihan", aksi: "jeda" }, DIBUAT + 5000, acak));
    expect(kelas.status).toBe("main");
    expect(ok.kirim).toEqual([]);
    expect(ok.tutup).toEqual([]);
  });

  it("jeda otomatis saat putus; tersambung lagi tetap jeda dengan alasan putus; pemain melanjutkan sendiri", () => {
    const k = ruangLatihan();
    const m = mulaiLatihan(k);
    const o = semuaSah(sambunganPutus(k, "s1", m + 20_000));
    expect(k.status).toBe("jeda");
    expect(k.waktu.alasanJeda).toBe("putus");
    expect(kirimanD1(o)).toEqual([]);
    const ulang = halo(k, "s2", m + 30_000, TOKEN);
    expect(k.status).toBe("jeda");
    expect(satu(ulang, "s2", "status_ruang")).toMatchObject({ status: "jeda", alasanJeda: "putus", sisaJedaMs: 290_000 });
    latihan(k, "s2", "lanjut", m + 31_000);
    expect(k.status).toBe("main");
    expect(k.waktu.jedaMs).toBe(11_000);
  });

  it("lanjut ditolak bila pemain tidak tersambung; jeda saat sisa 0 diabaikan", () => {
    const k = ruangLatihan();
    const m = mulaiLatihan(k);
    latihan(k, "s1", "jeda", m + 1000);
    latihan(k, "s1", "lanjut", m + 1000 + JEDA_LATIHAN_MAKS_MS); // tepat habis: sisa 0
    expect(k.status).toBe("main");
    const o = latihan(k, "s1", "jeda", m + 1000 + JEDA_LATIHAN_MAKS_MS + 10_000);
    expect(k.status).toBe("main");
    expect(o.kirim).toEqual([]);
    // Putus saat sisa 0 juga tidak menjeda.
    semuaSah(sambunganPutus(k, "s1", m + JEDA_LATIHAN_MAKS_MS + 20_000));
    expect(k.status).toBe("main");
  });

  it("total jeda 5 menit mengakhiri ronde dengan akhir jeda", () => {
    const k = ruangLatihan();
    const m = mulaiLatihan(k);
    latihan(k, "s1", "jeda", m + 1000);
    latihan(k, "s1", "lanjut", m + 121_000); // 2 menit
    latihan(k, "s1", "jeda", m + 130_000);
    const tenggat = m + 130_000 + 180_000;
    expect(tenggatBerikut(k, true)).toBe(tenggat);
    expect(semuaSah(alarm(k, tenggat - 1, true)).kirim).toEqual([]);
    const o = semuaSah(alarm(k, tenggat, true));
    expect(k.status).toBe("selesai");
    expect(satu(o, "s1", "selesai")).toMatchObject({ akhir: "jeda", peringkat: 1, jumlahPemain: 1 });
    expect(kirimanD1(o)).toEqual([]);
  });
});

describe("akhir ronde, rekap, dan penutupan (P-29 sampai P-37; AC-9 sampai AC-11)", () => {
  it("akhiri: selesai dengan akhir pemain, peringkat 1 dari 1, dan semua judul belum dijawab menurut urutan ruang", () => {
    const k = ruangLatihan();
    const m = mulaiLatihan(k);
    const o = latihan(k, "s1", "akhiri", m + 30_000);
    const s = satu(o, "s1", "selesai")!;
    expect(s).toMatchObject({ akhir: "pemain", peringkat: 1, jumlahPemain: 1, rekap: [] });
    expect(s.belum).toEqual(k.kejadian.map((x) => x.isi.judul));
    expect(k.status).toBe("selesai");
    expect(kirimanD1(o)).toEqual([]);
    // P-32: menyambung ulang saat selesai menerima selesai yang sama lagi.
    expect(satu(halo(k, "s2", m + 40_000, TOKEN), "s2", "selesai")).toEqual(s);
  });

  it("akhiri saat jeda juga mengakhiri; akhiri di lobi diabaikan", () => {
    const k = ruangLatihan();
    const m = mulaiLatihan(k);
    latihan(k, "s1", "jeda", m + 1000);
    expect(satu(latihan(k, "s1", "akhiri", m + 2000), "s1", "selesai")?.akhir).toBe("pemain");
    const k2 = ruangLatihan();
    sambunganMasuk(k2, "x", DIBUAT);
    expect(latihan(k2, "x", "akhiri", DIBUAT + 10).kirim).toEqual([]);
  });

  it("waktu habis: akhir waktu; sesudah 5 menit ruang ditutup dengan satu baris latihan_sesi; penyimpanan dihapus sesudah antrean kosong", () => {
    const k = ruangLatihan();
    const m = mulaiLatihan(k);
    const berakhir = k.waktu.berakhirPada as number;
    const o = semuaSah(alarm(k, berakhir, false));
    expect(satu(o, "s1", "selesai")?.akhir).toBe("waktu");
    expect(kirimanD1(o)).toEqual([]);
    expect(tenggatBerikut(k, false)).toBe(berakhir + 5 * 60_000);
    const tutup = semuaSah(alarm(k, berakhir + 5 * 60_000, false));
    expect(k.status).toBe("ditutup");
    expect(tutup.tutup).toEqual([expect.objectContaining({ sambunganId: "s1", kode: KODE_TUTUP.ditutup })]);
    expect(tutup.kiriman).toEqual([
      { jenis: "latihan_sesi", isi: { id: LATIHAN.sesiId, selesaiPada: berakhir, ditutupPada: berakhir + 5 * 60_000, aktifMs: berakhir + 5 * 60_000 - (m - 3000) } },
    ]);
    expect(tutup.kirimSekarang).toBe(true);
    expect(tutup.hapusSemua).toBe(false);
    expect(semuaSah(alarm(k, berakhir + 5 * 60_000 + 1000, false)).hapusSemua).toBe(false); // antrean belum kosong
    expect(tenggatBerikut(k, true)).toBe(berakhir + 5 * 60_000);
    expect(semuaSah(alarm(k, berakhir + 5 * 60_000 + 2000, true)).hapusSemua).toBe(true);
  });

  it("tanpa halo 2 menit: ditutup dengan selesaiPada kosong dan aktifMs 0", () => {
    const k = ruangLatihan();
    expect(tenggatBerikut(k, true)).toBe(DIBUAT + 120_000);
    const o = semuaSah(alarm(k, DIBUAT + 120_000, false));
    expect(k.status).toBe("ditutup");
    expect(o.kiriman).toEqual([{ jenis: "latihan_sesi", isi: { id: LATIHAN.sesiId, selesaiPada: null, ditutupPada: DIBUAT + 120_000, aktifMs: 0 } }]);
  });

  it("masa hidup habis: ronde yang masih jeda diakhiri dengan akhir waktu, lalu ruang ditutup; tutup 3 dan 6 jam tidak dipakai", () => {
    const k = ruangLatihan(MASUK, 10);
    const m = mulaiLatihan(k);
    const habis = masaHidupLatihan(DIBUAT, 10);
    expect(habis).toBe(DIBUAT + 2 * 60_000 + 10 * 60_000 + 5 * 60_000 + 5 * 60_000);
    // Jeda yang tidak pernah habis karena pemain putus lalu jeda dibuat tetap (uji batas: sisa jeda diperpanjang).
    latihan(k, "s1", "jeda", m + 1000);
    k.waktu.jedaMs = -100_000_000; // uji batas: jeda tidak habis sebelum masa hidup
    const o = semuaSah(alarm(k, habis, false));
    expect(ke(o, "s1").find((p) => p.t === "selesai")).toMatchObject({ akhir: "waktu" });
    expect(k.status).toBe("ditutup");
    expect(o.kiriman.map((b) => b.jenis)).toEqual(["latihan_sesi"]);
    // Ruang latihan yang sepi tidak ditutup 3 jam, ruang kelas tidak menunggu masa hidup.
    const k2 = ruangLatihan();
    const m2 = mulaiLatihan(k2);
    semuaSah(sambunganPutus(k2, "s1", m2 + 1000));
    expect(tenggatBerikut(k2, true)).toBeLessThan(DIBUAT + 3 * 3_600_000);
  });

  it("tidak ada baris ruang, peserta, atau jawaban; ringkasan ruang tidak ditulis", () => {
    const k = ruangLatihan();
    const m = mulaiLatihan(k);
    const kj = k.kejadian[0];
    const j = kunciLangkah1(kj, jawabanBaru(k.ruang.benih, "p-latihan", kj.kode, m + 100, kj.isi), isianBenar(kj, jawabanBaru(k.ruang.benih, "p-latihan", kj.kode, m + 100, kj.isi)), m + 200)!;
    k.jawaban.set("p-latihan", new Map([[kj.kode, j]]));
    const o = latihan(k, "s1", "akhiri", m + 300);
    expect(o.tulisRingkasan).toBe(true);
    expect(kirimanD1(o)).toEqual([]);
    const s = satu(o, "s1", "selesai")!;
    expect(s.rekap.map((b) => b.kejadianId)).toEqual([kj.kode]);
    expect(s.belum).toEqual(k.kejadian.slice(1).map((x) => x.isi.judul));
  });

  it("bermain lewat protokol (periksa, kunci_1, kunci_2, tutup dialog, sambung ulang) tidak pernah mengantrekan baris selain latihan_sesi", () => {
    const k = ruangLatihan();
    const m = mulaiLatihan(k);
    const semua: Keluaran[] = [];
    const catat = (o: Keluaran) => (semua.push(o), o);
    const p = k.pemain.get("p-latihan")!;
    for (const [i, kj] of k.kejadian.slice(0, 3).entries()) {
      const t = m + 1000 + i * 10_000;
      p.posisi = { x: kj.titik[0].x * 16 + 8, y: (kj.titik[0].y + 1) * 16 + 12, arah: "atas" };
      const terbuka = satu(catat(semuaSah(terimaPemain(k, "s1", { v: V, t: "periksa", kejadianId: kj.kode }, t, acak))), "s1", "kejadian_terbuka");
      expect(terbuka, kj.kode).toBeDefined();
      const h1 = satu(catat(semuaSah(terimaPemain(k, "s1", { v: V, t: "kunci_1", kejadianId: kj.kode, opsiId: terbuka!.opsi1[0].id }, t + 2000, acak))), "s1", "hasil_1")!;
      catat(semuaSah(terimaPemain(k, "s1", { v: V, t: "kunci_2", kejadianId: kj.kode, opsiId: h1.opsi2[0].id }, t + 4000, acak)));
      catat(semuaSah(terimaPemain(k, "s1", { v: V, t: "tutup_dialog", kejadianId: kj.kode }, t + 5000, acak)));
    }
    catat(semuaSah(sambunganPutus(k, "s1", m + 40_000)));
    catat(halo(k, "s2", m + 41_000, TOKEN));
    catat(latihan(k, "s2", "lanjut", m + 42_000));
    const akhir = catat(latihan(k, "s2", "akhiri", m + 43_000));
    expect(satu(akhir, "s2", "selesai")?.rekap).toHaveLength(3);
    const tutup = catat(semuaSah(alarm(k, (k.waktu.selesaiPada as number) + 5 * 60_000, false)));
    expect(semua.flatMap((o) => o.kiriman.map((b) => b.jenis))).toEqual(["latihan_sesi"]);
    expect(tutup.kiriman[0]).toMatchObject({ jenis: "latihan_sesi", isi: { selesaiPada: m + 43_000 } });
  });

  it("keadaan latihan dipulihkan dari simpanan: alasan jeda dan data latihan tetap", () => {
    const k = ruangLatihan();
    const m = mulaiLatihan(k);
    latihan(k, "s1", "jeda", m + 1000);
    const k2 = pulihkanKeadaan(
      {
        ruang: JSON.parse(JSON.stringify(k.ruang)),
        kejadian: k.kejadian,
        status: k.status,
        waktu: JSON.parse(JSON.stringify(k.waktu)),
        terkunci: false,
        ditutupPada: null,
        sambunganTerakhirPutus: null,
        sambungan: [],
        pemain: [...k.pemain.values()].map((p) => ({ ...p })),
      } as never,
      PETA_KAMPUNG,
      m + 2000,
    );
    expect(k2.ruang.latihan).toEqual(LATIHAN);
    expect(k2.waktu.alasanJeda).toBe("pemain");
  });
});

// ---------------------------------------------------------------------------------------------
// Rekap latihan untuk setiap bentuk (P-41; AC-9)

const UJI = (JSON.parse(readFileSync(new URL("../../../../e2e/jejak-setara/data/kejadian-variasi.json", import.meta.url), "utf8")) as { kejadian: IsiKejadian[] }).kejadian;

/** Isian Langkah 1 yang sah (belum tentu benar) untuk setiap bentuk, dari id pilihan yang dilihat pemain. */
function isianBenar(kj: KejadianRuang, j: JawabanRuang): IsianKunci1 {
  const b = kj.isi.langkah1.bentuk;
  const id1 = j.id1;
  if (b === "beberapa") return { opsiId: id1[0], pilihanIds: [id1[0]] };
  if (b === "kelompok") return { opsiId: id1[0], kelompokIsi: id1.map((id) => ({ id, k: 0 as const })) };
  if (b === "urut" || b === "susun") return { opsiId: id1[0], pilihanIds: [...id1] };
  if (b === "pasang") return { opsiId: id1[0], pasanganIsi: id1.map((kiri, i) => ({ kiri, kanan: j.idKanan![i] })) };
  const benar = butirLangkah1(kj.isi.langkah1).findIndex((o: unknown) => (o as { benar?: boolean }).benar);
  return { opsiId: id1[j.urutan1.indexOf(benar)] };
}

describe("rekap latihan untuk Pilih satu dan setiap bentuk JS-27 (P-41; AC-9)", () => {
  it("setiap butir membawa terjadi2, hak, dan kewajiban yang cocok dengan isi kejadian; rekap kelas tidak berubah", () => {
    const masuk: KejadianMasuk[] = [MASUK[0], ...UJI.map((isi) => ({ kode: isi.kode, versiId: `v-${isi.kode}`, isi, rujukan: isi.kartu.rujukan.map(() => "Rujukan.") }))];
    const kejadian: KejadianRuang[] = masuk.map((m) => ({ ...m, titik: [] }));
    const peta = new Map<string, JawabanRuang>();
    kejadian.forEach((kj, i) => {
      const awal = jawabanBaru(7, "p1", kj.kode, 100, kj.isi);
      const j1 = kunciLangkah1(kj, awal, isianBenar(kj, awal), 200);
      expect(j1, kj.kode).not.toBeNull();
      // Langkah 2 dikunci untuk kejadian berindeks genap; selainnya terjadi2 null.
      peta.set(kj.kode, i % 2 === 0 ? kunciLangkah2(kj, j1!, j1!.id2[0], 300)! : j1!);
    });
    const latihan = susunRekap(kejadian, peta, true);
    const kelas = susunRekap(kejadian, peta);
    expect(latihan.map((b) => b.kejadianId)).toEqual(kejadian.map((x) => x.kode));
    expect(new Set(kejadian.map((x) => x.isi.langkah1.bentuk ?? "satu"))).toEqual(new Set(["satu", "dua", "kalimat", "beberapa", "kelompok", "urut", "pasang", "susun"]));
    latihan.forEach((b, i) => {
      const kj = kejadian[i];
      const j = peta.get(kj.kode)!;
      const pilihan2 = j.langkah2Opsi === null ? null : kj.isi.langkah2.opsi.find((o) => o.id === j.langkah2Opsi)!;
      const { terjadi2, hak, kewajiban, ...sisa } = b;
      expect(sisa, kj.kode).toEqual(kelas[i]);
      expect(kelas[i]).not.toHaveProperty("terjadi2");
      expect({ terjadi2, hak, kewajiban }, kj.kode).toEqual({ terjadi2: pilihan2 ? pilihan2.terjadi : null, hak: kj.isi.kartu.hak, kewajiban: kj.isi.kartu.kewajiban });
      expect(pilihan2 === null).toBe(i % 2 === 1);
    });
    // Pesan selesai dengan isian latihan lolos skema.
    const pesan = { v: V, t: "selesai", skor: 10, peringkat: 1, jumlahPemain: 1, rekap: latihan, akhir: "waktu", belum: [] };
    expect(skemaServerPemain.safeParse(pesan).success).toBe(true);
  });
});
