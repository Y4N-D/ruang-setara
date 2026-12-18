// Uji bank tambahan kedua dan semai tambahan kedua (spesifikasi JS-05-semai-tambahan-2, P-1, P-6 sampai P-20,
// P-22, dan P-25; AC-1 dan AC-3 sampai AC-8). SQL dijalankan di SQLite bawaan Node (node:sqlite) dengan tabel dari
// migrasi D1, seperti uji bank tambahan pertama. Perintah semai diuji pada salinan sementara repositori dengan
// wrangler tiruan, jadi wrangler sungguhan tidak pernah dijalankan.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import {
  argumenStatusWrangler,
  bacaBank,
  barisCetakStatus,
  DAFTAR_TAMBAHAN,
  idKejadian,
  idPaket,
  idVersiPertama,
  kutip,
  PENANDA,
  pesanStatusTambahan,
  sqlSemaiTambahan,
  sqlStatusTambahan,
  teksSql,
  teksSqlTambahan,
} from "../../../../scripts/jejak-setara/semai.mjs";
import { tempatkanKejadian } from "../../inti/aturan";
import { KUNCI_ASET_DISETUJUI } from "../../inti/konten/kunci-aset";
import { periksaBank, periksaKejadian, periksaPaketPeta } from "../../inti/konten/periksa";
import { skemaBankAwal, skemaIsiKejadian, type BankAwal } from "../../inti/konten/skema";
import { bacaPeta } from "../../inti/peta";
import type { TitikPeta, ZonaId } from "../../inti/tipe";
import { bacaBankAwal, bacaBankTambahan, bacaBankTambahan2, bacaRepo, jalurRepo, JALUR_BANK_TAMBAHAN_2 } from "./naskah-urai";

const [PERTAMA, KEDUA] = DAFTAR_TAMBAHAN;
const { teks: teksAwal, bank: awal } = bacaBankAwal();
const { teks: teksTambahan1, bank: tambahan1 } = bacaBankTambahan();
const { teks: teksTambahan2, bank: tambahan2 } = bacaBankTambahan2();
const pernyataan: string[] = sqlSemaiTambahan(tambahan2, KEDUA);
const sql2: string = teksSqlTambahan(tambahan2, KEDUA);
const sql1: string = teksSqlTambahan(tambahan1);
const sqlAwal: string = teksSql(awal);
const KODE = Array.from({ length: 16 }, (_, i) => `K-${i + 41}`);
const ID = Array.from({ length: 14 }, (_, i) => `JR-${i + 44}`);
const WAKTU = "CAST(strftime('%s', 'now') AS INTEGER) * 1000";
const BELUM = "NOT EXISTS (SELECT 1 FROM pengaturan WHERE kunci = 'semai_tambahan_2')";
const IZIN = "EXISTS (SELECT 1 FROM pengaturan WHERE kunci = 'semai_tambahan_2_izin')";
const SYARAT = `${BELUM} AND ${IZIN}`;
const POLA_UUID5 = /^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const PAKET = [
  {
    nama: "Paket variasi 8",
    deskripsi: "Delapan kejadian dengan cara menjawab yang beragam, satu di setiap zona.",
    kejadian: ["K-44", "K-45", "K-46", "K-47", "K-48", "K-51", "K-54", "K-55"],
  },
];
/**
 * SHA-256 SQL bank awal, SQL bank tambahan pertama, dan kueri status bank tambahan pertama, dicatat dari
 * semai.mjs di commit 1e1d328, sebelum semai.mjs diubah (P-10).
 */
const SHA_LAMA = {
  awal: "aef837464bcdde4940b7d80a676521fd36d7feafae577c448b82b50c52a60abe",
  tambahan1: "7027835d8502a4aa405a10c84dba836e4c74dee6d65f2d7ce89460ba7b4a0f78",
  status1: "b193084b666eec04262086623a3d485cad2e5ff55c13421f2efa10fda5479bc8",
};
/** SHA-256 berkas bank awal dan bank tambahan pertama di commit 1e1d328 (AC-13). */
const SHA_BERKAS = {
  awal: "f8cdc4b26e329defe14d7a05f63c0896c1e4fd98feb53fa67d3226239a09ddd1",
  tambahan1: "8c6a1f7f856b732527694b4bcf3acb1fd2ee9688d0b580a1f3647098db87e1e5",
};
const sha = (x: string | Buffer) => createHash("sha256").update(x).digest("hex");
const gabungan = (): BankAwal => ({
  versi: 1,
  rujukan: [...awal.rujukan, ...tambahan1.rujukan, ...tambahan2.rujukan],
  kejadian: [...awal.kejadian, ...tambahan1.kejadian, ...tambahan2.kejadian],
  paket: [...awal.paket, ...tambahan1.paket, ...tambahan2.paket],
});
/** Urutan kolom Langkah 1 per bentuk, mengikuti contoh Lampiran A spesifikasi JS-27 (P-3, P-7). */
const KOLOM_LANGKAH1: Record<string, string[]> = {
  dua: ["bentuk", "pertanyaan", "petunjuk", "opsi"],
  kalimat: ["bentuk", "pertanyaan", "petunjuk", "opsi"],
  beberapa: ["bentuk", "pertanyaan", "petunjuk", "opsi"],
  kelompok: ["bentuk", "pertanyaan", "petunjuk", "kelompok", "opsi"],
  urut: ["bentuk", "pertanyaan", "petunjuk", "opsi"],
  pasang: ["bentuk", "pertanyaan", "petunjuk", "opsi", "kanan"],
  susun: ["bentuk", "pertanyaan", "petunjuk", "awalan", "kepingan", "susunan", "umpanBalikBenar", "umpanBalikKeliru"],
};

// ---------------------------------------------------------------------------------------------
// Daftar bank tambahan (P-9)

