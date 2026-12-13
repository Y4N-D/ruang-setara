// Uji ujung ke ujung JS-27a (spesifikasi JS-27, rencana uji "Ujung ke ujung"; AC-4 sampai AC-7, AC-10, AC-11, AC-13, AC-14,
// AC-18): Dua pilihan dan Pilih kalimat. Konsol 1280 × 720 membuat, mengisi, memvalidasi, mempratinjau, dan menyimpan
// kejadian berbentuk baru; ruang uji "Uji variasi" (kejadian uji P-70 dan 9 kejadian Paket inti) dimainkan HP 731 × 411
// dengan sentuhan, HP 915 × 356 (dunia 610 × 343) dengan sentuhan, dan laptop 1280 × 720 dengan papan ketik dan
// Petunjuk; layar kelas menjalankan ronde sampai pembahasan; lalu rekap, hasil, rincian pemain, dan CSV jawaban.
import { readFileSync } from "node:fs";
import { expect, test, type APIRequestContext, type Browser, type BrowserContext, type Page } from "@playwright/test";
import { posisiSah } from "../../app/jejak-setara/inti/gerak";
import { uraiRle } from "../../app/jejak-setara/inti/peta";
import type { IsiKejadian } from "../../app/jejak-setara/inti/tipe";
import { buatRuang, EMAIL, idDariKode, kejadianRuang, pindahkanPemain, SANDI, tajukKonsol, tutupRuangBerkas } from "./ruang-uji";

test.afterAll(tutupRuangBerkas);

const FOTO = "docs/jejak-setara/tests/JS-27a";
const UJI = (JSON.parse(readFileSync(new URL("./data/kejadian-variasi.json", import.meta.url), "utf8")) as { kejadian: IsiKejadian[] }).kejadian;
const DUA = UJI.find((k) => k.langkah1.bentuk === "dua")!;
const KALIMAT = UJI.find((k) => k.langkah1.bentuk === "kalimat")!;
const INTI_9 = ["K-03", "K-04", "K-05", "K-06", "K-07", "K-08", "K-09", "K-10", "K-11"];
type Opsi = { id: string; teks: string; benar: boolean; umpanBalik: string };
const opsi1 = (isi: IsiKejadian) => isi.langkah1.opsi as readonly Opsi[];
const benar = (isi: IsiKejadian) => opsi1(isi).find((o) => o.benar)!.teks;
const keliru = (isi: IsiKejadian) => opsi1(isi).find((o) => !o.benar)!.teks;
const tingkat = (isi: IsiKejadian, t: string) => isi.langkah2.opsi.find((o) => o.tingkat === t)!.teks;

