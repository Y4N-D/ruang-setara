// Uji ujung ke ujung halaman Latihan konsol (spesifikasi JS-28, P-50 sampai P-58; AC-13, AC-20, AC-21 untuk konsol).
// Guru membuat kode, menyalin tautan (berhasil dan gagal), membuka QR, lalu dua bot menjalankan sesi latihan lewat API
// dan WebSocket; tabel menampilkan hitungan hari ini dan 7 hari. Guru mencabut kode, dan admin melihat kolom Guru dan
// ringkasan 30 hari. Memakai server lokal sendiri (port 4311) dengan D1 sekali pakai tempat paket inti dibuat siap untuk
// ruang biasa, sehingga uji lain tidak terpengaruh. Tangkapan layar di docs/jejak-setara/tests/JS-28a/.
import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { expect, test, type Browser, type Page } from "@playwright/test";
import { PROTOKOL_VERSI } from "../../app/jejak-setara/inti/versi";

const PORT = 4311;
const ASAL = `http://127.0.0.1:${PORT}`;
const KEADAAN = "test-results-jejak/keadaan-4311";
const KUNCI_ADMIN = "lokal-kunci-admin-bukan-rahasia";
const PAKET_INTI = "9880c4d5-8294-51c9-971a-e95531a2e039";
const FOTO = "docs/jejak-setara/tests/JS-28a";
const V = PROTOKOL_VERSI;
const tidur = (ms: number) => new Promise((r) => setTimeout(r, ms));
let server: ChildProcess | null = null;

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
  // Data uji sekali pakai di D1 lokal ini saja: paket inti siap untuk ruang biasa (P-3).
  d1(
    "INSERT INTO kejadian_versi (id, kejadian_id, nomor, isi_json, jenis, dibuat_pada) SELECT 'terbit-' || kejadian_id, kejadian_id, 1, isi_json, 'terbit', 1 " +
      "FROM kejadian_versi WHERE jenis = 'kerja'; UPDATE kejadian SET status = 'terbit', versi_terbit_id = 'terbit-' || id; UPDATE rujukan SET status = 'terverifikasi';",
  );
});

test.afterAll(async () => {
  server?.kill("SIGTERM");
  await tidur(500);
});

const cookieDari = (j: Response) => (j.headers.get("set-cookie") ?? "").split(";")[0];
const tajuk = (cookie = "") => ({ "X-Jejak": "1", Origin: ASAL, "Content-Type": "application/json", "CF-Connecting-IP": "10.55.0.1", ...(cookie ? { Cookie: cookie } : {}) });

/** Admin awal lewat API, lalu akun guru dengan sandi sementara. */
async function siapkanAkun(): Promise<{ admin: { email: string; sandi: string }; guru: { email: string; sandi: string } }> {
  const admin = { email: "admin-latihan@sekolah.sch.id", sandi: "sandi sementara admin" };
  const awal = await fetch(`${ASAL}/api/admin-awal`, { method: "POST", headers: { ...tajuk(), "X-Jejak-Kunci-Admin": KUNCI_ADMIN }, body: JSON.stringify({ ...admin, namaTampilan: "Admin sekolah" }) });
  expect(awal.status).toBe(200);
  const m = await fetch(`${ASAL}/api/masuk`, { method: "POST", headers: tajuk(), body: JSON.stringify(admin) });
  const g = await fetch(`${ASAL}/api/sandi`, { method: "POST", headers: tajuk(cookieDari(m)), body: JSON.stringify({ sandiBaru: "kalimat sandi admin latihan" }) });
  const c = cookieDari(g);
  const akun = await fetch(`${ASAL}/api/akun`, { method: "POST", headers: tajuk(c), body: JSON.stringify({ email: "sari@sekolah.sch.id", namaTampilan: "Bu Sari", peran: "guru", peninjau: false }) });
  expect(akun.status).toBe(201);
  const { sandiSementara } = (await akun.json()) as { sandiSementara: string };
  return { admin: { email: admin.email, sandi: "kalimat sandi admin latihan" }, guru: { email: "sari@sekolah.sch.id", sandi: sandiSementara } };
}

