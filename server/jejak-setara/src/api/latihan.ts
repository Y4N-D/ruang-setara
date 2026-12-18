// Rute latihan sendiri (spesifikasi JS-28, P-2 sampai P-19): kode latihan dari konsol (`latihan.kelola`), pemeriksaan
// dan mulai untuk siswa, serta sambungan WebSocket ke Durable Object sesi latihan. Tidak ada nama, skor, jawaban, alamat
// IP, atau token yang disimpan di D1 (KT-21).
import { SKILL_URUT } from "../../../../app/jejak-setara/inti/aturan";
import {
  bacaBatasLatihan,
  batasUmumEfektif,
  DURASI_LATIHAN,
  JALUR_UMUM,
  kodeLatihanAcak,
  kodeLatihanSah,
  LATIHAN_AKTIF_BAWAAN,
  LABEL_LATIHAN_UMUM,
  LATIHAN_HARIAN_BAWAAN,
  MASA_UMUM_MS,
  normalkanKodeLatihan,
  periksaLatihanBaru,
  skemaLatihanBaru,
  skemaLatihanUmum,
  skemaMulaiLatihan,
  TAMBAHAN_LATIHAN,
  type KodeGalatLatihan,
  type UmumLatihan,
} from "../../../../app/jejak-setara/inti/latihan";
import type { PengaturanRuang } from "../../../../app/jejak-setara/inti/tipe";
import { TEKS } from "../../../../app/jejak-setara/teks";
import { TEKS_KONSOL } from "../../../../app/jejak-setara/teks-konsol";
import { paketSiapRuangBiasa } from "../db/konten";
import { catatAudit } from "../db/akun";
import {
  bacaUmum,
  cabutLatihan,
  cariLatihanAktif,
  cariLatihanId,
  cariSesiAktif,
  daftarLatihan,
  gantiPaketUmum,
  hitungBatasSesi,
  hitungBatasUmum,
  hitunganSesi,
  keKodeLatihan,
  ringkasanLatihan,
  sisipkanLatihan,
  sisipkanSesi,
  sisipkanSesiUmum,
  tandaiSesiDitutup,
  tulisPenandaUmum,
  type BarisLatihan,
} from "../db/latihan";
import type { Env } from "../env";
import { asalDiizinkan, bolehLewat, jawabGalat, jawabJson, lolosCsrf } from "../keamanan";
import type { DataRuang } from "../ruang/inti-ruang";
import { bacaIsi, belumTersedia, galatAkun, jagaRute, metodeSalah } from "./masuk";
import { galatRuang, muatKejadian, paketAktif, periksaAwalWs, tajukBersih } from "./ruang";

/** P-14: isi permintaan mulai paling banyak 200 byte. */
export const ISI_MULAI_MAKS = 200;

type GalatLatihanPemain = Exclude<KodeGalatLatihan, "LATIHAN_TERLALU_BANYAK" | "LATIHAN_UMUM_TIDAK_BISA">;
type GalatLatihanKonsol = keyof typeof TEKS_KONSOL.latihan.galat;

const galatPemain = (kode: GalatLatihanPemain, status: number) => jawabGalat(kode, TEKS.latihan.galat[kode], status);
const galatKonsol = (kode: GalatLatihanKonsol, status: number) => jawabGalat(kode, TEKS_KONSOL.latihan.galat[kode], status);
const terlaluSering = () => jawabGalat("TERLALU_SERING", TEKS.api.TERLALU_SERING, 429);

export const batasHarianLingkungan = (env: Env) => bacaBatasLatihan(env.LATIHAN_HARIAN_MAKS, LATIHAN_HARIAN_BAWAAN);
export const batasAktifLingkungan = (env: Env) => bacaBatasLatihan(env.LATIHAN_AKTIF_MAKS, LATIHAN_AKTIF_BAWAAN);
/** T-1 (P-T14, P-T15): batas tanpa kode efektif, dijepit ke batas lingkungan. */
export const batasUmumHarian = (env: Env) => batasUmumEfektif(env.LATIHAN_UMUM_HARIAN_MAKS, batasHarianLingkungan(env));
export const batasUmumAktif = (env: Env) => batasUmumEfektif(env.LATIHAN_UMUM_AKTIF_MAKS, batasAktifLingkungan(env));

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
  // T-1 (P-T17, P-T18): latihan tanpa kode di konsol.
  if (jalur === "/api/latihan/umum") return request.method === "PUT" ? nyalakanUmum(request, env, url) : metodeSalah("PUT");
  if (jalur === "/api/latihan/umum/matikan") return request.method === "POST" ? matikanUmum(request, env, url) : metodeSalah("POST");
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
  const u = await bacaUmum(env.DB);
  const latihan = await daftarLatihan(env.DB, admin ? null : jaga.sesi.akun.id, sekarang, u?.penanda.latihanId ?? null);
  const umum = await keadaanUmum(env, u, admin, sekarang);
  // P-11 (D-4): ringkasan pemakaian hanya untuk admin.
  return jawabJson(admin ? { latihan, ringkasan: await ringkasanLatihan(env.DB, sekarang, batasHarianLingkungan(env)), umum } : { latihan, umum }, 200);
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
  if ((await bacaUmum(env.DB))?.penanda.latihanId === id) return galatKonsol("LATIHAN_TIDAK_ADA", 404); // T-1 (P-T11)
  await cabutLatihan(env.DB, id, sekarang);
  const baru = (await cariLatihanId(env.DB, id)) ?? lama;
  return jawabJson({ latihan: keKodeLatihan(baru, sekarang, undefined, admin) }, 200);
}