describe("daftar bank tambahan di semai.mjs (P-9)", () => {
  // Sejak semai tambahan ketiga (spesifikasi JS-05-semai-tambahan-3, P-23) daftar ini punya entri ketiga, jadi yang
  // dibandingkan di sini dua entri pertama; entri ketiga diuji bank-tambahan-3.test.ts.
  it("dua entri pertama berurutan dengan berkas, penanda, izin, syarat, dan judul menurut spesifikasi", () => {
    expect(DAFTAR_TAMBAHAN.slice(0, 2).map((t) => [t.ke, t.jalur, t.penanda, t.izin, t.syarat, t.judul, t.nama])).toEqual([
      [1, "server/jejak-setara/seed/bank-tambahan-1.json", "semai_tambahan_1", "semai_tambahan_1_izin", ["semai_bank_awal"], "Semai tambahan", "tambahan"],
      [
        2,
        "server/jejak-setara/seed/bank-tambahan-2.json",
        "semai_tambahan_2",
        "semai_tambahan_2_izin",
        ["semai_bank_awal", "semai_tambahan_1"],
        "Semai tambahan kedua",
        "tambahan kedua",
      ],
    ]);
    expect(KEDUA.catatanVersi).toBe("Kejadian tambahan dari repositori (semai tambahan 2)");
    expect(JALUR_BANK_TAMBAHAN_2).toBe(KEDUA.jalur);
    expect(Object.isFrozen(DAFTAR_TAMBAHAN) && DAFTAR_TAMBAHAN.every((t) => Object.isFrozen(t))).toBe(true);
  });

  it("SQL bank awal, SQL bank tambahan pertama, dan kueri statusnya sama byte demi byte dengan commit 1e1d328 (P-10; AC-5)", () => {
    expect(sha(sqlAwal)).toBe(SHA_LAMA.awal);
    expect(sha(sql1)).toBe(SHA_LAMA.tambahan1);
    expect(sha(teksSqlTambahan(tambahan1, PERTAMA))).toBe(SHA_LAMA.tambahan1);
    expect(sha(sqlStatusTambahan(tambahan1))).toBe(SHA_LAMA.status1);
  });

  it("berkas bank awal dan bank tambahan pertama tidak berubah (AC-13)", () => {
    expect(sha(readFileSync(jalurRepo("server/jejak-setara/seed/bank-awal.json")))).toBe(SHA_BERKAS.awal);
    expect(sha(readFileSync(jalurRepo(PERTAMA.jalur)))).toBe(SHA_BERKAS.tambahan1);
  });
});

// ---------------------------------------------------------------------------------------------
// Berkas bank tambahan kedua (P-1, P-6, P-7; AC-1)

describe("berkas bank tambahan kedua (P-1, P-6, P-7; AC-1)", () => {
  it("sah menurut skema dan diterima bacaBank", () => {
    expect(skemaBankAwal.safeParse(tambahan2).success).toBe(true);
    expect(bacaBank(teksTambahan2)).toEqual(tambahan2);
  });

  it("versi 1, 14 rujukan JR-44 sampai JR-57, dan 16 kejadian K-41 sampai K-56, berurutan", () => {
    expect(tambahan2.versi).toBe(1);
    expect(tambahan2.rujukan.map((r) => r.id)).toEqual(ID);
    expect(tambahan2.kejadian.map((k) => k.kode)).toEqual(KODE);
  });

  it("Paket variasi 8 menurut D-1 dan P-6", () => {
    expect(tambahan2.paket).toEqual(PAKET);
    expect(PAKET[0].deskripsi.length).toBe(72);
  });

  it("UTF-8 tanpa BOM, indentasi dua spasi, satu baris baru di akhir, tanpa kata terverifikasi", () => {
    const mentah = readFileSync(jalurRepo(JALUR_BANK_TAMBAHAN_2));
    expect(mentah.subarray(0, 3).equals(Buffer.from([0xef, 0xbb, 0xbf]))).toBe(false);
    expect(teksTambahan2).toBe(`${JSON.stringify(tambahan2, null, 2)}\n`);
    expect(teksTambahan2.toLowerCase()).not.toContain("terverifikasi");
  });

  it("urutan kolom sama dengan bank awal, dan Langkah 1 mengikuti Lampiran A JS-27", () => {
    for (const r of tambahan2.rujukan) expect(Object.keys(r)).toEqual(["id", "teks", "sumber", "kodeSehari", "catatan"]);
    for (const k of tambahan2.kejadian) {
      expect(Object.keys(k)).toEqual(Object.keys(awal.kejadian[0]));
      expect(Object.keys(k.langkah1), k.kode).toEqual(KOLOM_LANGKAH1[k.langkah1.bentuk ?? "satu"]);
      expect(Object.keys(k.langkah2)).toEqual(["pertanyaan", "opsi"]);
      expect(Object.keys(k.kartu)).toEqual(["hak", "kewajiban", "rujukan"]);
      for (const o of k.langkah2.opsi) expect(Object.keys(o)).toEqual(["id", "teks", "tingkat", "terjadi"]);
    }
    for (const p of tambahan2.paket) expect(Object.keys(p)).toEqual(["nama", "deskripsi", "kejadian"]);
  });
});

// ---------------------------------------------------------------------------------------------
// Gabungan ketiga bank (P-8; AC-3, AC-4)

describe("gabungan bank awal, tambahan pertama, dan tambahan kedua (P-8; AC-3, AC-4)", () => {
  it("periksaBank dengan KUNCI_ASET_DISETUJUI: 0 galat dan 0 peringatan", () => {
    expect(periksaBank(gabungan(), { kunciAset: new Set(KUNCI_ASET_DISETUJUI) })).toEqual([]);
  });

  it("setiap kejadian bank kedua sah menurut skemaIsiKejadian dan lolos periksaKejadian tanpa temuan", () => {
    const rujukan = new Set(gabungan().rujukan.map((r) => r.id));
    for (const k of tambahan2.kejadian) {
      expect(skemaIsiKejadian.safeParse(k).success, k.kode).toBe(true);
      expect(periksaKejadian(k, { rujukan, kunciAset: new Set(KUNCI_ASET_DISETUJUI) }), k.kode).toEqual([]);
    }
  });

  it("kode kejadian, id rujukan, dan nama paket bank kedua tidak sama dengan milik kedua bank sebelumnya", () => {
    const lama = { ...awal, rujukan: [...awal.rujukan, ...tambahan1.rujukan], kejadian: [...awal.kejadian, ...tambahan1.kejadian], paket: [...awal.paket, ...tambahan1.paket] };
    const kode = new Set(lama.kejadian.map((k) => k.kode));
    const id = new Set(lama.rujukan.map((r) => r.id));
    const paket = new Set(lama.paket.map((p) => p.nama));
    for (const k of tambahan2.kejadian) expect(kode.has(k.kode), k.kode).toBe(false);
    for (const r of tambahan2.rujukan) expect(id.has(r.id), r.id).toBe(false);
    for (const p of tambahan2.paket) expect(paket.has(p.nama), p.nama).toBe(false);
  });

  const peta = bacaPeta(JSON.parse(bacaRepo("app/jejak-setara/peta/kampung.json")));
  const titikPerZona: Partial<Record<ZonaId, TitikPeta[]>> = {};
  for (const t of peta.titikKejadian) (titikPerZona[t.zona] ??= []).push(t);
  const jumlahTitik = Object.fromEntries(Object.entries(titikPerZona).map(([zona, daftar]) => [zona, daftar?.length ?? 0]));
  const zonaKode = new Map(gabungan().kejadian.map((k) => [k.kode, k.zona]));

  it("Paket variasi 8: satu kejadian per zona, lolos periksaPaketPeta, dan tempatkanKejadian lengkap untuk tiga benih", () => {
    const p = PAKET[0];
    const zona = p.kejadian.map((kode) => zonaKode.get(kode) as ZonaId);
    expect([...zona].sort()).toEqual(["z1", "z2", "z3", "z4", "z5", "z6", "z7", "z8"]);
    expect(periksaPaketPeta(zona, jumlahTitik)).toEqual([]);
    const kejadian = p.kejadian.map((kode) => ({ kode, zona: zonaKode.get(kode) as ZonaId }));
    for (const benihRuang of ["uji-1", "uji-2", "uji-3"]) {
      const hasil = tempatkanKejadian(benihRuang, titikPerZona, kejadian);
      expect(hasil.map((h) => h.kode)).toEqual(p.kejadian);
      hasil.forEach((h, i) => expect(h.titik.zona, h.kode).toBe(kejadian[i].zona));
      expect(new Set(hasil.map((h) => h.titik.id)).size).toBe(kejadian.length);
    }
  });
});

