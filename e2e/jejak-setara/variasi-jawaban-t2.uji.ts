// Uji ujung ke ujung Tambahan T-2 JS-27 (spesifikasi JS-27, bagian "Tambahan T-2"; AC-22 sampai AC-24): jarak antara
// teks pernyataan Kelompokkan dan bingkai fokus tombol kelompoknya. Ruang uji berisi K-904 (Kelompokkan) dan versi isi
// terpanjangnya. Laptop 1280 × 720 (tampilan penuh) dan 1024 × 768 (tampilan ringkas di permainan) memakai papan ketik;
// HP 731 × 411, 640 × 360, dan 915 × 356 (dunia 610 × 343) membuka dialog dengan sentuhan. Di setiap ukuran, setiap
// tombol kelompok yang tampil difokus dengan papan ketik, lalu kotak bingkai fokus (tombol diperluas 4 px garis + 2 px
// jarak) dibandingkan dengan kotak teks pernyataan. Di tampilan ringkas, jarak "Pernyataan {i} dari 4" ke pernyataan 2 px.
// Tangkapan layar masuk docs/jejak-setara/tests/JS-27-T2/ dengan awalan JEJAK_T2_AWALAN ("sesudah" bila kosong).
import { readFileSync } from "node:fs";
import { expect, test, type APIRequestContext, type Browser, type Page } from "@playwright/test";
import type { IsiKejadian, Langkah1Kelompok } from "../../app/jejak-setara/inti/tipe";
import { buatRuang, EMAIL, idDariKode, kejadianRuang, pindahkanPemain, SANDI, tajukKonsol, tutupRuangBerkas } from "./ruang-uji";

test.afterAll(tutupRuangBerkas);

const FOTO = "docs/jejak-setara/tests/JS-27-T2";
const AWALAN = process.env.JEJAK_T2_AWALAN || "sesudah";
const UJI = (JSON.parse(readFileSync(new URL("./data/kejadian-variasi.json", import.meta.url), "utf8")) as { kejadian: IsiKejadian[] }).kejadian;
const KELOMPOK = UJI.find((k) => k.langkah1.bentuk === "kelompok")!;
const L1K = KELOMPOK.langkah1 as Langkah1Kelompok;
const INTI_9 = ["K-03", "K-04", "K-05", "K-06", "K-07", "K-08", "K-09", "K-10", "K-11"];
/** Bingkai fokus `.js-pilihan-dialog:focus-visible`: garis 4 px dengan jarak 2 px di luar tombol. */
const BINGKAI = 6;

function teksPanjang(n: number, awal: string, akhir = ""): string {
  let t = awal;
  const kata = ["warga", "kampung", "menjaga", "hak", "bersama", "dengan", "tenang", "dan", "adil"];
  for (let i = 0; t.length < n - akhir.length; i++) t += ` ${kata[i % kata.length]}`;
  return (t.slice(0, n - akhir.length).replace(/\s+$/, "x") + akhir).slice(0, n);
}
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

async function simpanKejadian(request: APIRequestContext, isi: IsiKejadian): Promise<string> {
  const h = { headers: await tajukKonsol(request) };
  const j = await request.post("/api/kejadian", { ...h, data: { isi } });
  expect(j.status()).toBe(201);
  const kode = String(((await j.json()) as { kode: string }).kode);
  expect((await request.post(`/api/kejadian/${kode}/aksi`, { ...h, data: { aksi: "ajukan" } })).status()).toBe(200);
  return kode;
}

const dunia = (page: Page) => page.locator("canvas.js-kanvas-dunia");
const dialog = (page: Page) => page.getByRole("dialog").filter({ has: page.locator("#js-dialog-judul") });
const tampilan = (page: Page) => page.locator(".js-dialog").getAttribute("data-tampilan");
const tunggu = (page: Page) => page.waitForTimeout(700);
const gulir = (page: Page) => page.locator(".js-dialog-isi").evaluate((el) => Math.max(0, el.scrollHeight - el.clientHeight));