// -------------------------------------------------------------------------------------------
// Konsol: latihan tanpa kode (T-1, P-T16 sampai P-T18)

/** P-T16: keadaan latihan tanpa kode; hitungan hanya untuk admin. */
async function keadaanUmum(env: Env, u: Awaited<ReturnType<typeof bacaUmum>>, admin: boolean, sekarang: number): Promise<UmumLatihan> {
  const harianMaks = batasUmumHarian(env);
  const aktifMaks = batasUmumAktif(env);
  const baris = u?.baris ?? null;
  const paket = baris ? { id: baris.paket_id, nama: baris.nama_paket ?? "", siap: await paketSiapRuangBiasa(env.DB, baris.paket_id) } : null;
  const hasil: UmumLatihan = { nyala: Boolean(u?.penanda.nyala && baris), paket, harianMaks, aktifMaks };
  if (!admin) return hasil;
  const h = baris ? await hitunganSesi(env.DB, baris.id, sekarang) : { hariIni: 0, tujuhHari: { mulai: 0, selesai: 0 } };
  return { ...hasil, ...h };
}

const auditUmum = (env: Env, penggunaId: string, aksi: "latihan.umum_nyala" | "latihan.umum_paket" | "latihan.umum_mati", sasaran: string, paketId: string, waktu: number) =>
  catatAudit(env.DB, { id: crypto.randomUUID(), penggunaId, aksi, sasaran, rincian: { paketId }, waktu });

/** P-T17: menyalakan atau mengganti paket. */
async function nyalakanUmum(request: Request, env: Env, url: URL): Promise<Response> {
  if (!lolosCsrf(request, url, env.LINGKUNGAN)) return galatAkun("ASAL_DITOLAK", 403);
  const sekarang = Date.now();
  const jaga = await jagaRute(request, env, "latihan.umum", sekarang);
  if (!jaga.ok) return jaga.jawaban;
  const isi = await bacaIsi(request, skemaLatihanUmum);
  if (!isi || !(await paketAktif(env.DB, isi.paketId))) return galatRuang("ISI_SALAH", 400);
  if (!(await paketSiapRuangBiasa(env.DB, isi.paketId))) return galatKonsol("PAKET_BELUM_SIAP", 409);
  if (batasUmumHarian(env) === 0) return galatKonsol("LATIHAN_UMUM_TIDAK_BISA", 409);
  const akun = jaga.sesi.akun;
  const u = await bacaUmum(env.DB);
  if (u?.baris) {
    const pernyataan: D1PreparedStatement[] = [];
    if (u.baris.paket_id !== isi.paketId) {
      pernyataan.push(gantiPaketUmum(env.DB, u.baris.id, isi.paketId), auditUmum(env, akun.id, "latihan.umum_paket", u.baris.id, isi.paketId, sekarang));
    }
    if (!u.penanda.nyala) {
      pernyataan.push(tulisPenandaUmum(env.DB, { latihanId: u.baris.id, nyala: true }), auditUmum(env, akun.id, "latihan.umum_nyala", u.baris.id, isi.paketId, sekarang));
    }
    if (pernyataan.length > 0) await env.DB.batch(pernyataan);
  } else {
    let id: string | null = null;
    for (let i = 0; i < 5 && !id; i++) {
      const calon = crypto.randomUUID();
      const hasil = await sisipkanLatihan(
        env.DB,
        {
          id: calon,
          kode: kodeLatihanAcak((n) => crypto.getRandomValues(new Uint8Array(n))),
          pemilikId: akun.id,
          label: LABEL_LATIHAN_UMUM,
          paketId: isi.paketId,
          batasHarian: batasUmumHarian(env),
          dibuatPada: sekarang,
          berlakuSampai: sekarang + MASA_UMUM_MS,
        },
        false,
      );
      if (hasil === "ok") id = calon;
    }
    if (!id) return galatKonsol("KODE_HABIS", 503);
    await env.DB.batch([tulisPenandaUmum(env.DB, { latihanId: id, nyala: true }), auditUmum(env, akun.id, "latihan.umum_nyala", id, isi.paketId, sekarang)]);
  }
  return jawabJson({ umum: await keadaanUmum(env, await bacaUmum(env.DB), true, Date.now()) }, 200);
}

