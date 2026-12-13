// Uji server JS-27d (spesifikasi JS-27, rencana uji "Server"; AC-9 sampai AC-13): Susun kata di Worker lokal sungguhan.
// Kejadian uji P-70 (K-907) disimpan lewat API konsol, diterbitkan, lalu dimainkan tiga pemain di ruang biasa: awalan,
// kunci, rekap, pembahasan layar kelas, rincian, CSV, dan statistik ("Susunan keliru terbanyak").
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { skemaServerPemain } from "../../../app/jejak-setara/inti/protokol";
import { skemaServerKelas } from "../../../app/jejak-setara/inti/protokol-kelas";
import type { IsiKejadian, Langkah1Susun } from "../../../app/jejak-setara/inti/tipe";
import { PROTOKOL_VERSI } from "../../../app/jejak-setara/inti/versi";
import { AKAR, alamat, catatRuangUji, kelas, klien, klienKelas, konsol, sesiAdmin, tungguSampai, type Klien } from "./bantuan";

const V = PROTOKOL_VERSI;
const B = alamat();
const IP = "10.9.72.10";
type Pesan = Record<string, unknown>;
type Pemain = { k: Klien; id: string; nama: string };
const UJI = (JSON.parse(readFileSync(`${AKAR}e2e/jejak-setara/data/kejadian-variasi.json`, "utf8")) as { kejadian: IsiKejadian[] }).kejadian;
const SUSUN = UJI.find((k) => k.langkah1.bentuk === "susun")!;
const L1 = SUSUN.langkah1 as Langkah1Susun;
const tajuk = (cookie = "") => ({ "X-Jejak": "1", Origin: B, "Content-Type": "application/json", "CF-Connecting-IP": IP, ...(cookie ? { Cookie: cookie } : {}) });
const cookieDari = (j: Response) => (j.headers.get("set-cookie") ?? "").split(";")[0];

async function minta(cookie: string, metode: string, jalur: string, isi?: unknown) {
  const j = await fetch(`${B}${jalur}`, { method: metode, headers: tajuk(cookie), ...(isi === undefined ? {} : { body: JSON.stringify(isi) }) });
  const teks = await j.text();
  return { status: j.status, isi: (teks ? JSON.parse(teks) : {}) as Record<string, any> }; // eslint-disable-line @typescript-eslint/no-explicit-any
}

