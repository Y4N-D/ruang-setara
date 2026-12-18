// Uji kecocokan bank tambahan kedua dengan naskah K-41 sampai K-56 yang disetujui (spesifikasi
// JS-05-semai-tambahan-2, P-2 sampai P-6, P-21, dan P-24; AC-2). Naskah di naskah/tambahan/ dan
// NASKAH-TAMBAHAN-2.md tetap bentuk yang dinilai pemilik proyek, jadi setiap teks di bank tambahan kedua harus sama
// huruf demi huruf dengan naskahnya, untuk ketujuh bentuk Langkah 1.
import { existsSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  bacaBankAwal,
  bacaBankTambahan,
  bacaBankTambahan2,
  FOLDER_NASKAH_TAMBAHAN,
  jalurRepo,
  nilaiBagianPanjangBentuk,
  uraiNaskahBentuk,
  uraiNaskahTambahan2Md,
  type NaskahBentukTerurai,
} from "./naskah-urai";

const { bank } = bacaBankTambahan2();
const { bank: bankAwal } = bacaBankAwal();
const { bank: bankTambahan1 } = bacaBankTambahan();
const md = uraiNaskahTambahan2Md();
const KODE = Array.from({ length: 16 }, (_, i) => `K-${i + 41}`);
const ID = Array.from({ length: 14 }, (_, i) => `JR-${i + 44}`);
const naskah = KODE.map((kode) => uraiNaskahBentuk(kode));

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