// ---------------------------------------------------------------------------------------------
// SQL semai tambahan kedua (P-11 sampai P-14; AC-5)

describe("SQL semai tambahan kedua (P-11 sampai P-14; AC-5)", () => {
  it("selalu sama untuk bank yang sama, dengan satu baris keterangan dan 58 pernyataan", () => {
    expect(teksSqlTambahan(JSON.parse(teksTambahan2) as BankAwal, KEDUA)).toBe(sql2);
    expect(pernyataan).toHaveLength(58);
    expect(sql2).toBe(
      [
        "-- Semai tambahan kedua Jejak Setara (lanjutan JS-05), dibuat oleh scripts/jejak-setara/semai.mjs dari server/jejak-setara/seed/bank-tambahan-2.json.",
        ...pernyataan,
        "",
      ].join("\n"),
    );
  });

  it("urutan: izin, 14 rujukan, kejadian dan versi bergantian, paket dengan 8 isinya, penanda, lalu penghapusan izin", () => {
    const jenis = pernyataan.map((s) => /^(?:INSERT INTO|DELETE FROM) (\w+) /.exec(s)?.[1]);
    expect(jenis).toEqual([
      "pengaturan",
      ...Array<string>(14).fill("rujukan"),
      ...Array.from({ length: 16 }, () => ["kejadian", "kejadian_versi"]).flat(),
      "paket",
      ...Array<string>(8).fill("paket_kejadian"),
      "pengaturan",
      "pengaturan",
    ]);
  });

  it("izin hanya bila penanda kedua belum ada, bank awal dan tambahan pertama sudah disemai, dan semua kode bebas (P-12)", () => {
    const daftar = (x: string[]) => x.map((v) => kutip(v)).join(", ");
    expect(pernyataan[0]).toBe(
      `INSERT INTO pengaturan (kunci, nilai_json) SELECT 'semai_tambahan_2_izin', '{}' WHERE ${BELUM} AND EXISTS (SELECT 1 FROM pengaturan WHERE kunci = 'semai_bank_awal') ` +
        `AND EXISTS (SELECT 1 FROM pengaturan WHERE kunci = 'semai_tambahan_1') ` +
        `AND NOT EXISTS (SELECT 1 FROM kejadian WHERE kode IN (${daftar(KODE)})) AND NOT EXISTS (SELECT 1 FROM rujukan WHERE id IN (${daftar(ID)})) ` +
        `AND NOT EXISTS (SELECT 1 FROM paket WHERE nama IN ('Paket variasi 8')) ON CONFLICT (kunci) DO NOTHING;`,
    );
  });

  it("sisipan lain hanya selama izin ada dan penanda belum ada; penanda hanya dengan izin; izin dihapus di akhir (P-12)", () => {
    for (const s of pernyataan.slice(1, -2)) {
      expect(s).toContain(SYARAT);
      expect(s).toContain(" SELECT ");
      expect(s).toContain(" WHERE ");
      expect(s).toMatch(/ON CONFLICT (\(id\) )?DO NOTHING;$/);
    }
    expect(pernyataan[56]).toBe(
      `INSERT INTO pengaturan (kunci, nilai_json) SELECT 'semai_tambahan_2', '{"versi":1,"rujukan":14,"kejadian":16,"paket":1}' WHERE ${IZIN} ON CONFLICT (kunci) DO NOTHING;`,
    );
    expect(pernyataan[57]).toBe("DELETE FROM pengaturan WHERE kunci = 'semai_tambahan_2_izin';");
  });

  it("nilai yang ditulis: rujukan 'belum', kejadian 'tinjau', versi kerja dengan catatan D-2, dan id tetap (P-13)", () => {
    tambahan2.rujukan.forEach((r, i) => {
      expect(pernyataan[1 + i]).toBe(
        `INSERT INTO rujukan (id, teks, sumber, status, catatan, kode_sehari) SELECT ${kutip(r.id)}, ${kutip(r.teks)}, ${kutip(r.sumber)}, 'belum', ${kutip(r.catatan)}, NULL WHERE ${SYARAT} ON CONFLICT (id) DO NOTHING;`,
      );
    });
    const k = tambahan2.kejadian[0];
    expect(pernyataan[15]).toBe(
      `INSERT INTO kejadian (id, kode, status, versi_terbit_id, pemilik_id, diubah_pada) SELECT '${idKejadian("K-41")}', 'K-41', 'tinjau', NULL, NULL, ${WAKTU} WHERE ${SYARAT} ON CONFLICT DO NOTHING;`,
    );
    expect(pernyataan[16]).toBe(
      `INSERT INTO kejadian_versi (id, kejadian_id, nomor, isi_json, jenis, dibuat_oleh, dibuat_pada, catatan_perubahan) SELECT '${idVersiPertama("K-41")}', k.id, 1, ${kutip(JSON.stringify(k))}, 'kerja', NULL, ${WAKTU}, 'Kejadian tambahan dari repositori (semai tambahan 2)' FROM kejadian k WHERE k.kode = 'K-41' AND ${SYARAT} AND NOT EXISTS (SELECT 1 FROM kejadian_versi v WHERE v.kejadian_id = k.id) ON CONFLICT DO NOTHING;`,
    );
    expect(pernyataan[47]).toBe(
      `INSERT INTO paket (id, nama, deskripsi, aktif) SELECT '${idPaket("Paket variasi 8")}', 'Paket variasi 8', 'Delapan kejadian dengan cara menjawab yang beragam, satu di setiap zona.', 1 WHERE ${SYARAT} ON CONFLICT DO NOTHING;`,
    );
    expect(pernyataan[48]).toBe(
      `INSERT INTO paket_kejadian (paket_id, kejadian_id, urutan) SELECT p.id, k.id, 1 FROM paket p, kejadian k WHERE p.id = '${idPaket("Paket variasi 8")}' AND k.kode = 'K-44' AND ${SYARAT} ON CONFLICT DO NOTHING;`,
    );
    expect(pernyataan[55]).toContain(`SELECT p.id, k.id, 8 FROM paket p, kejadian k WHERE p.id = '${idPaket("Paket variasi 8")}' AND k.kode = 'K-55' AND`);
  });

  it("id contoh sesuai spesifikasi, berbentuk UUID versi 5, dan tidak sama dengan id bank sebelumnya (P-13)", () => {
    expect(idKejadian("K-41")).toBe("a7cddc9f-2783-5679-933e-d78ee0ac9b16");
    expect(idVersiPertama("K-41")).toBe("2e95f04c-be4f-5804-b6be-3a41b0c3e5b0");
    expect(idKejadian("K-56")).toBe("ec8e7b16-2382-59e9-a964-9e6d67ff40ae");
    expect(idPaket("Paket variasi 8")).toBe("b7af5efd-943a-53ff-b9e7-d58aee945bec");
    const id = (b: BankAwal) => [...b.kejadian.flatMap((k) => [idKejadian(k.kode), idVersiPertama(k.kode)]), ...b.paket.map((p) => idPaket(p.nama))];
    const semua = [...id(awal), ...id(tambahan1), ...id(tambahan2)];
    expect(semua).toHaveLength(33 + 50 + 33);
    expect(new Set(semua).size).toBe(semua.length);
    for (const x of id(tambahan2)) expect(x).toMatch(POLA_UUID5);
  });

  it("tanpa BEGIN, COMMIT, atau kata terverifikasi; setiap pernyataan ≤ 100.000 byte (P-14)", () => {
    expect(/\b(BEGIN|COMMIT)\b/i.test(sql2)).toBe(false);
    expect(sql2.toLowerCase()).not.toContain("terverifikasi");
    for (const s of pernyataan) expect(Buffer.byteLength(s)).toBeLessThanOrEqual(100_000);
  });
});

