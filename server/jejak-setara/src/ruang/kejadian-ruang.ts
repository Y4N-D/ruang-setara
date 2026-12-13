// Aturan kejadian di ruang (spesifikasi JS-08, P-2, P-8 sampai P-12, P-26 sampai P-33, P-55, P-56, P-62;
// Architecture 8.3 dan 8.4). Murni: tanpa API Workers, jam, atau acak langsung. Inti ruang (inti-ruang.ts) memakai
// fungsi-fungsi ini untuk penempatan, keterlihatan, urutan dan id pilihan per pemain, kunci, poin, skor, dan isi pesan.
import { acakBerbenih, benih, kocok } from "../../../../app/jejak-setara/inti/acak";
import { jarak, JANGKAUAN_PERIKSA_PX, langkah1Tepat, POIN, poinLangkah1, rincianLangkah1, tempatkanKejadian, terlihatDiLayar } from "../../../../app/jejak-setara/inti/aturan";
import { bentukLangkah1 } from "../../../../app/jejak-setara/inti/konten/skema";
import { pusatUbin } from "../../../../app/jejak-setara/inti/peta";
import { bentukBanyak, PROTOKOL_VERSI, type PesanPemain, type PesanServerPemain } from "../../../../app/jejak-setara/inti/protokol";
import type { BentukLangkah1, Butir1, IsiKejadian, KejadianRuang, Posisi, Tingkat, TitikPeta, ZonaId } from "../../../../app/jejak-setara/inti/tipe";
import { butirLangkah1 } from "../../../../app/jejak-setara/inti/tipe";

/** Paket inti 16 yang dimuat ruang coba (P-1): sama dengan idPaket("Paket inti 16") di semai.mjs. */
export const PAKET_RUANG_COBA = "9880c4d5-8294-51c9-971a-e95531a2e039";
/** Jarak paling singkat antardua `pribadi` karena peringkat berubah oleh pemain lain (P-56). */
export const JEDA_PRIBADI_MS = 2000;
/** Abjad id pilihan per pemain: 8 karakter a-z0-9 (P-29). */
const ABJAD_ID = "abcdefghijklmnopqrstuvwxyz0123456789";

type PesanServer<T extends PesanServerPemain["t"]> = Extract<PesanServerPemain, { t: T }>;

/** Isi satu kejadian yang dibawa permintaan /inisialisasi (P-3), sebelum titiknya ditentukan. */
export interface KejadianMasuk {
  kode: string;
  versiId: string;
  isi: IsiKejadian;
  rujukan: string[];
}

export type StatusJawaban = "langkah1" | "langkah2" | "selesai";

/** Satu jawaban pemain untuk satu kejadian (P-27, P-29, P-31, P-32; tabel `jawaban` SQLite ruang, P-60). */
export interface JawabanRuang {
  pemainId: string;
  kode: string;
  /** Indeks pilihan di isi kejadian untuk setiap posisi tampil (P-29). */
  urutan1: number[];
  urutan2: number[];
  /** Id pilihan milik pemain ini untuk setiap posisi tampil (P-29). */
  id1: string[];
  id2: string[];
  /** JS-27c (P-39): hanya Pasangkan; indeks butir kanan di isi dan id miliknya menurut urutan tampil. */
  urutanKanan?: number[];
  idKanan?: string[];
  status: StatusJawaban;
  langkah1Opsi: string | null; // id asli 1a–1d; JS-27: jawaban ringkas per bentuk (P-41)
  langkah1Benar: boolean | null; // JS-27 (P-14): poin Langkah 1 = 40
  langkah2Opsi: string | null; // id asli 2a–2c
  tingkat: Tingkat | null;
  poin: number; // Langkah 1 + Langkah 2; JS-27 (P-15): sebelum Langkah 2 dikunci berisi poin Langkah 1 saja
  dibukaPada: number;
  langkah1Pada: number | null;
  langkah2Pada: number | null;
}

/** Ruang lebih dari 50 pemain memakai dua titik aktif per kejadian (P-9). */
export function jumlahTitikRuang(batasPemain: number): 1 | 2 {
  return batasPemain > 50 ? 2 : 1;
}

