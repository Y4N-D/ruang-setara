// Rute latihan sendiri di atas D1 tiruan (node:sqlite) dan Durable Object tiruan (spesifikasi JS-28, P-2 sampai P-19;
// AC-2 sampai AC-6, AC-14): membuat, melihat, dan mencabut kode; memeriksa dan memulai; sisipan atomik dengan ketiga
// batas; hari WITA; sambungan; pembersihan harian; dan DARURAT.
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import worker from "../../../../server/jejak-setara/src/index";
import { D1Tiruan, sqlite } from "../akun/d1Tiruan";
import { POLA_KODE_LATIHAN } from "../../inti/latihan";
import type { IsiKejadian } from "../../inti/tipe";

type Env = Parameters<typeof worker.fetch>[1];
const ASAL = "http://127.0.0.1:4310";
const KUNCI = { KUNCI_SANDI: "kunci-sandi-uji", KUNCI_IP: "kunci-ip-uji", KUNCI_ADMIN: "kunci-admin-uji", ITERASI_SANDI: "1000" };
const BANK = JSON.parse(readFileSync("server/jejak-setara/seed/bank-awal.json", "utf8")) as { rujukan: { id: string; teks: string; sumber?: string }[]; kejadian: IsiKejadian[] };
const HARI = 86_400_000;

function lingkungan(lain: Record<string, unknown> = {}, inisialisasiOk = true) {
  const d1 = new D1Tiruan();
  const inisialisasi: Record<string, unknown>[] = [];
  let n = 0;
  const RUANG = {
    newUniqueId: () => ({ toString: () => `do-${++n}` }),
    idFromString: (s: string) => s,
    get: (id: unknown) => ({
      fetch: async (masuk: string | Request, init?: RequestInit) => {
        const url = typeof masuk === "string" ? masuk : masuk.url;
        if (url.endsWith("/inisialisasi")) {
          inisialisasi.push(JSON.parse(String(init?.body)) as Record<string, unknown>);
          return new Response(JSON.stringify({ ok: inisialisasiOk }), { status: inisialisasiOk ? 200 : 500 });
        }
        const peran = typeof masuk === "string" ? null : masuk.headers.get("X-Jejak-Peran");
        return new Response(JSON.stringify({ diteruskan: String(id), peran }), { status: 200 });
      },
    }),
  };
  const env = { LINGKUNGAN: "lokal", DB: d1, ASSETS: { fetch: async () => new Response("aset") }, RUANG, BATAS_MASUK: { limit: async () => ({ success: true }) }, ...KUNCI, ...lain } as unknown as Env;
  d1.basis.exec("INSERT INTO paket (id, nama, aktif) VALUES ('p-1', 'Paket inti kelas IX', 1), ('p-2', 'Paket belum siap', 1)");
  // Paket p-1 siap: dua kejadian bank awal yang terbit dengan rujukan terverifikasi.
  const pakai = BANK.kejadian.slice(0, 2);
  const rujukan = new Set(pakai.flatMap((k) => k.kartu.rujukan));
  for (const r of BANK.rujukan.filter((x) => rujukan.has(x.id))) {
    d1.basis.prepare("INSERT INTO rujukan (id, teks, sumber, status) VALUES (?, ?, 'sumber', 'terverifikasi')").run(r.id, r.teks);
  }
  pakai.forEach((isi, i) => {
    d1.basis.prepare("INSERT INTO kejadian (id, kode, status, diubah_pada) VALUES (?, ?, 'terbit', 1)").run(`k-${i}`, isi.kode);
    d1.basis.prepare("INSERT INTO kejadian_versi (id, kejadian_id, nomor, isi_json, jenis, dibuat_pada) VALUES (?, ?, 1, ?, 'terbit', 1)").run(`v-${i}`, `k-${i}`, JSON.stringify(isi));
    d1.basis.prepare("UPDATE kejadian SET versi_terbit_id = ? WHERE id = ?").run(`v-${i}`, `k-${i}`);
    d1.basis.prepare("INSERT INTO paket_kejadian (paket_id, kejadian_id, urutan) VALUES ('p-1', ?, ?)").run(`k-${i}`, i + 1);
  });
  d1.basis.exec("INSERT INTO kejadian (id, kode, status, diubah_pada) VALUES ('k-d', 'K-99', 'draf', 1)");
  d1.basis.exec("INSERT INTO paket_kejadian (paket_id, kejadian_id, urutan) VALUES ('p-2', 'k-d', 1)");
  return { d1, env, inisialisasi };
}

function minta(env: Env, metode: string, jalur: string, isi?: unknown, cookie?: string, tajuk: Record<string, string> = {}): Promise<Response> {
  const h: Record<string, string> = { ...tajuk };
  if (metode !== "GET") Object.assign(h, { "X-Jejak": "1", Origin: ASAL }, tajuk);
  if (cookie) h.Cookie = cookie;
  return worker.fetch(new Request(ASAL + jalur, { method: metode, headers: h, body: isi === undefined ? undefined : typeof isi === "string" ? isi : JSON.stringify(isi) }), env);
}
const cookieDari = (j: Response) => (j.headers.get("Set-Cookie") ?? "").split(";")[0];

async function admin(env: Env): Promise<string> {
  const awal = await worker.fetch(
    new Request(`${ASAL}/api/admin-awal`, {
      method: "POST",
      headers: { "X-Jejak-Kunci-Admin": KUNCI.KUNCI_ADMIN },
      body: JSON.stringify({ email: "admin@sekolah.sch.id", sandi: "sandi-awal-12345", namaTampilan: "Admin" }),
    }),
    env,
  );
  expect(awal.status).toBe(200);
  const sementara = cookieDari(await minta(env, "POST", "/api/masuk", { email: "admin@sekolah.sch.id", sandi: "sandi-awal-12345" }));
  return cookieDari(await minta(env, "POST", "/api/sandi", { sandiBaru: "kalimat sandi admin" }, sementara));
}

