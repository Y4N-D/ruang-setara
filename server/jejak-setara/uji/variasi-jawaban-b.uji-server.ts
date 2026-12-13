// Uji server JS-27b (spesifikasi JS-27, rencana uji "Server"; AC-9 sampai AC-13): Pilih beberapa dan Kelompokkan di
// Worker lokal sungguhan. Kejadian uji P-70 (K-903 dan K-904) disimpan lewat API konsol, diterbitkan, lalu dimainkan tiga
// pemain di ruang biasa: kunci, poin sebagian, rekap, pembahasan layar kelas, rincian, CSV, dan statistik.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { skemaServerPemain } from "../../../app/jejak-setara/inti/protokol";
import { skemaServerKelas } from "../../../app/jejak-setara/inti/protokol-kelas";
import type { IsiKejadian } from "../../../app/jejak-setara/inti/tipe";
import { PROTOKOL_VERSI } from "../../../app/jejak-setara/inti/versi";
import { AKAR, alamat, catatRuangUji, kelas, klien, klienKelas, konsol, sesiAdmin, tungguSampai, type Klien } from "./bantuan";

const V = PROTOKOL_VERSI;
const B = alamat();
const IP = "10.9.72.8";
type Pesan = Record<string, unknown>;
type Pemain = { k: Klien; id: string; nama: string };
const UJI = (JSON.parse(readFileSync(`${AKAR}e2e/jejak-setara/data/kejadian-variasi.json`, "utf8")) as { kejadian: IsiKejadian[] }).kejadian;
const BEBERAPA = UJI.find((k) => k.langkah1.bentuk === "beberapa")!;
const KELOMPOK = UJI.find((k) => k.langkah1.bentuk === "kelompok")!;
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
 * Membuka kejadian lalu mengunci Langkah 1 Pilih beberapa (`isian` = teks yang dipilih) atau Kelompokkan (`isian` =
 * teks → kelompok), dan Langkah 2 bertingkat "tepat".
 */