/**
 * Kejadian menurut urutan paket, tanpa kejadian yang zonanya tidak punya cukup titik lagi (P-2): setiap kejadian
 * memakai `jumlahTitik` titik zonanya, dan kejadian yang tidak kebagian dilewati.
 */
export function saringMenurutTitik<T extends { isi: Pick<IsiKejadian, "zona"> }>(
  daftar: readonly T[],
  titikPerZona: Readonly<Partial<Record<ZonaId, readonly unknown[]>>>,
  jumlahTitik: 1 | 2,
): T[] {
  const terpakai = new Map<ZonaId, number>();
  const hasil: T[] = [];
  for (const k of daftar) {
    const zona = k.isi.zona;
    const sudah = terpakai.get(zona) ?? 0;
    if (sudah + jumlahTitik > (titikPerZona[zona]?.length ?? 0)) continue;
    terpakai.set(zona, sudah + jumlahTitik);
    hasil.push(k);
  }
  return hasil;
}

/** Penempatan ruang (P-9): satu atau dua titik per kejadian, berbenih ruang, sama bagi semua pemain. */
export function tempatkanRuang(
  benihRuang: number,
  titikPerZona: Readonly<Partial<Record<ZonaId, readonly TitikPeta[]>>>,
  masuk: readonly KejadianMasuk[],
  jumlahTitik: 1 | 2,
): KejadianRuang[] {
  const letak = tempatkanKejadian(
    benihRuang,
    titikPerZona,
    masuk.map((k) => ({ kode: k.kode, zona: k.isi.zona })),
    jumlahTitik,
  );
  return masuk.map((k, i) => {
    const l = letak[i];
    return { kode: k.kode, versiId: k.versiId, isi: k.isi, rujukan: [...k.rujukan], titik: l.titikKedua ? [l.titik, l.titikKedua] : [l.titik] };
  });
}

/** Pusat titik dalam piksel logis (16x + 8, 16y + 8). */
export function pusatTitik(t: Pick<TitikPeta, "x" | "y">): Posisi {
  return { x: pusatUbin(t.x), y: pusatUbin(t.y) };
}

/** Titik aktif kejadian `k` yang paling dekat dengan posisi dan paling jauh 32 piksel; null bila tidak ada (P-26). */
export function titikDalamJangkauan(posisi: Posisi, k: Pick<KejadianRuang, "titik">): TitikPeta | null {
  let terbaik: TitikPeta | null = null;
  let jarakTerbaik = Infinity;
  for (const t of k.titik) {
    const d = jarak(posisi, pusatTitik(t));
    if (d <= JANGKAUAN_PERIKSA_PX && d < jarakTerbaik) {
      terbaik = t;
      jarakTerbaik = d;
    }
  }
  return terbaik;
}

/** Titik aktif yang masuk kotak pandangan pemain dan belum tercatat terlihat olehnya (P-10). */
export function titikBaruTerlihat(
  posisi: Posisi,
  kejadian: readonly KejadianRuang[],
  sudah: ReadonlySet<string>,
  lebarPetaPx: number,
  tinggiPetaPx: number,
): { k: KejadianRuang; titik: TitikPeta }[] {
  const hasil: { k: KejadianRuang; titik: TitikPeta }[] = [];
  for (const k of kejadian) {
    for (const t of k.titik) {
      if (sudah.has(t.id)) continue;
      if (terlihatDiLayar(posisi, pusatTitik(t), lebarPetaPx, tinggiPetaPx)) hasil.push({ k, titik: t });
    }
  }
  return hasil;
}

/**
 * Urutan dan id pilihan satu pemain untuk satu kejadian (P-29): urutan dikocok dengan benih (benihRuang, pemainId,
 * kode, "1" atau "2"), dan tujuh id 8 karakter diambil dari pembangkit berbenih (…, "id"); id kembar diambil ulang.
 * JS-27 (P-39): Dua pilihan dan Pilih kalimat tidak diacak; Langkah 1-nya memakai id pertama dari keempat id Langkah 1,
 * sehingga Pilih satu menghasilkan urutan dan id yang sama persis dengan v1.2.
 */
