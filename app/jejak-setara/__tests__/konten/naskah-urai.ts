// Pembantu uji konten JS-05 (bukan berkas uji): pengurai naskah K-xx.md dan tabel NASKAH.md, pembaca bank
// awal, dan daftar kunci aset yang Disetujui. Bentuk yang tidak dikenali menjadi galat yang menyebut berkas
// dan bagiannya, agar perubahan format naskah langsung ketahuan. Sejak semai tambahan (spesifikasi
// JS-05-semai-tambahan, P-23) juga untuk naskah di naskah/tambahan/, NASKAH-TAMBAHAN.md, dan bank tambahan.
// Sejak semai tambahan kedua (spesifikasi JS-05-semai-tambahan-2, P-23) juga untuk naskah ketujuh bentuk
// Langkah 1 (K-41 sampai K-56), NASKAH-TAMBAHAN-2.md, dan bank tambahan kedua. Pembantu lama tidak berubah.
// Sejak semai tambahan ketiga (spesifikasi JS-05-semai-tambahan-3, P-24) juga untuk NASKAH-TAMBAHAN-3.md dan bank
// tambahan ketiga (K-57 sampai K-75); naskahnya diurai uraiNaskahBentuk yang sudah ada.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { PANJANG_KONTEN, type BankAwal } from "../../inti/konten/skema";
import type { IsiLangkah1, Tingkat, ZonaId } from "../../inti/tipe";

/** Folder akar repositori. */
export const AKAR = fileURLToPath(new URL("../../../../", import.meta.url));
export const jalurRepo = (...bagian: string[]) => join(AKAR, ...bagian);
/** Isi berkas teks repositori; akhir baris Windows disamakan. */
export const bacaRepo = (jalur: string) => readFileSync(jalurRepo(jalur), "utf8").replace(/\r\n/g, "\n");

export const FOLDER_NASKAH = "docs/jejak-setara/naskah";
export const JALUR_BANK = "server/jejak-setara/seed/bank-awal.json";
/** Naskah tambahan K-17 sampai K-40 dan bank tambahannya (spesifikasi JS-05-semai-tambahan, P-23). */
export const FOLDER_NASKAH_TAMBAHAN = "docs/jejak-setara/naskah/tambahan";
export const JALUR_BANK_TAMBAHAN = "server/jejak-setara/seed/bank-tambahan-1.json";
export const JALUR_BANK_TAMBAHAN_2 = "server/jejak-setara/seed/bank-tambahan-2.json";
export const JALUR_BANK_TAMBAHAN_3 = "server/jejak-setara/seed/bank-tambahan-3.json";

export interface BarisLangkah1 {
  teks: string;
  benar: boolean;
  umpanBalik: string;
}
export interface BarisLangkah2 {
  teks: string;
  tingkat: Tingkat;
  terjadi: string;
}
export interface NaskahTerurai {
  kode: string;
  judul: string;
  zona: ZonaId;
  topik: string;
  jenis: "pelanggaran_hak" | "pengabaian_kewajiban" | "keduanya";
  situasi: string;
  langkah1: { pertanyaan: string; baris: BarisLangkah1[]; petunjuk: string };
  langkah2: { pertanyaan: string; baris: BarisLangkah2[] };
  kartu: { hak: string; kewajiban: string };
  rujukan: { id: string; teks: string; padanan: string }[];
  panjang: { bagian: string; karakter: number; batas: number }[];
}

const TINGKAT: Record<string, Tingkat> = { Tepat: "tepat", "Kurang tepat": "kurang", Berisiko: "berisiko" };
const JENIS: Record<string, NaskahTerurai["jenis"]> = {
  "Pelanggaran hak": "pelanggaran_hak",
  "Pengabaian kewajiban": "pengabaian_kewajiban",
  Keduanya: "keduanya",
};

