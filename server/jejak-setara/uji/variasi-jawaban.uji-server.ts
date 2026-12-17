// Uji server JS-27a (spesifikasi JS-27, rencana uji "Server"; AC-1, AC-8 sampai AC-13): Dua pilihan dan Pilih kalimat di
// Worker lokal sungguhan. Kejadian uji P-70 disimpan lewat API konsol, paket "Uji variasi" (kedua kejadian ditambah 9
// kejadian Paket inti) dipakai ruang uji untuk penjaga tambahan protokol (P-44), lalu kedua kejadian diterbitkan dan
// dimainkan tiga pemain di ruang biasa: kunci, poin, rekap, pembahasan layar kelas, rincian, CSV, dan statistik.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { skemaServerPemain } from "../../../app/jejak-setara/inti/protokol";
import { skemaServerKelas } from "../../../app/jejak-setara/inti/protokol-kelas";
import type { IsiKejadian } from "../../../app/jejak-setara/inti/tipe";
import { PROTOKOL_VERSI } from "../../../app/jejak-setara/inti/versi";
import { AKAR, alamat, buatRuang, catatRuangUji, kelas, klien, klienKelas, konsol, sesiAdmin, statistikRuang, tungguSampai, type Klien } from "./bantuan";

const V = PROTOKOL_VERSI;
const B = alamat();
const IP = "10.9.72.7";
type Pesan = Record<string, unknown>;
type Pemain = { k: Klien; id: string; nama: string };
const UJI = (JSON.parse(readFileSync(`${AKAR}e2e/jejak-setara/data/kejadian-variasi.json`, "utf8")) as { kejadian: IsiKejadian[] }).kejadian;
const DUA = UJI.find((k) => k.langkah1.bentuk === "dua")!;
const KALIMAT = UJI.find((k) => k.langkah1.bentuk === "kalimat")!;
const INTI_9 = ["K-03", "K-04", "K-05", "K-06", "K-07", "K-08", "K-09", "K-10", "K-11"];
const tajuk = (cookie = "") => ({ "X-Jejak": "1", Origin: B, "Content-Type": "application/json", "CF-Connecting-IP": IP, ...(cookie ? { Cookie: cookie } : {}) });
const cookieDari = (j: Response) => (j.headers.get("set-cookie") ?? "").split(";")[0];

async function minta(cookie: string, metode: string, jalur: string, isi?: unknown) {
  const j = await fetch(`${B}${jalur}`, { method: metode, headers: tajuk(cookie), ...(isi === undefined ? {} : { body: JSON.stringify(isi) }) });
  const teks = await j.text();
  return { status: j.status, isi: (teks ? JSON.parse(teks) : {}) as Record<string, any> }; // eslint-disable-line @typescript-eslint/no-explicit-any
}

async function peninjau(): Promise<string> {
  const email = `variasi-${Date.now()}-${Math.floor(Math.random() * 1e6)}@sekolah.sch.id`;
  const akun = await konsol("POST", "/api/akun", { email, namaTampilan: "Bu Variasi", peran: "guru", peninjau: true });
  expect(akun.status).toBe(201);
  const s1 = cookieDari(await fetch(`${B}/api/masuk`, { method: "POST", headers: tajuk(), body: JSON.stringify({ email, sandi: akun.isi.sandiSementara }) }));
  return cookieDari(await fetch(`${B}/api/sandi`, { method: "POST", headers: tajuk(s1), body: JSON.stringify({ sandiBaru: "kalimat sandi variasi" }) }));
}

async function gabung(kode: string, avatar: number): Promise<Pemain> {
  const k = await klien(kode, 4320, B, 2);
  k.kirim({ v: V, t: "halo", peran: "pemain" });
  const datang = (await k.tunggu((m) => m.t === "selamat_datang")) as { pemainId: string; saranNama: string[] };
  k.kirim({ v: V, t: "pilih_identitas", nama: datang.saranNama[0], avatar });
  await k.tunggu((m) => m.t === "pemain_baru" && m.id === datang.pemainId);
  return { k, id: datang.pemainId, nama: datang.saranNama[0] };
}