async function guru(env: Env, cookieAdmin: string, email: string, nama: string): Promise<string> {
  const akun = await minta(env, "POST", "/api/akun", { email, namaTampilan: nama, peran: "guru", peninjau: false }, cookieAdmin);
  expect(akun.status).toBe(201);
  const { sandiSementara } = (await akun.json()) as { sandiSementara: string };
  const sementara = cookieDari(await minta(env, "POST", "/api/masuk", { email, sandi: sandiSementara }));
  return cookieDari(await minta(env, "POST", "/api/sandi", { sandiBaru: `kalimat sandi ${nama}` }, sementara));
}

const BARU = { label: "  IX B  ", paketId: "p-1", masaHari: 7, batasHarian: 60 };
type KodeJson = { id: string; kode: string; label: string; status: string; berlakuSampai: number; dibuatPada: number; hariIni: number; tujuhHari: { mulai: number; selesai: number }; guru?: string | null };
async function buatKode(env: Env, cookie: string, isi: Record<string, unknown> = {}): Promise<KodeJson> {
  const j = await minta(env, "POST", "/api/latihan", { ...BARU, ...isi }, cookie);
  expect(j.status).toBe(201);
  return ((await j.json()) as { latihan: KodeJson }).latihan;
}
const mulai = (env: Env, kode: string, isi: unknown = { durasiMenit: 5, avatar: 3 }, tajuk: Record<string, string> = {}) =>
  minta(env, "POST", `/api/publik/latihan/${kode}/mulai`, isi, undefined, tajuk);
const galat = async (j: Response) => ((await j.json()) as { galat: { kode: string; pesan: string } }).galat;

afterEach(() => vi.useRealTimers());

describe.skipIf(!sqlite)("JS-28: kode latihan dari konsol (P-2 sampai P-7; AC-2, AC-3)", () => {
  it("membuat kode: 201 dengan kode 6 karakter, label dipangkas, dan berlaku sampai sesuai masa", async () => {
    const { env } = lingkungan();
    const c = await admin(env);
    const k = await buatKode(env, c);
    expect(k.kode).toMatch(POLA_KODE_LATIHAN);
    expect(k.label).toBe("IX B");
    expect(k.status).toBe("aktif");
    expect(k.berlakuSampai - k.dibuatPada).toBe(7 * HARI);
    expect((await buatKode(env, c, { masaHari: 1 })).berlakuSampai - Date.now()).toBeLessThanOrEqual(HARI);
  });

  it("isian tidak sah: 400 dengan isian yang tepat; masa di luar pilihan 400; paket belum siap 409", async () => {
    const { env } = lingkungan();
    const c = await admin(env);
    const isianDari = async (isi: Record<string, unknown>) => {
      const j = await minta(env, "POST", "/api/latihan", { ...BARU, ...isi }, c);
      expect(j.status).toBe(400);
      return ((await j.json()) as { isian?: string[] }).isian;
    };
    expect(await isianDari({ label: "   " })).toEqual(["label"]);
    expect(await isianDari({ label: "a".repeat(41) })).toEqual(["label"]);
    expect(await isianDari({ batasHarian: 9 })).toEqual(["batas"]);
    expect(await isianDari({ batasHarian: 201, label: "" })).toEqual(["label", "batas"]);
    expect(await isianDari({ masaHari: 2 })).toBeUndefined();
    expect(await isianDari({ paketId: "tidak-ada" })).toBeUndefined();
    const belum = await minta(env, "POST", "/api/latihan", { ...BARU, paketId: "p-2" }, c);
    expect(belum.status).toBe(409);
    expect(await galat(belum)).toEqual({ kode: "PAKET_BELUM_SIAP", pesan: "Paket ini belum siap: semua kejadiannya harus terbit dengan rujukan terverifikasi." });
  });

  it("guru paling banyak 5 kode aktif; admin tidak dibatasi; kode yang dicabut atau berakhir tidak dihitung", async () => {
    const { d1, env } = lingkungan();
    const a = await admin(env);
    const g = await guru(env, a, "guru@sekolah.sch.id", "Bu Sari");
    const kode = [];
    for (let i = 0; i < 5; i++) kode.push(await buatKode(env, g));
    const keenam = await minta(env, "POST", "/api/latihan", BARU, g);
    expect(keenam.status).toBe(409);
    expect(await galat(keenam)).toEqual({ kode: "LATIHAN_TERLALU_BANYAK", pesan: "Kamu sudah punya 5 kode latihan aktif. Cabut salah satu dulu." });
    expect((await minta(env, "POST", `/api/latihan/${kode[0].id}/cabut`, {}, g)).status).toBe(200);
    await buatKode(env, g);
    d1.basis.prepare("UPDATE latihan SET berlaku_sampai = 1 WHERE id = ?").run(kode[1].id);
    await buatKode(env, g);
    for (let i = 0; i < 7; i++) await buatKode(env, a);
  });

  it("daftar: guru hanya kodenya; admin semua dengan nama guru dan ringkasan; cabut milik guru lain 404; cabut dua kali 200", async () => {
    const { d1, env } = lingkungan({ LATIHAN_HARIAN_MAKS: "120" });
    const a = await admin(env);
    const g1 = await guru(env, a, "sari@sekolah.sch.id", "Bu Sari");
    const g2 = await guru(env, a, "budi@sekolah.sch.id", "Pak Budi");
    const k1 = await buatKode(env, g1, { label: "Milik Sari" });
    const k2 = await buatKode(env, g2, { label: "Milik Budi" });
    const daftar = async (c: string) => (await (await minta(env, "GET", "/api/latihan", undefined, c)).json()) as { latihan: KodeJson[]; ringkasan?: Record<string, number> };
    const d1Sari = await daftar(g1);
    expect(d1Sari.latihan.map((k) => k.label)).toEqual(["Milik Sari"]);
    expect(d1Sari.latihan[0]).not.toHaveProperty("guru");
    expect(d1Sari.ringkasan).toBeUndefined();
    const dAdmin = await daftar(a);
    expect(dAdmin.latihan.map((k) => [k.label, k.guru])).toEqual([
      ["Milik Budi", "Pak Budi"],
      ["Milik Sari", "Bu Sari"],
    ]);
    expect(dAdmin.ringkasan).toEqual({ sesi: 0, permintaan: 0, gbDetik: 0, hariIni: 0, harianMaks: 120 });
    const lain = await minta(env, "POST", `/api/latihan/${k2.id}/cabut`, {}, g1);
    expect(lain.status).toBe(404);
    expect(await galat(lain)).toEqual({ kode: "LATIHAN_TIDAK_ADA", pesan: "Kode latihan tidak ditemukan." });
    const c1 = await minta(env, "POST", `/api/latihan/${k1.id}/cabut`, {}, g1);
    expect(c1.status).toBe(200);
    const dicabut = ((await c1.json()) as { latihan: KodeJson & { dicabutPada: number } }).latihan;
    expect(dicabut.status).toBe("dicabut");
    const c2 = await minta(env, "POST", `/api/latihan/${k1.id}/cabut`, {}, g1);
    expect(((await c2.json()) as { latihan: { dicabutPada: number } }).latihan.dicabutPada).toBe(dicabut.dicabutPada);
    expect((await minta(env, "POST", `/api/latihan/${k2.id}/cabut`, {}, a)).status).toBe(200);
    // Aktif dulu, lalu terbaru; yang dicabut lebih dari 30 hari lalu tidak tampil.
    const k3 = await buatKode(env, g1, { label: "Baru" });
    expect((await daftar(g1)).latihan.map((k) => [k.label, k.status])).toEqual([
      ["Baru", "aktif"],
      ["Milik Sari", "dicabut"],
    ]);
    d1.basis.prepare("UPDATE latihan SET dicabut_pada = ? WHERE id = ?").run(Date.now() - 31 * HARI, k1.id);
    expect((await daftar(g1)).latihan.map((k) => k.id)).toEqual([k3.id]);
    // Tanpa sesi, tanpa CSRF, dan tanpa izin.
    expect((await minta(env, "GET", "/api/latihan")).status).toBe(401);
    expect((await minta(env, "POST", "/api/latihan", BARU, g1, { "X-Jejak": "0" })).status).toBe(403);
    expect((await minta(env, "DELETE", "/api/latihan", undefined, g1)).status).toBe(405);
  });
});

