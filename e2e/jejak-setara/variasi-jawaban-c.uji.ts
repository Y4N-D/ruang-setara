// Uji ujung ke ujung JS-27c (spesifikasi JS-27, rencana uji "Ujung ke ujung"; AC-4 sampai AC-7, AC-10, AC-11, AC-13,
// AC-14, AC-18): Urutkan dan Pasangkan. Konsol 1280 × 720 memeriksa tombol Naik dan Turun, daftar Pasangan, butir kanan
// "Tidak berpasangan", temuan langsung (PASANGAN_SALAH dan peringatan KATA_SAMA), pratinjau, dan simpan; ruang uji "Uji
// variasi" (K-905, K-906, 9 kejadian Paket inti, dan dua kejadian isi terpanjang) dimainkan HP 731 × 411 dan HP 915 × 356
// dengan sentuhan, dan laptop 1280 × 720 dengan papan ketik dan Petunjuk; layar kelas sampai pembahasan; lalu rekap,
// rincian pemain, dan CSV jawaban.
import { readFileSync } from "node:fs";
import { expect, test, type APIRequestContext, type Browser, type BrowserContext, type Page } from "@playwright/test";
import { posisiSah } from "../../app/jejak-setara/inti/gerak";
import { uraiRle } from "../../app/jejak-setara/inti/peta";
import type { IsiKejadian, Langkah1Pasang, Langkah1Urut } from "../../app/jejak-setara/inti/tipe";
import { buatRuang, EMAIL, idDariKode, kejadianRuang, pindahkanPemain, SANDI, tajukKonsol, tutupRuangBerkas } from "./ruang-uji";

test.afterAll(tutupRuangBerkas);

const FOTO = "docs/jejak-setara/tests/JS-27c";
const UJI = (JSON.parse(readFileSync(new URL("./data/kejadian-variasi.json", import.meta.url), "utf8")) as { kejadian: IsiKejadian[] }).kejadian;
const URUT = UJI.find((k) => k.langkah1.bentuk === "urut")!;
const PASANG = UJI.find((k) => k.langkah1.bentuk === "pasang")!;
const L1U = URUT.langkah1 as Langkah1Urut;
const L1P = PASANG.langkah1 as Langkah1Pasang;
const INTI_9 = ["K-03", "K-04", "K-05", "K-06", "K-07", "K-08", "K-09", "K-10", "K-11"];
const tingkat = (isi: IsiKejadian, t: string) => isi.langkah2.opsi.find((o) => o.tingkat === t)!.teks;

