// Uji ujung ke ujung JS-27d (spesifikasi JS-27, rencana uji "Ujung ke ujung"; AC-4 sampai AC-7, AC-10 sampai AC-14,
// AC-18, AC-21): Susun kata dan Tambahan T-1. Konsol 1280 × 720 memeriksa delapan tombol bentuk, isian Susun kata
// (awalan, kepingan, susunan yang dibuat dengan mengetuk), temuan SUSUNAN_SALAH, pratinjau, simpan, pita pratinjau T-1
// (K-901, K-902, K-903, dan pergantian bentuk), serta catatan huruf statistik T-1 dan "Susunan keliru terbanyak"; ruang
// uji "Uji variasi" (K-907, 9 kejadian Paket inti, dan kejadian isi terpanjang) dimainkan HP 731 × 411 dan HP 915 × 356
// dengan sentuhan, dan laptop 1280 × 720 dengan papan ketik dan Petunjuk; layar kelas sampai pembahasan; lalu rekap,
// rincian pemain, dan CSV jawaban.
import { readFileSync } from "node:fs";
import { expect, test, type APIRequestContext, type Browser, type BrowserContext, type Page } from "@playwright/test";
import { posisiSah } from "../../app/jejak-setara/inti/gerak";
import { uraiRle } from "../../app/jejak-setara/inti/peta";
import { susunStatistik } from "../../app/jejak-setara/inti/statistik";
import type { IsiKejadian, Langkah1Susun } from "../../app/jejak-setara/inti/tipe";
import { buatRuang, EMAIL, idDariKode, kejadianRuang, pindahkanPemain, SANDI, tajukKonsol, tutupRuangBerkas } from "./ruang-uji";

test.afterAll(tutupRuangBerkas);

const FOTO = "docs/jejak-setara/tests/JS-27d";
const UJI = (JSON.parse(readFileSync(new URL("./data/kejadian-variasi.json", import.meta.url), "utf8")) as { kejadian: IsiKejadian[] }).kejadian;
const SUSUN = UJI.find((k) => k.langkah1.bentuk === "susun")!;
const DUA = UJI.find((k) => k.langkah1.bentuk === "dua")!;
const KALIMAT = UJI.find((k) => k.langkah1.bentuk === "kalimat")!;
const BEBERAPA = UJI.find((k) => k.langkah1.bentuk === "beberapa")!;
const L1 = SUSUN.langkah1 as Langkah1Susun;
const INTI_9 = ["K-03", "K-04", "K-05", "K-06", "K-07", "K-08", "K-09", "K-10", "K-11"];
const tingkat = (isi: IsiKejadian, t: string) => isi.langkah2.opsi.find((o) => o.tingkat === t)!.teks;
const teksKeping = (id: string, l: Langkah1Susun = L1) => l.kepingan.find((k) => k.id === id)!.teks;
const KALIMAT_1 = "Wayan tetap bisa belajar di sekolah dan membantu orang tuanya";
const PITA = "Pratinjau. Di ronde, urutan pilihan diacak untuk setiap pemain.";
const PITA_TETAP = "Pratinjau. Di ronde, urutan pilihan sama dengan di sini.";
const HURUF = "Huruf mengikuti urutan asli di bank kejadian. Di ronde, urutan pilihan diacak untuk setiap pemain.";
const HURUF_TETAP = "Huruf mengikuti urutan asli di bank kejadian. Bentuk ini tidak diacak, jadi pemain melihat urutan yang sama.";

/** Teks polos sepanjang `n` karakter dari kata-kata `kata`. */
function teksPanjang(n: number, awal: string, akhir = "", kata = ["warga", "kampung", "menjaga", "hak", "bersama", "dengan", "tenang", "dan", "adil"]): string {
  let t = awal;
  for (let i = 0; t.length < n - akhir.length; i++) t += ` ${kata[i % kata.length]}`;
  return (t.slice(0, n - akhir.length).replace(/\s+$/, "x") + akhir).slice(0, n);
}
/** Kejadian Susun kata dengan isi terpanjang yang diizinkan (AC-5): awalan 30, enam kepingan 15 karakter, pertanyaan 100. */
const SUSUN_PANJANG: IsiKejadian = {
  ...SUSUN,
  zona: "z8",
  judul: teksPanjang(32, "Judul"),
  langkah1: {
    ...L1,
    pertanyaan: teksPanjang(100, "Susun", "."),
    awalan: teksPanjang(30, "Awalan"),
    kepingan: ["Kepingan", "Potongan", "Bagian", "Penggalan", "Serpihan", "Cuplikan"].map((awal, i) => ({ id: `1${"abcdef"[i]}`, teks: teksPanjang(15, awal) })),
    susunan: [["1a", "1b", "1c", "1d", "1e", "1f"]],
    umpanBalikBenar: teksPanjang(160, "Tepat", "."),
    umpanBalikKeliru: teksPanjang(160, "Belum tepat", "."),
  },
};
const LP = SUSUN_PANJANG.langkah1 as Langkah1Susun;

// ---------------------------------------------------------------------------------------------------------------------
// Bantuan

async function api(request: APIRequestContext, metode: "post" | "put" | "get", jalur: string, data?: unknown) {
  const j = await request[metode](jalur, { headers: await tajukKonsol(request), ...(data === undefined ? {} : { data }) });
  return { status: j.status(), isi: (await j.json().catch(() => ({}))) as Record<string, unknown> };
}
/** Kejadian lewat API konsol dengan status tinjau (versi kerja dipakai ruang uji, P-70). */
async function simpanKejadian(request: APIRequestContext, isi: IsiKejadian): Promise<string> {
  const j = await api(request, "post", "/api/kejadian", { isi });
  expect(j.status, JSON.stringify(j.isi)).toBe(201);
  const kode = String(j.isi.kode);
  expect((await api(request, "post", `/api/kejadian/${kode}/aksi`, { aksi: "ajukan" })).status).toBe(200);
  return kode;
}