describe.skipIf(!sqlite)("JS-28: memeriksa dan memulai latihan (P-13 sampai P-17, P-19; AC-4, AC-5)", () => {
  it("periksa: 200 dengan label, paket, dan durasi; kode tidak sah, dicabut, atau berakhir 404; harian 0 → 503; paket tidak siap 409", async () => {
    const { d1, env } = lingkungan();
    const c = await admin(env);
    const k = await buatKode(env, c);
    const j = await minta(env, "GET", `/api/publik/latihan/${k.kode.toLowerCase()}`);
    expect(j.status).toBe(200);
    expect(await j.json()).toEqual({ ada: true, label: "IX B", paket: { nama: "Paket inti kelas IX", jumlahKejadian: 2 }, durasi: [5, 10] });
    const tidakAda = await minta(env, "GET", "/api/publik/latihan/ZZZZZZ");
    expect(tidakAda.status).toBe(404);
    expect(await galat(tidakAda)).toEqual({ kode: "LATIHAN_TIDAK_ADA", pesan: "Kode latihan tidak ditemukan atau sudah tidak berlaku. Tanyakan kepada gurumu." });
    expect((await minta(env, "GET", "/api/publik/latihan/ABC")).status).toBe(404);
    const mati = await minta({ ...env, LATIHAN_HARIAN_MAKS: "0" } as Env, "GET", `/api/publik/latihan/${k.kode}`);
    expect(mati.status).toBe(503);
    expect((await galat(mati)).kode).toBe("LATIHAN_MATI");
    d1.basis.exec("UPDATE rujukan SET status = 'belum'");
    const belum = await minta(env, "GET", `/api/publik/latihan/${k.kode}`);
    expect(belum.status).toBe(409);
    expect(await galat(belum)).toEqual({ kode: "LATIHAN_BELUM_SIAP", pesan: "Latihan ini belum bisa dipakai. Beri tahu gurumu." });
    d1.basis.exec("UPDATE rujukan SET status = 'terverifikasi'");
    d1.basis.prepare("UPDATE latihan SET berlaku_sampai = ? WHERE id = ?").run(Date.now() - 1, k.id);
    expect((await minta(env, "GET", `/api/publik/latihan/${k.kode}`)).status).toBe(404);
    expect((await mulai(env, k.kode)).status).toBe(404);
  });

  it("mulai: Origin, isi, Durable Object mode latihan, baris sesi tanpa data pemain, dan inisialisasi gagal", async () => {
    const { d1, env, inisialisasi } = lingkungan();
    const c = await admin(env);
    const k = await buatKode(env, c);
    expect((await mulai(env, k.kode, undefined, { Origin: "https://contoh.test" })).status).toBe(403);
    expect((await mulai(env, k.kode, { durasiMenit: 15, avatar: 1 })).status).toBe(400);
    expect((await mulai(env, k.kode, `{"durasiMenit":5,"avatar":1,"x":"${"a".repeat(200)}"}`)).status).toBe(400);
    expect((await mulai(env, k.kode, { durasiMenit: 5, avatar: 1, nama: "Andi" })).status).toBe(400);
    const j = await mulai(env, k.kode, { durasiMenit: 10, avatar: 6 });
    expect(j.status).toBe(201);
    const { sesiId, tambahan } = (await j.json()) as { sesiId: string; tambahan: number };
    expect(tambahan).toBe(3);
    expect(inisialisasi).toHaveLength(1);
    const data = inisialisasi[0] as { ruangId: string; kode: string; pengaturan: Record<string, unknown>; latihan: Record<string, unknown>; kejadian: unknown[] };
    expect(data.ruangId).toBe("");
    expect(data.kode).toBe("");
    expect(data.pengaturan).toEqual({ durasiMenit: 10, batasPemain: 1, batasTerlambatMenit: 0, skillAktif: ["lari", "kompas", "petunjuk", "teropong", "angkot"], modeNomorAbsen: false, uji: false, modeNama: "daftar" });
    expect(data.latihan).toEqual({ sesiId, latihanId: k.id, judulPaket: "Paket inti kelas IX", avatar: 6 });
    expect(data.kejadian).toHaveLength(2);
    const sesi = d1.basis.prepare("SELECT * FROM latihan_sesi").all();
    expect(sesi).toEqual([expect.objectContaining({ id: sesiId, latihan_id: k.id, do_id: "do-1", durasi_menit: 10, selesai_pada: null, ditutup_pada: null, pemakaian_json: null })]);
    expect(Object.keys(sesi[0] as object).sort()).toEqual(["dibuat_pada", "ditutup_pada", "do_id", "durasi_menit", "hari", "id", "latihan_id", "pemakaian_json", "selesai_pada"]);
    expect(d1.basis.prepare("SELECT COUNT(*) AS n FROM ruang").get()).toEqual({ n: 0 });

    const gagal = lingkungan({}, false);
    const c2 = await admin(gagal.env);
    const k2 = await buatKode(gagal.env, c2);
    const jg = await mulai(gagal.env, k2.kode);
    expect(jg.status).toBe(503);
    expect(await galat(jg)).toEqual({ kode: "LATIHAN_GAGAL", pesan: "Latihan gagal dimulai. Coba lagi." });
    expect(gagal.d1.basis.prepare("SELECT ditutup_pada IS NOT NULL AS tutup FROM latihan_sesi").all()).toEqual([{ tutup: 1 }]);
  });

  it("batas kode, batas harian lingkungan, dan batas aktif masing-masing 2: permintaan ketiga ditolak dengan kode P-17", async () => {
    const kodeLatihan = async (lain: Record<string, unknown>) => {
      const l = lingkungan(lain);
      const c = await admin(l.env);
      const k = await buatKode(l.env, c);
      return { ...l, k };
    };
    // Batas kode 2 (diubah langsung; isian konsol paling kecil 10).
    const a = await kodeLatihan({});
    a.d1.basis.prepare("UPDATE latihan SET batas_harian = 2 WHERE id = ?").run(a.k.id);
    for (let i = 0; i < 2; i++) expect((await mulai(a.env, a.k.kode)).status).toBe(201);
    const ka = await mulai(a.env, a.k.kode);
    expect(ka.status).toBe(429);
    expect(await galat(ka)).toEqual({ kode: "LATIHAN_KODE_PENUH", pesan: "Kode latihan ini sudah mencapai batas hari ini. Coba lagi besok." });
    // Harian lingkungan 2: dihitung lintas kode, dan sesi yang sudah ditutup tetap dihitung.
    const b = await kodeLatihan({ LATIHAN_HARIAN_MAKS: "2" });
    expect((await mulai(b.env, b.k.kode)).status).toBe(201);
    b.d1.basis.exec("UPDATE latihan_sesi SET ditutup_pada = 1");
    expect((await mulai(b.env, b.k.kode)).status).toBe(201);
    const kb = await mulai(b.env, b.k.kode);
    expect(kb.status).toBe(503);
    expect(await galat(kb)).toEqual({ kode: "LATIHAN_PENUH", pesan: "Latihan sedang penuh hari ini. Coba lagi besok." });
    // Aktif 2: sesi yang ditutup atau dibuat lebih dari 30 menit lalu tidak dihitung.
    const c = await kodeLatihan({ LATIHAN_AKTIF_MAKS: "2" });
    for (let i = 0; i < 2; i++) expect((await mulai(c.env, c.k.kode)).status).toBe(201);
    const kc = await mulai(c.env, c.k.kode);
    expect(kc.status).toBe(503);
    expect(await galat(kc)).toEqual({ kode: "LATIHAN_SIBUK", pesan: "Sedang banyak yang berlatih. Coba lagi beberapa menit lagi." });
    c.d1.basis.prepare("UPDATE latihan_sesi SET dibuat_pada = ? WHERE rowid = 1").run(Date.now() - 31 * 60_000);
    expect((await mulai(c.env, c.k.kode)).status).toBe(201);
    c.d1.basis.exec("UPDATE latihan_sesi SET ditutup_pada = 1");
    expect((await mulai(c.env, c.k.kode)).status).toBe(201);
  });

  it("20 permintaan serentak dengan sisa kuota 1 menghasilkan tepat satu sesi", async () => {
    const { d1, env } = lingkungan({ LATIHAN_HARIAN_MAKS: "5" });
    const c = await admin(env);
    const k = await buatKode(env, c);
    for (let i = 0; i < 4; i++) expect((await mulai(env, k.kode)).status).toBe(201);
    const hasil = await Promise.all(Array.from({ length: 20 }, () => mulai(env, k.kode)));
    expect(hasil.filter((j) => j.status === 201)).toHaveLength(1);
    expect(hasil.filter((j) => j.status === 503)).toHaveLength(19);
    expect(d1.basis.prepare("SELECT COUNT(*) AS n FROM latihan_sesi").get()).toEqual({ n: 5 });
  });

  it("hari WITA: hitungan hari ini berganti pukul 00.00 WITA (16.00 UTC)", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-16T15:58:00Z"));
    const { d1, env } = lingkungan();
    const c = await admin(env);
    const k = await buatKode(env, c);
    d1.basis.prepare("UPDATE latihan SET batas_harian = 1 WHERE id = ?").run(k.id);
    expect((await mulai(env, k.kode)).status).toBe(201);
    expect((await mulai(env, k.kode)).status).toBe(429);
    const hariIni = async () => ((await (await minta(env, "GET", "/api/latihan", undefined, c)).json()) as { latihan: KodeJson[] }).latihan[0];
    expect(await hariIni()).toMatchObject({ hariIni: 1, tujuhHari: { mulai: 1, selesai: 0 } });
    vi.setSystemTime(new Date("2026-12-16T16:00:00Z"));
    expect(await hariIni()).toMatchObject({ hariIni: 0, tujuhHari: { mulai: 1, selesai: 0 } });
    expect((await mulai(env, k.kode)).status).toBe(201);
    expect(d1.basis.prepare("SELECT hari FROM latihan_sesi ORDER BY dibuat_pada").all()).toEqual([{ hari: "2026-12-16" }, { hari: "2026-12-17" }]);
    // 7 hari terakhir pada 17 Des WITA: 11–17 Des. Sesi bertanggal 11 Des dihitung, 10 Des tidak.
    d1.basis.exec("UPDATE latihan_sesi SET selesai_pada = 1, hari = '2026-12-11' WHERE hari = '2026-12-16'");
    expect(await hariIni()).toMatchObject({ hariIni: 1, tujuhHari: { mulai: 2, selesai: 1 } });
    d1.basis.exec("UPDATE latihan_sesi SET hari = '2026-12-10' WHERE hari = '2026-12-11'");
    expect(await hariIni()).toMatchObject({ hariIni: 1, tujuhHari: { mulai: 1, selesai: 0 } });
  });

  it("sambungan /ws/latihan/: Origin asing 403, sesi tidak ada atau ditutup 404 LATIHAN_BERAKHIR, selain itu diteruskan sebagai pemain", async () => {
    const { d1, env } = lingkungan();
    const c = await admin(env);
    const k = await buatKode(env, c);
    const { sesiId } = (await (await mulai(env, k.kode)).json()) as { sesiId: string };
    const ws = (id: string, asal = ASAL) => worker.fetch(new Request(`${ASAL}/ws/latihan/${id}?tambahan=3`, { headers: { Upgrade: "websocket", Origin: asal } }), env);
    expect((await ws(sesiId, "https://contoh.test")).status).toBe(403);
    expect((await worker.fetch(new Request(`${ASAL}/ws/latihan/${sesiId}`), env)).status).toBe(426);
    const terus = await ws(sesiId);
    expect(await terus.json()).toEqual({ diteruskan: "do-1", peran: "pemain" });
    const lain = await ws("00000000-0000-4000-8000-000000000000");
    expect(lain.status).toBe(404);
    expect(await galat(lain)).toEqual({ kode: "LATIHAN_BERAKHIR", pesan: "Latihan ini sudah berakhir." });
    d1.basis.exec("UPDATE latihan_sesi SET ditutup_pada = 1");
    expect((await ws(sesiId)).status).toBe(404);
  });

  it("DARURAT: semua rute latihan dijawab 503 LAYANAN_BERHENTI", async () => {
    const { env } = lingkungan({ DARURAT: "1" });
    for (const [metode, jalur] of [
      ["GET", "/api/latihan"],
      ["GET", "/api/publik/latihan/ABCDEF"],
      ["POST", "/api/publik/latihan/ABCDEF/mulai"],
      ["GET", "/ws/latihan/00000000-0000-4000-8000-000000000000"],
    ]) {
      const j = await minta(env, metode, jalur, metode === "POST" ? {} : undefined);
      expect(j.status, jalur).toBe(503);
      expect((await galat(j)).kode).toBe("LAYANAN_BERHENTI");
    }
  });
});

