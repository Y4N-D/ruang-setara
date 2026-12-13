// Rincian jawaban dan ekspor CSV hasil ruang (spesifikasi JS-11, P-24 dan P-26 sampai P-30; Architecture 10.8).
// Murni: menerima baris D1 yang sudah dibaca, mengembalikan objek atau teks berkas.
import { barisLangkah1, kalimatSusun, poinLangkah1, susunanTerdekat, uraiJawaban1 } from "../../../../app/jejak-setara/inti/aturan";
import { HURUF_PILIHAN, nomorKode, type JawabanRincian } from "../../../../app/jejak-setara/inti/hasil";
import { bentukLangkah1 } from "../../../../app/jejak-setara/inti/konten/skema";
import { bentukBanyak } from "../../../../app/jejak-setara/inti/protokol";
import type { BentukLangkah1, Butir1, IsiKejadian, Tingkat } from "../../../../app/jejak-setara/inti/tipe";
import { butirLangkah1 } from "../../../../app/jejak-setara/inti/tipe";
import { TEKS_KONSOL } from "../../../../app/jejak-setara/teks-konsol";
import type { BarisJawabanHasil, BarisVersiHasil } from "../db/ruang";

const T = TEKS_KONSOL.csv;
const TINGKAT_SAH: readonly string[] = ["tepat", "kurang", "berisiko"];
const JAM_WITA_MS = 8 * 3_600_000;

// ---------------------------------------------------------------------------------------------
// Rincian jawaban (P-24), dipakai juga CSV jawaban (P-29)

export interface JawabanRuangRinci extends JawabanRincian {
  pesertaId: string;
  dibukaPada: number;
  /** JS-27 (P-52): bentuk dan poin Langkah 1 untuk dua kolom terakhir CSV jawaban, juga untuk Pilih satu. */
  bentukL1: BentukLangkah1;
  poinL1: number;
}

function bacaIsi(v: BarisVersiHasil): IsiKejadian | null {
  try {
    const isi = JSON.parse(v.isi_json) as IsiKejadian;
    // JS-27d: Susun kata memakai `kepingan` sebagai ganti `opsi`.
    return (Array.isArray(isi?.langkah1?.opsi) || (isi?.langkah1?.bentuk === "susun" && Array.isArray(isi.langkah1.kepingan))) && Array.isArray(isi?.langkah2?.opsi) && typeof isi.judul === "string" ? isi : null;
  } catch {
    return null;
  }
}

function bacaUrutan(json: string): { langkah1: string[]; langkah2: string[]; langkah1Kanan: string[] } {
  try {
    const u = JSON.parse(json) as { langkah1?: unknown; langkah2?: unknown; langkah1Kanan?: unknown };
    const daftar = (x: unknown) => (Array.isArray(x) ? x.filter((y): y is string => typeof y === "string") : []);
    // JS-27c (P-39): `langkah1Kanan` hanya ada untuk Pasangkan.
    return { langkah1: daftar(u.langkah1), langkah2: daftar(u.langkah2), langkah1Kanan: daftar(u.langkah1Kanan) };
  } catch {
    return { langkah1: [], langkah2: [], langkah1Kanan: [] };
  }
}

const huruf = (urutan: readonly string[], id: string) => HURUF_PILIHAN[urutan.indexOf(id)] ?? "?";

/**
 * JS-27b (P-52): "Langkah 1: huruf", "Langkah 1: pilihan", dan jawaban tepat menurut huruf yang dilihat pemain untuk
 * bentuk berbutir banyak. Pilih beberapa: `A, C` dan teks dipisah ` · `; Kelompokkan: `A=Hak, B=Kewajiban, …` dan teks
 * pernyataan menurut huruf. Jawaban tepat: teks pilihan benar (Pilih beberapa) atau huruf dengan label benar. JS-27c:
 * Urutkan `C, A, B, D` (urutan pemain) dan teks langkah menurut urutan itu; Pasangkan `A-2, B-1, C-4` dan "{kiri} =
 * {kanan}". Jawaban tepat keduanya memakai huruf dan nomor yang dilihat pemain.
 */
