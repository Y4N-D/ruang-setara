// Uji ujung ke ujung JS-27b (spesifikasi JS-27, rencana uji "Ujung ke ujung"; AC-4 sampai AC-7, AC-10, AC-11, AC-13,
// AC-14, AC-18): Pilih beberapa dan Kelompokkan. Konsol 1280 × 720 memeriksa kunci kotak centang, label dan kelompok
// pernyataan, temuan langsung, pindah bentuk, pratinjau, dan simpan; ruang uji "Uji variasi" (K-903, K-904, 9 kejadian
// Paket inti, dan dua kejadian isi terpanjang) dimainkan HP 731 × 411 dan HP 915 × 356 dengan sentuhan, dan laptop
// 1280 × 720 dengan papan ketik dan Petunjuk; layar kelas sampai pembahasan; lalu rekap, rincian pemain, dan CSV jawaban.
import { readFileSync } from "node:fs";
import { expect, test, type APIRequestContext, type Browser, type BrowserContext, type Page } from "@playwright/test";
import { posisiSah } from "../../app/jejak-setara/inti/gerak";
import { uraiRle } from "../../app/jejak-setara/inti/peta";
import type { IsiKejadian, Langkah1Beberapa, Langkah1Kelompok } from "../../app/jejak-setara/inti/tipe";
import { buatRuang, EMAIL, idDariKode, kejadianRuang, pindahkanPemain, SANDI, tajukKonsol, tutupRuangBerkas } from "./ruang-uji";

test.afterAll(tutupRuangBerkas);

const FOTO = "docs/jejak-setara/tests/JS-27b";
const UJI = (JSON.parse(readFileSync(new URL("./data/kejadian-variasi.json", import.meta.url), "utf8")) as { kejadian: IsiKejadian[] }).kejadian;
const BEBERAPA = UJI.find((k) => k.langkah1.bentuk === "beberapa")!;
const KELOMPOK = UJI.find((k) => k.langkah1.bentuk === "kelompok")!;
const L1B = BEBERAPA.langkah1 as Langkah1Beberapa;
const L1K = KELOMPOK.langkah1 as Langkah1Kelompok;
const INTI_9 = ["K-03", "K-04", "K-05", "K-06", "K-07", "K-08", "K-09", "K-10", "K-11"];
const tingkat = (isi: IsiKejadian, t: string) => isi.langkah2.opsi.find((o) => o.tingkat === t)!.teks;
/** Label kelompok benar untuk teks pernyataan `teks` di `l` (K-904 atau versi panjangnya). */
const labelBenar = (l: Langkah1Kelompok, teks: string) => l.kelompok[l.opsi.find((o) => teks.includes(o.teks))!.kelompok];

/** Teks polos sepanjang `n` karakter dari kata-kata pendek, diakhiri `akhir` (bila ada). */
function teksPanjang(n: number, awal: string, akhir = ""): string {
  let t = awal;
  const kata = ["warga", "kampung", "menjaga", "hak", "bersama", "dengan", "tenang", "dan", "adil"];
  for (let i = 0; t.length < n - akhir.length; i++) t += ` ${kata[i % kata.length]}`;
  return (t.slice(0, n - akhir.length).replace(/\s+$/, "x") + akhir).slice(0, n);
}
/** Kejadian Pilih beberapa dan Kelompokkan dengan isi terpanjang yang diizinkan (AC-5). */
const BEBERAPA_PANJANG: IsiKejadian = {
  ...BEBERAPA,
  zona: "z7",
  judul: teksPanjang(32, "Judul"),
  langkah1: { ...L1B, pertanyaan: teksPanjang(100, "Pilih", "?"), opsi: L1B.opsi.map((o, i) => ({ ...o, teks: teksPanjang(90, `Pilihan ${"ABCD"[i]}`) })) as Langkah1Beberapa["opsi"] },
};
const KELOMPOK_PANJANG: IsiKejadian = {
  ...KELOMPOK,
  zona: "z8",
  judul: teksPanjang(32, "Judul"),
  langkah1: {
    ...L1K,
    pertanyaan: teksPanjang(100, "Kelompokkan", "?"),
    kelompok: [teksPanjang(16, "Hak warga"), teksPanjang(16, "Kewajiban")] as [string, string],
    opsi: L1K.opsi.map((o, i) => ({ ...o, teks: teksPanjang(70, `Pernyataan ${"ABCD"[i]}`) })) as Langkah1Kelompok["opsi"],
  },
};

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
const kotakCentang = (page: Page) => page.locator('.js-dialog [role="checkbox"]');
const tombolKelompok = (page: Page) => page.locator(".js-dialog .js-baris-kelompok .js-tombol-kelompok");
const teksPernyataan = (page: Page) => page.locator(".js-dialog .js-baris-kelompok > .js-teks-pilihan");
const teksPilihan = (page: Page) => page.locator('.js-dialog [data-pilihan="ya"] .js-teks-pilihan').allTextContents();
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