export function urutanPilihan(
  benihRuang: number,
  pemainId: string,
  kode: string,
  bentuk: BentukLangkah1 = "satu",
  jumlah1 = 4,
): Pick<JawabanRuang, "urutan1" | "urutan2" | "id1" | "id2" | "urutanKanan" | "idKanan"> {
  const pasang = bentuk === "pasang";
  // JS-27d (P-39): Susun kata mengacak 4–6 kepingan (`jumlah1`) dan mengambil id kepingan kelima dan keenam sesudah
  // ketujuh id lama, sehingga empat kepingan memakai urutan dan id yang sama dengan Pilih satu.
  const n1 = bentuk === "susun" ? jumlah1 : 4;
  const urutan1 = bentuk === "dua" ? [0, 1] : bentuk === "kalimat" ? [0, 1, 2] : kocok(pasang ? [0, 1, 2] : Array.from({ length: n1 }, (_, i) => i), benih(benihRuang, pemainId, kode, "1"));
  const urutan2 = kocok([0, 1, 2], benih(benihRuang, pemainId, kode, "2"));
  const acak = acakBerbenih(benih(benihRuang, pemainId, kode, "id"));
  const id: string[] = [];
  // JS-27 (P-39): tujuh id lama diambil lebih dulu; Pasangkan mengambil 3 id tambahan sesudahnya (7 id Langkah 1).
  while (id.length < (pasang ? 10 : 7 + Math.max(0, n1 - 4))) {
    let s = "";
    for (let i = 0; i < 8; i++) s += ABJAD_ID[Math.floor(acak() * ABJAD_ID.length)];
    if (!id.includes(s)) id.push(s);
  }
  const dasar = { urutan1, urutan2, id1: n1 > 4 ? [...id.slice(0, 4), ...id.slice(7)] : id.slice(0, urutan1.length), id2: id.slice(4, 7) };
  if (!pasang) return dasar;
  return { ...dasar, urutanKanan: kocok([0, 1, 2, 3], benih(benihRuang, pemainId, kode, "1k")), idKanan: [id[3], ...id.slice(7)] };
}

/** Jawaban baru saat kejadian pertama kali dibuka pemain (P-27). JS-27: `isi` menentukan bentuk Langkah 1 (P-39). */
export function jawabanBaru(benihRuang: number, pemainId: string, kode: string, sekarang: number, isi?: Pick<IsiKejadian, "langkah1">): JawabanRuang {
  return {
    pemainId,
    kode,
    ...urutanPilihan(benihRuang, pemainId, kode, isi ? bentukLangkah1(isi) : "satu", isi ? butirLangkah1(isi.langkah1).length : 4),
    status: "langkah1",
    langkah1Opsi: null,
    langkah1Benar: null,
    langkah2Opsi: null,
    tingkat: null,
    poin: 0,
    dibukaPada: sekarang,
    langkah1Pada: null,
    langkah2Pada: null,
  };
}

/** Pilihan isi kejadian untuk id pilihan milik pemain; null bila id tidak dikenal (P-31, P-32). */
export function pilihanDariId<T>(opsi: readonly T[], urutan: readonly number[], idPemain: readonly string[], opsiId: string): T | null {
  const posisi = idPemain.indexOf(opsiId);
  return posisi < 0 ? null : (opsi[urutan[posisi]] ?? null);
}

/**
 * Isian `kunci_1` (P-40): `opsiId`, ditambah `pilihanIds` (Pilih beberapa, Urutkan, Susun kata), `kelompokIsi` (Kelompokkan), atau
 * `pasanganIsi` (Pasangkan).
 */
export type IsianKunci1 = Pick<Extract<PesanPemain, { t: "kunci_1" }>, "opsiId" | "pilihanIds" | "kelompokIsi" | "pasanganIsi">;

/**
 * JS-27 (P-40, P-41, P-43): jawaban ringkas berisi id asli dari isian `kunci_1`, atau null bila isiannya tidak cocok
 * dengan bentuk kejadian, memuat id yang bukan milik pemain itu, atau tidak memenuhi syarat kunci. `opsiId` harus id
 * pertama isian. `tetap` = butir Kelompokkan yang dikunci Petunjuk (`{id asli}:{nilai}`), diterapkan sebelum menilai.
 */