describe.skipIf(!sqlite)("JS-28: ringkasan admin dan pembersihan harian (P-11, P-12; AC-14)", () => {
  it("ringkasan 30 hari dari pemakaian_json; sesi lama ditandai ditutup; kode lewat 30 hari dihapus beserta sesinya", async () => {
    const { d1, env } = lingkungan({ LATIHAN_HARIAN_MAKS: "120" });
    const c = await admin(env);
    const k1 = await buatKode(env, c, { label: "Lama" });
    const k2 = await buatKode(env, c, { label: "Baru" });
    for (const k of [k1, k1, k2]) expect((await mulai(env, k.kode)).status).toBe(201);
    const sekarang = Date.now();
    d1.basis.prepare("UPDATE latihan_sesi SET pemakaian_json = ?, selesai_pada = ?, ditutup_pada = ? WHERE latihan_id = ?").run(
      JSON.stringify({ perkiraanPermintaan: 250, aktifMs: 600_000 }),
      sekarang,
      sekarang,
      k1.id,
    );
    const r = ((await (await minta(env, "GET", "/api/latihan", undefined, c)).json()) as { ringkasan: Record<string, number> }).ringkasan;
    expect(r).toEqual({ sesi: 3, permintaan: 500, gbDetik: 150, hariIni: 3, harianMaks: 120 });
    // Sesi k2 dibuat 2 jam lalu tanpa ditutup; k1 dicabut 31 hari lalu.
    d1.basis.prepare("UPDATE latihan_sesi SET dibuat_pada = ? WHERE latihan_id = ?").run(sekarang - 2 * 3_600_000, k2.id);
    d1.basis.prepare("UPDATE latihan SET dicabut_pada = ? WHERE id = ?").run(sekarang - 31 * HARI, k1.id);
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    await worker.scheduled({} as ScheduledController, env);
    expect(log.mock.calls.map((x) => JSON.parse(String(x[0]))).find((x) => x.tugas === "bersihkan_latihan")).toEqual({ tugas: "bersihkan_latihan", sesiDitutup: 1, sesiDihapus: 2, kodeDihapus: 1 });
    log.mockRestore();
    expect(d1.basis.prepare("SELECT label FROM latihan").all()).toEqual([{ label: "Baru" }]);
    expect(d1.basis.prepare("SELECT ditutup_pada IS NOT NULL AS tutup FROM latihan_sesi").all()).toEqual([{ tutup: 1 }]);
  });
});