function ringkasBanyak(isi: IsiKejadian, jawaban: string, urutan: readonly string[], urutanKanan: readonly string[]): { huruf1: string; pilihan1: string; tepat1: string } {
  const l1 = isi.langkah1;
  if (l1.bentuk === "susun") {
    // JS-27d (P-52): huruf kepingan menurut urutan jawaban pemain dan kalimat yang disusun pemain (dengan awalan);
    // jawaban tepat = kalimat susunan benar terdekat.
    const ids = jawaban === "" ? [] : jawaban.split(",");
    return { huruf1: ids.map((id) => huruf(urutan, id)).join(", "), pilihan1: kalimatSusun(l1, ids), tepat1: kalimatSusun(l1, l1.susunan[susunanTerdekat(l1, ids)] ?? []) };
  }
  if (l1.bentuk === "urut") {
    // JS-27c (P-52): huruf langkah menurut urutan jawaban pemain; jawaban tepat = huruf menurut urutan benar.
    const jawab = jawaban.split(",").map((id) => l1.opsi.find((o) => o.id === id)).filter((o) => o !== undefined);
    return { huruf1: jawab.map((o) => huruf(urutan, o.id)).join(", "), pilihan1: jawab.map((o) => o.teks).join(" · "), tepat1: l1.opsi.map((o) => huruf(urutan, o.id)).join(", ") };
  }
  if (l1.bentuk === "pasang") {
    // JS-27c (P-52): `A-2, B-1, C-4` menurut huruf butir kiri dan nomor butir kanan yang dilihat pemain.
    const pasangan = new Map(uraiJawaban1(jawaban).map(([id, k]) => [id, k]));
    const kiri = urutan.map((id) => l1.opsi.find((o) => o.id === id)).filter((o) => o !== undefined);
    const nomor = (id: string | undefined) => (id === undefined || !urutanKanan.includes(id) ? "?" : String(urutanKanan.indexOf(id) + 1));
    const teksKanan = (id: string | undefined) => l1.kanan.find((b) => b.id === id)?.teks ?? "";
    return {
      huruf1: kiri.map((o) => `${huruf(urutan, o.id)}-${nomor(pasangan.get(o.id))}`).join(", "),
      pilihan1: kiri.map((o) => `${o.teks} = ${teksKanan(pasangan.get(o.id))}`).join(" · "),
      tepat1: kiri.map((o) => `${huruf(urutan, o.id)}-${nomor(o.pasangan)}`).join(", "),
    };
  }
  const opsi: readonly Butir1[] = butirLangkah1(l1);
  const tampil = urutan.map((id) => opsi.find((o) => o.id === id)).filter((o): o is Butir1 => o !== undefined);
  const isian = new Map(uraiJawaban1(jawaban).map(([id, k]) => [id, k]));
  const h = (o: Butir1) => huruf(urutan, o.id);
  if (l1.bentuk === "kelompok") {
    const label = (k: number | string | undefined) => l1.kelompok[Number(k)] ?? "?";
    return {
      huruf1: tampil.map((o) => `${h(o)}=${label(isian.get(o.id))}`).join(", "),
      pilihan1: tampil.map((o) => o.teks).join(" · "),
      tepat1: tampil.map((o) => `${h(o)}=${label(o.kelompok)}`).join(", "),
    };
  }
  const dipilih = tampil.filter((o) => isian.has(o.id));
  return { huruf1: dipilih.map(h).join(", "), pilihan1: dipilih.map((o) => o.teks).join(" · "), tepat1: tampil.filter((o) => o.benar).map((o) => o.teks).join(" · ") };
}

/**
 * Jawaban yang Langkah 1-nya dikunci, dengan teks dari versi kejadian yang dipakai ruang dan huruf yang dilihat pemain
 * (urutan acak per pemain di `urutan_opsi_json`). Urut menurut nomor kode kejadian; baris tanpa isi versi dilewati.
 */