export function jawabanKunci1(k: KejadianRuang, j: Pick<JawabanRuang, "urutan1" | "id1" | "urutanKanan" | "idKanan">, isian: IsianKunci1, tetap?: string): string | null {
  const l1 = k.isi.langkah1;
  const opsi: readonly Butir1[] = butirLangkah1(l1);
  const asli = (id: string) => pilihanDariId(opsi, j.urutan1, j.id1, id)?.id;
  const bentuk = l1.bentuk;
  const { pilihanIds: ids, kelompokIsi: kel, pasanganIsi: pas } = isian;
  if (pas && bentuk !== "pasang") return null;
  if (bentuk === "urut" || bentuk === "susun") {
    // JS-27c (P-26, P-40): keempat langkah tepat sekali menurut urutan jawaban; langkah dari Petunjuk menjadi nomor 1.
    // JS-27d (P-28): Susun kata sama, dengan semua kepingan; kepingan dari Petunjuk ditempatkan di awal.
    if (!ids || kel || ids[0] !== isian.opsiId || ids.length !== opsi.length || new Set(ids).size !== ids.length) return null;
    const a = ids.map(asli);
    if (!a.every((x): x is string => x !== undefined)) return null;
    const tId = tetap?.split(":")[0];
    const urut = tId && a.includes(tId) ? [tId, ...a.filter((x) => x !== tId)] : a;
    return urut.join(",");
  }
  if (bentuk === "pasang") {
    // JS-27c (P-27, P-40): ketiga butir kiri tepat sekali, masing-masing dengan butir kanan berbeda; butir kanan yang
    // dicoret Petunjuk tidak bisa dipakai.
    if (l1.bentuk !== "pasang" || !pas || ids || kel || pas[0]?.kiri !== isian.opsiId || !j.urutanKanan || !j.idKanan) return null;
    const kanan = (id: string) => pilihanDariId(l1.kanan, j.urutanKanan ?? [], j.idKanan ?? [], id)?.id;
    const m = new Map(pas.map((x) => [asli(x.kiri), kanan(x.kanan)]));
    const dipakai = [...m.values()];
    if (m.size !== opsi.length || !opsi.every((o) => m.has(o.id)) || dipakai.some((x) => x === undefined || x === tetap) || new Set(dipakai).size !== dipakai.length) return null;
    return opsi.map((o) => `${o.id}:${m.get(o.id)}`).join(",");
  }
  if (bentuk === "beberapa") {
    const a = ids && !kel && ids[0] === isian.opsiId && new Set(ids).size === ids.length ? ids.map(asli) : [undefined];
    return a.every(Boolean) ? opsi.filter((o) => a.includes(o.id)).map((o) => o.id).join(",") : null;
  }
  if (bentuk === "kelompok") {
    if (!kel || ids || kel[0]?.id !== isian.opsiId) return null;
    const m = new Map(kel.map((x) => [asli(x.id), x.k as number]));
    const [tId, tNilai] = tetap ? tetap.split(":") : [];
    if (tId) m.set(tId, Number(tNilai));
    return m.size === opsi.length && opsi.every((o) => m.has(o.id)) ? opsi.map((o) => `${o.id}:${m.get(o.id)}`).join(",") : null;
  }
  return ids || kel ? null : (asli(isian.opsiId) ?? null);
}

/** Mengunci Langkah 1 (P-31). Mengembalikan jawaban baru, atau null bila isian tidak sah (JS-27, P-40). */
export function kunciLangkah1(k: KejadianRuang, j: JawabanRuang, isian: IsianKunci1 | string, sekarang: number, tetap?: string): JawabanRuang | null {
  if (j.status !== "langkah1") return null;
  const jawaban = jawabanKunci1(k, j, typeof isian === "string" ? { opsiId: isian } : isian, tetap);
  if (jawaban === null) return null;
  // JS-27 (P-13 sampai P-15): poin Langkah 1 per bentuk disimpan di `poin` sampai Langkah 2 dikunci.
  const poin = poinLangkah1(k.isi.langkah1, jawaban);
  return {
    ...j,
    status: "langkah2",
    langkah1Opsi: jawaban,
    langkah1Benar: langkah1Tepat(poin),
    poin,
    langkah1Pada: sekarang,
  };
}

/** JS-27 (P-15): poin Langkah 1 sebuah jawaban; sesudah Langkah 2 dikunci, poin tingkatnya dikurangkan. */
export function poinLangkah1Jawaban(j: Pick<JawabanRuang, "poin" | "status" | "tingkat">): number {
  return j.status === "selesai" && j.tingkat !== null ? Math.max(0, j.poin - POIN[j.tingkat]) : j.poin;
}

