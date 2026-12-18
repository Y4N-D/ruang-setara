// Latihan sendiri di server lokal sungguhan (spesifikasi JS-28, rencana uji "Server"; AC-1, AC-4, AC-7, AC-8, AC-10,
// AC-11, AC-12): migrasi 0003, kode dari konsol, mulai, sambungan /ws/latihan/ dengan penjaga tambahan 3, halo dan
// mulai otomatis, jeda dan lanjut, akhiri, penutupan lewat kait uji lokal, baris latihan_sesi, dan penghapusan
// penyimpanan Durable Object. Memakai server dan D1 lokal sendiri (port 4325), karena paket inti dibuat siap untuk
// ruang biasa sebagai data uji sekali pakai.
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { PROTOKOL_VERSI } from "../../../app/jejak-setara/inti/versi";
import type { ChildProcess } from "node:child_process";
import { alamat, d1, klien, konsol, matikanServer, nyalakanServer, tungguSampai, upgradeMentah, type Klien } from "./bantuan";

const V = PROTOKOL_VERSI;
const PORT = 4325;
const B = alamat(PORT);
const KEADAAN = "test-results-jejak/keadaan-4325";
const PAKET_INTI = "9880c4d5-8294-51c9-971a-e95531a2e039";
type Pesan = Record<string, unknown>;
let anak: ChildProcess | null = null;
const q = <T = Record<string, unknown>>(sql: string) => d1<T>(sql, KEADAAN);

beforeAll(async () => {
  anak = await nyalakanServer(PORT, ["--tanpa-build", "--keadaan", KEADAAN]);
  // Data uji sekali pakai di D1 lokal ini saja: versi kerja bank awal diterbitkan dan rujukannya ditandai terverifikasi,
  // agar paket inti siap untuk ruang biasa (P-3). D1 lokal lain dan lingkungan uji tidak tersentuh.
  q(
    "INSERT INTO kejadian_versi (id, kejadian_id, nomor, isi_json, jenis, dibuat_pada) SELECT 'terbit-' || kejadian_id, kejadian_id, 1, isi_json, 'terbit', 1 " +
      "FROM kejadian_versi WHERE jenis = 'kerja'; UPDATE kejadian SET status = 'terbit', versi_terbit_id = 'terbit-' || id; UPDATE rujukan SET status = 'terverifikasi';",
  );
}, 200_000);

afterAll(async () => {
  if (anak) await matikanServer(anak);
});

async function mulai(kode: string, isi: unknown = { durasiMenit: 5, avatar: 4 }, asal = B): Promise<{ status: number; isi: Pesan }> {
  const j = await fetch(`${B}/api/publik/latihan/${kode}/mulai`, { method: "POST", headers: { Origin: asal, "Content-Type": "application/json" }, body: JSON.stringify(isi) });
  return { status: j.status, isi: (await j.json()) as Pesan };
}