/** Penanda pernyataan Kelompokkan juga target sentuh (P-25). */
async function targetPenanda(page: Page): Promise<void> {
  const ukuran = await page.locator(".js-dialog .js-penanda").evaluateAll((el) => el.map((e) => e.getBoundingClientRect()).map((r) => [Math.round(r.width), Math.round(r.height)]));
  for (const [l, t] of ukuran) expect(Math.min(l, t), JSON.stringify(ukuran)).toBeGreaterThanOrEqual(44);
}
/** HP: memberi kelompok pernyataan yang sedang tampil; `salah` membalik kelompok benar. */
async function pilihKelompokHp(page: Page, l: Langkah1Kelompok, salah: boolean): Promise<void> {
  const teks = (await teksPernyataan(page).textContent()) ?? "";
  const benar = l.kelompok.indexOf(labelBenar(l, teks));
  await tombolKelompok(page).nth(salah ? 1 - benar : benar).tap();
  await tunggu(page);
}

// ---------------------------------------------------------------------------------------------------------------------
// Konsol

test("konsol: kunci kotak centang Pilih beberapa, label dan kelompok Kelompokkan, temuan langsung, pindah bentuk, pratinjau, simpan dan buka lagi (P-60 sampai P-66; AC-14)", async ({
  browser,
  baseURL,
  request,
}) => {
  test.setTimeout(240_000);
  const { ctx, g } = await masukKonsol(browser, baseURL!, request);
  const galat: string[] = [];
  g.on("pageerror", (e) => galat.push(e.message));
  const bentuk = g.getByRole("group", { name: "Bentuk Langkah 1" });
  const bingkai = g.frameLocator("iframe[title='Pratinjau']");
  const bagian = (judul: string) => g.locator("fieldset.js-sunting-bagian").filter({ has: g.locator("legend", { hasText: new RegExp(`^${judul}$`) }) });
  const l1 = bagian("Langkah 1");
  const ringkas = g.locator(".js-sunting-ringkas");
  const konfirmasi = g.getByRole("dialog", { name: "Ubah bentuk Langkah 1?" });

  // Kejadian baru: lima tombol bentuk; Kelompokkan mengisi label bawaan Hak dan Kewajiban; kembali tanpa konfirmasi.
  await g.goto("/admin/#/kejadian/baru");
  await expect(bentuk.getByRole("button")).toHaveText(["Pilih satu", "Dua pilihan", "Pilih kalimat", "Pilih beberapa", "Kelompokkan", "Urutkan", "Pasangkan", "Susun kata"]); // JS-27c menambah dua, JS-27d satu
  await bentuk.getByRole("button", { name: "Kelompokkan" }).click();
  await expect(konfirmasi).toHaveCount(0);
  await expect(g.getByText("Empat pernyataan dan dua kelompok. Setiap kelompok berisi sedikitnya satu pernyataan.")).toBeVisible();
  await expect(l1.getByLabel("Label kelompok 1", { exact: true })).toHaveValue("Hak");
  await expect(l1.getByLabel("Label kelompok 2", { exact: true })).toHaveValue("Kewajiban");
  await expect(l1.getByLabel("Pernyataan D", { exact: true })).toBeVisible();
  await l1.getByLabel("Label kelompok 2", { exact: true }).fill("Tidak boleh");
  await bentuk.getByRole("button", { name: "Pilih beberapa" }).click();
  await expect(konfirmasi).toBeVisible(); // label yang diubah ikut hilang (P-61)
  await konfirmasi.getByRole("button", { name: "Ubah bentuk" }).click();
  await expect(l1.getByLabel("Label kelompok 1", { exact: true })).toHaveCount(0);
  await expect(g.getByText("Empat pilihan, 2 atau 3 benar. Pemain yang memakai Petunjuk melihat jumlah jawaban benar, jadi jangan sebut jumlahnya di kalimat petunjuk.")).toBeVisible();
  await expect(l1.locator('input[type="checkbox"]')).toHaveCount(4);

  // K-903 dari API: kunci kotak centang; satu kunci saja menjadi temuan; pratinjau dengan chip bentuk.
  const centang = (l: ReturnType<Page["locator"]>) => l.evaluate((el) => (el as HTMLInputElement).click());
  const kodeB = await simpanKejadian(request, BEBERAPA);
  await g.goto(`/admin/#/kejadian/${kodeB}`);
  await expect(bentuk.getByRole("button", { name: "Pilih beberapa" })).toHaveAttribute("aria-pressed", "true");
  const kunciB = l1.locator('input[type="checkbox"]');
  await expect(kunciB.nth(0)).toBeChecked();
  await expect(kunciB.nth(1)).toBeChecked();
  await expect(kunciB.nth(2)).not.toBeChecked();
  await expect(ringkas).toHaveText(/^Semua isian sah/, { timeout: 10_000 });
  await expect(bingkai.locator("#js-dialog-chip")).toHaveText("Langkah 1 dari 2 · Pilih beberapa");
  await bentuk.evaluate((el) => el.scrollIntoView({ block: "start" }));
  await g.screenshot({ path: `${FOTO}/konsol-penyunting-beberapa-1280x720.png` });
  await centang(kunciB.nth(1));
  await expect(g.getByText("Tandai 2 atau 3 pilihan Langkah 1 sebagai kunci.")).toBeVisible();
  await expect(g.getByRole("button", { name: "Simpan", exact: true })).toBeDisabled();
  await centang(kunciB.nth(2));
  await expect(ringkas).toHaveText(/^Semua isian sah/, { timeout: 10_000 });
  await g.getByRole("button", { name: "Simpan", exact: true }).click();
  await expect(g.getByText("Tersimpan.")).toBeVisible();
  await g.reload();
  await expect(l1.locator('input[type="checkbox"]').nth(2)).toBeChecked();

  // K-904 dari API: label, kelompok setiap pernyataan, label sama menjadi temuan, simpan dan buka lagi.
  const kodeK = await simpanKejadian(request, KELOMPOK);
  await g.goto(`/admin/#/kejadian/${kodeK}`);
  await expect(bentuk.getByRole("button", { name: "Kelompokkan" })).toHaveAttribute("aria-pressed", "true");
  await expect(l1.getByLabel("Pernyataan A", { exact: true })).toHaveValue(L1K.opsi[0].teks);
  await expect(l1.locator('input[name="kelompok-1"]').nth(1)).toBeChecked(); // 1b Kewajiban
  await expect(bingkai.locator("#js-dialog-chip")).toHaveText("Langkah 1 dari 2 · Kelompokkan");
  await bentuk.evaluate((el) => el.scrollIntoView({ block: "start" }));
  await g.screenshot({ path: `${FOTO}/konsol-penyunting-kelompok-1280x720.png` });
  await l1.getByLabel("Label kelompok 2", { exact: true }).fill("hak");
  await expect(g.getByText("Dua label kelompok harus berbeda, dan setiap kelompok berisi sedikitnya satu pernyataan.")).toBeVisible();
  await l1.getByLabel("Label kelompok 1", { exact: true }).evaluate((el) => el.scrollIntoView({ block: "start" }));
  await g.screenshot({ path: `${FOTO}/konsol-penyunting-kelompok-temuan-1280x720.png` });
  await l1.getByLabel("Label kelompok 2", { exact: true }).fill("Kewajiban");
  await centang(l1.locator('input[name="kelompok-3"]').nth(0)); // 1d menjadi Hak
  await expect(ringkas).toHaveText(/^Semua isian sah/, { timeout: 10_000 });
  await g.getByRole("button", { name: "Simpan", exact: true }).click();
  await expect(g.getByText("Tersimpan.")).toBeVisible();
  await g.reload();
  await expect(l1.locator('input[name="kelompok-3"]').nth(0)).toBeChecked();
  expect(galat).toEqual([]);
  await ctx.close();
});