export function rincianJawaban(jawaban: readonly BarisJawabanHasil[], versi: readonly BarisVersiHasil[]): JawabanRuangRinci[] {
  // Isi setiap versi diurai sekali; urutan acak juga, karena banyak pemain berbagi urutan yang sama (P-35: CPU ekspor).
  const isiVersi = new Map<string, { v: BarisVersiHasil; isi: IsiKejadian; tepat1: string; tepat2: string[] }>();
  for (const v of versi) {
    const isi = bacaIsi(v);
    if (isi)
      isiVersi.set(v.id, {
        v,
        isi,
        tepat1: (isi.langkah1.opsi ?? []).find((o: Butir1) => o.benar)?.teks ?? "",
        tepat2: isi.langkah2.opsi.filter((o) => o.tingkat === "tepat").map((o) => o.teks),
      });
  }
  const urutanTerurai = new Map<string, ReturnType<typeof bacaUrutan>>();
  const hasil: JawabanRuangRinci[] = [];
  for (const j of jawaban) {
    const x = isiVersi.get(j.kejadian_versi_id);
    if (!x || j.langkah1_opsi === null) continue;
    const { v, isi } = x;
    let urutan = urutanTerurai.get(j.urutan_opsi_json);
    if (!urutan) {
      urutan = bacaUrutan(j.urutan_opsi_json);
      urutanTerurai.set(j.urutan_opsi_json, urutan);
    }
    const pilihan1 = (isi.langkah1.opsi ?? []).find((o: Butir1) => o.id === j.langkah1_opsi);
    // JS-27 (P-13, P-52): poin Langkah 1 dari jawaban ringkas dan isi versi yang dipakai ruang.
    const bentukL1 = bentukLangkah1(isi);
    const banyak = bentukBanyak(bentukL1) ? ringkasBanyak(isi, j.langkah1_opsi, urutan.langkah1, urutan.langkah1Kanan) : null;
    const poinL1 = poinLangkah1(isi.langkah1, j.langkah1_opsi);
    const pilihan2 = j.langkah2_opsi === null ? undefined : isi.langkah2.opsi.find((o) => o.id === j.langkah2_opsi);
    const dikunci2 = j.langkah2_opsi !== null && j.langkah2_pada !== null && pilihan2 !== undefined;
    const tingkatD1 = j.tingkat !== null && TINGKAT_SAH.includes(j.tingkat) ? (j.tingkat as Tingkat) : null;
    const tingkat2: Tingkat | null = dikunci2 ? (tingkatD1 ?? pilihan2?.tingkat ?? null) : null;
    hasil.push({
      pesertaId: j.peserta_id,
      dibukaPada: j.dibuka_pada,
      kode: v.kode,
      judul: isi.judul,
      versi: v.jenis === "terbit" ? v.nomor : null,
      huruf1: banyak?.huruf1 ?? huruf(urutan.langkah1, j.langkah1_opsi),
      pilihan1: banyak?.pilihan1 ?? pilihan1?.teks ?? "",
      benar1: j.langkah1_benar === 1,
      jawabanTepat1: banyak?.tepat1 ?? x.tepat1,
      huruf2: dikunci2 ? huruf(urutan.langkah2, j.langkah2_opsi as string) : null,
      pilihan2: dikunci2 ? (pilihan2?.teks ?? null) : null,
      tingkat2,
      pilihanTepat2: x.tepat2,
      poin: j.poin,
      waktuMenjawabMs: dikunci2 ? Math.max(0, (j.langkah2_pada as number) - j.dibuka_pada) : null,
      petunjukDipakai: j.petunjuk_dipakai === 1, // JS-09, P-46
      bentukL1,
      poinL1,
      // JS-27b (P-51): baris per butir untuk rincian pemain.
      ...(banyak ? { baris1: barisLangkah1(isi.langkah1, j.langkah1_opsi, urutan.langkah1) } : {}),
    });
  }
  return hasil.sort((a, b) => nomorKode(a.kode) - nomorKode(b.kode) || (a.kode < b.kode ? -1 : a.kode > b.kode ? 1 : 0));
}

// ---------------------------------------------------------------------------------------------
// Sel, baris, dan berkas CSV (P-27)