async function masukKonsol(browser: Browser, baseURL: string, request: APIRequestContext): Promise<{ ctx: BrowserContext; g: Page }> {
  await tajukKonsol(request); // akun admin uji
  const ctx = await browser.newContext({ baseURL, viewport: { width: 1280, height: 720 }, timezoneId: "Asia/Makassar" });
  const g = await ctx.newPage();
  await g.goto("/admin/");
  await g.getByLabel("Email", { exact: true }).fill(EMAIL);
  await g.getByLabel("Sandi", { exact: true }).fill(SANDI);
  await g.getByRole("button", { name: "Masuk", exact: true }).click();
  await expect(g.getByRole("heading", { name: "Dasbor" })).toBeVisible();
  return { ctx, g };
}

type Catatan = { konsol: string[]; respons: string[] };
interface Pemain {
  ctx: BrowserContext;
  page: Page;
  nama: string;
  kode: string;
  catatan: Catatan;
  diambil: string[];
}
async function gabung(browser: Browser, baseURL: string, kode: string, ukuran: { width: number; height: number }, sentuh: boolean, avatar: number): Promise<Pemain> {
  const ctx = await browser.newContext({ baseURL, viewport: ukuran, ...(sentuh ? { isMobile: true, hasTouch: true, deviceScaleFactor: 2.625 } : {}) });
  const page = await ctx.newPage();
  const catatan: Catatan = { konsol: [], respons: [] };
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") catatan.konsol.push(`${m.type()}: ${m.text()}`);
  });
  page.on("pageerror", (e) => catatan.konsol.push(`pageerror: ${e.message}`));
  page.on("response", (j) => {
    if (j.status() >= 400) catatan.respons.push(`${j.status()} ${j.url()}`);
  });
  await page.goto(`/?kode=${kode}`);
  await expect(page.getByRole("heading", { name: "Pilih nama dan avatar" })).toBeVisible({ timeout: 20_000 });
  const pilihan = page.getByRole("radiogroup", { name: "Nama samaran" }).getByRole("radio").first();
  const nama = (await pilihan.textContent())?.replace("▶", "").trim() ?? "";
  await pilihan.click();
  await page.getByRole("radio", { name: `Avatar ${avatar}` }).click();
  await page.getByRole("button", { name: "Gabung" }).click();
  await expect(dunia(page)).toHaveAttribute("data-diri", /^\d+,\d+$/);
  return { ctx, page, nama, kode, catatan, diambil: [] };
}

const dunia = (page: Page) => page.locator("canvas.js-kanvas-dunia");
const dialog = (page: Page) => page.getByRole("dialog").filter({ has: page.locator("#js-dialog-judul") });
const tampilan = (page: Page) => page.locator(".js-dialog").getAttribute("data-tampilan");
const tunggu = (page: Page) => page.waitForTimeout(700); // masa tunggu 600 ms setiap tampilan dialog (JS-08 P-48)
const chip = (page: Page) => page.locator("#js-dialog-chip");
const arahan = (page: Page) => page.locator(".js-dialog .js-arahan");
const esc = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Tombol kepingan dengan teks `teks`, di mana pun letaknya. */
const keping = (page: Page, teks: string) => page.locator(".js-dialog .js-kepingan", { hasText: new RegExp(`^${esc(teks)}`) });
const kalimat = (page: Page) => page.locator(".js-dialog .js-kalimat-susun");
const sisa = (page: Page) => page.locator(".js-dialog .js-sisa-susun");
/** Tinggi isi dialog yang harus digulir (px). */
const gulir = (page: Page) => page.locator(".js-dialog-isi").evaluate((el) => Math.max(0, el.scrollHeight - el.clientHeight));

async function dekati(request: APIRequestContext, p: Pemain, kejadianId: string): Promise<void> {
  const t = (await kejadianRuang(request, p.kode)).find((k) => k.kejadianId === kejadianId)!.titik[0];
  expect((await pindahkanPemain(request, p.kode, p.nama, t.x, t.y + 1)).status()).toBe(200);
  await expect(dunia(p.page)).toHaveAttribute("data-jangkauan", kejadianId, { timeout: 5000 });
}
/** Semua target sentuh di tampilan dialog sedikitnya 44 × 44 px (AC-5). */
async function targetSentuh(page: Page): Promise<void> {
  const ukuran = await page.locator('.js-dialog [data-pilihan="ya"], .js-dialog-kaki button').evaluateAll((el) => el.map((e) => e.getBoundingClientRect()).map((r) => [Math.round(r.width), Math.round(r.height)]));
  for (const [l, t] of ukuran) expect(Math.min(l, t), JSON.stringify(ukuran)).toBeGreaterThanOrEqual(44);
}