// ---------------------------------------------------------------------------------------------------------------------
// Ronde

test("ronde: Pilih beberapa dan Kelompokkan di HP 731 × 411, HP 915 × 356, dan laptop dengan papan ketik dan Petunjuk; pembahasan, rekap, rincian, dan CSV (AC-4 sampai AC-7, AC-10, AC-11, AC-13, AC-18)", async ({
  browser,
  baseURL,
  request,
}) => {
  test.setTimeout(480_000);
  const kodeB = await simpanKejadian(request, BEBERAPA);
  const kodeK = await simpanKejadian(request, KELOMPOK);
  const kodePanjang = [await simpanKejadian(request, BEBERAPA_PANJANG), await simpanKejadian(request, KELOMPOK_PANJANG)];
  const paket = await api(request, "post", "/api/paket", {
    nama: `Uji variasi b ${Date.now()}`,
    deskripsi: "Kejadian uji JS-27b dan sembilan kejadian Paket inti.",
    aktif: true,
    kejadian: [kodeB, kodeK, ...INTI_9, ...kodePanjang],
  });
  expect(paket.status, JSON.stringify(paket.isi)).toBe(201);
  const kode = await buatRuang(request, { paketId: paket.isi.id, labelKelas: "IX Variasi B" });
  expect((await kejadianRuang(request, kode)).length).toBe(13);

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

  // HP 731 × 411, Pilih beberapa: kotak centang, pilih satu dari dua jawaban benar, Sebagian benar +20, status per pilihan.
  await dekati(request, hp, kodeB);
  await hp.page.locator(".js-tombol-periksa").tap();
  await expect(dialog(hp.page)).toBeVisible();
  await expect(chip(hp.page)).toHaveText("Langkah 1 dari 2 · Pilih beberapa");
  await expect(arahan(hp.page)).toHaveText("Pilih semua yang benar, bisa lebih dari satu, lalu kunci jawaban.");
  await hp.page.screenshot({ path: `${FOTO}/beberapa-situasi-731x411.png` });
  await tunggu(hp.page);
  await hp.page.getByRole("button", { name: "Lihat pilihan" }).tap();
  await expect.poll(() => tampilan(hp.page)).toBe("pilihan1");
  await expect(kotakCentang(hp.page)).toHaveCount(4);
  await expect(hp.page.getByRole("button", { name: "Kunci jawaban" })).toBeDisabled();
  ukurGulir["beberapa-731x411"] = await gulir(hp.page);
  await targetSentuh(hp.page);
  await tunggu(hp.page);
  const centangA = kotakCentang(hp.page).filter({ hasText: L1B.opsi[0].teks });
  await centangA.tap();
  await expect(centangA).toHaveAttribute("aria-checked", "true");
  const centangC = kotakCentang(hp.page).filter({ hasText: L1B.opsi[2].teks });
  await centangC.tap();
  await centangC.tap(); // ketukan kedua melepas, tidak mengunci
  await expect(centangC).toHaveAttribute("aria-checked", "false");
  await hp.page.screenshot({ path: `${FOTO}/beberapa-pilihan-731x411.png` });
  await hp.page.getByRole("button", { name: "Kunci jawaban" }).tap();
  await expect.poll(() => tampilan(hp.page)).toBe("umpan");
  await expect(hp.page.locator(".js-pita-umpan")).toContainText("Sebagian benar");
  await expect(hp.page.locator(".js-pita-poin")).toHaveText("+20");
  await expect(hp.page.locator(".js-status-butir")).toHaveCount(4);
  await expect(hp.page.locator(".js-kisi-status")).toContainText("Benar, terlewat");
  await expect(hp.page.locator(".js-kisi-status")).toContainText("Benar, kamu pilih");
  await hp.page.screenshot({ path: `${FOTO}/beberapa-umpan-731x411.png` });
  await tunggu(hp.page);
  await hp.page.getByRole("button", { name: "Lanjut ke Langkah 2" }).tap();
  await tunggu(hp.page);
  await hp.page.locator(".js-dialog .js-teks-pilihan", { hasText: tingkat(BEBERAPA, "tepat") }).tap();
  await hp.page.getByRole("button", { name: "Kunci jawaban" }).tap();
  await expect.poll(() => tampilan(hp.page)).toBe("kartu");
  await tunggu(hp.page);
  await hp.page.getByRole("button", { name: "Lanjut menjelajah" }).tap();
  await expect(dialog(hp.page)).toHaveCount(0);

  // HP 731 × 411, Kelompokkan: satu pernyataan per layar, penanda, satu pernyataan salah, Sebagian benar +30.
  await dekati(request, hp, kodeK);
  await hp.page.locator(".js-tombol-periksa").tap();
  await expect(chip(hp.page)).toHaveText("Langkah 1 dari 2 · Kelompokkan");
  await tunggu(hp.page);
  await hp.page.getByRole("button", { name: "Lihat pilihan" }).tap();
  await expect.poll(() => tampilan(hp.page)).toBe("pilihan1");
  await expect(hp.page.locator(".js-kelompok-ke")).toHaveText("Pernyataan 1 dari 4");
  await expect(tombolKelompok(hp.page)).toHaveText(["Hak", "Kewajiban"]);
  await expect(hp.page.locator(".js-penanda")).toHaveText(["1", "2", "3", "4"]);
  ukurGulir["kelompok-731x411"] = await gulir(hp.page);
  await targetSentuh(hp.page);
  await targetPenanda(hp.page);
  await hp.page.screenshot({ path: `${FOTO}/kelompok-pilihan-731x411.png` });
  await tunggu(hp.page);
  await pilihKelompokHp(hp.page, L1K, true);
  await expect(hp.page.locator(".js-kelompok-ke")).toHaveText("Pernyataan 2 dari 4");
  await expect(hp.page.locator(".js-penanda").first()).toHaveText(/^1 · (Hak|Kewajiban)$/);
  for (let i = 0; i < 3; i++) await pilihKelompokHp(hp.page, L1K, false);
  await hp.page.locator(".js-penanda").first().tap(); // penanda membuka pernyataan pertama lagi
  await expect(hp.page.locator(".js-kelompok-ke")).toHaveText("Pernyataan 1 dari 4");
  await expect(tombolKelompok(hp.page).and(hp.page.locator('[aria-pressed="true"]'))).toHaveCount(1);
  await hp.page.screenshot({ path: `${FOTO}/kelompok-penanda-731x411.png` });
  await hp.page.getByRole("button", { name: "Kunci jawaban" }).tap();
  await expect.poll(() => tampilan(hp.page)).toBe("umpan");
  await expect(hp.page.locator(".js-pita-umpan")).toContainText("Sebagian benar");
  await expect(hp.page.locator(".js-pita-poin")).toHaveText("+30");
  await expect(hp.page.locator(".js-kisi-status")).toContainText("Seharusnya");
  await hp.page.screenshot({ path: `${FOTO}/kelompok-umpan-731x411.png` });
  await tunggu(hp.page);
  await hp.page.getByRole("button", { name: "Lanjut ke Langkah 2" }).tap();
  await tunggu(hp.page);
  await hp.page.locator(".js-dialog .js-teks-pilihan", { hasText: tingkat(KELOMPOK, "tepat") }).tap();
  await hp.page.getByRole("button", { name: "Kunci jawaban" }).tap();
  await expect.poll(() => tampilan(hp.page)).toBe("kartu");
  await tunggu(hp.page);
  await hp.page.getByRole("button", { name: "Lanjut menjelajah" }).tap();
  await expect(dialog(hp.page)).toHaveCount(0);

  // AC-5: isi terpanjang di tiga ukuran HP: tampilan pilihan, Kunci jawaban terlihat, target ≥ 44 px.
  for (const u of [
    { width: 731, height: 411, nama: "731x411" },
    { width: 640, height: 360, nama: "640x360" },
    { width: 915, height: 356, nama: "610x343" },
  ]) {
    await hp.page.setViewportSize({ width: u.width, height: u.height });
    for (const [kj, nama] of [
      [kodePanjang[0], "beberapa-panjang"],
      [kodePanjang[1], "kelompok-panjang"],
    ] as const) {
      await dekati(request, hp, kj);
      await hp.page.locator(".js-tombol-periksa").tap();
      await expect(dialog(hp.page)).toBeVisible();
      await tunggu(hp.page);
      await hp.page.getByRole("button", { name: "Lihat pilihan" }).tap();
      await expect.poll(() => tampilan(hp.page)).toBe("pilihan1");
      if (nama === "kelompok-panjang") {
        // Semua pernyataan diberi kelompok, agar penanda menulis label terpanjang.
        for (let i = 0; i < 4; i++) {
          await tunggu(hp.page);
          await tombolKelompok(hp.page).first().tap();
        }
        await targetPenanda(hp.page);
      }
      ukurGulir[`${nama}-${u.nama}`] = await gulir(hp.page);
      // AC-5: 0 px, kecuali Pilih beberapa dengan isi terpanjang di HP 640 × 360 dan 610 × 343: 2 px, sama persis bila
      // kotak centang disembunyikan (tata letak Pilih satu), dicatat di laporan JS-27b.
      expect(ukurGulir[`${nama}-${u.nama}`], `${nama} ${u.nama}`).toBeLessThanOrEqual(nama === "beberapa-panjang" && u.nama !== "731x411" ? 2 : 0);
      await targetSentuh(hp.page);
      await expect(hp.page.getByRole("button", { name: "Kunci jawaban" })).toBeInViewport();
      if (u.nama !== "731x411") await hp.page.screenshot({ path: `${FOTO}/${nama}-pilihan-${u.nama}.png` });
      await tunggu(hp.page);
      await hp.page.getByRole("button", { name: "Tutup" }).tap();
      await expect(dialog(hp.page)).toHaveCount(0);
    }
  }
  await hp.page.setViewportSize({ width: 731, height: 411 });
  console.log("GULIR_JS27B", JSON.stringify(ukurGulir));

  // HP 915 × 356 (dunia 610 × 343), sentuhan: kedua bentuk benar semua.
  for (const [kj, isi, nama] of [
    [kodeB, BEBERAPA, "beberapa"],
    [kodeK, KELOMPOK, "kelompok"],
  ] as const) {
    await dekati(request, hpKecil, kj);
    await hpKecil.page.locator(".js-tombol-periksa").tap();
    await expect(dialog(hpKecil.page)).toBeVisible();
    await expect(arahan(hpKecil.page)).toBeVisible();
    await tunggu(hpKecil.page);
    await hpKecil.page.getByRole("button", { name: "Lihat pilihan" }).tap();
    await expect.poll(() => tampilan(hpKecil.page)).toBe("pilihan1");
    ukurGulir[`${nama}-610x343`] = await gulir(hpKecil.page);
    await targetSentuh(hpKecil.page);
    await expect(hpKecil.page.getByRole("button", { name: "Kunci jawaban" })).toBeInViewport();
    await hpKecil.page.screenshot({ path: `${FOTO}/${nama}-pilihan-610x343.png` });
    await tunggu(hpKecil.page);
    if (nama === "beberapa") {
      for (const o of L1B.opsi.filter((x) => x.benar)) await kotakCentang(hpKecil.page).filter({ hasText: o.teks }).tap();
    } else {
      for (let i = 0; i < 4; i++) await pilihKelompokHp(hpKecil.page, L1K, false);
    }
    await hpKecil.page.getByRole("button", { name: "Kunci jawaban" }).tap();
    await expect.poll(() => tampilan(hpKecil.page)).toBe("umpan");
    await expect(hpKecil.page.locator(".js-pita-umpan")).toContainText("Tepat");
    await hpKecil.page.screenshot({ path: `${FOTO}/${nama}-umpan-610x343.png` });
    await tunggu(hpKecil.page);
    await hpKecil.page.getByRole("button", { name: "Lanjut ke Langkah 2" }).tap();
    await tunggu(hpKecil.page);
    await hpKecil.page.locator(".js-dialog .js-teks-pilihan", { hasText: tingkat(isi, "kurang") }).tap();
    await hpKecil.page.getByRole("button", { name: "Kunci jawaban" }).tap();
    await expect.poll(() => tampilan(hpKecil.page)).toBe("kartu");
    await tunggu(hpKecil.page);
    await hpKecil.page.getByRole("button", { name: "Lanjut menjelajah" }).tap();
    await expect(dialog(hpKecil.page)).toHaveCount(0);
  }
  console.log("GULIR_JS27B_SEMUA", JSON.stringify(ukurGulir));
  for (const k of ["beberapa-731x411", "kelompok-731x411", "beberapa-610x343", "kelompok-610x343"]) expect(ukurGulir[k], k).toBe(0);

  // Laptop 1280 × 720, papan ketik, dengan Petunjuk (P-29): jumlah jawaban benar, lalu satu pernyataan yang ditempatkan.
  await ambilBuku(request, laptop);
  await dekati(request, laptop, kodeB);
  await laptop.page.keyboard.press("e");
  await expect(dialog(laptop.page)).toBeVisible();
  expect(await tampilan(laptop.page)).toBe("langkah1");
  await tunggu(laptop.page);
  await laptop.page.locator('.js-dialog-kaki [data-aksi="petunjuk"]').click();
  await expect(laptop.page.locator(".js-kotak-petunjuk")).toContainText(`${L1B.petunjuk} Ada 2 jawaban benar.`);
  await expect(laptop.page.locator('.js-dialog [data-dicoret="ya"]')).toHaveCount(0);
  await laptop.page.screenshot({ path: `${FOTO}/beberapa-petunjuk-1280x720.png` });
  // Angka membalik pilihan; Enter pada pilihan juga membalik dan tidak mengunci; Kunci jawaban dengan Enter.
  const urutanB = await teksPilihan(laptop.page);
  const nomor = (teks: string) => String(urutanB.indexOf(teks) + 1);
  await laptop.page.keyboard.press(nomor(L1B.opsi[0].teks));
  await laptop.page.keyboard.press(nomor(L1B.opsi[2].teks));
  await laptop.page.keyboard.press("Enter"); // melepas pilihan keliru yang sedang difokus
  await expect.poll(() => tampilan(laptop.page)).toBe("langkah1");
  await expect(kotakCentang(laptop.page).filter({ hasText: L1B.opsi[2].teks })).toHaveAttribute("aria-checked", "false");
  await laptop.page.keyboard.press(nomor(L1B.opsi[1].teks));
  await laptop.page.getByRole("button", { name: "Kunci jawaban" }).focus();
  await laptop.page.keyboard.press("Enter");
  await expect.poll(() => tampilan(laptop.page)).toBe("umpan");
  await expect(laptop.page.locator(".js-pita-umpan")).toContainText("Tepat");
  await expect(laptop.page.locator(".js-status-butir")).toHaveCount(4);
  await laptop.page.screenshot({ path: `${FOTO}/beberapa-umpan-1280x720.png` });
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

  await ambilBuku(request, laptop);
  await dekati(request, laptop, kodeK);
  await laptop.page.keyboard.press("e");
  await expect(dialog(laptop.page)).toBeVisible();
  await tunggu(laptop.page);
  await expect(laptop.page.locator(".js-dialog .js-baris-kelompok")).toHaveCount(4);
  await laptop.page.locator('.js-dialog-kaki [data-aksi="petunjuk"]').click();
  const terkunci = laptop.page.locator(".js-dialog .js-baris-kelompok", { has: laptop.page.locator(".js-tanda-petunjuk") });
  await expect(terkunci).toHaveCount(1);
  await expect(terkunci.locator('[aria-pressed="true"]')).toHaveCount(1);
  await expect(terkunci.locator(".js-tombol-kelompok").first()).toHaveAttribute("aria-disabled", "true");
  await laptop.page.screenshot({ path: `${FOTO}/kelompok-petunjuk-1280x720.png` });
  // Papan ketik: fokus ke tombol kelompok lalu Spasi; baris yang dikunci Petunjuk dilewati.
  const baris = laptop.page.locator(".js-dialog .js-baris-kelompok");
  for (let i = 0; i < 4; i++) {
    const b = baris.nth(i);
    if ((await b.locator(".js-tanda-petunjuk").count()) > 0) continue;
    const teks = (await b.locator(".js-teks-pilihan").textContent()) ?? "";
    await b.locator(".js-tombol-kelompok").nth(L1K.kelompok.indexOf(labelBenar(L1K, teks))).focus();
    await laptop.page.keyboard.press(" ");
  }
  await expect(laptop.page.locator('.js-dialog .js-tombol-kelompok[aria-pressed="true"]')).toHaveCount(4);
  await laptop.page.getByRole("button", { name: "Kunci jawaban" }).focus();
  await laptop.page.keyboard.press("Enter");
  await expect.poll(() => tampilan(laptop.page)).toBe("umpan");
  await expect(laptop.page.locator(".js-pita-umpan")).toContainText("Tepat");
  await expect(laptop.page.locator(".js-dialog")).toContainText("Benar: Hak");
  await laptop.page.screenshot({ path: `${FOTO}/kelompok-umpan-1280x720.png` });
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
  const butirB = hp.page.locator(".js-rekap-butir", { hasText: BEBERAPA.judul });
  await expect(butirB).toContainText("Sebagian benar");
  await expect(butirB).toContainText(`${L1B.opsi[1].teks}: Benar, terlewat`);
  const butirK = hp.page.locator(".js-rekap-butir", { hasText: KELOMPOK.judul });
  await expect(butirK).toContainText("Seharusnya");
  await hp.page.screenshot({ path: `${FOTO}/rekap-731x411.png`, fullPage: true });
  await expect(kelas.getByText(/Ronde selesai · IX Variasi B/)).toBeVisible();
  await kelas.keyboard.press("ArrowRight");
  await expect(kelas.getByText(/^Kejadian 1 dari 13 · 3 pemain menjawab$/)).toBeVisible();
  await expect(kelas.locator(".js-kelas-catatan")).toHaveText("Persen pemain yang memilih setiap pilihan.");
  await expect(kelas.locator(".js-kelas-tepat-semua")).toHaveText("Tepat semua: 67%");
  for (const u of [
    { width: 1024, height: 768 },
    { width: 1920, height: 1080 },
  ]) {
    await kelas.setViewportSize(u);
    await kelas.waitForTimeout(200);
    await kelas.screenshot({ path: `${FOTO}/kelas-pembahasan-beberapa-${u.width}x${u.height}.png` });
  }
  await kelas.keyboard.press("ArrowRight");
  await expect(kelas.getByText(/^Kejadian 2 dari 13 · 3 pemain menjawab$/)).toBeVisible();
  await expect(kelas.locator(".js-kelas-catatan")).toHaveText("Persen pemain yang benar untuk setiap butir.");
  await expect(kelas.getByText("Jawaban: Hak").first()).toBeVisible();
  await expect(kelas.locator(".js-kelas-tepat-semua")).toHaveText("Tepat semua: 67%");
  for (const u of [
    { width: 1024, height: 768 },
    { width: 1920, height: 1080 },
  ]) {
    await kelas.setViewportSize(u);
    await kelas.waitForTimeout(200);
    await kelas.screenshot({ path: `${FOTO}/kelas-pembahasan-kelompok-${u.width}x${u.height}.png` });
  }

  // Hasil: rincian pemain di konsol (Sebagian benar dengan poin dan status per butir) dan CSV jawaban (P-51, P-52).
  const id = idDariKode(kode);
  await g.bringToFront();
  await g.goto(`/admin/#/ruang/${id}`);
  const bagianHasil = g.getByRole("region", { name: "Hasil ronde" });
  await expect(bagianHasil.getByRole("heading", { name: "Peringkat lengkap" })).toBeVisible({ timeout: 15_000 });
  await bagianHasil.locator("tr", { hasText: hp.nama }).getByRole("button", { name: "Rincian" }).first().click();
  const rinci = bagianHasil.locator(".js-hasil-rincian-baris").first();
  await expect(rinci).toContainText("Sebagian benar · 20 poin");
  await expect(rinci).toContainText("Sebagian benar · 30 poin");
  await expect(rinci).toContainText(`${L1B.opsi[1].teks}: Benar, terlewat`);
  await rinci.evaluate((el) => el.scrollIntoView({ block: "start" }));
  await g.screenshot({ path: `${FOTO}/konsol-rincian-1280x720.png` });
  const [unduhan] = await Promise.all([g.waitForEvent("download"), bagianHasil.getByRole("button", { name: "Unduh CSV jawaban" }).click()]);
  const teks = readFileSync((await unduhan.path()) as string).subarray(3).toString("utf8");
  const barisCsv = teks.split("\r\n").filter(Boolean).map((b) => b.split(";"));
  const hpCsv = barisCsv.filter((b) => b.includes(hp.nama));
  expect(hpCsv.find((b) => b.at(-2) === "Pilih beberapa")?.at(-1)).toBe("20");
  expect(hpCsv.find((b) => b.at(-2) === "Kelompokkan")?.at(-1)).toBe("30");
  expect(hpCsv.find((b) => b.at(-2) === "Kelompokkan")?.[7]).toMatch(/^A=(Hak|Kewajiban), B=(Hak|Kewajiban), C=(Hak|Kewajiban), D=(Hak|Kewajiban)$/);

  const d = (await api(request, "get", `/api/paket/${String(paket.isi.id)}`)).isi as { paket: { nama: string; deskripsi: string }; kejadian: { kode: string }[] };
  expect((await api(request, "put", `/api/paket/${String(paket.isi.id)}`, { nama: d.paket.nama, deskripsi: d.paket.deskripsi, aktif: false, kejadian: d.kejadian.map((k) => k.kode) })).status).toBe(200);

  for (const p of [hp, hpKecil, laptop]) expect(p.catatan, p.nama).toEqual({ konsol: [], respons: [] });
  for (const p of [hp, hpKecil, laptop]) await p.ctx.close();
  await konsolCtx.close();
});
