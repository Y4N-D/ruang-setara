// Uji kecocokan bank tambahan ketiga dengan naskah K-57 sampai K-75 yang disetujui (spesifikasi
// JS-05-semai-tambahan-3, P-2 sampai P-6 dan P-21; AC-2). Naskah di naskah/tambahan/ dan NASKAH-TAMBAHAN-3.md tetap
// bentuk yang dinilai pemilik proyek, jadi setiap teks di bank tambahan ketiga harus sama huruf demi huruf dengan
// naskahnya, dan "Paket variasi 40" harus sama dengan susunan paket di NASKAH-TAMBAHAN-3.md.
import { existsSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  bacaBankAwal,
  bacaBankTambahan,
  bacaBankTambahan2,
  bacaBankTambahan3,
  BENTUK_NASKAH,
  FOLDER_NASKAH_TAMBAHAN,
  jalurRepo,
  nilaiBagianPanjangBentuk,
  uraiNaskahBentuk,
  uraiNaskahTambahan3Md,
  type NaskahBentukTerurai,
} from "./naskah-urai";

const { bank } = bacaBankTambahan3();
const { bank: bankAwal } = bacaBankAwal();
const { bank: bankTambahan1 } = bacaBankTambahan();
const { bank: bankTambahan2 } = bacaBankTambahan2();
const md = uraiNaskahTambahan3Md();
const KODE = Array.from({ length: 19 }, (_, i) => `K-${i + 57}`);
const ID = Array.from({ length: 16 }, (_, i) => `JR-${i + 58}`);
const naskah = KODE.map((kode) => uraiNaskahBentuk(kode));
const ISI_PAKET = ["K-01", "K-07", "K-09", "K-14", "K-16", ...Array.from({ length: 35 }, (_, i) => `K-${i + 41}`)];

/** Isi kejadian yang diharapkan dari naskah (P-2 sampai P-4, D-3). */
function harapan(n: NaskahBentukTerurai, setTokoh: string[]) {
  return {
    kode: n.kode,
    judul: n.judul,
    zona: n.zona,
    setTokoh,
    situasi: n.situasi,
    langkah1: n.langkah1,
    langkah2: n.langkah2,
    kartu: { hak: n.kartu.hak, kewajiban: n.kartu.kewajiban, rujukan: n.rujukan.map((r) => r.id) },
    topik: n.topik,
    jenis: n.jenis,
  };
}