async function jawab(p: Pemain, kodeRuang: string, kejadianId: string, isi: IsiKejadian, isian: string[] | Map<string, 0 | 1>): Promise<{ buka: Pesan; h1: Pesan }> {
  const t = await titik(kodeRuang, kejadianId);
  expect((await fetch(`${B}/api/uji/ruang/${kodeRuang}/pindahkan`, { method: "POST", body: JSON.stringify({ nama: p.nama, x: t.x, y: t.y + 1 }) })).status).toBe(200);
  await p.k.tungguRiwayat((m) => m.t === "kejadian_terlihat" && m.kejadianId === kejadianId);
  p.k.masuk.length = 0;
  p.k.kirim({ v: V, t: "periksa", kejadianId });
  const buka = await p.k.tunggu((m) => m.t === "kejadian_terbuka" && m.kejadianId === kejadianId);
  expect(skemaServerPemain.safeParse(buka).success).toBe(true);
  const opsi1 = buka.opsi1 as { id: string; teks: string }[];
  if (Array.isArray(isian)) {
    const ids = opsi1.filter((o) => isian.includes(o.teks)).map((o) => o.id);
    p.k.kirim({ v: V, t: "kunci_1", kejadianId, opsiId: ids[0], pilihanIds: ids });
  } else {
    p.k.kirim({ v: V, t: "kunci_1", kejadianId, opsiId: opsi1[0].id, kelompokIsi: opsi1.map((o) => ({ id: o.id, k: isian.get(o.teks) })) });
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

const opsiB = BEBERAPA.langkah1.opsi!;
const opsiK = KELOMPOK.langkah1.opsi!;
/** Kelompok tiap pernyataan K-904: benar semua, atau dengan pernyataan `salah` dibalik. */
const kelompokIsi = (...salah: number[]) => new Map(opsiK.map((o, i) => [o.teks, (salah.includes(i) ? 1 - (o.kelompok ?? 0) : o.kelompok) as 0 | 1]));

describe("JS-27b: Pilih beberapa dan Kelompokkan di Worker lokal", () => {
  const kode: Record<"beberapa" | "kelompok", string> = { beberapa: "", kelompok: "" };

  it("API bank menyimpan kedua bentuk dan menolak kunci Pilih beberapa dan label kelompok yang tidak sah (P-10, P-11)", async () => {
    for (const [b, isi] of [["beberapa", BEBERAPA], ["kelompok", KELOMPOK]] as const) {
      const j = await konsol("POST", "/api/kejadian", { isi });
      expect(j.status, JSON.stringify(j.isi)).toBe(201);
      kode[b] = String(j.isi.kode);
      const d = await konsol("GET", `/api/kejadian/${kode[b]}`);
      expect((d.isi.kerja as { isi: IsiKejadian }).isi.langkah1).toEqual(isi.langkah1);
      expect((await konsol("POST", `/api/kejadian/${kode[b]}/aksi`, { aksi: "ajukan" })).isi.status).toBe("tinjau");
    }
    const satuBenar = { ...BEBERAPA, langkah1: { ...BEBERAPA.langkah1, opsi: opsiB.map((o, i) => ({ ...o, benar: i === 0 })) } };
    const t1 = await konsol("POST", "/api/kejadian", { isi: satuBenar });
    expect(t1.status).toBe(400);
    expect((t1.isi.temuan as { kode: string }[]).map((t) => t.kode)).toContain("OPSI_BENAR_BEBERAPA");
    const labelSama = { ...KELOMPOK, langkah1: { ...KELOMPOK.langkah1, kelompok: ["Hak", "Hak"] } };
    const t2 = await konsol("POST", "/api/kejadian", { isi: labelSama });
    expect(t2.status).toBe(400);
    expect((t2.isi.temuan as { kode: string }[]).map((t) => t.kode)).toContain("KELOMPOK_LABEL");
  });

  it("ruang biasa: kunci, poin sebagian, rekap, pembahasan, rincian, CSV, dan statistik (P-36 sampai P-52; AC-9 sampai AC-13)", async () => {
    const cookie = await peninjau();
    for (const id of new Set([...BEBERAPA.kartu.rujukan, ...KELOMPOK.kartu.rujukan])) expect((await minta(cookie, "POST", `/api/rujukan/${id}/verifikasi`, { terverifikasi: true })).status).toBe(200);
    for (const k of [kode.beberapa, kode.kelompok]) expect((await konsol("POST", `/api/kejadian/${k}/aksi`, { aksi: "terbitkan", catatan: "Uji JS-27b" })).isi).toMatchObject({ nomor: 1 });
    const paket = await konsol("POST", "/api/paket", { nama: `Variasi b ${Date.now()}`, deskripsi: "Dua kejadian JS-27b yang sudah terbit.", aktif: true, kejadian: [kode.beberapa, kode.kelompok] });
    expect(paket.status).toBe(201);
    const r = await konsol("POST", "/api/ruang", { labelKelas: "IX Variasi B", paketId: paket.isi.id, durasiMenit: 10, batasPemain: 40, batasTerlambatMenit: 5, modeNomorAbsen: false, uji: false });
    expect(r.status, JSON.stringify(r.isi)).toBe(201);
    const ruang = r.isi.ruang as { id: string; kode: string };
    catatRuangUji(ruang.kode, ruang.id);
    const [a, b, c] = [await gabung(ruang.kode, 1), await gabung(ruang.kode, 2), await gabung(ruang.kode, 3)];
    expect(await kelas(ruang.kode, { v: V, t: "mulai" })).toBe(200);
    for (const p of [a, b, c]) await p.k.tunggu((m) => m.t === "status_ruang" && m.status === "main", 8000);

    // Pilih beberapa (1a dan 1b benar): A tepat semua, B satu benar (20), C satu benar dan satu keliru (0).
    const ba = await jawab(a, ruang.kode, kode.beberapa, BEBERAPA, [opsiB[0].teks, opsiB[1].teks]);
    expect(ba.buka).toMatchObject({ bentuk: "beberapa" });
    expect(ba.h1).toMatchObject({ bentuk: "beberapa", benar: true, poin: 40 });
    expect((ba.h1.rincian1 as unknown[]).length).toBe(4);
    expect((await jawab(b, ruang.kode, kode.beberapa, BEBERAPA, [opsiB[0].teks])).h1).toMatchObject({ benar: false, poin: 20 });
    expect((await jawab(c, ruang.kode, kode.beberapa, BEBERAPA, [opsiB[1].teks, opsiB[2]!.teks])).h1).toMatchObject({ benar: false, poin: 0 });
    // Kelompokkan: A dan B benar semua, C satu pernyataan salah (30).
    const ka = await jawab(a, ruang.kode, kode.kelompok, KELOMPOK, kelompokIsi());
    expect(ka.buka).toMatchObject({ bentuk: "kelompok", kelompok1: ["Hak", "Kewajiban"] });
    expect(ka.h1).toMatchObject({ bentuk: "kelompok", benar: true, poin: 40 });
    await jawab(b, ruang.kode, kode.kelompok, KELOMPOK, kelompokIsi());
    expect((await jawab(c, ruang.kode, kode.kelompok, KELOMPOK, kelompokIsi(1))).h1).toMatchObject({ benar: false, poin: 30 });

    expect(await kelas(ruang.kode, { v: V, t: "akhiri" })).toBe(200);
    for (const p of [a, b, c]) {
      const s = await p.k.tunggu((m) => m.t === "selesai");
      expect(skemaServerPemain.safeParse(s).success).toBe(true);
      const rekap = s.rekap as { bentuk1?: string; baris1?: unknown[] }[];
      expect(rekap.map((x) => [x.bentuk1, x.baris1?.length]).sort()).toEqual([
        ["beberapa", 4],
        ["kelompok", 4],
      ]);
    }
    await tungguSampai(async () => ((await konsol("GET", `/api/ruang/${ruang.id}`)).isi.langsung as { kirimanTertunda?: boolean } | null)?.kirimanTertunda, (t) => t === false, 20_000, 200);
    const kk = (await klienKelas(ruang.kode))!;
    expect(await kelas(ruang.kode, { v: V, t: "pembahasan", kejadianId: kode.beberapa })).toBe(200);
    const bahas = (await tungguSampai(() => kk.riwayat.find((m) => m.t === "data_pembahasan" && m.kejadianId === kode.beberapa), (x) => x !== undefined, 5000, 50))!;
    expect(skemaServerKelas.safeParse(bahas).success).toBe(true);
    expect(bahas).toMatchObject({ bentuk1: "beberapa", menjawab1: 3, tepatSemua1: 1 });
    expect((bahas.opsi1 as { jumlah: number }[]).map((o) => o.jumlah)).toEqual([2, 2, 1, 0]);
    expect(await kelas(ruang.kode, { v: V, t: "pembahasan", kejadianId: kode.kelompok })).toBe(200);
    const bahas2 = (await tungguSampai(() => kk.riwayat.find((m) => m.t === "data_pembahasan" && m.kejadianId === kode.kelompok), (x) => x !== undefined, 5000, 50))!;
    expect(skemaServerKelas.safeParse(bahas2).success).toBe(true);
    expect(bahas2).toMatchObject({ bentuk1: "kelompok", menjawab1: 3, tepatSemua1: 2 });
    expect((bahas2.opsi1 as { jumlah: number; tepat?: string }[]).map((o) => [o.jumlah, o.tepat])).toEqual([
      [3, "Hak"],
      [2, "Kewajiban"],
      [3, "Hak"],
      [3, "Kewajiban"],
    ]);

    expect(await kelas(ruang.kode, { v: V, t: "tutup_ruang" })).toBe(200);
    await tungguSampai(async () => ((await konsol("GET", `/api/ruang/${ruang.id}`)).isi.ruang as { status?: string } | undefined)?.status, (s) => s === "ditutup", 15_000, 250);
    for (const p of [a, b, c]) p.k.ws.close();

    const rincian = await konsol("GET", `/api/ruang/${ruang.id}/hasil/${c.id}`);
    expect(rincian.status).toBe(200);
    const jc = rincian.isi.jawaban as { kode: string; benar1: boolean; bentuk1?: string; poin1?: number; baris1?: { teks: string; benar: boolean; kamu: string | null; tepat: string | null }[] }[];
    const rb = jc.find((j) => j.kode === kode.beberapa)!;
    expect(rb).toMatchObject({ benar1: false, bentuk1: "beberapa", poin1: 0 });
    expect(rb.baris1?.filter((x) => x.kamu !== null).map((x) => x.teks).sort()).toEqual([opsiB[1].teks, opsiB[2]!.teks].sort());
    const rk = jc.find((j) => j.kode === kode.kelompok)!;
    expect(rk).toMatchObject({ bentuk1: "kelompok", poin1: 30 });
    expect(rk.baris1?.find((x) => !x.benar)).toMatchObject({ teks: opsiK[1].teks, kamu: "Hak", tepat: "Kewajiban" });

    const csv = await (await fetch(`${B}/api/ruang/${ruang.id}/ekspor?jenis=jawaban`, { headers: { Cookie: await sesiAdmin(), "CF-Connecting-IP": "10.9.72.26" } })).text();
    const baris = csv.replace(/^\uFEFF/, "").split("\r\n").filter(Boolean).map((x) => x.split(";"));
    expect(baris[0]).toHaveLength(21);
    const barisC = baris.filter((x) => x.includes(c.nama));
    const cb = barisC.find((x) => x[4] === kode.beberapa)!;
    expect(cb[7].split(", ")).toHaveLength(2);
    expect([cb[9], cb[19], cb[20]]).toEqual(["Tidak", "Pilih beberapa", "0"]);
    const ck = barisC.find((x) => x[4] === kode.kelompok)!;
    expect(ck[7]).toMatch(/^A=(Hak|Kewajiban), B=(Hak|Kewajiban), C=(Hak|Kewajiban), D=(Hak|Kewajiban)$/);
    expect([ck[19], ck[20]]).toEqual(["Kelompokkan", "30"]);

    const stat = await konsol("GET", `/api/statistik/kejadian?paket=${paket.isi.id}`);
    expect(stat.status).toBe(200);
    const st = stat.isi.kejadian as { kode: string; bentuk1?: string; poin1Rata?: number; pilihan1: { n: number; tepat?: string }[]; benar1: number; dijawab: number; terlewatTerbanyak?: string | null; salahTerbanyak?: string | null; keliruTerbanyak: string | null }[];
    expect(st.find((x) => x.kode === kode.beberapa)).toMatchObject({ bentuk1: "beberapa", dijawab: 3, benar1: 1, poin1Rata: 20, terlewatTerbanyak: "1a", keliruTerbanyak: "1c" });
    expect(st.find((x) => x.kode === kode.beberapa)?.pilihan1.map((o) => o.n)).toEqual([2, 2, 1, 0]);
    expect(st.find((x) => x.kode === kode.kelompok)).toMatchObject({ bentuk1: "kelompok", dijawab: 3, benar1: 2, salahTerbanyak: "1b", keliruTerbanyak: null });
    expect(st.find((x) => x.kode === kode.kelompok)?.pilihan1.map((o) => [o.n, o.tepat])).toEqual([
      [3, "Hak"],
      [2, "Kewajiban"],
      [3, "Hak"],
      [3, "Kewajiban"],
    ]);
    await nonaktifkan(String(paket.isi.id));
  });
});