describe("JS-28: latihan sendiri di server", () => {
  it("migrasi 0003 membuat kedua tabel dan kelima indeks; /api/sehat tambahan 3", async () => {
    const tabel = q<{ name: string }>("SELECT name FROM sqlite_master WHERE type IN ('table', 'index') AND (tbl_name = 'latihan' OR tbl_name = 'latihan_sesi') AND name NOT LIKE 'sqlite_%' ORDER BY name");
    expect(tabel.map((t) => t.name)).toEqual(["latihan", "latihan_kode_belum_dicabut", "latihan_pemilik", "latihan_sesi", "latihan_sesi_aktif", "latihan_sesi_hari", "latihan_sesi_kode_hari"]);
    expect(await (await fetch(`${B}/api/sehat`)).json()).toEqual({ ok: true, protokol: 6, tambahan: 3, lingkungan: "lokal" });
  });

  it("satu sesi penuh: mulai, tambahan 2 ditolak, halo, main, jeda, lanjut, akhiri, tutup, latihan_sesi, dan penyimpanan dihapus", async () => {
    const buat = await konsol("POST", "/api/latihan", { label: "IX B", paketId: PAKET_INTI, masaHari: 7, batasHarian: 60 }, PORT);
    expect(buat.status, JSON.stringify(buat.isi)).toBe(201);
    const kode = (buat.isi.latihan as { kode: string }).kode;
    const periksa = await fetch(`${B}/api/publik/latihan/${kode}`);
    expect(await periksa.json()).toEqual({ ada: true, label: "IX B", paket: { nama: "Paket inti 16", jumlahKejadian: 16 }, durasi: [5, 10] });
    expect((await mulai(kode, undefined, "https://contoh.test")).status).toBe(403);
    const m = await mulai(kode);
    expect(m.status).toBe(201);
    const sesiId = m.isi.sesiId as string;
    expect(m.isi.tambahan).toBe(3);
    const sebelum = q<{ r: number; p: number; j: number }>("SELECT (SELECT COUNT(*) FROM ruang) AS r, (SELECT COUNT(*) FROM peserta) AS p, (SELECT COUNT(*) FROM jawaban) AS j")[0];

    // P-38: tambahan 2 ditolak sebelum halo.
    const lama = await klien(sesiId, PORT, B, 2, "latihan");
    expect(await lama.tunggu((p) => p.t === "galat")).toMatchObject({ kode: "VERSI_BERBEDA" });
    await tungguSampai(() => lama.tutupKode, (k) => k === 4005, 5000, 50);

    const k: Klien = await klien(sesiId, PORT, B, 3, "latihan");
    k.kirim({ v: V, t: "halo", peran: "pemain" });
    const datang = await k.tunggu((p) => p.t === "selamat_datang");
    expect(datang).toMatchObject({ saranNama: [], latihan: { judulPaket: "Paket inti 16", jumlahKejadian: 16, jedaMaksDetik: 300 } });
    expect((datang.pengaturan as Pesan).batasPemain).toBe(1);
    await k.tunggu((p) => p.t === "status_ruang" && p.status === "main", 8000);
    expect(k.riwayat.some((p) => p.t === "pemain_baru")).toBe(false);

    // P-23: sesi latihan tidak punya baris `ruang`, jadi rute kelola dan tiket layar kelas menjawab 404.
    expect((await konsol("POST", `/api/ruang/${sesiId}/kelola`, { aksi: "tutup" }, PORT)).status).toBe(404);
    expect((await konsol("POST", `/api/ruang/${sesiId}/tiket`, {}, PORT)).status).toBe(404);

    k.masuk.length = 0;
    k.kirim({ v: V, t: "latihan", aksi: "jeda" });
    expect(await k.tunggu((p) => p.t === "status_ruang" && p.status === "jeda")).toMatchObject({ sisaJedaMs: 300_000, alasanJeda: "pemain" });
    k.kirim({ v: V, t: "latihan", aksi: "lanjut" });
    await k.tunggu((p) => p.t === "status_ruang" && p.status === "main");
    k.kirim({ v: V, t: "latihan", aksi: "akhiri" });
    const selesai = await k.tunggu((p) => p.t === "selesai");
    expect(selesai).toMatchObject({ akhir: "pemain", peringkat: 1, jumlahPemain: 1, rekap: [] });
    expect(selesai.belum).toHaveLength(16);

    // Kait uji lokal: tutup sekarang (tanpa menunggu 5 menit, D-5).
    expect((await fetch(`${B}/api/uji/latihan/${sesiId}/tutup`, { method: "POST" })).status).toBe(200);
    await tungguSampai(() => k.tutupKode, (c) => c === 4000, 5000, 50);
    const baris = await tungguSampai(
      () => q<{ selesai_pada: number | null; ditutup_pada: number | null; pemakaian_json: string | null }>(`SELECT selesai_pada, ditutup_pada, pemakaian_json FROM latihan_sesi WHERE id = '${sesiId}'`)[0],
      (b) => b?.pemakaian_json !== null && b?.pemakaian_json !== undefined,
    );
    expect(baris.selesai_pada).toBeGreaterThan(0);
    expect(baris.ditutup_pada).toBeGreaterThanOrEqual(baris.selesai_pada as number);
    const pakai = JSON.parse(baris.pemakaian_json as string) as Record<string, number>;
    expect(pakai.aktifMs).toBeGreaterThan(3000);
    expect(pakai.perkiraanPermintaan).toBeGreaterThan(0);
    expect(pakai.sambungan).toBeGreaterThanOrEqual(2);
    expect(Object.keys(pakai)).not.toContain("medianRttMs");
    // P-33: D1 ruang, peserta, dan jawaban tidak bertambah.
    expect(q("SELECT (SELECT COUNT(*) FROM ruang) AS r, (SELECT COUNT(*) FROM peserta) AS p, (SELECT COUNT(*) FROM jawaban) AS j")[0]).toEqual(sebelum);
    // P-34: penyimpanan Durable Object dihapus sesudah kiriman terkirim.
    // Sesudah deleteAll, kait statistik tidak lagi menemukan tabel SQLite ruang (jawaban bukan JSON) atau keadaannya kosong.
    const keadaanRuang = async () => {
      const teks = await (await fetch(`${B}/api/uji/latihan/${sesiId}/statistik`)).text();
      return teks.startsWith("{") ? (JSON.parse(teks) as { status: string | null }).status : "dihapus";
    };
    await tungguSampai(keadaanRuang, (s) => s === null || s === "dihapus");
    // P-19: sesi yang sudah ditutup tidak bisa disambung lagi.
    expect([404, 0]).toContain(await upgradeMentah(`/ws/latihan/${sesiId}?tambahan=3`, { Origin: B }, PORT));

    // P-10, P-11: hitungan konsol dan ringkasan admin.
    const daftar = await konsol("GET", "/api/latihan", undefined, PORT);
    expect((daftar.isi.latihan as Pesan[])[0]).toMatchObject({ kode, hariIni: 1, tujuhHari: { mulai: 1, selesai: 1 } });
    expect(daftar.isi.ringkasan).toMatchObject({ sesi: 1, hariIni: 1, harianMaks: 1000 });
    expect((daftar.isi.ringkasan as { permintaan: number }).permintaan).toBe(pakai.perkiraanPermintaan);
  }, 90_000);

  it("T-1: latihan tanpa kode: mati 404, admin menyalakan, satu sesi umum dari mulai sampai tutup, hitungan kotak konsol, dan dimatikan lagi (AC-28, AC-30, AC-31)", async () => {
    const periksaUmum = () => fetch(`${B}/api/publik/latihan/umum`);
    expect((await periksaUmum()).status).toBe(404);
    expect(await (await periksaUmum()).json()).toMatchObject({ galat: { kode: "LATIHAN_UMUM_MATI" } });
    const nyala = await konsol("PUT", "/api/latihan/umum", { paketId: PAKET_INTI }, PORT);
    expect(nyala.status, JSON.stringify(nyala.isi)).toBe(200);
    expect(nyala.isi.umum).toMatchObject({ nyala: true, paket: { id: PAKET_INTI, nama: "Paket inti 16", siap: true }, harianMaks: 1000, aktifMaks: 1000, hariIni: 0 });
    expect(await (await periksaUmum()).json()).toEqual({ ada: true, umum: true, label: "", paket: { nama: "Paket inti 16", jumlahKejadian: 16 }, durasi: [5, 10] });
    // Baris khusus tidak tampil di tabel kode dan kodenya tidak bisa dipakai lewat jalur kode (P-T11, P-T13).
    const daftar = await konsol("GET", "/api/latihan", undefined, PORT);
    const idUmum = q<{ id: string; kode: string }>("SELECT l.id, l.kode FROM latihan l JOIN pengaturan p ON p.kunci = 'latihan_umum' AND json_extract(p.nilai_json, '$.latihanId') = l.id")[0];
    expect((daftar.isi.latihan as Pesan[]).some((b) => b.id === idUmum.id)).toBe(false);
    expect((await fetch(`${B}/api/publik/latihan/${idUmum.kode}`)).status).toBe(404);

    const j = await fetch(`${B}/api/publik/latihan/umum/mulai`, { method: "POST", headers: { Origin: B, "Content-Type": "application/json" }, body: JSON.stringify({ durasiMenit: 10, avatar: 2 }) });
    expect(j.status).toBe(201);
    const sesiId = ((await j.json()) as { sesiId: string }).sesiId;
    const k: Klien = await klien(sesiId, PORT, B, 3, "latihan");
    k.kirim({ v: V, t: "halo", peran: "pemain" });
    expect(await k.tunggu((p) => p.t === "selamat_datang")).toMatchObject({ latihan: { judulPaket: "Paket inti 16", jumlahKejadian: 16 } });
    await k.tunggu((p) => p.t === "status_ruang" && p.status === "main", 8000);
    k.kirim({ v: V, t: "latihan", aksi: "akhiri" });
    await k.tunggu((p) => p.t === "selesai");
    expect((await fetch(`${B}/api/uji/latihan/${sesiId}/tutup`, { method: "POST" })).status).toBe(200);
    await tungguSampai(() => k.tutupKode, (c) => c === 4000, 5000, 50);
    await tungguSampai(() => q<{ p: string | null }>(`SELECT pemakaian_json AS p FROM latihan_sesi WHERE id = '${sesiId}'`)[0]?.p ?? null, (p) => p !== null);
    expect(q<{ latihan_id: string; durasi_menit: number }>(`SELECT latihan_id, durasi_menit FROM latihan_sesi WHERE id = '${sesiId}'`)[0]).toEqual({ latihan_id: idUmum.id, durasi_menit: 10 });

    const lagi = await konsol("GET", "/api/latihan", undefined, PORT);
    expect(lagi.isi.umum).toMatchObject({ nyala: true, hariIni: 1, tujuhHari: { mulai: 1, selesai: 1 } });
    // Sesi umum ikut dalam ringkasan 30 hari dan kuota lingkungan (P-T14).
    expect(lagi.isi.ringkasan).toMatchObject({ sesi: 2, hariIni: 2 });
    const mati = await konsol("POST", "/api/latihan/umum/matikan", {}, PORT);
    expect(mati.status).toBe(200);
    expect(mati.isi.umum).toMatchObject({ nyala: false });
    expect((await fetch(`${B}/api/publik/latihan/umum/mulai`, { method: "POST", headers: { Origin: B, "Content-Type": "application/json" }, body: JSON.stringify({ durasiMenit: 5, avatar: 1 }) })).status).toBe(404);
    const audit = q<{ aksi: string }>("SELECT aksi FROM log_audit WHERE aksi LIKE 'latihan.umum%' ORDER BY waktu");
    expect(audit.map((a) => a.aksi)).toEqual(["latihan.umum_nyala", "latihan.umum_mati"]);
  }, 90_000);

  it("ruang kelas tidak berubah: sambungan ruang kelas dengan tambahan 0 tetap diterima, dan pesan latihan diabaikan", async () => {
    const r = await konsol("POST", "/api/ruang", { labelKelas: "Kelas", paketId: PAKET_INTI, durasiMenit: 15, batasPemain: 40, batasTerlambatMenit: 5, modeNomorAbsen: false, uji: true }, PORT);
    expect(r.status).toBe(201);
    const kodeRuang = (r.isi.ruang as { kode: string }).kode;
    const k = await klien(kodeRuang, PORT, B, null);
    k.kirim({ v: V, t: "halo", peran: "pemain" });
    const datang = await k.tunggu((p) => p.t === "selamat_datang");
    expect(datang.latihan).toBeUndefined();
    k.masuk.length = 0;
    k.kirim({ v: V, t: "latihan", aksi: "jeda" });
    k.kirim({ v: V, t: "ping", tKlien: 1 });
    await k.tunggu((p) => p.t === "pong");
    expect(k.masuk.filter((p) => p.t !== "pong")).toEqual([]);
    expect(k.tutupKode).toBeNull();
    k.ws.close();
    expect((await konsol("POST", `/api/ruang/${(r.isi.ruang as { id: string }).id}/kelola`, { aksi: "tutup" }, PORT)).status).toBe(200);
  }, 60_000);
});