// Kotak buku (Petunjuk) untuk laptop: diambil dengan berjalan melewatinya (seperti uji JS-09).
type Kotak = { id: string; jenis: string; x: number; y: number };
const kampung = JSON.parse(readFileSync(new URL("../../app/jejak-setara/peta/kampung.json", import.meta.url), "utf8")) as { lebar: number; tinggi: number; tabrakan: string; kotak: Kotak[] };
const GRID = { lebar: kampung.lebar, tinggi: kampung.tinggi, tabrakan: uraiRle(kampung.tabrakan, kampung.lebar * kampung.tinggi) };
const bebas = (y: number, x0: number, x1: number) => {
  for (let x = Math.floor(x0); x <= x1; x++) if (!posisiSah(GRID, x, y)) return false;
  return true;
};
async function ambilBuku(request: APIRequestContext, p: Pemain): Promise<void> {
  const kt = kampung.kotak.find((k) => k.jenis === "buku" && !p.diambil.includes(k.id) && bebas(k.y * 16 + 12, k.x * 16 - 8, k.x * 16 + 56))!;
  expect((await pindahkanPemain(request, p.kode, p.nama, kt.x - 1, kt.y)).status()).toBe(200);
  await expect(dunia(p.page)).toHaveAttribute("data-diri", `${(kt.x - 1) * 16 + 8},${kt.y * 16 + 12}`);
  await p.page.keyboard.down("ArrowRight");
  await p.page.waitForTimeout(450);
  await p.page.keyboard.up("ArrowRight");
  p.diambil.push(kt.id);
}

/** HP: mengetuk kepingan menurut id asli. */
async function susunHp(page: Page, l: Langkah1Susun, ids: string[]): Promise<void> {
  for (const id of ids) await keping(page, teksKeping(id, l)).tap();
}

// ---------------------------------------------------------------------------------------------------------------------
// Konsol