/** Bagian-bagian "## …" sebuah dokumen Markdown. */
function bagian(teks: string): Map<string, string> {
  const hasil = new Map<string, string>();
  for (const potong of teks.split(/^## /m).slice(1)) {
    const akhirJudul = potong.indexOf("\n");
    hasil.set(potong.slice(0, akhirJudul).trim(), potong.slice(akhirJudul + 1).trim());
  }
  return hasil;
}

/** Baris tabel Markdown (tanpa baris pemisah), setiap sel dipangkas. */
export function tabel(isi: string): string[][] {
  return isi
    .split("\n")
    .filter((b) => b.startsWith("|"))
    .map((b) => b.slice(1, b.lastIndexOf("|")).split("|").map((s) => s.trim()))
    .filter((sel) => !sel.every((s) => /^:?-+:?$/.test(s) || s === ""));
}

function salah(berkas: string, apa: string): never {
  throw new Error(`${berkas}: ${apa}`);
}

/** Urai satu naskah, misalnya uraiNaskah("K-13"). */
export function uraiNaskah(kode: string, folder: string = FOLDER_NASKAH): NaskahTerurai {
  const berkas = `${folder}/${kode}.md`;
  const teks = bacaRepo(berkas);
  const judul = new RegExp(`^# ${kode} — (.+)$`, "m").exec(teks)?.[1] ?? salah(berkas, "baris judul tidak ditemukan");
  const b = bagian(teks);
  const wajib = (nama: string) => b.get(nama) ?? salah(berkas, `bagian "${nama}" tidak ada`);

  const ringkasan = new Map(tabel(wajib("Ringkasan")).map(([k, v]) => [k, v]));
  const zona = /^Z([1-8]) /.exec(ringkasan.get("Zona") ?? "")?.[1] ?? salah(berkas, "baris Zona tidak terbaca");
  const jenis = JENIS[ringkasan.get("Jenis") ?? ""] ?? salah(berkas, "baris Jenis tidak dikenal");
  const topik = ringkasan.get("Topik") ?? salah(berkas, "baris Topik tidak ada");

  const situasiIsi = wajib("Situasi");
  if (/\n\s*\n/.test(situasiIsi) || /^Versi /.test(situasiIsi)) salah(berkas, "situasi harus satu paragraf tanpa versi");
  const situasi = situasiIsi.replace(/\s*\n\s*/g, " ");

  const pertanyaan = (isi: string, nama: string) => /^Pertanyaan: (.+)$/m.exec(isi)?.[1].trim() ?? salah(berkas, `pertanyaan ${nama} tidak ada`);
  const l1 = wajib("Langkah 1 — Kenali");
  const baris1 = tabel(l1);
  if (baris1[0]?.join("|") !== "Pilihan|Benar|Umpan balik") salah(berkas, "kepala tabel Langkah 1 berubah");
  const l2 = wajib("Langkah 2 — Bertindak");
  const baris2 = tabel(l2);
  if (baris2[0]?.join("|") !== "Pilihan|Tingkat|Yang terjadi") salah(berkas, "kepala tabel Langkah 2 berubah");

  const kartu = new Map(tabel(wajib("Kartu dampak")).map(([k, v]) => [k, v]));
  const rujukan = tabel(wajib("Rujukan (perlu verifikasi)"));
  if (rujukan[0]?.slice(0, 3).join("|") !== "JR|Teks rujukan|Padanan Sehari") salah(berkas, "kepala tabel rujukan berubah");
  const panjang = tabel(wajib("Pemeriksaan panjang"));
  if (panjang[0]?.join("|") !== "Bagian|Karakter|Batas|Hasil") salah(berkas, "kepala tabel Pemeriksaan panjang berubah");

  return {
    kode,
    judul,
    zona: `z${zona}` as ZonaId,
    topik,
    jenis,
    situasi,
    langkah1: {
      pertanyaan: pertanyaan(l1, "Langkah 1"),
      baris: baris1.slice(1).map(([teks, benar, umpanBalik]) => ({ teks, benar: benar === "Ya", umpanBalik })),
      petunjuk: wajib("Petunjuk").replace(/\s*\n\s*/g, " "),
    },
    langkah2: {
      pertanyaan: pertanyaan(l2, "Langkah 2"),
      baris: baris2.slice(1).map(([teks, tingkat, terjadi]) => ({ teks, tingkat: TINGKAT[tingkat] ?? salah(berkas, `tingkat "${tingkat}"`), terjadi })),
    },
    kartu: {
      hak: kartu.get("Hak yang terdampak") ?? salah(berkas, "hak yang terdampak tidak ada"),
      kewajiban: kartu.get("Kewajiban terkait") ?? salah(berkas, "kewajiban terkait tidak ada"),
    },
    rujukan: rujukan.slice(1).map(([id, teks, padanan]) => ({ id, teks, padanan })),
    panjang: panjang.slice(1).map(([nama, karakter, batas]) => ({ bagian: nama, karakter: Number(karakter), batas: Number(batas) })),
  };
}

/** Semua naskah K-xx.md di folder naskah, berurutan kode. */
export function semuaNaskah(): NaskahTerurai[] {
  return readdirSync(jalurRepo(FOLDER_NASKAH))
    .filter((n) => /^K-\d{2,3}\.md$/.test(n))
    .sort()
    .map((n) => uraiNaskah(n.slice(0, -3)));
}

export interface IsiNaskahMd {
  pustaka: { id: string; teks: string; dokumen: string; padanan: string; dipakaiDi: string[] }[];
  dokumen: Map<string, string>;
  setTokoh: Map<string, { zona: string; kunci: string[] }>;
  latar: { zona: string; latarNaskah: string; kebutuhan: string }[];
}

/** Tabel pustaka rujukan, dokumen sumber, serta set tokoh dan latar titik di NASKAH.md. */
export function uraiNaskahMd(): IsiNaskahMd {
  const berkas = `${FOLDER_NASKAH}/NASKAH.md`;
  const b = bagian(bacaRepo(berkas));
  const pustakaIsi = b.get("Pustaka rujukan") ?? salah(berkas, 'bagian "Pustaka rujukan" tidak ada');
  const [daftar, dokumenIsi] = pustakaIsi.split("### Dokumen sumber");
  if (dokumenIsi === undefined) salah(berkas, 'bagian "Dokumen sumber" tidak ada');
  const setIsi = b.get("Set tokoh dan latar titik (bank awal)") ?? salah(berkas, 'bagian "Set tokoh dan latar titik (bank awal)" tidak ada');
  const tabelSet = tabel(setIsi);
  return {
    pustaka: tabel(daftar)
      .filter((r) => /^JR-\d{2,3}$/.test(r[0]))
      .map(([id, teks, dokumen, padanan, dipakai]) => ({ id, teks, dokumen, padanan, dipakaiDi: dipakai.split(/,\s*/) })),
    dokumen: new Map(tabel(dokumenIsi).filter((r) => r[0] !== "Dokumen").map(([nama, tautan]) => [nama, tautan])),
    setTokoh: new Map(
      tabelSet.filter((r) => /^K-\d{2,3}$/.test(r[0])).map(([kode, zona, kunci]) => [kode, { zona, kunci: [...kunci.matchAll(/`([^`]+)`/g)].map((m) => m[1]) }]),
    ),
    latar: tabelSet.filter((r) => /^Z[1-8]$/.test(r[0])).map(([zona, latarNaskah, kebutuhan]) => ({ zona, latarNaskah, kebutuhan })),
  };
}

/** Teks mentah dan isi berkas bank awal. */
export function bacaBankAwal(): { teks: string; bank: BankAwal } {
  const teks = readFileSync(jalurRepo(JALUR_BANK), "utf8");
  return { teks, bank: JSON.parse(teks) as BankAwal };
}

/** Teks mentah dan isi berkas bank tambahan (bentuknya sama dengan bank awal). */
export function bacaBankTambahan(): { teks: string; bank: BankAwal } {
  const teks = readFileSync(jalurRepo(JALUR_BANK_TAMBAHAN), "utf8");
  return { teks, bank: JSON.parse(teks) as BankAwal };
}

export interface IsiNaskahTambahanMd {
  kejadian: { kode: string; zona: string; judul: string; status: string; berkas: string }[];
  setTokoh: Map<string, { zona: string; kunci: string[]; sel: string }>;
  pustaka: { id: string; teks: string; dokumen: string; padanan: string; dipakaiDi: string[] }[];
  sumberCatatan: Map<string, { sumber: string; catatan: string }>;
}

/** Periksa kepala tabel, lalu kembalikan baris isinya. */
function isiTabel(berkas: string, isi: string, kepala: string): string[][] {
  const baris = tabel(isi);
  if (baris[0]?.join("|") !== kepala) salah(berkas, `kepala tabel "${kepala.split("|")[0]} …" berubah`);
  return baris.slice(1);
}

/** Tabel kejadian, set tokoh, pustaka, serta sumber dan catatan di naskah/tambahan/NASKAH-TAMBAHAN.md. */
export function uraiNaskahTambahanMd(): IsiNaskahTambahanMd {
  const berkas = `${FOLDER_NASKAH_TAMBAHAN}/NASKAH-TAMBAHAN.md`;
  const b = bagian(bacaRepo(berkas));
  const wajib = (nama: string) => b.get(nama) ?? salah(berkas, `bagian "${nama}" tidak ada`);
  const pustakaIsi = wajib("Pustaka rujukan tambahan");
  const [daftar, ...sub] = pustakaIsi.split(/^### /m);
  const sumberIsi = sub.find((x) => x.startsWith("Sumber dan catatan untuk pustaka konsol")) ?? salah(berkas, 'bagian "Sumber dan catatan untuk pustaka konsol" tidak ada');
  return {
    kejadian: isiTabel(berkas, wajib("Kejadian"), "Kode|Zona|Judul|Giliran|Status|Berkas").map(([kode, zona, judul, , status, tautan]) => ({ kode, zona, judul, status, berkas: tautan })),
    setTokoh: new Map(
      isiTabel(berkas, wajib("Set tokoh dan latar titik"), "Kode|Zona|Kunci `setTokoh`|Latar di naskah|Catatan").map(([kode, zona, kunci]) => [
        kode,
        { zona, kunci: [...kunci.matchAll(/`([^`]+)`/g)].map((m) => m[1]), sel: kunci },
      ]),
    ),
    pustaka: isiTabel(berkas, daftar, "JR|Teks rujukan|Dokumen sumber|Padanan Sehari|Dipakai di|Pra-pemeriksaan agen|Status").map(([id, teks, dokumen, padanan, dipakai]) => ({
      id,
      teks,
      dokumen,
      padanan,
      dipakaiDi: dipakai.split(/,\s*/),
    })),
    sumberCatatan: new Map(isiTabel(berkas, sumberIsi, "JR|Sumber|Catatan untuk Peninjau").map(([id, sumber, catatan]) => [id, { sumber, catatan }])),
  };
}

const TINGKAT_BAGIAN: Record<string, Tingkat> = { berisiko: "berisiko", tepat: "tepat", "kurang tepat": "kurang" };

/**
 * Panjang dan batas satu baris tabel "Pemeriksaan panjang" naskah, dihitung ulang dari isi naskah, atau null
 * bila nama bagiannya tidak dikenali. Sama dengan hitungan di uji naskah-cocok bank awal.
 */
export function nilaiBagianPanjang(n: NaskahTerurai, bagian: string): { panjang: number; batas: number } | null {
  const benar = n.langkah1.baris.find((b) => b.benar);
  const pengecoh = n.langkah1.baris.filter((b) => !b.benar);
  const ke = Number(/pengecoh (\d)/.exec(bagian)?.[1] ?? 0);
  const tingkat = TINGKAT_BAGIAN[/\((berisiko|tepat|kurang tepat)\)$/.exec(bagian)?.[1] ?? ""];
  const opsi2 = n.langkah2.baris.find((b) => b.tingkat === tingkat);
  const P = PANJANG_KONTEN;
  if (bagian === "Judul") return { panjang: n.judul.length, batas: P.judul };
  if (/^Situasi \(\d kalimat\)$/.test(bagian)) return { panjang: n.situasi.length, batas: P.situasi };
  if (bagian === "Pertanyaan Langkah 1") return { panjang: n.langkah1.pertanyaan.length, batas: P.pertanyaan };
  if (bagian === "Pertanyaan Langkah 2") return { panjang: n.langkah2.pertanyaan.length, batas: P.pertanyaan };
  if (bagian === "Pilihan Langkah 1 (benar)" && benar) return { panjang: benar.teks.length, batas: P.opsi1 };
  if (bagian.startsWith("Pilihan Langkah 1 (pengecoh") && pengecoh[ke - 1]) return { panjang: pengecoh[ke - 1].teks.length, batas: P.opsi1 };
  if (bagian === "Umpan balik (benar)" && benar) return { panjang: benar.umpanBalik.length, batas: P.umpanBalik };
  if (bagian.startsWith("Umpan balik (pengecoh") && pengecoh[ke - 1]) return { panjang: pengecoh[ke - 1].umpanBalik.length, batas: P.umpanBalik };
  if (bagian === "Petunjuk") return { panjang: n.langkah1.petunjuk.length, batas: P.petunjuk };
  if (bagian.startsWith("Pilihan Langkah 2") && opsi2) return { panjang: opsi2.teks.length, batas: P.opsi2 };
  if (bagian.startsWith("Yang terjadi") && opsi2) return { panjang: opsi2.terjadi.length, batas: P.terjadi };
  if (bagian === "Kartu: hak yang terdampak") return { panjang: n.kartu.hak.length, batas: P.hak };
  if (bagian === "Kartu: kewajiban terkait") return { panjang: n.kartu.kewajiban.length, batas: P.kewajiban };
  return null;
}

/**
 * Kunci aset yang boleh dipakai set tokoh sebelum manifest ada (usulan 5a): nama berkas PNG di
 * assets/npc/ dan assets/obj/ tanpa `.png`, yang tercatat "disetujui" di CREDITS.md. Bagian atas objek
 * dua bagian (`…_atas`) tidak termasuk.
 */
export function kunciAsetDisetujui(): Set<string> {
  const kredit = bacaRepo("app/jejak-setara/assets/CREDITS.md").split("\n");
  const hasil = new Set<string>();
  for (const folder of ["npc", "obj"]) {
    for (const nama of readdirSync(jalurRepo("app/jejak-setara/assets", folder))) {
      if (!nama.endsWith(".png") || nama.endsWith("_atas.png")) continue;
      const jalur = `${folder}/${nama}`;
      if (kredit.some((baris) => baris.includes(`\`${jalur}\``) && /disetujui/i.test(baris))) hasil.add(nama.slice(0, -4));
    }
  }
  return hasil;
}

// ---------------------------------------------------------------------------------------------
// Semai tambahan kedua (spesifikasi JS-05-semai-tambahan-2, P-3, P-21, P-23, P-24)

export function bacaBankTambahan2(): { teks: string; bank: BankAwal } {
  const teks = readFileSync(jalurRepo(JALUR_BANK_TAMBAHAN_2), "utf8");
  return { teks, bank: JSON.parse(teks) as BankAwal };
}

/** Nama bentuk di baris "Bentuk Langkah 1" naskah (sebelum tanda kurung) dan nilai `bentuk`-nya (P-3). */
export const BENTUK_NASKAH: Record<string, IsiLangkah1["bentuk"]> = {
  "Dua pilihan": "dua",
  "Pilih kalimat": "kalimat",
  "Pilih beberapa": "beberapa",
  Kelompokkan: "kelompok",
  Urutkan: "urut",
  Pasangkan: "pasang",
  "Susun kata": "susun",
};

/** Naskah bentuk JS-27 yang sudah diurai: isi kejadian tanpa kode dan set tokoh, ditambah tabel naskahnya. */
export interface NaskahBentukTerurai {
  kode: string;
  judul: string;
  bentukTeks: string;
  zona: ZonaId;
  topik: string;
  jenis: NaskahTerurai["jenis"];
  situasi: string;
  langkah1: IsiLangkah1;
  langkah2: { pertanyaan: string; opsi: { id: string; teks: string; tingkat: Tingkat; terjadi: string }[] };
  kartu: { hak: string; kewajiban: string };
  rujukan: { id: string; teks: string; padanan: string }[];
  panjang: { bagian: string; karakter: number; batas: number }[];
}

const HURUF = "abcdefgh";

/** Urai satu naskah bentuk JS-27 di naskah/tambahan/, misalnya uraiNaskahBentuk("K-47"). */
export function uraiNaskahBentuk(kode: string, folder: string = FOLDER_NASKAH_TAMBAHAN): NaskahBentukTerurai {
  const berkas = `${folder}/${kode}.md`;
  const teks = bacaRepo(berkas);
  const judul = new RegExp(`^# ${kode} — (.+)$`, "m").exec(teks)?.[1] ?? salah(berkas, "baris judul tidak ditemukan");
  const b = bagian(teks);
  const wajib = (nama: string) => b.get(nama) ?? salah(berkas, `bagian "${nama}" tidak ada`);

  const ringkasan = new Map(tabel(wajib("Ringkasan")).map(([k, v]) => [k, v]));
  const zona = /^Z([1-8]) /.exec(ringkasan.get("Zona") ?? "")?.[1] ?? salah(berkas, "baris Zona tidak terbaca");
  const jenis = JENIS[ringkasan.get("Jenis") ?? ""] ?? salah(berkas, "baris Jenis tidak dikenal");
  const topik = ringkasan.get("Topik") ?? salah(berkas, "baris Topik tidak ada");
  const bentukTeks = ringkasan.get("Bentuk Langkah 1") ?? salah(berkas, "baris Bentuk Langkah 1 tidak ada");
  const bentuk = BENTUK_NASKAH[bentukTeks.replace(/ \(.*$/, "")] ?? salah(berkas, `bentuk "${bentukTeks}" tidak dikenal`);

  const situasiIsi = wajib("Situasi");
  if (/\n\s*\n/.test(situasiIsi)) salah(berkas, "situasi harus satu paragraf");
  const situasi = situasiIsi.replace(/\s*\n\s*/g, " ");

  const baris = (isi: string, awalan: string) => new RegExp(`^${awalan}: (.+)$`, "m").exec(isi)?.[1].trim() ?? salah(berkas, `baris "${awalan}:" tidak ada`);
  const l1 = wajib("Langkah 1 — Kenali");
  const pertanyaan = baris(l1, "Pertanyaan");
  const petunjuk = wajib("Petunjuk").replace(/\s*\n\s*/g, " ");
  // Tabel-tabel Langkah 1 dipisah baris kosong; setiap tabel diperiksa kepalanya.
  const tabelL1 = l1.split(/\n\s*\n/).filter((x) => x.trimStart().startsWith("|")).map((x) => tabel(x));
  const isiTabelL1 = (ke: number, kepala: string) => {
    const t = tabelL1[ke] ?? salah(berkas, `tabel Langkah 1 ke-${ke + 1} tidak ada`);
    if (t[0]?.join("|") !== kepala) salah(berkas, `kepala tabel Langkah 1 "${kepala}" berubah`);
    return t.slice(1);
  };
  const ya = (x: string) => (x === "Ya" ? true : x === "Tidak" ? false : salah(berkas, `kolom Benar "${x}"`));

  let langkah1: IsiLangkah1;
  if (bentuk === "dua" || bentuk === "beberapa" || bentuk === "kalimat") {
    const kepala = bentuk === "kalimat" ? "Kalimat situasi|Benar|Umpan balik" : "Pilihan|Benar|Umpan balik";
    const opsi = isiTabelL1(0, kepala).map(([t, benar, umpanBalik], i) => ({ id: `1${HURUF[i]}`, teks: t, benar: ya(benar), umpanBalik }));
    langkah1 = { bentuk, pertanyaan, petunjuk, opsi } as IsiLangkah1;
  } else if (bentuk === "kelompok") {
    const label = baris(l1, "Kelompok").split(" · ");
    const opsi = isiTabelL1(0, "Pernyataan|Kelompok|Umpan balik").map(([t, k, umpanBalik], i) => {
      const nomor = label.indexOf(k);
      if (nomor < 0) salah(berkas, `kelompok "${k}" tidak ada di baris Kelompok`);
      return { id: `1${HURUF[i]}`, teks: t, kelompok: nomor as 0 | 1, umpanBalik };
    });
    langkah1 = { bentuk, pertanyaan, petunjuk, kelompok: label, opsi } as IsiLangkah1;
  } else if (bentuk === "urut") {
    const isi = isiTabelL1(0, "Urutan|Langkah|Umpan balik");
    isi.forEach(([urutan], i) => urutan === String(i + 1) || salah(berkas, `urutan baris ke-${i + 1} bukan ${i + 1}`));
    const opsi = isi.map(([, t, umpanBalik], i) => ({ id: `1${HURUF[i]}`, teks: t, umpanBalik }));
    langkah1 = { bentuk, pertanyaan, petunjuk, opsi } as IsiLangkah1;
  } else if (bentuk === "pasang") {
    const kiri = isiTabelL1(0, "Butir kiri|Pasangan|Umpan balik");
    const kanan = isiTabelL1(1, "Nomor|Butir kanan");
    const opsi = kiri.map(([t, nomor, umpanBalik], i) => ({ id: `1${HURUF[i]}`, teks: t, pasangan: `1${HURUF[3 + Number(nomor)]}`, umpanBalik }));
    langkah1 = {
      bentuk,
      pertanyaan,
      petunjuk,
      opsi,
      kanan: kanan.map(([nomor, t], i) => {
        if (nomor !== String(i + 1)) salah(berkas, `nomor butir kanan ke-${i + 1} bukan ${i + 1}`);
        return { id: `1${HURUF[4 + i]}`, teks: t.replace(/ \(tidak berpasangan\)$/, "") };
      }),
    } as IsiLangkah1;
  } else {
    const kepingan = isiTabelL1(0, "Kepingan|Teks").map(([huruf, t], i) => {
      if (huruf !== "ABCDEF"[i]) salah(berkas, `huruf kepingan ke-${i + 1} bukan ${"ABCDEF"[i]}`);
      return { id: `1${HURUF[i]}`, teks: t };
    });
    const daftar = /Susunan benar:\n\n((?:\d+\. .+\n?)+)/.exec(l1)?.[1] ?? salah(berkas, "daftar Susunan benar tidak ada");
    const susunan = daftar
      .trim()
      .split("\n")
      .map((x) => (/^\d+\. ([A-F](?: [A-F])*) /.exec(x)?.[1] ?? salah(berkas, `baris susunan "${x}"`)).split(" ").map((h) => `1${HURUF["ABCDEF".indexOf(h)]}`));
    langkah1 = {
      bentuk,
      pertanyaan,
      petunjuk,
      awalan: baris(l1, "Awalan"),
      kepingan,
      susunan,
      umpanBalikBenar: baris(l1, "Umpan balik bila benar"),
      umpanBalikKeliru: baris(l1, "Umpan balik bila keliru"),
    } as IsiLangkah1;
  }

  const l2 = wajib("Langkah 2 — Bertindak");
  const baris2 = tabel(l2);
  if (baris2[0]?.join("|") !== "Pilihan|Tingkat|Yang terjadi") salah(berkas, "kepala tabel Langkah 2 berubah");
  const kartu = new Map(tabel(wajib("Kartu dampak")).map(([k, v]) => [k, v]));
  const rujukan = tabel(wajib("Rujukan (perlu verifikasi)"));
  if (rujukan[0]?.slice(0, 3).join("|") !== "JR|Teks rujukan|Padanan Sehari") salah(berkas, "kepala tabel rujukan berubah");
  const panjang = tabel(wajib("Pemeriksaan panjang"));
  if (panjang[0]?.join("|") !== "Bagian|Karakter|Batas|Hasil") salah(berkas, "kepala tabel Pemeriksaan panjang berubah");

  return {
    kode,
    judul,
    bentukTeks,
    zona: `z${zona}` as ZonaId,
    topik,
    jenis,
    situasi,
    langkah1,
    langkah2: {
      pertanyaan: baris(l2, "Pertanyaan"),
      opsi: baris2.slice(1).map(([t, tingkat, terjadi], i) => ({ id: `2${HURUF[i]}`, teks: t, tingkat: TINGKAT[tingkat] ?? salah(berkas, `tingkat "${tingkat}"`), terjadi })),
    },
    kartu: {
      hak: kartu.get("Hak yang terdampak") ?? salah(berkas, "hak yang terdampak tidak ada"),
      kewajiban: kartu.get("Kewajiban terkait") ?? salah(berkas, "kewajiban terkait tidak ada"),
    },
    rujukan: rujukan.slice(1).map(([id, t, padanan]) => ({ id, teks: t, padanan })),
    panjang: panjang.slice(1).map(([nama, karakter, batas]) => ({ bagian: nama, karakter: Number(karakter), batas: Number(batas) })),
  };
}

export interface IsiNaskahTambahan2Md extends IsiNaskahTambahanMd {
  kejadian: { kode: string; zona: string; bentuk: string; judul: string; status: string; berkas: string }[];
  paket: { zona: string; kode: string; bentuk: string }[];
  dipakaiUlang: { id: string; teks: string; dipakaiDi: string[] }[];
  gambar: string[];
}

/** Tabel di naskah/tambahan/NASKAH-TAMBAHAN-2.md (P-21, P-23). */
export function uraiNaskahTambahan2Md(): IsiNaskahTambahan2Md {
  const berkas = `${FOLDER_NASKAH_TAMBAHAN}/NASKAH-TAMBAHAN-2.md`;
  const isiBerkas = bacaRepo(berkas);
  const b = bagian(isiBerkas);
  const wajib = (nama: string) => b.get(nama) ?? salah(berkas, `bagian "${nama}" tidak ada`);
  const [daftar, ...sub] = wajib("Pustaka rujukan tambahan kedua").split(/^### /m);
  const anak = (judul: string) => sub.find((x) => x.startsWith(judul)) ?? salah(berkas, `bagian "${judul}" tidak ada`);
  return {
    kejadian: isiTabel(berkas, wajib("Kejadian"), "Kode|Zona|Bentuk|Judul|Giliran|Status|Berkas").map(([kode, zona, bentuk, judul, , status, tautan]) => ({
      kode,
      zona,
      bentuk,
      judul,
      status,
      berkas: tautan,
    })),
    setTokoh: new Map(
      isiTabel(berkas, wajib("Set tokoh dan latar titik"), "Kode|Zona|Kunci `setTokoh`|Latar di naskah|Catatan").map(([kode, zona, kunci]) => [
        kode,
        { zona, kunci: [...kunci.matchAll(/`([^`]+)`/g)].map((m) => m[1]), sel: kunci },
      ]),
    ),
    paket: isiTabel(berkas, wajib("Paket variasi 8"), "Zona|Kode|Bentuk|Naskah").map(([zona, kode, bentuk]) => ({ zona, kode: kode.split(" ")[0], bentuk })),
    pustaka: isiTabel(berkas, daftar, "JR|Teks rujukan|Dokumen sumber|Padanan Sehari|Dipakai di|Pra-pemeriksaan agen|Status").map(([id, t, dokumen, padanan, dipakai]) => ({
      id,
      teks: t,
      dokumen,
      padanan,
      dipakaiDi: dipakai.split(/,\s*/),
    })),
    dipakaiUlang: isiTabel(berkas, anak("Rujukan yang dipakai ulang"), "JR|Teks rujukan|Dipakai di kejadian baru").map(([id, t, dipakai]) => ({
      id,
      teks: t,
      dipakaiDi: dipakai.split(/,\s*/),
    })),
    sumberCatatan: new Map(isiTabel(berkas, anak("Sumber dan catatan untuk pustaka konsol"), "JR|Sumber|Catatan untuk Peninjau").map(([id, sumber, catatan]) => [id, { sumber, catatan }])),
    gambar: [...wajib("Tangkapan layar pratinjau").matchAll(/\]\((pratinjau\/[^)]+\.png)\)/g)].map((m) => m[1]),
  };
}

/**
 * Panjang dan batas satu baris "Pemeriksaan panjang" naskah bentuk JS-27, dihitung ulang dari isi naskah, atau null
 * bila nama barisnya tidak dikenali (P-24). Batasnya dari PANJANG_KONTEN.
 */
export function nilaiBagianPanjangBentuk(n: NaskahBentukTerurai, nama: string): { panjang: number; batas: number } | null {
  const P = PANJANG_KONTEN;
  const l1 = n.langkah1;
  const opsi = l1.bentuk === "susun" ? [] : (l1.opsi as { teks: string; umpanBalik: string; benar?: boolean }[]);
  const huruf = (x: string) => "ABCDEF".indexOf(x);
  const nomor = (x: string) => Number(x) - 1;
  const tingkat = TINGKAT_BAGIAN[/\((berisiko|tepat|kurang tepat)\)$/.exec(nama)?.[1] ?? ""];
  const opsi2 = n.langkah2.opsi.find((o) => o.tingkat === tingkat);
  const hasil = (teks: string | undefined, batas: number) => (teks === undefined ? null : { panjang: teks.length, batas });
  let m: RegExpExecArray | null;
  if (nama === "Judul") return hasil(n.judul, P.judul);
  if (/^Situasi \(\d kalimat\)$/.test(nama)) return hasil(n.situasi, P.situasi);
  if (nama === "Pertanyaan Langkah 1" || nama === "Pernyataan Langkah 1") return hasil(l1.pertanyaan, P.pertanyaan);
  if (nama === "Pertanyaan Langkah 2") return hasil(n.langkah2.pertanyaan, P.pertanyaan);
  if (nama === "Petunjuk") return hasil(l1.petunjuk, P.petunjuk);
  if ((m = /^Pilihan Langkah 1 ([A-D]) \((benar|keliru)\)$/.exec(nama))) {
    const o = opsi[huruf(m[1])];
    return o && o.benar === (m[2] === "benar") ? hasil(o.teks, P.opsi1) : null;
  }
  if ((m = /^Umpan balik ([A-D])$/.exec(nama))) return hasil(opsi[huruf(m[1])]?.umpanBalik, P.umpanBalik);
  if ((m = /^Kalimat situasi (\d) \((benar|keliru)\)$/.exec(nama))) {
    const o = opsi[nomor(m[1])];
    return o && o.benar === (m[2] === "benar") ? hasil(o.teks, P.opsiKalimat) : null;
  }
  if ((m = /^Umpan balik (kalimat|pernyataan|langkah) (\d)$/.exec(nama))) return hasil(opsi[nomor(m[2])]?.umpanBalik, P.umpanBalik);
  if ((m = /^Label kelompok (\d)$/.exec(nama)) && l1.bentuk === "kelompok") return hasil(l1.kelompok[nomor(m[1])], P.labelKelompok);
  if ((m = /^Pernyataan (\d) \((.+)\)$/.exec(nama)) && l1.bentuk === "kelompok") {
    const o = l1.opsi[nomor(m[1])];
    return o && l1.kelompok[o.kelompok] === m[2] ? hasil(o.teks, P.pernyataan) : null;
  }
  if ((m = /^Langkah (\d)$/.exec(nama)) && l1.bentuk === "urut") return hasil(l1.opsi[nomor(m[1])]?.teks, P.langkahUrut);
  if ((m = /^Butir kiri ([A-C])$/.exec(nama)) && l1.bentuk === "pasang") return hasil(l1.opsi[huruf(m[1])]?.teks, P.butirKiri);
  if ((m = /^Butir kanan (\d)$/.exec(nama)) && l1.bentuk === "pasang") return hasil(l1.kanan[nomor(m[1])]?.teks, P.butirKanan);
  if ((m = /^Umpan balik butir ([A-C])$/.exec(nama)) && l1.bentuk === "pasang") return hasil(l1.opsi[huruf(m[1])]?.umpanBalik, P.umpanBalik);
  if (nama === "Awalan" && l1.bentuk === "susun") return hasil(l1.awalan, P.awalan);
  if ((m = /^Kepingan ([A-F])$/.exec(nama)) && l1.bentuk === "susun") return hasil(l1.kepingan[huruf(m[1])]?.teks, P.kepingan);
  if (nama === "Umpan balik bila benar" && l1.bentuk === "susun") return hasil(l1.umpanBalikBenar, P.umpanBalik);
  if (nama === "Umpan balik bila keliru" && l1.bentuk === "susun") return hasil(l1.umpanBalikKeliru, P.umpanBalik);
  if (nama.startsWith("Pilihan Langkah 2")) return hasil(opsi2?.teks, P.opsi2);
  if (nama.startsWith("Yang terjadi")) return hasil(opsi2?.terjadi, P.terjadi);
  if (nama === "Kartu: hak yang terdampak") return hasil(n.kartu.hak, P.hak);
  if (nama === "Kartu: kewajiban terkait") return hasil(n.kartu.kewajiban, P.kewajiban);
  return null;
}

// ---------------------------------------------------------------------------------------------
// Semai tambahan ketiga (spesifikasi JS-05-semai-tambahan-3, P-21, P-24)

export function bacaBankTambahan3(): { teks: string; bank: BankAwal } {
  const teks = readFileSync(jalurRepo(JALUR_BANK_TAMBAHAN_3), "utf8");
  return { teks, bank: JSON.parse(teks) as BankAwal };
}

export interface IsiNaskahTambahan3Md extends Omit<IsiNaskahTambahan2Md, "paket"> {
  /** Tabel "Susunan Paket variasi 40": satu baris per zona, lima kejadian per baris, berurutan menurut kolom. */
  susunan: { zona: string; kode: string; bentuk: string; baru: boolean }[];
  /** Kode di baris "Isi" tabel "Paket variasi 40", dengan rentang "K-a sampai K-b" dibuka. */
  isiPaket: string[];
  /** Nama dan deskripsi di tabel "Paket variasi 40". */
  namaPaket: string;
  deskripsiPaket: string;
}

/** Tabel di naskah/tambahan/NASKAH-TAMBAHAN-3.md (P-21, P-24). */
export function uraiNaskahTambahan3Md(): IsiNaskahTambahan3Md {
  const berkas = `${FOLDER_NASKAH_TAMBAHAN}/NASKAH-TAMBAHAN-3.md`;
  const isiBerkas = bacaRepo(berkas);
  const b = bagian(isiBerkas);
  const wajib = (nama: string) => b.get(nama) ?? salah(berkas, `bagian "${nama}" tidak ada`);
  const [daftar, ...sub] = wajib("Pustaka rujukan tambahan ketiga").split(/^### /m);
  const anak = (judul: string) => sub.find((x) => x.startsWith(judul)) ?? salah(berkas, `bagian "${judul}" tidak ada`);
  const susunan = isiTabel(berkas, wajib("Susunan Paket variasi 40"), "Zona|Kejadian 1|Kejadian 2|Kejadian 3|Kejadian 4|Kejadian 5").flatMap(([zona, ...sel]) =>
    sel.map((x) => {
      const m = /^(\*\*)?(K-\d{2,3})\1? (.+)$/.exec(x) ?? salah(berkas, `sel susunan paket "${x}" tidak terbaca`);
      return { zona, kode: m[2], bentuk: m[3], baru: m[1] === "**" };
    }),
  );
  // Tabel paket berkepala kosong ("| | |"), jadi barisnya dibaca langsung: kolom pertama nama baris, kolom kedua isinya.
  const paket = new Map(tabel(wajib("Paket variasi 40")).map(([kunci, nilai]) => [kunci, nilai]));
  const isiPaket = (paket.get("Isi") ?? salah(berkas, 'baris "Isi" paket tidak ada')).split(/, (?:dan )?|,? dan /).flatMap((x) => {
    const rentang = /^K-(\d+) sampai K-(\d+)$/.exec(x);
    if (!rentang) return [x];
    const [awal, akhir] = [Number(rentang[1]), Number(rentang[2])];
    return Array.from({ length: akhir - awal + 1 }, (_, i) => `K-${String(awal + i).padStart(2, "0")}`);
  });
  return {
    kejadian: isiTabel(berkas, wajib("Kejadian"), "Kode|Zona|Bentuk|Judul|Giliran|Status|Berkas").map(([kode, zona, bentuk, judul, , status, tautan]) => ({
      kode,
      zona,
      bentuk,
      judul,
      status,
      berkas: tautan,
    })),
    setTokoh: new Map(
      isiTabel(berkas, wajib("Set tokoh dan latar titik"), "Kode|Zona|Kunci `setTokoh`|Latar di naskah|Catatan").map(([kode, zona, kunci]) => [
        kode,
        { zona, kunci: [...kunci.matchAll(/`([^`]+)`/g)].map((m) => m[1]), sel: kunci },
      ]),
    ),
    susunan,
    isiPaket,
    namaPaket: paket.get("Nama") ?? salah(berkas, 'baris "Nama" paket tidak ada'),
    deskripsiPaket: paket.get("Deskripsi") ?? salah(berkas, 'baris "Deskripsi" paket tidak ada'),
    pustaka: isiTabel(berkas, daftar, "JR|Teks rujukan|Dokumen sumber|Padanan Sehari|Dipakai di|Pra-pemeriksaan agen|Status").map(([id, t, dokumen, padanan, dipakai]) => ({
      id,
      teks: t,
      dokumen,
      padanan,
      dipakaiDi: dipakai.split(/,\s*/),
    })),
    dipakaiUlang: isiTabel(berkas, anak("Rujukan yang dipakai ulang"), "JR|Teks rujukan|Dipakai di kejadian baru").map(([id, t, dipakai]) => ({
      id,
      teks: t,
      dipakaiDi: dipakai.split(/,\s*/),
    })),
    sumberCatatan: new Map(isiTabel(berkas, anak("Sumber dan catatan untuk pustaka konsol"), "JR|Sumber|Catatan untuk Peninjau").map(([id, sumber, catatan]) => [id, { sumber, catatan }])),
    gambar: [...wajib("Tangkapan layar pratinjau").matchAll(/\]\((pratinjau\/[^)]+\.png)\)/g)].map((m) => m[1]),
  };
}
