// Uji bank tambahan ketiga dan semai tambahan ketiga (spesifikasi JS-05-semai-tambahan-3, P-1, P-6 sampai P-20,
// P-22, dan P-25; AC-1 dan AC-3 sampai AC-8, AC-13). SQL dijalankan di SQLite bawaan Node (node:sqlite) dengan tabel
// dari migrasi D1, seperti uji bank tambahan kedua. Perintah semai diuji pada salinan sementara repositori dengan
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
import { bacaBankAwal, bacaBankTambahan, bacaBankTambahan2, bacaBankTambahan3, bacaRepo, jalurRepo, JALUR_BANK_TAMBAHAN_3 } from "./naskah-urai";

const [PERTAMA, KEDUA, KETIGA] = DAFTAR_TAMBAHAN;
const { teks: teksAwal, bank: awal } = bacaBankAwal();
const { teks: teksTambahan1, bank: tambahan1 } = bacaBankTambahan();
const { teks: teksTambahan2, bank: tambahan2 } = bacaBankTambahan2();
const { teks: teksTambahan3, bank: tambahan3 } = bacaBankTambahan3();
const pernyataan: string[] = sqlSemaiTambahan(tambahan3, KETIGA);
const sql3: string = teksSqlTambahan(tambahan3, KETIGA);
const sql2: string = teksSqlTambahan(tambahan2, KEDUA);
const sql1: string = teksSqlTambahan(tambahan1);
const sqlAwal: string = teksSql(awal);
const KODE = Array.from({ length: 19 }, (_, i) => `K-${i + 57}`);
const ID = Array.from({ length: 16 }, (_, i) => `JR-${i + 58}`);
const WAKTU = "CAST(strftime('%s', 'now') AS INTEGER) * 1000";
const BELUM = "NOT EXISTS (SELECT 1 FROM pengaturan WHERE kunci = 'semai_tambahan_3')";
const IZIN = "EXISTS (SELECT 1 FROM pengaturan WHERE kunci = 'semai_tambahan_3_izin')";
const SYARAT = `${BELUM} AND ${IZIN}`;
const POLA_UUID5 = /^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const NAMA_PAKET = "Paket variasi 40";
const PAKET = [
  {
    nama: NAMA_PAKET,
    deskripsi: "Empat puluh kejadian dengan delapan cara menjawab, lima di setiap zona.",
    kejadian: ["K-01", "K-07", "K-09", "K-14", "K-16", ...Array.from({ length: 35 }, (_, i) => `K-${i + 41}`)],
  },
];
/**
 * SHA-256 SQL dan kueri status ketiga bank lama, dicatat dari semai.mjs di main commit b5aec20, sebelum semai.mjs
 * diubah (P-10, "Catatan acuan" spesifikasi).
 */