test("konsol: delapan bentuk, isian Susun kata dengan susunan yang diketuk, temuan, pratinjau, simpan, dan pita pratinjau T-1 (P-60 sampai P-66; AC-14, AC-21)", async ({ browser, baseURL, request }) => {
  test.setTimeout(240_000);
  const { ctx, g } = await masukKonsol(browser, baseURL!, request);
  const galat: string[] = [];
  g.on("pageerror", (e) => galat.push(e.message));
  const bentuk = g.getByRole("group", { name: "Bentuk Langkah 1" });
  const bingkai = g.frameLocator("iframe[title='Pratinjau']");
  const pita = bingkai.locator(".js-pratinjau-pita");
  const bagian = (judul: string) => g.locator("fieldset.js-sunting-bagian").filter({ has: g.locator("legend", { hasText: new RegExp(`^${judul}$`) }) });
  const l1 = bagian("Langkah 1");
  const ringkas = g.locator(".js-sunting-ringkas");
  const konfirmasi = g.getByRole("dialog", { name: "Ubah bentuk Langkah 1?" });
  const susunanKe = (n: number) => l1.getByRole("group", { name: `Susunan benar ${n}` });

  // Kejadian baru: delapan tombol bentuk; Susun kata dengan awalan, empat kepingan kosong, satu susunan kosong.
  await g.goto("/admin/#/kejadian/baru");
  await expect(bentuk.getByRole("button")).toHaveText(["Pilih satu", "Dua pilihan", "Pilih kalimat", "Pilih beberapa", "Kelompokkan", "Urutkan", "Pasangkan", "Susun kata"]);
  await bentuk.getByRole("button", { name: "Susun kata" }).click();
  await expect(konfirmasi).toHaveCount(0); // pilihan masih kosong
  await expect(g.getByText("4–6 kepingan dan 1–3 susunan benar. Tulis semua susunan lain yang tetap benar.")).toBeVisible();
  await expect(l1.getByLabel("Awalan (boleh kosong)")).toHaveValue("");
  await expect(l1.getByLabel(/^Kepingan [A-F]$/)).toHaveCount(4);
  await expect(l1.getByRole("button", { name: /^Hapus Kepingan/ }).first()).toBeDisabled();
  await expect(susunanKe(1)).toContainText("Ketuk kepingan sesuai urutan kalimat yang benar.");
  await expect(l1.getByLabel("Umpan balik bila benar")).toBeVisible();
  await expect(l1.getByLabel("Umpan balik bila keliru")).toBeVisible();
  await expect(l1.getByText("Kunci", { exact: true })).toHaveCount(0);
  await l1.getByRole("button", { name: "Tambah kepingan" }).click();
  await l1.getByRole("button", { name: "Tambah kepingan" }).click();
  await expect(l1.getByLabel(/^Kepingan [A-F]$/)).toHaveCount(6);
  await expect(l1.getByRole("button", { name: "Tambah kepingan" })).toBeDisabled();
  await l1.getByLabel("Kepingan F", { exact: true }).fill("layak");
  await bentuk.getByRole("button", { name: "Pilih satu" }).click();
  await expect(konfirmasi).toBeVisible(); // teks kepingan ikut hilang (P-61)
  await konfirmasi.getByRole("button", { name: "Batal" }).click();

  // K-907 dari API: kepingan, awalan, dua susunan; menyusun ulang dengan mengetuk; temuan SUSUNAN_SALAH; simpan dan buka lagi.
  const kode = await simpanKejadian(request, SUSUN);
  await g.goto(`/admin/#/kejadian/${kode}`);
  await expect(bentuk.getByRole("button", { name: "Susun kata" })).toHaveAttribute("aria-pressed", "true");
  await expect(l1.getByLabel("Awalan (boleh kosong)")).toHaveValue(L1.awalan!);
  await expect(l1.getByLabel("Kepingan E", { exact: true })).toHaveValue(teksKeping("1e"));
  await expect(susunanKe(1).locator(".js-sunting-susunan-kalimat")).toHaveText(KALIMAT_1);
  await expect(susunanKe(2).locator(".js-sunting-susunan-kalimat")).toHaveText("Wayan tetap bisa membantu orang tuanya dan belajar di sekolah");
  await expect(ringkas).toHaveText(/^Semua isian sah/, { timeout: 10_000 });
  await expect(bingkai.locator("#js-dialog-chip")).toHaveText("Langkah 1 dari 2 · Susun kata");
  await expect(pita).toHaveText(PITA);
  await bentuk.evaluate((el) => el.scrollIntoView({ block: "start" }));
  await g.screenshot({ path: `${FOTO}/konsol-penyunting-susun-1280x720.png` });
  await susunanKe(2).getByRole("button", { name: "Ulangi susunan ini" }).click();
  await expect(susunanKe(2).locator(".js-sunting-susunan-kalimat")).toHaveText("Ketuk kepingan sesuai urutan kalimat yang benar.");
  await expect(g.getByText("Setiap susunan harus memakai semua kepingan tepat sekali, tanpa susunan yang sama.")).toBeVisible({ timeout: 10_000 });
  await expect(g.getByRole("button", { name: "Simpan", exact: true })).toBeDisabled();
  await g.locator("#js-sunting-susunan-t").evaluate((el) => el.scrollIntoView({ block: "center" }));
  await g.screenshot({ path: `${FOTO}/konsol-penyunting-susun-temuan-1280x720.png` });
  for (const id of ["1d", "1e", "1c"]) await susunanKe(2).getByRole("button", { name: teksKeping(id), exact: true }).click();
  await expect(susunanKe(2).getByRole("button", { name: teksKeping("1d"), exact: true })).toBeDisabled(); // sudah dipakai
  for (const id of ["1a", "1b"]) await susunanKe(2).getByRole("button", { name: teksKeping(id), exact: true }).click();
  await expect(susunanKe(2).locator(".js-sunting-susunan-kalimat")).toHaveText("Wayan tetap bisa membantu orang tuanya dan belajar di sekolah");
  await l1.getByRole("button", { name: "Tambah susunan lain" }).click();
  await expect(susunanKe(3)).toBeVisible();
  await expect(l1.getByRole("button", { name: "Tambah susunan lain" })).toBeDisabled();
  await susunanKe(3).getByRole("button", { name: "Hapus susunan" }).click();
  await expect(susunanKe(3)).toHaveCount(0);
  await l1.getByLabel("Kepingan A", { exact: true }).fill("x".repeat(16));
  await expect(l1.getByText("16/15")).toBeVisible();
  await l1.getByLabel("Kepingan A", { exact: true }).fill(teksKeping("1a"));
  await l1.getByLabel("Awalan (boleh kosong)").fill("Wayan tetap boleh");
  await expect(susunanKe(1).locator(".js-sunting-susunan-kalimat")).toHaveText(KALIMAT_1.replace("bisa", "boleh"));
  await expect(ringkas).toHaveText(/^Semua isian sah/, { timeout: 10_000 });
  await g.getByRole("button", { name: "Simpan", exact: true }).click();
  await expect(g.getByText("Tersimpan.")).toBeVisible();
  await g.reload();
  await expect(l1.getByLabel("Awalan (boleh kosong)")).toHaveValue("Wayan tetap boleh");
  await expect(susunanKe(2).locator(".js-sunting-susunan-kalimat")).toHaveText("Wayan tetap boleh membantu orang tuanya dan belajar di sekolah");

  // T-1: Dua pilihan dan Pilih kalimat dengan pita urutan tetap; Pilih beberapa tetap pita lama; pita berganti saat bentuk diubah.
  const kodeDua = await simpanKejadian(request, DUA);
  await g.goto(`/admin/#/kejadian/${kodeDua}`);
  await expect(bingkai.locator("#js-dialog-chip")).toHaveText("Langkah 1 dari 2 · Dua pilihan", { timeout: 10_000 });
  await expect(pita).toHaveText(PITA_TETAP);
  await g.screenshot({ path: `${FOTO}/konsol-pratinjau-pita-dua-1280x720.png` });
  // Pilih satu: pratinjau digambar lagi sesudah keempat pilihan berisi (P-12), dengan pita lama.
  await bentuk.getByRole("button", { name: "Pilih satu" }).click();
  await expect(konfirmasi).toHaveCount(0);
  await l1.getByLabel("Pilihan C", { exact: true }).fill("Tidak tahu");
  await l1.getByLabel("Pilihan D", { exact: true }).fill("Bergantung keadaan");
  await expect(bingkai.locator("#js-dialog-chip")).toHaveText("Langkah 1 dari 2", { timeout: 10_000 });
  await expect(pita).toHaveText(PITA);
  await bentuk.getByRole("button", { name: "Dua pilihan" }).click();
  await konfirmasi.getByRole("button", { name: "Ubah bentuk" }).click(); // pilihan C dan D ikut hilang
  await expect(bingkai.locator("#js-dialog-chip")).toHaveText("Langkah 1 dari 2 · Dua pilihan", { timeout: 10_000 });
  await expect(pita).toHaveText(PITA_TETAP);
  const kodeKalimat = await simpanKejadian(request, KALIMAT);
  await g.goto(`/admin/#/kejadian/${kodeKalimat}`);
  await expect(bingkai.locator("#js-dialog-chip")).toHaveText("Langkah 1 dari 2 · Pilih kalimat", { timeout: 10_000 });
  await expect(pita).toHaveText(PITA_TETAP);
  const kodeBeberapa = await simpanKejadian(request, BEBERAPA);
  await g.goto(`/admin/#/kejadian/${kodeBeberapa}`);
  await expect(bingkai.locator("#js-dialog-chip")).toHaveText("Langkah 1 dari 2 · Pilih beberapa", { timeout: 10_000 });
  await expect(pita).toHaveText(PITA);
  expect(galat).toEqual([]);
  await ctx.close();
});

