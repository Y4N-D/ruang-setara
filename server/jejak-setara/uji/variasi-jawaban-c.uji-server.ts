// Uji server JS-27c (spesifikasi JS-27, rencana uji "Server"; AC-9 sampai AC-13): Urutkan dan Pasangkan di Worker lokal
// sungguhan. Kejadian uji P-70 (K-905 dan K-906) disimpan lewat API konsol, diterbitkan, lalu dimainkan tiga pemain di
// ruang biasa: kunci, poin sebagian, rekap, pembahasan layar kelas, rincian, CSV, dan statistik.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { skemaServerPemain } from "../../../app/jejak-setara/inti/protokol";
import { skemaServerKelas } from "../../../app/jejak-setara/inti/protokol-kelas";
import type { IsiKejadian, Langkah1Pasang } from "../../../app/jejak-setara/inti/tipe";
import { PROTOKOL_VERSI } from "../../../app/jejak-setara/inti/versi";
import { AKAR, alamat, catatRuangUji, kelas, klien, klienKelas, konsol, sesiAdmin, tungguSampai, type Klien } from "./bantuan";

const V = PROTOKOL_VERSI;
const B = alamat();
const IP = "10.9.72.9";
type Pesan = Record<string, unknown>;
type Pemain = { k: Klien; id: string; nama: string };
const UJI = (JSON.parse(readFileSync(`${AKAR}e2e/jejak-setara/data/kejadian-variasi.json`, "utf8")) as { kejadian: IsiKejadian[] }).kejadian;
const URUT = UJI.find((k) => k.langkah1.bentuk === "urut")!;
const PASANG = UJI.find((k) => k.langkah1.bentuk === "pasang")!;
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

/**
 * Membuka kejadian lalu mengunci Langkah 1 Urutkan (`isian` = teks langkah menurut urutan jawaban) atau Pasangkan
 * (`isian` = teks butir kiri → teks butir kanan), dan Langkah 2 bertingkat "tepat".
 */