describe("daftar naskah tambahan kedua (P-21)", () => {
  it("folder naskah/tambahan/ berisi K-41 sampai K-56 (naskah K-57 ke atas tidak dihitung)", () => {
    const berkas = readdirSync(jalurRepo(FOLDER_NASKAH_TAMBAHAN))
      .filter((n) => /^K-\d{2,3}\.md$/.test(n))
      .map((n) => n.slice(0, -3))
      // Naskah K-57 ke atas (PB-3) dibaca uji tambahan ketiga, jadi hanya K-41 sampai K-56 dihitung di sini.
      .filter((kode) => Number(kode.slice(2)) >= 41 && Number(kode.slice(2)) <= 56)
      .sort();
    expect(berkas).toEqual(KODE);
  });

  it("tabel Kejadian NASKAH-TAMBAHAN-2.md: 16 baris berurutan, judul, zona, dan bentuk sama dengan naskah, status Disetujui, tautan berkas", () => {
    expect(md.kejadian.map((k) => k.kode)).toEqual(KODE);
    for (const [i, k] of md.kejadian.entries()) {
      expect(k.judul, k.kode).toBe(naskah[i].judul);
      expect(k.zona, k.kode).toBe(`Z${naskah[i].zona.slice(1)}`);
      const dasar = (x: string) => x.replace(/ \(.*$/, "");
      expect(dasar(k.bentuk), k.kode).toBe(dasar(naskah[i].bentukTeks));
      expect(k.status, k.kode).toMatch(/^Disetujui \(\d{1,2} [A-Z][a-z]{2} \d{4}\)$/);
      expect(k.berkas, k.kode).toBe(`[${k.kode}.md](${k.kode}.md)`);
    }
  });

  it("kode kejadian di bank tambahan kedua sama dengan naskah, berurutan (P-1)", () => {
    expect(bank.kejadian.map((k) => k.kode)).toEqual(KODE);
  });

  it("ketujuh bentuk terwakili, masing-masing seperti pembagian di Plan PB-2", () => {
    const jumlah: Record<string, number> = {};
    for (const n of naskah) {
      const b = n.langkah1.bentuk ?? "satu";
      jumlah[b] = (jumlah[b] ?? 0) + 1;
    }
    expect(jumlah).toEqual({ dua: 4, kalimat: 2, beberapa: 2, kelompok: 2, urut: 2, pasang: 2, susun: 2 });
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

    it(`${n.kode}: angka "Pemeriksaan panjang" sama dengan hitungan ulang, dengan batas dari PANJANG_KONTEN (P-24)`, () => {
      expect(n.panjang.length).toBeGreaterThanOrEqual(17);
      for (const baris of n.panjang) {
        const nilai = nilaiBagianPanjangBentuk(n, baris.bagian);
        expect(nilai, `${n.kode} bagian "${baris.bagian}" dikenali`).not.toBeNull();
        expect(baris.karakter, `${n.kode} ${baris.bagian}`).toBe(nilai?.panjang);
        expect(baris.batas, `${n.kode} batas ${baris.bagian}`).toBe(nilai?.batas);
      }
    });
  }

  it("tabel set tokoh memuat K-41 sampai K-56 (P-4)", () => {
    expect([...md.setTokoh.keys()]).toEqual(KODE);
  });

  it("pilihan tepat Langkah 2 tersebar seperti rencana posisi: 2a lima kali, 2b lima kali, 2c enam kali (D-3)", () => {
    const tepat = bank.kejadian.map((k) => k.langkah2.opsi.find((o) => o.tingkat === "tepat")?.id ?? "-");
    const sebaran = Object.fromEntries([...new Set(tepat)].sort().map((x) => [x, tepat.filter((y) => y === x).length]));
    expect(sebaran).toEqual({ "2a": 5, "2b": 5, "2c": 6 });
  });
});

describe("Paket variasi 8 (P-6)", () => {
  it("tabel Paket variasi 8 di NASKAH-TAMBAHAN-2.md sama dengan paket di bank, satu kejadian per zona", () => {
    expect(bank.paket).toHaveLength(1);
    const paket = bank.paket[0];
    expect(paket.nama).toBe("Paket variasi 8");
    expect([...md.paket.map((p) => p.kode)].sort()).toEqual(paket.kejadian);
    for (const p of md.paket) {
      const k = bank.kejadian.find((x) => x.kode === p.kode);
      expect(k?.zona, p.kode).toBe(`z${p.zona.slice(1)}`);
    }
    expect(new Set(md.paket.map((p) => p.zona)).size).toBe(8);
  });
});

describe("pustaka rujukan tambahan kedua (P-5; AC-2)", () => {
  it("14 rujukan JR-44 sampai JR-57 di NASKAH-TAMBAHAN-2.md, sama urutan dan id dengan bank tambahan kedua", () => {
    expect(md.pustaka.map((p) => p.id)).toEqual(ID);
    expect([...md.sumberCatatan.keys()]).toEqual(ID);
    expect(bank.rujukan.map((r) => r.id)).toEqual(ID);
  });

  for (const id of ID) {
    it(`${id}: teks, sumber, catatan, padanan Sehari Setara, dan pemakaian sama dengan NASKAH-TAMBAHAN-2.md`, () => {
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

  it("rujukan yang dipakai ulang ada di pustaka bank sebelumnya dengan teks yang sama, dan pemakaiannya cocok", () => {
    const lama = new Map([...bankAwal.rujukan, ...bankTambahan1.rujukan].map((r) => [r.id, r.teks]));
    const dipakai = new Set(bank.kejadian.flatMap((k) => k.kartu.rujukan).filter((id) => !ID.includes(id)));
    expect(md.dipakaiUlang.map((x) => x.id).sort()).toEqual([...dipakai].sort());
    for (const x of md.dipakaiUlang) {
      expect(lama.get(x.id), x.id).toBe(x.teks);
      expect(bank.kejadian.filter((k) => k.kartu.rujukan.includes(x.id)).map((k) => k.kode), x.id).toEqual(x.dipakaiDi);
    }
  });

  it("teks rujukan di setiap naskah sama dengan pustaka", () => {
    const pustaka = new Map([...bankAwal.rujukan, ...bankTambahan1.rujukan, ...bank.rujukan].map((r) => [r.id, r.teks]));
    for (const n of naskah) {
      for (const r of n.rujukan) {
        expect(pustaka.has(r.id), `${n.kode} ${r.id} ada di pustaka`).toBe(true);
        expect(r.teks, `${n.kode} ${r.id}`).toBe(pustaka.get(r.id));
      }
    }
  });
});

describe("tangkapan layar pratinjau (P-21)", () => {
  it("setiap gambar yang disebut di NASKAH-TAMBAHAN-2.md ada di tambahan/pratinjau/, dan setiap kejadian punya tiga gambar utama", () => {
    expect(md.gambar.length).toBeGreaterThanOrEqual(KODE.length * 3);
    for (const g of md.gambar) expect(existsSync(jalurRepo(FOLDER_NASKAH_TAMBAHAN, g)), g).toBe(true);
    for (const kode of KODE) {
      for (const akhir of ["hp-pilihan-610x343", "hp-umpan-610x343", "laptop-1280x720"]) {
        expect(md.gambar, `${kode} ${akhir}`).toContain(`pratinjau/${kode}-${akhir}.png`);
      }
    }
  });
});