/** Mengunci Langkah 2 (P-32). Mengembalikan jawaban baru, atau null bila id pilihan tidak sah. */
export function kunciLangkah2(k: KejadianRuang, j: JawabanRuang, opsiId: string, sekarang: number): JawabanRuang | null {
  if (j.status !== "langkah2") return null;
  const pilihan = pilihanDariId(k.isi.langkah2.opsi, j.urutan2, j.id2, opsiId);
  if (!pilihan) return null;
  return {
    ...j,
    status: "selesai",
    langkah2Opsi: pilihan.id,
    tingkat: pilihan.tingkat,
    poin: j.poin + POIN[pilihan.tingkat], // JS-27 (P-15): poin Langkah 1 yang tersimpan, ditambah poin tingkat
    langkah2Pada: sekarang,
  };
}

// ---------------------------------------------------------------------------------------------
// Isi pesan (P-11, P-28, P-31, P-32)

export function pesanTerlihat(k: KejadianRuang, t: TitikPeta): PesanServer<"kejadian_terlihat"> {
  return { v: PROTOKOL_VERSI, t: "kejadian_terlihat", kejadianId: k.kode, x: t.x, y: t.y, setTokoh: [...k.isi.setTokoh] };
}

export function pesanTerbuka(k: KejadianRuang, j: JawabanRuang): PesanServer<"kejadian_terbuka"> {
  const l1 = k.isi.langkah1;
  return {
    v: PROTOKOL_VERSI,
    t: "kejadian_terbuka",
    kejadianId: k.kode,
    judul: k.isi.judul,
    situasi: k.isi.situasi,
    setTokoh: [...k.isi.setTokoh],
    pertanyaan1: k.isi.langkah1.pertanyaan,
    // JS-27: isian `bentuk` hanya untuk bentuk baru, sehingga pesan Pilih satu sama persis dengan v1.2.
    ...(k.isi.langkah1.bentuk ? { bentuk: k.isi.langkah1.bentuk } : {}),
    opsi1: j.urutan1.map((i, p) => ({ id: j.id1[p], teks: butirLangkah1(k.isi.langkah1)[i].teks })),
    ...(k.isi.langkah1.bentuk === "kelompok" ? { kelompok1: k.isi.langkah1.kelompok } : {}), // JS-27b (P-25)
    ...(l1.bentuk === "pasang" ? { kanan1: (j.urutanKanan ?? []).map((i, p) => ({ id: j.idKanan?.[p] ?? "", teks: l1.kanan[i].teks })) } : {}), // JS-27c (P-27)
    ...(l1.bentuk === "susun" && l1.awalan ? { awalan1: l1.awalan } : {}), // JS-27d (P-28)
    langkah: j.status === "langkah1" ? 1 : 2,
  };
}

/**
 * JS-09 (P-28, P-30): `petunjuk` berisi kalimat petunjuk isi kejadian ruang dan id pilihan milik pemain untuk pilihan
 * yang dicoret (`opsiAsli` = id asli 1a–1d); null bila id asli itu tidak ada di isi. JS-27 (P-29, P-41): `opsiAsli`
 * kosong berarti Petunjuk tanpa efek (Dua pilihan), atau dengan jumlah jawaban benar (Pilih beberapa); `{id asli}:{nilai}`
 * adalah butir yang dikunci Petunjuk (Kelompokkan), dikirim sebagai `tetap` dengan id milik pemain.
 */
export function pesanPetunjuk(k: KejadianRuang, j: JawabanRuang, opsiAsli: string): PesanServer<"petunjuk"> | null {
  const l1 = k.isi.langkah1;
  const dasar: PesanServer<"petunjuk"> = { v: PROTOKOL_VERSI, t: "petunjuk", kejadianId: k.kode, kalimat: l1.petunjuk };
  const opsi: readonly Butir1[] = butirLangkah1(l1);
  if (l1.bentuk === "beberapa") return { ...dasar, jumlahBenar: opsi.filter((o) => o.benar).length === 3 ? 3 : 2 };
  if (opsiAsli === "") return dasar;
  if (l1.bentuk === "pasang") {
    // JS-27c (P-29): butir kanan yang tidak berpasangan dicoret.
    const p = (j.urutanKanan ?? []).findIndex((i) => l1.kanan[i]?.id === opsiAsli);
    return p < 0 || !j.idKanan ? null : { ...dasar, opsiDicoret: j.idKanan[p] };
  }
  const [idAsli, nilai] = opsiAsli.split(":");
  const posisi = j.urutan1.findIndex((i) => opsi[i]?.id === idAsli);
  if (posisi < 0) return null;
  return nilai === undefined ? { ...dasar, opsiDicoret: j.id1[posisi] } : { ...dasar, tetap: { id: j.id1[posisi], nilai: Number(nilai) } };
}