/** Jarak teks ke tombol, dan tumpang tindih bingkai fokus dengan teks barisnya dan teks baris berikutnya (px). */
async function ukurBaris(page: Page): Promise<{ jarak: number[]; tutupSendiri: number[]; tutupBerikut: number[] }> {
  return page.locator(".js-dialog .js-baris-kelompok").evaluateAll((baris, b) => {
    const r = baris.map((el) => ({ teks: el.querySelector(".js-teks-pilihan")!.getBoundingClientRect(), tombol: el.querySelector(".js-tombol-kelompok")!.getBoundingClientRect() }));
    return {
      jarak: r.map((x) => Math.round((x.tombol.top - x.teks.bottom) * 10) / 10),
      tutupSendiri: r.map((x) => Math.max(0, Math.round((x.teks.bottom - (x.tombol.top - b)) * 10) / 10)),
      tutupBerikut: r.slice(0, -1).map((x, i) => Math.max(0, Math.round((x.tombol.bottom + b - r[i + 1].teks.top) * 10) / 10)),
    };
  }, BINGKAI);
}

async function gabung(browser: Browser, baseURL: string, kode: string, ukuran: { width: number; height: number }, sentuh: boolean, avatar: number): Promise<{ page: Page; nama: string }> {
  const ctx = await browser.newContext({ baseURL, viewport: ukuran, ...(sentuh ? { isMobile: true, hasTouch: true, deviceScaleFactor: 2.625 } : {}) });
  const page = await ctx.newPage();
  await page.goto(`/?kode=${kode}`);
  await expect(page.getByRole("heading", { name: "Pilih nama dan avatar" })).toBeVisible({ timeout: 20_000 });
  const pilihan = page.getByRole("radiogroup", { name: "Nama samaran" }).getByRole("radio").first();
  const nama = (await pilihan.textContent())?.replace("▶", "").trim() ?? "";
  await pilihan.click();
  await page.getByRole("radio", { name: `Avatar ${avatar}` }).click();
  await page.getByRole("button", { name: "Gabung" }).click();
  await expect(dunia(page)).toHaveAttribute("data-diri", /^\d+,\d+$/);
  return { page, nama };
}

async function dekati(request: APIRequestContext, kode: string, p: { page: Page; nama: string }, kejadianId: string): Promise<void> {
  const t = (await kejadianRuang(request, kode)).find((k) => k.kejadianId === kejadianId)!.titik[0];
  expect((await pindahkanPemain(request, kode, p.nama, t.x, t.y + 1)).status()).toBe(200);
  await expect(dunia(p.page)).toHaveAttribute("data-jangkauan", kejadianId, { timeout: 5000 });
}

