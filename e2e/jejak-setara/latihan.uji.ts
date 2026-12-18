// Uji ujung ke ujung layar pemain latihan sendiri dan beranda (spesifikasi JS-28, P-60 sampai P-76; AC-17 sampai AC-22;
// Tambahan T-1, P-T1 sampai P-T31; AC-26 sampai AC-29, AC-31, AC-33, AC-34). Memakai server lokal sendiri (port 4312)
// dengan D1 sekali pakai tempat paket inti dibuat siap untuk ruang biasa, sehingga uji lain tidak terpengaruh. Putus
// sambungan memakai kait uji lokal `putuskan` (server menutup soket, HP menyambung ulang). Tangkapan layar di
// docs/jejak-setara/tests/JS-28b/.
import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { readFileSync } from "node:fs";
import { expect, test, type Browser, type BrowserContext, type Page } from "@playwright/test";

const PORT = 4312;
const ASAL = `http://127.0.0.1:${PORT}`;
const KEADAAN = "test-results-jejak/keadaan-4312";
const KUNCI_ADMIN = "lokal-kunci-admin-bukan-rahasia";
const PAKET_INTI = "9880c4d5-8294-51c9-971a-e95531a2e039";
const FOTO = "docs/jejak-setara/tests/JS-28b";
const tidur = (ms: number) => new Promise((r) => setTimeout(r, ms));
let server: ChildProcess | null = null;
let cookieAdmin = "";

const HP = [
  { nama: "731x411", width: 731, height: 411 },
  { nama: "640x360", width: 640, height: 360 },
  { nama: "610x343", width: 610, height: 343 },
] as const;
const LAPTOP = [
  { nama: "1280x720", width: 1280, height: 720 },
  { nama: "1024x768", width: 1024, height: 768 },
] as const;
const SEMUA = [...HP, ...LAPTOP] as const;

const bank = JSON.parse(readFileSync(new URL("../../server/jejak-setara/seed/bank-awal.json", import.meta.url), "utf8")) as {
  kejadian: { kode: string; judul: string; langkah1: { opsi: { teks: string; benar: boolean }[] }; langkah2: { opsi: { teks: string; tingkat: string; terjadi?: string }[] }; kartu: { hak: string; kewajiban: string } }[];
};
const isi = (kode: string) => bank.kejadian.find((k) => k.kode === kode)!;

function d1(sql: string): Record<string, unknown>[] {
  for (let coba = 1; ; coba++) {
    const h = spawnSync(
      process.execPath,
      ["node_modules/wrangler/bin/wrangler.js", "d1", "execute", "jejak-setara-lokal", "--local", "--persist-to", KEADAAN, "--config", "server/jejak-setara/wrangler.jsonc", "--json", "--command", sql],
      { encoding: "utf8", env: { ...process.env, WRANGLER_SEND_METRICS: "false", CI: "1" } },
    );
    if (h.status === 0) return (JSON.parse(h.stdout) as { results: Record<string, unknown>[] }[])[0].results;
    if (coba >= 5 || !/SQLITE_BUSY|database is locked/.test(h.stderr || h.stdout)) throw new Error(h.stderr || h.stdout);
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 300 * coba);
  }
}

const cookieDari = (j: Response) => (j.headers.get("set-cookie") ?? "").split(";")[0];
const tajuk = (cookie = "") => ({ "X-Jejak": "1", Origin: ASAL, "Content-Type": "application/json", "CF-Connecting-IP": "10.56.0.1", ...(cookie ? { Cookie: cookie } : {}) });
const umum = (nyala: boolean) =>
  fetch(`${ASAL}/api/latihan/umum${nyala ? "" : "/matikan"}`, { method: nyala ? "PUT" : "POST", headers: tajuk(cookieAdmin), body: JSON.stringify(nyala ? { paketId: PAKET_INTI } : {}) });

test.beforeAll(async () => {
  test.setTimeout(200_000);
  // Hasil build dari server uji utama dipakai ulang; hanya D1 lokal yang baru.
  server = spawn(process.execPath, ["scripts/jejak-setara/server-lokal.mjs", "--port", String(PORT), "--tanpa-build", "--keadaan", KEADAAN], { stdio: "ignore", env: process.env });
  for (let i = 0; i < 300; i++) {
    try {
      if ((await fetch(`${ASAL}/api/sehat`)).ok) break;
    } catch {
      // Belum siap.
    }
    await tidur(500);
  }
  d1(
    "INSERT INTO kejadian_versi (id, kejadian_id, nomor, isi_json, jenis, dibuat_pada) SELECT 'terbit-' || kejadian_id, kejadian_id, 1, isi_json, 'terbit', 1 " +
      "FROM kejadian_versi WHERE jenis = 'kerja'; UPDATE kejadian SET status = 'terbit', versi_terbit_id = 'terbit-' || id; UPDATE rujukan SET status = 'terverifikasi';",
  );
  const admin = { email: "admin-latihan-b@sekolah.sch.id", sandi: "sandi sementara admin" };
  expect((await fetch(`${ASAL}/api/admin-awal`, { method: "POST", headers: { ...tajuk(), "X-Jejak-Kunci-Admin": KUNCI_ADMIN }, body: JSON.stringify({ ...admin, namaTampilan: "Admin sekolah" }) })).status).toBe(200);
  const m = await fetch(`${ASAL}/api/masuk`, { method: "POST", headers: tajuk(), body: JSON.stringify(admin) });
  cookieAdmin = cookieDari(await fetch(`${ASAL}/api/sandi`, { method: "POST", headers: tajuk(cookieDari(m)), body: JSON.stringify({ sandiBaru: "kalimat sandi admin latihan b" }) }));
  expect((await umum(true)).status).toBe(200);
});