async function masuk(browser: Browser, email: string, sandi: string, sandiBaru: string | null, ukuran = { width: 1280, height: 720 }): Promise<Page> {
  const ctx = await browser.newContext({ baseURL: ASAL, viewport: ukuran, timezoneId: "Asia/Makassar", permissions: ["clipboard-read", "clipboard-write"] });
  const page = await ctx.newPage();
  await page.goto("/admin/");
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Sandi", { exact: true }).fill(sandi);
  await page.getByRole("button", { name: "Masuk", exact: true }).click();
  if (sandiBaru) {
    await page.getByLabel("Sandi baru", { exact: true }).fill(sandiBaru);
    await page.getByLabel("Ulangi sandi baru", { exact: true }).fill(sandiBaru);
    await page.getByRole("button", { name: "Simpan sandi" }).click();
  }
  await expect(page.getByRole("heading", { name: "Dasbor" })).toBeVisible();
  return page;
}

/** Satu sesi latihan bot: mulai, halo, main, akhiri, lalu ditutup lewat kait uji lokal. */
async function sesiBot(kode: string, avatar: number): Promise<void> {
  const j = await fetch(`${ASAL}/api/publik/latihan/${kode}/mulai`, { method: "POST", headers: { Origin: ASAL, "Content-Type": "application/json" }, body: JSON.stringify({ durasiMenit: 5, avatar }) });
  expect(j.status).toBe(201);
  const { sesiId } = (await j.json()) as { sesiId: string };
  const ws = new WebSocket(`ws://127.0.0.1:${PORT}/ws/latihan/${sesiId}?tambahan=3`, { headers: { Origin: ASAL } } as unknown as string[]);
  const pesan: Record<string, unknown>[] = [];
  ws.onmessage = (e) => pesan.push(JSON.parse(String(e.data)) as Record<string, unknown>);
  await new Promise<void>((ok) => (ws.onopen = () => ok()));
  ws.send(JSON.stringify({ v: V, t: "halo", peran: "pemain" }));
  await expect.poll(() => pesan.some((p) => p.t === "status_ruang" && p.status === "main"), { timeout: 10_000 }).toBe(true);
  ws.send(JSON.stringify({ v: V, t: "latihan", aksi: "akhiri" }));
  await expect.poll(() => pesan.some((p) => p.t === "selesai"), { timeout: 5000 }).toBe(true);
  expect((await fetch(`${ASAL}/api/uji/latihan/${sesiId}/tutup`, { method: "POST" })).status).toBe(200);
  await expect.poll(() => d1(`SELECT pemakaian_json FROM latihan_sesi WHERE id = '${sesiId}'`)[0]?.pemakaian_json ?? null, { timeout: 15_000 }).not.toBeNull();
  ws.close();
}

/** Tidak ada gulir mendatar di halaman konsol. */
async function tanpaGulirMendatar(page: Page): Promise<void> {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
}