// ---------------------------------------------------------------------------------------------
// Status dan pesan (P-15, P-16, P-20; AC-7)

const SELESAI_2 = "Semai tambahan kedua selesai. Kejadian tambahan kedua (14 rujukan, 16 kejadian, 1 paket) sudah ada di basis data ini; baris yang sudah ada tidak pernah ditimpa.";
const TIDAK_TERBACA_2 = "Status semai tambahan kedua tidak terbaca. Lihat daftar kejadian di konsol untuk memastikan K-41 sampai K-56 sudah ada.";
const BELUM_AWAL_2 = "Semai tambahan kedua ditunda: bank awal belum disemai di basis data ini.";
const BELUM_PERTAMA_2 = "Semai tambahan kedua ditunda: semai tambahan pertama belum ada di basis data ini.";
const ditunda2 = (daftar: string) =>
  `Semai tambahan kedua ditunda: ${daftar} sudah ada di basis data ini. Hapus di konsol bila itu hanya percobaan; bila tidak bisa dihapus, minta Sesi B menggeser nomornya. Deploy berikutnya akan mencoba lagi.`;
const SELESAI_1 = "Semai tambahan selesai. Kejadian tambahan (20 rujukan, 24 kejadian, 2 paket) sudah ada di basis data ini; baris yang sudah ada tidak pernah ditimpa.";

describe("status dan pesan semai tambahan kedua (P-15, P-16, P-20; AC-7)", () => {
  it("kueri status bank kedua: kolom sudah, awal, sebelum, dan ada (P-15)", () => {
    const daftar = (x: string[]) => x.map((v) => kutip(v)).join(", ");
    expect(sqlStatusTambahan(tambahan2, KEDUA)).toBe(
      "SELECT (SELECT count(*) FROM pengaturan WHERE kunci = 'semai_tambahan_2') AS sudah, " +
        "(SELECT count(*) FROM pengaturan WHERE kunci = 'semai_bank_awal') AS awal, " +
        "(SELECT count(*) FROM pengaturan WHERE kunci = 'semai_tambahan_1') AS sebelum, " +
        `(SELECT group_concat(x, ', ') FROM (SELECT kode AS x FROM kejadian WHERE kode IN (${daftar(KODE)}) ` +
        `UNION ALL SELECT id FROM rujukan WHERE id IN (${daftar(ID)}) ` +
        "UNION ALL SELECT nama FROM paket WHERE nama IN ('Paket variasi 8'))) AS ada;",
    );
    expect(sqlStatusTambahan(tambahan1)).not.toContain("sebelum");
  });

  const judul = "Semai tambahan kedua";
  it.each([
    [{ sudah: 1, awal: 1, sebelum: 1, ada: "K-41" }, SELESAI_2, false],
    [{ sudah: 0, awal: 0, sebelum: 0, ada: null }, BELUM_AWAL_2, true],
    [{ sudah: 0, awal: 1, sebelum: 0, ada: null }, BELUM_PERTAMA_2, true],
    [{ sudah: 0, awal: 1, sebelum: 1, ada: "Paket variasi 8, JR-44, K-56, K-41" }, ditunda2("K-41, K-56, JR-44, Paket variasi 8"), true],
    [{ sudah: 0, awal: 1, sebelum: 1, ada: null }, TIDAK_TERBACA_2, true],
    [{ sudah: 0, awal: 1, ada: null }, TIDAK_TERBACA_2, true],
    [null, TIDAK_TERBACA_2, true],
  ])("pesanStatusTambahan bank kedua (%j)", (baris, teks, peringatan) => {
    expect(pesanStatusTambahan(baris, tambahan2, KEDUA)).toEqual({ teks, peringatan, judul });
  });

  it("pesan bank pertama tidak berubah dan tidak membawa judul", () => {
    expect(pesanStatusTambahan({ sudah: 1, awal: 1, ada: null }, tambahan1)).toEqual({ teks: SELESAI_1, peringatan: false });
    expect(pesanStatusTambahan({ sudah: 1, awal: 1, ada: null }, tambahan1, PERTAMA)).toEqual({ teks: SELESAI_1, peringatan: false });
  });

  it("peringatan bank kedua diawali ::warning title=Semai tambahan kedua:: hanya di GitHub Actions (P-20)", () => {
    const pesan = pesanStatusTambahan({ sudah: 0, awal: 0, sebelum: 0, ada: null }, tambahan2, KEDUA);
    expect(barisCetakStatus(pesan, { GITHUB_ACTIONS: "true" })).toBe(`::warning title=Semai tambahan kedua::${BELUM_AWAL_2}`);
    expect(barisCetakStatus(pesan, {})).toBe(BELUM_AWAL_2);
    expect(barisCetakStatus({ teks: "x", peringatan: true }, { GITHUB_ACTIONS: "true" })).toBe("::warning title=Semai tambahan::x");
    expect(barisCetakStatus(pesanStatusTambahan({ sudah: 1, awal: 1, sebelum: 1, ada: null }, tambahan2, KEDUA), { GITHUB_ACTIONS: "true" })).toBe(SELESAI_2);
  });
});