test.afterAll(async () => {
  server?.kill("SIGTERM");
  await tidur(500);
});

async function konteks(browser: Browser, ukuran: { width: number; height: number }, sentuh: boolean): Promise<{ ctx: BrowserContext; page: Page; catatan: string[] }> {
  const ctx = await browser.newContext({ baseURL: ASAL, viewport: ukuran, ...(sentuh ? { hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : {}) });
  const page = await ctx.newPage();
  const catatan: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") catatan.push(m.text());
  });
  page.on("request", (r) => {
    if (!r.url().startsWith(ASAL) && !r.url().startsWith("data:") && !r.url().startsWith("blob:")) catatan.push(`luar: ${r.url()}`);
  });
  return { ctx, page, catatan };
}

const dunia = (page: Page) => page.locator("main.js-dunia");
const tekan = async (page: Page, sentuh: boolean, nama: string | RegExp, cakupan?: ReturnType<Page["getByRole"]>) => {
  const t = (cakupan ?? page).getByRole("button", { name: nama, exact: typeof nama === "string" });
  if (sentuh) await t.tap();
  else await t.click();
};
/** Gulir tegak dan mendatar dokumen. */
const gulir = (page: Page) => page.evaluate(() => ({ tegak: document.scrollingElement!.scrollHeight - innerHeight, datar: document.scrollingElement!.scrollWidth - innerWidth }));
/** Semua tombol dan tautan bergaya tombol yang tampak setinggi sedikitnya 44 px. */
const tombolMin = (page: Page) =>
  page.evaluate(() => Math.min(...[...document.querySelectorAll<HTMLElement>(".js-tombol, .js-pilihan, .js-tautan-tombol")].filter((e) => e.offsetParent).map((e) => e.getBoundingClientRect().height)));

async function fotoSemua(page: Page, nama: string, ukuran: readonly { nama: string; width: number; height: number }[] = SEMUA): Promise<Record<string, { tegak: number; datar: number }>> {
  const hasil: Record<string, { tegak: number; datar: number }> = {};
  const asal = page.viewportSize()!;
  for (const u of ukuran) {
    await page.setViewportSize({ width: u.width, height: u.height });
    await page.waitForTimeout(250);
    hasil[u.nama] = await gulir(page);
    expect(hasil[u.nama].datar, `${nama} ${u.nama} gulir mendatar`).toBeLessThanOrEqual(0);
    expect(await tombolMin(page), `${nama} ${u.nama} tombol`).toBeGreaterThanOrEqual(44);
    await page.screenshot({ path: `${FOTO}/${nama}-${u.nama}.png` });
  }
  await page.setViewportSize(asal);
  return hasil;
}