test("halaman Latihan: buat kode, salin tautan, QR, hitungan dua sesi, cabut, dan tampilan admin (AC-13)", async ({ browser }) => {
  test.setTimeout(240_000);
  const akun = await siapkanAkun();
  const g = await masuk(browser, akun.guru.email, akun.guru.sandi, "kalimat sandi guru latihan");

  // Menu Latihan sesudah Ruang (P-50); halaman kosong (P-51).
  const menu = g.getByRole("navigation", { name: "Menu konsol" }).first();
  const butir = await menu.getByRole("link").allTextContents();
  expect(butir.indexOf("Latihan")).toBe(butir.indexOf("Ruang") + 1);
  await menu.getByRole("link", { name: "Latihan" }).click();
  await expect(g.getByRole("heading", { name: "Latihan sendiri", level: 1 })).toBeVisible();
  await expect(g).toHaveURL(/#\/latihan$/);
  await expect(g.getByText("Bagikan kode atau tautan latihan kepada siswa", { exact: false })).toBeVisible();
  await expect(g.getByText("Belum ada kode latihan.")).toBeVisible();
  // T-1 (P-T19, AC-31): guru hanya melihat satu baris keadaan latihan tanpa kode, tanpa tombol.
  await expect(g.locator(".js-latihan-umum-guru")).toHaveText("Latihan tanpa kode sedang mati.");
  await expect(g.getByRole("button", { name: "Nyalakan" })).toHaveCount(0);
  await g.screenshot({ path: `${FOTO}/konsol-latihan-kosong-1280x720.png` });

  // Dialog kode baru (P-52): galat isian, penghitung, paket, Berlaku 7 terpilih.
  await g.getByRole("button", { name: "Kode latihan baru" }).click();
  const dialog = g.getByRole("dialog", { name: "Kode latihan baru" });
  await expect(dialog.getByRole("button", { name: "7 hari" })).toHaveAttribute("aria-pressed", "true");
  await expect(dialog.getByLabel("Batas sesi per hari", { exact: true })).toHaveValue("60");
  await expect(dialog.getByLabel("Paket", { exact: true })).toHaveValue(PAKET_INTI);
  await expect(dialog.getByText("0/40")).toBeVisible();
  await dialog.getByLabel("Batas sesi per hari", { exact: true }).fill("5");
  await dialog.getByRole("button", { name: "Buat kode" }).click();
  await expect(dialog.getByText("Label harus 1 sampai 40 karakter.")).toBeVisible();
  await expect(dialog.getByText("Batas sesi per hari harus 10 sampai 200.")).toBeVisible();
  await dialog.getByLabel("Label", { exact: true }).fill("IX B, latihan minggu ini");
  await expect(dialog.getByText("24/40")).toBeVisible();
  await dialog.getByLabel("Batas sesi per hari", { exact: true }).fill("60");
  await dialog.getByRole("button", { name: "3 hari" }).click();
  await g.screenshot({ path: `${FOTO}/konsol-latihan-dialog-1280x720.png` });
  await dialog.getByRole("button", { name: "Buat kode" }).click();
  await expect(dialog).toBeHidden();
  const pita = g.getByText(/^Kode latihan [A-Z0-9]{6} dibuat\.$/);
  await expect(pita).toBeVisible();
  const kode = /Kode latihan ([A-Z0-9]{6})/.exec((await pita.textContent()) ?? "")?.[1] ?? "";
  expect(kode).toMatch(/^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/);
  const baris = g.getByRole("row").filter({ hasText: kode });
  await expect(baris).toContainText("IX B, latihan minggu ini");
  await expect(baris).toContainText("Paket inti 16");
  await expect(baris).toContainText("0 dari 60 sesi");
  await expect(baris).toContainText("0 dimulai, 0 selesai");
  await expect(baris).toContainText("Aktif");
  await expect(g.getByRole("columnheader", { name: "Guru" })).toHaveCount(0);

  // Salin tautan (P-53).
  await baris.getByRole("button", { name: "Salin tautan" }).click();
  await expect(g.getByText("Tautan disalin.")).toBeVisible();
  expect(await g.evaluate(() => navigator.clipboard.readText())).toBe(`${ASAL}/?latihan=${kode}`);
  await g.evaluate(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error("ditolak"));
  });
  await baris.getByRole("button", { name: "Salin tautan" }).click();
  const kotak = g.getByLabel("Tautan belum tersalin. Salin dari kotak ini.");
  await expect(kotak).toHaveValue(`${ASAL}/?latihan=${kode}`);
  await expect(kotak).toBeFocused();
  expect(await kotak.evaluate((el: HTMLInputElement) => (el.selectionEnd ?? 0) - (el.selectionStart ?? 0))).toBe(`${ASAL}/?latihan=${kode}`.length);

  // QR (P-54): dialog dengan gambar QR, kode besar, tautan, dan Tutup; fokus kembali ke tombol pembuka.
  const tombolQr = baris.getByRole("button", { name: "Tampilkan QR" });
  await tombolQr.click();
  const qr = g.getByRole("dialog", { name: `Kode latihan ${kode}` });
  await expect(qr.getByRole("img", { name: `Kode latihan ${kode}` })).toBeVisible();
  await expect(qr.getByText(`${ASAL}/?latihan=${kode}`)).toBeVisible();
  await expect(qr.getByText("Pindai untuk membuka latihan", { exact: false })).toBeVisible();
  await g.screenshot({ path: `${FOTO}/konsol-latihan-qr-1280x720.png` });
  await g.keyboard.press("Escape");
  await expect(qr).toBeHidden();
  await expect(tombolQr).toBeFocused();

  // Dua sesi bot (P-10): hitungan hari ini dan 7 hari terakhir.
  await sesiBot(kode, 1);
  await sesiBot(kode, 2);
  await g.reload();
  await expect(g.getByRole("row").filter({ hasText: kode })).toContainText("2 dari 60 sesi");
  await expect(g.getByRole("row").filter({ hasText: kode })).toContainText("2 dimulai, 2 selesai");
  await g.screenshot({ path: `${FOTO}/konsol-latihan-1280x720.png` });
  await g.setViewportSize({ width: 360, height: 640 });
  await tanpaGulirMendatar(g);
  await g.screenshot({ path: `${FOTO}/konsol-latihan-360x640.png`, fullPage: true });
  await g.setViewportSize({ width: 1280, height: 720 });

  // Cabut (P-55): dialog, pita, status Dicabut, dan aksi hilang.
  const barisLagi = g.getByRole("row").filter({ hasText: kode });
  await barisLagi.getByRole("button", { name: "Cabut" }).click();
  const cabut = g.getByRole("dialog", { name: `Cabut kode ${kode}?` });
  await expect(cabut.getByText("Siswa tidak bisa memulai latihan baru dengan kode ini.", { exact: false })).toBeVisible();
  await expect(cabut.getByRole("button", { name: "Batal" })).toBeFocused();
  await g.screenshot({ path: `${FOTO}/konsol-latihan-cabut-1280x720.png` });
  await cabut.getByRole("button", { name: "Cabut kode" }).click();
  await expect(g.getByText(`Kode latihan ${kode} dicabut.`)).toBeVisible();
  await expect(barisLagi).toContainText("Dicabut");
  await expect(barisLagi.getByRole("button")).toHaveCount(0);
  expect((await fetch(`${ASAL}/api/publik/latihan/${kode}`)).status).toBe(404);

  // Admin: kolom Guru dan ringkasan 30 hari (P-56).
  const a = await masuk(browser, akun.admin.email, akun.admin.sandi, null);
  await a.goto("/admin/#/latihan");
  // T-1 (P-T19, AC-31): kotak latihan tanpa kode, mati, dengan paket siap terpilih; menyalakan lalu guru melihat paketnya.
  const umum = a.getByRole("region", { name: "Latihan tanpa kode" });
  await expect(umum.getByText("Mati", { exact: true })).toBeVisible();
  await expect(umum.getByLabel("Paket", { exact: true })).toHaveValue(PAKET_INTI);
  await umum.getByRole("button", { name: "Nyalakan" }).click();
  await expect(a.getByText("Latihan tanpa kode dinyalakan.")).toBeVisible();
  await g.reload();
  await expect(g.locator(".js-latihan-umum-guru")).toHaveText("Latihan tanpa kode sedang nyala dengan paket Paket inti 16.");
  await expect(a.getByRole("columnheader", { name: "Guru" })).toBeVisible();
  await expect(a.getByRole("row").filter({ hasText: kode })).toContainText("Bu Sari");
  const ringkasan = a.getByRole("region", { name: "Pemakaian latihan 30 hari" });
  await expect(ringkasan).toContainText("2 sesi");
  await expect(ringkasan).toContainText("Perkiraan permintaan Durable Object:");
  await expect(ringkasan).toContainText("GB-detik");
  await expect(ringkasan).toContainText("Hari ini: 2 dari 1.000 sesi untuk seluruh lingkungan.");
  await a.screenshot({ path: `${FOTO}/konsol-latihan-admin-1280x720.png`, fullPage: true });
  await a.setViewportSize({ width: 1024, height: 768 });
  await tanpaGulirMendatar(a);
  await a.screenshot({ path: `${FOTO}/konsol-latihan-admin-1024x768.png`, fullPage: true });
  // Peramban dipakai bersama uji berikutnya, jadi kedua konteks ditutup.
  await g.context().close();
  await a.context().close();
});