const SHA_LAMA = {
  awal: "aef837464bcdde4940b7d80a676521fd36d7feafae577c448b82b50c52a60abe",
  tambahan1: "7027835d8502a4aa405a10c84dba836e4c74dee6d65f2d7ce89460ba7b4a0f78",
  tambahan2: "316f70be5b23567d44f3274240964c4c439bef6ad23ac9db441cb1061c24a887",
  status1: "b193084b666eec04262086623a3d485cad2e5ff55c13421f2efa10fda5479bc8",
  status2: "1f7158452fa3173206de3ec85db973c3d929ea94d85ba90f68dc7051e7b048c2",
};
/** SHA-256 berkas ketiga bank lama di main commit b5aec20 (AC-13). */
const SHA_BERKAS = {
  awal: "f8cdc4b26e329defe14d7a05f63c0896c1e4fd98feb53fa67d3226239a09ddd1",
  tambahan1: "8c6a1f7f856b732527694b4bcf3acb1fd2ee9688d0b580a1f3647098db87e1e5",
  tambahan2: "8d33d250501d7b2b77d177d76a4b09a3e165923b6e53cdbd62db2677a92e5369",
};
const sha = (x: string | Buffer) => createHash("sha256").update(x).digest("hex");
const gabungan = (): BankAwal => ({
  versi: 1,
  rujukan: [...awal.rujukan, ...tambahan1.rujukan, ...tambahan2.rujukan, ...tambahan3.rujukan],
  kejadian: [...awal.kejadian, ...tambahan1.kejadian, ...tambahan2.kejadian, ...tambahan3.kejadian],
  paket: [...awal.paket, ...tambahan1.paket, ...tambahan2.paket, ...tambahan3.paket],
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
// Daftar bank tambahan (P-9, P-10; AC-5, AC-13)

describe("daftar bank tambahan di semai.mjs (P-9)", () => {
  it("entri ketiga dengan berkas, penanda, izin, syarat, judul, catatan versi, dan keterangan menurut spesifikasi", () => {
    expect(DAFTAR_TAMBAHAN).toHaveLength(3);
    expect([KETIGA.ke, KETIGA.jalur, KETIGA.penanda, KETIGA.izin, KETIGA.syarat, KETIGA.judul, KETIGA.nama]).toEqual([
      3,
      "server/jejak-setara/seed/bank-tambahan-3.json",
      "semai_tambahan_3",
      "semai_tambahan_3_izin",
      ["semai_bank_awal", "semai_tambahan_1", "semai_tambahan_2"],
      "Semai tambahan ketiga",
      "tambahan ketiga",
    ]);
    expect(KETIGA.catatanVersi).toBe("Kejadian tambahan dari repositori (semai tambahan 3)");
    expect(KETIGA.keterangan).toBe(
      "-- Semai tambahan ketiga Jejak Setara (lanjutan JS-05), dibuat oleh scripts/jejak-setara/semai.mjs dari server/jejak-setara/seed/bank-tambahan-3.json.",
    );
    expect(JALUR_BANK_TAMBAHAN_3).toBe(KETIGA.jalur);
    expect(Object.isFrozen(DAFTAR_TAMBAHAN) && DAFTAR_TAMBAHAN.every((t) => Object.isFrozen(t))).toBe(true);
  });

  it("SQL dan kueri status ketiga bank lama sama byte demi byte dengan main commit b5aec20 (P-10; AC-5)", () => {
    expect(sha(sqlAwal)).toBe(SHA_LAMA.awal);
    expect(sha(sql1)).toBe(SHA_LAMA.tambahan1);
    expect(sha(sql2)).toBe(SHA_LAMA.tambahan2);
    expect(sha(sqlStatusTambahan(tambahan1))).toBe(SHA_LAMA.status1);
    expect(sha(sqlStatusTambahan(tambahan2, KEDUA))).toBe(SHA_LAMA.status2);
  });

  it("berkas ketiga bank lama tidak berubah (AC-13)", () => {
    expect(sha(readFileSync(jalurRepo("server/jejak-setara/seed/bank-awal.json")))).toBe(SHA_BERKAS.awal);
    expect(sha(readFileSync(jalurRepo(PERTAMA.jalur)))).toBe(SHA_BERKAS.tambahan1);
    expect(sha(readFileSync(jalurRepo(KEDUA.jalur)))).toBe(SHA_BERKAS.tambahan2);
  });
});

// ---------------------------------------------------------------------------------------------
// Berkas bank tambahan ketiga (P-1, P-6, P-7; AC-1)

describe("berkas bank tambahan ketiga (P-1, P-6, P-7; AC-1)", () => {
  it("sah menurut skema dan diterima bacaBank", () => {
    expect(skemaBankAwal.safeParse(tambahan3).success).toBe(true);
    expect(bacaBank(teksTambahan3)).toEqual(tambahan3);
  });

  it("versi 1, 16 rujukan JR-58 sampai JR-73, dan 19 kejadian K-57 sampai K-75, berurutan", () => {
    expect(tambahan3.versi).toBe(1);
    expect(tambahan3.rujukan.map((r) => r.id)).toEqual(ID);
    expect(tambahan3.kejadian.map((k) => k.kode)).toEqual(KODE);
  });

  it("Paket variasi 40 menurut D-1 dan P-6", () => {
    expect(tambahan3.paket).toEqual(PAKET);
    expect(PAKET[0].kejadian).toHaveLength(40);
    expect(PAKET[0].deskripsi.length).toBe(71);
  });

  it("UTF-8 tanpa BOM, indentasi dua spasi, satu baris baru di akhir, tanpa kata terverifikasi", () => {
    const mentah = readFileSync(jalurRepo(JALUR_BANK_TAMBAHAN_3));
    expect(mentah.subarray(0, 3).equals(Buffer.from([0xef, 0xbb, 0xbf]))).toBe(false);
    expect(teksTambahan3).toBe(`${JSON.stringify(tambahan3, null, 2)}\n`);
    expect(teksTambahan3.toLowerCase()).not.toContain("terverifikasi");
  });

  it("urutan kolom sama dengan bank awal, dan Langkah 1 mengikuti Lampiran A JS-27", () => {
    for (const r of tambahan3.rujukan) expect(Object.keys(r)).toEqual(["id", "teks", "sumber", "kodeSehari", "catatan"]);
    for (const k of tambahan3.kejadian) {
      expect(Object.keys(k)).toEqual(Object.keys(awal.kejadian[0]));
      expect(Object.keys(k.langkah1), k.kode).toEqual(KOLOM_LANGKAH1[k.langkah1.bentuk ?? "satu"]);
      expect(Object.keys(k.langkah2)).toEqual(["pertanyaan", "opsi"]);
      expect(Object.keys(k.kartu)).toEqual(["hak", "kewajiban", "rujukan"]);
      for (const o of k.langkah2.opsi) expect(Object.keys(o)).toEqual(["id", "teks", "tingkat", "terjadi"]);
    }
    for (const p of tambahan3.paket) expect(Object.keys(p)).toEqual(["nama", "deskripsi", "kejadian"]);
  });
});

// ---------------------------------------------------------------------------------------------
// Gabungan keempat bank (P-8; AC-3, AC-4)

describe("gabungan keempat bank (P-8; AC-3, AC-4)", () => {
  it("periksaBank dengan KUNCI_ASET_DISETUJUI: 0 galat dan 0 peringatan", () => {
    expect(periksaBank(gabungan(), { kunciAset: new Set(KUNCI_ASET_DISETUJUI) })).toEqual([]);
  });

  it("setiap kejadian bank ketiga sah menurut skemaIsiKejadian dan lolos periksaKejadian tanpa temuan", () => {
    const rujukan = new Set(gabungan().rujukan.map((r) => r.id));
    for (const k of tambahan3.kejadian) {
      expect(skemaIsiKejadian.safeParse(k).success, k.kode).toBe(true);
      expect(periksaKejadian(k, { rujukan, kunciAset: new Set(KUNCI_ASET_DISETUJUI) }), k.kode).toEqual([]);
    }
  });

  it("kode kejadian, id rujukan, dan nama paket bank ketiga tidak sama dengan milik ketiga bank sebelumnya", () => {
    const lama = [awal, tambahan1, tambahan2];
    const kode = new Set(lama.flatMap((b) => b.kejadian.map((k) => k.kode)));
    const id = new Set(lama.flatMap((b) => b.rujukan.map((r) => r.id)));
    const paket = new Set(lama.flatMap((b) => b.paket.map((p) => p.nama)));
    for (const k of tambahan3.kejadian) expect(kode.has(k.kode), k.kode).toBe(false);
    for (const r of tambahan3.rujukan) expect(id.has(r.id), r.id).toBe(false);
    for (const p of tambahan3.paket) expect(paket.has(p.nama), p.nama).toBe(false);
  });

  const peta = bacaPeta(JSON.parse(bacaRepo("app/jejak-setara/peta/kampung.json")));
  const titikPerZona: Partial<Record<ZonaId, TitikPeta[]>> = {};
  for (const t of peta.titikKejadian) (titikPerZona[t.zona] ??= []).push(t);
  const jumlahTitik = Object.fromEntries(Object.entries(titikPerZona).map(([zona, daftar]) => [zona, daftar?.length ?? 0]));
  const semua = gabungan().kejadian;
  const zonaKode = new Map(semua.map((k) => [k.kode, k.zona]));
  const bentukKode = new Map(semua.map((k) => [k.kode, k.langkah1.bentuk ?? "satu"]));

  it("Paket variasi 40: lima kejadian per zona dan lima per bentuk, lolos periksaPaketPeta, dan tempatkanKejadian lengkap untuk tiga benih", () => {
    const p = PAKET[0];
    const zona = p.kejadian.map((kode) => zonaKode.get(kode) as ZonaId);
    for (const z of ["z1", "z2", "z3", "z4", "z5", "z6", "z7", "z8"]) expect(zona.filter((x) => x === z), z).toHaveLength(5);
    const perBentuk: Record<string, number> = {};
    for (const kode of p.kejadian) perBentuk[bentukKode.get(kode) ?? "-"] = (perBentuk[bentukKode.get(kode) ?? "-"] ?? 0) + 1;
    expect(perBentuk).toEqual({ satu: 5, dua: 5, kalimat: 5, beberapa: 5, kelompok: 5, urut: 5, pasang: 5, susun: 5 });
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
// SQL semai tambahan ketiga (P-11 sampai P-14; AC-5)

describe("SQL semai tambahan ketiga (P-11 sampai P-14; AC-5)", () => {
  it("selalu sama untuk bank yang sama, dengan satu baris keterangan dan 98 pernyataan", () => {
    expect(teksSqlTambahan(JSON.parse(teksTambahan3) as BankAwal, KETIGA)).toBe(sql3);
    expect(pernyataan).toHaveLength(98);
    expect(sql3).toBe([KETIGA.keterangan, ...pernyataan, ""].join("\n"));
  });

  it("urutan: izin, 16 rujukan, kejadian dan versi bergantian, paket dengan 40 isinya, penanda, lalu penghapusan izin", () => {
    const jenis = pernyataan.map((s) => /^(?:INSERT INTO|DELETE FROM) (\w+) /.exec(s)?.[1]);
    expect(jenis).toEqual([
      "pengaturan",
      ...Array<string>(16).fill("rujukan"),
      ...Array.from({ length: 19 }, () => ["kejadian", "kejadian_versi"]).flat(),
      "paket",
      ...Array<string>(40).fill("paket_kejadian"),
      "pengaturan",
      "pengaturan",
    ]);
  });

  it("izin hanya bila penanda ketiga belum ada, ketiga bank lama sudah disemai, dan semua kode bebas (P-12)", () => {
    const daftar = (x: string[]) => x.map((v) => kutip(v)).join(", ");
    expect(pernyataan[0]).toBe(
      `INSERT INTO pengaturan (kunci, nilai_json) SELECT 'semai_tambahan_3_izin', '{}' WHERE ${BELUM} AND EXISTS (SELECT 1 FROM pengaturan WHERE kunci = 'semai_bank_awal') ` +
        `AND EXISTS (SELECT 1 FROM pengaturan WHERE kunci = 'semai_tambahan_1') AND EXISTS (SELECT 1 FROM pengaturan WHERE kunci = 'semai_tambahan_2') ` +
        `AND NOT EXISTS (SELECT 1 FROM kejadian WHERE kode IN (${daftar(KODE)})) AND NOT EXISTS (SELECT 1 FROM rujukan WHERE id IN (${daftar(ID)})) ` +
        `AND NOT EXISTS (SELECT 1 FROM paket WHERE nama IN ('Paket variasi 40')) ON CONFLICT (kunci) DO NOTHING;`,
    );
  });

  it("sisipan lain hanya selama izin ada dan penanda belum ada; penanda hanya dengan izin; izin dihapus di akhir (P-12)", () => {
    for (const s of pernyataan.slice(1, -2)) {
      expect(s).toContain(SYARAT);
      expect(s).toContain(" SELECT ");
      expect(s).toContain(" WHERE ");
      expect(s).toMatch(/ON CONFLICT (\(id\) )?DO NOTHING;$/);
    }
    expect(pernyataan[96]).toBe(
      `INSERT INTO pengaturan (kunci, nilai_json) SELECT 'semai_tambahan_3', '{"versi":1,"rujukan":16,"kejadian":19,"paket":1}' WHERE ${IZIN} ON CONFLICT (kunci) DO NOTHING;`,
    );
    expect(pernyataan[97]).toBe("DELETE FROM pengaturan WHERE kunci = 'semai_tambahan_3_izin';");
  });

  it("nilai yang ditulis: rujukan 'belum', kejadian 'tinjau', versi kerja dengan catatan D-2, paket berisi kode lama dan baru (P-13)", () => {
    tambahan3.rujukan.forEach((r, i) => {
      expect(pernyataan[1 + i]).toBe(
        `INSERT INTO rujukan (id, teks, sumber, status, catatan, kode_sehari) SELECT ${kutip(r.id)}, ${kutip(r.teks)}, ${kutip(r.sumber)}, 'belum', ${kutip(r.catatan)}, NULL WHERE ${SYARAT} ON CONFLICT (id) DO NOTHING;`,
      );
    });
    const k = tambahan3.kejadian[0];
    expect(pernyataan[17]).toBe(
      `INSERT INTO kejadian (id, kode, status, versi_terbit_id, pemilik_id, diubah_pada) SELECT '${idKejadian("K-57")}', 'K-57', 'tinjau', NULL, NULL, ${WAKTU} WHERE ${SYARAT} ON CONFLICT DO NOTHING;`,
    );
    expect(pernyataan[18]).toBe(
      `INSERT INTO kejadian_versi (id, kejadian_id, nomor, isi_json, jenis, dibuat_oleh, dibuat_pada, catatan_perubahan) SELECT '${idVersiPertama("K-57")}', k.id, 1, ${kutip(JSON.stringify(k))}, 'kerja', NULL, ${WAKTU}, 'Kejadian tambahan dari repositori (semai tambahan 3)' FROM kejadian k WHERE k.kode = 'K-57' AND ${SYARAT} AND NOT EXISTS (SELECT 1 FROM kejadian_versi v WHERE v.kejadian_id = k.id) ON CONFLICT DO NOTHING;`,
    );
    expect(pernyataan[55]).toBe(
      `INSERT INTO paket (id, nama, deskripsi, aktif) SELECT '${idPaket(NAMA_PAKET)}', 'Paket variasi 40', 'Empat puluh kejadian dengan delapan cara menjawab, lima di setiap zona.', 1 WHERE ${SYARAT} ON CONFLICT DO NOTHING;`,
    );
    expect(pernyataan[56]).toBe(
      `INSERT INTO paket_kejadian (paket_id, kejadian_id, urutan) SELECT p.id, k.id, 1 FROM paket p, kejadian k WHERE p.id = '${idPaket(NAMA_PAKET)}' AND k.kode = 'K-01' AND ${SYARAT} ON CONFLICT DO NOTHING;`,
    );
    expect(pernyataan[61]).toContain(`SELECT p.id, k.id, 6 FROM paket p, kejadian k WHERE p.id = '${idPaket(NAMA_PAKET)}' AND k.kode = 'K-41' AND`);
    expect(pernyataan[95]).toContain(`SELECT p.id, k.id, 40 FROM paket p, kejadian k WHERE p.id = '${idPaket(NAMA_PAKET)}' AND k.kode = 'K-75' AND`);
  });

  it("id contoh sesuai spesifikasi, berbentuk UUID versi 5, dan tidak sama dengan id bank sebelumnya (P-13)", () => {
    expect(idKejadian("K-57")).toBe("c55fc502-85fe-5c1e-9ac3-e3cecf05367b");
    expect(idVersiPertama("K-57")).toBe("88d075f7-050e-58b8-9595-0010eb299205");
    expect(idKejadian("K-75")).toBe("6c0ba495-b73d-5dd3-9753-814f62995963");
    expect(idPaket(NAMA_PAKET)).toBe("ca862158-aa96-5d6f-be0e-4a6556bc5f45");
    const id = (b: BankAwal) => [...b.kejadian.flatMap((k) => [idKejadian(k.kode), idVersiPertama(k.kode)]), ...b.paket.map((p) => idPaket(p.nama))];
    const semua = [...id(awal), ...id(tambahan1), ...id(tambahan2), ...id(tambahan3)];
    expect(semua).toHaveLength(33 + 50 + 33 + 39);
    expect(new Set(semua).size).toBe(semua.length);
    for (const x of id(tambahan3)) expect(x).toMatch(POLA_UUID5);
  });

  it("tanpa BEGIN, COMMIT, atau kata terverifikasi; setiap pernyataan ≤ 100.000 byte (P-14)", () => {
    expect(/\b(BEGIN|COMMIT)\b/i.test(sql3)).toBe(false);
    expect(sql3.toLowerCase()).not.toContain("terverifikasi");
    for (const s of pernyataan) expect(Buffer.byteLength(s)).toBeLessThanOrEqual(100_000);
  });
});

// ---------------------------------------------------------------------------------------------
// Status dan pesan (P-15, P-16, P-20; AC-7)

const SELESAI_3 = "Semai tambahan ketiga selesai. Kejadian tambahan ketiga (16 rujukan, 19 kejadian, 1 paket) sudah ada di basis data ini; baris yang sudah ada tidak pernah ditimpa.";
const TIDAK_TERBACA_3 = "Status semai tambahan ketiga tidak terbaca. Lihat daftar kejadian di konsol untuk memastikan K-57 sampai K-75 sudah ada.";
const BELUM_AWAL_3 = "Semai tambahan ketiga ditunda: bank awal belum disemai di basis data ini.";
const BELUM_PERTAMA_3 = "Semai tambahan ketiga ditunda: semai tambahan pertama belum ada di basis data ini.";
const BELUM_KEDUA_3 = "Semai tambahan ketiga ditunda: semai tambahan kedua belum ada di basis data ini.";
const ditunda3 = (daftar: string) =>
  `Semai tambahan ketiga ditunda: ${daftar} sudah ada di basis data ini. Hapus di konsol bila itu hanya percobaan; bila tidak bisa dihapus, minta Sesi B menggeser nomornya. Deploy berikutnya akan mencoba lagi.`;
const SELESAI_2 = "Semai tambahan kedua selesai. Kejadian tambahan kedua (14 rujukan, 16 kejadian, 1 paket) sudah ada di basis data ini; baris yang sudah ada tidak pernah ditimpa.";
const BELUM_PERTAMA_2 = "Semai tambahan kedua ditunda: semai tambahan pertama belum ada di basis data ini.";
const SELESAI_1 = "Semai tambahan selesai. Kejadian tambahan (20 rujukan, 24 kejadian, 2 paket) sudah ada di basis data ini; baris yang sudah ada tidak pernah ditimpa.";

describe("status dan pesan semai tambahan ketiga (P-15, P-16, P-20; AC-7)", () => {
  it("kueri status bank ketiga: kolom sudah, awal, sebelum, sebelum_2, dan ada (P-15, D-5)", () => {
    const daftar = (x: string[]) => x.map((v) => kutip(v)).join(", ");
    expect(sqlStatusTambahan(tambahan3, KETIGA)).toBe(
      "SELECT (SELECT count(*) FROM pengaturan WHERE kunci = 'semai_tambahan_3') AS sudah, " +
        "(SELECT count(*) FROM pengaturan WHERE kunci = 'semai_bank_awal') AS awal, " +
        "(SELECT count(*) FROM pengaturan WHERE kunci = 'semai_tambahan_1') AS sebelum, " +
        "(SELECT count(*) FROM pengaturan WHERE kunci = 'semai_tambahan_2') AS sebelum_2, " +
        `(SELECT group_concat(x, ', ') FROM (SELECT kode AS x FROM kejadian WHERE kode IN (${daftar(KODE)}) ` +
        `UNION ALL SELECT id FROM rujukan WHERE id IN (${daftar(ID)}) ` +
        "UNION ALL SELECT nama FROM paket WHERE nama IN ('Paket variasi 40'))) AS ada;",
    );
    expect(sqlStatusTambahan(tambahan2, KEDUA)).not.toContain("sebelum_2");
  });

  const judul = "Semai tambahan ketiga";
  it.each([
    [{ sudah: 1, awal: 1, sebelum: 1, sebelum_2: 1, ada: "K-57" }, SELESAI_3, false],
    [{ sudah: 0, awal: 0, sebelum: 0, sebelum_2: 0, ada: null }, BELUM_AWAL_3, true],
    [{ sudah: 0, awal: 1, sebelum: 0, sebelum_2: 0, ada: null }, BELUM_PERTAMA_3, true],
    [{ sudah: 0, awal: 1, sebelum: 1, sebelum_2: 0, ada: null }, BELUM_KEDUA_3, true],
    [{ sudah: 0, awal: 1, sebelum: 1, sebelum_2: 1, ada: "Paket variasi 40, JR-58, K-75, K-57" }, ditunda3("K-57, K-75, JR-58, Paket variasi 40"), true],
    [{ sudah: 0, awal: 1, sebelum: 1, sebelum_2: 1, ada: null }, TIDAK_TERBACA_3, true],
    [{ sudah: 0, awal: 1, sebelum: 1, ada: null }, TIDAK_TERBACA_3, true],
    [null, TIDAK_TERBACA_3, true],
  ])("pesanStatusTambahan bank ketiga (%j)", (baris, teks, peringatan) => {
    expect(pesanStatusTambahan(baris, tambahan3, KETIGA)).toEqual({ teks, peringatan, judul });
  });

  it("pesan bank pertama dan kedua tidak berubah; bank kedua tidak membaca kolom sebelum_2", () => {
    expect(pesanStatusTambahan({ sudah: 1, awal: 1, ada: null }, tambahan1)).toEqual({ teks: SELESAI_1, peringatan: false });
    expect(pesanStatusTambahan({ sudah: 1, awal: 1, sebelum: 1, ada: null }, tambahan2, KEDUA)).toEqual({ teks: SELESAI_2, peringatan: false, judul: KEDUA.judul });
    expect(pesanStatusTambahan({ sudah: 0, awal: 1, sebelum: 0, ada: null }, tambahan2, KEDUA)).toEqual({ teks: BELUM_PERTAMA_2, peringatan: true, judul: KEDUA.judul });
  });

  it("peringatan bank ketiga diawali ::warning title=Semai tambahan ketiga:: hanya di GitHub Actions (P-20)", () => {
    const pesan = pesanStatusTambahan({ sudah: 0, awal: 1, sebelum: 1, sebelum_2: 0, ada: null }, tambahan3, KETIGA);
    expect(barisCetakStatus(pesan, { GITHUB_ACTIONS: "true" })).toBe(`::warning title=Semai tambahan ketiga::${BELUM_KEDUA_3}`);
    expect(barisCetakStatus(pesan, {})).toBe(BELUM_KEDUA_3);
    expect(barisCetakStatus(pesanStatusTambahan({ sudah: 1, awal: 1, sebelum: 1, sebelum_2: 1, ada: null }, tambahan3, KETIGA), { GITHUB_ACTIONS: "true" })).toBe(SELESAI_3);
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
const status = (db: Basis) => db.prepare(sqlStatusTambahan(tambahan3, KETIGA)).get() as Record<string, unknown>;
const LENGKAP = { rujukan: 73, kejadian: 75, kejadian_versi: 75, paket: 5, paket_kejadian: 128, pengaturan: 4 };
const LAMA = sqlAwal + sql1 + sql2;
const SEMUA = LAMA + sql3;
/** Baris ketiga bank lama saja, untuk memastikan bank lama tidak berubah. */
const saringLama = (x: ReturnType<typeof isi>) => ({
  rujukan: x.rujukan.filter((r) => !ID.includes(String(r.id))),
  kejadian: x.kejadian.filter((k) => !KODE.includes(String(k.kode))),
  versi: x.versi.filter((v) => !KODE.includes(String(v.kode))),
  paket: x.paket.filter((p) => p.nama !== NAMA_PAKET),
  isiPaket: x.isiPaket.filter((p) => p.nama !== NAMA_PAKET),
  pengaturan: x.pengaturan.filter((p) => !String(p.kunci).startsWith("semai_tambahan_3")),
});
/** Baris potret yang milik bank ketiga: kode, id, nama paket, penanda, atau id kejadian, versi, dan paket bank ketiga. */
const POLA_KETIGA = new RegExp(
  [
    "K-5[7-9]",
    "K-6\\d",
    "K-7[0-5]",
    "JR-5[89]",
    "JR-6\\d",
    "JR-7[0-3]",
    "Paket variasi 40",
    "semai_tambahan_3",
    ...KODE.flatMap((k) => [idKejadian(k), idVersiPertama(k)]),
    idPaket(NAMA_PAKET),
  ].join("|"),
);

if (!sqlite) it.skip("Dilewati: node:sqlite tidak tersedia (perlu Node 22.13 atau lebih baru).", () => {});
if (migrasi.length === 0) it.skip(`Belum tersedia: ${FOLDER_MIGRASI}/ belum berisi migrasi (dibuat di JS-03).`, () => {});

describe.skipIf(!sqlite || migrasi.length === 0)(`semai tambahan ketiga di SQLite, tabel dari migrasi (${migrasi.join(", ")})`, () => {
  /** Hasil semai lengkap yang benar: dipakai skenario 1, 4, 5, 8, dan 9. */
  function periksaLengkap(db: Basis) {
    expect(jumlah(db)).toEqual(LENGKAP);
    expect(kunciPengaturan(db)).toEqual([PENANDA, PERTAMA.penanda, KEDUA.penanda, KETIGA.penanda]);
    const hasil = isi(db);
    expect(hasil.rujukan.filter((r) => ID.includes(String(r.id)))).toEqual(
      tambahan3.rujukan.map((r) => ({ id: r.id, teks: r.teks, sumber: r.sumber, status: "belum", catatan: r.catatan, kode_sehari: null })),
    );
    expect(hasil.kejadian.filter((k) => KODE.includes(String(k.kode)))).toEqual(
      tambahan3.kejadian.map((k) => ({ id: idKejadian(k.kode), kode: k.kode, status: "tinjau", versi_terbit_id: null, pemilik_id: null })),
    );
    const versi = hasil.versi.filter((v) => KODE.includes(String(v.kode)));
    expect(versi).toEqual(
      tambahan3.kejadian.map((k) => ({
        id: idVersiPertama(k.kode),
        kode: k.kode,
        nomor: 1,
        isi_json: JSON.stringify(k),
        jenis: "kerja",
        dibuat_oleh: null,
        catatan_perubahan: KETIGA.catatanVersi,
      })),
    );
    for (const v of versi) expect(skemaIsiKejadian.safeParse(JSON.parse(String(v.isi_json))).success, String(v.kode)).toBe(true);
    expect(hasil.paket.filter((p) => p.nama === NAMA_PAKET)).toEqual(PAKET.map((p) => ({ id: idPaket(p.nama), nama: p.nama, deskripsi: p.deskripsi, aktif: 1 })));
    expect(hasil.isiPaket.filter((x) => x.nama === NAMA_PAKET)).toEqual(PAKET[0].kejadian.map((kode, i) => ({ nama: NAMA_PAKET, kode, urutan: i + 1 })));
    expect(hasil.isiPaket.filter((x) => x.nama !== NAMA_PAKET)).toHaveLength(88);
    expect(hasil.pengaturan.find((x) => x.kunci === KETIGA.penanda)?.nilai_json).toBe('{"versi":1,"rujukan":16,"kejadian":19,"paket":1}');
    expect(status(db)).toMatchObject({ sudah: 1, awal: 1, sebelum: 1, sebelum_2: 1 });
    expect(pesanStatusTambahan(status(db), tambahan3, KETIGA).teks).toBe(SELESAI_3);
  }

  it("1. semai pertama: keempat bank di basis data kosong menulis semuanya, tanpa izin yang tertinggal", () => {
    const db = basisBaru();
    db.exec(SEMUA);
    periksaLengkap(db);
    expect(baris(db, "SELECT count(*) AS n FROM kejadian WHERE kode IN ('K-01', 'K-40', 'K-56')")[0].n).toBe(3);
  });

  it("2. semai ulang tidak mengubah satu baris pun", () => {
    const db = basisBaru();
    db.exec(SEMUA);
    const sebelum = potret(db);
    db.exec(SEMUA);
    db.exec(sql3);
    expect(potret(db)).toEqual(sebelum);
  });

  it("3. suntingan konsol sesudah semai bertahan saat semai diulang", () => {
    const db = basisBaru();
    db.exec(SEMUA);
    db.exec(`UPDATE rujukan SET status = 'terverifikasi', diverifikasi_pada = 1 WHERE id = 'JR-58';
      UPDATE kejadian_versi SET isi_json = '{"disunting":true}' WHERE id = '${idVersiPertama("K-57")}';
      UPDATE kejadian SET status = 'arsip' WHERE kode = 'K-75';
      DELETE FROM paket_kejadian WHERE paket_id = '${idPaket(NAMA_PAKET)}' AND kejadian_id = '${idKejadian("K-74")}';`);
    const sesudahSunting = potret(db);
    db.exec(SEMUA);
    expect(potret(db)).toEqual(sesudahSunting);
  });

  const TABRAKAN: [string, string, string, string][] = [
    ["kejadian K-57", "INSERT INTO kejadian (id, kode, status, diubah_pada) VALUES ('id-konsol', 'K-57', 'draf', 1);", "DELETE FROM kejadian WHERE id = 'id-konsol';", "K-57"],
    ["rujukan JR-58", "INSERT INTO rujukan (id, teks, sumber, status) VALUES ('JR-58', 'Teks buatan konsol', 'https://contoh.invalid', 'belum');", "DELETE FROM rujukan WHERE id = 'JR-58';", "JR-58"],
    [
      "paket bernama Paket variasi 40",
      "INSERT INTO paket (id, nama, deskripsi, aktif) VALUES ('paket-konsol', 'Paket variasi 40', 'Dibuat di konsol', 1);",
      "DELETE FROM paket WHERE id = 'paket-konsol';",
      "Paket variasi 40",
    ],
  ];

  for (const [nama, buat, hapus, kode] of TABRAKAN) {
    it(`4. tabrakan dengan ${nama}: bank ketiga tidak menulis apa pun, ketiga bank lama tetap lengkap, lalu lengkap sesudah dibereskan`, () => {
      const db = basisBaru();
      db.exec(LAMA);
      db.exec(buat);
      const sebelum = potret(db);
      db.exec(SEMUA);
      expect(potret(db)).toEqual(sebelum);
      expect(kunciPengaturan(db)).toEqual([PENANDA, PERTAMA.penanda, KEDUA.penanda]);
      expect(status(db)).toEqual({ sudah: 0, awal: 1, sebelum: 1, sebelum_2: 1, ada: kode });
      expect(pesanStatusTambahan(status(db), tambahan3, KETIGA)).toEqual({ teks: ditunda3(kode), peringatan: true, judul: KETIGA.judul });
      db.exec(hapus);
      db.exec(SEMUA);
      periksaLengkap(db);
    });
  }

  it("5. tambahan kedua belum disemai: bank awal, pertama, dan ketiga saja tidak menulis bank ketiga, lalu lengkap sesudah keempatnya", () => {
    const db = basisBaru();
    db.exec(sqlAwal + sql1 + sql3);
    expect(jumlah(db)).toEqual({ rujukan: 43, kejadian: 40, kejadian_versi: 40, paket: 3, paket_kejadian: 80, pengaturan: 2 });
    expect(status(db)).toEqual({ sudah: 0, awal: 1, sebelum: 1, sebelum_2: 0, ada: null });
    expect(pesanStatusTambahan(status(db), tambahan3, KETIGA).teks).toBe(BELUM_KEDUA_3);
    db.exec(SEMUA);
    periksaLengkap(db);
  });

  it("6. tambahan pertama belum disemai: bank awal dan ketiga saja tidak menulis bank ketiga", () => {
    const db = basisBaru();
    db.exec(sqlAwal + sql3);
    expect(jumlah(db)).toEqual({ rujukan: 23, kejadian: 16, kejadian_versi: 16, paket: 1, paket_kejadian: 16, pengaturan: 1 });
    expect(status(db)).toEqual({ sudah: 0, awal: 1, sebelum: 0, sebelum_2: 0, ada: null });
    expect(pesanStatusTambahan(status(db), tambahan3, KETIGA).teks).toBe(BELUM_PERTAMA_3);
  });

  it("7. bank awal belum disemai: bank ketiga saja tidak menulis apa pun", () => {
    const db = basisBaru();
    db.exec(sql3);
    expect(jumlah(db)).toEqual({ rujukan: 0, kejadian: 0, kejadian_versi: 0, paket: 0, paket_kejadian: 0, pengaturan: 0 });
    expect(status(db)).toEqual({ sudah: 0, awal: 0, sebelum: 0, sebelum_2: 0, ada: null });
    expect(pesanStatusTambahan(status(db), tambahan3, KETIGA).teks).toBe(BELUM_AWAL_3);
  });

  it("8. semai terputus sesudah izin: semai berikutnya melengkapi semuanya (P-12)", () => {
    const acuan = basisBaru();
    acuan.exec(SEMUA);
    for (const potong of [1, 2, 20, 56, 80, 97]) {
      const db = basisBaru();
      db.exec(LAMA);
      db.exec(pernyataan.slice(0, potong).join("\n"));
      expect(kunciPengaturan(db), `terputus sesudah ${potong} pernyataan`).toContain(KETIGA.izin);
      db.exec(SEMUA);
      periksaLengkap(db);
      expect(isi(db)).toEqual(isi(acuan));
    }
  });

  it("9. basis data yang sudah berisi ketiga bank lama hanya mendapat bank ketiga; baris lama tidak berubah", () => {
    const lama = basisBaru();
    lama.exec(LAMA);
    const db = basisBaru();
    db.exec(LAMA);
    const potretLama = potret(db);
    db.exec(SEMUA);
    periksaLengkap(db);
    expect(saringLama(isi(db))).toEqual(saringLama(isi(lama)));
    // Waktu baris lama juga tetap: setiap baris lama masih ada persis sama, dan baris baru hanya milik bank ketiga.
    const sesudah = potret(db);
    sesudah.forEach((t, i) => {
      for (const r of potretLama[i]) expect(t, r.slice(0, 80)).toContain(r);
      for (const r of t.filter((x) => !potretLama[i].includes(x))) expect(POLA_KETIGA.test(r), r.slice(0, 80)).toBe(true);
    });
  });
});

// ---------------------------------------------------------------------------------------------
// Perintah semai dengan wrangler tiruan (P-17 sampai P-20; AC-8)

const SKRIP = jalurRepo("scripts/jejak-setara/semai.mjs");
const WRANGLER_DENGAN_D1 =
  '{\n  "name": "jejak-setara-lokal",\n  "main": "src/index.ts",\n  "d1_databases": [{ "binding": "DB", "database_name": "jejak-setara", "database_id": "contoh", "migrations_dir": "migrations" }]\n}\n';
/**
 * wrangler tiruan: mencatat argumen dan isi berkas SQL ke log, keluar dengan kode dari lingkungan, dan untuk
 * --command mencetak JSON dari lingkungan: TIRUAN_JSON_3 untuk kueri bank ketiga, TIRUAN_JSON_2 untuk bank kedua,
 * dan TIRUAN_JSON_1 untuk yang lain. Kueri bank ketiga juga menyebut penanda kedua, jadi bank ketiga diperiksa dulu.
 */
const WRANGLER_TIRUAN = `const fs = require("node:fs");
const argumen = process.argv.slice(2);
const i = argumen.indexOf("--file");
fs.appendFileSync(process.env.TIRUAN_LOG, JSON.stringify({ argumen, sql: i >= 0 ? fs.readFileSync(argumen[i + 1], "utf8") : null }) + "\\n");
if (i >= 0) process.exit(Number(process.env.TIRUAN_KODE_FILE || 0));
const ke = argumen.some((a) => a.includes("semai_tambahan_3")) ? 3 : argumen.some((a) => a.includes("semai_tambahan_2")) ? 2 : 1;
const kode = Number(process.env["TIRUAN_KODE_STATUS_" + ke] || 0);
if (kode !== 0) process.exit(kode);
process.stdout.write(process.env["TIRUAN_JSON_" + ke] || "");
`;
const cermin = mkdtempSync(join(tmpdir(), "jejak-semai-tambahan-3-uji-"));
afterAll(() => rmSync(cermin, { recursive: true, force: true }));

/** Salinan kecil repositori: skrip semai, bank awal, bank tambahan (bila diberikan), wrangler.jsonc, dan wrangler tiruan. */
function salinan(nama: string, isi1: string | null, isi2: string | null, isi3: string | null): { akar: string; skrip: string; log: string } {
  const akar = join(cermin, nama);
  mkdirSync(join(akar, "scripts/jejak-setara"), { recursive: true });
  mkdirSync(join(akar, "server/jejak-setara/seed"), { recursive: true });
  mkdirSync(join(akar, "node_modules/wrangler/bin"), { recursive: true });
  cpSync(SKRIP, join(akar, "scripts/jejak-setara/semai.mjs"));
  writeFileSync(join(akar, "server/jejak-setara/wrangler.jsonc"), WRANGLER_DENGAN_D1);
  writeFileSync(join(akar, "server/jejak-setara/seed/bank-awal.json"), teksAwal);
  if (isi1 !== null) writeFileSync(join(akar, PERTAMA.jalur), isi1);
  if (isi2 !== null) writeFileSync(join(akar, KEDUA.jalur), isi2);
  if (isi3 !== null) writeFileSync(join(akar, KETIGA.jalur), isi3);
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
const json = (b: Record<string, unknown>) => JSON.stringify([{ results: [b], success: true, meta: {} }]);
const JSON_SELESAI = {
  TIRUAN_JSON_1: json({ sudah: 1, awal: 1, ada: null }),
  TIRUAN_JSON_2: json({ sudah: 1, awal: 1, sebelum: 1, ada: null }),
  TIRUAN_JSON_3: json({ sudah: 1, awal: 1, sebelum: 1, sebelum_2: 1, ada: null }),
};
const DILEWATI = "Semai tambahan dilewati (JEJAK_SEMAI_TANPA_TAMBAHAN=1).";

describe("perintah semai dengan bank tambahan ketiga (P-17 sampai P-20; AC-8)", () => {
  it("keempat bank: satu berkas SQL berurutan, lalu satu kueri status per bank tambahan dengan bendera yang sama", () => {
    const s = salinan("keempat-bank", teksTambahan1, teksTambahan2, teksTambahan3);
    const bendera = ["--local", "--persist-to", "folder state"];
    const hasil = jalankan(s, ["--jalankan", "--", ...bendera], JSON_SELESAI);
    expect(hasil.stderr).toBe("");
    expect(hasil.status).toBe(0);
    expect(hasil.stdout).toBe(`${SELESAI_AWAL}\n${SELESAI_1}\n${SELESAI_2}\n${SELESAI_3}\n`);
    const log = catatan(s.log);
    expect(log).toHaveLength(4);
    expect(log[0].sql).toBe(sqlAwal + sql1 + sql2 + sql3);
    expect(log[0].argumen.slice(-3)).toEqual(bendera);
    expect(log[1].argumen).toEqual(argumenStatusWrangler(sqlStatusTambahan(tambahan1), bendera));
    expect(log[2].argumen).toEqual(argumenStatusWrangler(sqlStatusTambahan(tambahan2, KEDUA), bendera));
    expect(log[3].argumen).toEqual(argumenStatusWrangler(sqlStatusTambahan(tambahan3, KETIGA), bendera));
  });

  it("bank ketiga tidak sah: pesan galat bank ketiga, kode 1, dan wrangler tidak dijalankan", () => {
    const s = salinan("ketiga-tidak-sah", teksTambahan1, teksTambahan2, teksTambahan3.replace('"versi": 1', '"versi": 2'));
    const hasil = jalankan(s, ["--jalankan"], {});
    expect(hasil.stderr).toBe("Bank tambahan ketiga tidak sah: versi bank harus 1. Jalankan content:check:jejak untuk rinciannya.\n");
    expect(hasil.stdout).toBe("");
    expect(hasil.status).toBe(1);
    expect(catatan(s.log)).toEqual([]);
  });

  it("bank ketiga tanpa berkas bank kedua: SQL bank awal, pertama, lalu ketiga, dan pesan tambahan kedua belum", () => {
    const s = salinan("ketiga-tanpa-kedua", teksTambahan1, null, teksTambahan3);
    const hasil = jalankan(s, ["--jalankan"], { TIRUAN_JSON_1: JSON_SELESAI.TIRUAN_JSON_1, TIRUAN_JSON_3: json({ sudah: 0, awal: 1, sebelum: 1, sebelum_2: 0, ada: null }) });
    expect(hasil.status).toBe(0);
    expect(hasil.stdout).toBe(`${SELESAI_AWAL}\n${SELESAI_1}\n${BELUM_KEDUA_3}\n`);
    expect(catatan(s.log).map((c) => c.sql)).toEqual([sqlAwal + sql1 + sql3, null, null]);
  });

  it("bank ketiga ditunda di GitHub Actions: peringatan berjudul Semai tambahan ketiga, bank lama tetap selesai, kode 0", () => {
    const s = salinan("ketiga-ditunda-github", teksTambahan1, teksTambahan2, teksTambahan3);
    const hasil = jalankan(s, ["--jalankan", "--", "--remote", "--env", "uji"], {
      GITHUB_ACTIONS: "true",
      TIRUAN_JSON_1: JSON_SELESAI.TIRUAN_JSON_1,
      TIRUAN_JSON_2: JSON_SELESAI.TIRUAN_JSON_2,
      TIRUAN_JSON_3: json({ sudah: 0, awal: 1, sebelum: 1, sebelum_2: 1, ada: "JR-58, K-57" }),
    });
    expect(hasil.status).toBe(0);
    expect(hasil.stdout).toBe(`${SELESAI_AWAL}\n${SELESAI_1}\n${SELESAI_2}\n::warning title=Semai tambahan ketiga::${ditunda3("K-57, JR-58")}\n`);
    expect(catatan(s.log)[3].argumen.slice(-3)).toEqual(["--remote", "--env", "uji"]);
  });

  it.each([
    ["kueri status ketiga gagal", { TIRUAN_KODE_STATUS_3: "1" }],
    ["keluaran ketiga tidak terbaca", { TIRUAN_JSON_3: "Ini bukan JSON" }],
  ])("%s: pesan tidak terbaca bank ketiga, kode tetap 0", (_, lingkungan) => {
    const s = salinan(`ketiga-tidak-terbaca-${Object.keys(lingkungan)[0]}`, teksTambahan1, teksTambahan2, teksTambahan3);
    const hasil = jalankan(s, ["--jalankan"], { TIRUAN_JSON_1: JSON_SELESAI.TIRUAN_JSON_1, TIRUAN_JSON_2: JSON_SELESAI.TIRUAN_JSON_2, ...lingkungan });
    expect(hasil.status).toBe(0);
    expect(hasil.stdout).toBe(`${SELESAI_AWAL}\n${SELESAI_1}\n${SELESAI_2}\n${TIDAK_TERBACA_3}\n`);
  });

  it("semai gagal: pesan gagal JS-05, kode mengikuti wrangler, dan tidak ada kueri status", () => {
    const s = salinan("keempat-gagal", teksTambahan1, teksTambahan2, teksTambahan3);
    const hasil = jalankan(s, ["--jalankan"], { TIRUAN_KODE_FILE: "3" });
    expect(hasil.status).toBe(3);
    expect(hasil.stderr).toBe("Semai gagal (kode keluar 3). Lihat pesan wrangler di atas.\n");
    expect(hasil.stdout).toBe("");
    expect(catatan(s.log)).toHaveLength(1);
  });

  it("JEJAK_SEMAI_TANPA_TAMBAHAN=1: ketiga bank dilewati (yang tidak sah pun tidak dibaca), SQL bank awal saja, satu pesan dilewati (P-19)", () => {
    const s = salinan("keempat-dilewati", teksTambahan1, teksTambahan2, teksTambahan3.replace('"versi": 1', '"versi": 2'));
    const hasil = jalankan(s, ["--jalankan"], { JEJAK_SEMAI_TANPA_TAMBAHAN: "1", ...JSON_SELESAI });
    expect(hasil.status).toBe(0);
    expect(hasil.stderr).toBe("");
    expect(hasil.stdout).toBe(`${SELESAI_AWAL}\n${DILEWATI}\n`);
    expect(catatan(s.log).map((c) => c.sql)).toEqual([sqlAwal]);
  });

  it("--sql tetap mencetak SQL bank awal saja walaupun ketiga bank tambahan ada (P-17)", () => {
    const s = salinan("keempat-sql", teksTambahan1, teksTambahan2, teksTambahan3);
    const hasil = jalankan(s, ["--sql"], {});
    expect(hasil.status).toBe(0);
    expect(hasil.stdout).toBe(sqlAwal);
  });
});