test("beranda: lima tombol, latar potret, tanpa gulir di enam ukuran, dialog Cara bermain dan Tentang, papan ketik (AC-26, AC-27, AC-33, AC-34)", async ({ browser }) => {
  test.setTimeout(150_000);
  const { ctx, page, catatan } = await konteks(browser, { width: 1280, height: 720 }, false);
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Jejak Setara", level: 1 })).toBeVisible();
  await expect(page.getByText("Jelajahi kampung, periksa kejadian, dan pilih tindakan yang menghormati hak dan kewajiban.")).toBeVisible();
  const daftar = page.locator(".js-beranda-tombol li");
  await expect(daftar).toHaveText(["Mulai latihan", "Mode kompetitif", "Cara bermain", "Tentang", "Kembali ke Neraca Warga (situs lain)"]);
  const neraca = page.getByRole("link", { name: "Kembali ke Neraca Warga (situs lain)" });
  await expect(neraca).toHaveAttribute("href", "https://y4n-d.github.io/neraca-warga/");
  expect(await neraca.getAttribute("target")).toBeNull();
  // P-T4, P-T5: potret tergambar sesudah aset siap; tanpa penanda server dan tanpa ajakan memutar HP.
  await expect(page.locator(".js-beranda-latar")).toHaveAttribute("data-tergambar", "ya", { timeout: 20_000 });
  await expect(page.getByText("Server siap")).toHaveCount(0);
  const ukuran = await fotoSemua(page, "beranda", [...SEMUA, { nama: "360x640", width: 360, height: 640 }]);
  for (const [u, g] of Object.entries(ukuran)) expect(g.tegak, `beranda ${u}`).toBeLessThanOrEqual(0);
  // AC-27: tombol beranda sedikitnya 48 px.
  for (const u of [HP[2], LAPTOP[0]]) {
    await page.setViewportSize({ width: u.width, height: u.height });
    expect(await page.locator(".js-beranda-tombol li > *").evaluateAll((el) => Math.min(...el.map((e) => e.getBoundingClientRect().height)))).toBeGreaterThanOrEqual(48);
  }
  await page.setViewportSize({ width: 1280, height: 720 });
  await expect(page.locator(".js-ajakan-putar")).toHaveCount(0);
  // Papan ketik: Tab berurutan sesuai tampilan; Cara bermain dimuat dinamis; Esc mengembalikan fokus.
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Mulai latihan" })).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Cara bermain" })).toBeFocused();
  await page.keyboard.press("Enter");
  const cara = page.getByRole("dialog", { name: "Cara bermain" });
  await expect(cara.getByRole("heading", { name: "Cara bermain" })).toBeFocused();
  await expect(cara.getByRole("region", { name: "Isi cara bermain" })).toBeVisible();
  for (const j of ["Tujuan", "Kontrol", "Periksa", "Dua langkah menjawab", "Skill dan kotak bantuan", "Peta", "Latihan dan mode kompetitif"]) await expect(cara.getByRole("heading", { name: j, exact: true })).toBeVisible();
  await expect(cara.getByText("W, A, S, D")).toBeAttached();
  await fotoSemua(page, "cara-bermain", [...HP, LAPTOP[0]]);
  // Isi digulir dengan papan ketik; judul dan Tutup tetap terlihat di HP kecil.
  await page.setViewportSize({ width: 610, height: 343 });
  const wilayah = cara.getByRole("region", { name: "Isi cara bermain" });
  await wilayah.focus();
  await page.keyboard.press("End");
  await expect.poll(() => wilayah.evaluate((e) => e.scrollTop)).toBeGreaterThan(0);
  await expect(cara.getByRole("heading", { name: "Cara bermain", level: 2 })).toBeInViewport();
  await expect(cara.getByRole("button", { name: "Tutup" })).toBeInViewport();
  await page.keyboard.press("Escape");
  await expect(cara).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Cara bermain" })).toBeFocused();
  await page.setViewportSize({ width: 1280, height: 720 });
  // Tentang: empat bagian, versi, dan Privasi yang kembali ke Tentang.
  await page.getByRole("button", { name: "Tentang" }).click();
  const tentang = page.getByRole("dialog", { name: "Tentang" });
  for (const j of ["Tujuan", "Privasi", "Versi", "Kredit"]) await expect(tentang.getByRole("heading", { name: j, exact: true })).toBeVisible();
  await expect(tentang.getByText("Versi 1.4")).toBeVisible();
  await expect(tentang.getByText("Huruf VT323, SIL Open Font License 1.1.")).toBeVisible();
  await fotoSemua(page, "tentang", [HP[0], LAPTOP[0]]);
  await tentang.getByRole("button", { name: "Privasi" }).click();
  const privasi = page.getByRole("dialog", { name: "Privasi" });
  await expect(privasi.getByText("Nama pemain, avatar, jawaban, dan skormu.", { exact: false })).toBeVisible();
  await privasi.getByRole("button", { name: "Tutup" }).click();
  await expect(page.getByRole("dialog", { name: "Tentang" })).toBeVisible();
  await page.getByRole("dialog", { name: "Tentang" }).getByRole("button", { name: "Tutup" }).click();
  await expect(page.getByRole("button", { name: "Tentang" })).toBeFocused();
  // Mode kompetitif: layar Kode berjudul baru, tanpa tautan Latihan sendiri, Kembali ke beranda dengan fokus kembali.
  await page.getByRole("button", { name: "Mode kompetitif" }).click();
  await expect(page.getByRole("heading", { name: "Mode kompetitif", level: 1 })).toBeVisible();
  await expect(page.getByText("Latihan sendiri")).toHaveCount(0);
  await expect(page.getByRole("status")).toHaveText("✓ Server siap");
  await fotoSemua(page, "kode-kompetitif", [HP[2], LAPTOP[0]]);
  await page.getByRole("button", { name: "Kembali" }).click();
  await expect(page.getByRole("button", { name: "Mode kompetitif" })).toBeFocused();
  // ?kode= langsung ke layar Kode tanpa beranda (P-T1).
  await page.goto("/?kode=ZZZZZ");
  await expect(page.getByRole("heading", { name: "Mode kompetitif", level: 1 })).toBeVisible();
  expect(catatan.filter((c) => !/404/.test(c))).toEqual([]);
  await ctx.close();
});