const AWALAN_RUMUS = /^[=+\-@\t\r]/;
const PERLU_KUTIP = /[;"\r\n]/;

/**
 * Sel teks: perlindungan rumus lebih dulu (awalan `=`, `+`, `-`, `@`, tab, atau CR diberi tanda kutip tunggal), lalu
 * tanda kutip ganda bila sel memuat titik koma, tanda kutip ganda, CR, atau LF (RFC 4180).
 */
export function selTeks(nilai: string | null | undefined): string {
  if (nilai === null || nilai === undefined || nilai === "") return "";
  const aman = AWALAN_RUMUS.test(nilai) ? `'${nilai}` : nilai;
  return PERLU_KUTIP.test(aman) ? `"${aman.replace(/"/g, '""')}"` : aman;
}

/** Sel bilangan bulat; kosong bila null. */
export function selBulat(n: number | null | undefined): string {
  return n === null || n === undefined || !Number.isFinite(n) ? "" : String(Math.round(n));
}

/** Sel pecahan satu angka di belakang koma dengan koma desimal, tanpa pemisah ribuan; kosong bila null. */
export function selDesimal(n: number | null | undefined): string {
  return n === null || n === undefined || !Number.isFinite(n) ? "" : (Math.round(n * 10) / 10).toFixed(1).replace(".", ",");
}

const dua = (n: number) => String(n).padStart(2, "0");

/** Tanggal WITA (UTC+8) "YYYY-MM-DD". */
export function tanggalWita(ms: number): string {
  const d = new Date(ms + JAM_WITA_MS);
  return `${d.getUTCFullYear()}-${dua(d.getUTCMonth() + 1)}-${dua(d.getUTCDate())}`;
}

/** Waktu WITA (UTC+8) "YYYY-MM-DD HH:MM:SS"; kosong bila null. */
export function waktuWita(ms: number | null | undefined): string {
  if (ms === null || ms === undefined || !Number.isFinite(ms)) return "";
  const d = new Date(ms + JAM_WITA_MS);
  return `${d.getUTCFullYear()}-${dua(d.getUTCMonth() + 1)}-${dua(d.getUTCDate())} ${dua(d.getUTCHours())}:${dua(d.getUTCMinutes())}:${dua(d.getUTCSeconds())}`;
}

/** BOM UTF-8, baris judul, lalu baris isi; setiap baris diakhiri CRLF; pemisah titik koma. */
export function susunCsv(judul: readonly string[], baris: readonly (readonly string[])[]): string {
  return "﻿" + [judul.map(selTeks), ...baris].map((b) => b.join(";") + "\r\n").join("");
}

/**
 * Nama berkas (P-30): `jejak-setara_{label}_{tanggal}_{jenis}.csv`. Label dalam huruf kecil; setiap rangkaian karakter
 * selain a–z dan 0–9 menjadi satu tanda minus, tanpa tanda minus di kedua ujung, paling panjang 40 karakter, atau
 * `ruang` bila kosong. Tanggal ruang dibuat dalam WITA.
 */
export function namaBerkasCsv(label: string, dibuatPada: number, jenis: "peserta" | "jawaban"): string {
  const slug =
    label
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40)
      .replace(/-+$/, "") || "ruang";
  return `jejak-setara_${slug}_${tanggalWita(dibuatPada)}_${jenis}.csv`;
}

// ---------------------------------------------------------------------------------------------
// CSV peserta (P-28) dan CSV jawaban (P-29)

export interface RuangEkspor {
  labelKelas: string;
  dibuatPada: number;
  /** JS-25 (P-17): durasi ruang, kolom terakhir kedua CSV. */
  durasiMenit: number;
}

export interface PesertaEkspor {
  id: string;
  nama: string;
  nomorAbsen: number | null;
  dikeluarkan: boolean;
  peringkat: number | null;
  skor: number;
  selesai: number;
  langkah1Dijawab: number;
  langkah1Benar: number;
  tepat: number;
  kurang: number;
  berisiko: number;
  waktuSkorMs: number | null;
  gabungPada: number;
}

const TEKS_TINGKAT: Record<Tingkat, string> = { tepat: T.tingkatTepat, kurang: T.tingkatKurang, berisiko: T.tingkatBerisiko };
const keterangan = (dikeluarkan: boolean) => (dikeluarkan ? T.dikeluarkan : "");