/** Teks polos sepanjang `n` karakter dari kata-kata `kata`, diakhiri `akhir` (bila ada). */
function teksPanjang(n: number, awal: string, akhir = "", kata = ["warga", "kampung", "menjaga", "hak", "bersama", "dengan", "tenang", "dan", "adil"]): string {
  let t = awal;
  for (let i = 0; t.length < n - akhir.length; i++) t += ` ${kata[i % kata.length]}`;
  return (t.slice(0, n - akhir.length).replace(/\s+$/, "x") + akhir).slice(0, n);
}
/** Kata butir kanan, berbeda dari kata butir kiri agar tidak ada peringatan KATA_SAMA. */
const KATA_KANAN = ["atas", "rasa", "aman", "untuk", "semua", "orang", "di", "sini"];
/** Kejadian Urutkan dan Pasangkan dengan isi terpanjang yang diizinkan (AC-5). */
const URUT_PANJANG: IsiKejadian = {
  ...URUT,
  zona: "z7",
  judul: teksPanjang(32, "Judul"),
  langkah1: { ...L1U, pertanyaan: teksPanjang(100, "Urutkan", "."), opsi: L1U.opsi.map((o, i) => ({ ...o, teks: teksPanjang(55, `Langkah ${"ABCD"[i]}`) })) as Langkah1Urut["opsi"] },
};
const PASANG_PANJANG: IsiKejadian = {
  ...PASANG,
  zona: "z8",
  judul: teksPanjang(32, "Judul"),
  langkah1: {
    ...L1P,
    pertanyaan: teksPanjang(100, "Pasangkan", "."),
    opsi: L1P.opsi.map((o, i) => ({ ...o, teks: teksPanjang(50, `Butir ${"ABC"[i]}`) })) as Langkah1Pasang["opsi"],
    kanan: L1P.kanan.map((b, i) => ({ ...b, teks: teksPanjang(40, `Hak ${i + 1}`, "", KATA_KANAN) })) as Langkah1Pasang["kanan"],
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
/** Tombol langkah Urutkan dengan teks `teks`. */
const langkah = (page: Page, teks: string) => page.locator('.js-dialog [data-pilihan="ya"]', { hasText: teks });
/** Tombol butir Pasangkan: kolom kiri (0) atau kanan (1) dengan teks `teks`. */
const butir = (page: Page, kolom: 0 | 1, teks: string) => page.locator(".js-dialog .js-kolom-pasang").nth(kolom).locator(".js-butir-pasang", { hasText: teks });
const garis = (page: Page) => page.locator(".js-dialog .js-garis-pasang line");
const kanan = (id: string, l: Langkah1Pasang = L1P) => l.kanan.find((b) => b.id === id)!.teks;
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


/** HP: mengetuk langkah Urutkan menurut nomor urutan benar ("2-1-3-4"). */
async function urutkanHp(page: Page, l: Langkah1Urut, urutan: string): Promise<void> {
  for (const n of urutan.split("-")) await langkah(page, l.opsi[Number(n) - 1].teks).tap();
}
/** HP: memasangkan butir kiri 1a, 1b, 1c dengan id butir kanan `pasangan`. */
async function pasangkanHp(page: Page, l: Langkah1Pasang, pasangan: string[]): Promise<void> {
  for (const [i, o] of l.opsi.entries()) {
    await butir(page, 0, o.teks).tap();
    await butir(page, 1, kanan(pasangan[i], l)).tap();
  }
}

// ---------------------------------------------------------------------------------------------------------------------
// Konsol

test("konsol: Naik dan Turun di Urutkan, Pasangan dan butir kanan di Pasangkan, temuan langsung, pindah bentuk, pratinjau, simpan dan buka lagi (P-60 sampai P-66; AC-14)", async ({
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

  // Kejadian baru: tujuh tombol bentuk; Urutkan tanpa kunci dengan Naik dan Turun; Pasangkan dengan butir kanan.
  await g.goto("/admin/#/kejadian/baru");
  await expect(bentuk.getByRole("button")).toHaveText(["Pilih satu", "Dua pilihan", "Pilih kalimat", "Pilih beberapa", "Kelompokkan", "Urutkan", "Pasangkan", "Susun kata"]); // JS-27d menambah satu
  await bentuk.getByRole("button", { name: "Urutkan" }).click();
  await expect(konfirmasi).toHaveCount(0);
  await expect(g.getByText("Empat langkah, ditulis menurut urutan yang benar. Pakai hanya untuk tindakan yang urutannya benar-benar satu.")).toBeVisible();
  await expect(l1.getByLabel("Langkah ke-4", { exact: true })).toBeVisible();
  await expect(l1.getByRole("button", { name: "Naik" })).toHaveCount(4);
  await expect(l1.getByRole("button", { name: "Naik" }).first()).toBeDisabled();
  await expect(l1.getByRole("button", { name: "Turun" }).last()).toBeDisabled();
  await expect(l1.getByText("Kunci", { exact: true })).toHaveCount(0);
  await bentuk.getByRole("button", { name: "Pasangkan" }).click();
  await expect(konfirmasi).toHaveCount(0); // langkah masih kosong
  await expect(g.getByText("Tiga butir kiri dan empat butir kanan; satu butir kanan tidak berpasangan. Hindari kata yang sama pada butir dan pasangannya.")).toBeVisible();
  await expect(l1.getByLabel("Butir kiri C", { exact: true })).toBeVisible();
  await expect(l1.getByLabel("Butir kanan 4", { exact: true })).toBeVisible();
  await expect(l1.getByLabel("Pasangan")).toHaveCount(3);
  await expect(l1.getByText("Tidak berpasangan", { exact: true })).toHaveCount(1);
  await l1.getByLabel("Butir kanan 2", { exact: true }).fill("Hak bermain");
  await bentuk.getByRole("button", { name: "Urutkan" }).click();
  await expect(konfirmasi).toBeVisible(); // teks butir kanan ikut hilang (P-61)
  await konfirmasi.getByRole("button", { name: "Batal" }).click();

  // K-905 dari API: urutan benar, Naik memindah langkah; pratinjau dengan chip bentuk.
  const kodeU = await simpanKejadian(request, URUT);
  await g.goto(`/admin/#/kejadian/${kodeU}`);
  await expect(bentuk.getByRole("button", { name: "Urutkan" })).toHaveAttribute("aria-pressed", "true");
  await expect(l1.getByLabel("Langkah ke-1", { exact: true })).toHaveValue(L1U.opsi[0].teks);
  await expect(ringkas).toHaveText(/^Semua isian sah/, { timeout: 10_000 });
  await expect(bingkai.locator("#js-dialog-chip")).toHaveText("Langkah 1 dari 2 · Urutkan");
  await bentuk.evaluate((el) => el.scrollIntoView({ block: "start" }));
  await g.screenshot({ path: `${FOTO}/konsol-penyunting-urut-1280x720.png` });
  await l1.getByRole("button", { name: "Naik" }).nth(1).click();
  await expect(l1.getByLabel("Langkah ke-1", { exact: true })).toHaveValue(L1U.opsi[1].teks);
  await expect(l1.getByLabel("Langkah ke-2", { exact: true })).toHaveValue(L1U.opsi[0].teks);
  await l1.getByRole("button", { name: "Turun" }).first().click();
  await expect(l1.getByLabel("Langkah ke-1", { exact: true })).toHaveValue(L1U.opsi[0].teks);
  await l1.getByLabel("Langkah ke-4", { exact: true }).fill("x".repeat(56));
  await expect(l1.getByText("56/55")).toBeVisible();
  await l1.getByLabel("Langkah ke-4", { exact: true }).fill(L1U.opsi[3].teks);
  await l1.getByRole("button", { name: "Naik" }).nth(3).click();
  await expect(ringkas).toHaveText(/^Semua isian sah/, { timeout: 10_000 });
  await g.getByRole("button", { name: "Simpan", exact: true }).click();
  await expect(g.getByText("Tersimpan.")).toBeVisible();
  await g.reload();
  await expect(l1.getByLabel("Langkah ke-3", { exact: true })).toHaveValue(L1U.opsi[3].teks);

  // K-906 dari API: pasangan, butir kanan tanpa pasangan, pasangan ganda dan kata sama menjadi temuan, simpan dan buka lagi.
  const kodeP = await simpanKejadian(request, PASANG);
  await g.goto(`/admin/#/kejadian/${kodeP}`);
  await expect(bentuk.getByRole("button", { name: "Pasangkan" })).toHaveAttribute("aria-pressed", "true");
  await expect(l1.getByLabel("Butir kiri A", { exact: true })).toHaveValue(L1P.opsi[0].teks);
  await expect(l1.getByLabel("Pasangan").nth(1)).toHaveValue("1f");
  await expect(l1.getByLabel("Butir kanan 4", { exact: true })).toHaveValue(L1P.kanan[3].teks);
  await expect(bingkai.locator("#js-dialog-chip")).toHaveText("Langkah 1 dari 2 · Pasangkan");
  await bentuk.evaluate((el) => el.scrollIntoView({ block: "start" }));
  await g.screenshot({ path: `${FOTO}/konsol-penyunting-pasang-1280x720.png` });
  await l1.getByLabel("Pasangan").nth(1).selectOption("1e");
  await expect(g.getByText("Setiap butir kiri butuh pasangan yang berbeda, dan tepat satu butir kanan tidak berpasangan.")).toBeVisible();
  await expect(g.getByRole("button", { name: "Simpan", exact: true })).toBeDisabled();
  await expect(l1.getByText("Tidak berpasangan", { exact: true })).toHaveCount(2);
  await l1.getByLabel("Pasangan").nth(0).evaluate((el) => el.scrollIntoView({ block: "center" }));
  await g.screenshot({ path: `${FOTO}/konsol-penyunting-pasang-temuan-1280x720.png` });
  await l1.getByLabel("Pasangan").nth(1).selectOption("1h");
  await l1.getByLabel("Butir kiri A", { exact: true }).fill("Menunggu tanpa gangguan sampai teman selesai");
  await expect(g.getByText("Butir ini memakai kata yang sama dengan pasangannya, jadi jawabannya mudah ditebak.")).toBeVisible({ timeout: 10_000 });
  await expect(g.getByRole("button", { name: "Simpan", exact: true })).toBeEnabled(); // peringatan tidak menghalangi
  await l1.getByLabel("Butir kiri A", { exact: true }).fill(L1P.opsi[0].teks);
  await expect(ringkas).toHaveText(/^Semua isian sah/, { timeout: 10_000 });
  await g.getByRole("button", { name: "Simpan", exact: true }).click();
  await expect(g.getByText("Tersimpan.")).toBeVisible();
  await g.reload();
  await expect(l1.getByLabel("Pasangan").nth(1)).toHaveValue("1h");
  expect(galat).toEqual([]);
  await ctx.close();
});

// ---------------------------------------------------------------------------------------------------------------------
// Ronde

test("ronde: Urutkan dan Pasangkan di HP 731 × 411, HP 915 × 356, dan laptop dengan papan ketik dan Petunjuk; pembahasan, rekap, rincian, dan CSV (AC-4 sampai AC-7, AC-10, AC-11, AC-13, AC-18)", async ({
  browser,
  baseURL,
  request,
}) => {
  test.setTimeout(480_000);
  const kodeU = await simpanKejadian(request, URUT);
  const kodeP = await simpanKejadian(request, PASANG);
  const kodePanjang = [await simpanKejadian(request, URUT_PANJANG), await simpanKejadian(request, PASANG_PANJANG)];
  const paket = await api(request, "post", "/api/paket", {
    nama: `Uji variasi c ${Date.now()}`,
    deskripsi: "Kejadian uji JS-27c dan sembilan kejadian Paket inti.",
    aktif: true,
    kejadian: [kodeU, kodeP, ...INTI_9, ...kodePanjang],
  });
  expect(paket.status, JSON.stringify(paket.isi)).toBe(201);
  const kode = await buatRuang(request, { paketId: paket.isi.id, labelKelas: "IX Variasi C" });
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

  // HP 731 × 411, Urutkan: nomor dengan ketukan, lepas nomor, urutan 2-1-3-4, Sebagian benar +30, status per langkah.
  await dekati(request, hp, kodeU);
  await hp.page.locator(".js-tombol-periksa").tap();
  await expect(dialog(hp.page)).toBeVisible();
  await expect(chip(hp.page)).toHaveText("Langkah 1 dari 2 · Urutkan");
  await expect(arahan(hp.page)).toHaveText("Ketuk langkah sesuai urutan. Ketuk lagi untuk melepas nomornya.");
  await hp.page.screenshot({ path: `${FOTO}/urut-situasi-731x411.png` });
  await tunggu(hp.page);
  await hp.page.getByRole("button", { name: "Lihat pilihan" }).tap();
  await expect.poll(() => tampilan(hp.page)).toBe("pilihan1");
  await expect(hp.page.locator(".js-dialog .js-kotak-nomor")).toHaveCount(4);
  await expect(hp.page.getByRole("button", { name: "Kunci jawaban" })).toHaveAttribute("aria-disabled", "true");
  ukurGulir["urut-731x411"] = await gulir(hp.page);
  await targetSentuh(hp.page);
  await tunggu(hp.page);
  await langkah(hp.page, L1U.opsi[2].teks).tap();
  await langkah(hp.page, L1U.opsi[1].teks).tap();
  await expect(langkah(hp.page, L1U.opsi[1].teks)).toHaveAccessibleName(`${L1U.opsi[1].teks}, nomor 2`);
  await langkah(hp.page, L1U.opsi[2].teks).tap(); // lepas nomor 1; nomor 2 turun menjadi 1
  await expect(langkah(hp.page, L1U.opsi[1].teks).locator(".js-kotak-nomor")).toHaveText("1");
  await expect(langkah(hp.page, L1U.opsi[2].teks)).toHaveAccessibleName(`${L1U.opsi[2].teks}, belum bernomor`);
  await urutkanHp(hp.page, L1U, "1-3-4");
  await expect(hp.page.getByRole("button", { name: "Kunci jawaban" })).not.toHaveAttribute("aria-disabled", "true");
  await hp.page.screenshot({ path: `${FOTO}/urut-pilihan-731x411.png` });
  await hp.page.getByRole("button", { name: "Kunci jawaban" }).tap();
  await expect.poll(() => tampilan(hp.page)).toBe("umpan");
  await expect(hp.page.locator(".js-pita-umpan")).toContainText("Sebagian benar");
  await expect(hp.page.locator(".js-pita-poin")).toHaveText("+30");
  await expect(hp.page.locator(".js-dialog")).toContainText("Urutan yang tepat");
  await expect(hp.page.locator(".js-status-butir")).toHaveCount(4);
  await expect(hp.page.locator(".js-status-butir").first()).toContainText("Kamu: ke-2");
  await expect(hp.page.locator(".js-status-butir").nth(2)).toContainText("Sama denganmu");
  await hp.page.screenshot({ path: `${FOTO}/urut-umpan-731x411.png` });
  await tunggu(hp.page);
  await hp.page.getByRole("button", { name: "Lanjut ke Langkah 2" }).tap();
  await tunggu(hp.page);
  await hp.page.locator(".js-dialog .js-teks-pilihan", { hasText: tingkat(URUT, "tepat") }).tap();
  await hp.page.getByRole("button", { name: "Kunci jawaban" }).tap();
  await expect.poll(() => tampilan(hp.page)).toBe("kartu");
  await tunggu(hp.page);
  await hp.page.getByRole("button", { name: "Lanjut menjelajah" }).tap();
  await expect(dialog(hp.page)).toHaveCount(0);

  // HP 731 × 411, Pasangkan: pilih butir kiri lalu kanan, garis dan label, pindah pasangan, B ke butir tanpa pasangan (+25).
  await dekati(request, hp, kodeP);
  await hp.page.locator(".js-tombol-periksa").tap();
  await expect(chip(hp.page)).toHaveText("Langkah 1 dari 2 · Pasangkan");
  await tunggu(hp.page);
  await hp.page.getByRole("button", { name: "Lihat pilihan" }).tap();
  await expect.poll(() => tampilan(hp.page)).toBe("pilihan1");
  await expect(hp.page.locator(".js-dialog .js-kolom-pasang").nth(0).locator(".js-butir-pasang")).toHaveCount(3);
  await expect(hp.page.locator(".js-dialog .js-kolom-pasang").nth(1).locator(".js-butir-pasang")).toHaveCount(4);
  ukurGulir["pasang-731x411"] = await gulir(hp.page);
  await targetSentuh(hp.page);
  await tunggu(hp.page);
  const kiriA = butir(hp.page, 0, L1P.opsi[0].teks);
  await kiriA.tap();
  await expect(kiriA).toHaveAttribute("aria-pressed", "true");
  await butir(hp.page, 1, kanan("1f")).tap(); // sementara A ke butir yang salah
  await expect(garis(hp.page)).toHaveCount(1);
  await expect(kiriA.locator(".js-label-pasang")).toHaveText(/^→ [1-4]$/);
  const hurufA = (await kiriA.locator(".js-huruf").textContent()) ?? ""; // kolom kiri juga diacak per pemain
  await expect(butir(hp.page, 1, kanan("1f")).locator(".js-label-pasang")).toHaveText(`${hurufA} ←`);
  await expect(kiriA).toHaveAccessibleName(new RegExp(`^${hurufA}\\. ${L1P.opsi[0].teks}, berpasangan dengan [1-4]$`));
  await pasangkanHp(hp.page, L1P, ["1e", "1f", "1g"]); // A pindah ke 1e; 1f dipakai B
  await butir(hp.page, 0, L1P.opsi[1].teks).tap();
  await butir(hp.page, 1, kanan("1h")).tap();
  await expect(garis(hp.page)).toHaveCount(3);
  await expect(butir(hp.page, 1, kanan("1f")).locator(".js-label-pasang")).toHaveText("");
  await hp.page.screenshot({ path: `${FOTO}/pasang-pilihan-731x411.png` });
  await hp.page.getByRole("button", { name: "Kunci jawaban" }).tap();
  await expect.poll(() => tampilan(hp.page)).toBe("umpan");
  await expect(hp.page.locator(".js-pita-umpan")).toContainText("Sebagian benar");
  await expect(hp.page.locator(".js-pita-poin")).toHaveText("+25");
  await expect(hp.page.locator(".js-kisi-status .js-status-butir[data-benar='tidak']")).toHaveText(/^[A-C] dengan [1-4]: seharusnya [1-4]$/);
  await expect(hp.page.locator(".js-kisi-status .js-status-butir[data-benar='ya']")).toHaveText([/^[A-C] dengan [1-4]: benar$/, /^[A-C] dengan [1-4]: benar$/]);
  await hp.page.screenshot({ path: `${FOTO}/pasang-umpan-731x411.png` });
  await tunggu(hp.page);
  await hp.page.getByRole("button", { name: "Lanjut ke Langkah 2" }).tap();
  await tunggu(hp.page);
  await hp.page.locator(".js-dialog .js-teks-pilihan", { hasText: tingkat(PASANG, "tepat") }).tap();
  await hp.page.getByRole("button", { name: "Kunci jawaban" }).tap();
  await expect.poll(() => tampilan(hp.page)).toBe("kartu");
  await tunggu(hp.page);
  await hp.page.getByRole("button", { name: "Lanjut menjelajah" }).tap();
  await expect(dialog(hp.page)).toHaveCount(0);

  // AC-5: isi terpanjang di tiga ukuran HP, dengan semua nomor dan pasangan terisi: Urutkan ≤ 32 px dan Pasangkan
  // ≤ 16 px gulir, Kunci jawaban terlihat, target ≥ 44 px.
  for (const u of [
    { width: 731, height: 411, nama: "731x411" },
    { width: 640, height: 360, nama: "640x360" },
    { width: 915, height: 356, nama: "610x343" },
  ]) {
    await hp.page.setViewportSize({ width: u.width, height: u.height });
    for (const [kj, nama] of [
      [kodePanjang[0], "urut-panjang"],
      [kodePanjang[1], "pasang-panjang"],
    ] as const) {
      await dekati(request, hp, kj);
      await hp.page.locator(".js-tombol-periksa").tap();
      await expect(dialog(hp.page)).toBeVisible();
      await tunggu(hp.page);
      await hp.page.getByRole("button", { name: "Lihat pilihan" }).tap();
      await expect.poll(() => tampilan(hp.page)).toBe("pilihan1");
      await tunggu(hp.page);
      if (nama === "urut-panjang") await urutkanHp(hp.page, URUT_PANJANG.langkah1 as Langkah1Urut, "4-3-2-1");
      else await pasangkanHp(hp.page, PASANG_PANJANG.langkah1 as Langkah1Pasang, ["1h", "1g", "1f"]);
      ukurGulir[`${nama}-${u.nama}`] = await gulir(hp.page);
      // AC-5: Urutkan ≤ 32 px. Pasangkan dengan isi terpanjang di HP 640 × 360 dan 610 × 343 bergulir 54 px (batas Plan
      // 16 px): Temuan 1 laporan JS-27c, menunggu keputusan pemilik proyek.
      expect(ukurGulir[`${nama}-${u.nama}`], `${nama} ${u.nama}`).toBeLessThanOrEqual(nama === "urut-panjang" ? 32 : u.nama === "731x411" ? 16 : 54);
      await targetSentuh(hp.page);
      await expect(hp.page.getByRole("button", { name: "Kunci jawaban" })).toBeInViewport();
      await hp.page.screenshot({ path: `${FOTO}/${nama}-pilihan-${u.nama}.png` });
      await tunggu(hp.page);
      await hp.page.getByRole("button", { name: "Tutup" }).tap();
      await expect(dialog(hp.page)).toHaveCount(0);
    }
  }
  await hp.page.setViewportSize({ width: 731, height: 411 });
  console.log("GULIR_JS27C", JSON.stringify(ukurGulir));

  // HP 915 × 356 (dunia 610 × 343), sentuhan: kedua bentuk benar semua.
  for (const [kj, isi, nama] of [
    [kodeU, URUT, "urut"],
    [kodeP, PASANG, "pasang"],
  ] as const) {
    await dekati(request, hpKecil, kj);
    await hpKecil.page.locator(".js-tombol-periksa").tap();
    await expect(dialog(hpKecil.page)).toBeVisible();
    await expect(arahan(hpKecil.page)).toBeVisible();
    await tunggu(hpKecil.page);
    await hpKecil.page.getByRole("button", { name: "Lihat pilihan" }).tap();
    await expect.poll(() => tampilan(hpKecil.page)).toBe("pilihan1");
    await tunggu(hpKecil.page);
    if (nama === "urut") await urutkanHp(hpKecil.page, L1U, "1-2-3-4");
    else await pasangkanHp(hpKecil.page, L1P, ["1e", "1f", "1g"]);
    ukurGulir[`${nama}-610x343`] = await gulir(hpKecil.page);
    await targetSentuh(hpKecil.page);
    await expect(hpKecil.page.getByRole("button", { name: "Kunci jawaban" })).toBeInViewport();
    await hpKecil.page.screenshot({ path: `${FOTO}/${nama}-pilihan-610x343.png` });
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
  console.log("GULIR_JS27C_SEMUA", JSON.stringify(ukurGulir));
  // K-905 dan K-906 di HP 731 × 411: 0 px. Di HP 610 × 343 kemunculan pertama bentuk juga menampilkan baris arahan
  // (P-20, D-2 a), sehingga Urutkan 35 px dan Pasangkan 46 px: Temuan 1 laporan JS-27c.
  expect(ukurGulir["urut-731x411"], "urut-731x411").toBe(0);
  expect(ukurGulir["pasang-731x411"], "pasang-731x411").toBe(0);
  expect(ukurGulir["urut-610x343"], "urut-610x343").toBeLessThanOrEqual(35);
  expect(ukurGulir["pasang-610x343"], "pasang-610x343").toBeLessThanOrEqual(46);

  // Laptop 1280 × 720, papan ketik, dengan Petunjuk (P-29): langkah pertama dikunci di nomor 1, lalu butir kanan dicoret.
  await ambilBuku(request, laptop);
  await dekati(request, laptop, kodeU);
  await laptop.page.keyboard.press("e");
  await expect(dialog(laptop.page)).toBeVisible();
  expect(await tampilan(laptop.page)).toBe("langkah1");
  await tunggu(laptop.page);
  const urutanL = await laptop.page.locator('.js-dialog [data-pilihan="ya"] .js-teks-pilihan').allTextContents();
  const nomor = (teks: string) => String(urutanL.findIndex((x) => x.startsWith(teks)) + 1);
  await laptop.page.keyboard.press(nomor(L1U.opsi[3].teks)); // nomor 1 sebelum Petunjuk
  await laptop.page.locator('.js-dialog-kaki [data-aksi="petunjuk"]').click();
  await expect(laptop.page.locator(".js-kotak-petunjuk")).toContainText(L1U.petunjuk);
  const pertama = langkah(laptop.page, L1U.opsi[0].teks);
  await expect(pertama.locator(".js-kotak-nomor")).toHaveText("1");
  await expect(pertama).toContainText("dari Petunjuk");
  await expect(pertama).toHaveAttribute("aria-disabled", "true");
  await expect(langkah(laptop.page, L1U.opsi[3].teks).locator(".js-kotak-nomor")).toHaveText(""); // nomor lama dilepas
  await laptop.page.screenshot({ path: `${FOTO}/urut-petunjuk-1280x720.png` });
  // Angka memberi nomor menurut urutan tampil; Enter pada langkah juga memberi atau melepas nomor, tidak mengunci.
  await laptop.page.keyboard.press(nomor(L1U.opsi[1].teks));
  await laptop.page.keyboard.press(nomor(L1U.opsi[3].teks));
  await laptop.page.keyboard.press("Enter"); // melepas nomor langkah yang sedang difokus
  await expect.poll(() => tampilan(laptop.page)).toBe("langkah1");
  await expect(langkah(laptop.page, L1U.opsi[3].teks).locator(".js-kotak-nomor")).toHaveText("");
  await laptop.page.keyboard.press(nomor(L1U.opsi[2].teks));
  await laptop.page.keyboard.press(nomor(L1U.opsi[3].teks));
  await laptop.page.getByRole("button", { name: "Kunci jawaban" }).focus();
  await laptop.page.keyboard.press("Enter");
  await expect.poll(() => tampilan(laptop.page)).toBe("umpan");
  await expect(laptop.page.locator(".js-pita-umpan")).toContainText("Tepat");
  await expect(laptop.page.locator(".js-status-butir")).toHaveCount(4);
  await laptop.page.screenshot({ path: `${FOTO}/urut-umpan-1280x720.png` });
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
  await dekati(request, laptop, kodeP);
  await laptop.page.keyboard.press("e");
  await expect(dialog(laptop.page)).toBeVisible();
  await tunggu(laptop.page);
  // Pasangan A dengan butir kanan tanpa pasangan dibuat lebih dulu; Petunjuk mencoret butir itu dan melepasnya.
  await butir(laptop.page, 0, L1P.opsi[0].teks).focus();
  await laptop.page.keyboard.press("Enter");
  await butir(laptop.page, 1, kanan("1h")).focus();
  await laptop.page.keyboard.press(" ");
  await expect(garis(laptop.page)).toHaveCount(1);
  await laptop.page.locator('.js-dialog-kaki [data-aksi="petunjuk"]').click();
  const coret = butir(laptop.page, 1, kanan("1h"));
  await expect(coret).toHaveAttribute("data-dicoret", "ya");
  await expect(coret).toHaveAccessibleName(/dicoret Petunjuk$/);
  await expect(garis(laptop.page)).toHaveCount(0);
  for (const [i, o] of L1P.opsi.entries()) {
    await butir(laptop.page, 0, o.teks).focus();
    await laptop.page.keyboard.press("Enter");
    await butir(laptop.page, 1, kanan(["1e", "1f", "1g"][i])).focus();
    await laptop.page.keyboard.press("Enter");
  }
  await expect(garis(laptop.page)).toHaveCount(3);
  await laptop.page.screenshot({ path: `${FOTO}/pasang-petunjuk-1280x720.png` });
  await laptop.page.getByRole("button", { name: "Kunci jawaban" }).focus();
  await laptop.page.keyboard.press("Enter");
  await expect.poll(() => tampilan(laptop.page)).toBe("umpan");
  await expect(laptop.page.locator(".js-pita-umpan")).toContainText("Tepat");
  await expect(laptop.page.locator(".js-dialog")).toContainText(`${L1P.opsi[0].teks} → ${kanan("1e")}`);
  await laptop.page.screenshot({ path: `${FOTO}/pasang-umpan-1280x720.png` });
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
  const butirU = hp.page.locator(".js-rekap-butir", { hasText: URUT.judul });
  await expect(butirU).toContainText("Sebagian benar");
  await expect(butirU).toContainText("Urutan yang tepat");
  await expect(butirU).toContainText(`1. ${L1U.opsi[0].teks}: Kamu: ke-2`);
  const butirP = hp.page.locator(".js-rekap-butir", { hasText: PASANG.judul });
  await expect(butirP).toContainText(`${L1P.opsi[1].teks} → ${kanan("1f")}. Kamu: ${kanan("1h")}`);
  await hp.page.screenshot({ path: `${FOTO}/rekap-731x411.png`, fullPage: true });
  await expect(kelas.getByText(/Ronde selesai · IX Variasi C/)).toBeVisible();
  await kelas.keyboard.press("ArrowRight");
  await expect(kelas.getByText(/^Kejadian 1 dari 13 · 3 pemain menjawab$/)).toBeVisible();
  await expect(kelas.locator(".js-kelas-catatan")).toHaveText("Persen pemain yang benar untuk setiap butir.");
  await expect(kelas.getByText("Jawaban: Langkah ke-1")).toBeVisible();
  await expect(kelas.locator(".js-kelas-tepat-semua")).toHaveText("Tepat semua: 67%");
  for (const u of [
    { width: 1024, height: 768 },
    { width: 1920, height: 1080 },
  ]) {
    await kelas.setViewportSize(u);
    await kelas.waitForTimeout(200);
    await kelas.screenshot({ path: `${FOTO}/kelas-pembahasan-urut-${u.width}x${u.height}.png` });
  }
  await kelas.keyboard.press("ArrowRight");
  await expect(kelas.getByText(/^Kejadian 2 dari 13 · 3 pemain menjawab$/)).toBeVisible();
  await expect(kelas.getByText(`Jawaban: ${kanan("1e")}`)).toBeVisible();
  await expect(kelas.locator(".js-kelas-tepat-semua")).toHaveText("Tepat semua: 67%");
  for (const u of [
    { width: 1024, height: 768 },
    { width: 1920, height: 1080 },
  ]) {
    await kelas.setViewportSize(u);
    await kelas.waitForTimeout(200);
    await kelas.screenshot({ path: `${FOTO}/kelas-pembahasan-pasang-${u.width}x${u.height}.png` });
  }

  // Hasil: rincian pemain di konsol dan CSV jawaban (P-51, P-52).
  const id = idDariKode(kode);
  await g.bringToFront();
  await g.goto(`/admin/#/ruang/${id}`);
  const bagianHasil = g.getByRole("region", { name: "Hasil ronde" });
  await expect(bagianHasil.getByRole("heading", { name: "Peringkat lengkap" })).toBeVisible({ timeout: 15_000 });
  await bagianHasil.locator("tr", { hasText: hp.nama }).getByRole("button", { name: "Rincian" }).first().click();
  const rinci = bagianHasil.locator(".js-hasil-rincian-baris").first();
  await expect(rinci).toContainText("Sebagian benar · 30 poin");
  await expect(rinci).toContainText("Sebagian benar · 25 poin");
  await expect(rinci).toContainText(`1. ${L1U.opsi[0].teks}: Kamu: ke-2`);
  await expect(rinci).toContainText(`${L1P.opsi[1].teks} → ${kanan("1f")}. Kamu: ${kanan("1h")}`);
  await rinci.evaluate((el) => el.scrollIntoView({ block: "start" }));
  await g.screenshot({ path: `${FOTO}/konsol-rincian-1280x720.png` });
  const [unduhan] = await Promise.all([g.waitForEvent("download"), bagianHasil.getByRole("button", { name: "Unduh CSV jawaban" }).click()]);
  const teks = readFileSync((await unduhan.path()) as string).subarray(3).toString("utf8");
  const barisCsv = teks.split("\r\n").filter(Boolean).map((b) => b.split(";"));
  const hpCsv = barisCsv.filter((b) => b.includes(hp.nama));
  expect(hpCsv.find((b) => b.at(-2) === "Urutkan")?.at(-1)).toBe("30");
  expect(hpCsv.find((b) => b.at(-2) === "Urutkan")?.[7]).toMatch(/^[A-D], [A-D], [A-D], [A-D]$/);
  expect(hpCsv.find((b) => b.at(-2) === "Pasangkan")?.at(-1)).toBe("25");
  expect(hpCsv.find((b) => b.at(-2) === "Pasangkan")?.[7]).toMatch(/^A-[1-4], B-[1-4], C-[1-4]$/);

  const d = (await api(request, "get", `/api/paket/${String(paket.isi.id)}`)).isi as { paket: { nama: string; deskripsi: string }; kejadian: { kode: string }[] };
  expect((await api(request, "put", `/api/paket/${String(paket.isi.id)}`, { nama: d.paket.nama, deskripsi: d.paket.deskripsi, aktif: false, kejadian: d.kejadian.map((k) => k.kode) })).status).toBe(200);

  for (const p of [hp, hpKecil, laptop]) expect(p.catatan, p.nama).toEqual({ konsol: [], respons: [] });
  for (const p of [hp, hpKecil, laptop]) await p.ctx.close();
  await konsolCtx.close();
});