describe("daftar naskah tambahan ketiga (P-21)", () => {
  it("folder naskah/tambahan/ berisi K-57 sampai K-75 di rentang K-57 ke atas", () => {
    const berkas = readdirSync(jalurRepo(FOLDER_NASKAH_TAMBAHAN))
      .filter((n) => /^K-\d{2,3}\.md$/.test(n))
      .map((n) => n.slice(0, -3))
      .filter((kode) => Number(kode.slice(2)) >= 57)
      .sort();
    expect(berkas).toEqual(KODE);
  });

  it("tabel Kejadian NASKAH-TAMBAHAN-3.md: 19 baris berurutan, judul, zona, dan bentuk sama dengan naskah, status Disetujui, tautan berkas", () => {
    expect(md.kejadian.map((k) => k.kode)).toEqual(KODE);
    for (const [i, k] of md.kejadian.entries()) {
      expect(k.judul, k.kode).toBe(naskah[i].judul);
      expect(k.zona, k.kode).toBe(`Z${naskah[i].zona.slice(1)}`);
      const dasar = (x: string) => x.replace(/ \(.*$/, "");
      expect(dasar(k.bentuk), k.kode).toBe(dasar(naskah[i].bentukTeks));
      expect(k.status, k.kode).toMatch(/^Disetujui \(\d{1,2} [A-Z][a-z]{2} \d{4}(, "Setuju: PB-3[a-d]")?\)$/);
      expect(k.berkas, k.kode).toBe(`[${k.kode}.md](${k.kode}.md)`);
    }
  });

  it("kode kejadian di bank tambahan ketiga sama dengan naskah, berurutan (P-1)", () => {
    expect(bank.kejadian.map((k) => k.kode)).toEqual(KODE);
  });

  it("tujuh bentuk terwakili seperti pembagian di Plan PB-3 (P-3)", () => {
    const jumlah: Record<string, number> = {};
    for (const n of naskah) {
      const b = n.langkah1.bentuk ?? "satu";
      jumlah[b] = (jumlah[b] ?? 0) + 1;
    }
    expect(jumlah).toEqual({ dua: 1, kalimat: 3, beberapa: 3, kelompok: 3, urut: 3, pasang: 3, susun: 3 });
  });
});

describe("kejadian sama dengan naskah (P-2 sampai P-4; AC-2)", () => {
  for (const n of naskah) {
    it(`${n.kode} (${n.langkah1.bentuk}): teks, zona, jenis, topik, isi Langkah 1, urutan, set tokoh, dan rujukan`, () => {
      const k = bank.kejadian.find((x) => x.kode === n.kode);
      const set = md.setTokoh.get(n.kode);
      expect(k).toBeDefined();
      expect(set, `${n.kode} ada di tabel set tokoh`).toBeDefined();
      expect(set?.zona).toBe(`Z${n.zona.slice(1)}`);
      expect(set?.kunci.length, `${n.kode} punya kunci set tokoh`).toBeGreaterThan(0);
      if (k && set) expect(k).toEqual(harapan(n, set.kunci));
    });

    it(`${n.kode}: angka "Pemeriksaan panjang" sama dengan hitungan ulang, dengan batas dari PANJANG_KONTEN`, () => {
      expect(n.panjang.length).toBeGreaterThanOrEqual(15);
      for (const baris of n.panjang) {
        const nilai = nilaiBagianPanjangBentuk(n, baris.bagian);
        expect(nilai, `${n.kode} bagian "${baris.bagian}" dikenali`).not.toBeNull();
        expect(baris.karakter, `${n.kode} ${baris.bagian}`).toBe(nilai?.panjang);
        expect(baris.batas, `${n.kode} batas ${baris.bagian}`).toBe(nilai?.batas);
      }
    });
  }

  it("tabel set tokoh memuat K-57 sampai K-75 (P-4)", () => {
    expect([...md.setTokoh.keys()]).toEqual(KODE);
  });

  it("pilihan tepat Langkah 2 tersebar seperti rencana posisi: 2a enam kali, 2b enam kali, 2c tujuh kali (D-3)", () => {
    const tepat = bank.kejadian.map((k) => k.langkah2.opsi.find((o) => o.tingkat === "tepat")?.id ?? "-");
    const sebaran = Object.fromEntries([...new Set(tepat)].sort().map((x) => [x, tepat.filter((y) => y === x).length]));
    expect(sebaran).toEqual({ "2a": 6, "2b": 6, "2c": 7 });
  });
});

describe("Paket variasi 40 (P-6)", () => {
  const semuaKejadian = [...bankAwal.kejadian, ...bankTambahan1.kejadian, ...bankTambahan2.kejadian, ...bank.kejadian];
  const zonaKode = new Map(semuaKejadian.map((k) => [k.kode, k.zona]));
  const bentukKode = new Map(semuaKejadian.map((k) => [k.kode, k.langkah1.bentuk ?? "satu"]));

  it("nama, deskripsi, dan isi di bank sama dengan tabel Paket variasi 40 NASKAH-TAMBAHAN-3.md", () => {
    expect(bank.paket).toHaveLength(1);
    expect(bank.paket[0]).toEqual({ nama: md.namaPaket, deskripsi: md.deskripsiPaket, kejadian: md.isiPaket });
    expect(md.namaPaket).toBe("Paket variasi 40");
    expect(md.isiPaket).toEqual(ISI_PAKET);
  });

  it("tabel Susunan Paket variasi 40 memuat 40 kode yang sama, dengan zona, bentuk, dan tanda kode baru yang cocok dengan bank", () => {
    expect(md.susunan.map((x) => x.kode).sort()).toEqual(ISI_PAKET);
    for (const x of md.susunan) {
      expect(zonaKode.get(x.kode), x.kode).toBe(`z${x.zona.slice(1)}`);
      const dasar = x.bentuk.replace(/ \(.*$/, "");
      expect(BENTUK_NASKAH[dasar] ?? "satu", x.kode).toBe(bentukKode.get(x.kode));
      expect(x.baru, x.kode).toBe(KODE.includes(x.kode));
    }
  });

  it("lima kejadian per zona dan lima per bentuk, tanpa dua bentuk sama di satu zona", () => {
    const perZona: Record<string, string[]> = {};
    const perBentuk: Record<string, number> = {};
    for (const kode of ISI_PAKET) {
      const z = zonaKode.get(kode) ?? "-";
      const b = bentukKode.get(kode) ?? "-";
      (perZona[z] ??= []).push(b);
      perBentuk[b] = (perBentuk[b] ?? 0) + 1;
    }
    expect(Object.keys(perZona).sort()).toEqual(["z1", "z2", "z3", "z4", "z5", "z6", "z7", "z8"]);
    for (const [z, daftar] of Object.entries(perZona)) {
      expect(daftar, z).toHaveLength(5);
      expect(new Set(daftar).size, z).toBe(5);
    }
    expect(perBentuk).toEqual({ satu: 5, dua: 5, kalimat: 5, beberapa: 5, kelompok: 5, urut: 5, pasang: 5, susun: 5 });
  });
});

describe("pustaka rujukan tambahan ketiga (P-5; AC-2)", () => {
  it("16 rujukan JR-58 sampai JR-73 di NASKAH-TAMBAHAN-3.md, sama urutan dan id dengan bank tambahan ketiga", () => {
    expect(md.pustaka.map((p) => p.id)).toEqual(ID);
    expect([...md.sumberCatatan.keys()]).toEqual(ID);
    expect(bank.rujukan.map((r) => r.id)).toEqual(ID);
  });

  for (const id of ID) {
    it(`${id}: teks, sumber, catatan, padanan Sehari Setara, dan pemakaian sama dengan NASKAH-TAMBAHAN-3.md`, () => {
      const p = md.pustaka.find((x) => x.id === id);
      const r = bank.rujukan.find((x) => x.id === id);
      const sc = md.sumberCatatan.get(id);
      expect(p && r && sc, id).toBeTruthy();
      if (!p || !r || !sc) return;
      expect(r.teks).toBe(p.teks);
      expect(r.sumber).toBe(sc.sumber);
      expect(r.catatan).toBe(sc.catatan);
      expect(p.padanan).toBe("Baru");
      expect(r.kodeSehari).toBeNull();
      expect(bank.kejadian.filter((k) => k.kartu.rujukan.includes(id)).map((k) => k.kode)).toEqual(p.dipakaiDi);
    });
  }

  it("rujukan yang dipakai ulang ada di pustaka ketiga bank sebelumnya dengan teks yang sama, dan pemakaiannya cocok", () => {
    const lama = new Map([...bankAwal.rujukan, ...bankTambahan1.rujukan, ...bankTambahan2.rujukan].map((r) => [r.id, r.teks]));
    const dipakai = new Set(bank.kejadian.flatMap((k) => k.kartu.rujukan).filter((id) => !ID.includes(id)));
    expect(md.dipakaiUlang.map((x) => x.id).sort()).toEqual([...dipakai].sort());
    for (const x of md.dipakaiUlang) {
      expect(lama.get(x.id), x.id).toBe(x.teks);
      expect(bank.kejadian.filter((k) => k.kartu.rujukan.includes(x.id)).map((k) => k.kode), x.id).toEqual(x.dipakaiDi);
    }
  });

  it("teks rujukan di setiap naskah sama dengan pustaka", () => {
    const pustaka = new Map([...bankAwal.rujukan, ...bankTambahan1.rujukan, ...bankTambahan2.rujukan, ...bank.rujukan].map((r) => [r.id, r.teks]));
    for (const n of naskah) {
      for (const r of n.rujukan) {
        expect(pustaka.has(r.id), `${n.kode} ${r.id} ada di pustaka`).toBe(true);
        expect(r.teks, `${n.kode} ${r.id}`).toBe(pustaka.get(r.id));
      }
    }
  });
});

describe("tangkapan layar pratinjau (P-21)", () => {
  it("setiap gambar yang disebut di NASKAH-TAMBAHAN-3.md ada di tambahan/pratinjau/, dan setiap kejadian punya tiga gambar utama", () => {
    expect(md.gambar.length).toBeGreaterThanOrEqual(KODE.length * 3);
    for (const g of md.gambar) expect(existsSync(jalurRepo(FOLDER_NASKAH_TAMBAHAN, g)), g).toBe(true);
    for (const kode of KODE) {
      for (const akhir of ["hp-pilihan-610x343", "hp-umpan-610x343", "laptop-1280x720"]) {
        expect(md.gambar, `${kode} ${akhir}`).toContain(`pratinjau/${kode}-${akhir}.png`);
      }
    }
  });
});