// -------------------------------------------------------------------------------------------
// JS-28 T-1: latihan tanpa kode (P-T10 sampai P-T21; AC-30 sampai AC-32).

const UMUM = { LATIHAN_UMUM_HARIAN_MAKS: "15", LATIHAN_UMUM_AKTIF_MAKS: "5" };
const nyalakan = (env: Env, cookie: string, paketId = "p-1") => minta(env, "PUT", "/api/latihan/umum", { paketId }, cookie);
const mulaiUmum = (env: Env, isi: unknown = { durasiMenit: 5, avatar: 2 }) => minta(env, "POST", "/api/publik/latihan/umum/mulai", isi);
type UmumJson = { nyala: boolean; paket: { id: string; nama: string; siap: boolean } | null; harianMaks: number; aktifMaks: number; hariIni?: number; tujuhHari?: { mulai: number; selesai: number } };
const daftar = async (env: Env, cookie: string) => (await (await minta(env, "GET", "/api/latihan", undefined, cookie)).json()) as { latihan: KodeJson[]; umum: UmumJson };

describe.skipIf(!sqlite)("JS-28 T-1: latihan tanpa kode di konsol (P-T10, P-T11, P-T16 sampai P-T19; AC-31)", () => {
  it("admin menyalakan, mengganti paket, dan mematikan; baris tanpa kode tersembunyi dan tidak bisa dicabut; log audit berisi id paket", async () => {
    const { d1, env } = lingkungan({ LATIHAN_HARIAN_MAKS: "120", LATIHAN_AKTIF_MAKS: "40", LATIHAN_UMUM_HARIAN_MAKS: "60", LATIHAN_UMUM_AKTIF_MAKS: "20" });
    const c = await admin(env);
    expect((await daftar(env, c)).umum).toEqual({ nyala: false, paket: null, harianMaks: 60, aktifMaks: 20, hariIni: 0, tujuhHari: { mulai: 0, selesai: 0 } });
    // Tanpa CSRF, paket belum siap, dan paket tidak ada.
    expect((await minta(env, "PUT", "/api/latihan/umum", { paketId: "p-1" }, c, { "X-Jejak": "" })).status).toBe(403);
    const belum = await nyalakan(env, c, "p-2");
    expect(belum.status).toBe(409);
    expect((await galat(belum)).kode).toBe("PAKET_BELUM_SIAP");
    expect((await nyalakan(env, c, "tidak-ada")).status).toBe(400);
    expect((await minta(env, "GET", "/api/latihan/umum", undefined, c)).status).toBe(405);
    const j = await nyalakan(env, c);
    expect(j.status).toBe(200);
    expect(((await j.json()) as { umum: UmumJson }).umum).toMatchObject({ nyala: true, paket: { id: "p-1", nama: "Paket inti kelas IX", siap: true } });
    const baris = d1.basis.prepare("SELECT id, kode, label, paket_id, batas_harian, berlaku_sampai - dibuat_pada AS masa, dicabut_pada FROM latihan").all() as Record<string, unknown>[];
    expect(baris).toHaveLength(1);
    expect(baris[0]).toMatchObject({ label: "Latihan tanpa kode", paket_id: "p-1", batas_harian: 60, masa: 100 * 365 * HARI, dicabut_pada: null });
    expect(String(baris[0].kode)).toMatch(POLA_KODE_LATIHAN);
    expect(JSON.parse(String((d1.basis.prepare("SELECT nilai_json FROM pengaturan WHERE kunci = 'latihan_umum'").get() as { nilai_json: string }).nilai_json))).toEqual({ latihanId: baris[0].id, nyala: true });
    // P-T11: tidak tampil di tabel kode, tidak bisa dicabut, dan kodenya ditolak di jalur kode.
    expect((await daftar(env, c)).latihan).toEqual([]);
    expect((await minta(env, "POST", `/api/latihan/${String(baris[0].id)}/cabut`, {}, c)).status).toBe(404);
    expect((await minta(env, "GET", `/api/publik/latihan/${String(baris[0].kode)}`)).status).toBe(404);
    expect((await mulai(env, String(baris[0].kode))).status).toBe(404);
    // Mengganti paket mengubah baris yang sama; nyala lagi tanpa log bila sudah nyala dan paketnya sama.
    d1.basis.exec("INSERT INTO paket (id, nama, aktif) VALUES ('p-3', 'Paket kedua', 1)");
    d1.basis.exec("INSERT INTO paket_kejadian (paket_id, kejadian_id, urutan) VALUES ('p-3', 'k-0', 1)");
    expect((await nyalakan(env, c, "p-3")).status).toBe(200);
    expect((await nyalakan(env, c, "p-3")).status).toBe(200);
    expect(d1.basis.prepare("SELECT COUNT(*) AS n, MAX(paket_id) AS p FROM latihan").get()).toEqual({ n: 1, p: "p-3" });
    // Mematikan dua kali hanya menulis satu log; menyalakan lagi memakai baris yang sama.
    for (let i = 0; i < 2; i++) {
      const m = await minta(env, "POST", "/api/latihan/umum/matikan", {}, c);
      expect(m.status).toBe(200);
      expect(((await m.json()) as { umum: UmumJson }).umum.nyala).toBe(false);
    }
    expect((await nyalakan(env, c, "p-1")).status).toBe(200);
    expect(d1.basis.prepare("SELECT COUNT(*) AS n FROM latihan").get()).toEqual({ n: 1 });
    const log = d1.basis.prepare("SELECT aksi, rincian_json FROM log_audit WHERE aksi LIKE 'latihan.%' ORDER BY rowid").all() as { aksi: string; rincian_json: string }[];
    expect(log.map((x) => [x.aksi, JSON.parse(x.rincian_json)])).toEqual([
      ["latihan.umum_nyala", { paketId: "p-1" }],
      ["latihan.umum_paket", { paketId: "p-3" }],
      ["latihan.umum_mati", { paketId: "p-3" }],
      ["latihan.umum_paket", { paketId: "p-1" }],
      ["latihan.umum_nyala", { paketId: "p-1" }],
    ]);
  });

  it("guru hanya membaca keadaan tanpa hitungan; PUT dan matikan dari guru 403; batas server 0 menolak menyalakan", async () => {
    const { env } = lingkungan(UMUM);
    const c = await admin(env);
    const g = await guru(env, c, "sari@sekolah.sch.id", "Bu Sari");
    expect((await daftar(env, g)).umum).toEqual({ nyala: false, paket: null, harianMaks: 15, aktifMaks: 5 });
    expect((await nyalakan(env, g)).status).toBe(403);
    expect((await minta(env, "POST", "/api/latihan/umum/matikan", {}, g)).status).toBe(403);
    expect((await nyalakan(env, c)).status).toBe(200);
    expect((await daftar(env, g)).umum).toEqual({ nyala: true, paket: { id: "p-1", nama: "Paket inti kelas IX", siap: true }, harianMaks: 15, aktifMaks: 5 });
    const nol = await nyalakan({ ...env, LATIHAN_UMUM_HARIAN_MAKS: "0" } as Env, c);
    expect(nol.status).toBe(409);
    expect(await galat(nol)).toEqual({ kode: "LATIHAN_UMUM_TIDAK_BISA", pesan: "Batas latihan tanpa kode di server bernilai 0, jadi latihan tanpa kode tidak bisa dinyalakan." });
    // Nilai di atas batas lingkungan dijepit (P-T14), dan variabel kosong berarti 0.
    expect((await daftar({ ...env, LATIHAN_HARIAN_MAKS: "8", LATIHAN_UMUM_HARIAN_MAKS: "50" } as Env, c)).umum.harianMaks).toBe(8);
    expect((await daftar({ ...env, LATIHAN_UMUM_HARIAN_MAKS: undefined } as Env, c)).umum.harianMaks).toBe(0);
  });
});

