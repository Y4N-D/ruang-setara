// Akses D1 untuk latihan sendiri (spesifikasi JS-28, P-2 sampai P-19 dan P-37): kode latihan milik akun guru dan baris
// sesi tanpa data pemain. Sisipan sesi memeriksa ketiga batas dalam satu pernyataan (P-16), agar dua permintaan pada
// sisa kuota terakhir tidak bisa sama-sama berhasil.
import {
  GB_DURABLE_OBJECT,
  hariWita,
  hariWitaMundur,
  KODE_AKTIF_GURU_MAKS,
  LATIHAN_AKTIF_DIHITUNG_MS,
  LATIHAN_SESI_LAMA_MS,
  LATIHAN_SIMPAN_MS,
  statusLatihan,
  type KodeLatihan,
  type RingkasanLatihan,
} from "../../../../app/jejak-setara/inti/latihan";

export interface BarisLatihan {
  id: string;
  kode: string;
  pemilik_id: string;
  label: string;
  paket_id: string;
  batas_harian: number;
  dibuat_pada: number;
  berlaku_sampai: number;
  dicabut_pada: number | null;
  nama_paket: string | null;
  nama_guru: string | null;
}

const PILIH_LATIHAN =
  "SELECT l.id, l.kode, l.pemilik_id, l.label, l.paket_id, l.batas_harian, l.dibuat_pada, l.berlaku_sampai, l.dicabut_pada, " +
  "p.nama AS nama_paket, g.nama_tampilan AS nama_guru FROM latihan l LEFT JOIN paket p ON p.id = l.paket_id " +
  "LEFT JOIN pengguna g ON g.id = l.pemilik_id ";

export interface LatihanBaruD1 {
  id: string;
  kode: string;
  pemilikId: string;
  label: string;
  paketId: string;
  batasHarian: number;
  dibuatPada: number;
  berlakuSampai: number;
}

/**
 * P-2 dan P-4: `bentrok` bila kode sudah dipakai kode latihan lain yang belum dicabut, `penuh` bila guru sudah punya 5
 * kode aktif (dihitung dalam pernyataan yang sama; admin tidak dibatasi).
 */
export async function sisipkanLatihan(db: D1Database, b: LatihanBaruD1, batasiGuru: boolean): Promise<"ok" | "bentrok" | "penuh"> {
  try {
    const hasil = await db
      .prepare(
        "INSERT INTO latihan (id, kode, pemilik_id, label, paket_id, batas_harian, dibuat_pada, berlaku_sampai) " +
          "SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8 WHERE ?9 = 0 OR (SELECT COUNT(*) FROM latihan WHERE pemilik_id = ?3 " +
          "AND dicabut_pada IS NULL AND berlaku_sampai > ?7) < ?10",
      )
      .bind(b.id, b.kode, b.pemilikId, b.label, b.paketId, b.batasHarian, b.dibuatPada, b.berlakuSampai, batasiGuru ? 1 : 0, KODE_AKTIF_GURU_MAKS)
      .run();
    return (hasil.meta?.changes ?? 0) > 0 ? "ok" : "penuh";
  } catch (e) {
    if (/UNIQUE/i.test(String(e))) return "bentrok";
    throw e;
  }
}

export async function cariLatihanId(db: D1Database, id: string): Promise<BarisLatihan | null> {
  return (await db.prepare(`${PILIH_LATIHAN}WHERE l.id = ?1`).bind(id).first<BarisLatihan>()) ?? null;
}

/** P-13 dan P-7: kode yang belum dicabut dan belum berakhir, dengan paket yang masih aktif. */
export async function cariLatihanAktif(db: D1Database, kode: string, sekarang: number): Promise<BarisLatihan | null> {
  return (
    (await db
      .prepare(`${PILIH_LATIHAN}WHERE l.kode = ?1 AND l.dicabut_pada IS NULL AND l.berlaku_sampai > ?2 AND p.aktif = 1`)
      .bind(kode, sekarang)
      .first<BarisLatihan>()) ?? null
  );
}

/** P-6: mengisi `dicabut_pada` sekali; mencabut ulang tidak mengubah apa pun. */
export async function cabutLatihan(db: D1Database, id: string, sekarang: number): Promise<void> {
  await db.prepare("UPDATE latihan SET dicabut_pada = ?2 WHERE id = ?1 AND dicabut_pada IS NULL").bind(id, sekarang).run();
}

interface BarisHitungan {
  latihan_id: string;
  hari_ini: number;
  mulai: number;
  selesai: number;
}