async function titik(kode: string, kejadianId: string): Promise<{ x: number; y: number }> {
  const daftar = ((await (await fetch(`${B}/api/uji/ruang/${kode}/kejadian`)).json()) as { kejadian: { kejadianId: string; titik: { x: number; y: number }[] }[] }).kejadian;
  return daftar.find((x) => x.kejadianId === kejadianId)!.titik[0];
}

/** Membuka kejadian lalu mengunci Langkah 1 dengan pilihan berteks `teks1`, dan Langkah 2 bertingkat `tingkat` bila diminta. */
async function jawab(p: Pemain, kodeRuang: string, kejadianId: string, isi: IsiKejadian, teks1: string, tingkat: string | null): Promise<{ buka: Pesan; h1: Pesan }> {
  const t = await titik(kodeRuang, kejadianId);
  expect((await fetch(`${B}/api/uji/ruang/${kodeRuang}/pindahkan`, { method: "POST", body: JSON.stringify({ nama: p.nama, x: t.x, y: t.y + 1 }) })).status).toBe(200);
  await p.k.tungguRiwayat((m) => m.t === "kejadian_terlihat" && m.kejadianId === kejadianId);
  p.k.masuk.length = 0;
  p.k.kirim({ v: V, t: "periksa", kejadianId });
  const buka = await p.k.tunggu((m) => m.t === "kejadian_terbuka" && m.kejadianId === kejadianId);
  expect(skemaServerPemain.safeParse(buka).success).toBe(true);
  const opsi1 = buka.opsi1 as { id: string; teks: string }[];
  p.k.kirim({ v: V, t: "kunci_1", kejadianId, opsiId: opsi1.find((o) => o.teks === teks1)?.id });
  const h1 = await p.k.tunggu((m) => m.t === "hasil_1");
  expect(skemaServerPemain.safeParse(h1).success).toBe(true);
  if (tingkat !== null) {
    const teks2 = isi.langkah2.opsi.find((o) => o.tingkat === tingkat)?.teks;
    p.k.kirim({ v: V, t: "kunci_2", kejadianId, opsiId: (h1.opsi2 as { id: string; teks: string }[]).find((o) => o.teks === teks2)?.id });
    await p.k.tunggu((m) => m.t === "hasil_2");
  }
  p.k.kirim({ v: V, t: "tutup_dialog", kejadianId });
  return { buka, h1 };
}

/** Paket uji dinonaktifkan sesudah dipakai, agar uji lain yang membaca daftar paket aktif tidak terpengaruh. */
async function nonaktifkan(id: string): Promise<void> {
  const d = (await konsol("GET", `/api/paket/${id}`)).isi as { paket: { nama: string; deskripsi: string }; kejadian: { kode: string }[] };
  const j = await konsol("PUT", `/api/paket/${id}`, { nama: d.paket.nama, deskripsi: d.paket.deskripsi, aktif: false, kejadian: d.kejadian.map((k) => k.kode) });
  expect(j.status, JSON.stringify(j.isi)).toBe(200);
}

const teksBenar = (isi: IsiKejadian) => (isi.langkah1.opsi as readonly { teks: string; benar: boolean }[]).find((o) => o.benar)!.teks;
const teksKeliru = (isi: IsiKejadian, ke = 0) => (isi.langkah1.opsi as readonly { teks: string; benar: boolean }[]).filter((o) => !o.benar)[ke].teks;