describe.skipIf(!sqlite)("JS-28 T-1: memeriksa dan memulai latihan tanpa kode (P-T12 sampai P-T15; AC-30)", () => {
  it("periksa dan mulai: mati 404, harian 0 503, belum siap 409, nyala 200; Durable Object memakai baris tanpa kode", async () => {
    const { d1, env, inisialisasi } = lingkungan(UMUM);
    const c = await admin(env);
    const mati = await minta(env, "GET", "/api/publik/latihan/umum");
    expect(mati.status).toBe(404);
    expect(await galat(mati)).toEqual({ kode: "LATIHAN_UMUM_MATI", pesan: "Latihan tanpa kode sedang tidak tersedia. Pakai kode latihan dari gurumu." });
    expect((await mulaiUmum(env)).status).toBe(404);
    expect((await nyalakan(env, c)).status).toBe(200);
    const j = await minta(env, "GET", "/api/publik/latihan/umum");
    expect(j.status).toBe(200);
    expect(await j.json()).toEqual({ ada: true, umum: true, label: "", paket: { nama: "Paket inti kelas IX", jumlahKejadian: 2 }, durasi: [5, 10] });
    expect((await galat(await minta({ ...env, LATIHAN_HARIAN_MAKS: "0" } as Env, "GET", "/api/publik/latihan/umum"))).kode).toBe("LATIHAN_MATI");
    expect((await galat(await minta({ ...env, LATIHAN_UMUM_HARIAN_MAKS: "0" } as Env, "GET", "/api/publik/latihan/umum"))).kode).toBe("LATIHAN_UMUM_MATI");
    expect((await minta(env, "POST", "/api/publik/latihan/umum/mulai", { durasiMenit: 5, avatar: 1 }, undefined, { Origin: "https://contoh.test" })).status).toBe(403);
    const m = await mulaiUmum(env, { durasiMenit: 10, avatar: 4 });
    expect(m.status).toBe(201);
    const { sesiId } = (await m.json()) as { sesiId: string };
    const idUmum = (d1.basis.prepare("SELECT id FROM latihan").get() as { id: string }).id;
    expect((inisialisasi[0] as { latihan: unknown }).latihan).toEqual({ sesiId, latihanId: idUmum, judulPaket: "Paket inti kelas IX", avatar: 4 });
    expect(Object.keys(d1.basis.prepare("SELECT * FROM latihan_sesi").get() as object).sort()).toEqual(["dibuat_pada", "ditutup_pada", "do_id", "durasi_menit", "hari", "id", "latihan_id", "pemakaian_json", "selesai_pada"]);
    d1.basis.exec("UPDATE rujukan SET status = 'belum'");
    expect((await galat(await minta(env, "GET", "/api/publik/latihan/umum"))).kode).toBe("LATIHAN_BELUM_SIAP");
    expect((await daftar(env, c)).umum.paket?.siap).toBe(false);
    d1.basis.exec("UPDATE rujukan SET status = 'terverifikasi'");
    expect((await minta(env, "POST", "/api/latihan/umum/matikan", {}, c)).status).toBe(200);
    expect((await galat(await mulaiUmum(env))).kode).toBe("LATIHAN_UMUM_MATI");
    // DARURAT: rute tanpa kode ikut dijawab 503.
    expect((await minta({ ...env, DARURAT: "1" } as Env, "GET", "/api/publik/latihan/umum")).status).toBe(503);
  });

  it("pembagian kuota: tanpa kode berhenti di batasnya, sedangkan kode guru tetap bisa memakai sisa batas lingkungan", async () => {
    // Harian: lingkungan 4, tanpa kode 2.
    const a = lingkungan({ LATIHAN_HARIAN_MAKS: "4", LATIHAN_AKTIF_MAKS: "40", LATIHAN_UMUM_HARIAN_MAKS: "2", LATIHAN_UMUM_AKTIF_MAKS: "20" });
    const ca = await admin(a.env);
    expect((await nyalakan(a.env, ca)).status).toBe(200);
    const ka = await buatKode(a.env, ca);
    for (let i = 0; i < 2; i++) expect((await mulaiUmum(a.env)).status).toBe(201);
    const pa = await mulaiUmum(a.env);
    expect(pa.status).toBe(503);
    expect(await galat(pa)).toEqual({ kode: "LATIHAN_UMUM_PENUH", pesan: "Latihan tanpa kode sudah penuh hari ini. Coba lagi besok, atau pakai kode latihan dari gurumu." });
    for (let i = 0; i < 2; i++) expect((await mulai(a.env, ka.kode)).status).toBe(201);
    expect((await galat(await mulai(a.env, ka.kode))).kode).toBe("LATIHAN_PENUH");
    expect((await galat(await mulaiUmum(a.env))).kode).toBe("LATIHAN_PENUH");
    // Serentak: lingkungan 4, tanpa kode 2; sesi yang ditutup tidak dihitung serentak.
    const b = lingkungan({ LATIHAN_HARIAN_MAKS: "100", LATIHAN_AKTIF_MAKS: "4", LATIHAN_UMUM_HARIAN_MAKS: "100", LATIHAN_UMUM_AKTIF_MAKS: "2" });
    const cb = await admin(b.env);
    expect((await nyalakan(b.env, cb)).status).toBe(200);
    const kb = await buatKode(b.env, cb);
    for (let i = 0; i < 2; i++) expect((await mulaiUmum(b.env)).status).toBe(201);
    expect((await galat(await mulaiUmum(b.env))).kode).toBe("LATIHAN_SIBUK");
    for (let i = 0; i < 2; i++) expect((await mulai(b.env, kb.kode)).status).toBe(201);
    expect((await galat(await mulai(b.env, kb.kode))).kode).toBe("LATIHAN_SIBUK");
    b.d1.basis.exec("UPDATE latihan_sesi SET ditutup_pada = 1 WHERE rowid = 1");
    expect((await mulaiUmum(b.env)).status).toBe(201);
    expect((await daftar(b.env, cb)).umum).toMatchObject({ harianMaks: 100, aktifMaks: 2, hariIni: 3, tujuhHari: { mulai: 3, selesai: 0 } });
  });

  it("20 permintaan serentak dengan sisa kuota tanpa kode 1 menghasilkan tepat satu sesi", async () => {
    const { d1, env } = lingkungan({ LATIHAN_HARIAN_MAKS: "100", LATIHAN_AKTIF_MAKS: "100", LATIHAN_UMUM_HARIAN_MAKS: "5", LATIHAN_UMUM_AKTIF_MAKS: "100" });
    const c = await admin(env);
    expect((await nyalakan(env, c)).status).toBe(200);
    for (let i = 0; i < 4; i++) expect((await mulaiUmum(env)).status).toBe(201);
    const hasil = await Promise.all(Array.from({ length: 20 }, () => mulaiUmum(env)));
    expect(hasil.filter((j) => j.status === 201)).toHaveLength(1);
    expect(d1.basis.prepare("SELECT COUNT(*) AS n FROM latihan_sesi").get()).toEqual({ n: 5 });
  });
});