// ---------------------------------------------------------------------------------------------
// Skenario SQL di SQLite (P-25; AC-6, AC-7)

type ModulSqlite = typeof import("node:sqlite");
type Basis = InstanceType<ModulSqlite["DatabaseSync"]>;
const sqlite = process.getBuiltinModule("node:sqlite") as ModulSqlite | undefined;
const FOLDER_MIGRASI = "server/jejak-setara/migrations";
const migrasi = existsSync(jalurRepo(FOLDER_MIGRASI)) ? readdirSync(jalurRepo(FOLDER_MIGRASI)).filter((n) => n.endsWith(".sql")).sort() : [];
const sqlTabel = migrasi.map((n) => bacaRepo(`${FOLDER_MIGRASI}/${n}`)).join("\n");

function basisBaru(): Basis {
  const { DatabaseSync } = sqlite as ModulSqlite;
  const db = new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys = ON;");
  db.exec(sqlTabel);
  return db;
}
const baris = (db: Basis, kueri: string) => db.prepare(kueri).all() as Record<string, unknown>[];
const jumlah = (db: Basis) =>
  Object.fromEntries(["rujukan", "kejadian", "kejadian_versi", "paket", "paket_kejadian", "pengaturan"].map((t) => [t, baris(db, `SELECT count(*) AS n FROM ${t}`)[0].n]));
const kunciPengaturan = (db: Basis) => baris(db, "SELECT kunci FROM pengaturan ORDER BY kunci").map((r) => r.kunci);
/** Isi tabel semai tanpa kolom waktu, untuk membandingkan dua basis data. */
const isi = (db: Basis) => ({
  rujukan: baris(db, "SELECT id, teks, sumber, status, catatan, kode_sehari FROM rujukan ORDER BY id"),
  kejadian: baris(db, "SELECT id, kode, status, versi_terbit_id, pemilik_id FROM kejadian ORDER BY kode"),
  versi: baris(
    db,
    "SELECT v.id, k.kode, v.nomor, v.isi_json, v.jenis, v.dibuat_oleh, v.catatan_perubahan FROM kejadian_versi v JOIN kejadian k ON k.id = v.kejadian_id ORDER BY k.kode, v.nomor",
  ),
  paket: baris(db, "SELECT id, nama, deskripsi, aktif FROM paket ORDER BY nama"),
  isiPaket: baris(db, "SELECT p.nama, k.kode, pk.urutan FROM paket_kejadian pk JOIN paket p ON p.id = pk.paket_id JOIN kejadian k ON k.id = pk.kejadian_id ORDER BY p.nama, pk.urutan"),
  pengaturan: baris(db, "SELECT kunci, nilai_json FROM pengaturan ORDER BY kunci"),
});
/** Seluruh isi tabel semai, termasuk waktu, diurutkan agar tidak bergantung pada urutan baris. */
const potret = (db: Basis) =>
  ["rujukan", "kejadian", "kejadian_versi", "paket", "paket_kejadian", "pengaturan"].map((t) =>
    baris(db, `SELECT * FROM ${t}`)
      .map((r) => JSON.stringify(r))
      .sort(),
  );
const status = (db: Basis) => db.prepare(sqlStatusTambahan(tambahan2, KEDUA)).get() as Record<string, unknown>;
const LENGKAP = { rujukan: 57, kejadian: 56, kejadian_versi: 56, paket: 4, paket_kejadian: 88, pengaturan: 3 };
const SEMUA = sqlAwal + sql1 + sql2;
/** Baris bank awal dan bank tambahan pertama saja, untuk memastikan bank lama tidak berubah. */
const saringLama = (x: ReturnType<typeof isi>) => ({
  rujukan: x.rujukan.filter((r) => !ID.includes(String(r.id))),
  kejadian: x.kejadian.filter((k) => !KODE.includes(String(k.kode))),
  versi: x.versi.filter((v) => !KODE.includes(String(v.kode))),
  paket: x.paket.filter((p) => p.nama !== "Paket variasi 8"),
  isiPaket: x.isiPaket.filter((p) => p.nama !== "Paket variasi 8"),
  pengaturan: x.pengaturan.filter((p) => !String(p.kunci).startsWith("semai_tambahan_2")),
});

if (!sqlite) it.skip("Dilewati: node:sqlite tidak tersedia (perlu Node 22.13 atau lebih baru).", () => {});
if (migrasi.length === 0) it.skip(`Belum tersedia: ${FOLDER_MIGRASI}/ belum berisi migrasi (dibuat di JS-03).`, () => {});