/**
 * P-5 dan P-10: kode milik `pemilik` (null = semua, untuk admin) yang aktif, atau berakhir dan dicabut kurang dari 30 hari
 * lalu; aktif dulu, lalu yang terbaru dibuat. Hitungan hari ini dan 7 hari terakhir memakai tanggal WITA.
 */
export async function daftarLatihan(db: D1Database, pemilik: string | null, sekarang: number): Promise<KodeLatihan[]> {
  const syarat = "((l.dicabut_pada IS NULL AND l.berlaku_sampai > ?1 - ?2) OR l.dicabut_pada > ?1 - ?2)";
  const baris = await db
    .prepare(`${PILIH_LATIHAN}WHERE ${syarat} AND (?3 IS NULL OR l.pemilik_id = ?3) ORDER BY l.dibuat_pada DESC LIMIT 500`)
    .bind(sekarang, LATIHAN_SIMPAN_MS, pemilik)
    .all<BarisLatihan>();
  const daftar = baris.results ?? [];
  const hariIni = hariWita(sekarang);
  const awal7 = hariWitaMundur(sekarang, 6);
  const hitungan = new Map<string, BarisHitungan>();
  if (daftar.length > 0) {
    const h = await db
      .prepare(
        "SELECT latihan_id, SUM(CASE WHEN hari = ?2 THEN 1 ELSE 0 END) AS hari_ini, COUNT(*) AS mulai, " +
          "SUM(CASE WHEN selesai_pada IS NOT NULL THEN 1 ELSE 0 END) AS selesai FROM latihan_sesi " +
          "WHERE latihan_id IN (SELECT value FROM json_each(?1)) AND hari >= ?3 AND hari <= ?2 GROUP BY latihan_id",
      )
      .bind(JSON.stringify(daftar.map((b) => b.id)), hariIni, awal7)
      .all<BarisHitungan>();
    for (const x of h.results ?? []) hitungan.set(x.latihan_id, x);
  }
  const hasil = daftar.map((b) => keKodeLatihan(b, sekarang, hitungan.get(b.id), pemilik === null));
  const bobot = (k: KodeLatihan) => (k.status === "aktif" ? 0 : 1);
  return hasil.sort((a, b) => bobot(a) - bobot(b) || b.dibuatPada - a.dibuatPada);
}

export function keKodeLatihan(b: BarisLatihan, sekarang: number, h?: { hari_ini: number; mulai: number; selesai: number }, denganGuru = false): KodeLatihan {
  return {
    id: b.id,
    kode: b.kode,
    label: b.label,
    paket: { id: b.paket_id, nama: b.nama_paket ?? "" },
    ...(denganGuru ? { guru: b.nama_guru } : {}),
    batasHarian: b.batas_harian,
    dibuatPada: b.dibuat_pada,
    berlakuSampai: b.berlaku_sampai,
    dicabutPada: b.dicabut_pada,
    status: statusLatihan(b.berlaku_sampai, b.dicabut_pada, sekarang),
    hariIni: Number(h?.hari_ini ?? 0),
    tujuhHari: { mulai: Number(h?.mulai ?? 0), selesai: Number(h?.selesai ?? 0) },
  };
}

/** P-11: ringkasan admin dari sesi 30 hari terakhir. */
export async function ringkasanLatihan(db: D1Database, sekarang: number, harianMaks: number): Promise<RingkasanLatihan> {
  const r = await db
    .prepare(
      "SELECT COUNT(*) AS sesi, COALESCE(SUM(json_extract(pemakaian_json, '$.perkiraanPermintaan')), 0) AS permintaan, " +
        "COALESCE(SUM(json_extract(pemakaian_json, '$.aktifMs')), 0) AS aktif_ms, " +
        "SUM(CASE WHEN hari = ?2 THEN 1 ELSE 0 END) AS hari_ini FROM latihan_sesi WHERE dibuat_pada >= ?1",
    )
    .bind(sekarang - 30 * 86_400_000, hariWita(sekarang))
    .first<{ sesi: number; permintaan: number; aktif_ms: number; hari_ini: number | null }>();
  return {
    sesi: Number(r?.sesi ?? 0),
    permintaan: Math.round(Number(r?.permintaan ?? 0)),
    gbDetik: Math.round((Number(r?.aktif_ms ?? 0) / 1000) * GB_DURABLE_OBJECT * 10) / 10,
    hariIni: Number(r?.hari_ini ?? 0),
    harianMaks,
  };
}

export interface SesiBaruD1 {
  id: string;
  latihanId: string;
  doId: string;
  durasiMenit: number;
  dibuatPada: number;
}