test("T-2: bingkai fokus Kelompokkan tidak menutup teks pernyataan di lima ukuran layar, tanpa gulir baru (AC-22 sampai AC-24)", async ({ browser, baseURL, request }) => {
  test.setTimeout(300_000);
  const kodeK = await simpanKejadian(request, KELOMPOK);
  const kodeP = await simpanKejadian(request, KELOMPOK_PANJANG);
  const h = { headers: await tajukKonsol(request) };
  const paket = await request.post("/api/paket", { ...h, data: { nama: `Uji T-2 ${Date.now()}`, deskripsi: "Kejadian uji T-2.", aktif: true, kejadian: [kodeK, kodeP, ...INTI_9] } });
  expect(paket.status()).toBe(201);
  const kode = await buatRuang(request, { paketId: ((await paket.json()) as { id: string }).id, labelKelas: "IX T-2" });

  const konsol = await browser.newContext({ baseURL, viewport: { width: 1280, height: 720 } });
  const g = await konsol.newPage();
  await g.goto("/admin/");
  await g.getByLabel("Email", { exact: true }).fill(EMAIL);
  await g.getByLabel("Sandi", { exact: true }).fill(SANDI);
  await g.getByRole("button", { name: "Masuk", exact: true }).click();
  await expect(g.getByRole("heading", { name: "Dasbor" })).toBeVisible();
  // Pengalihan ke #/dasbor sesudah masuk bisa menyusul; ulangi bila halaman ruang belum tampil.
  const bukaKelas = g.getByRole("link", { name: "Buka layar kelas" });
  for (let i = 0; i < 3 && !(await bukaKelas.isVisible()); i++) {
    await g.goto(`/admin/#/ruang/${idDariKode(kode)}`);
    await bukaKelas.waitFor({ timeout: 5000 }).catch(() => undefined);
  }
  const [kelas] = await Promise.all([konsol.waitForEvent("page"), g.getByRole("link", { name: "Buka layar kelas" }).click()]);
  await expect(kelas.locator(".js-kelas-kode")).toHaveText(kode);

  const laptop = [
    { u: { width: 1280, height: 720 }, nama: "1280x720" },
    { u: { width: 1024, height: 768 }, nama: "1024x768" },
  ];
  const hp = [
    { u: { width: 731, height: 411 }, nama: "731x411" },
    { u: { width: 640, height: 360 }, nama: "640x360" },
    { u: { width: 915, height: 356 }, nama: "610x343" },
  ];
  const pemain: { page: Page; nama: string }[] = [];
  for (const [i, l] of laptop.entries()) pemain.push(await gabung(browser, baseURL!, kode, l.u, false, i + 1));
  for (const [i, l] of hp.entries()) pemain.push(await gabung(browser, baseURL!, kode, l.u, true, i + 3));
  await kelas.keyboard.press(" ");
  for (const p of pemain) await expect(p.page.locator(".js-dunia")).toHaveAttribute("data-status", "main", { timeout: 15_000 });

  const hasil: Record<string, unknown> = {};
  // Setiap ukuran: kejadian sebenarnya lalu isi terpanjang; fokus papan ketik di setiap tombol kelompok yang tampil.
  for (const [i, l] of [...laptop, ...hp].entries()) {
    const p = pemain[i];
    const sentuh = i >= laptop.length;
    for (const [kj, isi] of [
      [kodeK, "kelompok"],
      [kodeP, "kelompok-panjang"],
    ] as const) {
      await dekati(request, kode, p, kj);
      if (sentuh) await p.page.locator(".js-tombol-periksa").tap();
      else await p.page.keyboard.press("e");
      await expect(dialog(p.page)).toBeVisible();
      await tunggu(p.page);
      const ringkas = (await p.page.locator(".js-dialog").getAttribute("data-ringkas")) === "ya";
      if (ringkas) {
        const lihat = p.page.getByRole("button", { name: "Lihat pilihan" });
        if (sentuh) await lihat.tap();
        else await lihat.click();
        await expect.poll(() => tampilan(p.page)).toBe("pilihan1");
      } else await expect.poll(() => tampilan(p.page)).toBe("langkah1");
      const tombol = p.page.locator(".js-dialog .js-tombol-kelompok");
      await expect(tombol).toHaveCount(ringkas ? 2 : 8);
      const ukur = { ringkas, ...(await ukurBaris(p.page)), keKePernyataan: 0, gulir: await gulir(p.page) };
      if (ringkas)
        ukur.keKePernyataan = await p.page.locator(".js-dialog .js-kelompok-ke").evaluate((el) => {
          const t = el.nextElementSibling!.querySelector(".js-teks-pilihan")!.getBoundingClientRect();
          return Math.round((t.top - el.getBoundingClientRect().bottom) * 10) / 10;
        });
      hasil[`${isi}-${l.nama}`] = ukur;
      for (let k = 0; k < (ringkas ? 2 : 8); k++) {
        await p.page.keyboard.press("Shift");
        await tombol.nth(k).focus();
        expect(await tombol.nth(k).evaluate((el) => el.matches(":focus-visible")), `${isi} ${l.nama} ${k}`).toBe(true);
        if (k === 0) await p.page.screenshot({ path: `${FOTO}/${AWALAN}-${isi}-fokus-${l.nama}.png` });
      }
      if (AWALAN === "sesudah") {
        // AC-22: jarak 8 px, bingkai fokus tidak menutup teks barisnya atau teks baris berikutnya. AC-23: tanpa gulir.
        for (const j of ukur.jarak) expect(j, JSON.stringify(ukur)).toBe(8);
        for (const t of [...ukur.tutupSendiri, ...ukur.tutupBerikut]) expect(t, JSON.stringify(ukur)).toBe(0);
        expect(ukur.gulir, `${isi} ${l.nama}`).toBe(0);
        if (ringkas) expect(ukur.keKePernyataan, `${isi} ${l.nama}`).toBe(2);
      }
      await tunggu(p.page);
      const tutup = p.page.getByRole("button", { name: "Tutup" });
      if (sentuh) await tutup.tap();
      else await tutup.click();
      await expect(dialog(p.page)).toHaveCount(0);
    }
  }
  console.log("UKUR_T2", JSON.stringify(hasil));
});
