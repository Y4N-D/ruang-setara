// Rute latihan sendiri (spesifikasi JS-28, P-2 sampai P-19): kode latihan dari konsol (`latihan.kelola`), pemeriksaan
// dan mulai untuk siswa, serta sambungan WebSocket ke Durable Object sesi latihan. Tidak ada nama, skor, jawaban, alamat
// IP, atau token yang disimpan di D1 (KT-21).
import { SKILL_URUT } from "../../../../app/jejak-setara/inti/aturan";
import {
  bacaBatasLatihan,
  DURASI_LATIHAN,
  kodeLatihanAcak,
  kodeLatihanSah,
  LATIHAN_AKTIF_BAWAAN,
  LATIHAN_HARIAN_BAWAAN,
  normalkanKodeLatihan,
  periksaLatihanBaru,
  skemaLatihanBaru,
  skemaMulaiLatihan,
  TAMBAHAN_LATIHAN,
  type KodeGalatLatihan,
} from "../../../../app/jejak-setara/inti/latihan";
import type { PengaturanRuang } from "../../../../app/jejak-setara/inti/tipe";
import { TEKS } from "../../../../app/jejak-setara/teks";
import { TEKS_KONSOL } from "../../../../app/jejak-setara/teks-konsol";
import { paketSiapRuangBiasa } from "../db/konten";
import {
  cabutLatihan,
  cariLatihanAktif,
  cariLatihanId,
  cariSesiAktif,
  daftarLatihan,
  hitungBatasSesi,
  keKodeLatihan,
  ringkasanLatihan,
  sisipkanLatihan,
  sisipkanSesi,
  tandaiSesiDitutup,
  type BarisLatihan,
} from "../db/latihan";
import type { Env } from "../env";
import { asalDiizinkan, bolehLewat, jawabGalat, jawabJson, lolosCsrf } from "../keamanan";
import type { DataRuang } from "../ruang/inti-ruang";
import { bacaIsi, belumTersedia, galatAkun, jagaRute, metodeSalah } from "./masuk";
import { galatRuang, muatKejadian, paketAktif, periksaAwalWs, tajukBersih } from "./ruang";

/** P-14: isi permintaan mulai paling banyak 200 byte. */
export const ISI_MULAI_MAKS = 200;

type GalatLatihanPemain = Exclude<KodeGalatLatihan, "LATIHAN_TERLALU_BANYAK">;
type GalatLatihanKonsol = keyof typeof TEKS_KONSOL.latihan.galat;

const galatPemain = (kode: GalatLatihanPemain, status: number) => jawabGalat(kode, TEKS.latihan.galat[kode], status);
const galatKonsol = (kode: GalatLatihanKonsol, status: number) => jawabGalat(kode, TEKS_KONSOL.latihan.galat[kode], status);
const terlaluSering = () => jawabGalat("TERLALU_SERING", TEKS.api.TERLALU_SERING, 429);

export const batasHarianLingkungan = (env: Env) => bacaBatasLatihan(env.LATIHAN_HARIAN_MAKS, LATIHAN_HARIAN_BAWAAN);
export const batasAktifLingkungan = (env: Env) => bacaBatasLatihan(env.LATIHAN_AKTIF_MAKS, LATIHAN_AKTIF_BAWAAN);

export function jalurLatihan(jalur: string): boolean {
  return jalur === "/api/latihan" || jalur.startsWith("/api/latihan/") || jalur.startsWith("/api/publik/latihan/") || jalur.startsWith("/api/uji/latihan/");
}