describe.skipIf(!sqlite || migrasi.length === 0)(`semai tambahan kedua di SQLite, tabel dari migrasi (${migrasi.join(", ")})`, () => {
  /** Hasil semai lengkap yang benar: dipakai skenario 1, 4, 5, 7, dan 8. */
  function periksaLengkap(db: Basis) {
    expect(jumlah(db)).toEqual(LENGKAP);
    expect(kunciPengaturan(db)).toEqual([PENANDA, PERTAMA.penanda, KEDUA.penanda]);
    const hasil = isi(db);
    expect(hasil.rujukan.filter((r) => ID.includes(String(r.id)))).toEqual(
      tambahan2.rujukan.map((r) => ({ id: r.id, teks: r.teks, sumber: r.sumber, status: "belum", catatan: r.catatan, kode_sehari: null })),
    );
    expect(hasil.kejadian.filter((k) => KODE.includes(String(k.kode)))).toEqual(
      tambahan2.kejadian.map((k) => ({ id: idKejadian(k.kode), kode: k.kode, status: "tinjau", versi_terbit_id: null, pemilik_id: null })),
    );
    const versi = hasil.versi.filter((v) => KODE.includes(String(v.kode)));
    expect(versi).toEqual(
      tambahan2.kejadian.map((k) => ({
        id: idVersiPertama(k.kode),
        kode: k.kode,
        nomor: 1,
        isi_json: JSON.stringify(k),
        jenis: "kerja",
        dibuat_oleh: null,
        catatan_perubahan: KEDUA.catatanVersi,
      })),
    );
    for (const v of versi) expect(skemaIsiKejadian.safeParse(JSON.parse(String(v.isi_json))).success, String(v.kode)).toBe(true);
    expect(hasil.paket.filter((p) => p.nama === "Paket variasi 8")).toEqual(PAKET.map((p) => ({ id: idPaket(p.nama), nama: p.nama, deskripsi: p.deskripsi, aktif: 1 })));
    expect(hasil.isiPaket.filter((x) => x.nama === "Paket variasi 8")).toEqual(PAKET[0].kejadian.map((kode, i) => ({ nama: "Paket variasi 8", kode, urutan: i + 1 })));
    expect(hasil.isiPaket.filter((x) => x.nama !== "Paket variasi 8").map((x) => x.nama)).toHaveLength(80);
    expect(hasil.pengaturan.find((x) => x.kunci === KEDUA.penanda)?.nilai_json).toBe('{"versi":1,"rujukan":14,"kejadian":16,"paket":1}');
    expect(status(db)).toMatchObject({ sudah: 1, awal: 1, sebelum: 1 });
    expect(pesanStatusTambahan(status(db), tambahan2, KEDUA).teks).toBe(SELESAI_2);
  }

  it("1. semai pertama: ketiga bank di basis data kosong menulis semuanya, tanpa izin yang tertinggal", () => {
    const db = basisBaru();
    db.exec(SEMUA);
    periksaLengkap(db);
    expect(baris(db, "SELECT count(*) AS n FROM kejadian WHERE kode IN ('K-01', 'K-40')")[0].n).toBe(2);
  });

  it("2. semai ulang tidak mengubah satu baris pun", () => {
    const db = basisBaru();
    db.exec(SEMUA);
    const sebelum = potret(db);
    db.exec(SEMUA);
    db.exec(sql2);
    expect(potret(db)).toEqual(sebelum);
  });

  it("3. suntingan konsol sesudah semai bertahan saat semai diulang", () => {
    const db = basisBaru();
    db.exec(SEMUA);
    db.exec(`UPDATE rujukan SET status = 'terverifikasi', diverifikasi_pada = 1 WHERE id = 'JR-44';
      UPDATE kejadian_versi SET isi_json = '{"disunting":true}' WHERE id = '${idVersiPertama("K-41")}';
      UPDATE kejadian SET status = 'arsip' WHERE kode = 'K-56';
      DELETE FROM paket_kejadian WHERE paket_id = '${idPaket("Paket variasi 8")}' AND kejadian_id = '${idKejadian("K-55")}';`);
    const sesudahSunting = potret(db);
    db.exec(SEMUA);
    expect(potret(db)).toEqual(sesudahSunting);
  });

  const TABRAKAN: [string, string, string, string][] = [
    ["kejadian K-41", "INSERT INTO kejadian (id, kode, status, diubah_pada) VALUES ('id-konsol', 'K-41', 'draf', 1);", "DELETE FROM kejadian WHERE id = 'id-konsol';", "K-41"],
    ["rujukan JR-44", "INSERT INTO rujukan (id, teks, sumber, status) VALUES ('JR-44', 'Teks buatan konsol', 'https://contoh.invalid', 'belum');", "DELETE FROM rujukan WHERE id = 'JR-44';", "JR-44"],
    [
      "paket bernama Paket variasi 8",
      "INSERT INTO paket (id, nama, deskripsi, aktif) VALUES ('paket-konsol', 'Paket variasi 8', 'Dibuat di konsol', 1);",
      "DELETE FROM paket WHERE id = 'paket-konsol';",
      "Paket variasi 8",
    ],
  ];

  for (const [nama, buat, hapus, kode] of TABRAKAN) {
    it(`4. tabrakan dengan ${nama}: bank kedua tidak menulis apa pun, bank pertama tetap lengkap, lalu lengkap sesudah dibereskan`, () => {
      const db = basisBaru();
      db.exec(sqlAwal + sql1);
      db.exec(buat);
      const sebelum = potret(db);
      db.exec(SEMUA);
      expect(potret(db)).toEqual(sebelum);
      expect(kunciPengaturan(db)).toEqual([PENANDA, PERTAMA.penanda]);
      expect(status(db)).toEqual({ sudah: 0, awal: 1, sebelum: 1, ada: kode });
      expect(pesanStatusTambahan(status(db), tambahan2, KEDUA)).toEqual({ teks: ditunda2(kode), peringatan: true, judul: KEDUA.judul });
      db.exec(hapus);
      db.exec(SEMUA);
      periksaLengkap(db);
    });
  }

  it("5. tambahan pertama belum disemai: bank awal dan kedua saja tidak menulis bank kedua, lalu lengkap sesudah ketiganya", () => {
    const db = basisBaru();
    db.exec(sqlAwal + sql2);
    expect(jumlah(db)).toEqual({ rujukan: 23, kejadian: 16, kejadian_versi: 16, paket: 1, paket_kejadian: 16, pengaturan: 1 });
    expect(status(db)).toEqual({ sudah: 0, awal: 1, sebelum: 0, ada: null });
    expect(pesanStatusTambahan(status(db), tambahan2, KEDUA).teks).toBe(BELUM_PERTAMA_2);
    db.exec(SEMUA);
    periksaLengkap(db);
  });

  it("6. bank awal belum disemai: bank kedua saja tidak menulis apa pun", () => {
    const db = basisBaru();
    db.exec(sql2);
    expect(jumlah(db)).toEqual({ rujukan: 0, kejadian: 0, kejadian_versi: 0, paket: 0, paket_kejadian: 0, pengaturan: 0 });
    expect(status(db)).toEqual({ sudah: 0, awal: 0, sebelum: 0, ada: null });
    expect(pesanStatusTambahan(status(db), tambahan2, KEDUA).teks).toBe(BELUM_AWAL_2);
  });

  it("7. semai terputus sesudah izin: semai berikutnya melengkapi semuanya (P-12)", () => {
    const acuan = basisBaru();
    acuan.exec(SEMUA);
    for (const potong of [1, 2, 20, 50, 57]) {
      const db = basisBaru();
      db.exec(sqlAwal + sql1);
      db.exec(pernyataan.slice(0, potong).join("\n"));
      expect(kunciPengaturan(db), `terputus sesudah ${potong} pernyataan`).toContain(KEDUA.izin);
      db.exec(SEMUA);
      periksaLengkap(db);
      expect(isi(db)).toEqual(isi(acuan));
    }
  });

  it("8. basis data yang sudah berisi bank awal dan tambahan pertama hanya mendapat bank kedua; baris lama tidak berubah", () => {
    const lama = basisBaru();
    lama.exec(sqlAwal + sql1);
    const db = basisBaru();
    db.exec(sqlAwal + sql1);
    const potretLama = potret(db).map((t) => t.filter((r) => !/K-4[1-9]|K-5[0-6]|JR-4[4-9]|JR-5[0-7]|Paket variasi 8|semai_tambahan_2/.test(r)));
    db.exec(SEMUA);
    periksaLengkap(db);
    expect(saringLama(isi(db))).toEqual(saringLama(isi(lama)));
    // Waktu baris lama juga tetap: tidak ada baris bank lama yang ditulis ulang.
    const sesudah = potret(db).map((t) => t.filter((r) => !/K-4[1-9]|K-5[0-6]|JR-4[4-9]|JR-5[0-7]|Paket variasi 8|semai_tambahan_2|b7af5efd|a7cddc9f/.test(r)));
    expect(sesudah.map((t) => t.length)).toEqual(potretLama.map((t) => t.length));
  });
});