/** P-16: sisipan atomik; false bila salah satu batas sudah tercapai. */
export async function sisipkanSesi(db: D1Database, s: SesiBaruD1, harianMaks: number, aktifMaks: number): Promise<boolean> {
  const hari = hariWita(s.dibuatPada);
  const hasil = await db
    .prepare(
      "INSERT INTO latihan_sesi (id, latihan_id, do_id, durasi_menit, dibuat_pada, hari) SELECT ?1, ?2, ?3, ?4, ?5, ?6 " +
        "WHERE (SELECT COUNT(*) FROM latihan_sesi WHERE latihan_id = ?2 AND hari = ?6) < (SELECT batas_harian FROM latihan WHERE id = ?2) " +
        "AND (SELECT COUNT(*) FROM latihan_sesi WHERE hari = ?6) < ?7 " +
        "AND (SELECT COUNT(*) FROM latihan_sesi WHERE ditutup_pada IS NULL AND dibuat_pada >= ?8) < ?9",
    )
    .bind(s.id, s.latihanId, s.doId, s.durasiMenit, s.dibuatPada, hari, harianMaks, s.dibuatPada - LATIHAN_AKTIF_DIHITUNG_MS, aktifMaks)
    .run();
  return (hasil.meta?.changes ?? 0) > 0;
}

/** P-17: hitungan untuk memilih galat sesudah sisipan ditolak. */
export async function hitungBatasSesi(db: D1Database, latihanId: string, sekarang: number): Promise<{ kode: number; harian: number; aktif: number; batasKode: number }> {
  const r = await db
    .prepare(
      "SELECT (SELECT COUNT(*) FROM latihan_sesi WHERE latihan_id = ?1 AND hari = ?2) AS kode, " +
        "(SELECT COUNT(*) FROM latihan_sesi WHERE hari = ?2) AS harian, " +
        "(SELECT COUNT(*) FROM latihan_sesi WHERE ditutup_pada IS NULL AND dibuat_pada >= ?3) AS aktif, " +
        "(SELECT batas_harian FROM latihan WHERE id = ?1) AS batas_kode",
    )
    .bind(latihanId, hariWita(sekarang), sekarang - LATIHAN_AKTIF_DIHITUNG_MS)
    .first<{ kode: number; harian: number; aktif: number; batas_kode: number | null }>();
  return { kode: Number(r?.kode ?? 0), harian: Number(r?.harian ?? 0), aktif: Number(r?.aktif ?? 0), batasKode: Number(r?.batas_kode ?? 0) };
}

/** P-14 langkah 6: sesi yang Durable Object-nya gagal dibuat. */
export async function tandaiSesiDitutup(db: D1Database, id: string, sekarang: number): Promise<void> {
  await db.prepare("UPDATE latihan_sesi SET ditutup_pada = ?2 WHERE id = ?1 AND ditutup_pada IS NULL").bind(id, sekarang).run();
}

/** P-19: sesi yang belum ditutup. */
export async function cariSesiAktif(db: D1Database, id: string): Promise<{ id: string; do_id: string } | null> {
  return (await db.prepare("SELECT id, do_id FROM latihan_sesi WHERE id = ?1 AND ditutup_pada IS NULL").bind(id).first<{ id: string; do_id: string }>()) ?? null;
}

/**
 * P-12: sesi yang belum ditutup dan dibuat lebih dari 1 jam lalu ditandai ditutup; kode yang berakhir atau dicabut lebih
 * dari 30 hari lalu dihapus beserta sesinya. Sesi dihapus lebih dulu agar tidak bergantung pada kunci asing.
 */
export async function bersihkanLatihan(db: D1Database, sekarang: number): Promise<{ sesiDitutup: number; kodeDihapus: number; sesiDihapus: number }> {
  const batas = sekarang - LATIHAN_SIMPAN_MS;
  const lama = "SELECT id FROM latihan WHERE (dicabut_pada IS NOT NULL AND dicabut_pada <= ?1) OR (dicabut_pada IS NULL AND berlaku_sampai <= ?1)";
  const [tutup, sesi, kode] = await db.batch([
    db.prepare("UPDATE latihan_sesi SET ditutup_pada = ?1 WHERE ditutup_pada IS NULL AND dibuat_pada < ?2").bind(sekarang, sekarang - LATIHAN_SESI_LAMA_MS),
    db.prepare(`DELETE FROM latihan_sesi WHERE latihan_id IN (${lama})`).bind(batas),
    db.prepare(`DELETE FROM latihan WHERE id IN (${lama})`).bind(batas),
  ]);
  return { sesiDitutup: tutup.meta?.changes ?? 0, sesiDihapus: sesi.meta?.changes ?? 0, kodeDihapus: kode.meta?.changes ?? 0 };
}