/** `hasil_1` dari jawaban yang Langkah 1-nya sudah dikunci; juga untuk ulangan saat dibuka lagi (KT-13). */
export function pesanHasil1(k: KejadianRuang, j: JawabanRuang): PesanServer<"hasil_1"> {
  const l1 = k.isi.langkah1;
  const opsi: readonly Butir1[] = butirLangkah1(l1);
  const benar = j.langkah1Benar === true;
  const dasar = {
    v: PROTOKOL_VERSI as typeof PROTOKOL_VERSI,
    t: "hasil_1" as const,
    ...(l1.bentuk ? { bentuk: l1.bentuk } : {}), // JS-27 (P-42)
    benar,
    poin: poinLangkah1Jawaban(j), // JS-27 (P-13): poin Langkah 1 per bentuk
    pertanyaan2: k.isi.langkah2.pertanyaan,
    opsi2: j.urutan2.map((i, p) => ({ id: j.id2[p], teks: k.isi.langkah2.opsi[i].teks })),
  };
  // JS-27b (P-31, P-42): rincian per butir (urutan tampil; Urutkan menurut urutan benar; Susun kata per posisi), dengan id milik pemain;
  // `opsiBenar` = id butir pertama rincian. JS-27c: `kamu` dan `tepat` Pasangkan berisi id butir kanan milik pemain.
  if (bentukBanyak(l1.bentuk)) {
    const r = rincianLangkah1(l1, j.langkah1Opsi ?? "", j.urutan1.map((i) => opsi[i].id));
    const idPemain = (asli: string) => j.id1[j.urutan1.findIndex((i) => opsi[i].id === asli)] ?? "";
    const kanan = l1.bentuk === "pasang" ? l1.kanan : [];
    const idKanan = (asli: string) => (asli === "" ? "" : (j.idKanan?.[(j.urutanKanan ?? []).findIndex((i) => kanan[i]?.id === asli)] ?? ""));
    // JS-27d (P-42): Susun kata berisi id kepingan milik pemain di `kamu` dan `tepat`.
    const ubah = (x: string) => (l1.bentuk === "pasang" ? idKanan(x) : l1.bentuk === "susun" ? (x === "" ? "" : idPemain(x)) : x);
    const rincian1 = r.rincian.map((x) => ({ id: idPemain(x.id), kamu: ubah(x.kamu), tepat: ubah(x.tepat) }));
    return { ...dasar, opsiBenar: rincian1[0]?.id ?? j.id1[0], umpanBalik: r.umpanBalik, rincian1 };
  }
  const posisiBenar = j.urutan1.findIndex((i) => opsi[i].benar);
  const dipilih = opsi.find((o) => o.id === j.langkah1Opsi) ?? opsi[j.urutan1[0]];
  const pesan: PesanServer<"hasil_1"> = { ...dasar, opsiBenar: j.id1[posisiBenar], umpanBalik: dipilih.umpanBalik };
  if (!benar) pesan.umpanBalikBenar = opsi[j.urutan1[posisiBenar]].umpanBalik;
  return pesan;
}

export function pesanHasil2(k: KejadianRuang, j: JawabanRuang): PesanServer<"hasil_2"> {
  const opsi = k.isi.langkah2.opsi;
  const dipilih = opsi.find((o) => o.id === j.langkah2Opsi) ?? opsi[j.urutan2[0]];
  return {
    v: PROTOKOL_VERSI,
    t: "hasil_2",
    tingkat: dipilih.tingkat,
    poin: POIN[dipilih.tingkat],
    terjadi: dipilih.terjadi,
    opsiTepat: j.urutan2.flatMap((i, p) => (opsi[i].tingkat === "tepat" ? [j.id2[p]] : [])),
    kartu: { hak: k.isi.kartu.hak, kewajiban: k.isi.kartu.kewajiban, rujukan: [...k.rujukan] },
  };
}