/** Teks polos sepanjang `n` karakter dari kata-kata pendek, diakhiri `akhir` (bila ada). */
function teksPanjang(n: number, awal: string, akhir = ""): string {
  let t = awal;
  const kata = ["warga", "kampung", "menjaga", "hak", "bersama", "dengan", "tenang", "dan", "adil"];
  for (let i = 0; t.length < n - akhir.length; i++) t += ` ${kata[i % kata.length]}`;
  return (t.slice(0, n - akhir.length).replace(/\s+$/, "x") + akhir).slice(0, n);
}
/** Kejadian Dua pilihan dan Pilih kalimat dengan isi terpanjang yang diizinkan (AC-5). */
const situasi280 = [teksPanjang(93, "Pagi itu", "."), teksPanjang(93, "Siang itu", "."), teksPanjang(92, "Sore itu", ".")];
const DUA_PANJANG: IsiKejadian = {
  ...DUA,
  zona: "z7",
  judul: teksPanjang(32, "Judul"),
  situasi: situasi280.join(" "),
  langkah1: {
    ...DUA.langkah1,
    bentuk: "dua",
    pertanyaan: teksPanjang(100, "Pernyataan", "."),
    opsi: [
      { ...opsi1(DUA)[0], teks: teksPanjang(90, "Raka:") },
      { ...opsi1(DUA)[1], teks: teksPanjang(90, "Sinta:") },
    ],
  },
};
const KALIMAT_PANJANG: IsiKejadian = {
  ...KALIMAT,
  zona: "z8",
  judul: teksPanjang(32, "Judul"),
  situasi: situasi280.join(" "),
  langkah1: {
    ...KALIMAT.langkah1,
    bentuk: "kalimat",
    pertanyaan: teksPanjang(99, "Kalimat mana", "?"),
    opsi: [0, 1, 2].map((i) => ({ ...opsi1(KALIMAT)[i], teks: situasi280[i] })) as IsiKejadian["langkah1"]["opsi"] & [Opsi, Opsi, Opsi],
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
const pilihanDialog = (page: Page) => page.locator('.js-dialog [data-pilihan="ya"]');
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

// ---------------------------------------------------------------------------------------------------------------------
// Konsol

test("konsol: pilihan bentuk, Isi Benar dan Salah, konfirmasi pindah bentuk, kalimat dari situasi, temuan langsung, pratinjau, simpan dan buka lagi (P-60 sampai P-66; AC-14)", async ({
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
  const l2 = bagian("Langkah 2");
  const ringkas = g.locator(".js-sunting-ringkas");

  // Kejadian baru: Pilih satu bawaan, lalu Dua pilihan tanpa konfirmasi karena pilihan C dan D kosong.
  await g.goto("/admin/#/kejadian/baru");
  await expect(bentuk.getByRole("button")).toHaveText(["Pilih satu", "Dua pilihan", "Pilih kalimat", "Pilih beberapa", "Kelompokkan", "Urutkan", "Pasangkan", "Susun kata"]); // JS-27b dan JS-27c masing-masing menambah dua, JS-27d satu
  await expect(bentuk.getByRole("button", { name: "Pilih satu" })).toHaveAttribute("aria-pressed", "true");
  await expect(g.getByText("Empat pilihan, satu benar. Urutan pilihan diacak untuk setiap pemain.")).toBeVisible();
  await l1.getByLabel("Pilihan C", { exact: true }).fill("Pilihan yang akan hilang");
  await bentuk.getByRole("button", { name: "Dua pilihan" }).click();
  const konfirmasi = g.getByRole("dialog", { name: "Ubah bentuk Langkah 1?" });
  await expect(konfirmasi).toContainText("Isian pilihan yang tidak dipakai bentuk baru akan dihapus. Pertanyaan dan kalimat petunjuk tetap.");
  await konfirmasi.getByRole("button", { name: "Batal" }).click();
  await expect(bentuk.getByRole("button", { name: "Pilih satu" })).toHaveAttribute("aria-pressed", "true");
  await bentuk.getByRole("button", { name: "Dua pilihan" }).click();
  await konfirmasi.getByRole("button", { name: "Ubah bentuk" }).click();
  await expect(bentuk.getByRole("button", { name: "Dua pilihan" })).toHaveAttribute("aria-pressed", "true");
  await expect(l1.getByLabel("Pilihan C", { exact: true })).toHaveCount(0);
  await expect(g.getByText('Dua pilihan, satu benar, urutan tetap. Cocok untuk Benar atau salah dan "Siapa yang benar?". Petunjuk hanya menampilkan kalimat petunjuk.')).toBeVisible();
  const isiBS = g.getByRole("button", { name: "Isi Benar dan Salah" });
  await expect(isiBS).toBeEnabled();
  await isiBS.click();
  await expect(l1.getByLabel("Pilihan A", { exact: true })).toHaveValue("Benar");
  await expect(l1.getByLabel("Pilihan B", { exact: true })).toHaveValue("Salah");
  await expect(isiBS).toBeDisabled();

  // Mengisi sisa kejadian Dua pilihan, menyimpan, dan membuka lagi.
  await g.getByLabel("Judul", { exact: true }).fill("Variasi dari konsol");
  await g.getByLabel("Topik", { exact: true }).fill(DUA.topik);
  // Kotak centang tokoh dan rujukan diklik lewat elemennya, karena bilah Simpan yang menempel bisa menutupinya.
  const centang = (l: ReturnType<Page["locator"]>) => l.evaluate((el) => (el as HTMLInputElement).click());
  await centang(g.locator(".js-tokoh-pilih", { hasText: "Made" }).first().locator("input"));
  await g.getByLabel("Situasi (1–3 kalimat)", { exact: true }).fill(DUA.situasi);
  await l1.getByLabel("Pertanyaan", { exact: true }).fill(DUA.langkah1.pertanyaan);
  const umpan = l1.getByLabel("Umpan balik", { exact: true });
  await umpan.nth(0).fill(opsi1(DUA)[0].umpanBalik);
  await umpan.nth(1).fill(opsi1(DUA)[1].umpanBalik);
  await centang(g.locator('input[name="kunci1"]').nth(1));
  await l1.getByLabel("Kalimat petunjuk", { exact: true }).fill(DUA.langkah1.petunjuk);
  await l2.getByLabel("Pertanyaan", { exact: true }).fill(DUA.langkah2.pertanyaan);
  for (const [i, o] of DUA.langkah2.opsi.entries()) {
    await l2.getByLabel(`Pilihan ${"ABC"[i]}`, { exact: true }).fill(o.teks);
    await l2.getByLabel("Yang terjadi", { exact: true }).nth(i).fill(o.terjadi);
    await l2.getByRole("combobox").nth(i).selectOption(o.tingkat);
  }
  await g.getByLabel("Hak yang terdampak", { exact: true }).fill(DUA.kartu.hak);
  await g.getByLabel("Kewajiban terkait", { exact: true }).fill(DUA.kartu.kewajiban);
  for (const r of DUA.kartu.rujukan) await centang(g.locator(".js-rujukan-pilih label", { hasText: r }).locator("input"));
  await expect(ringkas).toHaveText(/^Semua isian sah/, { timeout: 10_000 });
  await expect(bingkai.locator("#js-dialog-chip")).toHaveText("Langkah 1 dari 2 · Dua pilihan");
  await expect(bingkai.locator(".js-arahan")).toHaveCount(0); // pratinjau tidak menampilkan arahan (P-20 hanya ronde)
  await bentuk.evaluate((el) => el.scrollIntoView({ block: "start" }));
  await g.screenshot({ path: `${FOTO}/konsol-penyunting-dua-1280x720.png` });
  await g.getByRole("button", { name: "Simpan", exact: true }).click();
  await expect(g).toHaveURL(/#\/kejadian\/K-\d+$/, { timeout: 10_000 });
  await expect(g.getByText("Tersimpan.")).toBeVisible();
  await g.reload();
  await expect(bentuk.getByRole("button", { name: "Dua pilihan" })).toHaveAttribute("aria-pressed", "true");
  await expect(l1.getByLabel("Pilihan B", { exact: true })).toHaveValue("Salah");

  // Pilih kalimat dari kejadian uji: kalimat diambil dari situasi (hanya baca) dan mengikuti situasi yang diubah.
  const kodeKalimat = await simpanKejadian(request, KALIMAT);
  await g.goto(`/admin/#/kejadian/${kodeKalimat}`);
  await expect(bentuk.getByRole("button", { name: "Pilih kalimat" })).toHaveAttribute("aria-pressed", "true");
  await expect(g.getByText("Situasi harus tepat 3 kalimat. Pemain mengetuk satu kalimat yang menjawab pertanyaan. Petunjuk mencoret satu kalimat yang keliru.")).toBeVisible();
  const kalimatA = g.getByLabel("Kalimat A (dari situasi)", { exact: true });
  await expect(kalimatA).toHaveValue(opsi1(KALIMAT)[0].teks);
  await expect(kalimatA).toHaveAttribute("readonly", "");
  await expect(bingkai.locator("#js-dialog-chip")).toHaveText("Langkah 1 dari 2 · Pilih kalimat");
  await bentuk.evaluate((el) => el.scrollIntoView({ block: "start" }));
  await g.screenshot({ path: `${FOTO}/konsol-penyunting-kalimat-1280x720.png` });
  const situasi = g.getByLabel("Situasi (1–3 kalimat)", { exact: true });
  await situasi.fill("Ibu pergi ke puskesmas. Nara menjaga Gita.");
  await expect(g.getByText("Untuk Pilih kalimat, situasi harus tepat 3 kalimat.")).toBeVisible();
  await expect(g.getByRole("button", { name: "Simpan", exact: true })).toBeDisabled();
  await expect(g.getByLabel("Kalimat B (dari situasi)", { exact: true })).toHaveValue("Nara menjaga Gita.");
  await bentuk.evaluate((el) => el.scrollIntoView({ block: "start" }));
  await g.screenshot({ path: `${FOTO}/konsol-penyunting-kalimat-temuan-1280x720.png` });
  await situasi.fill(KALIMAT.situasi);
  await expect(ringkas).toHaveText(/^Semua isian sah/, { timeout: 10_000 });
  await l1.getByLabel("Pertanyaan", { exact: true }).fill("Kalimat mana yang menyebut kewajiban Nara?");
  await g.getByRole("button", { name: "Simpan", exact: true }).click();
  await expect(g.getByText("Tersimpan.")).toBeVisible();
  // Pindah ke Pilih satu tanpa konfirmasi: ketiga pilihan tetap dipakai, dan pilihan D yang kosong menjadi temuan.
  await bentuk.getByRole("button", { name: "Pilih satu" }).click();
  await expect(konfirmasi).toHaveCount(0);
  await expect(l1.getByLabel("Pilihan D", { exact: true })).toHaveValue("");
  await expect(ringkas).toHaveText(/^\d+ galat/);
  expect(galat).toEqual([]);
  await ctx.close();
});

// ---------------------------------------------------------------------------------------------------------------------
// Ronde

test("ronde: Dua pilihan dan Pilih kalimat di HP 731 × 411, HP 915 × 356, dan laptop dengan papan ketik dan Petunjuk; pembahasan, rekap, hasil, dan CSV (AC-4 sampai AC-7, AC-10, AC-11, AC-13, AC-18)", async ({
  browser,
  baseURL,
  request,
}) => {
  test.setTimeout(420_000);
  const kodeDua = await simpanKejadian(request, DUA);
  const kodeKalimat = await simpanKejadian(request, KALIMAT);
  const kodePanjang = [await simpanKejadian(request, DUA_PANJANG), await simpanKejadian(request, KALIMAT_PANJANG)];
  const paket = await api(request, "post", "/api/paket", {
    nama: `Uji variasi ${Date.now()}`,
    deskripsi: "Kejadian uji JS-27 dan sembilan kejadian Paket inti.",
    aktif: true,
    kejadian: [kodeDua, kodeKalimat, ...INTI_9, ...kodePanjang],
  });
  expect(paket.status, JSON.stringify(paket.isi)).toBe(201);
  const kode = await buatRuang(request, { paketId: paket.isi.id, labelKelas: "IX Variasi" });
  expect((await kejadianRuang(request, kode)).length).toBe(13);

  // Layar kelas dari konsol (tab baru), agar ronde dikendalikan seperti di kelas.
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

  // HP 731 × 411, sentuhan: arahan pada kemunculan pertama, tampilan pilihan tanpa gulir, target sentuh, umpan balik.
  const ukurGulir: Record<string, number> = {};
  for (const [kj, isi, jawab, nama] of [
    [kodeDua, DUA, benar(DUA), "dua"],
    [kodeKalimat, KALIMAT, keliru(KALIMAT), "kalimat"],
  ] as const) {
    await dekati(request, hp, kj);
    await hp.page.locator(".js-tombol-periksa").tap();
    await expect(dialog(hp.page)).toBeVisible();
    expect(await tampilan(hp.page)).toBe("situasi1");
    await expect(chip(hp.page)).toHaveText(`Langkah 1 dari 2 · ${nama === "dua" ? "Dua pilihan" : "Pilih kalimat"}`);
    await expect(arahan(hp.page)).toHaveText(nama === "dua" ? "Pilih satu dari dua pilihan, lalu kunci jawaban." : "Ketuk kalimat dari situasi yang menjawab pertanyaan, lalu kunci jawaban.");
    await hp.page.screenshot({ path: `${FOTO}/${nama}-situasi-731x411.png` });
    await tunggu(hp.page);
    await hp.page.getByRole("button", { name: "Lihat pilihan" }).tap();
    await expect.poll(() => tampilan(hp.page)).toBe("pilihan1");
    expect(await teksPilihan(hp.page)).toEqual(opsi1(isi).map((o) => o.teks)); // urutan tetap (P-22, P-23)
    await expect(hp.page.locator(".js-dialog [role='group']").first()).toHaveAttribute("aria-describedby", "js-dialog-arahan");
    ukurGulir[`${nama}-731x411`] = await gulir(hp.page);
    await targetSentuh(hp.page);
    await expect(hp.page.getByRole("button", { name: "Kunci jawaban" })).toBeInViewport();
    await hp.page.screenshot({ path: `${FOTO}/${nama}-pilihan-731x411.png` });
    await tunggu(hp.page);
    await hp.page.locator(".js-dialog .js-teks-pilihan", { hasText: jawab }).tap();
    await hp.page.getByRole("button", { name: "Kunci jawaban" }).tap();
    await expect.poll(() => tampilan(hp.page)).toBe("umpan");
    await expect(hp.page.locator(".js-pita-umpan")).toContainText(jawab === benar(isi) ? "Tepat" : "Belum tepat");
    await expect(chip(hp.page)).toHaveText(`Langkah 1 dari 2 · ${nama === "dua" ? "Dua pilihan" : "Pilih kalimat"}`);
    await hp.page.screenshot({ path: `${FOTO}/${nama}-umpan-731x411.png` });
    await tunggu(hp.page);
    await hp.page.getByRole("button", { name: "Lanjut ke Langkah 2" }).tap();
    await expect.poll(() => tampilan(hp.page)).toBe("pilihan2");
    await expect(chip(hp.page)).toHaveText("Langkah 2 dari 2");
    await tunggu(hp.page);
    await hp.page.locator(".js-dialog .js-teks-pilihan", { hasText: tingkat(isi, "tepat") }).tap();
    await hp.page.getByRole("button", { name: "Kunci jawaban" }).tap();
    await expect.poll(() => tampilan(hp.page)).toBe("kartu");
    await tunggu(hp.page);
    await hp.page.getByRole("button", { name: "Lanjut menjelajah" }).tap();
    await expect(dialog(hp.page)).toHaveCount(0);
  }

  // Arahan hanya sekali per bentuk per ronde (D-2 a): membuka kejadian Dua pilihan panjang tidak menampilkan arahan.
  await dekati(request, hp, kodePanjang[0]);
  await hp.page.locator(".js-tombol-periksa").tap();
  await expect(chip(hp.page)).toHaveText("Langkah 1 dari 2 · Dua pilihan");
  await expect(arahan(hp.page)).toHaveCount(0);
  await expect(hp.page.locator("#js-dialog-arahan")).toHaveClass("js-sr");
  await tunggu(hp.page);
  await hp.page.getByRole("button", { name: "Tutup" }).tap();

  // AC-5: isi terpanjang di tiga ukuran HP: tampilan pilihan tanpa gulir, Kunci jawaban terlihat, target ≥ 44 px.
  for (const u of [
    { width: 731, height: 411, nama: "731x411" },
    { width: 640, height: 360, nama: "640x360" },
    { width: 915, height: 356, nama: "610x343" },
  ]) {
    await hp.page.setViewportSize({ width: u.width, height: u.height });
    for (const [kj, nama] of [
      [kodePanjang[0], "dua-panjang"],
      [kodePanjang[1], "kalimat-panjang"],
    ] as const) {
      await dekati(request, hp, kj);
      await hp.page.locator(".js-tombol-periksa").tap();
      await expect(dialog(hp.page)).toBeVisible();
      await tunggu(hp.page);
      await hp.page.getByRole("button", { name: "Lihat pilihan" }).tap();
      await expect.poll(() => tampilan(hp.page)).toBe("pilihan1");
      ukurGulir[`${nama}-${u.nama}`] = await gulir(hp.page);
      // AC-5: 0 px, kecuali Pilih kalimat dengan isi terpanjang di HP 640 × 360 dan 610 × 343 (pertanyaan dan ketiga
      // kalimat masing-masing dua baris): 26 px, dicatat sebagai Temuan 1 laporan JS-27a untuk diputuskan pemilik proyek.
      expect(ukurGulir[`${nama}-${u.nama}`], `${nama} ${u.nama}`).toBeLessThanOrEqual(nama === "kalimat-panjang" && u.nama !== "731x411" ? 26 : 0);
      await targetSentuh(hp.page);
      await expect(hp.page.getByRole("button", { name: "Kunci jawaban" })).toBeInViewport();
      if (u.nama !== "731x411") await hp.page.screenshot({ path: `${FOTO}/${nama}-pilihan-${u.nama}.png` });
      await tunggu(hp.page);
      await hp.page.getByRole("button", { name: "Tutup" }).tap();
      await expect(dialog(hp.page)).toHaveCount(0);
    }
  }
  await hp.page.setViewportSize({ width: 731, height: 411 });
  console.log("GULIR_JS27A", JSON.stringify(ukurGulir));

  // HP 915 × 356 (dunia 610 × 343), sentuhan: Dua pilihan keliru, Pilih kalimat benar; tangkapan layar pilihan dan umpan.
  for (const [kj, isi, jawab, nama] of [
    [kodeDua, DUA, keliru(DUA), "dua"],
    [kodeKalimat, KALIMAT, benar(KALIMAT), "kalimat"],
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
    await hpKecil.page.locator(".js-dialog .js-teks-pilihan", { hasText: jawab }).tap();
    await hpKecil.page.getByRole("button", { name: "Kunci jawaban" }).tap();
    await expect.poll(() => tampilan(hpKecil.page)).toBe("umpan");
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

  console.log("GULIR_JS27A_SEMUA", JSON.stringify(ukurGulir));
  // HP 915 × 356 melihat kedua bentuk untuk pertama kali, jadi baris arahan tampil di bawah pertanyaan; P-20 mengizinkan
  // gulir sedikit pada kemunculan pertama itu (percobaan 3 Plan: sekitar 25 px di 610 × 343).
  expect(ukurGulir["dua-610x343"]).toBe(0);
  expect(ukurGulir["kalimat-610x343"]).toBeLessThanOrEqual(26);

  // Laptop 1280 × 720, papan ketik, dengan Petunjuk (P-29): Dua pilihan tanpa coretan, Pilih kalimat dengan satu coretan.
  for (const [kj, isi, nama] of [
    [kodeDua, DUA, "dua"],
    [kodeKalimat, KALIMAT, "kalimat"],
  ] as const) {
    await ambilBuku(request, laptop);
    await expect(laptop.page.locator('.js-tombol-skill[data-skill="petunjuk"]')).toHaveAttribute("data-muatan", "1");
    await dekati(request, laptop, kj);
    await laptop.page.keyboard.press("e");
    await expect(dialog(laptop.page)).toBeVisible();
    expect(await tampilan(laptop.page)).toBe("langkah1");
    await expect(chip(laptop.page)).toHaveText(`Langkah 1 dari 2 · ${nama === "dua" ? "Dua pilihan" : "Pilih kalimat"}`);
    await expect(arahan(laptop.page)).toBeVisible();
    await expect(laptop.page.locator(".js-dialog .js-situasi")).toBeVisible(); // situasi tetap di atas pilihan (P-23)
    await tunggu(laptop.page);
    await laptop.page.locator('.js-dialog-kaki [data-aksi="petunjuk"]').click();
    await expect(laptop.page.locator(".js-kotak-petunjuk")).toContainText(isi.langkah1.petunjuk);
    await expect(laptop.page.locator('.js-dialog-kaki [data-aksi="petunjuk"]')).toHaveText("Petunjuk dipakai");
    await expect(laptop.page.locator('.js-dialog [data-dicoret="ya"]')).toHaveCount(nama === "dua" ? 0 : 1);
    if (nama === "kalimat") await expect(laptop.page.locator('.js-dialog [data-dicoret="ya"] .js-teks-pilihan')).not.toHaveText(benar(isi));
    await laptop.page.screenshot({ path: `${FOTO}/${nama}-petunjuk-1280x720.png` });
    // Papan ketik: angka memilih, Enter mengunci (P-22, P-23).
    const n = opsi1(isi).findIndex((o) => o.benar) + 1;
    await laptop.page.keyboard.press(String(n));
    await expect(pilihanDialog(laptop.page).nth(n - 1)).toHaveAttribute("aria-pressed", "true");
    await laptop.page.keyboard.press("Enter");
    await expect.poll(() => tampilan(laptop.page)).toBe("umpan");
    await expect(laptop.page.locator(".js-pita-umpan")).toContainText("Tepat");
    await laptop.page.screenshot({ path: `${FOTO}/${nama}-umpan-1280x720.png` });
    await tunggu(laptop.page);
    await laptop.page.keyboard.press("Enter"); // Lanjut ke Langkah 2
    await expect.poll(() => tampilan(laptop.page)).toBe("langkah2");
    await tunggu(laptop.page);
    await laptop.page.keyboard.press("1");
    await laptop.page.keyboard.press("Enter");
    await expect.poll(() => tampilan(laptop.page)).toBe("kartu");
    await tunggu(laptop.page);
    await laptop.page.keyboard.press("Enter");
    await expect(dialog(laptop.page)).toHaveCount(0);
  }

  // Akhiri: rekap di HP, lalu pembahasan di layar kelas (P-36, P-37).
  await kelas.keyboard.press("a");
  await kelas.getByRole("dialog", { name: "Akhiri ronde sekarang?" }).getByRole("button", { name: "Akhiri" }).click();
  await expect(hp.page.getByRole("heading", { name: "Ronde selesai" })).toBeVisible({ timeout: 15_000 });
  const butir = hp.page.locator(".js-rekap-butir", { hasText: KALIMAT.judul });
  await expect(butir).toContainText("Belum tepat");
  await expect(butir).toContainText(keliru(KALIMAT));
  await expect(butir).toContainText(benar(KALIMAT));
  await hp.page.screenshot({ path: `${FOTO}/rekap-731x411.png`, fullPage: true });
  await expect(kelas.getByText(/Ronde selesai · IX Variasi/)).toBeVisible();
  await kelas.keyboard.press("ArrowRight");
  await expect(kelas.getByText(/^Kejadian 1 dari 13 · 3 pemain menjawab$/)).toBeVisible();
  await expect(kelas.locator(".js-kelas-tepat-semua")).toHaveText("Tepat semua: 67%");
  await expect(kelas.locator(".js-kelas-grafik")).toHaveCount(2 + 3);
  for (const u of [
    { width: 1024, height: 768 },
    { width: 1920, height: 1080 },
  ]) {
    await kelas.setViewportSize(u);
    await kelas.waitForTimeout(200);
    await kelas.screenshot({ path: `${FOTO}/kelas-pembahasan-dua-${u.width}x${u.height}.png` });
  }
  await kelas.keyboard.press("ArrowRight");
  await expect(kelas.getByText(/^Kejadian 2 dari 13 · 3 pemain menjawab$/)).toBeVisible();
  await expect(kelas.locator(".js-kelas-tepat-semua")).toHaveText("Tepat semua: 67%");
  await expect(kelas.locator(".js-kelas-grafik")).toHaveCount(3 + 3);
  for (const u of [
    { width: 1024, height: 768 },
    { width: 1920, height: 1080 },
  ]) {
    await kelas.setViewportSize(u);
    await kelas.waitForTimeout(200);
    await kelas.screenshot({ path: `${FOTO}/kelas-pembahasan-kalimat-${u.width}x${u.height}.png` });
  }

  // Hasil: rincian pemain dan CSV jawaban dengan dua kolom terakhir (P-51, P-52).
  const id = idDariKode(kode);
  const hasil = await api(request, "get", `/api/ruang/${id}/hasil`);
  const peserta = (hasil.isi.peserta as { id: string; nama: string }[]).find((p) => p.nama === hp.nama)!;
  const rincian = await api(request, "get", `/api/ruang/${id}/hasil/${peserta.id}`);
  const jawaban = rincian.isi.jawaban as { kode: string; bentuk1?: string; poin1?: number; benar1: boolean }[];
  expect(jawaban.find((j) => j.kode === kodeDua)).toMatchObject({ bentuk1: "dua", poin1: 40, benar1: true });
  expect(jawaban.find((j) => j.kode === kodeKalimat)).toMatchObject({ bentuk1: "kalimat", poin1: 0, benar1: false });
  await g.bringToFront();
  await g.goto(`/admin/#/ruang/${id}`);
  const bagianHasil = g.getByRole("region", { name: "Hasil ronde" });
  await expect(bagianHasil.getByRole("heading", { name: "Peringkat lengkap" })).toBeVisible({ timeout: 15_000 });
  const [unduhan] = await Promise.all([g.waitForEvent("download"), bagianHasil.getByRole("button", { name: "Unduh CSV jawaban" }).click()]);
  const teks = readFileSync((await unduhan.path()) as string).subarray(3).toString("utf8");
  const baris = teks.split("\r\n").filter(Boolean).map((b) => b.split(";"));
  expect(baris[0].slice(-2)).toEqual(["Langkah 1: bentuk", "Langkah 1: poin"]);
  const bentukCsv = new Set(baris.slice(1).map((b) => b.at(-2)));
  expect([...bentukCsv].sort()).toEqual(["Dua pilihan", "Pilih kalimat"]);

  // Paket uji dinonaktifkan agar uji lain yang membaca daftar paket aktif tidak terpengaruh.
  const d = (await api(request, "get", `/api/paket/${String(paket.isi.id)}`)).isi as { paket: { nama: string; deskripsi: string }; kejadian: { kode: string }[] };
  expect((await api(request, "put", `/api/paket/${String(paket.isi.id)}`, { nama: d.paket.nama, deskripsi: d.paket.deskripsi, aktif: false, kejadian: d.kejadian.map((k) => k.kode) })).status).toBe(200);

  for (const p of [hp, hpKecil, laptop]) expect(p.catatan, p.nama).toEqual({ konsol: [], respons: [] });
  for (const p of [hp, hpKecil, laptop]) await p.ctx.close();
  await konsolCtx.close();
});