test("HP 640×360: latihan tanpa kode, jeda, putus, akhiri, rekap, Latihan lagi, dan Kembali (AC-17 sampai AC-20, AC-28, AC-29)", async ({ browser }) => {
  test.setTimeout(180_000);
  const { ctx, page, catatan } = await konteks(browser, { width: 640, height: 360 }, true);
  await page.goto("/");
  await expect(page.locator(".js-beranda-latar")).toHaveAttribute("data-tergambar", "ya", { timeout: 20_000 });
  await tekan(page, true, "Mulai latihan");
  // P-T22, P-63: layar masuk latihan tanpa kode.
  await expect(page.getByRole("heading", { name: "Latihan sendiri", level: 1 })).toBeVisible();
  await expect(page.getByRole("button", { name: "Punya kode dari guru?" })).toBeVisible();
  await expect(page.locator(".js-masuk-info")).toHaveText("Paket inti 16 · 16 kejadian");
  await expect(page.getByText("Dari gurumu:", { exact: false })).toHaveCount(0);
  await expect(page.getByRole("radio", { name: "5 menit" })).toHaveAttribute("aria-checked", "true");
  await expect(page.getByText("Latihan tidak menyimpan nama, skor, atau jawabanmu.")).toBeVisible();
  const mulai = page.locator(".js-kaki-identitas").getByRole("button", { name: "Mulai latihan" });
  await expect(mulai).toHaveAttribute("aria-disabled", "true");
  await page.getByRole("radio", { name: "Avatar 3" }).tap();
  await expect(mulai).not.toHaveAttribute("aria-disabled", "true");
  const ukuran = await fotoSemua(page, "masuk-latihan");
  // Panel Privasi dari Menu memakai teks latihan (P-75).
  await page.locator(".js-kaki-identitas").getByRole("button", { name: "Buka menu pengaturan" }).tap();
  await tekan(page, true, "Privasi", page.getByRole("dialog", { name: "Pengaturan" }));
  await expect(page.getByRole("dialog", { name: "Privasi" }).getByText("Tidak ada. Nama, skor, dan jawabanmu tidak disimpan.")).toBeVisible();
  await tekan(page, true, "Tutup", page.getByRole("dialog", { name: "Privasi" }));
  await tekan(page, true, "Tutup", page.getByRole("dialog", { name: "Pengaturan" }));
  const mulaiJawab = page.waitForResponse((r) => r.url().endsWith("/api/publik/latihan/umum/mulai"));
  await mulai.tap();
  const { sesiId } = (await (await mulaiJawab).json()) as { sesiId: string };
  // Hitung mundur lalu main; bilah atas tanpa peringkat (P-66).
  await expect(dunia(page)).toHaveAttribute("data-status", "main", { timeout: 15_000 });
  expect(await page.evaluate((id) => sessionStorage.getItem(`jejak:token:latihan:${id}`), sesiId)).toMatch(/.+/);
  await expect(page.locator(".js-skor")).toHaveAttribute("aria-label", "Skor 0");
  await expect(page.locator(".js-peringkat")).toHaveCount(0);
  await expect(page.locator(".js-panel-lobi")).toHaveCount(0);
  // Menu: Jeda latihan dan Akhiri latihan (P-67); jeda menampilkan lapisan dengan sisa waktu yang berkurang (P-69).
  await page.getByRole("button", { name: "Buka menu pengaturan" }).tap();
  const menu = page.getByRole("dialog", { name: "Pengaturan" });
  await expect(menu.getByRole("button", { name: "Akhiri latihan" })).toBeVisible();
  await tekan(page, true, "Jeda latihan", menu);
  const jeda = page.getByRole("dialog", { name: "Latihan dijeda" });
  await expect(jeda).toBeVisible();
  await expect(jeda.getByText("Jam latihan berhenti.")).toBeVisible();
  await expect(jeda.getByRole("button", { name: "Lanjutkan" })).toBeFocused();
  const sisa = jeda.locator(".js-jeda-latihan-sisa");
  const sisaAwal = Number(await sisa.getAttribute("data-sisa-ms"));
  expect(sisaAwal).toBeGreaterThan(280_000);
  await page.waitForTimeout(1500);
  expect(Number(await sisa.getAttribute("data-sisa-ms"))).toBeLessThan(sisaAwal - 1000);
  await expect(sisa).toHaveText(/^Sisa waktu jeda [0-5]:\d\d$/);
  await fotoSemua(page, "jeda-latihan", HP);
  await jeda.getByRole("button", { name: "Lanjutkan" }).tap();
  await expect(dunia(page)).toHaveAttribute("data-status", "main");
  // Putus: server menutup soket, HP menyambung ulang, dan latihan tampil dijeda karena sambungan terputus (P-26, P-70).
  expect((await fetch(`${ASAL}/api/uji/latihan/${sesiId}/putuskan`, { method: "POST" })).status).toBe(200);
  await expect(page.getByRole("dialog", { name: "Latihan dijeda" }).getByText("Latihan dijeda karena sambungan terputus.")).toBeVisible({ timeout: 15_000 });
  await page.getByRole("dialog", { name: "Latihan dijeda" }).getByRole("button", { name: "Lanjutkan" }).tap();
  await expect(dunia(page)).toHaveAttribute("data-status", "main");
  // Akhiri: konfirmasi dengan fokus awal "Lanjut berlatih" (P-68).
  await page.getByRole("button", { name: "Buka menu pengaturan" }).tap();
  await tekan(page, true, "Akhiri latihan", page.getByRole("dialog", { name: "Pengaturan" }));
  const akhiri = page.getByRole("dialog", { name: "Akhiri latihan?" });
  await expect(akhiri.getByRole("button", { name: "Lanjut berlatih" })).toBeFocused();
  await expect(akhiri.getByText("Kejadian yang belum kamu jawab tidak dihitung. Rekap langsung tampil.")).toBeVisible();
  await tekan(page, true, "Akhiri latihan", akhiri);
  // Rekap (P-71): tanpa peringkat, alasan akhir, ringkasan, kejadian yang belum dijawab, refleksi.
  await expect(page.getByRole("heading", { name: "Latihan selesai", level: 1 })).toBeVisible({ timeout: 10_000 });
  await expect(page.getByText("Kamu mengakhiri latihan.")).toBeVisible();
  await expect(page.getByText("Dijawab 0 dari 16 kejadian")).toBeVisible();
  await expect(page.getByText("Langkah 1 tepat: 0")).toBeVisible();
  await expect(page.getByText("Belum ada kejadian yang kamu jawab di latihan ini.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Belum kamu jawab (16)" })).toBeVisible();
  await expect(page.locator(".js-rekap-belum-daftar li")).toHaveCount(16);
  await expect(page.getByText("Peringkat", { exact: false })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Refleksi" })).toBeAttached();
  await fotoSemua(page, "rekap-latihan-kosong", [HP[1], LAPTOP[0]]);
  // Latihan lagi: layar masuk dengan pilihan sebelumnya (P-72, D-6), lalu Kembali ke beranda (P-T28).
  await page.getByRole("button", { name: "Latihan lagi" }).tap();
  await expect(page.getByRole("radio", { name: "Avatar 3" })).toHaveAttribute("aria-checked", "true");
  await expect(page.getByRole("radio", { name: "5 menit" })).toHaveAttribute("aria-checked", "true");
  await page.locator(".js-kaki-identitas").getByRole("button", { name: "Kembali" }).tap();
  await expect(page.getByRole("heading", { name: "Jejak Setara", level: 1 })).toBeVisible();
  // "Punya kode dari guru?" membuka layar kode latihan; galat format tanpa server.
  await tekan(page, true, "Mulai latihan");
  await tekan(page, true, "Punya kode dari guru?");
  await expect(page.getByLabel("Kode latihan")).toBeVisible();
  await page.getByLabel("Kode latihan").fill("abc");
  await tekan(page, true, "Lanjut");
  await expect(page.locator(".js-galat")).toHaveText("! Kode latihan berisi 6 huruf atau angka.");
  await page.getByLabel("Kode latihan").fill("zzzzzz");
  await tekan(page, true, "Lanjut");
  await expect(page.locator(".js-galat")).toHaveText("! Kode latihan tidak ditemukan atau sudah tidak berlaku. Tanyakan kepada gurumu.");
  await fotoSemua(page, "kode-latihan", [HP[2], LAPTOP[0]]);
  // AC-20 (dilonggarkan Tambahan T-1): gulir layar masuk latihan paling banyak 16 px lebih banyak daripada layar identitas
  // ruang kelas di ukuran yang sama. Pembanding diukur di server ini dengan ruang uji sungguhan.
  const r = await fetch(`${ASAL}/api/ruang`, {
    method: "POST",
    headers: tajuk(cookieAdmin),
    body: JSON.stringify({ labelKelas: "Pembanding", paketId: PAKET_INTI, durasiMenit: 15, batasPemain: 40, batasTerlambatMenit: 5, modeNomorAbsen: false, uji: true }),
  });
  expect(r.status).toBe(201);
  const ruang = ((await r.json()) as { ruang: { id: string; kode: string } }).ruang;
  await page.goto(`/?kode=${ruang.kode}`);
  await expect(page.getByRole("heading", { name: "Pilih nama dan avatar" })).toBeVisible({ timeout: 20_000 });
  const identitas: Record<string, { tegak: number; datar: number }> = {};
  for (const u of HP) {
    await page.setViewportSize({ width: u.width, height: u.height });
    await page.waitForTimeout(250);
    identitas[u.nama] = await gulir(page);
    expect(ukuran[u.nama].tegak, `gulir ${u.nama}: latihan ${ukuran[u.nama].tegak}, identitas ${identitas[u.nama].tegak}`).toBeLessThanOrEqual(Math.max(0, identitas[u.nama].tegak) + 16);
  }
  console.log(`AC-20 gulir tegak (px) masuk latihan ${JSON.stringify(Object.fromEntries(HP.map((u) => [u.nama, ukuran[u.nama].tegak])))}; identitas ${JSON.stringify(Object.fromEntries(HP.map((u) => [u.nama, identitas[u.nama].tegak])))}`);
  await fetch(`${ASAL}/api/ruang/${ruang.id}/kelola`, { method: "POST", headers: tajuk(cookieAdmin), body: JSON.stringify({ aksi: "tutup" }) });
  expect(catatan.filter((c) => !/404/.test(c))).toEqual([]);
  await ctx.close();
});