async function peninjau(): Promise<string> {
  const email = `variasi-d-${Date.now()}-${Math.floor(Math.random() * 1e6)}@sekolah.sch.id`;
  const akun = await konsol("POST", "/api/akun", { email, namaTampilan: "Bu Variasi D", peran: "guru", peninjau: true });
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

/** Membuka kejadian lalu mengunci Langkah 1 Susun kata (`isian` = teks kepingan menurut urutan jawaban) dan Langkah 2 "tepat". */
async function jawab(p: Pemain, kodeRuang: string, kejadianId: string, isi: IsiKejadian, isian: string[]): Promise<{ buka: Pesan; h1: Pesan }> {
  const t = await titik(kodeRuang, kejadianId);
  expect((await fetch(`${B}/api/uji/ruang/${kodeRuang}/pindahkan`, { method: "POST", body: JSON.stringify({ nama: p.nama, x: t.x, y: t.y + 1 }) })).status).toBe(200);
  await p.k.tungguRiwayat((m) => m.t === "kejadian_terlihat" && m.kejadianId === kejadianId);
  p.k.masuk.length = 0;
  p.k.kirim({ v: V, t: "periksa", kejadianId });
  const buka = await p.k.tunggu((m) => m.t === "kejadian_terbuka" && m.kejadianId === kejadianId);
  expect(skemaServerPemain.safeParse(buka).success).toBe(true);
  const opsi1 = buka.opsi1 as { id: string; teks: string }[];
  const ids = isian.map((x) => opsi1.find((o) => o.teks === x)!.id);
  p.k.kirim({ v: V, t: "kunci_1", kejadianId, opsiId: ids[0], pilihanIds: ids });
  const h1 = await p.k.tunggu((m) => m.t === "hasil_1");
  expect(skemaServerPemain.safeParse(h1).success).toBe(true);
  const teks2 = isi.langkah2.opsi.find((o) => o.tingkat === "tepat")?.teks;
  p.k.kirim({ v: V, t: "kunci_2", kejadianId, opsiId: (h1.opsi2 as { id: string; teks: string }[]).find((o) => o.teks === teks2)?.id });
  await p.k.tunggu((m) => m.t === "hasil_2");
  p.k.kirim({ v: V, t: "tutup_dialog", kejadianId });
  return { buka, h1 };
}

/** Paket uji dinonaktifkan sesudah dipakai, agar uji lain yang membaca daftar paket aktif tidak terpengaruh. */
async function nonaktifkan(id: string): Promise<void> {
  const d = (await konsol("GET", `/api/paket/${id}`)).isi as { paket: { nama: string; deskripsi: string }; kejadian: { kode: string }[] };
  const j = await konsol("PUT", `/api/paket/${id}`, { nama: d.paket.nama, deskripsi: d.paket.deskripsi, aktif: false, kejadian: d.kejadian.map((k) => k.kode) });
  expect(j.status, JSON.stringify(j.isi)).toBe(200);
}

/** Teks kepingan K-907 menurut id. */
const susunan = (...ids: string[]) => ids.map((id) => L1.kepingan.find((k) => k.id === id)!.teks);
const KALIMAT_1 = "Wayan tetap bisa belajar di sekolah dan membantu orang tuanya";
const KALIMAT_C = "Wayan tetap bisa di sekolah belajar dan membantu orang tuanya";

describe("JS-27d: Susun kata di Worker lokal", () => {
  let kode = "";

  it("API bank menyimpan Susun kata dan menolak susunan yang tidak memakai semua kepingan (P-9, P-11)", async () => {
    const j = await konsol("POST", "/api/kejadian", { isi: SUSUN });
    expect(j.status, JSON.stringify(j.isi)).toBe(201);
    kode = String(j.isi.kode);
    const d = await konsol("GET", `/api/kejadian/${kode}`);
    expect((d.isi.kerja as { isi: IsiKejadian }).isi.langkah1).toEqual(SUSUN.langkah1);
    expect((await konsol("POST", `/api/kejadian/${kode}/aksi`, { aksi: "ajukan" })).isi.status).toBe("tinjau");
    const salah = { ...SUSUN, langkah1: { ...L1, susunan: [L1.susunan[0], L1.susunan[0].slice(1)] } };
    const t = await konsol("POST", "/api/kejadian", { isi: salah });
    expect(t.status).toBe(400);
    expect((t.isi.temuan as { kode: string }[]).map((x) => x.kode)).toContain("SUSUNAN_SALAH");
  });

  it("ruang biasa: kunci, rekap, pembahasan, rincian, CSV, dan statistik (P-36 sampai P-52; AC-9 sampai AC-13)", async () => {
    const cookie = await peninjau();
    for (const id of SUSUN.kartu.rujukan) expect((await minta(cookie, "POST", `/api/rujukan/${id}/verifikasi`, { terverifikasi: true })).status).toBe(200);
    expect((await konsol("POST", `/api/kejadian/${kode}/aksi`, { aksi: "terbitkan", catatan: "Uji JS-27d" })).isi).toMatchObject({ nomor: 1 });
    const paket = await konsol("POST", "/api/paket", { nama: `Variasi d ${Date.now()}`, deskripsi: "Satu kejadian JS-27d yang sudah terbit.", aktif: true, kejadian: [kode] });
    expect(paket.status).toBe(201);
    const r = await konsol("POST", "/api/ruang", { labelKelas: "IX Variasi D", paketId: paket.isi.id, durasiMenit: 10, batasPemain: 40, batasTerlambatMenit: 5, modeNomorAbsen: false, uji: false });
    expect(r.status, JSON.stringify(r.isi)).toBe(201);
    const ruang = r.isi.ruang as { id: string; kode: string };
    catatRuangUji(ruang.kode, ruang.id);
    const [a, b, c] = [await gabung(ruang.kode, 1), await gabung(ruang.kode, 2), await gabung(ruang.kode, 3)];
    expect(await kelas(ruang.kode, { v: V, t: "mulai" })).toBe(200);
    for (const p of [a, b, c]) await p.k.tunggu((m) => m.t === "status_ruang" && m.status === "main", 8000);

    // A susunan benar pertama, B susunan benar kedua (keduanya 40), C keliru (0).
    const ja = await jawab(a, ruang.kode, kode, SUSUN, susunan("1a", "1b", "1c", "1d", "1e"));
    expect(ja.buka).toMatchObject({ bentuk: "susun", awalan1: L1.awalan });
    expect((ja.buka.opsi1 as unknown[]).length).toBe(5);
    expect(ja.h1).toMatchObject({ bentuk: "susun", benar: true, poin: 40, umpanBalik: L1.umpanBalikBenar });
    expect((ja.h1.rincian1 as unknown[]).length).toBe(5);
    expect((await jawab(b, ruang.kode, kode, SUSUN, susunan("1d", "1e", "1c", "1a", "1b"))).h1).toMatchObject({ benar: true, poin: 40 });
    const jc = await jawab(c, ruang.kode, kode, SUSUN, susunan("1b", "1a", "1c", "1d", "1e"));
    expect(jc.h1).toMatchObject({ benar: false, poin: 0, umpanBalik: L1.umpanBalikKeliru });

    expect(await kelas(ruang.kode, { v: V, t: "akhiri" })).toBe(200);
    for (const [p, n] of [
      [a, 1],
      [b, 1],
      [c, 2],
    ] as const) {
      const s = await p.k.tunggu((m) => m.t === "selesai");
      expect(skemaServerPemain.safeParse(s).success).toBe(true);
      const rekap = s.rekap as { bentuk1?: string; baris1?: unknown[] }[];
      expect(rekap.map((x) => [x.bentuk1, x.baris1?.length])).toEqual([["susun", n]]);
    }
    await tungguSampai(async () => ((await konsol("GET", `/api/ruang/${ruang.id}`)).isi.langsung as { kirimanTertunda?: boolean } | null)?.kirimanTertunda, (t) => t === false, 20_000, 200);
    const kk = (await klienKelas(ruang.kode))!;
    expect(await kelas(ruang.kode, { v: V, t: "pembahasan", kejadianId: kode })).toBe(200);
    const bahas = (await tungguSampai(() => kk.riwayat.find((m) => m.t === "data_pembahasan" && m.kejadianId === kode), (x) => x !== undefined, 5000, 50))!;
    expect(skemaServerKelas.safeParse(bahas).success).toBe(true);
    expect(bahas).toMatchObject({ bentuk1: "susun", menjawab1: 3, tepatSemua1: 2, awalan1: L1.awalan });
    expect((bahas.opsi1 as { teks: string; jumlah: number }[]).map((o) => [o.teks, o.jumlah])).toEqual(susunan(...L1.susunan[0]).map((t) => [t, 0]));

    expect(await kelas(ruang.kode, { v: V, t: "tutup_ruang" })).toBe(200);
    await tungguSampai(async () => ((await konsol("GET", `/api/ruang/${ruang.id}`)).isi.ruang as { status?: string } | undefined)?.status, (s) => s === "ditutup", 15_000, 250);
    for (const p of [a, b, c]) p.k.ws.close();

    const rincian = await konsol("GET", `/api/ruang/${ruang.id}/hasil/${c.id}`);
    expect(rincian.status).toBe(200);
    const jw = rincian.isi.jawaban as { kode: string; benar1: boolean; bentuk1?: string; poin1?: number; baris1?: { teks: string; benar: boolean; kamu: string | null; tepat: string | null }[] }[];
    const rc = jw.find((j) => j.kode === kode)!;
    expect(rc).toMatchObject({ benar1: false, bentuk1: "susun", poin1: 0 });
    expect(rc.baris1?.map((x) => [x.kamu, x.tepat])).toEqual([
      [KALIMAT_C, null],
      [null, KALIMAT_1],
    ]);

    const csv = await (await fetch(`${B}/api/ruang/${ruang.id}/ekspor?jenis=jawaban`, { headers: { Cookie: await sesiAdmin(), "CF-Connecting-IP": "10.9.72.28" } })).text();
    const baris = csv.replace(/^\uFEFF/, "").split("\r\n").filter(Boolean).map((x) => x.split(";"));
    expect(baris[0]).toHaveLength(21);
    const cc = baris.find((x) => x.includes(c.nama) && x[4] === kode)!;
    expect(cc[7]).toMatch(/^[A-E], [A-E], [A-E], [A-E], [A-E]$/);
    expect(new Set(cc[7].split(", ")).size).toBe(5);
    expect(cc[8]).toBe(KALIMAT_C);
    expect([cc[9], cc[19], cc[20]]).toEqual(["Tidak", "Susun kata", "0"]);
    const ca = baris.find((x) => x.includes(a.nama) && x[4] === kode)!;
    expect([ca[8], ca[9], ca[19], ca[20]]).toEqual([KALIMAT_1, "Ya", "Susun kata", "40"]);

    const stat = await konsol("GET", `/api/statistik/kejadian?paket=${paket.isi.id}`);
    expect(stat.status).toBe(200);
    const st = (stat.isi.kejadian as { kode: string; bentuk1?: string; poin1Rata?: number; pilihan1: { id: string; n: number }[]; benar1: number; dijawab: number; susunanKeliru?: string | null; keliruTerbanyak: string | null }[]).find((x) => x.kode === kode)!;
    expect(st).toMatchObject({ bentuk1: "susun", dijawab: 3, benar1: 2, susunanKeliru: KALIMAT_C, keliruTerbanyak: null });
    expect(st.poin1Rata).toBeCloseTo(80 / 3, 1);
    // A dan C sama di posisi 3–5; B hanya cocok dengan susunan keduanya.
    expect(st.pilihan1.map((o) => [o.id, o.n])).toEqual([
      ["1a", 2],
      ["1b", 2],
      ["1c", 3],
      ["1d", 3],
      ["1e", 3],
    ]);
    await nonaktifkan(String(paket.isi.id));
  });
});