test("konsol: statistik Susun kata dan catatan huruf T-1 (P-50; AC-12, AC-21)", async ({ browser, baseURL, request }) => {
  test.setTimeout(120_000);
  const { ctx, g } = await masukKonsol(browser, baseURL!, request);
  // Statistik dari fungsi yang sama dengan Worker (susunStatistik), lewat jawaban API tiruan (pola uji JS-13).
  const bankAwal = JSON.parse(readFileSync(new URL("../../server/jejak-setara/seed/bank-awal.json", import.meta.url), "utf8")) as { kejadian: IsiKejadian[] };
  const isiSatu = bankAwal.kejadian.find((k) => k.kode === "K-03")!;
  const versi = [
    { id: "v-03", kode: "K-03", nomor: 1, isi_json: JSON.stringify(isiSatu) },
    { id: "v-901", kode: "K-901", nomor: 1, isi_json: JSON.stringify(DUA) },
    { id: "v-902", kode: "K-902", nomor: 1, isi_json: JSON.stringify(KALIMAT) },
    { id: "v-903", kode: "K-903", nomor: 1, isi_json: JSON.stringify(BEBERAPA) },
    { id: "v-907", kode: "K-907", nomor: 1, isi_json: JSON.stringify(SUSUN) },
  ];
  const b = (v: string, o1: string, n: number) => ({ jenis: 0, v, o1, o2: null, detik: null, n, np: 0, pt: 0 });
  const kejadian = susunStatistik(
    [b("v-03", "1a", 5), b("v-03", "1b", 3), b("v-901", "1a", 4), b("v-901", "1b", 2), b("v-902", "1b", 6), b("v-903", "1a,1c", 5), b("v-907", "1a,1b,1c,1d,1e", 4), b("v-907", "1d,1e,1c,1a,1b", 2), b("v-907", "1b,1a,1c,1d,1e", 3), b("v-907", "1e,1d,1c,1b,1a", 1)],
    versi,
  );
  await g.route("**/api/statistik/kejadian**", (r) => r.fulfill({ json: { cakupan: { ruang: 3, pemain: 40, jawaban: 40 }, kejadian, paket: [] } }));
  await g.goto("/admin/#/statistik");
  await expect(g.getByRole("heading", { level: 1 })).toHaveText("Statistik");
  const rincian = g.locator(".js-statistik-rincian-baris");
  const buka = async (kode: string) => {
    await g.getByRole("button", { name: `Rincian ${kode} versi 1` }).click();
    await expect(rincian).toHaveCount(1);
  };
  await buka("K-907");
  await expect(rincian.getByText("Bentuk Langkah 1: Susun kata")).toBeVisible();
  await expect(rincian.getByText("Persen pemain yang benar untuk setiap butir.")).toBeVisible();
  await expect(rincian.getByText("Susunan keliru terbanyak: Wayan tetap bisa di sekolah belajar dan membantu orang tuanya")).toBeVisible();
  await expect(rincian.getByText("E. orang tuanya")).toBeVisible();
  await expect(rincian.getByText(HURUF, { exact: true })).toBeVisible();
  await rincian.evaluate((el) => el.scrollIntoView({ block: "start" }));
  await g.screenshot({ path: `${FOTO}/konsol-statistik-susun-1280x720.png` });
  for (const [kode, teks] of [
    ["K-901", HURUF_TETAP],
    ["K-902", HURUF_TETAP],
    ["K-903", HURUF],
    ["K-03", HURUF],
  ] as const) {
    await buka(kode);
    await expect(rincian.getByText(teks, { exact: true }), kode).toBeVisible();
    if (kode === "K-901") {
      await rincian.evaluate((el) => el.scrollIntoView({ block: "start" }));
      await g.screenshot({ path: `${FOTO}/konsol-statistik-huruf-dua-1280x720.png` });
    }
  }
  await ctx.close();
});

// ---------------------------------------------------------------------------------------------------------------------
// Ronde