describe.skipIf(!sqlite)("JS-28 T-1: pembersihan sesi tanpa kode (P-T20; AC-32)", () => {
  it("sesi tanpa kode lebih dari 30 hari dihapus; baris tanpa kode dan penandanya tetap; sesi berkode mengikuti P-12", async () => {
    const { d1, env } = lingkungan({ ...UMUM, LATIHAN_HARIAN_MAKS: "100" });
    const c = await admin(env);
    expect((await nyalakan(env, c)).status).toBe(200);
    const k = await buatKode(env, c);
    for (let i = 0; i < 3; i++) expect((await mulaiUmum(env)).status).toBe(201);
    expect((await mulai(env, k.kode)).status).toBe(201);
    const sekarang = Date.now();
    d1.basis.prepare("UPDATE latihan_sesi SET dibuat_pada = ?, ditutup_pada = ? WHERE rowid IN (1, 2, 4)").run(sekarang - 31 * HARI, sekarang - 31 * HARI);
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    await worker.scheduled({} as ScheduledController, env);
    log.mockRestore();
    // Dua sesi tanpa kode yang lama terhapus; sesi berkode yang lama tetap, karena kodenya belum berakhir 30 hari.
    expect(d1.basis.prepare("SELECT COUNT(*) AS n FROM latihan_sesi").get()).toEqual({ n: 2 });
    expect(d1.basis.prepare("SELECT COUNT(*) AS n FROM latihan").get()).toEqual({ n: 2 });
    expect(d1.basis.prepare("SELECT COUNT(*) AS n FROM pengaturan WHERE kunci = 'latihan_umum'").get()).toEqual({ n: 1 });
  });
});