// ---------------------------------------------------------------------------------------------
// Perintah semai dengan wrangler tiruan (P-17 sampai P-20; AC-8)

const SKRIP = jalurRepo("scripts/jejak-setara/semai.mjs");
const WRANGLER_DENGAN_D1 =
  '{\n  "name": "jejak-setara-lokal",\n  "main": "src/index.ts",\n  "d1_databases": [{ "binding": "DB", "database_name": "jejak-setara", "database_id": "contoh", "migrations_dir": "migrations" }]\n}\n';
/**
 * wrangler tiruan: mencatat argumen dan isi berkas SQL ke log, keluar dengan kode dari lingkungan, dan untuk
 * --command mencetak JSON dari lingkungan: TIRUAN_JSON_2 untuk kueri bank kedua, TIRUAN_JSON_1 untuk yang lain.
 */
const WRANGLER_TIRUAN = `const fs = require("node:fs");
const argumen = process.argv.slice(2);
const i = argumen.indexOf("--file");
fs.appendFileSync(process.env.TIRUAN_LOG, JSON.stringify({ argumen, sql: i >= 0 ? fs.readFileSync(argumen[i + 1], "utf8") : null }) + "\\n");
if (i >= 0) process.exit(Number(process.env.TIRUAN_KODE_FILE || 0));
const kedua = argumen.some((a) => a.includes("semai_tambahan_2"));
const kode = Number((kedua ? process.env.TIRUAN_KODE_STATUS_2 : process.env.TIRUAN_KODE_STATUS_1) || 0);
if (kode !== 0) process.exit(kode);
process.stdout.write((kedua ? process.env.TIRUAN_JSON_2 : process.env.TIRUAN_JSON_1) || "");
`;
const cermin = mkdtempSync(join(tmpdir(), "jejak-semai-tambahan-2-uji-"));
afterAll(() => rmSync(cermin, { recursive: true, force: true }));

/** Salinan kecil repositori: skrip semai, bank awal, bank tambahan (bila diberikan), wrangler.jsonc, dan wrangler tiruan. */
function salinan(nama: string, isi1: string | null, isi2: string | null): { akar: string; skrip: string; log: string } {
  const akar = join(cermin, nama);
  mkdirSync(join(akar, "scripts/jejak-setara"), { recursive: true });
  mkdirSync(join(akar, "server/jejak-setara/seed"), { recursive: true });
  mkdirSync(join(akar, "node_modules/wrangler/bin"), { recursive: true });
  cpSync(SKRIP, join(akar, "scripts/jejak-setara/semai.mjs"));
  writeFileSync(join(akar, "server/jejak-setara/wrangler.jsonc"), WRANGLER_DENGAN_D1);
  writeFileSync(join(akar, "server/jejak-setara/seed/bank-awal.json"), teksAwal);
  if (isi1 !== null) writeFileSync(join(akar, PERTAMA.jalur), isi1);
  if (isi2 !== null) writeFileSync(join(akar, KEDUA.jalur), isi2);
  writeFileSync(join(akar, "node_modules/wrangler/bin/wrangler.js"), WRANGLER_TIRUAN);
  return { akar, skrip: join(akar, "scripts/jejak-setara/semai.mjs"), log: join(akar, "tiruan.log") };
}
function jalankan(s: { akar: string; skrip: string; log: string }, argumen: string[], lingkungan: Record<string, string>) {
  return spawnSync(process.execPath, [s.skrip, ...argumen], {
    cwd: s.akar,
    encoding: "utf8",
    // Lingkungan uji ini sendiri tidak boleh ikut melewati semai tambahan, jadi variabelnya dikosongkan.
    env: { ...process.env, GITHUB_ACTIONS: "false", JEJAK_SEMAI_TANPA_TAMBAHAN: "", TIRUAN_LOG: s.log, ...lingkungan },
  });
}
const catatan = (log: string) =>
  existsSync(log)
    ? readFileSync(log, "utf8")
        .trim()
        .split("\n")
        .map((b) => JSON.parse(b) as { argumen: string[]; sql: string | null })
    : [];
const SELESAI_AWAL = "Semai selesai. Bank awal (23 rujukan, 16 kejadian, 1 paket) hanya ditulis bila basis data ini belum pernah disemai.";
const json = (baris: Record<string, unknown>) => JSON.stringify([{ results: [baris], success: true, meta: {} }]);
const JSON_SELESAI = { TIRUAN_JSON_1: json({ sudah: 1, awal: 1, ada: null }), TIRUAN_JSON_2: json({ sudah: 1, awal: 1, sebelum: 1, ada: null }) };
const DILEWATI = "Semai tambahan dilewati (JEJAK_SEMAI_TANPA_TAMBAHAN=1).";