async function jawab(p: Pemain, kodeRuang: string, kejadianId: string, isi: IsiKejadian, isian: string[] | Map<string, string>): Promise<{ buka: Pesan; h1: Pesan }> {
  const t = await titik(kodeRuang, kejadianId);
  expect((await fetch(`${B}/api/uji/ruang/${kodeRuang}/pindahkan`, { method: "POST", body: JSON.stringify({ nama: p.nama, x: t.x, y: t.y + 1 }) })).status).toBe(200);
  await p.k.tungguRiwayat((m) => m.t === "kejadian_terlihat" && m.kejadianId === kejadianId);
  p.k.masuk.length = 0;
  p.k.kirim({ v: V, t: "periksa", kejadianId });
  const buka = await p.k.tunggu((m) => m.t === "kejadian_terbuka" && m.kejadianId === kejadianId);
  expect(skemaServerPemain.safeParse(buka).success).toBe(true);
  const opsi1 = buka.opsi1 as { id: string; teks: string }[];
  const id = (daftar: { id: string; teks: string }[], teks: string) => daftar.find((o) => o.teks === teks)!.id;
  if (Array.isArray(isian)) {
    const ids = isian.map((x) => id(opsi1, x));
    p.k.kirim({ v: V, t: "kunci_1", kejadianId, opsiId: ids[0], pilihanIds: ids });
  } else {
    const kanan1 = buka.kanan1 as { id: string; teks: string }[];
    p.k.kirim({ v: V, t: "kunci_1", kejadianId, opsiId: opsi1[0].id, pasanganIsi: opsi1.map((o) => ({ kiri: o.id, kanan: id(kanan1, isian.get(o.teks)!) })) });
  }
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

const opsiU = URUT.langkah1.opsi!;
const opsiP = PASANG.langkah1.opsi!;
const kananP = (PASANG.langkah1 as Langkah1Pasang).kanan;
/** Teks langkah K-905 menurut urutan "2-1-3-4" (nomor urutan benar). */
const urutan = (s: string) => s.split("-").map((n) => opsiU[Number(n) - 1].teks);
/** Pasangan K-906 menurut id butir kanan untuk 1a, 1b, 1c. */
const pasangan = (...kanan: string[]) => new Map(opsiP.map((o, i) => [o.teks, kananP.find((b) => b.id === kanan[i])!.teks]));

describe("JS-27c: Urutkan dan Pasangkan di Worker lokal", () => {
  const kode: Record<"urut" | "pasang", string> = { urut: "", pasang: "" };

  it("API bank menyimpan kedua bentuk dan menolak isian kunci asing di Urutkan dan pasangan ganda di Pasangkan (P-10, P-11)", async () => {
    for (const [b, isi] of [["urut", URUT], ["pasang", PASANG]] as const) {
      const j = await konsol("POST", "/api/kejadian", { isi });
      expect(j.status, JSON.stringify(j.isi)).toBe(201);
      kode[b] = String(j.isi.kode);
      const d = await konsol("GET", `/api/kejadian/${kode[b]}`);
      expect((d.isi.kerja as { isi: IsiKejadian }).isi.langkah1).toEqual(isi.langkah1);
      expect((await konsol("POST", `/api/kejadian/${kode[b]}/aksi`, { aksi: "ajukan" })).isi.status).toBe("tinjau");
    }
    const urutBenar = { ...URUT, langkah1: { ...URUT.langkah1, opsi: opsiU.map((o) => ({ ...o, benar: true })) } };
    const t1 = await konsol("POST", "/api/kejadian", { isi: urutBenar });
    expect(t1.status).toBe(400);
    expect((t1.isi.temuan as { kode: string }[]).map((t) => t.kode)).toContain("KOLOM_ASING");
    const ganda = { ...PASANG, langkah1: { ...PASANG.langkah1, opsi: opsiP.map((o) => ({ ...o, pasangan: "1e" })) } };
    const t2 = await konsol("POST", "/api/kejadian", { isi: ganda });
    expect(t2.status).toBe(400);
    expect((t2.isi.temuan as { kode: string }[]).map((t) => t.kode)).toContain("PASANGAN_SALAH");
  });

  it("ruang biasa: kunci, poin sebagian, rekap, pembahasan, rincian, CSV, dan statistik (P-36 sampai P-52; AC-9 sampai AC-13)", async () => {
    const cookie = await peninjau();
    for (const id of new Set([...URUT.kartu.rujukan, ...PASANG.kartu.rujukan])) expect((await minta(cookie, "POST", `/api/rujukan/${id}/verifikasi`, { terverifikasi: true })).status).toBe(200);
    for (const k of [kode.urut, kode.pasang]) expect((await konsol("POST", `/api/kejadian/${k}/aksi`, { aksi: "terbitkan", catatan: "Uji JS-27c" })).isi).toMatchObject({ nomor: 1 });
    const paket = await konsol("POST", "/api/paket", { nama: `Variasi c ${Date.now()}`, deskripsi: "Dua kejadian JS-27c yang sudah terbit.", aktif: true, kejadian: [kode.urut, kode.pasang] });
    expect(paket.status).toBe(201);
    const r = await konsol("POST", "/api/ruang", { labelKelas: "IX Variasi C", paketId: paket.isi.id, durasiMenit: 10, batasPemain: 40, batasTerlambatMenit: 5, modeNomorAbsen: false, uji: false });
    expect(r.status, JSON.stringify(r.isi)).toBe(201);
    const ruang = r.isi.ruang as { id: string; kode: string };
    catatRuangUji(ruang.kode, ruang.id);
    const [a, b, c] = [await gabung(ruang.kode, 1), await gabung(ruang.kode, 2), await gabung(ruang.kode, 3)];
    expect(await kelas(ruang.kode, { v: V, t: "mulai" })).toBe(200);
    for (const p of [a, b, c]) await p.k.tunggu((m) => m.t === "status_ruang" && m.status === "main", 8000);

    // Urutkan: A tepat (40), B 2-1-3-4 (30), C 4-3-2-1 (0).
    const ua = await jawab(a, ruang.kode, kode.urut, URUT, urutan("1-2-3-4"));
    expect(ua.buka).toMatchObject({ bentuk: "urut" });
    expect(ua.buka).not.toHaveProperty("kanan1");
    expect(ua.h1).toMatchObject({ bentuk: "urut", benar: true, poin: 40 });
    expect((ua.h1.rincian1 as unknown[]).length).toBe(4);
    expect((await jawab(b, ruang.kode, kode.urut, URUT, urutan("2-1-3-4"))).h1).toMatchObject({ benar: false, poin: 30 });
    expect((await jawab(c, ruang.kode, kode.urut, URUT, urutan("4-3-2-1"))).h1).toMatchObject({ benar: false, poin: 0 });
    // Pasangkan: A tepat (40), B butir kiri kedua ke butir kanan tanpa pasangan (25), C semua salah (0).
    const pa = await jawab(a, ruang.kode, kode.pasang, PASANG, pasangan("1e", "1f", "1g"));
    expect(pa.buka).toMatchObject({ bentuk: "pasang" });
    expect((pa.buka.kanan1 as unknown[]).length).toBe(4);
    expect(pa.h1).toMatchObject({ bentuk: "pasang", benar: true, poin: 40 });
    expect((await jawab(b, ruang.kode, kode.pasang, PASANG, pasangan("1e", "1h", "1g"))).h1).toMatchObject({ benar: false, poin: 25 });
    expect((await jawab(c, ruang.kode, kode.pasang, PASANG, pasangan("1f", "1g", "1h"))).h1).toMatchObject({ benar: false, poin: 0 });

    expect(await kelas(ruang.kode, { v: V, t: "akhiri" })).toBe(200);
    for (const p of [a, b, c]) {
      const s = await p.k.tunggu((m) => m.t === "selesai");
      expect(skemaServerPemain.safeParse(s).success).toBe(true);
      const rekap = s.rekap as { bentuk1?: string; baris1?: unknown[] }[];
      expect(rekap.map((x) => [x.bentuk1, x.baris1?.length]).sort()).toEqual([
        ["pasang", 3],
        ["urut", 4],
      ]);
    }
    await tungguSampai(async () => ((await konsol("GET", `/api/ruang/${ruang.id}`)).isi.langsung as { kirimanTertunda?: boolean } | null)?.kirimanTertunda, (t) => t === false, 20_000, 200);
    const kk = (await klienKelas(ruang.kode))!;
    expect(await kelas(ruang.kode, { v: V, t: "pembahasan", kejadianId: kode.urut })).toBe(200);
    const bahas = (await tungguSampai(() => kk.riwayat.find((m) => m.t === "data_pembahasan" && m.kejadianId === kode.urut), (x) => x !== undefined, 5000, 50))!;
    expect(skemaServerKelas.safeParse(bahas).success).toBe(true);
    expect(bahas).toMatchObject({ bentuk1: "urut", menjawab1: 3, tepatSemua1: 1 });
    expect((bahas.opsi1 as { jumlah: number; tepat?: string }[]).map((o) => [o.jumlah, o.tepat])).toEqual([
      [1, "Langkah ke-1"],
      [1, "Langkah ke-2"],
      [2, "Langkah ke-3"],
      [2, "Langkah ke-4"],
    ]);
    expect(await kelas(ruang.kode, { v: V, t: "pembahasan", kejadianId: kode.pasang })).toBe(200);
    const bahas2 = (await tungguSampai(() => kk.riwayat.find((m) => m.t === "data_pembahasan" && m.kejadianId === kode.pasang), (x) => x !== undefined, 5000, 50))!;
    expect(skemaServerKelas.safeParse(bahas2).success).toBe(true);
    expect(bahas2).toMatchObject({ bentuk1: "pasang", menjawab1: 3, tepatSemua1: 1, kanan1: kananP });
    expect((bahas2.opsi1 as { jumlah: number; tepat?: string }[]).map((o) => [o.jumlah, o.tepat])).toEqual([
      [2, kananP[0].teks],
      [1, kananP[1].teks],
      [2, kananP[2].teks],
    ]);

    expect(await kelas(ruang.kode, { v: V, t: "tutup_ruang" })).toBe(200);
    await tungguSampai(async () => ((await konsol("GET", `/api/ruang/${ruang.id}`)).isi.ruang as { status?: string } | undefined)?.status, (s) => s === "ditutup", 15_000, 250);
    for (const p of [a, b, c]) p.k.ws.close();

    const rincian = await konsol("GET", `/api/ruang/${ruang.id}/hasil/${b.id}`);
    expect(rincian.status).toBe(200);
    const jb = rincian.isi.jawaban as { kode: string; benar1: boolean; bentuk1?: string; poin1?: number; baris1?: { teks: string; benar: boolean; kamu: string | null; tepat: string | null }[] }[];
    const ru = jb.find((j) => j.kode === kode.urut)!;
    expect(ru).toMatchObject({ benar1: false, bentuk1: "urut", poin1: 30 });
    expect(ru.baris1?.map((x) => [x.kamu, x.tepat])).toEqual([
      ["2", "1"],
      ["1", "2"],
      ["3", "3"],
      ["4", "4"],
    ]);
    const rp = jb.find((j) => j.kode === kode.pasang)!;
    expect(rp).toMatchObject({ bentuk1: "pasang", poin1: 25 });
    expect(rp.baris1?.find((x) => !x.benar)).toEqual({ teks: opsiP[1].teks, benar: false, kamu: kananP[3].teks, tepat: kananP[1].teks });

    const csv = await (await fetch(`${B}/api/ruang/${ruang.id}/ekspor?jenis=jawaban`, { headers: { Cookie: await sesiAdmin(), "CF-Connecting-IP": "10.9.72.27" } })).text();
    const baris = csv.replace(/^\uFEFF/, "").split("\r\n").filter(Boolean).map((x) => x.split(";"));
    expect(baris[0]).toHaveLength(21);
    const barisB = baris.filter((x) => x.includes(b.nama));
    const cu = barisB.find((x) => x[4] === kode.urut)!;
    expect(cu[7]).toMatch(/^[A-D], [A-D], [A-D], [A-D]$/);
    expect(cu[8].split(" · ")).toEqual(urutan("2-1-3-4"));
    expect([cu[9], cu[19], cu[20]]).toEqual(["Tidak", "Urutkan", "30"]);
    const cp = barisB.find((x) => x[4] === kode.pasang)!;
    expect(cp[7]).toMatch(/^A-[1-4], B-[1-4], C-[1-4]$/);
    expect(cp[8]).toContain(`${opsiP[1].teks} = ${kananP[3].teks}`);
    expect([cp[19], cp[20]]).toEqual(["Pasangkan", "25"]);

    const stat = await konsol("GET", `/api/statistik/kejadian?paket=${paket.isi.id}`);
    expect(stat.status).toBe(200);
    const st = stat.isi.kejadian as { kode: string; bentuk1?: string; poin1Rata?: number; pilihan1: { n: number; tepat?: string }[]; benar1: number; dijawab: number; salahTerbanyak?: string | null; keliruTerbanyak: string | null }[];
    const su = st.find((x) => x.kode === kode.urut)!;
    expect(su).toMatchObject({ bentuk1: "urut", dijawab: 3, benar1: 1, salahTerbanyak: "1a", keliruTerbanyak: null });
    expect(su.poin1Rata).toBeCloseTo(70 / 3, 1);
    expect(su.pilihan1.map((o) => [o.n, o.tepat])).toEqual([
      [1, "Langkah ke-1"],
      [1, "Langkah ke-2"],
      [2, "Langkah ke-3"],
      [2, "Langkah ke-4"],
    ]);
    const sp = st.find((x) => x.kode === kode.pasang)!;
    expect(sp).toMatchObject({ bentuk1: "pasang", dijawab: 3, benar1: 1, salahTerbanyak: "1b" });
    expect(sp.poin1Rata).toBeCloseTo(65 / 3, 1);
    expect(sp.pilihan1.map((o) => [o.n, o.tepat])).toEqual([
      [2, kananP[0].teks],
      [1, kananP[1].teks],
      [2, kananP[2].teks],
    ]);
    await nonaktifkan(String(paket.isi.id));
  });
});