/** P-T18: mematikan; yang sudah mati menjawab 200 tanpa log. */
async function matikanUmum(request: Request, env: Env, url: URL): Promise<Response> {
  if (!lolosCsrf(request, url, env.LINGKUNGAN)) return galatAkun("ASAL_DITOLAK", 403);
  const sekarang = Date.now();
  const jaga = await jagaRute(request, env, "latihan.umum", sekarang);
  if (!jaga.ok) return jaga.jawaban;
  const u = await bacaUmum(env.DB);
  if (u?.penanda.nyala) {
    await env.DB.batch([
      tulisPenandaUmum(env.DB, { latihanId: u.penanda.latihanId, nyala: false }),
      auditUmum(env, jaga.sesi.akun.id, "latihan.umum_mati", u.penanda.latihanId, u.baris?.paket_id ?? "", sekarang),
    ]);
  }
  return jawabJson({ umum: await keadaanUmum(env, await bacaUmum(env.DB), true, Date.now()) }, 200);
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
  // T-1 (P-T11): kode internal baris tanpa kode tidak bisa dipakai di jalur kode.
  if ((await bacaUmum(env.DB))?.penanda.latihanId === latihan.id) return { ok: false, jawaban: galatPemain("LATIHAN_TIDAK_ADA", 404) };
  return siapkanBaris(env, latihan);
}

/** P-13, P-15, dan P-T12: latihan menyala, paket siap, dan sedikitnya satu kejadian yang sah. */
async function siapkanBaris(env: Env, latihan: BarisLatihan): Promise<Siap> {
  if (batasHarianLingkungan(env) === 0) return { ok: false, jawaban: galatPemain("LATIHAN_MATI", 503) };
  if (!(await paketSiapRuangBiasa(env.DB, latihan.paket_id))) return { ok: false, jawaban: galatPemain("LATIHAN_BELUM_SIAP", 409) };
  const kejadian = await muatKejadian(env.DB, latihan.paket_id, false, 1);
  if (kejadian.length === 0) return { ok: false, jawaban: galatPemain("LATIHAN_BELUM_SIAP", 409) };
  return { ok: true, latihan, kejadian };
}

/** T-1 (P-T12): latihan tanpa kode yang menyala, dengan batas tanpa kode di atas 0. */
async function siapkanUmum(env: Env): Promise<Siap> {
  if (batasHarianLingkungan(env) === 0) return { ok: false, jawaban: galatPemain("LATIHAN_MATI", 503) };
  const u = await bacaUmum(env.DB);
  if (!u || !u.penanda.nyala || !u.baris || batasUmumHarian(env) === 0) return { ok: false, jawaban: galatPemain("LATIHAN_UMUM_MATI", 404) };
  return siapkanBaris(env, u.baris);
}

async function periksa(request: Request, env: Env, bagian: string): Promise<Response> {
  if (!(await bolehLewat(env.BATAS_PUBLIK, request))) return terlaluSering();
  const umum = bagian === JALUR_UMUM;
  const siap = umum ? await siapkanUmum(env) : await siapkan(env, bagian, Date.now());
  if (!siap.ok) return siap.jawaban;
  const paket = { nama: siap.latihan.nama_paket ?? "", jumlahKejadian: siap.kejadian.length };
  return jawabJson(umum ? { ada: true, umum: true, label: "", paket, durasi: [...DURASI_LATIHAN] } : { ada: true, label: siap.latihan.label, paket, durasi: [...DURASI_LATIHAN] }, 200);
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
  const umum = bagian === JALUR_UMUM;
  const siap = umum ? await siapkanUmum(env) : await siapkan(env, bagian, sekarang);
  if (!siap.ok) return siap.jawaban;
  const harianMaks = batasHarianLingkungan(env);
  const aktifMaks = batasAktifLingkungan(env);
  const sesiId = crypto.randomUUID();
  const doId = env.RUANG.newUniqueId();
  const sesi = { id: sesiId, latihanId: siap.latihan.id, doId: doId.toString(), durasiMenit: isi.durasiMenit, dibuatPada: sekarang };
  if (umum) {
    // T-1 (P-T14): pembagian kuota; galat menurut urutan harian lingkungan, harian tanpa kode, lalu serentak.
    const masuk = await sisipkanSesiUmum(env.DB, sesi, { harianMaks, aktifMaks, umumHarianMaks: batasUmumHarian(env), umumAktifMaks: batasUmumAktif(env) });
    if (!masuk) {
      const h = await hitungBatasUmum(env.DB, siap.latihan.id, sekarang);
      if (h.harian >= harianMaks) return galatPemain("LATIHAN_PENUH", 503);
      if (h.umumHarian >= batasUmumHarian(env)) return galatPemain("LATIHAN_UMUM_PENUH", 503);
      return galatPemain("LATIHAN_SIBUK", 503);
    }
  } else if (!(await sisipkanSesi(env.DB, sesi, harianMaks, aktifMaks))) {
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