export async function tanganiApiLatihan(request: Request, env: Env, url: URL): Promise<Response> {
  const jalur = url.pathname;
  // Kait uji lokal sesi latihan (seperti kait ruang JS-10 P-32): untuk uji server dan sim:beban.
  const kait = /^\/api\/uji\/latihan\/([0-9a-f-]{36})\/(statistik|kejadian|putuskan|pindahkan|tutup)$/.exec(jalur);
  if (kait) return env.LINGKUNGAN === "lokal" ? kaitUji(request, env, kait[1], kait[2] as JenisKait) : belumTersedia();
  if (jalur.startsWith("/api/uji/latihan/")) return belumTersedia();
  const publik = /^\/api\/publik\/latihan\/([^/]+)(\/mulai)?$/.exec(jalur);
  if (publik) {
    if (publik[2]) return request.method === "POST" ? mulai(request, env, url, publik[1]) : metodeSalah("POST");
    return request.method === "GET" ? periksa(request, env, publik[1]) : metodeSalah("GET");
  }
  if (jalur === "/api/latihan") {
    if (request.method === "GET") return daftar(request, env);
    if (request.method === "POST") return buat(request, env, url);
    return metodeSalah("GET, POST");
  }
  const cabut = /^\/api\/latihan\/([^/]+)\/cabut$/.exec(jalur);
  if (cabut) return request.method === "POST" ? cabutKode(request, env, url, cabut[1]) : metodeSalah("POST");
  return belumTersedia();
}

// -------------------------------------------------------------------------------------------
// Konsol (P-2 sampai P-11)

async function daftar(request: Request, env: Env): Promise<Response> {
  const sekarang = Date.now();
  const jaga = await jagaRute(request, env, "latihan.kelola", sekarang);
  if (!jaga.ok) return jaga.jawaban;
  const admin = jaga.sesi.akun.peran === "admin";
  const latihan = await daftarLatihan(env.DB, admin ? null : jaga.sesi.akun.id, sekarang);
  // P-11 (D-4): ringkasan pemakaian hanya untuk admin.
  return jawabJson(admin ? { latihan, ringkasan: await ringkasanLatihan(env.DB, sekarang, batasHarianLingkungan(env)) } : { latihan }, 200);
}

/** P-2 sampai P-4. */
async function buat(request: Request, env: Env, url: URL): Promise<Response> {
  if (!lolosCsrf(request, url, env.LINGKUNGAN)) return galatAkun("ASAL_DITOLAK", 403);
  const sekarang = Date.now();
  const jaga = await jagaRute(request, env, "latihan.kelola", sekarang);
  if (!jaga.ok) return jaga.jawaban;
  const isi = await bacaIsi(request, skemaLatihanBaru);
  if (!isi) return galatRuang("ISI_SALAH", 400);
  const label = isi.label.trim();
  const isian = periksaLatihanBaru({ label, batasHarian: isi.batasHarian });
  if (isian.length > 0) return galatRuang("ISI_SALAH", 400, { isian });
  if (!(await paketAktif(env.DB, isi.paketId))) return galatRuang("ISI_SALAH", 400);
  if (!(await paketSiapRuangBiasa(env.DB, isi.paketId))) return galatKonsol("PAKET_BELUM_SIAP", 409);
  const akun = jaga.sesi.akun;
  for (let i = 0; i < 5; i++) {
    const dibuatPada = Date.now();
    const id = crypto.randomUUID();
    const hasil = await sisipkanLatihan(
      env.DB,
      {
        id,
        kode: kodeLatihanAcak((n) => crypto.getRandomValues(new Uint8Array(n))),
        pemilikId: akun.id,
        label,
        paketId: isi.paketId,
        batasHarian: isi.batasHarian,
        dibuatPada,
        berlakuSampai: dibuatPada + isi.masaHari * 86_400_000,
      },
      akun.peran !== "admin",
    );
    if (hasil === "bentrok") continue;
    if (hasil === "penuh") return galatKonsol("LATIHAN_TERLALU_BANYAK", 409);
    const baris = await cariLatihanId(env.DB, id);
    if (!baris) break;
    return jawabJson({ latihan: keKodeLatihan(baris, Date.now(), undefined, akun.peran === "admin") }, 201);
  }
  return galatKonsol("KODE_HABIS", 503);
}