// ---------------------------------------------------------------------------------------------
// Skor (P-55)

export interface SkorPemain {
  skor: number;
  /** Waktu ronde tanpa jeda saat skor terakhir bertambah; 0 bila belum pernah bertambah. */
  waktuSkorMs: number;
  langkah1Benar: number;
  /** Jumlah kejadian yang kedua langkahnya sudah dikunci. */
  selesai: number;
}

/**
 * Skor satu pemain dari jawabannya (P-55, P-63). Skor bertambah saat Langkah 1 benar dikunci dan saat Langkah 2
 * bertingkat tepat atau kurang tepat dikunci; `waktuRondePada` mengubah jam server menjadi waktu ronde tanpa jeda.
 */
export function hitungSkor(jawaban: Iterable<JawabanRuang>, waktuRondePada: (jamServer: number) => number): SkorPemain {
  const h: SkorPemain = { skor: 0, waktuSkorMs: 0, langkah1Benar: 0, selesai: 0 };
  for (const j of jawaban) {
    h.skor += j.poin;
    if (j.langkah1Benar && j.langkah1Pada !== null) h.langkah1Benar++;
    // JS-27 (P-15): waktu skor bertambah saat Langkah 1 dikunci dengan poin lebih dari 0, tidak hanya saat 40.
    if (j.langkah1Pada !== null && j.status !== "langkah1" && poinLangkah1Jawaban(j) > 0) h.waktuSkorMs = Math.max(h.waktuSkorMs, waktuRondePada(j.langkah1Pada));
    if (j.status === "selesai") {
      h.selesai++;
      if (j.tingkat !== null && POIN[j.tingkat] > 0 && j.langkah2Pada !== null) h.waktuSkorMs = Math.max(h.waktuSkorMs, waktuRondePada(j.langkah2Pada));
    }
  }
  return h;
}

// ---------------------------------------------------------------------------------------------
// Kiriman ke D1 (P-62)

export interface BarisJawabanD1 {
  id: string; // "{pemainId}:{kode}"
  ruangId: string;
  pesertaId: string;
  kejadianVersiId: string;
  urutanOpsiJson: string; // {"langkah1": [id asli menurut urutan tampil], "langkah2": [...]}
  langkah1Opsi: string | null;
  langkah1Benar: number | null;
  petunjukDipakai: number;
  langkah2Opsi: string | null;
  tingkat: Tingkat | null;
  poin: number;
  dibukaPada: number;
  langkah1Pada: number | null;
  langkah2Pada: number | null;
}

/** JS-09 (P-45): `petunjukDipakai` 1 bila Petunjuk dipakai pemain itu untuk kejadian itu. */
export function barisJawabanD1(ruangId: string, k: KejadianRuang, j: JawabanRuang, petunjukDipakai = false): BarisJawabanD1 {
  return {
    id: `${j.pemainId}:${j.kode}`,
    ruangId,
    pesertaId: j.pemainId,
    kejadianVersiId: k.versiId,
    urutanOpsiJson: JSON.stringify({
      langkah1: j.urutan1.map((i) => butirLangkah1(k.isi.langkah1)[i].id),
      ...(k.isi.langkah1.bentuk === "pasang" ? { langkah1Kanan: (j.urutanKanan ?? []).map((i) => (k.isi.langkah1.bentuk === "pasang" ? k.isi.langkah1.kanan[i].id : "")) } : {}), // JS-27c (P-39)
      langkah2: j.urutan2.map((i) => k.isi.langkah2.opsi[i].id),
    }),
    langkah1Opsi: j.langkah1Opsi,
    langkah1Benar: j.langkah1Benar === null ? null : j.langkah1Benar ? 1 : 0,
    petunjukDipakai: petunjukDipakai ? 1 : 0,
    langkah2Opsi: j.langkah2Opsi,
    tingkat: j.tingkat,
    poin: j.poin,
    dibukaPada: j.dibukaPada,
    langkah1Pada: j.langkah1Pada,
    langkah2Pada: j.langkah2Pada,
  };
}