/** Peserta sudah urut menurut P-21 (peringkat, lalu yang dikeluarkan). */
export function csvPeserta(ruang: RuangEkspor, peserta: readonly PesertaEkspor[]): string {
  const judul = [T.kelas, T.tanggal, T.peringkat, T.nama, T.absen, T.skor, T.selesai, T.l1Dijawab, T.l1Benar, T.ketepatan, T.tepat, T.kurang, T.berisiko, T.waktuSkor, T.gabung, T.keterangan, T.durasi]; // JS-25 (P-17): Durasi di ujung kanan
  const tanggal = tanggalWita(ruang.dibuatPada);
  const baris = peserta.map((p) => [
    selTeks(ruang.labelKelas),
    selTeks(tanggal),
    selBulat(p.dikeluarkan ? null : p.peringkat),
    selTeks(p.nama),
    selBulat(p.nomorAbsen),
    selBulat(p.skor),
    selBulat(p.selesai),
    selBulat(p.langkah1Dijawab),
    selBulat(p.langkah1Benar),
    selDesimal(p.langkah1Dijawab > 0 ? (p.langkah1Benar / p.langkah1Dijawab) * 100 : null),
    selBulat(p.tepat),
    selBulat(p.kurang),
    selBulat(p.berisiko),
    selDesimal(p.skor > 0 && p.waktuSkorMs !== null ? p.waktuSkorMs / 1000 : null),
    selTeks(waktuWita(p.gabungPada)),
    selTeks(keterangan(p.dikeluarkan)),
    selBulat(ruang.durasiMenit),
  ]);
  return susunCsv(judul, baris);
}

/** Jawaban menurut urutan peserta (P-28), lalu nomor kode kejadian. */
export function csvJawaban(ruang: RuangEkspor, peserta: readonly PesertaEkspor[], jawaban: readonly JawabanRuangRinci[]): string {
  const judul = [
    T.kelas,
    T.tanggal,
    T.nama,
    T.absen,
    T.kodeKejadian,
    T.judul,
    T.versi,
    T.hurufL1,
    T.pilihanL1,
    T.benarL1,
    T.hurufL2,
    T.pilihanL2,
    T.tingkatL2,
    T.poin,
    T.dibuka,
    T.waktuMenjawab,
    T.keterangan,
    T.petunjuk, // JS-09 (P-47): kolom ke-18 di ujung kanan, agar kolom JS-11 tidak bergeser
    T.durasi, // JS-25 (P-17): kolom ke-19, sesudah kolom terakhir yang lama
    T.bentukL1, // JS-27 (P-52): kolom ke-20 dan ke-21, sesudah "Durasi (menit)"
    T.poinL1,
  ];
  const kelas = selTeks(ruang.labelKelas);
  const tanggal = selTeks(tanggalWita(ruang.dibuatPada));
  const perPeserta = new Map<string, JawabanRuangRinci[]>();
  for (const j of jawaban) {
    const daftar = perPeserta.get(j.pesertaId);
    if (daftar) daftar.push(j);
    else perPeserta.set(j.pesertaId, [j]);
  }
  const baris: string[][] = [];
  for (const p of peserta) {
    const nama = selTeks(p.nama);
    const absen = selBulat(p.nomorAbsen);
    const ket = selTeks(keterangan(p.dikeluarkan));
    for (const j of perPeserta.get(p.id) ?? []) {
      baris.push([
        kelas,
        tanggal,
        nama,
        absen,
        selTeks(j.kode),
        selTeks(j.judul),
        j.versi === null ? selTeks(T.versiKerja) : selBulat(j.versi),
        selTeks(j.huruf1),
        selTeks(j.pilihan1),
        selTeks(j.benar1 ? T.ya : T.tidak),
        selTeks(j.huruf2),
        selTeks(j.pilihan2),
        selTeks(j.tingkat2 ? TEKS_TINGKAT[j.tingkat2] : null),
        selBulat(j.poin),
        selTeks(waktuWita(j.dibukaPada)),
        selDesimal(j.waktuMenjawabMs === null ? null : j.waktuMenjawabMs / 1000),
        ket,
        selTeks(j.petunjukDipakai ? T.ya : T.tidak),
        selBulat(ruang.durasiMenit),
        selTeks(TEKS_KONSOL.sunting.bentukNama[j.bentukL1 as keyof typeof TEKS_KONSOL.sunting.bentukNama] ?? TEKS_KONSOL.sunting.bentukNama.satu),
        selBulat(j.poinL1),
      ]);
    }
  }
  return susunCsv(judul, baris);
}