/** P-6. */
async function cabutKode(request: Request, env: Env, url: URL, id: string): Promise<Response> {
  if (!lolosCsrf(request, url, env.LINGKUNGAN)) return galatAkun("ASAL_DITOLAK", 403);
  const sekarang = Date.now();
  const jaga = await jagaRute(request, env, "latihan.kelola", sekarang);
  if (!jaga.ok) return jaga.jawaban;
  const admin = jaga.sesi.akun.peran === "admin";
  const lama = /^[0-9a-f-]{36}$/.test(id) ? await cariLatihanId(env.DB, id) : null;
  if (!lama || (!admin && lama.pemilik_id !== jaga.sesi.akun.id)) return galatKonsol("LATIHAN_TIDAK_ADA", 404);
  await cabutLatihan(env.DB, id, sekarang);
  const baru = (await cariLatihanId(env.DB, id)) ?? lama;
  return jawabJson({ latihan: keKodeLatihan(baru, sekarang, undefined, admin) }, 200);
}

// -------------------------------------------------------------------------------------------
// Siswa (P-13 sampai P-19)

function kodeDariJalur(bagian: string): string | null {
  try {
    const kode = normalkanKodeLatihan(decodeURIComponent(bagian));
    return kodeLatihanSah(kode) ? kode : null;
  } catch {
    return null;
  }
}

type Siap = { ok: true; latihan: BarisLatihan; kejadian: Awaited<ReturnType<typeof muatKejadian>> } | { ok: false; jawaban: Response };

/** P-13 dan P-15: kode aktif, latihan menyala, paket siap, dan sedikitnya satu kejadian yang sah. */
async function siapkan(env: Env, bagian: string, sekarang: number): Promise<Siap> {
  const kode = kodeDariJalur(bagian);
  const latihan = kode ? await cariLatihanAktif(env.DB, kode, sekarang) : null;
  if (!latihan) return { ok: false, jawaban: galatPemain("LATIHAN_TIDAK_ADA", 404) };
  if (batasHarianLingkungan(env) === 0) return { ok: false, jawaban: galatPemain("LATIHAN_MATI", 503) };
  if (!(await paketSiapRuangBiasa(env.DB, latihan.paket_id))) return { ok: false, jawaban: galatPemain("LATIHAN_BELUM_SIAP", 409) };
  const kejadian = await muatKejadian(env.DB, latihan.paket_id, false, 1);
  if (kejadian.length === 0) return { ok: false, jawaban: galatPemain("LATIHAN_BELUM_SIAP", 409) };
  return { ok: true, latihan, kejadian };
}

async function periksa(request: Request, env: Env, bagian: string): Promise<Response> {
  if (!(await bolehLewat(env.BATAS_PUBLIK, request))) return terlaluSering();
  const siap = await siapkan(env, bagian, Date.now());
  if (!siap.ok) return siap.jawaban;
  return jawabJson(
    { ada: true, label: siap.latihan.label, paket: { nama: siap.latihan.nama_paket ?? "", jumlahKejadian: siap.kejadian.length }, durasi: [...DURASI_LATIHAN] },
    200,
  );
}

/** Isi mulai paling banyak 200 byte (P-14); null bila lebih panjang atau tidak sah. */
async function bacaIsiMulai(request: Request) {
  if (Number(request.headers.get("Content-Length") ?? "0") > ISI_MULAI_MAKS) return null;
  let teks: string;
  try {
    teks = await request.text();
  } catch {
    return null;
  }
  if (new TextEncoder().encode(teks).length > ISI_MULAI_MAKS) return null;
  try {
    const hasil = skemaMulaiLatihan.safeParse(JSON.parse(teks));
    return hasil.success ? hasil.data : null;
  } catch {
    return null;
  }
}