describe("perintah semai dengan bank tambahan kedua (P-17 sampai P-20; AC-8)", () => {
  it("ketiga bank: satu berkas SQL berurutan, lalu satu kueri status per bank tambahan dengan bendera yang sama", () => {
    const s = salinan("ketiga-bank", teksTambahan1, teksTambahan2);
    const hasil = jalankan(s, ["--jalankan", "--", "--local", "--persist-to", "folder state"], JSON_SELESAI);
    expect(hasil.stderr).toBe("");
    expect(hasil.status).toBe(0);
    expect(hasil.stdout).toBe(`${SELESAI_AWAL}\n${SELESAI_1}\n${SELESAI_2}\n`);
    const log = catatan(s.log);
    expect(log).toHaveLength(3);
    expect(log[0].sql).toBe(sqlAwal + sql1 + sql2);
    expect(log[0].argumen.slice(-3)).toEqual(["--local", "--persist-to", "folder state"]);
    expect(log[1].argumen).toEqual(argumenStatusWrangler(sqlStatusTambahan(tambahan1), ["--local", "--persist-to", "folder state"]));
    expect(log[2].argumen).toEqual(argumenStatusWrangler(sqlStatusTambahan(tambahan2, KEDUA), ["--local", "--persist-to", "folder state"]));
  });

  it("bank kedua tidak sah: pesan galat bank kedua, kode 1, dan wrangler tidak dijalankan", () => {
    const s = salinan("kedua-tidak-sah", teksTambahan1, teksTambahan2.replace('"versi": 1', '"versi": 2'));
    const hasil = jalankan(s, ["--jalankan"], {});
    expect(hasil.stderr).toBe("Bank tambahan kedua tidak sah: versi bank harus 1. Jalankan content:check:jejak untuk rinciannya.\n");
    expect(hasil.stdout).toBe("");
    expect(hasil.status).toBe(1);
    expect(catatan(s.log)).toEqual([]);
  });

  it("bank kedua tanpa berkas bank pertama: SQL bank awal lalu kedua, satu kueri status, pesan tambahan pertama belum", () => {
    const s = salinan("kedua-saja", null, teksTambahan2);
    const hasil = jalankan(s, ["--jalankan"], { TIRUAN_JSON_2: json({ sudah: 0, awal: 1, sebelum: 0, ada: null }) });
    expect(hasil.status).toBe(0);
    expect(hasil.stdout).toBe(`${SELESAI_AWAL}\n${BELUM_PERTAMA_2}\n`);
    const log = catatan(s.log);
    expect(log.map((c) => c.sql)).toEqual([sqlAwal + sql2, null]);
  });

  it("bank kedua ditunda di GitHub Actions: peringatan berjudul Semai tambahan kedua, bank pertama tetap selesai, kode 0", () => {
    const s = salinan("kedua-ditunda-github", teksTambahan1, teksTambahan2);
    const hasil = jalankan(s, ["--jalankan", "--", "--remote", "--env", "uji"], {
      GITHUB_ACTIONS: "true",
      TIRUAN_JSON_1: JSON_SELESAI.TIRUAN_JSON_1,
      TIRUAN_JSON_2: json({ sudah: 0, awal: 1, sebelum: 1, ada: "JR-44, K-41" }),
    });
    expect(hasil.status).toBe(0);
    expect(hasil.stdout).toBe(`${SELESAI_AWAL}\n${SELESAI_1}\n::warning title=Semai tambahan kedua::${ditunda2("K-41, JR-44")}\n`);
    expect(catatan(s.log)[2].argumen.slice(-3)).toEqual(["--remote", "--env", "uji"]);
  });

  it.each([
    ["kueri status kedua gagal", { TIRUAN_KODE_STATUS_2: "1" }],
    ["keluaran kedua tidak terbaca", { TIRUAN_JSON_2: "Ini bukan JSON" }],
  ])("%s: pesan tidak terbaca bank kedua, kode tetap 0", (_, lingkungan) => {
    const s = salinan(`kedua-tidak-terbaca-${Object.keys(lingkungan)[0]}`, teksTambahan1, teksTambahan2);
    const hasil = jalankan(s, ["--jalankan"], { TIRUAN_JSON_1: JSON_SELESAI.TIRUAN_JSON_1, ...lingkungan });
    expect(hasil.status).toBe(0);
    expect(hasil.stdout).toBe(`${SELESAI_AWAL}\n${SELESAI_1}\n${TIDAK_TERBACA_2}\n`);
  });

  it("semai gagal: pesan gagal JS-05, kode mengikuti wrangler, dan tidak ada kueri status", () => {
    const s = salinan("ketiga-gagal", teksTambahan1, teksTambahan2);
    const hasil = jalankan(s, ["--jalankan"], { TIRUAN_KODE_FILE: "3" });
    expect(hasil.status).toBe(3);
    expect(hasil.stderr).toBe("Semai gagal (kode keluar 3). Lihat pesan wrangler di atas.\n");
    expect(hasil.stdout).toBe("");
    expect(catatan(s.log)).toHaveLength(1);
  });

  it("JEJAK_SEMAI_TANPA_TAMBAHAN=1: kedua bank dilewati (yang tidak sah pun tidak dibaca), SQL bank awal saja, satu pesan dilewati (P-19)", () => {
    const s = salinan("ketiga-dilewati", teksTambahan1, teksTambahan2.replace('"versi": 1', '"versi": 2'));
    const hasil = jalankan(s, ["--jalankan"], { JEJAK_SEMAI_TANPA_TAMBAHAN: "1", ...JSON_SELESAI });
    expect(hasil.status).toBe(0);
    expect(hasil.stderr).toBe("");
    expect(hasil.stdout).toBe(`${SELESAI_AWAL}\n${DILEWATI}\n`);
    expect(catatan(s.log).map((c) => c.sql)).toEqual([sqlAwal]);
    const keduaSaja = salinan("kedua-saja-dilewati", null, teksTambahan2);
    const hasilKedua = jalankan(keduaSaja, ["--jalankan"], { JEJAK_SEMAI_TANPA_TAMBAHAN: "1" });
    expect(hasilKedua.stdout).toBe(`${SELESAI_AWAL}\n${DILEWATI}\n`);
    expect(catatan(keduaSaja.log).map((c) => c.sql)).toEqual([sqlAwal]);
  });

  it("--sql tetap mencetak SQL bank awal saja walaupun kedua bank tambahan ada (P-17)", () => {
    const s = salinan("ketiga-sql", teksTambahan1, teksTambahan2);
    const hasil = jalankan(s, ["--sql"], {});
    expect(hasil.status).toBe(0);
    expect(hasil.stdout).toBe(sqlAwal);
  });
});