test("ronde: Susun kata di HP 731 × 411, HP 915 × 356, dan laptop dengan papan ketik dan Petunjuk; pembahasan, rekap, rincian, dan CSV (AC-4 sampai AC-7, AC-10, AC-11, AC-13, AC-18)", async ({
  browser,
  baseURL,
  request,
}) => {
  test.setTimeout(480_000);
  const kodeS = await simpanKejadian(request, SUSUN);
  const kodePanjang = await simpanKejadian(request, SUSUN_PANJANG);
  const paket = await api(request, "post", "/api/paket", {
    nama: `Uji variasi d ${Date.now()}`,
    deskripsi: "Kejadian uji JS-27d dan sembilan kejadian Paket inti.",
    aktif: true,
    kejadian: [kodeS, ...INTI_9, kodePanjang],
  });
  expect(paket.status, JSON.stringify(paket.isi)).toBe(201);
  const kode = await buatRuang(request, { paketId: paket.isi.id, labelKelas: "IX Variasi D" });
  expect((await kejadianRuang(request, kode)).length).toBe(11);

  const { ctx: konsolCtx, g } = await masukKonsol(browser, baseURL!, request);
  await g.goto(`/admin/#/ruang/${idDariKode(kode)}`);
  const [kelas] = await Promise.all([konsolCtx.waitForEvent("page"), g.getByRole("link", { name: "Buka layar kelas" }).click()]);
  await expect(kelas.locator(".js-kelas-kode")).toHaveText(kode);

  const hp = await gabung(browser, baseURL!, kode, { width: 731, height: 411 }, true, 1);
  const hpKecil = await gabung(browser, baseURL!, kode, { width: 915, height: 356 }, true, 2);
  const laptop = await gabung(browser, baseURL!, kode, { width: 1280, height: 720 }, false, 3);
  await expect(kelas.locator(".js-kelas-daftar li")).toHaveCount(3);
  await kelas.keyboard.press(" ");
  for (const p of [hp, hpKecil, laptop]) await expect(p.page.locator(".js-dunia")).toHaveAttribute("data-status", "main", { timeout: 15_000 });
  const ukurGulir: Record<string, number> = {};

  // HP 731 × 411: awalan, kepingan masuk ke akhir kalimat, kembali ke tempat semula, susunan keliru, umpan balik.
  await dekati(request, hp, kodeS);
  await hp.page.locator(".js-tombol-periksa").tap();
  await expect(dialog(hp.page)).toBeVisible();
  await expect(chip(hp.page)).toHaveText("Langkah 1 dari 2 · Susun kata");
  await expect(arahan(hp.page)).toHaveText("Ketuk kepingan sesuai urutan kalimat. Ketuk lagi untuk mengembalikannya.");
  await hp.page.screenshot({ path: `${FOTO}/susun-situasi-731x411.png` });
  await tunggu(hp.page);
  await hp.page.getByRole("button", { name: "Lihat pilihan" }).tap();
  await expect.poll(() => tampilan(hp.page)).toBe("pilihan1");
  await expect(kalimat(hp.page)).toHaveText(L1.awalan!);
  await expect(kalimat(hp.page)).toHaveAttribute("aria-live", "polite");
  await expect(sisa(hp.page).locator(".js-kepingan")).toHaveCount(5);
  const awal = await sisa(hp.page).locator(".js-kepingan").allTextContents();
  await expect(hp.page.getByRole("button", { name: "Kunci jawaban" })).toHaveAttribute("aria-disabled", "true");
  ukurGulir["susun-731x411"] = await gulir(hp.page);
  await targetSentuh(hp.page);
  await tunggu(hp.page);
  await susunHp(hp.page, L1, ["1c", "1b"]);
  await expect(kalimat(hp.page)).toHaveText(`${L1.awalan}${teksKeping("1c")}${teksKeping("1b")}`);
  await keping(hp.page, teksKeping("1c")).tap(); // kembali ke tempat semula di bawah
  await expect(kalimat(hp.page).locator(".js-kepingan")).toHaveText([teksKeping("1b")]);
  await expect(sisa(hp.page).locator(".js-kepingan")).toHaveText(awal.filter((t) => t !== teksKeping("1b")));
  await susunHp(hp.page, L1, ["1a", "1c", "1d", "1e"]); // "di sekolah belajar dan membantu orang tuanya"
  await expect(sisa(hp.page).locator(".js-kepingan")).toHaveCount(0);
  await expect(hp.page.getByRole("button", { name: "Kunci jawaban" })).not.toHaveAttribute("aria-disabled", "true");
  await hp.page.screenshot({ path: `${FOTO}/susun-pilihan-731x411.png` });
  await hp.page.getByRole("button", { name: "Kunci jawaban" }).tap();
  await expect.poll(() => tampilan(hp.page)).toBe("umpan");
  await expect(hp.page.locator(".js-pita-umpan")).toContainText("Belum tepat");
  await expect(hp.page.locator(".js-pita-umpan")).toContainText(L1.umpanBalikKeliru);
  await expect(hp.page.locator(".js-status-butir")).toHaveText(["Susunanmu: Wayan tetap bisa di sekolah belajar dan membantu orang tuanya", `Susunan yang tepat: ${KALIMAT_1}`]);
  await hp.page.screenshot({ path: `${FOTO}/susun-umpan-731x411.png` });
  await tunggu(hp.page);
  await hp.page.getByRole("button", { name: "Lanjut ke Langkah 2" }).tap();
  await tunggu(hp.page);
  await hp.page.locator(".js-dialog .js-teks-pilihan", { hasText: tingkat(SUSUN, "tepat") }).tap();
  await hp.page.getByRole("button", { name: "Kunci jawaban" }).tap();
  await expect.poll(() => tampilan(hp.page)).toBe("kartu");
  await tunggu(hp.page);
  await hp.page.getByRole("button", { name: "Lanjut menjelajah" }).tap();
  await expect(dialog(hp.page)).toHaveCount(0);

  // AC-5: isi terpanjang di tiga ukuran HP, dengan semua kepingan di kalimat: Susun kata 0 px gulir, Kunci jawaban
  // terlihat, target ≥ 44 px.
  for (const u of [
    { width: 731, height: 411, nama: "731x411" },
    { width: 640, height: 360, nama: "640x360" },
    { width: 915, height: 356, nama: "610x343" },
  ]) {
    await hp.page.setViewportSize({ width: u.width, height: u.height });
    await dekati(request, hp, kodePanjang);
    await hp.page.locator(".js-tombol-periksa").tap();
    await expect(dialog(hp.page)).toBeVisible();
    await tunggu(hp.page);
    await hp.page.getByRole("button", { name: "Lihat pilihan" }).tap();
    await expect.poll(() => tampilan(hp.page)).toBe("pilihan1");
    await tunggu(hp.page);
    ukurGulir[`susun-panjang-awal-${u.nama}`] = await gulir(hp.page);
    await susunHp(hp.page, LP, ["1f", "1e", "1d", "1c", "1b", "1a"]);
    ukurGulir[`susun-panjang-${u.nama}`] = await gulir(hp.page);
    await targetSentuh(hp.page);
    await expect(hp.page.getByRole("button", { name: "Kunci jawaban" })).toBeInViewport();
    await hp.page.screenshot({ path: `${FOTO}/susun-panjang-pilihan-${u.nama}.png` });
    await tunggu(hp.page);
    await hp.page.getByRole("button", { name: "Tutup" }).tap();
    await expect(dialog(hp.page)).toHaveCount(0);
  }
  await hp.page.setViewportSize({ width: 731, height: 411 });
  console.log("GULIR_JS27D", JSON.stringify(ukurGulir));

  // HP 915 × 356 (dunia 610 × 343), sentuhan: susunan benar kedua (40), dengan baris arahan kemunculan pertama.
  await dekati(request, hpKecil, kodeS);
  await hpKecil.page.locator(".js-tombol-periksa").tap();
  await expect(dialog(hpKecil.page)).toBeVisible();
  await expect(arahan(hpKecil.page)).toBeVisible();
  await tunggu(hpKecil.page);
  await hpKecil.page.getByRole("button", { name: "Lihat pilihan" }).tap();
  await expect.poll(() => tampilan(hpKecil.page)).toBe("pilihan1");
  await tunggu(hpKecil.page);
  ukurGulir["susun-610x343"] = await gulir(hpKecil.page);
  await susunHp(hpKecil.page, L1, ["1d", "1e", "1c", "1a", "1b"]);
  ukurGulir["susun-penuh-610x343"] = await gulir(hpKecil.page);
  await targetSentuh(hpKecil.page);
  await expect(hpKecil.page.getByRole("button", { name: "Kunci jawaban" })).toBeInViewport();
  await hpKecil.page.screenshot({ path: `${FOTO}/susun-pilihan-610x343.png` });
  await hpKecil.page.getByRole("button", { name: "Kunci jawaban" }).tap();
  await expect.poll(() => tampilan(hpKecil.page)).toBe("umpan");
  await expect(hpKecil.page.locator(".js-pita-umpan")).toContainText("Tepat");
  await expect(hpKecil.page.locator(".js-pita-poin")).toHaveText("+40");
  await expect(hpKecil.page.locator(".js-status-butir")).toHaveText(["Susunanmu: Wayan tetap bisa membantu orang tuanya dan belajar di sekolah"]);
  await hpKecil.page.screenshot({ path: `${FOTO}/susun-umpan-610x343.png` });
  await tunggu(hpKecil.page);
  await hpKecil.page.getByRole("button", { name: "Lanjut ke Langkah 2" }).tap();
  await tunggu(hpKecil.page);
  await hpKecil.page.locator(".js-dialog .js-teks-pilihan", { hasText: tingkat(SUSUN, "kurang") }).tap();
  await hpKecil.page.getByRole("button", { name: "Kunci jawaban" }).tap();
  await expect.poll(() => tampilan(hpKecil.page)).toBe("kartu");
  await tunggu(hpKecil.page);
  await hpKecil.page.getByRole("button", { name: "Lanjut menjelajah" }).tap();
  await expect(dialog(hpKecil.page)).toHaveCount(0);
  console.log("GULIR_JS27D_SEMUA", JSON.stringify(ukurGulir));
  for (const [k, n] of Object.entries(ukurGulir)) expect(n, k).toBe(0);

  // Laptop 1280 × 720, papan ketik, dengan Petunjuk (P-29): semua kepingan kembali, kepingan pertama susunan benar di
  // awal dan terkunci; angka menempatkan kepingan menurut urutan tampil; Enter mengembalikan kepingan yang difokus.
  await ambilBuku(request, laptop);
  await dekati(request, laptop, kodeS);
  await laptop.page.keyboard.press("e");
  await expect(dialog(laptop.page)).toBeVisible();
  expect(await tampilan(laptop.page)).toBe("langkah1");
  await tunggu(laptop.page);
  const urutanL = await sisa(laptop.page).locator(".js-kepingan").allTextContents();
  const nomor = (id: string) => String(urutanL.indexOf(teksKeping(id)) + 1);
  await laptop.page.keyboard.press(nomor("1d")); // ditempatkan sebelum Petunjuk
  await expect(kalimat(laptop.page).locator(".js-kepingan")).toHaveText([teksKeping("1d")]);
  await laptop.page.locator('.js-dialog-kaki [data-aksi="petunjuk"]').click();
  await expect(laptop.page.locator(".js-kotak-petunjuk")).toContainText(L1.petunjuk);
  const pertama = kalimat(laptop.page).locator(".js-kepingan").first();
  await expect(pertama).toContainText(teksKeping("1a"));
  await expect(pertama).toContainText("dari Petunjuk");
  await expect(pertama).toHaveAttribute("aria-disabled", "true");
  await expect(kalimat(laptop.page).locator(".js-kepingan")).toHaveCount(1); // kepingan lama kembali
  await laptop.page.screenshot({ path: `${FOTO}/susun-petunjuk-1280x720.png` });
  await laptop.page.keyboard.press(nomor("1b"));
  await laptop.page.keyboard.press(nomor("1e"));
  await expect(keping(laptop.page, teksKeping("1e"))).toBeFocused(); // fokus mengikuti kepingan yang pindah
  await laptop.page.keyboard.press("Enter"); // kembali ke bawah
  await expect.poll(() => tampilan(laptop.page)).toBe("langkah1");
  await expect(kalimat(laptop.page).locator(".js-kepingan")).toHaveCount(2);
  await expect(keping(laptop.page, teksKeping("1e"))).toBeFocused();
  for (const id of ["1c", "1d", "1e"]) await laptop.page.keyboard.press(nomor(id));
  await expect(kalimat(laptop.page)).toHaveText(new RegExp(`^${esc(L1.awalan!)}${esc(teksKeping("1a"))}dari Petunjuk`));
  await laptop.page.getByRole("button", { name: "Kunci jawaban" }).focus();
  await laptop.page.keyboard.press("Enter");
  await expect.poll(() => tampilan(laptop.page)).toBe("umpan");
  await expect(laptop.page.locator(".js-pita-umpan")).toContainText("Tepat");
  await expect(laptop.page.locator(".js-status-butir")).toHaveText([`Susunanmu: ${KALIMAT_1}`]);
  await laptop.page.screenshot({ path: `${FOTO}/susun-umpan-1280x720.png` });
  await tunggu(laptop.page);
  await laptop.page.keyboard.press("Enter");
  await expect.poll(() => tampilan(laptop.page)).toBe("langkah2");
  await tunggu(laptop.page);
  await laptop.page.keyboard.press("1");
  await laptop.page.keyboard.press("Enter");
  await expect.poll(() => tampilan(laptop.page)).toBe("kartu");
  await tunggu(laptop.page);
  await laptop.page.keyboard.press("Enter");
  await expect(dialog(laptop.page)).toHaveCount(0);

  // Akhiri: rekap di HP, lalu pembahasan di layar kelas (P-36, P-37).
  await kelas.keyboard.press("a");
  await kelas.getByRole("dialog", { name: "Akhiri ronde sekarang?" }).getByRole("button", { name: "Akhiri" }).click();
  await expect(hp.page.getByRole("heading", { name: "Ronde selesai" })).toBeVisible({ timeout: 15_000 });
  const butirS = hp.page.locator(".js-rekap-butir", { hasText: SUSUN.judul });
  await expect(butirS).toContainText("Susunanmu: Wayan tetap bisa di sekolah belajar dan membantu orang tuanya");
  await expect(butirS).toContainText(`Susunan yang tepat: ${KALIMAT_1}`);
  await hp.page.screenshot({ path: `${FOTO}/rekap-731x411.png`, fullPage: true });
  await expect(kelas.getByText(/Ronde selesai · IX Variasi D/)).toBeVisible();
  await kelas.keyboard.press("ArrowRight");
  await expect(kelas.getByText(/^Kejadian 1 dari 11 · 3 pemain menjawab$/)).toBeVisible();
  await expect(kelas.locator(".js-kelas-susunan")).toHaveText(KALIMAT_1);
  await expect(kelas.locator(".js-kelas-catatan")).toHaveCount(0);
  await expect(kelas.locator(".js-kelas-tepat-semua")).toHaveText("Tepat semua: 67%");
  for (const u of [
    { width: 1024, height: 768 },
    { width: 1920, height: 1080 },
  ]) {
    await kelas.setViewportSize(u);
    await kelas.waitForTimeout(200);
    await kelas.screenshot({ path: `${FOTO}/kelas-pembahasan-susun-${u.width}x${u.height}.png` });
  }

  // Hasil: rincian pemain di konsol dan CSV jawaban (P-51, P-52).
  const id = idDariKode(kode);
  await g.bringToFront();
  await g.goto(`/admin/#/ruang/${id}`);
  const bagianHasil = g.getByRole("region", { name: "Hasil ronde" });
  await expect(bagianHasil.getByRole("heading", { name: "Peringkat lengkap" })).toBeVisible({ timeout: 15_000 });
  await bagianHasil.locator("tr", { hasText: hp.nama }).getByRole("button", { name: "Rincian" }).first().click();
  const rinci = bagianHasil.locator(".js-hasil-rincian-baris").first();
  await expect(rinci).toContainText("Susunanmu: Wayan tetap bisa di sekolah belajar dan membantu orang tuanya");
  await expect(rinci).toContainText(`Susunan yang tepat: ${KALIMAT_1}`);
  await rinci.evaluate((el) => el.scrollIntoView({ block: "start" }));
  await g.screenshot({ path: `${FOTO}/konsol-rincian-1280x720.png` });
  const [unduhan] = await Promise.all([g.waitForEvent("download"), bagianHasil.getByRole("button", { name: "Unduh CSV jawaban" }).click()]);
  const teks = readFileSync((await unduhan.path()) as string).subarray(3).toString("utf8");
  const barisCsv = teks.split("\r\n").filter(Boolean).map((b) => b.split(";"));
  const hpCsv = barisCsv.filter((b) => b.includes(hp.nama)).find((b) => b.at(-2) === "Susun kata")!;
  expect(hpCsv.at(-1)).toBe("0");
  expect(hpCsv[7]).toMatch(/^[A-E], [A-E], [A-E], [A-E], [A-E]$/);
  expect(hpCsv[8]).toBe("Wayan tetap bisa di sekolah belajar dan membantu orang tuanya");
  const laptopCsv = barisCsv.filter((b) => b.includes(laptop.nama)).find((b) => b.at(-2) === "Susun kata")!;
  expect([laptopCsv[8], laptopCsv.at(-1)]).toEqual([KALIMAT_1, "40"]);

  const d = (await api(request, "get", `/api/paket/${String(paket.isi.id)}`)).isi as { paket: { nama: string; deskripsi: string }; kejadian: { kode: string }[] };
  expect((await api(request, "put", `/api/paket/${String(paket.isi.id)}`, { nama: d.paket.nama, deskripsi: d.paket.deskripsi, aktif: false, kejadian: d.kejadian.map((k) => k.kode) })).status).toBe(200);

  for (const p of [hp, hpKecil, laptop]) expect(p.catatan, p.nama).toEqual({ konsol: [], respons: [] });
  for (const p of [hp, hpKecil, laptop]) await p.ctx.close();
  await konsolCtx.close();
});