/** P-14 sampai P-17. */
async function mulai(request: Request, env: Env, url: URL, bagian: string): Promise<Response> {
  if (!asalDiizinkan(request.headers.get("Origin"), url, env.LINGKUNGAN)) return jawabGalat("ASAL_DITOLAK", TEKS.api.ASAL_DITOLAK, 403);
  if (!(await bolehLewat(env.BATAS_LATIHAN, request))) return terlaluSering();
  const isi = await bacaIsiMulai(request);
  if (!isi) return jawabGalat("PESAN_SALAH", TEKS.api.PESAN_SALAH, 400);
  const sekarang = Date.now();
  const siap = await siapkan(env, bagian, sekarang);
  if (!siap.ok) return siap.jawaban;
  const harianMaks = batasHarianLingkungan(env);
  const aktifMaks = batasAktifLingkungan(env);
  const sesiId = crypto.randomUUID();
  const doId = env.RUANG.newUniqueId();
  const masuk = await sisipkanSesi(env.DB, { id: sesiId, latihanId: siap.latihan.id, doId: doId.toString(), durasiMenit: isi.durasiMenit, dibuatPada: sekarang }, harianMaks, aktifMaks);
  if (!masuk) {
    const h = await hitungBatasSesi(env.DB, siap.latihan.id, sekarang);
    if (h.harian >= harianMaks) return galatPemain("LATIHAN_PENUH", 503);
    if (h.kode >= h.batasKode) return galatPemain("LATIHAN_KODE_PENUH", 429);
    return galatPemain("LATIHAN_SIBUK", 503);
  }
  // P-20: pengaturan tetap latihan; tanpa kode ruang dan tanpa baris `ruang`.
  const pengaturan: PengaturanRuang = {
    durasiMenit: isi.durasiMenit,
    batasPemain: 1,
    batasTerlambatMenit: 0,
    skillAktif: [...SKILL_URUT],
    modeNomorAbsen: false,
    uji: false,
    modeNama: "daftar",
  };
  const data: DataRuang = {
    ruangId: "",
    kode: "",
    pengaturan,
    benih: crypto.getRandomValues(new Uint32Array(1))[0],
    dibuatPada: sekarang,
    latihan: { sesiId, latihanId: siap.latihan.id, judulPaket: (siap.latihan.nama_paket ?? "").slice(0, 40), avatar: isi.avatar },
  };
  try {
    const jawaban = await env.RUANG.get(doId, { locationHint: "apac" }).fetch("https://ruang/inisialisasi", {
      method: "POST",
      body: JSON.stringify({ ...data, kejadian: siap.kejadian }),
    });
    if (!jawaban.ok) throw new Error(`inisialisasi ${jawaban.status}`);
  } catch {
    await tandaiSesiDitutup(env.DB, sesiId, Date.now());
    return galatPemain("LATIHAN_GAGAL", 503);
  }
  return jawabJson({ sesiId, tambahan: TAMBAHAN_LATIHAN }, 201);
}

type JenisKait = "statistik" | "kejadian" | "putuskan" | "pindahkan" | "tutup";

/** Kait uji lokal: statistik dan titik kejadian sesi, putus semua sambungan, pindahkan pemain, dan tutup sekarang. */
async function kaitUji(request: Request, env: Env, sesiId: string, jenis: JenisKait): Promise<Response> {
  const sesi = await env.DB.prepare("SELECT do_id FROM latihan_sesi WHERE id = ?1").bind(sesiId).first<{ do_id: string }>();
  if (!sesi) return galatPemain("LATIHAN_BERAKHIR", 404);
  const stub = env.RUANG.get(env.RUANG.idFromString(sesi.do_id));
  if (jenis === "statistik" || jenis === "kejadian") return request.method === "GET" ? stub.fetch(`https://ruang/${jenis}`) : metodeSalah("GET");
  if (request.method !== "POST") return metodeSalah("POST");
  if (jenis === "tutup") return stub.fetch("https://ruang/tutup-uji", { method: "POST" });
  if (jenis === "putuskan") return stub.fetch("https://ruang/putuskan", { method: "POST" });
  return stub.fetch("https://ruang/pindahkan", { method: "POST", body: await request.text() });
}

/** P-19: sambungan pemain ke sesi latihan yang belum ditutup. */
export async function tanganiWsLatihan(request: Request, env: Env, url: URL): Promise<Response> {
  const tolak = await periksaAwalWs(request, env, url);
  if (tolak) return tolak;
  const id = url.pathname.slice("/ws/latihan/".length);
  const sesi = /^[0-9a-f-]{36}$/.test(id) ? await cariSesiAktif(env.DB, id) : null;
  if (!sesi) return galatPemain("LATIHAN_BERAKHIR", 404);
  const tajuk = tajukBersih(request);
  tajuk.set("X-Jejak-Peran", "pemain");
  return env.RUANG.get(env.RUANG.idFromString(sesi.do_id)).fetch(new Request(request.url, { method: "GET", headers: tajuk }));
}