test("laptop: ?latihan= kode, papan ketik saja, P membuka peta, J menjeda, jawab satu kejadian, rekap dengan kartu dampak, Selesai (AC-17, AC-19, AC-21, AC-22)", async ({ browser }) => {
  test.setTimeout(180_000);
  // Kode latihan dari API konsol (admin).
  const k = await fetch(`${ASAL}/api/latihan`, { method: "POST", headers: tajuk(cookieAdmin), body: JSON.stringify({ label: "IX B, latihan minggu ini", paketId: PAKET_INTI, masaHari: 7, batasHarian: 60 }) });
  expect(k.status).toBe(201);
  const kode = ((await k.json()) as { latihan: { kode: string } }).latihan.kode;
  const { ctx, page, catatan } = await konteks(browser, { width: 1280, height: 720 }, false);
  await page.goto(`/?latihan=${kode.toLowerCase()}`);
  // P-62: langsung ke layar masuk, dan parameter hilang dari alamat.
  await expect(page.getByRole("heading", { name: "Latihan sendiri", level: 1 })).toBeVisible();
  await expect(page).toHaveURL(`${ASAL}/`);
  await expect(page.getByText("Dari gurumu: IX B, latihan minggu ini")).toBeVisible();
  await expect(page.getByRole("button", { name: "Punya kode dari guru?" })).toHaveCount(0);
  // Papan ketik saja: Tab ke kelompok lama latihan, panah ke 10 menit, Tab ke avatar, panah, lalu Mulai.
  await page.getByRole("radio", { name: "5 menit" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "10 menit" })).toHaveAttribute("aria-checked", "true");
  await page.keyboard.press("Tab");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "Avatar 2" })).toHaveAttribute("aria-checked", "true");
  const mulaiJawab = page.waitForResponse((r) => r.url().endsWith(`/api/publik/latihan/${kode}/mulai`));
  await page.locator(".js-kaki-identitas").getByRole("button", { name: "Mulai latihan" }).focus();
  await page.keyboard.press("Enter");
  const { sesiId } = (await (await mulaiJawab).json()) as { sesiId: string };
  await expect(dunia(page)).toHaveAttribute("data-status", "main", { timeout: 15_000 });
  // P tetap membuka peta besar seperti di mode kompetitif, tanpa menjeda (Temuan Build JS-28b).
  await page.locator("canvas.js-kanvas-dunia").focus();
  await page.keyboard.press("KeyP");
  await expect(page.getByRole("dialog", { name: "Peta kampung" })).toBeVisible();
  await expect(page.getByRole("dialog", { name: "Latihan dijeda" })).toHaveCount(0);
  await page.keyboard.press("KeyJ"); // J tidak menjeda selama peta besar terbuka.
  await expect(page.getByRole("dialog", { name: "Latihan dijeda" })).toHaveCount(0);
  await page.keyboard.press("KeyP");
  await expect(page.getByRole("dialog", { name: "Peta kampung" })).toHaveCount(0);
  await expect(dunia(page)).toHaveAttribute("data-status", "main");
  // J menjeda dari dunia (P-67, dengan J menggantikan P); Tab berputar di lapisan; Enter melanjutkan.
  await page.locator("canvas.js-kanvas-dunia").focus();
  await page.keyboard.press("KeyJ");
  const jeda = page.getByRole("dialog", { name: "Latihan dijeda" });
  await expect(jeda).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(jeda.getByRole("button", { name: "Akhiri latihan" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(jeda.getByRole("button", { name: "Lanjutkan" })).toBeFocused();
  await fotoSemua(page, "jeda-latihan", LAPTOP);
  await page.keyboard.press("Enter");
  await expect(dunia(page)).toHaveAttribute("data-status", "main");
  // Jawab K-13 lewat papan ketik (kait uji lokal memindahkan pemain ke dekat titiknya).
  const daftar = (await (await fetch(`${ASAL}/api/uji/latihan/${sesiId}/kejadian`)).json()) as { kejadian: { kejadianId: string; titik: { x: number; y: number }[] }[] };
  const t = daftar.kejadian.find((x) => x.kejadianId === "K-13")!.titik[0];
  expect((await fetch(`${ASAL}/api/uji/latihan/${sesiId}/pindahkan`, { method: "POST", body: JSON.stringify({ nama: "Kamu", x: t.x, y: t.y + 1 }) })).status).toBe(200);
  await expect(page.locator("canvas.js-kanvas-dunia")).toHaveAttribute("data-jangkauan", "K-13", { timeout: 8000 });
  await page.locator("canvas.js-kanvas-dunia").focus();
  await page.keyboard.press("KeyE");
  const dialog = page.getByRole("dialog").filter({ has: page.locator("#js-dialog-judul") });
  await expect(dialog).toBeVisible();
  const nomor = async (teks: string) => (await page.locator('.js-dialog [data-pilihan="ya"] .js-teks-pilihan').allTextContents()).indexOf(teks) + 1;
  await page.waitForTimeout(700);
  await page.keyboard.press(String(await nomor(isi("K-13").langkah1.opsi.find((o) => o.benar)!.teks)));
  await page.keyboard.press("Enter");
  await expect(page.locator(".js-pita-umpan")).toContainText("Tepat");
  await page.waitForTimeout(700);
  await page.keyboard.press("Enter");
  await page.waitForTimeout(700);
  const tepat = isi("K-13").langkah2.opsi.find((o) => o.tingkat === "tepat")!;
  await page.keyboard.press(String(await nomor(tepat.teks)));
  await page.keyboard.press("Enter");
  await expect(page.locator(".js-kartu")).toHaveAttribute("data-tingkat", "tepat");
  await expect(page.locator(".js-skor")).toHaveAttribute("aria-label", "Skor 100");
  await page.waitForTimeout(700);
  await page.keyboard.press("Enter"); // Lanjut menjelajah
  await expect(dialog).toHaveCount(0);
  // Esc membuka Menu; Akhiri latihan; konfirmasi dengan papan ketik.
  await page.keyboard.press("Escape");
  const menu = page.getByRole("dialog", { name: "Pengaturan" });
  await expect(menu.getByRole("button", { name: /^Jeda latihan/ })).toHaveAttribute("aria-keyshortcuts", "J");
  await expect(menu.locator(".js-tanda-tombol")).toHaveText("J");
  await menu.getByRole("button", { name: "Akhiri latihan" }).focus();
  await page.keyboard.press("Enter");
  const akhiri = page.getByRole("dialog", { name: "Akhiri latihan?" });
  await page.keyboard.press("Escape");
  await expect(akhiri).toHaveCount(0);
  await expect(menu).toBeVisible();
  await menu.getByRole("button", { name: "Akhiri latihan" }).click();
  await page.getByRole("dialog", { name: "Akhiri latihan?" }).getByRole("button", { name: "Akhiri latihan" }).click();
  // Rekap dengan kartu dampak (P-71).
  await expect(page.getByRole("heading", { name: "Latihan selesai", level: 1 })).toBeVisible({ timeout: 10_000 });
  await expect(page.getByText("Skormu 100")).toBeVisible();
  await expect(page.getByText("Dijawab 1 dari 16 kejadian")).toBeVisible();
  await expect(page.getByText("Langkah 1 tepat: 1")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Pembahasan kejadian yang kamu jawab (1)" })).toBeVisible();
  const butir = page.locator(".js-rekap-butir");
  await expect(butir.getByText("Yang terjadi", { exact: true })).toBeVisible();
  await expect(butir.getByText("Hak yang terdampak", { exact: true })).toBeVisible();
  await expect(butir.getByText("Kewajiban terkait", { exact: true })).toBeVisible();
  await expect(butir).toContainText(isi("K-13").kartu.hak);
  await expect(page.getByRole("heading", { name: "Belum kamu jawab (15)" })).toBeVisible();
  await fotoSemua(page, "rekap-latihan", [HP[0], ...LAPTOP]);
  await page.screenshot({ path: `${FOTO}/rekap-latihan-penuh-1280x720.png`, fullPage: true });
  // Sesudah sesi ditutup, rekap tetap tampil dengan pita mist (P-74).
  expect((await fetch(`${ASAL}/api/uji/latihan/${sesiId}/tutup`, { method: "POST" })).status).toBe(200);
  await expect(page.getByText("Latihan sudah berakhir. Rekapmu tetap tampil sampai halaman ini ditutup.")).toBeVisible({ timeout: 10_000 });
  // Privasi (AC-22): hanya token latihan dan pengaturan di sessionStorage; localStorage tidak dipakai.
  const simpan = await page.evaluate(() => ({ sesi: Object.keys(sessionStorage).sort(), lokal: localStorage.length }));
  expect(simpan.lokal).toBe(0);
  for (const kunci of simpan.sesi) expect(kunci).toMatch(/^jejak:(token:latihan:[0-9a-f-]{36}|pengaturan)$/);
  // Selesai → beranda dengan fokus di Mulai latihan.
  await page.getByRole("button", { name: "Selesai" }).click();
  await expect(page.getByRole("button", { name: "Mulai latihan" })).toBeFocused();
  expect(catatan).toEqual([]);
  await ctx.close();
});

test("galat latihan tanpa kode: mati, penuh, dan layar berakhir; kotak konsol admin (AC-29, AC-31)", async ({ browser }) => {
  test.setTimeout(150_000);
  const { ctx, page } = await konteks(browser, { width: 731, height: 411 }, true);
  // LATIHAN_UMUM_PENUH dari server ditiru di jalur mulai, agar batas lingkungan uji lain tidak tersentuh.
  await page.route("**/api/publik/latihan/umum/mulai", (r) =>
    r.fulfill({ status: 503, json: { galat: { kode: "LATIHAN_UMUM_PENUH", pesan: "Latihan tanpa kode sudah penuh hari ini." } } }),
  );
  await page.goto("/");
  await tekan(page, true, "Mulai latihan");
  await page.getByRole("radio", { name: "Avatar 1" }).tap();
  await page.locator(".js-kaki-identitas").getByRole("button", { name: "Mulai latihan" }).tap();
  await expect(page.locator(".js-galat")).toHaveText("! Latihan tanpa kode sudah penuh hari ini. Coba lagi besok, atau pakai kode latihan dari gurumu.");
  await expect(page.getByRole("radio", { name: "Avatar 1" })).toHaveAttribute("aria-checked", "true");
  await expect(page.getByRole("button", { name: "Punya kode dari guru?" })).toBeVisible();
  await page.screenshot({ path: `${FOTO}/masuk-latihan-penuh-731x411.png` });
  await page.unroute("**/api/publik/latihan/umum/mulai");
  // Mati: layar kode latihan dengan pita mist (P-T22).
  expect((await umum(false)).status).toBe(200);
  await page.locator(".js-kaki-identitas").getByRole("button", { name: "Kembali" }).tap();
  await tekan(page, true, "Mulai latihan");
  await expect(page.locator(".js-pita-info")).toHaveText("Latihan tanpa kode sedang tidak tersedia. Pakai kode latihan dari gurumu.");
  await expect(page.getByLabel("Kode latihan")).toBeVisible();
  await page.screenshot({ path: `${FOTO}/kode-latihan-umum-mati-731x411.png` });
  expect((await umum(true)).status).toBe(200);
  // Sesi berakhir sebelum rekap: layar "Latihan sudah berakhir" (P-74).
  await page.getByRole("button", { name: "Kembali" }).tap();
  await tekan(page, true, "Mulai latihan");
  await page.getByRole("radio", { name: "Avatar 4" }).tap();
  const mulaiJawab = page.waitForResponse((r) => r.url().endsWith("/api/publik/latihan/umum/mulai"));
  await page.locator(".js-kaki-identitas").getByRole("button", { name: "Mulai latihan" }).tap();
  const { sesiId } = (await (await mulaiJawab).json()) as { sesiId: string };
  await expect(dunia(page)).toHaveAttribute("data-status", "main", { timeout: 15_000 });
  expect((await fetch(`${ASAL}/api/uji/latihan/${sesiId}/tutup`, { method: "POST" })).status).toBe(200);
  // Kait menutup ruang tanpa `selesai`, jadi sesi berakhir sebelum rekap: layar berakhir, lalu Kembali ke beranda (P-74, P-T28).
  await expect(page.getByRole("heading", { name: "Latihan sudah berakhir", level: 1 })).toBeVisible({ timeout: 10_000 });
  await page.screenshot({ path: `${FOTO}/latihan-berakhir-731x411.png` });
  await page.getByRole("button", { name: "Kembali" }).tap();
  await expect(page.getByRole("heading", { name: "Jejak Setara", level: 1 })).toBeVisible();
  await ctx.close();

  // Konsol admin: kotak latihan tanpa kode dengan hitungan, ganti paket, dan matikan dengan konfirmasi (P-T19).
  const kc = await browser.newContext({ baseURL: ASAL, viewport: { width: 1280, height: 720 } });
  const a = await kc.newPage();
  await a.goto("/admin/");
  await a.getByLabel("Email", { exact: true }).fill("admin-latihan-b@sekolah.sch.id");
  await a.getByLabel("Sandi", { exact: true }).fill("kalimat sandi admin latihan b");
  await a.getByRole("button", { name: "Masuk", exact: true }).click();
  await expect(a.getByRole("heading", { name: "Dasbor" })).toBeVisible();
  await a.goto("/admin/#/latihan");
  const kotak = a.getByRole("region", { name: "Latihan tanpa kode" });
  await expect(kotak.getByText("Nyala", { exact: true })).toBeVisible();
  await expect(kotak).toContainText("Hari ini: ");
  await expect(kotak).toContainText("sesi tanpa kode. Serentak paling banyak 1.000.");
  await expect(kotak.getByRole("button", { name: "Simpan paket" })).toHaveAttribute("aria-disabled", "true");
  await a.screenshot({ path: `${FOTO}/konsol-latihan-umum-1280x720.png`, fullPage: true });
  await kotak.getByRole("button", { name: "Matikan" }).click();
  const konfirmasi = a.getByRole("dialog", { name: "Matikan latihan tanpa kode?" });
  await expect(konfirmasi.getByRole("button", { name: "Batal" })).toBeFocused();
  await konfirmasi.getByRole("button", { name: "Matikan" }).click();
  await expect(a.getByText("Latihan tanpa kode dimatikan.")).toBeVisible();
  await expect(kotak.getByText("Mati", { exact: true })).toBeVisible();
  await kotak.getByRole("button", { name: "Nyalakan" }).click();
  await expect(a.getByText("Latihan tanpa kode dinyalakan.")).toBeVisible();
  await kc.close();
});