describe("JS-27a: Dua pilihan dan Pilih kalimat di Worker lokal", () => {
  const kode: Record<"dua" | "kalimat", string> = { dua: "", kalimat: "" };

  it("/api/sehat memuat tambahan 3 (JS-28); API bank menyimpan kedua bentuk dan menolak jumlah pilihan yang tidak sesuai (P-10, P-11, P-44)", async () => {
    expect(await (await fetch(`${B}/api/sehat`)).json()).toEqual({ ok: true, protokol: 6, tambahan: 3, lingkungan: "lokal" });
    for (const [b, isi] of [["dua", DUA], ["kalimat", KALIMAT]] as const) {
      const j = await konsol("POST", "/api/kejadian", { isi });
      expect(j.status, JSON.stringify(j.isi)).toBe(201);
      kode[b] = String(j.isi.kode);
      const d = await konsol("GET", `/api/kejadian/${kode[b]}`);
      expect(((d.isi.kerja as { isi: IsiKejadian }).isi.langkah1 as { bentuk?: string }).bentuk).toBe(b);
      expect((await konsol("POST", `/api/kejadian/${kode[b]}/aksi`, { aksi: "ajukan" })).isi.status).toBe("tinjau");
    }
    const tiga = { ...DUA, langkah1: { ...DUA.langkah1, opsi: [...DUA.langkah1.opsi!, { id: "1c", teks: "Mungkin", benar: false, umpanBalik: "Tidak." }] } };
    const salah = await konsol("POST", "/api/kejadian", { isi: tiga });
    expect(salah.status).toBe(400);
    expect((salah.isi.temuan as { kode: string }[]).map((t) => t.kode)).toContain("BENTUK_JUMLAH");
  });

  it("penjaga tambahan: ruang uji Uji variasi menolak tambahan 1 dan tanpa tambahan sebelum halo; ruang Pilih satu tetap menerima kode lama (P-44; AC-8)", async () => {
    const paket = await konsol("POST", "/api/paket", { nama: `Uji variasi ${Date.now()}`, deskripsi: "Kejadian uji JS-27 dan sembilan kejadian Paket inti.", aktif: true, kejadian: [kode.dua, kode.kalimat, ...INTI_9] });
    expect(paket.status, JSON.stringify(paket.isi)).toBe(201);
    const r = await buatRuang({ labelKelas: "Variasi uji", paketId: paket.isi.id, uji: true });
    expect(r.status).toBe(201);
    const kodeRuang = String(r.isi.kode);
    for (const tambahan of [null, 1]) {
      const lama = await klien(kodeRuang, 4320, B, tambahan);
      expect(await lama.tunggu((m) => m.t === "galat")).toMatchObject({ v: 6, t: "galat", kode: "VERSI_BERBEDA" });
      await tungguSampai(() => lama.tutupKode, (k) => k === 4005, 5000, 50);
      expect(lama.riwayat.map((m) => m.t)).toEqual(["galat"]);
    }
    expect((await statistikRuang(kodeRuang)).menungguHalo).toBe(0);
    const baru = await gabung(kodeRuang, 1);
    expect(baru.id).toBeTruthy();
    baru.k.ws.close();
    expect(await kelas(kodeRuang, { v: V, t: "tutup_ruang" })).toBe(200);
    await nonaktifkan(String(paket.isi.id));

    for (const durasiMenit of [15, 5]) {
      const inti = await buatRuang({ labelKelas: `Inti ${durasiMenit}`, uji: true, durasiMenit });
      const k = await klien(String(inti.isi.kode), 4320, B, 1);
      k.kirim({ v: V, t: "halo", peran: "pemain" });
      expect(await k.tunggu((m) => m.t === "selamat_datang")).toMatchObject({ t: "selamat_datang" });
      k.ws.close();
      if (durasiMenit === 15) {
        const tanpa = await klien(String(inti.isi.kode));
        tanpa.kirim({ v: V, t: "halo", peran: "pemain" });
        expect(await tanpa.tunggu((m) => m.t === "selamat_datang")).toMatchObject({ t: "selamat_datang" });
        tanpa.ws.close();
      }
      expect(await kelas(String(inti.isi.kode), { v: V, t: "tutup_ruang" })).toBe(200);
    }
  });

  it("ruang biasa: kunci, poin, rekap, pembahasan, rincian, CSV, dan statistik untuk kedua bentuk (P-36 sampai P-52; AC-9 sampai AC-13)", async () => {
    const cookie = await peninjau();
    for (const id of new Set([...DUA.kartu.rujukan, ...KALIMAT.kartu.rujukan])) expect((await minta(cookie, "POST", `/api/rujukan/${id}/verifikasi`, { terverifikasi: true })).status).toBe(200);
    for (const k of [kode.dua, kode.kalimat]) expect((await konsol("POST", `/api/kejadian/${k}/aksi`, { aksi: "terbitkan", catatan: "Uji JS-27a" })).isi).toMatchObject({ nomor: 1 });
    const paket = await konsol("POST", "/api/paket", { nama: `Variasi terbit ${Date.now()}`, deskripsi: "Dua kejadian JS-27a yang sudah terbit.", aktif: true, kejadian: [kode.dua, kode.kalimat] });
    expect(paket.status).toBe(201);
    const r = await konsol("POST", "/api/ruang", { labelKelas: "IX Variasi", paketId: paket.isi.id, durasiMenit: 10, batasPemain: 40, batasTerlambatMenit: 5, modeNomorAbsen: false, uji: false });
    expect(r.status, JSON.stringify(r.isi)).toBe(201);
    const ruang = r.isi.ruang as { id: string; kode: string };
    catatRuangUji(ruang.kode, ruang.id);
    const [a, b, c] = [await gabung(ruang.kode, 1), await gabung(ruang.kode, 2), await gabung(ruang.kode, 3)];
    expect(await kelas(ruang.kode, { v: V, t: "mulai" })).toBe(200);
    for (const p of [a, b, c]) await p.k.tunggu((m) => m.t === "status_ruang" && m.status === "main", 8000);

    // Dua pilihan: urutan tetap; A benar dan tepat, B keliru dan kurang tepat, C benar tanpa Langkah 2.
    const da = await jawab(a, ruang.kode, kode.dua, DUA, teksBenar(DUA), "tepat");
    expect(da.buka).toMatchObject({ bentuk: "dua", opsi1: [{ teks: "Benar" }, { teks: "Salah" }] });
    expect(da.h1).toMatchObject({ bentuk: "dua", benar: true, poin: 40 });
    expect((await jawab(b, ruang.kode, kode.dua, DUA, teksKeliru(DUA), "kurang")).h1).toMatchObject({ benar: false, poin: 0 });
    await jawab(c, ruang.kode, kode.dua, DUA, teksBenar(DUA), null);
    // Pilih kalimat: kalimat menurut urutan cerita; A dan B benar, C keliru.
    const ka = await jawab(a, ruang.kode, kode.kalimat, KALIMAT, teksBenar(KALIMAT), "tepat");
    expect((ka.buka.opsi1 as { teks: string }[]).map((o) => o.teks)).toEqual(KALIMAT.langkah1.opsi!.map((o) => o.teks));
    expect(ka.h1).toMatchObject({ bentuk: "kalimat", benar: true, poin: 40 });
    await jawab(b, ruang.kode, kode.kalimat, KALIMAT, teksBenar(KALIMAT), "berisiko");
    await jawab(c, ruang.kode, kode.kalimat, KALIMAT, teksKeliru(KALIMAT, 1), "tepat");

    // Pembahasan di layar kelas (P-37).
    expect(await kelas(ruang.kode, { v: V, t: "akhiri" })).toBe(200);
    for (const p of [a, b, c]) {
      const s = await p.k.tunggu((m) => m.t === "selesai");
      expect(skemaServerPemain.safeParse(s).success).toBe(true);
      const rekap = s.rekap as { kejadianId: string; bentuk1?: string; poin1?: number }[];
      expect(rekap.map((x) => x.bentuk1).sort()).toEqual(["dua", "kalimat"]);
    }
    // Kiriman ke D1 sesudah akhiri; kiriman status pembahasan sendiri menunggu jeda 30 detik, jadi ditunggu di sini.
    await tungguSampai(async () => ((await konsol("GET", `/api/ruang/${ruang.id}`)).isi.langsung as { kirimanTertunda?: boolean } | null)?.kirimanTertunda, (t) => t === false, 20_000, 200);
    const kk = (await klienKelas(ruang.kode))!;
    expect(await kelas(ruang.kode, { v: V, t: "pembahasan", kejadianId: kode.dua })).toBe(200);
    const bahas = (await tungguSampai(() => kk.riwayat.find((m) => m.t === "data_pembahasan" && m.kejadianId === kode.dua), (x) => x !== undefined, 5000, 50))!;
    expect(skemaServerKelas.safeParse(bahas).success).toBe(true);
    expect(bahas).toMatchObject({ bentuk1: "dua", menjawab1: 3, tepatSemua1: 2 });
    expect((bahas.opsi1 as { jumlah: number }[]).map((o) => o.jumlah)).toEqual([1, 2]);
    expect(await kelas(ruang.kode, { v: V, t: "pembahasan", kejadianId: kode.kalimat })).toBe(200);
    const bahas2 = (await tungguSampai(() => kk.riwayat.find((m) => m.t === "data_pembahasan" && m.kejadianId === kode.kalimat), (x) => x !== undefined, 5000, 50))!;
    expect(bahas2).toMatchObject({ bentuk1: "kalimat", menjawab1: 3, tepatSemua1: 2 });
    expect((bahas2.opsi1 as { jumlah: number }[]).map((o) => o.jumlah)).toEqual([2, 0, 1]);

    // Tutup, lalu hasil, rincian, CSV, dan statistik.
    expect(await kelas(ruang.kode, { v: V, t: "tutup_ruang" })).toBe(200);
    await tungguSampai(async () => ((await konsol("GET", `/api/ruang/${ruang.id}`)).isi.ruang as { status?: string } | undefined)?.status, (s) => s === "ditutup", 15_000, 250);
    for (const p of [a, b, c]) p.k.ws.close();

    const rincian = await konsol("GET", `/api/ruang/${ruang.id}/hasil/${b.id}`);
    expect(rincian.status).toBe(200);
    const jb = rincian.isi.jawaban as { kode: string; huruf1: string; benar1: boolean; bentuk1?: string; poin1?: number; poin: number }[];
    expect(jb.find((j) => j.kode === kode.dua)).toMatchObject({ huruf1: "A", benar1: false, bentuk1: "dua", poin1: 0, poin: 25 });
    expect(jb.find((j) => j.kode === kode.kalimat)).toMatchObject({ huruf1: "A", benar1: true, bentuk1: "kalimat", poin1: 40, poin: 40 });

    const csv = await (await fetch(`${B}/api/ruang/${ruang.id}/ekspor?jenis=jawaban`, { headers: { Cookie: await sesiAdmin(), "CF-Connecting-IP": "10.9.72.25" } })).text();
    const baris = csv.replace(/^﻿/, "").split("\r\n").filter(Boolean).map((x) => x.split(";"));
    expect(baris[0]).toHaveLength(21);
    expect(baris[0].slice(-2)).toEqual(["Langkah 1: bentuk", "Langkah 1: poin"]);
    const barisC = baris.filter((x) => x.includes(c.nama));
    expect(barisC.map((x) => [x[4], x[7], x[9], x[19], x[20]]).sort()).toEqual(
      [
        [kode.dua, "B", "Ya", "Dua pilihan", "40"],
        [kode.kalimat, "C", "Tidak", "Pilih kalimat", "0"],
      ].sort(),
    );

    const stat = await konsol("GET", `/api/statistik/kejadian?paket=${paket.isi.id}`);
    expect(stat.status).toBe(200);
    const st = stat.isi.kejadian as { kode: string; bentuk1?: string; poin1Rata?: number; pilihan1: { n: number }[]; benar1: number; dijawab: number; penuh: number; keliruTerbanyak: string | null }[];
    expect(st.find((x) => x.kode === kode.dua)).toMatchObject({ bentuk1: "dua", dijawab: 3, benar1: 2, penuh: 1, poin1Rata: 26.7, keliruTerbanyak: "1a" });
    expect(st.find((x) => x.kode === kode.dua)?.pilihan1.map((o) => o.n)).toEqual([1, 2]);
    expect(st.find((x) => x.kode === kode.kalimat)).toMatchObject({ bentuk1: "kalimat", dijawab: 3, benar1: 2, penuh: 1, keliruTerbanyak: "1c" });
    expect(st.find((x) => x.kode === kode.kalimat)?.pilihan1.map((o) => o.n)).toEqual([2, 0, 1]);
    await nonaktifkan(String(paket.isi.id));
  });
});
