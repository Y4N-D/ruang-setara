// Uji unit kerangka Jejak Setara (spesifikasi JS-01, Rencana uji bagian "Uji unit"). Berjalan di Node, tanpa runtime Workers.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import worker from "../../../server/jejak-setara/src/index";
import { PROTOKOL_VERSI } from "../inti/protokol";
import { VERSI_RILIS } from "../inti/versi";
import { ALAMAT_NERACA_WARGA } from "../tautan-neraca-warga";
import { TEKS } from "../teks";
import { TEKS_CARA } from "../teks-cara";
import { TEKS_KONSOL } from "../teks-konsol";
import { TEKS_LATIHAN } from "../teks-latihan";

const AKAR = new URL("../../../", import.meta.url);
// Akhir baris dinormalkan, agar uji tetap lulus di salinan Windows.
const baca = (jalur: string) => readFileSync(new URL(jalur, AKAR), "utf8").replace(/\r\n/g, "\n");

const TAJUK_JSON: Record<string, string> = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
  "referrer-policy": "same-origin",
  "content-security-policy": "default-src 'none'; frame-ancestors 'none'",
};

let diteruskan: Request[] = [];
const env = {
  LINGKUNGAN: "lokal",
  ASSETS: {
    fetch: async (permintaan: Request) => {
      diteruskan.push(permintaan);
      return new Response("aset", { status: 200, headers: { "x-uji": "aset" } });
    },
  },
} as unknown as Parameters<typeof worker.fetch>[1];

const minta = (jalur: string, init?: RequestInit) => worker.fetch(new Request("http://127.0.0.1" + jalur, init), env);

function periksaTajukJson(jawaban: Response) {
  for (const [nama, nilai] of Object.entries(TAJUK_JSON)) expect(jawaban.headers.get(nama), nama).toBe(nilai);
}

describe("Worker kerangka", () => {
  it("GET /api/sehat menjawab 200 dengan versi protokol dan lingkungan (AC-3)", async () => {
    const jawaban = await minta("/api/sehat");
    expect(jawaban.status).toBe(200);
    periksaTajukJson(jawaban);
    expect(await jawaban.text()).toBe(`{"ok":true,"protokol":${PROTOKOL_VERSI},"tambahan":3,"lingkungan":"lokal"}`); // JS-25 (P-8); tambahan 2 sejak JS-27 (P-44), 3 sejak JS-28 (P-44)
  });

  it.each(["POST", "PUT", "DELETE"])("%s /api/sehat menjawab 405 dengan Allow: GET (AC-4)", async (metode) => {
    const jawaban = await minta("/api/sehat", { method: metode });
    expect(jawaban.status).toBe(405);
    expect(jawaban.headers.get("allow")).toBe("GET");
    periksaTajukJson(jawaban);
    expect(await jawaban.json()).toEqual({ galat: { kode: "METODE_TIDAK_DIDUKUNG", pesan: "Metode ini tidak didukung." } });
  });

  it.each([
    ["/api/bank", {}],
    ["/api/", {}],
    ["/api/sehat/lagi", {}],
    ["/ws/lain", {}],
  ] as const)("%s %j menjawab 404 BELUM_TERSEDIA (AC-4)", async (jalur, init) => {
    const jawaban = await minta(jalur, init as RequestInit);
    expect(jawaban.status).toBe(404);
    periksaTajukJson(jawaban);
    expect(await jawaban.json()).toEqual({ galat: { kode: "BELUM_TERSEDIA", pesan: "Fitur ini belum tersedia." } });
  });

  it("JS-03: /ws/ruang tanpa Upgrade 426, tanpa Origin 403; kode tidak sah 404 tanpa menyentuh D1", async () => {
    const tanpaUpgrade = await minta("/ws/ruang/K7MPA");
    expect(tanpaUpgrade.status).toBe(426);
    periksaTajukJson(tanpaUpgrade);
    expect(await tanpaUpgrade.json()).toEqual({ galat: { kode: "PERLU_WEBSOCKET", pesan: "Alamat ini hanya untuk sambungan permainan." } });
    const tanpaAsal = await minta("/ws/ruang/K7MPA", { headers: { Upgrade: "websocket" } });
    expect(tanpaAsal.status).toBe(403);
    expect(await tanpaAsal.json()).toEqual({ galat: { kode: "ASAL_DITOLAK", pesan: "Permintaan ditolak." } });
    for (const jalur of ["/api/publik/ruang/K7MP0", "/api/publik/ruang/%E0%A4%A", "/api/publik/ruang/K7MPAA"]) {
      const jawaban = await minta(jalur);
      expect(jawaban.status, jalur).toBe(404);
      expect(await jawaban.json()).toEqual({ galat: { kode: "RUANG_TIDAK_ADA", pesan: "Kode ruang tidak ditemukan. Periksa lagi kodenya." } });
    }
  });

  it("JS-10 (P-32): ruang coba dan kait lamanya 404 di semua lingkungan, tanpa menyentuh D1", async () => {
    for (const lingkungan of ["lokal", "uji", "produksi"]) {
      for (const jalur of ["/api/ruang-coba", "/api/ruang-coba/K7MPA/kelas", "/api/ruang-coba/K7MPA/statistik"]) {
        const j = await worker.fetch(new Request(`http://127.0.0.1${jalur}`, { method: "POST", headers: { "X-Jejak-Kunci-Coba": "kunci" }, body: "{}" }), {
          ...env,
          LINGKUNGAN: lingkungan,
        } as typeof env);
        expect(j.status, `${jalur} ${lingkungan}`).toBe(404);
        expect(await j.json()).toEqual({ galat: { kode: "BELUM_TERSEDIA", pesan: "Fitur ini belum tersedia." } });
      }
    }
  });

  it("JS-10 (P-32): kait uji baru /api/uji/ruang/{KODE}/… hanya di lokal; 404 di uji dan produksi tanpa menyentuh D1", async () => {
    for (const [jalur, metode] of [
      ["statistik", "GET"],
      ["putuskan", "POST"],
      ["kejadian", "GET"],
      ["pindahkan", "POST"],
    ] as const) {
      for (const lingkungan of ["uji", "produksi"]) {
        const j = await worker.fetch(new Request(`http://127.0.0.1/api/uji/ruang/K7MPA/${jalur}`, { method: metode, ...(metode === "POST" ? { body: "{}" } : {}) }), {
          ...env,
          LINGKUNGAN: lingkungan,
        } as typeof env);
        expect(j.status, `${jalur} ${lingkungan}`).toBe(404);
      }
    }
  });

  it("JS-10 (P-13): /ws/kelas tanpa Upgrade 426, Origin asing 403, tiket tidak sah 403, dan id bukan UUID 404, tanpa menyentuh D1", async () => {
    const envTiket = { ...env, KUNCI_TIKET: "kunci-tiket-uji" } as typeof env;
    const id = "0b2f6a9e-1c3d-4e5f-8a7b-9c0d1e2f3a4b";
    const tanpaUpgrade = await worker.fetch(new Request(`http://127.0.0.1/ws/kelas/${id}?tiket=x`), envTiket);
    expect(tanpaUpgrade.status).toBe(426);
    const asing = await worker.fetch(new Request(`http://127.0.0.1/ws/kelas/${id}?tiket=x`, { headers: { Upgrade: "websocket", Origin: "https://contoh.test" } }), envTiket);
    expect(asing.status).toBe(403);
    const asal = { Upgrade: "websocket", Origin: "http://127.0.0.1" };
    const tiketSalah = await worker.fetch(new Request(`http://127.0.0.1/ws/kelas/${id}?tiket=x.y`, { headers: asal }), envTiket);
    expect(tiketSalah.status).toBe(403);
    expect(await tiketSalah.json()).toEqual({ galat: { kode: "TIKET_DITOLAK", pesan: "Tiket layar kelas ditolak." } });
    const bukanUuid = await worker.fetch(new Request("http://127.0.0.1/ws/kelas/bukan-uuid?tiket=x.y", { headers: asal }), envTiket);
    expect(bukanUuid.status).toBe(404);
  });

  it("jalur lain diteruskan ke ASSETS dan jawabannya dikembalikan apa adanya", async () => {
    for (const jalur of ["/", "/admin/", "/tidak-ada"]) {
      diteruskan = [];
      const jawaban = await minta(jalur);
      expect(diteruskan).toHaveLength(1);
      expect(new URL(diteruskan[0].url).pathname).toBe(jalur);
      expect(jawaban.headers.get("x-uji")).toBe("aset");
      expect(await jawaban.text()).toBe("aset");
    }
  });

  it("PROTOKOL_VERSI bernilai 6 (JS-18) dan sama dengan protokol jawaban Worker", async () => {
    expect(PROTOKOL_VERSI).toBe(6);
    const isi = (await (await minta("/api/sehat")).json()) as { protokol: number };
    expect(isi.protokol).toBe(PROTOKOL_VERSI);
  });
});

describe("Teks dan halaman", () => {
  it("TEKS sama persis dengan tabel Teks yang tampil (final), spesifikasi JS-01, JS-03, JS-07, dan JS-08 (tanpa konsolJudul dan konsolIsi sejak JS-04)", () => {
    expect(TEKS).not.toHaveProperty("konsolJudul");
    expect(TEKS).not.toHaveProperty("konsolIsi");
    expect(
      tanpaKunci(TEKS, [
        ...KUNCI_JS22_PEMAIN,
        ...kunciJs12().pemain,
        ...Object.keys(kunciJs11().pemain),
        ...Object.keys(kunciJs09().pemain),
        ...Object.keys(kunciJs14().pemain),
        ...Object.keys(kunciJs16b().pemain),
        ...Object.keys(kunciJs18().pemain),
        ...Object.keys(kunciJs25().pemain),
        ...Object.keys(kunciJs27a().pemain),
        "latihan", // JS-28 (diperiksa di describe JS-28)
        "privasiLatihan", // JS-28b (diperiksa di describe JS-28)
        "beranda", // JS-28 T-1 (diperiksa di describe JS-28)
        "kode.judul", // JS-28 T-1 (P-T27)
        "kode.kembali", // JS-28 T-1 (P-T27)
        ...KUNCI_TENTANG_T1, // JS-28 T-1 (P-T31; diperiksa di describe JS-28)
      ]),
    ).toEqual({
      judulTabPemain: "Jejak Setara",
      judulTabKonsol: "Konsol admin · Jejak Setara",
      judul: "Jejak Setara",
      serverMemeriksa: "Memeriksa server…",
      serverSiap: "Server siap",
      serverBelum: "Server belum tersambung",
      tandaSiap: "✓",
      tandaBelum: "!",
      kode: {
        label: "Kode ruang",
        petunjuk: "Ketik 5 huruf atau angka dari layar guru.",
        tombol: "Masuk",
        memeriksa: "Memeriksa kode…",
        galatFormat: "Kode berisi 5 huruf atau angka.",
        galatJaringan: "Tidak bisa menghubungi server. Periksa wifi atau data selulermu.",
        galatTerlaluSering: "Terlalu banyak percobaan. Tunggu sebentar.",
      },
      absen: {
        judul: "Nomor absen",
        label: "Nomor absenmu",
        petunjuk: "Isi nomor absen dari daftar kelas (1–50).",
        tombol: "Lanjut",
        galatRentang: "Nomor absen harus 1 sampai 50.",
      },
      menghubungkan: "Menghubungkan ke ruang…",
      identitas: {
        judul: "Pilih nama dan avatar",
        kelompokNama: "Nama samaran",
        acak: "Acak ulang",
        kelompokAvatar: "Avatar",
        avatar: "Avatar {n}",
        gabung: "Gabung",
      },
      lobi: {
        judul: "Lobi",
        labelKode: "Kode ruang",
        jumlah: "{n} pemain di ruang",
        menunggu: "Menunggu guru memulai…",
        saran: "Jangan tutup tab ini.",
      },
      ronde: {
        bersiap: "Bersiap",
        berjalan: "Ronde berjalan",
        sisaWaktu: "Sisa waktu",
        dijeda: "Dijeda oleh guru",
        selesai: "Ronde selesai",
        selesaiIsi: "Tunggu arahan guru.",
        ditutup: "Ruang ditutup",
        ditutupIsi: "Terima kasih sudah bermain.",
        skorAkhir: "Skormu {skor}",
        peringkatAkhir: "Peringkat {n} dari {jumlah}",
        tanpaSkor: "Belum ada kejadian yang kamu jawab di ronde ini.",
      },
      menyambung: {
        judul: "Menyambung ulang…",
        lama: "Periksa wifi atau data selulermu.",
      },
      dunia: {
        label: "Dunia permainan. Gerakkan avatar dengan W, A, S, D atau tombol panah.",
        layarPenuh: "Layar penuh",
        putarHp: "Putar HP ke posisi mendatar",
        duaMenit: "Dua menit lagi",
        jamCerita: "Jam cerita {jam}",
        sisaWaktu: "Sisa waktu {waktu}",
        masa: { pagi: "Pagi", siang: "Siang", sore: "Sore" },
        fps: "{fps} fps · p95 ≤ {kelompok} ms",
      },
      peta: {
        bukaBesar: "Buka peta besar",
        judul: "Peta kampung",
        tutup: "Tutup peta",
        kamuDiSini: "Kamu di sini",
        halte: "Halte",
        ringkasanKejadian: "Kejadian terlihat {n}, selesai {m}.",
      },
      tombol: { kembali: "Kembali", muatUlang: "Muat ulang" },
      kejadian: { periksa: "Periksa", periksaLabel: "Periksa kejadian", periksaJauh: "Periksa. Dekati penanda kejadian dulu." },
      dialog: {
        langkah: "Langkah {n} dari 2",
        tutup: "Tutup",
        kunci: "Kunci jawaban",
        lihatPilihan: "Lihat pilihan",
        situasi: "Situasi",
        lanjutLangkah2: "Lanjut ke Langkah 2",
        lanjutMenjelajah: "Lanjut menjelajah",
        jawabanTepat: "Jawaban tepat",
        pilihanmu: "Pilihanmu",
        tepat: "Tepat",
        belumTepat: "Belum tepat",
        poin: "+{poin}",
      },
      kartu: {
        tingkat: { tepat: "Tepat", kurang: "Kurang tepat", berisiko: "Berisiko" },
        terjadi: "Yang terjadi",
        hak: "Hak yang terdampak",
        kewajiban: "Kewajiban terkait",
        pilihanTepat: "Pilihan yang tepat",
        rujukan: "Rujukan",
        rujukanUji: "Rujukan di ruang uji belum tentu sudah diverifikasi Peninjau.",
      },
      skor: { label: "Skor {skor}, peringkat {n}", labelTanpaPeringkat: "Skor {skor}, belum ada peringkat" },
      pengumuman: {
        lobi: "Kamu sudah masuk lobi.",
        mulai: "Ronde dimulai.",
        jeda: "Ronde dijeda.",
        lanjut: "Ronde dilanjutkan.",
        selesai: "Ronde selesai.",
        menyambung: "Menyambung ulang.",
        tersambung: "Tersambung kembali.",
        terlihat: "Kejadian baru terlihat.",
        dekat: "Kejadian di dekatmu. Tekan E atau tombol Periksa.",
        langkah1Tepat: "Langkah 1 tepat. Tambah 40 poin.",
        langkah1Belum: "Langkah 1 belum tepat.",
        kartu: "Kartu dampak: {tingkat}.",
        tambahPoin: "Tambah {poin} poin.",
      },
      galat: {
        RUANG_TIDAK_ADA: "Kode ruang tidak ditemukan. Periksa lagi kodenya.",
        RUANG_PENUH: "Ruang sudah penuh. Beri tahu gurumu.",
        RUANG_TERKUNCI: "Ruang sudah dikunci guru.",
        TERLAMBAT: "Ronde sudah berjalan terlalu lama untuk bergabung.",
        NAMA_DIPAKAI: "Nama itu baru saja dipakai pemain lain. Pilih nama lain.",
        VERSI_BERBEDA: "Ada pembaruan. Muat ulang halaman.",
        TERLALU_CEPAT: "Pesan terlalu cepat.",
        DIKELUARKAN: "Kamu dikeluarkan dari ruang oleh guru.",
        BUKAN_JANGKAUAN: "Terlalu jauh dari kejadian.",
        NOMOR_ABSEN_DIPAKAI: "Nomor absen ini sudah dipakai di ruang ini. Periksa lagi nomormu.",
      },
      api: {
        KUNCI_SALAH: "Kunci ruang coba tidak cocok.",
        PENGATURAN_SALAH: "Pengaturan ruang tidak sah.",
        PENGATURAN_ABSEN: "Mode nomor absen hanya untuk ruang sampai 50 pemain.",
        KODE_HABIS: "Gagal membuat kode ruang. Coba lagi.",
        RUANG_GAGAL: "Ruang gagal dibuat. Coba lagi.",
        PERLU_WEBSOCKET: "Alamat ini hanya untuk sambungan permainan.",
        ASAL_DITOLAK: "Permintaan ditolak.",
        PESAN_SALAH: "Pesan tidak sah.",
        TERLALU_SERING: "Terlalu banyak percobaan. Tunggu sebentar.",
        RUANG_TIDAK_ADA: "Kode ruang tidak ditemukan. Periksa lagi kodenya.",
      },
    });
  });

  it("JS-12: TEKS_KONSOL dan TEKS memuat tepat teks bagian Teks yang tampil (final) spesifikasi JS-12 (AC-16)", () => {
    const { konsol, pemain, teks } = kunciJs12();
    expect(konsol.length).toBeGreaterThan(150);
    const datarKonsol = ratakanTeks(TEKS_KONSOL);
    const datarPemain = ratakanTeks(TEKS);
    for (const k of konsol) expect(datarKonsol[k], k).toBe(teks[k]);
    for (const k of pemain) expect(datarPemain[k], k).toBe(teks[k]);
    for (const grup of ["bank", "daftar", "sunting", "aksi", "riwayat", "pratinjau", "pustaka", "paket", "temuan"]) {
      const ada = Object.keys(datarKonsol).filter((k) => k.startsWith(`${grup}.`) && !(k in TEKS_A14_KONSOL) && !(k in kunciJs27a().konsol));
      expect(ada.sort(), grup).toEqual(konsol.filter((k) => k.startsWith(`${grup}.`)).sort());
    }
  });

  it("Permintaan A-14: TEKS_KONSOL memuat tepat teks peringatan zona padat di penyusun paket", () => {
    const datarKonsol = ratakanTeks(TEKS_KONSOL);
    for (const [k, t] of Object.entries(TEKS_A14_KONSOL)) expect(datarKonsol[k], k).toBe(t);
  });

  it("JS-22: TEKS dan TEKS_KONSOL memuat tepat teks bagian Teks yang tampil (final) spesifikasi JS-22 (AC-17)", () => {
    const isi = baca("docs/jejak-setara/specs/JS-22-biaya.md");
    const bagian = isi.slice(isi.indexOf("## Teks yang tampil (final)"));
    const pemain = uraiTabelTeks(bagian.slice(0, bagian.indexOf("**Konsol**")) + "\n## ");
    const konsol = uraiTabelTeks("## Teks yang tampil (final)\n" + bagian.slice(bagian.indexOf("**Konsol**")));
    expect(Object.keys(pemain).sort()).toEqual([...KUNCI_JS22_PEMAIN].sort());
    expect(Object.keys(konsol).sort()).toEqual([...KUNCI_JS22_KONSOL].sort());
    const datarPemain = ratakanTeks(TEKS);
    const datarKonsol = ratakanTeks(TEKS_KONSOL);
    for (const [k, t] of Object.entries(pemain)) expect(datarPemain[k], k).toBe(t);
    // JS-15 (D-1 a): persen pemakaian dari kuota bulanan Workers Paid.
    // JS-16a (bagian Teks): ringkasan "Jejak: hentikan" menyebut lingkungannya.
    const js16a = kunciJs16a();
    for (const [k, t] of Object.entries(konsol)) expect(datarKonsol[k], k).toBe(kunciJs15().ubah[k] ?? js16a[k] ?? t);
  });

  it("JS-15: TEKS_KONSOL memuat tepat teks bagian Teks yang tampil (final) spesifikasi JS-15 (AC-20 sampai AC-22, AC-24)", () => {
    const { konsol, ubah } = kunciJs15();
    expect(Object.keys(konsol).sort()).toEqual(
      [
        "detail.pemakaianRttMedian",
        "detail.pemakaianRttP95",
        "detail.pemakaianRttSampel",
        "detail.pemakaianMs",
        "detail.pemakaianKosong",
        "versiKonsol.baru",
        "versiKonsol.muatUlang",
        "kelas.memuatLayar",
        "kelas.gagalMuatLayar",
      ].sort(),
    );
    expect(Object.keys(ubah)).toEqual(["detail.pemakaianNilai"]);
    const datar = ratakanTeks(TEKS_KONSOL);
    for (const [k, t] of Object.entries({ ...konsol, ...ubah })) expect(datar[k], k).toBe(t);
    expect(Object.keys(datar).filter((k) => k.startsWith("versiKonsol.")).sort()).toEqual(["versiKonsol.baru", "versiKonsol.muatUlang"]);
  });

  it("JS-10: TEKS_KONSOL memuat tepat teks bagian Teks yang tampil (final) spesifikasi JS-10 (AC-25), dengan teks JS-10 yang diubah JS-11", () => {
    const js11 = kunciJs11();
    // JS-11 (AC-21): tabel "Teks JS-10 yang berubah" menggantikan baris yang sama di spesifikasi JS-10.
    const harapan: Record<string, string> = { ...uraiTabelTeks(baca("docs/jejak-setara/specs/JS-10-kelas.md")), ...js11.js10 };
    // JS-16b (D-1a): kode QR menggantikan tiga langkah bergabung; kuncinya dihapus dan teks baru diperiksa uji JS-16b.
    const js16b = kunciJs16b();
    for (const k of js16b.hapus) delete harapan[k];
    expect(Object.keys(harapan).length).toBeGreaterThan(150);
    const datar = ratakanTeks(TEKS_KONSOL);
    for (const [kunci, teks] of Object.entries(harapan)) expect(datar[kunci], kunci).toBe(teks);
    const kunciJs10 = Object.keys(datar).filter(
      (k) =>
        KUNCI_JS10.some((awal) => k === awal || k.startsWith(`${awal}.`)) &&
        !KUNCI_JS22_KONSOL.includes(k) &&
        !(k in js11.konsol) &&
        !(k in kunciJs14().konsol) &&
        !(k in kunciJs15().konsol) &&
        !(k in js16b.konsol) &&
        !(k in kunciJs21()) &&
        !(k in kunciJs25().konsol) &&
        !(k in kunciJs27a().konsol),
    );
    expect(kunciJs10.sort()).toEqual(Object.keys(harapan).sort());
  });

  it("JS-21: TEKS_KONSOL memuat tepat teks bagian Teks yang tampil (final) spesifikasi JS-21", () => {
    const harapan = kunciJs21();
    expect(Object.keys(harapan).sort()).toEqual(["kelas.musik", "kelas.musikMati", "kelas.musikNyala", "kelas.umumMusikMati", "kelas.umumMusikNyala"]);
    const datar = ratakanTeks(TEKS_KONSOL);
    for (const [kunci, teks] of Object.entries(harapan)) expect(datar[kunci], kunci).toBe(teks);
    expect(Object.keys(datar).filter((k) => /^kelas\.(umumM|m)usik/.test(k)).sort()).toEqual(Object.keys(harapan).sort());
  });

  it("JS-09: TEKS.skill, TEKS_KONSOL.skill, dan TEKS_KONSOL.csv.petunjuk sama persis dengan bagian Teks yang tampil (final) spesifikasi JS-09 (AC-21)", () => {
    const { pemain, konsol, csv } = kunciJs09();
    expect(Object.keys(pemain)).toHaveLength(21);
    expect(Object.keys(konsol)).toHaveLength(6);
    expect(Object.keys(csv)).toEqual(["csv.petunjuk"]);
    const datarPemain = ratakanTeks(TEKS);
    const datarKonsol = ratakanTeks(TEKS_KONSOL);
    for (const [k, t] of Object.entries(pemain)) expect(datarPemain[k], k).toBe(t);
    for (const [k, t] of Object.entries({ ...konsol, ...csv })) expect(datarKonsol[k], k).toBe(t);
    // Kelompok skill tidak memuat kunci di luar spesifikasi, di luar kunci JS-18 (Teropong dan Angkot).
    const js18 = kunciJs18();
    expect(Object.keys(datarPemain).filter((k) => k.startsWith("skill.") && !(k in js18.pemain) && !(k in kunciJs27a().pemain)).sort()).toEqual(Object.keys(pemain).sort());
    expect(Object.keys(datarKonsol).filter((k) => k.startsWith("skill.") && !(k in js18.konsol)).sort()).toEqual(Object.keys(konsol).sort());
  });

  it("JS-11: TEKS dan TEKS_KONSOL memuat tepat teks bagian Teks yang tampil (final) spesifikasi JS-11 (AC-21)", () => {
    const { pemain, konsol, csv, js10 } = kunciJs11();
    expect(Object.keys(pemain)).toHaveLength(12);
    expect(Object.keys(konsol).length).toBeGreaterThan(100);
    expect(Object.keys(csv)).toHaveLength(35);
    expect(Object.keys(js10).sort()).toEqual(["kelas.jawabanTepat", "kelas.selesaiJumlah"]);
    const datarPemain = ratakanTeks(TEKS);
    const datarKonsol = ratakanTeks(TEKS_KONSOL);
    for (const [k, t] of Object.entries(pemain)) expect(datarPemain[k], k).toBe(t);
    // JS-14 (P-61): judul kolom nama diganti "Nama pemain".
    for (const [k, t] of Object.entries({ ...konsol, ...csv, ...js10, ...kunciJs14().ubah })) expect(datarKonsol[k], k).toBe(t);
    // Kelompok baru JS-11 tidak memuat kunci di luar spesifikasi.
    expect(Object.keys(datarPemain).filter((k) => k.startsWith("rekap.") && !(k in kunciJs27a().pemain)).sort()).toEqual(Object.keys(pemain).sort());
    const js09 = kunciJs09();
    for (const grup of ["riwayatRuang", "hasil", "csv"]) {
      const ada = Object.keys(datarKonsol).filter((k) => k.startsWith(`${grup}.`) && !(k in js09.csv) && !(k in kunciJs25().konsol) && !(k in kunciJs27a().konsol));
      expect(ada.sort(), grup).toEqual(Object.keys({ ...konsol, ...csv }).filter((k) => k.startsWith(`${grup}.`)).sort());
    }
  });

  it("JS-13: TEKS_KONSOL memuat tepat teks bagian Teks yang tampil (final) spesifikasi JS-13 (AC-14)", () => {
    const js13 = kunciJs13();
    expect(Object.keys(js13)).toHaveLength(79);
    const datar = ratakanTeks(TEKS_KONSOL);
    for (const [kunci, teks] of Object.entries(js13)) expect(datar[kunci], kunci).toBe(kunciJs25().ubah[kunci] ?? teks); // JS-25 mengubah sesiItem
    // Kelompok baru statistik tidak memuat kunci di luar spesifikasi.
    expect(Object.keys(datar).filter((x) => x.startsWith("statistik.") && !(x in kunciJs27a().konsol)).sort()).toEqual(Object.keys(js13).filter((x) => x.startsWith("statistik.")).sort());
  });

  it("JS-14: TEKS dan TEKS_KONSOL memuat tepat teks bagian Teks yang tampil (final) spesifikasi JS-14 (D-9)", () => {
    const { pemain, konsol, ubah } = kunciJs14();
    expect(Object.keys(pemain).length).toBeGreaterThan(40);
    expect(Object.keys(konsol).length).toBeGreaterThan(30);
    expect(Object.keys(ubah).sort()).toEqual([...UBAH_JS14].sort());
    const datarPemain = ratakanTeks(TEKS);
    const datarKonsol = ratakanTeks(TEKS_KONSOL);
    const js16b = kunciJs16b();
    for (const [k, t] of Object.entries(pemain)) {
      // JS-28 T-1 (P-T31): isi Tentang JS-14 diganti bagian Tujuan, Privasi, Versi, dan Kredit.
      if (k === "tentang.isi") expect(datarPemain[k], k).toBeUndefined();
      else expect(datarPemain[k], k).toBe(js16b.pemain[k] ?? t);
    }
    for (const [k, t] of Object.entries({ ...konsol, ...ubah })) {
      // JS-16b: kunci yang dihapus tidak ada lagi; kunci yang diubah memakai teks JS-16b.
      if (js16b.hapus.includes(k)) expect(datarKonsol[k], k).toBeUndefined();
      else expect(datarKonsol[k], k).toBe(js16b.konsol[k] ?? t);
    }
    // Kelompok baru JS-14 di layar pemain tidak memuat kunci di luar spesifikasi.
    for (const grup of ["menu", "suara", "pengaturan", "privasi", "tentang", "namaBebas", "ketik"]) {
      const ada = Object.keys(datarPemain).filter((k) => k.startsWith(`${grup}.`));
      const harap = Object.keys(pemain).filter((k) => k.startsWith(`${grup}.`));
      const t1 = grup === "tentang" ? [...KUNCI_TENTANG_T1] : [];
      expect(ada.sort(), grup).toEqual([...harap.filter((k) => k !== "tentang.isi"), ...t1].sort());
    }
  });

  it("JS-04: TEKS_KONSOL sama persis dengan bagian Teks yang tampil (final) spesifikasi JS-04 (P-51), di luar teks JS-10", () => {
    const js11 = kunciJs11();
    const js09 = kunciJs09();
    expect(
      tanpaKunci(tanpaKunciJs10(TEKS_KONSOL) as object, [
        ...KUNCI_JS22_KONSOL,
        ...kunciJs12().konsol,
        ...Object.keys(js11.konsol),
        ...Object.keys(js11.csv),
        ...Object.keys(js09.konsol),
        ...Object.keys(js09.csv),
        ...Object.keys(kunciJs13()),
        ...Object.keys(kunciJs14().konsol),
        ...Object.keys(kunciJs16a()),
        ...Object.keys(kunciJs16b().konsol),
        ...Object.keys(TEKS_A14_KONSOL),
        ...Object.keys(kunciJs15().konsol),
        ...Object.keys(kunciJs18().konsol),
        ...Object.keys(kunciJs25().konsol),
        ...Object.keys(kunciJs27a().konsol),
        "latihan", // JS-28 (diperiksa di describe JS-28a)
        "menu.latihan",
      ]),
    ).toEqual({
      merek: "Jejak Setara",
      subjudul: "Konsol guru dan admin",
      memuat: "Memuat konsol…",
      serverTidakMenjawab: "Server belum tersambung. Periksa internet, lalu muat ulang halaman.",
      muatUlang: "Muat ulang",
      peran: {
        admin: "Admin",
        guru: "Guru",
      },
      pengguna: "{nama} · {peran}",
      keluar: "Keluar",
      menu: {
        label: "Menu konsol",
        tombol: "Menu",
        dasbor: "Dasbor",
        akun: "Akun",
        sandi: "Sandi saya",
      },
      sesiBerakhir: "Sesi berakhir. Silakan masuk lagi.",
      hanyaAdmin: "Halaman ini hanya untuk admin.",
      keDasbor: "Ke dasbor",
      tampilkan: "Tampilkan",
      sembunyikan: "Sembunyikan",
      batal: "Batal",
      masuk: {
        email: "Email",
        sandi: "Sandi",
        tombol: "Masuk",
        memeriksa: "Memeriksa…",
        isiKosong: "Isi email dan sandi.",
        kreditAset: "Aset visual digambar dengan kode oleh Claude (Anthropic) berdasarkan arahan dan persetujuan YAN.",
        // kreditHuruf diubah JS-16b (P-4) dan diperiksa uji JS-16b.
      },
      sandi: {
        judulWajib: "Buat sandi baru",
        penjelasanWajib: "Anda masuk dengan sandi sementara. Buat sandi baru sebelum memakai konsol.",
        judul: "Sandi saya",
        sekarang: "Sandi sekarang",
        baru: "Sandi baru",
        ulangi: "Ulangi sandi baru",
        petunjuk: "Minimal 12 karakter. Kalimat pendek yang mudah Anda ingat lebih kuat daripada kata acak yang pendek.",
        simpan: "Simpan sandi",
        menyimpan: "Menyimpan…",
        berhasil: "Sandi baru tersimpan.",
        berhasilLain: "Sandi baru tersimpan. Akun ini sudah dikeluarkan dari perangkat lain.",
        tidakSama: "Kedua sandi baru tidak sama.",
      },
      dasbor: {
        judul: "Dasbor",
        salam: "Selamat datang, {nama}.",
        peringatan: "Peringatan",
        rujukanBelum: "{n} rujukan belum diverifikasi. Kejadian belum bisa terbit sampai semua rujukannya diverifikasi Peninjau.",
        tanpaPeringatan: "Tidak ada peringatan.",
        ruang: "Ruang yang sedang berjalan",
        ruangKosong: "Belum ada ruang yang berjalan.",
        sesi: "Sesi terakhir",
        sesiKosong: "Belum ada sesi kelas.",
        memuat: "Memuat…",
        gagal: "Data dasbor gagal dimuat.",
        cobaLagi: "Coba lagi",
      },
      akun: {
        judul: "Akun",
        ringkasan: "{n} akun · {m} aktif",
        baru: "+ Akun baru",
        kolomNama: "Nama",
        kolomEmail: "Email",
        kolomPeran: "Peran",
        kolomStatus: "Status",
        kolomMasuk: "Masuk terakhir",
        peninjau: "Peninjau",
        aktif: "Aktif",
        nonaktif: "Nonaktif",
        belumGanti: "Belum ganti sandi",
        belumPernah: "Belum pernah",
        anda: "(Anda)",
        ubah: "Ubah",
        ubahLabel: "Ubah akun {nama}",
        gagal: "Daftar akun gagal dimuat.",
      },
      akunBaru: {
        judul: "Akun baru",
        email: "Email",
        nama: "Nama tampilan",
        namaPetunjuk: "Nama yang tampil di konsol, misalnya Bu Sari.",
        peran: "Peran",
        peninjau: "Peninjau (boleh menandai rujukan terverifikasi)",
        buat: "Buat akun",
        membuat: "Membuat…",
      },
      sementara: {
        judulBaru: "Akun baru dibuat",
        judulAturUlang: "Sandi diatur ulang",
        berhasilBaru: "Akun {nama} ({peran}) sudah dibuat.",
        berhasilAturUlang: "Sandi {nama} sudah diatur ulang.",
        label: "Sandi sementara",
        catatan: "Berikan sandi ini langsung kepada pemilik akun. Sandi hanya tampil sekali dan wajib diganti saat masuk pertama.",
        salin: "Salin sandi",
        tersalin: "Sandi disalin.",
        gagalSalin: "Sandi gagal disalin. Pilih teksnya, lalu salin manual.",
        selesai: "Selesai",
      },
      ubah: {
        judul: "Ubah akun {nama}",
        simpan: "Simpan perubahan",
        menyimpan: "Menyimpan…",
        diri: "Anda tidak bisa menurunkan peran, menonaktifkan, atau mengatur ulang sandi akun sendiri. Ganti sandi Anda lewat Sandi saya.",
        nonaktifkan: "Nonaktifkan akun",
        aktifkan: "Aktifkan akun",
        aturUlang: "Atur ulang sandi",
        tersimpan: "Perubahan tersimpan.",
        aktifLagi: "Akun {nama} aktif lagi.",
      },
      konfirmasi: {
        nonaktifJudul: "Nonaktifkan akun {nama}?",
        nonaktifIsi: "{nama} tidak bisa masuk lagi dan dikeluarkan dari semua perangkat. Akun bisa diaktifkan kembali kapan saja.",
        nonaktifTombol: "Nonaktifkan",
        aturUlangJudul: "Atur ulang sandi {nama}?",
        aturUlangIsi: "Sandi lama tidak berlaku lagi, dan {nama} dikeluarkan dari semua perangkat. Sandi sementara baru hanya tampil sekali.",
        aturUlangTombol: "Atur ulang sandi",
      },
      galat: {
        MASUK_SALAH: "Email atau sandi salah.",
        TERKUNCI: "Terlalu banyak percobaan masuk. Tunggu 15 menit, lalu coba lagi.",
        TERLALU_SERING: "Terlalu banyak percobaan. Tunggu sebentar.",
        PERLU_MASUK: "Silakan masuk dulu.",
        WAJIB_GANTI_SANDI: "Ganti sandi sementara dulu.",
        TIDAK_BERWENANG: "Anda tidak berwenang melakukan ini.",
        ASAL_DITOLAK: "Permintaan ditolak.",
        PERMINTAAN_SALAH: "Permintaan tidak sah.",
        KONSOL_BELUM_SIAP: "Konsol belum siap. Coba lagi beberapa menit lagi.",
        SANDI_LAMA_SALAH: "Sandi sekarang tidak cocok.",
        SANDI_PENDEK: "Sandi baru minimal 12 karakter.",
        SANDI_PANJANG: "Sandi baru paling banyak 128 karakter.",
        SANDI_SAMA_EMAIL: "Sandi baru tidak boleh sama dengan email.",
        SANDI_SAMA: "Sandi baru harus berbeda dari sandi sekarang.",
        EMAIL_SALAH: "Tulis email yang benar, misalnya nama@sekolah.sch.id.",
        EMAIL_DIPAKAI: "Email ini sudah dipakai akun lain.",
        NAMA_SALAH: "Nama tampilan harus 1 sampai 40 karakter.",
        AKUN_TIDAK_ADA: "Akun tidak ditemukan.",
        TIDAK_BOLEH_DIRI: "Anda tidak bisa menurunkan peran, menonaktifkan, atau mengatur ulang sandi akun sendiri.",
        ADMIN_TERAKHIR: "Harus ada sedikitnya satu admin aktif.",
        KUNCI_ADMIN_SALAH: "Kunci admin awal tidak cocok.",
        JARINGAN: "Gagal menghubungi server. Periksa internet, lalu coba lagi.",
        UMUM: "Terjadi kesalahan. Coba lagi.",
      },
      alurAdminAwal: {
        dibuat: "Akun admin dibuat.",
        dipulihkan: "Akun admin dipulihkan: sandi sementara baru berlaku, dan semua sesi lama sudah keluar.",
        alamat: "Alamat konsol: {alamat}/admin/",
        petunjuk: "Masuk dengan email di rahasia JEJAK_ADMIN_EMAIL dan sandi sementara di rahasia JEJAK_ADMIN_SANDI_SEMENTARA, lalu buat sandi baru.",
        rahasiaCloudflare: "Rahasia Cloudflare belum diisi (Architecture bagian 18, langkah 6).",
        rahasiaAdmin: "Rahasia JEJAK_ADMIN_EMAIL atau JEJAK_ADMIN_SANDI_SEMENTARA belum diisi (Architecture bagian 18, langkah 6).",
        emailSalah: "JEJAK_ADMIN_EMAIL bukan alamat email.",
        sandiSalah: "JEJAK_ADMIN_SANDI_SEMENTARA harus 12 sampai 128 karakter. Isi ulang rahasianya, lalu jalankan lagi.",
        namaSalah: "Nama tampilan harus 1 sampai 40 karakter.",
        // belumSiap diubah JS-16a dan diperiksa uji JS-16a.
        gagal: "Akun admin gagal dibuat (status {status}).",
        kunciBaru: "Kunci Worker baru: {nama}.",
        kunciLengkap: "Kunci Worker sudah lengkap.",
      },
    });
  });

  it("JS-04: teks konsol tidak diimpor layar pemain (P-51, AC-19)", () => {
    const pemain = baca("app/jejak-setara/teks.ts");
    expect(pemain).not.toContain("TEKS_KONSOL =");
    expect(pemain).not.toMatch(/from "\.\/teks-konsol"/);
  });

  it.each([
    ["web/jejak-setara/index.html", TEKS.judulTabPemain, "../../app/jejak-setara/assets/ikon/ikon_jejak.png"],
    ["web/jejak-setara/admin/index.html", TEKS.judulTabKonsol, "../../../app/jejak-setara/assets/ikon/ikon_jejak.png"],
  ])("%s: lang id, judul tab, ikon ikon_jejak.png (I-17), dan skrip modul", (jalur, judul, ikon) => {
    const html = baca(jalur);
    expect(html).toContain('<html lang="id">');
    expect(html).toContain(`<title>${judul}</title>`);
    expect(html).toContain(`<link rel="icon" type="image/png" href="${ikon}" />`);
    expect(html).toContain('<script type="module" src="./main.tsx"></script>');
  });
});

const TOKEN_DASAR: Record<string, string> = {
  ink: "#1F2A44", dusk: "#3A4A6B", mist: "#C9D4E5", cream: "#FFF6E0", white: "#FFFFFF", sun: "#FFD23F",
  mango: "#FF9F1C", coral: "#FF6B5B", leaf: "#8AD95B", teal: "#2EC4B6", "sky-d": "#3A86D9", malam: "#4A4F9C",
};
/** JS-10: warna palet wood untuk balok podium ke-3 (Design System 3.6 dan 4); hanya di Jejak Setara. */
const TOKEN_JS10: Record<string, string> = { wood: "#C98B4F" };
const TOKEN_PERAN: Record<string, string> = {
  surface: "var(--js-cream)", text: "var(--js-ink)", "text-2": "var(--js-dusk)", focus: "var(--js-sun)",
  "tier-tepat": "var(--js-leaf)", "tier-kurang": "var(--js-mango)", "tier-berisiko": "var(--js-coral)",
  marker: "var(--js-sun)", "marker-selesai": "var(--js-leaf)", diri: "var(--js-sun)", kompas: "var(--js-teal)",
  "status-draf": "var(--js-mist)", "status-tinjau": "var(--js-sun)", "status-terbit": "var(--js-leaf)",
  "status-perhatian": "var(--js-mango)",
};

/** Token di blok :root pertama sebuah berkas CSS, untuk awalan tertentu. */
function tokenRoot(css: string, awalan: string): Record<string, string> {
  const mulai = css.indexOf(":root {");
  const blok = css.slice(mulai, css.indexOf("}", mulai));
  const hasil: Record<string, string> = {};
  for (const cocok of blok.matchAll(new RegExp(`--${awalan}-([a-z0-9-]+):\\s*([^;]+);`, "g"))) hasil[cocok[1]] = cocok[2].trim();
  return hasil;
}

describe("Token dan tajuk", () => {
  it("jejak.css memuat semua token Design System bagian 4 dengan nilai persis", () => {
    expect(tokenRoot(baca("app/jejak-setara/styles/jejak.css"), "js")).toEqual({ ...TOKEN_DASAR, ...TOKEN_JS10, ...TOKEN_PERAN, ...TOKEN_HURUF });
  });

  it("token dasar sama dengan token --ss- Sehari Setara (malam hanya ada di Jejak Setara)", () => {
    const ss = tokenRoot(baca("app/sehari-setara/styles/game.css"), "ss");
    for (const [nama, nilai] of Object.entries(TOKEN_DASAR)) {
      if (nama === "malam") continue;
      expect(ss[nama], nama).toBe(nilai);
    }
  });

  it("_headers memberi keempat tajuk untuk /* (AC-8)", () => {
    expect(baca("web/jejak-setara/public/_headers")).toBe(
      "/*\n" +
        "  Content-Security-Policy: default-src 'self'; connect-src 'self'; img-src 'self' data: blob:; frame-ancestors 'self'; base-uri 'self'; form-action 'self'\n" +
        "  X-Content-Type-Options: nosniff\n" +
        "  Referrer-Policy: same-origin\n" +
        "  Permissions-Policy: camera=(), microphone=(), geolocation=()\n",
    );
  });

  it("wrangler.jsonc persis spesifikasi JS-03 (bagian Konfigurasi), JS-04 (P-33), dan JS-15 (P-1: lingkungan uji 100.000 iterasi, 12 ruang aktif, batas CPU 1.000 ms), dengan Database ID uji yang sudah diisi; JS-16a (AC-1): lingkungan produksi dengan Database ID produksi", () => {
    expect(JSON.parse(baca("server/jejak-setara/wrangler.jsonc"))).toEqual({
      "$schema": "../../node_modules/wrangler/config-schema.json",
      "name": "jejak-setara-lokal",
      "main": "src/index.ts",
      "compatibility_date": "2026-05-15",
      "assets": { "binding": "ASSETS", "run_worker_first": ["/api/*", "/ws/*"] },
      "durable_objects": { "bindings": [{ "name": "RUANG", "class_name": "RuangJejak" }] },
      "migrations": [{ "tag": "v1", "new_sqlite_classes": ["RuangJejak"] }],
      "d1_databases": [{ "binding": "DB", "database_name": "jejak-setara-lokal", "database_id": "00000000-0000-4000-8000-000000000000", "migrations_dir": "migrations" }],
      "ratelimits": [
        { "name": "BATAS_PUBLIK", "namespace_id": "3001", "simple": { "limit": 300, "period": 60 } },
        { "name": "BATAS_WS", "namespace_id": "3002", "simple": { "limit": 300, "period": 60 } },
        { "name": "BATAS_MASUK", "namespace_id": "3003", "simple": { "limit": 100, "period": 60 } },
        { "name": "BATAS_LATIHAN", "namespace_id": "3004", "simple": { "limit": 300, "period": 60 } }
      ],
      "triggers": { "crons": ["0 19 * * *"] },
      "vars": {
        "LINGKUNGAN": "lokal",
        "ITERASI_SANDI": "4000",
        "KUNCI_SANDI": "lokal-kunci-sandi-bukan-rahasia",
        "KUNCI_IP": "lokal-kunci-ip-bukan-rahasia",
        "KUNCI_ADMIN": "lokal-kunci-admin-bukan-rahasia",
        "KUNCI_TIKET": "lokal-kunci-tiket-bukan-rahasia",
        "RUANG_AKTIF_MAKS": "1000",
        "LATIHAN_HARIAN_MAKS": "1000",
        "LATIHAN_AKTIF_MAKS": "1000",
        "LATIHAN_UMUM_HARIAN_MAKS": "1000",
        "LATIHAN_UMUM_AKTIF_MAKS": "1000"
      },
      "env": {
        "uji": {
          "name": "jejak-setara-uji",
          "vars": { "LINGKUNGAN": "uji", "ITERASI_SANDI": "100000", "RUANG_AKTIF_MAKS": "12", "LATIHAN_HARIAN_MAKS": "30", "LATIHAN_AKTIF_MAKS": "10", "LATIHAN_UMUM_HARIAN_MAKS": "15", "LATIHAN_UMUM_AKTIF_MAKS": "5" },
          "limits": { "cpu_ms": 1000 },
          "observability": { "enabled": true, "logs": { "enabled": true, "invocation_logs": false }, "traces": { "enabled": false } },
          "durable_objects": { "bindings": [{ "name": "RUANG", "class_name": "RuangJejak" }] },
          "d1_databases": [{ "binding": "DB", "database_name": "jejak-setara-uji", "database_id": "8870d944-5d38-4c97-b8bf-819f7676eeb1", "migrations_dir": "migrations" }],
          "ratelimits": [
            { "name": "BATAS_PUBLIK", "namespace_id": "3101", "simple": { "limit": 300, "period": 60 } },
            { "name": "BATAS_WS", "namespace_id": "3102", "simple": { "limit": 300, "period": 60 } },
            { "name": "BATAS_MASUK", "namespace_id": "3103", "simple": { "limit": 10, "period": 60 } },
            { "name": "BATAS_LATIHAN", "namespace_id": "3104", "simple": { "limit": 30, "period": 60 } }
          ]
        },
        "produksi": {
          "name": "jejak-setara",
          "vars": { "LINGKUNGAN": "produksi", "ITERASI_SANDI": "100000", "RUANG_AKTIF_MAKS": "20", "LATIHAN_HARIAN_MAKS": "120", "LATIHAN_AKTIF_MAKS": "40", "LATIHAN_UMUM_HARIAN_MAKS": "60", "LATIHAN_UMUM_AKTIF_MAKS": "20" },
          "limits": { "cpu_ms": 1000 },
          "observability": { "enabled": true, "logs": { "enabled": true, "invocation_logs": false }, "traces": { "enabled": false } },
          "durable_objects": { "bindings": [{ "name": "RUANG", "class_name": "RuangJejak" }] },
          "d1_databases": [{ "binding": "DB", "database_name": "jejak-setara", "database_id": "354bffcb-5eae-4dc2-b7a4-17a2d108e232", "migrations_dir": "migrations" }],
          "ratelimits": [
            { "name": "BATAS_PUBLIK", "namespace_id": "3201", "simple": { "limit": 300, "period": 60 } },
            { "name": "BATAS_WS", "namespace_id": "3202", "simple": { "limit": 300, "period": 60 } },
            { "name": "BATAS_MASUK", "namespace_id": "3203", "simple": { "limit": 10, "period": 60 } },
            { "name": "BATAS_LATIHAN", "namespace_id": "3204", "simple": { "limit": 30, "period": 60 } }
          ]
        }
      }
    });
  });
});

describe("JS-22: alur kerja Jejak (P-11 sampai P-14, P-22)", () => {
  const hentikan = baca(".github/workflows/jejak-hentikan.yml");

  it("jejak-hentikan.yml: dijalankan manual dengan pilihan aksi dan lingkungan, memakai rahasia yang sudah ada", () => {
    expect(hentikan).toContain('name: "Jejak: hentikan"');
    expect(hentikan).toMatch(/workflow_dispatch:\n\s+inputs:\n\s+aksi:/);
    expect(hentikan).toMatch(/options:\n\s+- hentikan\n\s+- pulihkan/);
    expect(hentikan).toMatch(/options:\n\s+- uji\n\s+- produksi\n\s+default: uji\n/);
    expect(hentikan).toContain("CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}");
    expect(hentikan).toContain("concurrency:\n  group: jejak-cloudflare-${{ inputs.lingkungan }}\n  cancel-in-progress: false\n");
  });

  it("jejak-hentikan.yml: hentikan menyimpan DARURAT=1, pulihkan menghapusnya; tidak mencetak nilai rahasia", () => {
    expect(hentikan).toContain(`printf '1' | npx -y wrangler@4.92.0 secret put DARURAT --name "$NAMA_WORKER" > /dev/null`);
    expect(hentikan).toContain(`npx -y wrangler@4.92.0 secret delete DARURAT --name "$NAMA_WORKER" > /dev/null`);
    expect(hentikan).not.toMatch(/echo "\$CLOUDFLARE_API_TOKEN|set -x/);
  });

  it("jejak-hentikan.yml: pemeriksaan /api/sehat paling lama 2 menit dan ringkasan sesuai teks spesifikasi", () => {
    expect(hentikan).toContain("for i in $(seq 1 24); do");
    expect(hentikan).toContain("sleep 5");
    expect(hentikan).toContain(`jq -r '.darurat // false'`);
    const th = TEKS_KONSOL.alurHentikan;
    expect(hentikan).toContain(`echo "${th.berhenti.replace("{lingkungan}", "$LINGKUNGAN")}" >> "$GITHUB_STEP_SUMMARY"`);
    expect(hentikan).toContain(`echo "${th.pulih.replace("{lingkungan}", "$LINGKUNGAN")}" >> "$GITHUB_STEP_SUMMARY"`);
    expect(hentikan).toContain(th.galat);
    expect(hentikan).toContain(`printf '::error::${th.belumAda.replace("{lingkungan}", "%s")}\\n' "$LINGKUNGAN"`);
  });

  it("alur kerja Jejak memakai checkout@v5, setup-node@v5, dan ubuntu-24.04; deploy-pages.yml tidak berubah", () => {
    for (const berkas of ["jejak-uji.yml", "jejak-admin-awal.yml", "jejak-hentikan.yml", "jejak-uji-beban.yml", "jejak-produksi.yml"]) {
      const isi = baca(`.github/workflows/${berkas}`);
      expect(isi, berkas).not.toMatch(/actions\/(checkout|setup-node)@v4|ubuntu-latest/);
      expect(isi, berkas).toContain("runs-on: ubuntu-24.04");
      expect(isi, berkas).toContain("actions/setup-node@v5");
    }
    expect(baca(".github/workflows/deploy-pages.yml")).toContain("ubuntu-latest");
  });

  // setup-node@v5 membaca "packageManager" di package.json lalu menyiapkan cache pnpm, padahal pnpm dijalankan lewat npx
  // dan belum terpasang. "Jejak: uji" sesudah push Build JS-22 gagal karena itu, sebelum satu uji pun berjalan (15 Nov 2026).
  it("setup-node@v5 di alur kerja Jejak yang mengambil repositori mematikan cache otomatis (package.json memuat packageManager pnpm)", () => {
    expect((JSON.parse(baca("package.json")) as { packageManager: string }).packageManager).toMatch(/^pnpm@/);
    const alurKerja = readdirSync(new URL(".github/workflows/", AKAR)).filter((b) => /^jejak-.*\.yml$/.test(b));
    let diperiksa = 0;
    for (const berkas of alurKerja) {
      const isi = baca(`.github/workflows/${berkas}`).replace(/^\s*#.*\n/gm, "");
      if (!isi.includes("actions/checkout@")) continue;
      for (const langkah of isi.split("\n      - ").filter((l) => l.includes("actions/setup-node@"))) {
        expect(langkah, berkas).toMatch(/^\s+package-manager-cache: false$/m);
        diperiksa += 1;
      }
    }
    expect(diperiksa).toBeGreaterThanOrEqual(2);
  });
});

describe("JS-15: alur kerja Jejak: uji beban dan langkah anggaran ukuran (P-10 sampai P-13, P-21; AC-5, AC-16)", () => {
  const beban = baca(".github/workflows/jejak-uji-beban.yml");
  it("hanya workflow_dispatch dengan pilihan skenario dan konfirmasi UJI BEBAN; izin baca saja dan satu run sekaligus", () => {
    expect(beban).toMatch(/^on:\n  workflow_dispatch:\n/m);
    expect(beban).not.toMatch(/^\s+push:/m);
    expect(beban).toContain("          - singkat\n          - s1\n          - s2\n          - s3\n          - lokal-10x50\n");
    expect(beban).toContain('if [ "$KONFIRMASI" != "UJI BEBAN" ]; then');
    expect(beban).toMatch(/^permissions:\n  contents: read\n/m);
    expect(beban).toMatch(/^concurrency:\n  group: jejak-uji-beban\n  cancel-in-progress: false\n/m);
    expect(beban.match(/timeout-minutes: (\d+)/g)).toEqual(["timeout-minutes: 40", "timeout-minutes: 40", "timeout-minutes: 40"]);
  });

  it("hanya menuju lingkungan uji, memeriksa rahasia dan /api/sehat, lalu membagi bot dan menggabungkan hasil", () => {
    expect(beban).toContain("ALAMAT_UJI: https://jejak-setara-uji.ruangsetara.workers.dev");
    expect(beban).not.toMatch(/jejak-setara\.ruangsetara|CLOUDFLARE_API_TOKEN|wrangler deploy/);
    expect(beban).toContain("ADA_EMAIL: ${{ secrets.JEJAK_UJI_EMAIL != '' }}");
    expect(beban).toContain('s.lingkungan !== "uji" || s.darurat');
    expect(beban).toContain("bagian: ${{ fromJSON(needs.periksa.outputs.matriks) }}");
    expect(beban).toContain('const mulai = nama === "s2" ? Date.now() + 6 * 60_000 : 0;');
    expect(beban).toContain("--saya-paham-biaya");
    expect(beban).toContain("node scripts/jejak-setara/gabung-beban.mjs --skenario \"$SKENARIO\" --masukan hasil --keluaran hasil-uji-beban.json --ringkasan");
    expect(beban).toContain("retention-days: 30");
  });

  it("AGENTS 7 butir 16 berisi aturan uji beban berbayar, bukan lagi aturan paket gratis (P-9)", () => {
    const agents = baca("docs/jejak-setara/AGENTS.md");
    expect(agents).toContain("16. **Uji beban jarak jauh (Workers Paid sejak 23 November 2026, JS-15):**");
    expect(agents).toContain("run di atas 400.000 permintaan Durable Object ditolak");
    expect(agents).not.toContain("16. **Paket gratis (sampai JS-14):**");
  });

  it("sim:beban tidak mengirim tajuk CF-Connecting-IP ke Cloudflare (galat 1000 / 403, run uji beban #1, 23 Nov 2026)", () => {
    const sim = baca("scripts/jejak-setara/simulasi-beban.mjs");
    expect(sim).toContain('...(SASARAN === "lokal" ? { "CF-Connecting-IP": "10.66.0.1" } : {})');
    // JS-28 (P-90): yang keempat ada di simulasi latihan, yang hanya berjalan terhadap Worker lokal.
    expect(sim.match(/"CF-Connecting-IP"/g)).toHaveLength(4);
    expect(sim).toContain('if (LATIHAN > 0 && SASARAN !== "lokal") throw new Error("--latihan hanya untuk Worker lokal");');
    expect(sim).toContain('const tajuk = SASARAN === "lokal" ? { Origin: alamat, "CF-Connecting-IP"');
  });

  it("Jejak: uji memeriksa anggaran ukuran sesudah build:jejak", () => {
    const uji = baca(".github/workflows/jejak-uji.yml");
    expect(uji.indexOf("node scripts/jejak-setara/anggaran.mjs --ringkasan")).toBeGreaterThan(uji.indexOf("pnpm@11.25.0 build:jejak"));
  });
});

describe("JS-10: alur kerja ruang coba dipensiunkan; KUNCI_TIKET dibuat langkah Siapkan kunci Worker (P-32, P-34)", () => {
  it("jejak-ruang-coba.yml dan jejak-kendali-coba.yml tidak ada lagi", () => {
    expect(existsSync(new URL(".github/workflows/jejak-ruang-coba.yml", AKAR))).toBe(false);
    expect(existsSync(new URL(".github/workflows/jejak-kendali-coba.yml", AKAR))).toBe(false);
  });

  it("langkah Siapkan kunci Worker juga membuat KUNCI_TIKET", () => {
    expect(baca(".github/workflows/jejak-uji.yml")).toContain("for NAMA in KUNCI_SANDI KUNCI_IP KUNCI_TIKET; do");
  });
});

describe("JS-08: semai bank awal (P-6, P-7; AC-1, AC-2)", () => {
  const uji = baca(".github/workflows/jejak-uji.yml");

  it("skrip db:semai:lokal menyemai .wrangler/state yang sama dengan db:migrasi:lokal", () => {
    const { scripts } = JSON.parse(baca("package.json")) as { scripts: Record<string, string> };
    expect(scripts["db:semai:lokal"]).toBe("node scripts/jejak-setara/semai.mjs --jalankan -- --local --persist-to .wrangler/state");
    expect(scripts["db:migrasi:lokal"]).toContain("--persist-to .wrangler/state");
  });

  it("server-lokal.mjs menyemai folder keadaan sesudah migrasi, kecuali dengan --tanpa-semai", () => {
    const s = baca("scripts/jejak-setara/server-lokal.mjs");
    const migrasi = s.indexOf('"migrations", "apply"');
    const semai = s.indexOf('"semai.mjs"), ["--jalankan", "--", "--local", "--persist-to", keadaan]');
    const pratinjau = s.indexOf('"preview"');
    expect(migrasi).toBeGreaterThan(0);
    expect(semai).toBeGreaterThan(migrasi);
    expect(pratinjau).toBeGreaterThan(semai);
    expect(s).toContain('if (!argumen.includes("--tanpa-semai"))');
  });

  it("server-lokal.mjs menyemai bank awal saja lewat JEJAK_SEMAI_TANPA_TAMBAHAN=1; alur kerja dan db:semai:lokal tidak (Permintaan A-18)", () => {
    const s = baca("scripts/jejak-setara/server-lokal.mjs");
    expect(s).toMatch(/\nconst env = \{[^}\n]*JEJAK_SEMAI_TANPA_TAMBAHAN: "1"[^}\n]*\};\n/);
    // Semai dijalankan lewat jalankan(), yang meneruskan env itu.
    expect(s).toContain('spawnSync(process.execPath, [bin, ...args], { cwd: akar, stdio: "inherit", env })');
    const { scripts } = JSON.parse(baca("package.json")) as { scripts: Record<string, string> };
    expect(scripts["db:semai:lokal"]).not.toContain("JEJAK_SEMAI_TANPA_TAMBAHAN");
    expect(uji).not.toContain("JEJAK_SEMAI_TANPA_TAMBAHAN");
  });

  it("job Deploy uji: Semai bank awal tepat sesudah Migrasi D1 uji, dengan syarat yang sama", () => {
    const langkah = [...uji.matchAll(/\n      - name: ([^\n]+)\n        if: ([^\n]+)\n/g)].map((m) => [m[1], m[2]]);
    const nama = langkah.map((l) => l[0]);
    const i = nama.indexOf("Migrasi D1 uji");
    expect(i).toBeGreaterThan(0);
    expect(nama[i + 1]).toBe("Semai bank awal");
    expect(langkah[i + 1][1]).toBe(langkah[i][1]);
    expect(langkah[i + 1][1]).toBe("steps.rahasia.outputs.siap == 'ya'");
    expect(uji).toContain("        run: node scripts/jejak-setara/semai.mjs --jalankan -- --remote --env uji\n");
  });

});

describe("JS-04: alur kerja admin awal dan kunci Worker (P-29, P-32; AC-10)", () => {
  const awal = baca(".github/workflows/jejak-admin-awal.yml");
  const uji = baca(".github/workflows/jejak-uji.yml");
  const namaLangkah = (isi: string) => [...isi.matchAll(/\n      - name: ([^\n]+)\n/g)].map((m) => m[1]);
  const t = TEKS_KONSOL.alurAdminAwal;

  it("\"Jejak: admin awal\": tombol Run workflow dengan masukan nama_tampilan (bawaan Admin), grup concurrency, izin baca", () => {
    expect(awal).toContain('name: "Jejak: admin awal"');
    expect(awal).toMatch(/on:\n  workflow_dispatch:\n    inputs:\n      nama_tampilan:\n/);
    expect(awal).not.toMatch(/\n  push:/);
    expect(awal).toContain('default: "Admin"');
    expect(awal).toContain("permissions:\n  contents: read\n");
    expect(awal).toContain("concurrency:\n  group: jejak-cloudflare-${{ inputs.lingkungan }}\n  cancel-in-progress: false\n");
    expect(awal).toContain("timeout-minutes: 10");
  });

  it("langkah P-29 berurutan; langkah penutup selalu dijalankan sesudah kunci disimpan", () => {
    expect(namaLangkah(awal)).toEqual([
      "Periksa rahasia dan masukan",
      "Cari dan periksa alamat lingkungan",
      "Simpan kunci sekali pakai",
      "Buat atau pulihkan akun",
      "Tutup kembali rute admin awal",
    ]);
    expect(awal).toContain("      - name: Simpan kunci sekali pakai\n        id: kunci\n");
    expect(awal).toContain("      - name: Tutup kembali rute admin awal\n        if: always() && steps.kunci.outcome != 'skipped'\n");
    expect(awal).toContain("        run: openssl rand -hex 32 | tr -d '\\n' | npx -y wrangler@4.92.0 secret put KUNCI_ADMIN --name \"$NAMA_WORKER\"\n");
  });

  it("kunci sekali pakai disamarkan; isi JSON disusun jq dari variabel lingkungan ke berkas 600; ulang 10 kali dengan jeda 3 detik", () => {
    expect(awal).toContain("KUNCI=$(openssl rand -hex 32)");
    expect(awal).toContain('echo "::add-mask::$KUNCI"');
    expect(awal).toContain('printf \'%s\' "$KUNCI" | npx -y wrangler@4.92.0 secret put KUNCI_ADMIN --name "$NAMA_WORKER"');
    expect(awal).toContain("jq -n '{email: env.JEJAK_ADMIN_EMAIL, sandi: env.JEJAK_ADMIN_SANDI_SEMENTARA, namaTampilan: env.NAMA_TAMPILAN}' > \"$ISI\"");
    expect(awal).toContain('chmod 600 "$ISI"');
    expect(awal).toContain("trap 'rm -f \"$ISI\" \"$JAWABAN\"' EXIT");
    expect(awal).toContain('-H "X-Jejak-Kunci-Admin: $KUNCI"');
    expect(awal).toContain("for i in $(seq 1 10); do");
    expect(awal).toContain("sleep 3");
    expect(awal).toContain('if [ "$STATUS" = "503" ] && [ "$KODE" = "KONSOL_BELUM_SIAP" ]; then');
    // Semua wrangler terkunci di versi 4.92.0.
    expect([...awal.matchAll(/npx -y wrangler@(\S+)/g)].map((m) => m[1])).toEqual(["4.92.0", "4.92.0"]);
  });

  it("isi rahasia tidak pernah dicetak, dan ringkasan tanpa email dan sandi", () => {
    const cetak = awal.split("\n").filter((b) => /\becho\b|print\(/.test(b));
    expect(cetak.length).toBeGreaterThan(10);
    for (const baris of cetak) {
      // Nama rahasia boleh tertulis di pesan; nilainya (variabel lingkungan, isi berkas) tidak.
      expect(baris).not.toMatch(/\$\{?(JEJAK_ADMIN_|NAMA_TAMPILAN|ISI\b|JAWABAN\b)|os\.environ|\b(email|sandi|nama)\)/);
      if (baris.includes("$KUNCI")) expect(baris).toMatch(/::add-mask::\$KUNCI|KUNCI=\$KUNCI" >> "\$GITHUB_ENV"/);
    }
  });

  it("teks ringkasan dan galat sama dengan TEKS_KONSOL.alurAdminAwal", () => {
    for (const teks of [t.dibuat, t.dipulihkan, t.petunjuk, t.rahasiaCloudflare, t.rahasiaAdmin, t.emailSalah, t.sandiSalah, t.namaSalah, t.belumSiap]) {
      expect(awal).toContain(teks);
    }
    expect(awal).toContain(`echo "${t.alamat.replace("{alamat}", "$ALAMAT")}"`);
    expect(awal).toContain(`echo "${t.lingkungan.replace("{lingkungan}", "$LINGKUNGAN")}"`);
    expect(awal).toContain(`printf '::error::${t.belumAda.replace("{lingkungan}", "%s")}\\n' "$LINGKUNGAN"`);
    expect(awal).toContain(`echo "::error::${t.gagal.replace("{status}", "$STATUS")}"`);
  });

  it("jejak-uji.yml: Siapkan kunci Worker di antara Semai bank awal dan Deploy Worker uji, dengan syarat yang sama", () => {
    const langkah = [...uji.matchAll(/\n      - name: ([^\n]+)\n        if: ([^\n]+)\n/g)].map((m) => [m[1], m[2]]);
    const nama = langkah.map((l) => l[0]);
    const i = nama.indexOf("Siapkan kunci Worker");
    expect(nama[i - 1]).toBe("Semai bank awal");
    expect(nama[i + 1]).toBe("Deploy Worker uji");
    expect(langkah[i][1]).toBe("steps.rahasia.outputs.siap == 'ya'");
  });

  it("jejak-uji.yml: hanya kunci yang belum ada yang dibuat; deploy memakai --secrets-file; tidak ada rahasia yang dihapus", () => {
    expect(uji).toContain("ADA=$(npx wrangler secret list --name jejak-setara-uji --format json | jq -r '.[].name')");
    expect(uji).toContain("for NAMA in KUNCI_SANDI KUNCI_IP KUNCI_TIKET; do");
    expect(uji).toContain("NILAI=$(openssl rand -hex 32)");
    expect(uji).toContain('echo "::add-mask::$NILAI"');
    expect(uji).toContain('chmod 600 "$RUNNER_TEMP/kunci-worker.json"');
    expect(uji).toContain(`echo "${t.kunciBaru.replace("{nama}", "$BARU")}"`);
    expect(uji).toContain(`echo "${t.kunciLengkap}"`);
    expect(uji).toContain('npx wrangler deploy --secrets-file "$RUNNER_TEMP/kunci-worker.json" | tee "$RUNNER_TEMP/deploy.log"');
    expect(uji).toContain("trap 'rm -f \"$RUNNER_TEMP/kunci-worker.json\"' EXIT");
    expect(uji).not.toMatch(/secret (delete|put)/);
  });
});

describe("Skrip", () => {
  const B = "node scripts/jejak-setara/bila-ada.mjs";
  it("package.json memuat kesepuluh skrip Jejak Setara persis (AC-1)", () => {
    const { scripts } = JSON.parse(baca("package.json")) as { scripts: Record<string, string> };
    expect(scripts).toMatchObject({
      "dev:jejak": "vite --config vite.jejak.config.ts",
      "build:jejak": "vite build --config vite.jejak.config.ts",
      "test:jejak": "vitest run --config vitest.jejak.config.ts",
      "content:check:jejak": `${B} app/jejak-setara/__tests__/konten "dibuat di JS-05 dan JS-06" -- vitest run --config vitest.jejak.config.ts app/jejak-setara/__tests__/konten/`,
      "test:jejak:server": "vitest run --config vitest.jejak-server.config.ts",
      "test:e2e:jejak": "playwright test --config playwright.jejak.config.ts",
      "sim:beban": "node scripts/jejak-setara/simulasi-beban.mjs",
      "db:migrasi:lokal": "wrangler d1 migrations apply jejak-setara-lokal --local --persist-to .wrangler/state --config server/jejak-setara/wrangler.jsonc",
      "peta:build": `${B} scripts/jejak-setara/peta/build_peta.py "dibuat di JS-06" -- python scripts/jejak-setara/peta/build_peta.py`,
      "assets:build:jejak": `${B} scripts/game/art/build_jejak.py "dibuat Sesi C bersama aset tampak atas" -- python scripts/game/art/build_jejak.py`,
    });
    expect(Object.keys(scripts).filter((nama) => /jejak|sim:beban|db:migrasi|peta:build/.test(nama))).toHaveLength(10);
  });

  describe("bila-ada.mjs (proses anak di folder sementara)", () => {
    const penjalan = fileURLToPath(new URL("scripts/jejak-setara/bila-ada.mjs", AKAR));
    const folder = mkdtempSync(join(tmpdir(), "bila-ada-"));
    mkdirSync(join(folder, "ada"));
    writeFileSync(join(folder, "keluar0.mjs"), "process.exit(0);\n");
    writeFileSync(join(folder, "keluar3.mjs"), "process.exit(3);\n");
    const jalankan = (...argumen: string[]) => spawnSync(process.execPath, [penjalan, ...argumen], { cwd: folder, encoding: "utf8" });

    it("jalur - mencetak Belum tersedia dan selesai dengan kode 0", () => {
      const hasil = jalankan("-", "dibuat di JS-03");
      expect(hasil.stdout).toBe("Belum tersedia (dibuat di JS-03).\n");
      expect(hasil.status).toBe(0);
    });

    it("jalur yang belum ada mencetak Belum tersedia dan selesai dengan kode 0", () => {
      const hasil = jalankan("tidak/ada.py", "dibuat di JS-06", "--", "python", "tidak/ada.py");
      expect(hasil.stdout).toBe("Belum tersedia: tidak/ada.py belum ada (dibuat di JS-06).\n");
      expect(hasil.status).toBe(0);
    });

    it.each([
      ["keluar0.mjs", 0],
      ["keluar3.mjs", 3],
    ])("jalur yang ada menjalankan perintah dan meneruskan kodenya (%s)", (berkas, kode) => {
      const hasil = jalankan("ada", "dibuat di JS-05", "--", "node", berkas);
      expect(hasil.status).toBe(kode);
    });
  });
});

// JS-10 (AC-25): kunci yang ditambahkan JS-10 ke TEKS_KONSOL, dan pengurai tabel "Teks yang tampil (final)".
const KUNCI_JS10 = ["menu.ruang", "status", "dasbor.ruangItem", "dasbor.ruangSemua", "ruang", "ruangBaru", "detail", "kelas", "galatRuang"];

function ratakanTeks(o: unknown, awalan = ""): Record<string, string> {
  const hasil: Record<string, string> = {};
  for (const [k, v] of Object.entries(o as Record<string, unknown>)) {
    const kunci = awalan ? `${awalan}.${k}` : k;
    if (typeof v === "string") hasil[kunci] = v;
    else Object.assign(hasil, ratakanTeks(v, kunci));
  }
  return hasil;
}

function tanpaKunciJs10(teks: object): unknown {
  const salin = JSON.parse(JSON.stringify(teks)) as Record<string, Record<string, unknown>>;
  for (const k of KUNCI_JS10) {
    const [atas, bawah] = k.split(".");
    if (bawah) delete salin[atas][bawah];
    else delete salin[atas];
  }
  return salin;
}

function uraiTabelTeks(isi: string): Record<string, string> {
  const mulai = isi.indexOf("## Teks yang tampil (final)");
  const akhir = isi.indexOf("\n## ", mulai + 5);
  const hasil: Record<string, string> = {};
  for (const baris of isi.slice(mulai, akhir).split("\n")) {
    const m = /^\| (`[^|]+`) \| (.+) \|$/.exec(baris);
    if (!m) continue;
    const kunci = [...m[1].matchAll(/`([^`]+)`/g)].map((x) => x[1]);
    const teks = kunci.length > 1 ? m[2].split(" / ") : [m[2]];
    expect(teks.length, baris).toBe(kunci.length);
    kunci.forEach((k, i) => (hasil[k] = teks[i]));
  }
  return hasil;
}

// JS-22 (AC-17): kunci yang ditambahkan JS-22.
const KUNCI_JS22_PEMAIN = ["api.LAYANAN_BERHENTI", "berhenti.layananJudul", "berhenti.layananIsi", "berhenti.putusJudul", "berhenti.putusIsi", "berhenti.cobaLagi"];
const KUNCI_JS22_KONSOL = [
  "galat.LAYANAN_BERHENTI",
  "detail.pemakaianJudul",
  "detail.pemakaianPermintaan",
  "detail.pemakaianD1",
  "detail.pemakaianSqlite",
  "detail.pemakaianSambungan",
  "detail.pemakaianAlarm",
  "detail.pemakaianNilai",
  "detail.pemakaianCatatan",
  "detail.kirimanGagal",
  "alurHentikan.berhenti",
  "alurHentikan.pulih",
  "alurHentikan.galat",
];

// Permintaan A-14 (Sesi B, dikerjakan Sesi A 23 Nov 2026): peringatan zona padat di penyusun paket JS-12. Teks finalnya
// dicatat di PLAN.md, bagian "Permintaan Sesi B A-14 sampai A-18", karena permintaan ini tidak punya spesifikasi sendiri.
const TEKS_A14_KONSOL: Record<string, string> = {
  "paket.zonaPadat":
    "Zona {zona}: {n} kejadian. Di ruang berbatas lebih dari {pemain} pemain, kejadian ke-{ke} dan seterusnya di zona ini, menurut urutan paket, tidak akan tampil.",
};

/** Salinan objek teks tanpa kunci bertitik yang disebut, dan tanpa grup yang menjadi kosong. */
function tanpaKunci(teks: object, kunci: readonly string[]): unknown {
  const salin = JSON.parse(JSON.stringify(teks)) as Record<string, Record<string, unknown>>;
  for (const k of kunci) {
    const [atas, bawah] = k.split(".");
    // JS-14: kunci tingkat atas tanpa titik (misalnya `namaDiganti`) dihapus langsung.
    if (bawah === undefined) {
      delete salin[atas];
      continue;
    }
    if (salin[atas]) {
      delete salin[atas][bawah];
      if (Object.keys(salin[atas]).length === 0) delete salin[atas];
    }
  }
  return salin;
}

/**
 * JS-11 (AC-21): kunci dan teks dari tabel spesifikasi JS-11, menurut subjudul tebalnya: layar pemain, konsol, isi
 * berkas CSV, dan teks JS-10 yang berubah.
 */
function kunciJs11(): { pemain: Record<string, string>; konsol: Record<string, string>; csv: Record<string, string>; js10: Record<string, string> } {
  const isi = baca("docs/jejak-setara/specs/JS-11-akhir-ronde.md");
  const bagian = isi.slice(isi.indexOf("## Teks yang tampil (final)"), isi.indexOf("\n## Data, protokol"));
  const potong = (dari: string, sampai: string | null) => {
    const awal = bagian.indexOf(dari);
    return "## Teks yang tampil (final)\n" + bagian.slice(awal, sampai === null ? undefined : bagian.indexOf(sampai)) + "\n## ";
  };
  return {
    pemain: uraiTabelTeks(potong("**Layar pemain**", "**Konsol**")),
    konsol: uraiTabelTeks(potong("**Konsol**", "**Isi berkas CSV**")),
    csv: uraiTabelTeks(potong("**Isi berkas CSV**", "**Teks JS-10 yang berubah**")),
    js10: uraiTabelTeks(potong("**Teks JS-10 yang berubah**", null)),
  };
}

/** JS-09 (AC-21): kunci dan teks dari tabel spesifikasi JS-09, menurut subjudul tebalnya: layar pemain, konsol, dan isi berkas CSV. */
function kunciJs09(): { pemain: Record<string, string>; konsol: Record<string, string>; csv: Record<string, string> } {
  const isi = baca("docs/jejak-setara/specs/JS-09-skill.md");
  const bagian = isi.slice(isi.indexOf("## Teks yang tampil (final)"), isi.indexOf("\n## Data, protokol"));
  const potong = (dari: string, sampai: string | null) => {
    const awal = bagian.indexOf(dari);
    return "## Teks yang tampil (final)\n" + bagian.slice(awal, sampai === null ? undefined : bagian.indexOf(sampai)) + "\n## ";
  };
  return {
    pemain: uraiTabelTeks(potong("**Layar pemain**", "**Konsol**")),
    konsol: uraiTabelTeks(potong("**Konsol**", "**Isi berkas CSV**")),
    csv: uraiTabelTeks(potong("**Isi berkas CSV**", null)),
  };
}

/** JS-18 (AC-12): kunci dan teks dari tabel spesifikasi JS-18, menurut subjudul tebalnya: layar pemain dan konsol. */
function kunciJs18(): { pemain: Record<string, string>; konsol: Record<string, string> } {
  const isi = baca("docs/jejak-setara/specs/JS-18-teropong-angkot.md");
  const bagian = isi.slice(isi.indexOf("## Teks yang tampil (final)"), isi.indexOf("\n## Data, protokol"));
  const potong = (dari: string, sampai: string | null) => {
    const awal = bagian.indexOf(dari);
    return "## Teks yang tampil (final)\n" + bagian.slice(awal, sampai === null ? undefined : bagian.indexOf(sampai)) + "\n## ";
  };
  return {
    pemain: uraiTabelTeks(potong("**Layar pemain**", "**Konsol**")),
    konsol: uraiTabelTeks(potong("**Konsol**", null)),
  };
}

/** JS-12 (AC-16): kunci dan teks dari tabel spesifikasi JS-12 (konsol, kalimat temuan, dan layar pemain). */
function kunciJs12(): { konsol: string[]; pemain: string[]; teks: Record<string, string> } {
  const isi = baca("docs/jejak-setara/specs/JS-12-bank.md");
  const bagian = isi.slice(isi.indexOf("## Teks yang tampil (final)"), isi.indexOf("\n## Data, protokol"));
  const batas = bagian.indexOf("**Layar pemain, mode pratinjau**");
  const urai = (teks: string): Record<string, string> => {
    const hasil: Record<string, string> = {};
    for (const baris of teks.split("\n")) {
      const m = /^\| (`[^|]+`) \| (.+) \|$/.exec(baris);
      if (!m) continue;
      const kunci = [...m[1].matchAll(/`([^`]+)`/g)].map((x) => x[1]);
      const nilai = kunci.length > 1 ? m[2].split(" / ") : [m[2]];
      kunci.forEach((k, i) => (hasil[k] = nilai[i]));
    }
    return hasil;
  };
  const konsol = urai(bagian.slice(0, batas));
  const pemain = urai(bagian.slice(batas));
  return { konsol: Object.keys(konsol), pemain: Object.keys(pemain), teks: { ...konsol, ...pemain } };
}

// JS-13 (AC-14): kunci teks konsol dari tabel spesifikasi JS-13.
function kunciJs13(): Record<string, string> {
  return uraiTabelTeks(baca("docs/jejak-setara/specs/JS-13-statistik.md"));
}

// JS-14 (D-9): kunci dan teks tabel spesifikasi JS-14. Nama kunci boleh menyesuaikan susunan teks yang ada (bagian
// "Teks yang tampil"); petanya di sini. Baris "(tetap dari JS-03)" dilewati karena sudah diuji bersama JS-03.
const PETA_KUNCI_JS14: Record<string, string> = {
  "galatApi.BUKAN_NAMA_BEBAS": "galatRuang.BUKAN_NAMA_BEBAS",
  "kelas.kelola": "kelas.kelolaNama",
  "kelas.gantiNama": "kelas.menuGantiNama",
  "kelas.keluarkan": "kelas.menuKeluarkan",
  "kelas.batal": "kelas.menuBatal",
  "kelas.keluarkanJudul": "kelas.keluarkanPemainJudul",
  "kelas.keluarkanIsi": "kelas.keluarkanPemainIsi",
  "kelas.pemain": "kelas.tombolPemain",
  "kelas.tutup": "kelas.pemainTutup",
};
/** Baris yang kolom teksnya memuat keterangan dalam kurung. */
const TEKS_KHUSUS_JS14: Record<string, string> = { "detail.namaPemain": "Nama pemain" };
/** Kunci lama yang teksnya diubah JS-14 (P-61). */
const UBAH_JS14 = ["hasil.kolomNama", "csv.nama"];

/** Teks konsol JS-15: tabel baru dan tabel yang diubah (D-1 a) di bagian Teks yang tampil (final). */
function kunciJs15(): { konsol: Record<string, string>; ubah: Record<string, string> } {
  const isi = baca("docs/jejak-setara/specs/JS-15-beban.md");
  const bagian = isi.slice(isi.indexOf("## Teks yang tampil (final)"), isi.indexOf("\n## Data, protokol"));
  const urai = (teks: string): Record<string, string> => {
    const hasil: Record<string, string> = {};
    for (const baris of teks.split("\n")) {
      if (!baris.startsWith("| ") || !baris.endsWith(" |")) continue;
      const kolom = baris.slice(2, -2).split(" | ");
      if (kolom.length !== 3 || kolom[0] === "Tempat" || kolom[0].startsWith("---")) continue;
      const kunci = [...kolom[1].matchAll(/`([^`]+)`/g)].map((m) => m[1]);
      const nilai = kunci.length > 1 ? kolom[2].split(" · ") : [kolom[2]];
      expect(nilai.length, baris).toBe(kunci.length);
      kunci.forEach((k, i) => (hasil[k] = nilai[i]));
    }
    return hasil;
  };
  const batas = bagian.indexOf("**Konsol (`teks-konsol.ts`), diubah");
  return { konsol: urai(bagian.slice(0, batas)), ubah: urai(bagian.slice(batas)) };
}

function kunciJs14(): { pemain: Record<string, string>; konsol: Record<string, string>; ubah: Record<string, string> } {
  const isi = baca("docs/jejak-setara/specs/JS-14-pengaturan.md");
  const bagian = isi.slice(isi.indexOf("## Teks yang tampil (final)"), isi.indexOf("\n## Data, protokol"));
  const urai = (teks: string): Record<string, string> => {
    const hasil: Record<string, string> = {};
    for (const baris of teks.split("\n")) {
      if (!baris.startsWith("| ") || !baris.endsWith(" |")) continue;
      const kolom = baris.slice(2, -2).split(" | ");
      if (kolom.length !== 3) continue;
      const [tempat, kolomKunci, kolomTeks] = kolom;
      if (tempat === "Tempat" || tempat.startsWith("---") || /tetap/.test(tempat)) continue;
      const kunci = [...kolomKunci.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
      if (kunci.length === 0) continue;
      const grup = kunci[0].includes(".") ? kunci[0].split(".")[0] : "";
      const penuh = kunci.map((k, i) => (i === 0 || k.includes(".") || !grup ? k : `${grup}.${k}`));
      const nilai = penuh.length > 1 ? kolomTeks.split(" · ") : [kolomTeks];
      expect(nilai.length, baris).toBe(penuh.length);
      penuh.forEach((k, i) => (hasil[PETA_KUNCI_JS14[k] ?? k] = TEKS_KHUSUS_JS14[k] ?? nilai[i]));
    }
    return hasil;
  };
  const batas = bagian.indexOf("**Konsol dan layar kelas");
  const pemain = urai(bagian.slice(0, batas));
  const ubah: Record<string, string> = {};
  const konsol: Record<string, string> = {};
  for (const [k, t] of Object.entries(urai(bagian.slice(batas)))) (UBAH_JS14.includes(k) ? ubah : konsol)[k] = t;
  return { pemain, konsol, ubah };
}

describe("JS-16a: lingkungan produksi (AC-3, AC-4, AC-8 sampai AC-14)", () => {
  const produksi = baca(".github/workflows/jejak-produksi.yml");
  const uji = baca(".github/workflows/jejak-uji.yml");
  const awal = baca(".github/workflows/jejak-admin-awal.yml");
  const hentikan = baca(".github/workflows/jejak-hentikan.yml");
  const skrip = baca("scripts/jejak-setara/produksi.mjs");
  const tp = TEKS_KONSOL.alurProduksi;
  /** Blok langkah sebuah job, mulai dari baris "    steps:" sampai sebelum job berikutnya. */
  const langkahJob = (isi: string, job: string) => {
    const sisa = isi.slice(isi.indexOf(`\n  ${job}:\n`) + 1);
    const akhir = sisa.search(/\n  [a-z-]+:\n/);
    const blok = akhir < 0 ? sisa : sisa.slice(0, akhir);
    return blok.slice(blok.indexOf("\n    steps:\n"));
  };
  const namaLangkah = (blok: string) => [...blok.matchAll(/\n      - name: ([^\n]+)\n/g)].map((m) => m[1]);

  it("hanya lewat tombol Run workflow, dengan masukan versi dan darurat; izin baca; antrean produksi tanpa pembatalan (P-1, P-13; AC-3)", () => {
    expect(produksi).toContain('name: "Jejak: produksi"');
    expect(produksi).toMatch(/\non:\n  workflow_dispatch:\n    inputs:\n      versi:\n/);
    expect(produksi).not.toMatch(/\n  (push|pull_request|schedule|workflow_run):/);
    expect(produksi).toContain(`        description: "${tp.masukanVersi}"\n        type: string\n        required: true\n`);
    expect(produksi).toContain(`        description: "${tp.masukanDarurat}"\n        type: boolean\n        default: false\n`);
    expect(produksi).toContain("permissions:\n  contents: read\n");
    expect(produksi).toContain("concurrency:\n  group: jejak-cloudflare-produksi\n  cancel-in-progress: false\n");
    expect(produksi).toContain('      VERSI_MASUKAN: ${{ inputs.versi }}\n      DEPLOY_DARURAT: ${{ inputs.darurat }}\n');
    // Masukan formulir hanya masuk lewat variabel lingkungan, tidak pernah langsung ke skrip (mencegah sisipan perintah).
    expect(produksi.split("\n").filter((b) => b.includes("${{ inputs."))).toEqual([
      "      VERSI_MASUKAN: ${{ inputs.versi }}",
      "      DEPLOY_DARURAT: ${{ inputs.darurat }}",
    ]);
  });

  it("job Uji sama dengan job Uji di Jejak: uji; job Produksi menunggu Uji dengan langkah berurutan (P-2; AC-4)", () => {
    expect(langkahJob(produksi, "uji")).toBe(langkahJob(uji, "uji"));
    expect(produksi).toContain("  produksi:\n    name: Produksi\n    needs: uji\n");
    expect(namaLangkah(langkahJob(produksi, "produksi"))).toEqual([
      "Periksa rilis dan rahasia",
      "Pasang dependensi",
      "Periksa ruang produksi",
      "Build Jejak (produksi)",
      "Migrasi D1 produksi",
      "Semai bank",
      "Siapkan kunci Worker",
      "Deploy Worker produksi",
      "Periksa lingkungan produksi",
    ]);
    expect(produksi).toContain("      - name: Periksa rilis dan rahasia\n        run: node scripts/jejak-setara/produksi.mjs periksa-rilis\n");
    expect(produksi).toContain("      - name: Periksa ruang produksi\n        run: node scripts/jejak-setara/produksi.mjs ruang-aktif\n");
  });

  it("perintah build, migrasi, semai, dan deploy sama persis dengan spesifikasi (P-7 sampai P-11; AC-8)", () => {
    expect(produksi).toContain("        run: npx -y pnpm@11.25.0 build:jejak\n        env:\n          CLOUDFLARE_ENV: produksi\n");
    expect(produksi).toContain("        run: npx wrangler d1 migrations apply jejak-setara --remote --env produksi --config server/jejak-setara/wrangler.jsonc\n");
    expect(produksi).toContain("        run: node scripts/jejak-setara/semai.mjs --jalankan -- --remote --env produksi\n");
    expect(produksi).not.toContain("JEJAK_SEMAI_TANPA_TAMBAHAN");
    expect(produksi).toContain("      - name: Deploy Worker produksi\n        working-directory: web/jejak-setara\n        run: |\n          set -euo pipefail\n");
    expect(produksi).toContain('npx wrangler deploy --secrets-file "$RUNNER_TEMP/kunci-worker.json" | tee "$RUNNER_TEMP/deploy.log"');
    expect(produksi).toContain(`trap 'rm -f "$RUNNER_TEMP/kunci-worker.json"' EXIT`);
  });

  it("Siapkan kunci Worker untuk jejak-setara: hanya kunci yang belum ada, gagal bila daftar tidak terbaca, tanpa mencetak nilai (P-10; AC-9)", () => {
    const blok = produksi.slice(produksi.indexOf("      - name: Siapkan kunci Worker\n"), produksi.indexOf("      - name: Deploy Worker produksi\n"));
    expect(blok).toContain("          set -euo pipefail\n");
    expect(blok).toContain(`jq -e 'any(.result[]; .id == "jejak-setara")'`);
    expect(blok).toContain("ADA=$(npx wrangler secret list --name jejak-setara --format json | jq -r '.[].name')");
    expect(blok).toContain("for NAMA in KUNCI_SANDI KUNCI_IP KUNCI_TIKET; do");
    expect(blok).toContain(`chmod 600 "$RUNNER_TEMP/kunci-worker.json"`);
    expect(produksi).not.toMatch(/secret (put|delete)|KUNCI_ADMIN|DARURAT=|set -x/);
    for (const baris of produksi.split("\n").filter((b) => /\becho\b/.test(b) && !b.includes("::add-mask::"))) {
      expect(baris).not.toMatch(/\$\{?(NILAI|ISI|DAFTAR|CLOUDFLARE_API_TOKEN|CLOUDFLARE_ACCOUNT_ID)\b/);
    }
  });

  it("Periksa lingkungan produksi: 10 kali dengan jeda 3 detik, dan ringkasan sesuai teks (P-12; AC-10)", () => {
    const blok = produksi.slice(produksi.indexOf("      - name: Periksa lingkungan produksi\n"));
    expect(blok).toContain("for i in $(seq 1 10); do");
    expect(blok).toContain("sleep 3");
    expect(blok).toContain(`grep -q '"lingkungan":"produksi"'`);
    expect(blok).toContain(`echo "${tp.terpasang.replace("{versi}", "$VERSI").replace("{alamat}", "$ALAMAT")}"`);
    expect(blok).toContain(`echo "${tp.muatUlang}"`);
    expect(blok).toContain(`echo '::error::${tp.tidakMenjawab}'`);
  });

  it("admin awal dan hentikan: lingkungan uji dan produksi, Worker dan alamat dipilih di shell, alamat diperiksa sebelum rahasia diubah (P-15 sampai P-18; AC-11, AC-12)", () => {
    const blokCari = (isi: string) => {
      const a = isi.indexOf("      - name: Cari dan periksa alamat lingkungan\n");
      return isi.slice(a, isi.indexOf("\n\n", a));
    };
    // JS-16b (P-18): "Jejak: admin awal" berbawaan "pilih"; "Jejak: hentikan" tetap berbawaan uji.
    expect(awal).toContain('      lingkungan:\n        description: "Lingkungan"\n        type: choice\n        options:\n          - pilih\n          - uji\n          - produksi\n        default: pilih\n        required: true\n');
    expect(hentikan).toContain('      lingkungan:\n        description: "Lingkungan"\n        type: choice\n        options:\n          - uji\n          - produksi\n        default: uji\n        required: true\n');
    expect(awal).toContain(`echo '::error::${TEKS_KONSOL.alurAdminAwal.pilihLingkungan}'`);
    expect(awal.indexOf(TEKS_KONSOL.alurAdminAwal.pilihLingkungan)).toBeLessThan(awal.indexOf("::error::Rahasia Cloudflare"));
    for (const isi of [awal, hentikan]) {
      expect(isi).toContain("concurrency:\n  group: jejak-cloudflare-${{ inputs.lingkungan }}\n  cancel-in-progress: false\n");
      expect(isi).toContain("      LINGKUNGAN: ${{ inputs.lingkungan }}\n");
      expect(isi).toContain("      ALAMAT_TETAP_UJI: ${{ vars.JEJAK_ALAMAT_UJI }}\n      ALAMAT_TETAP_PRODUKSI: ${{ vars.JEJAK_ALAMAT_PRODUKSI }}\n");
      // Ungkapan && dan || GitHub tidak dipakai untuk memilih alamat (P-15).
      expect(isi).not.toMatch(/\$\{\{[^}]*(&&|\|\|)[^}]*\}\}/);
      const cari = blokCari(isi);
      expect(cari).toContain('            NAMA_WORKER="jejak-setara"\n            ALAMAT="$ALAMAT_TETAP_PRODUKSI"\n');
      expect(cari).toContain('            NAMA_WORKER="jejak-setara-uji"\n            ALAMAT="$ALAMAT_TETAP_UJI"\n');
      expect(cari).toContain('            ALAMAT="https://$NAMA_WORKER.$SUB.workers.dev"\n');
      expect(cari).toContain("for i in $(seq 1 3); do");
      expect(cari).toContain(`*"\\"lingkungan\\":\\"$LINGKUNGAN\\""*)`);
      expect(isi.indexOf("      - name: Cari dan periksa alamat lingkungan\n")).toBeLessThan(isi.search(/wrangler@4\.92\.0 secret (put|delete)/));
      expect(isi).not.toContain("jejak-setara-$LINGKUNGAN");
    }
    expect(blokCari(awal)).toBe(blokCari(hentikan));
    expect(TEKS_KONSOL.alurHentikan.belumAda).toBe(TEKS_KONSOL.alurAdminAwal.belumAda);
    expect(awal).toContain(`        description: "${TEKS_KONSOL.alurAdminAwal.masukanLingkungan}"\n`);
  });

  it("Jejak: uji memeriksa tipe tepat sesudah Uji Jejak (P-19; AC-13)", () => {
    const nama = namaLangkah(langkahJob(uji, "uji"));
    expect(nama[nama.indexOf("Uji Jejak") + 1]).toBe("Periksa tipe");
    expect(uji).toContain("      - name: Periksa tipe\n        run: npx -y pnpm@11.25.0 exec tsc --noEmit\n");
  });

  it("TEKS_KONSOL sama persis dengan tabel bagian Teks spesifikasi JS-16a (AC-14)", () => {
    const js16a = kunciJs16a();
    expect(Object.keys(js16a).sort()).toEqual(
      [
        ...["masukanVersi", "masukanDarurat", "bukanMain", "versiSalah", "catatanTidakAda", "idBelumDiisi", "ruangKosong", "ruangAktif"].map((x) => `alurProduksi.${x}`),
        ...["ruangDarurat", "ruangGagal", "terpasang", "muatUlang", "tidakMenjawab"].map((x) => `alurProduksi.${x}`),
        ...["masukanLingkungan", "lingkungan", "belumAda", "belumSiap"].map((x) => `alurAdminAwal.${x}`),
        ...["berhenti", "pulih", "belumAda"].map((x) => `alurHentikan.${x}`),
      ].sort(),
    );
    const datar = ratakanTeks(TEKS_KONSOL);
    for (const [kunci, teks] of Object.entries(js16a)) expect(datar[kunci], kunci).toBe(teks);
    expect(Object.keys(TEKS_KONSOL.alurProduksi).sort()).toEqual(Object.keys(js16a).filter((x) => x.startsWith("alurProduksi.")).map((x) => x.slice(13)).sort());
  });

  it("produksi.mjs memakai teks yang sama dengan TEKS_KONSOL (AC-14)", () => {
    for (const kunci of ["bukanMain", "versiSalah", "catatanTidakAda", "idBelumDiisi", "ruangKosong", "ruangAktif", "ruangDarurat", "ruangGagal"] as const) {
      expect(skrip).toContain(JSON.stringify(tp[kunci]));
    }
    expect(skrip).toContain(JSON.stringify(TEKS_KONSOL.alurAdminAwal.rahasiaCloudflare));
  });
});

/** JS-16a (bagian Teks, AC-14): kunci bertitik dan teks dari tabel spesifikasi JS-16a; "Sama dengan `x.y`" merujuk baris lain. */
function kunciJs16a(): Record<string, string> {
  const isi = baca("docs/jejak-setara/specs/JS-16a-produksi.md");
  const bagian = isi.slice(isi.indexOf("## Teks yang tampil (final)"), isi.indexOf("## Data, protokol, API, dan migrasi"));
  const hasil: Record<string, string> = {};
  let grup = "";
  for (const baris of bagian.split("\n")) {
    const judul = baris.match(/^\*\*`TEKS_KONSOL\.(\w+)`/);
    if (judul) {
      grup = judul[1];
      continue;
    }
    const sel = baris.match(/^\| `(\w+)`[^|]*\| (.+) \|$/);
    if (!grup || !sel) continue;
    const rujukan = sel[2].match(/^Sama dengan `(\w+)\.(\w+)`$/);
    hasil[`${grup}.${sel[1]}`] = rujukan ? hasil[`${rujukan[1]}.${rujukan[2]}`] : sel[2];
  }
  return hasil;
}

/** JS-16b (P-2): token huruf pusat di :root jejak.css. */
const TOKEN_HURUF = {
  "huruf-judul": '"VT323", monospace',
  "huruf-judul-sesuai": "cap-height 1",
  "huruf-teks": '"VT323", monospace',
  "huruf-teks-sesuai": "cap-height 0.64",
  "huruf-judul-baris": "1",
  "huruf-teks-baris": "1.2",
};

/** JS-16b (bagian Teks): teks pemain dan konsol dari tabel spesifikasi, serta kunci yang dihapus (D-1a). */
/** JS-21 (P-7, P-11): teks tombol Musik dan pengumumannya, dari tabel dua kolom spesifikasi JS-21. */
function kunciJs21(): Record<string, string> {
  return uraiTabelTeks(baca("docs/jejak-setara/specs/JS-21-musik.md"));
}

function kunciJs16b(): { pemain: Record<string, string>; konsol: Record<string, string>; hapus: string[] } {
  const isi = baca("docs/jejak-setara/specs/JS-16b-tampilan.md");
  const bagian = isi.slice(isi.indexOf("## Teks yang tampil (final)"), isi.indexOf("## Data, protokol, API, dan migrasi"));
  const pemain: Record<string, string> = {};
  const konsol: Record<string, string> = {};
  let sasaran: Record<string, string> | null = null;
  for (const baris of bagian.split("\n")) {
    if (baris.startsWith("**Pemain")) sasaran = pemain;
    else if (baris.startsWith("**Konsol")) sasaran = konsol;
    const sel = baris.match(/^\| `([\w.]+)` \| (.+) \|$/);
    if (sasaran && sel) sasaran[sel[1]] = sel[2];
  }
  const hapus = [...bagian.matchAll(/`(kelas\.cara\w*)`/g)].map((m) => m[1]);
  return { pemain, konsol, hapus };
}

describe("JS-16c: catatan rilis v1.0 (P-7; AC-9)", () => {
  it("memuat keenam judul templat 12.4 dan isi P-7", () => {
    const isi = baca("docs/jejak-setara/rilis/v1.0.md");
    expect(isi.match(/^## .+$/gm)).toEqual([
      "## Fitur yang masuk (JS-xx)",
      "## Migrasi D1",
      "## Perubahan protokol (PROTOKOL_VERSI)",
      "## Yang perlu dicek di lingkungan uji",
      "## Risiko",
      "## Cara kembali ke versi sebelumnya",
    ]);
    for (const kata of ["JS-16b", "JS-16c", "JS-16d", "`PROTOKOL_VERSI` naik dari 4 ke 5", "Jejak: hentikan", "Rollback"]) expect(isi, kata).toContain(kata);
  });
});

describe("JS-18: teks Teropong dan Angkot (bagian Teks yang tampil (final); AC-12)", () => {
  it("TEKS dan TEKS_KONSOL memuat tepat teks spesifikasi JS-18", () => {
    const { pemain, konsol } = kunciJs18();
    expect(Object.keys(pemain).sort()).toEqual(
      [
        "skill.teropong",
        "skill.angkot",
        "skill.cariTeropong",
        "skill.cariAngkot",
        "skill.keHalte",
        "skill.tombolHalte",
        "skill.tiba",
        "peta.judulHalte",
        "peta.batal",
        "peta.dariHalte",
        "peta.halteNomor",
        "peta.halteTujuan",
      ].sort(),
    );
    expect(Object.keys(konsol).sort()).toEqual(["skill.angkot", "skill.teropong"]);
    const datarPemain = ratakanTeks(TEKS);
    const datarKonsol = ratakanTeks(TEKS_KONSOL);
    for (const [k, t] of Object.entries(pemain)) expect(datarPemain[k], k).toBe(t);
    for (const [k, t] of Object.entries(konsol)) expect(datarKonsol[k], k).toBe(t);
    // Kelompok skill dan peta hanya memuat kunci JS-09, JS-23, dan JS-18.
    const js09 = kunciJs09();
    const js23 = uraiTabelTeks(baca("docs/jejak-setara/specs/JS-23-peta-medan.md"));
    expect(Object.keys(datarPemain).filter((k) => k.startsWith("skill.") && !(k in kunciJs27a().pemain)).sort()).toEqual(Object.keys({ ...js09.pemain, ...pemain }).filter((k) => k.startsWith("skill.")).sort());
    expect(Object.keys(datarPemain).filter((k) => k.startsWith("peta.")).sort()).toEqual(Object.keys({ ...js23, ...pemain }).filter((k) => k.startsWith("peta.")).sort());
    expect(Object.keys(datarKonsol).filter((k) => k.startsWith("skill.")).sort()).toEqual(Object.keys({ ...js09.konsol, ...konsol }).sort());
  });
});

describe("JS-23: teks peta tetap dan aturan impor peta kelas (bagian Teks; P-1)", () => {
  it("tabel Teks spesifikasi JS-23 sama dengan TEKS dan TEKS_KONSOL", () => {
    const harapan = uraiTabelTeks(baca("docs/jejak-setara/specs/JS-23-peta-medan.md"));
    expect(Object.keys(harapan).sort()).toEqual(["kelas.petaLabel", "peta.bukaBesar", "peta.halte", "peta.judul", "peta.kamuDiSini", "peta.ringkasanKejadian", "peta.tutup"]);
    const pemain = ratakanTeks(TEKS);
    const konsol = ratakanTeks(TEKS_KONSOL);
    for (const [kunci, teks] of Object.entries(harapan)) expect((kunci.startsWith("kelas.") ? konsol : pemain)[kunci], kunci).toBe(teks);
  });

  it("PetaKelas.tsx mengimpor peta_medan_4.png langsung, bukan manifest.ts (P-35 JS-10)", () => {
    const isi = baca("app/jejak-setara/admin/kelas/PetaKelas.tsx");
    expect(isi).toContain('import medan4 from "../../assets/peta/peta_medan_4.png";');
    expect(isi).not.toMatch(/assets\/manifest/);
  });
});

/** JS-25: kunci dan teks dari tabel spesifikasi JS-25; `ubah` memuat kunci lama yang teksnya diubah JS-25. */
function kunciJs25(): { pemain: Record<string, string>; konsol: Record<string, string>; ubah: Record<string, string> } {
  const isi = baca("docs/jejak-setara/specs/JS-25-ronde-5-menit.md");
  const bagian = isi.slice(isi.indexOf("## Teks yang tampil (final)"), isi.indexOf("\n## Data, protokol"));
  const batas = bagian.indexOf("`TEKS_KONSOL`:");
  const urai = (teks: string) => {
    const semua: Record<string, string> = {};
    const ubah: Record<string, string> = {};
    for (const baris of teks.split("\n")) {
      const m = /^\| `([^`]+)`( \(diubah\))? \| (.+) \|$/.exec(baris);
      if (!m) continue;
      semua[m[1]] = m[3];
      if (m[2]) ubah[m[1]] = m[3];
    }
    return { semua, ubah };
  };
  const pemain = urai(bagian.slice(0, batas));
  const konsol = urai(bagian.slice(batas));
  return { pemain: pemain.semua, konsol: konsol.semua, ubah: konsol.ubah };
}

describe("JS-25: teks final", () => {
  it("TEKS dan TEKS_KONSOL memuat tepat teks bagian Teks yang tampil (final) spesifikasi JS-25", () => {
    const { pemain, konsol, ubah } = kunciJs25();
    expect(Object.keys(pemain)).toEqual(["dunia.satuMenit"]);
    expect(Object.keys(konsol)).toHaveLength(6);
    expect(Object.keys(ubah).sort()).toEqual(["dasbor.sesiItem", "dasbor.sesiItemGuru"]);
    const datarPemain = ratakanTeks(TEKS);
    const datarKonsol = ratakanTeks(TEKS_KONSOL);
    for (const [k, t] of Object.entries(pemain)) expect(datarPemain[k], k).toBe(t);
    for (const [k, t] of Object.entries(konsol)) expect(datarKonsol[k], k).toBe(t);
  });
});


/**
 * JS-27a: kunci teks yang dibangun JS-27a (Dua pilihan, Pilih kalimat, dan jalur bersama bagian a), dengan teksnya dari
 * tabel "Teks yang tampil (final)" spesifikasi JS-27. Kunci bentuk JS-27b sampai JS-27d belum ada di kode.
 */
const KUNCI_JS27A_PEMAIN = ["dialog.langkahBentuk", "dialog.bentuk.dua", "dialog.bentuk.kalimat", "dialog.arahan.dua", "dialog.arahan.kalimat", "skill.umumPetunjukSaja"];
const KUNCI_JS27A_KONSOL = [
  "sunting.bentuk",
  "sunting.bentukNama.satu",
  "sunting.bentukNama.dua",
  "sunting.bentukNama.kalimat",
  "sunting.bentukKet.satu",
  "sunting.bentukKet.dua",
  "sunting.bentukKet.kalimat",
  "sunting.ubahBentukJudul",
  "sunting.ubahBentukIsi",
  "sunting.ubahBentukYa",
  "sunting.isiBenarSalah",
  "sunting.teksBenar",
  "sunting.teksSalah",
  "sunting.kalimatKe",
  "temuan.BENTUK_JUMLAH",
  "temuan.KALIMAT_TIDAK_COCOK",
  "statistik.bentuk",
  "statistik.faktaPoin1",
  "kelas.tepatSemua",
  "csv.bentukL1",
  "csv.poinL1",
];
/** JS-27b: kunci teks Pilih beberapa, Kelompokkan, dan skor sebagian (tabel yang sama). */
const KUNCI_JS27B_PEMAIN = [
  "dialog.bentuk.beberapa",
  "dialog.bentuk.kelompok",
  "dialog.arahan.beberapa",
  "dialog.arahan.kelompok",
  "dialog.sebagianBenar",
  "dialog.pernyataanKe",
  "dialog.penanda",
  "dialog.dariPetunjuk",
  "dialog.status.benarDipilih",
  "dialog.status.benarTerlewat",
  "dialog.status.keliruDipilih",
  "dialog.status.keliruDilewati",
  "dialog.status.kelompokBenar",
  "dialog.status.kelompokSeharusnya",
  "skill.jumlahBenar",
  "skill.umumPetunjukJumlah",
  "skill.umumPetunjukTetap",
  "pengumuman.langkah1Sebagian",
];
const KUNCI_JS27B_KONSOL = [
  "sunting.bentukNama.beberapa",
  "sunting.bentukNama.kelompok",
  "sunting.bentukKet.beberapa",
  "sunting.bentukKet.kelompok",
  "sunting.labelKelompok",
  "sunting.labelHak",
  "sunting.labelKewajiban",
  "sunting.pernyataan",
  "temuan.OPSI_BENAR_BEBERAPA",
  "temuan.KELOMPOK_LABEL",
  "statistik.persenPemilih",
  "statistik.persenBenarButir",
  "statistik.terlewatTerbanyak",
  "statistik.salahTerbanyak",
  "kelas.persenPemilih",
  "kelas.persenBenarButir",
  "kelas.jawabanButir",
  "hasil.rSebagian",
  "hasil.rPoin1",
];
/** JS-27c: kunci teks Urutkan dan Pasangkan (tabel yang sama). */
const KUNCI_JS27C_PEMAIN = [
  "dialog.bentuk.urut",
  "dialog.bentuk.pasang",
  "dialog.arahan.urut",
  "dialog.arahan.pasang",
  "dialog.belumBernomor",
  "dialog.nomor",
  "dialog.berpasangan",
  "dialog.belumBerpasangan",
  "dialog.keKanan",
  "dialog.keKiri",
  "dialog.status.urutSama",
  "dialog.status.urutKamu",
  "dialog.status.pasangBenar",
  "dialog.status.pasangSeharusnya",
  "dialog.urutanTepat",
  "rekap.kamu",
  "rekap.urutanTepat",
];
const KUNCI_JS27C_KONSOL = [
  "sunting.bentukNama.urut",
  "sunting.bentukNama.pasang",
  "sunting.bentukKet.urut",
  "sunting.bentukKet.pasang",
  "sunting.langkahKe",
  "sunting.naik",
  "sunting.turun",
  "sunting.butirKiri",
  "sunting.butirKanan",
  "sunting.pasangan",
  "sunting.tidakBerpasangan",
  "temuan.PASANGAN_SALAH",
  "temuan.KATA_SAMA",
];
/** JS-27d: kunci teks Susun kata (tabel yang sama). */
const KUNCI_JS27D_PEMAIN = ["dialog.bentuk.susun", "dialog.arahan.susun", "dialog.susunanmu", "dialog.susunanTepat"];
const KUNCI_JS27D_KONSOL = [
  "sunting.bentukNama.susun",
  "sunting.bentukKet.susun",
  "sunting.awalan",
  "sunting.kepingan",
  "sunting.tambahKepingan",
  "sunting.hapus",
  "sunting.susunanKe",
  "sunting.ulangiSusunan",
  "sunting.tambahSusunan",
  "sunting.hapusSusunan",
  "sunting.susunanKosong",
  "sunting.umpanBalikBenar",
  "sunting.umpanBalikKeliru",
  "temuan.SUSUNAN_SALAH",
  "statistik.susunanKeliru",
];
/** Teks JS-27 yang sudah dibangun (JS-27a sampai JS-27d), dari tabel "Teks yang tampil (final)" spesifikasi JS-27. */
function kunciJs27a(): { pemain: Record<string, string>; konsol: Record<string, string> } {
  const isi = baca("docs/jejak-setara/specs/JS-27-variasi-jawaban.md");
  const bagian = isi.slice(isi.indexOf("## Teks yang tampil (final)"), isi.indexOf("\n## Data, protokol"));
  const semua: Record<string, string> = {};
  for (const baris of bagian.split("\n")) {
    const m = /^\| `([^`]+)`(?: \(tetap\))? \| (.+) \|$/.exec(baris);
    if (m) semua[m[1]] = m[2];
  }
  // JS-27 T-1 (dibangun bersama JS-27d): dua kunci dari tabel teks Tambahan T-1.
  const t1 = isi.slice(isi.indexOf("## Tambahan T-1"));
  for (const baris of t1.split("\n")) {
    const m = /^\| `(pratinjau\.pitaTetap|statistik\.hurufTetap)` \| (.+) \|$/.exec(baris);
    if (m) semua[m[1]] = m[2];
  }
  const pilih = (daftar: readonly string[]) => Object.fromEntries(daftar.map((k) => [k, semua[k]]));
  return {
    pemain: pilih([...KUNCI_JS27A_PEMAIN, ...KUNCI_JS27B_PEMAIN, ...KUNCI_JS27C_PEMAIN, ...KUNCI_JS27D_PEMAIN, "pratinjau.pitaTetap"]),
    konsol: pilih([...KUNCI_JS27A_KONSOL, ...KUNCI_JS27B_KONSOL, ...KUNCI_JS27C_KONSOL, ...KUNCI_JS27D_KONSOL, "statistik.hurufTetap"]),
  };
}

describe("JS-27a: teks final (bagian Teks yang tampil (final); AC-7, AC-14)", () => {
  it("TEKS dan TEKS_KONSOL memuat tepat teks spesifikasi JS-27 untuk Dua pilihan, Pilih kalimat, dan jalur bersama", () => {
    const { pemain, konsol } = kunciJs27a();
    for (const [k, t] of Object.entries({ ...pemain, ...konsol })) expect(t, `${k} ada di tabel spesifikasi`).toBeTypeOf("string");
    const datarPemain = ratakanTeks(TEKS);
    const datarKonsol = ratakanTeks(TEKS_KONSOL);
    for (const [k, t] of Object.entries(pemain)) expect(datarPemain[k], k).toBe(t);
    for (const [k, t] of Object.entries(konsol)) expect(datarKonsol[k], k).toBe(t);
    // Kelompok bentuk hanya memuat bentuk yang sudah dibangun (JS-27a sampai JS-27d).
    const dibangunPemain = [...KUNCI_JS27A_PEMAIN, ...KUNCI_JS27B_PEMAIN, ...KUNCI_JS27C_PEMAIN, ...KUNCI_JS27D_PEMAIN];
    const dibangunKonsol = [...KUNCI_JS27A_KONSOL, ...KUNCI_JS27B_KONSOL, ...KUNCI_JS27C_KONSOL, ...KUNCI_JS27D_KONSOL];
    const bentukPemain = (k: string) => k.startsWith("dialog.bentuk.") || k.startsWith("dialog.arahan.") || k.startsWith("dialog.status.");
    expect(Object.keys(datarPemain).filter(bentukPemain).sort()).toEqual(dibangunPemain.filter(bentukPemain).sort());
    expect(Object.keys(datarKonsol).filter((k) => k.startsWith("sunting.bentuk")).sort()).toEqual(dibangunKonsol.filter((k) => k.startsWith("sunting.bentuk")).sort());
  });
});

describe("JS-27b: teks final (bagian Teks yang tampil (final); AC-7, AC-14)", () => {
  it("TEKS dan TEKS_KONSOL memuat tepat teks spesifikasi JS-27 untuk Pilih beberapa, Kelompokkan, dan skor sebagian", () => {
    const { pemain, konsol } = kunciJs27a();
    const datarPemain = ratakanTeks(TEKS);
    const datarKonsol = ratakanTeks(TEKS_KONSOL);
    for (const k of KUNCI_JS27B_PEMAIN) expect([k, datarPemain[k]]).toEqual([k, pemain[k]]);
    for (const k of KUNCI_JS27B_KONSOL) expect([k, datarKonsol[k]]).toEqual([k, konsol[k]]);
    for (const k of [...KUNCI_JS27B_PEMAIN, ...KUNCI_JS27B_KONSOL]) expect({ ...pemain, ...konsol }[k], `${k} ada di tabel spesifikasi`).toBeTypeOf("string");
  });
});

describe("JS-27c: teks final (bagian Teks yang tampil (final); AC-7, AC-14)", () => {
  it("TEKS dan TEKS_KONSOL memuat tepat teks spesifikasi JS-27 untuk Urutkan dan Pasangkan", () => {
    const { pemain, konsol } = kunciJs27a();
    const datarPemain = ratakanTeks(TEKS);
    const datarKonsol = ratakanTeks(TEKS_KONSOL);
    for (const k of KUNCI_JS27C_PEMAIN) expect([k, datarPemain[k]]).toEqual([k, pemain[k]]);
    for (const k of KUNCI_JS27C_KONSOL) expect([k, datarKonsol[k]]).toEqual([k, konsol[k]]);
    for (const k of [...KUNCI_JS27C_PEMAIN, ...KUNCI_JS27C_KONSOL]) expect({ ...pemain, ...konsol }[k], `${k} ada di tabel spesifikasi`).toBeTypeOf("string");
  });
});

describe("JS-27d: teks final (bagian Teks yang tampil (final) dan Tambahan T-1; AC-7, AC-14, AC-21)", () => {
  it("TEKS dan TEKS_KONSOL memuat tepat teks spesifikasi JS-27 untuk Susun kata", () => {
    const { pemain, konsol } = kunciJs27a();
    const datarPemain = ratakanTeks(TEKS);
    const datarKonsol = ratakanTeks(TEKS_KONSOL);
    for (const k of KUNCI_JS27D_PEMAIN) expect([k, datarPemain[k]]).toEqual([k, pemain[k]]);
    for (const k of KUNCI_JS27D_KONSOL) expect([k, datarKonsol[k]]).toEqual([k, konsol[k]]);
    for (const k of [...KUNCI_JS27D_PEMAIN, ...KUNCI_JS27D_KONSOL]) expect({ ...pemain, ...konsol }[k], `${k} ada di tabel spesifikasi`).toBeTypeOf("string");
  });

  it("T-1: pratinjau.pitaTetap dan statistik.hurufTetap sama persis dengan tabel teks Tambahan T-1", () => {
    const isi = baca("docs/jejak-setara/specs/JS-27-variasi-jawaban.md");
    const bagian = isi.slice(isi.indexOf("## Tambahan T-1"));
    const tabel: Record<string, string> = {};
    for (const baris of bagian.split("\n")) {
      const m = /^\| `([^`]+)` \| (.+) \|$/.exec(baris);
      if (m) tabel[m[1]] = m[2];
    }
    expect(tabel["pratinjau.pitaTetap"]).toBeTypeOf("string");
    expect(ratakanTeks(TEKS)["pratinjau.pitaTetap"]).toBe(tabel["pratinjau.pitaTetap"]);
    expect(ratakanTeks(TEKS_KONSOL)["statistik.hurufTetap"]).toBe(tabel["statistik.hurufTetap"]);
    // Teks lama tetap untuk bentuk yang diacak.
    expect(ratakanTeks(TEKS)["pratinjau.pita"]).toBeTypeOf("string");
    expect(ratakanTeks(TEKS_KONSOL)["statistik.huruf"]).toBeTypeOf("string");
  });
});

/** JS-28 T-1 (P-T31): kunci kelompok Tentang sesudah T-1 (isi JS-14 diganti bagian bersubjudul). */
const KUNCI_TENTANG_T1 = [
  "tentang.wilayah",
  "tentang.tujuanJudul",
  "tentang.tujuan",
  "tentang.privasiJudul",
  "tentang.privasi",
  "tentang.versiJudul",
  "tentang.versi",
  "tentang.kreditJudul",
  "tentang.tombolPrivasi",
  "tentang.tutup",
] as const;

/** JS-28b T-1 (Catatan Build): teks QR konsol yang mengikuti jalur beranda, karena tautan "Latihan sendiri" dihapus. */
const QR_ISI_T1 = 'Pindai untuk membuka latihan. Bisa juga lewat halaman Jejak Setara: ketuk "Mulai latihan", lalu "Punya kode dari guru?", dan ketik kodenya.';

/** Baris tabel teks `| kunci | teks |` di potongan spesifikasi; tanda DRAF dibuang. */
function barisTabel(teks: string): [string, string][] {
  return teks
    .split("\n")
    .map((b) => /^\| `?([^`|]+?)`?(?: \(isian\))? \| (.+) \|$/.exec(b))
    .filter((m): m is RegExpExecArray => m !== null)
    .map((m) => [m[1], m[2].replace(/^\*\*DRAF\*\* /, "")] as [string, string]);
}

/**
 * JS-28: teks final dari tabel "Teks yang tampil (final)" spesifikasi JS-28 (JS-28a dan JS-28b) dan tabel "Teks yang
 * tampil" Tambahan T-1. Teks pemain latihan dibaca dari TEKS.latihan dan TEKS_LATIHAN (potongan latihan).
 */
function kunciJs28(): { pemain: Record<string, string>; konsol: Record<string, string>; privasi: Record<string, string> } {
  const isi = baca("docs/jejak-setara/specs/JS-28-mode-solo.md");
  const bagian = isi.slice(isi.indexOf("## Teks yang tampil (final)"), isi.indexOf("\n## Data, protokol"));
  const potong = (teks: string, dari: string, sampai: string) => teks.slice(teks.indexOf(dari), sampai ? teks.indexOf(sampai, teks.indexOf(dari)) : undefined);
  const pemain: Record<string, string> = {};
  for (const [k, t] of barisTabel(potong(bagian, "**Layar pemain (`teks.ts`)**", "**Galat latihan untuk pemain"))) {
    if (k !== "Kunci" && k !== "kode.latihan") pemain[k] = t; // kode.latihan dihapus T-1 (P-T26)
  }
  for (const [k, t] of barisTabel(potong(bagian, "**Galat latihan untuk pemain", "**Panel Privasi"))) {
    if (/^LATIHAN_/.test(k)) pemain[`latihan.galat.${k}`] = t;
  }
  const privasi: Record<string, string> = {};
  for (const [k, t] of barisTabel(potong(bagian, "**Panel Privasi", "**Konsol"))) if (k !== "Bagian") privasi[k] = t.replace(/ \(sudah ada\)$/, "");
  const konsol: Record<string, string> = {};
  for (const [k, t] of barisTabel(potong(bagian, "**Konsol (`teks-konsol.ts`)**", "**Galat konsol"))) {
    if (k === "Kunci") continue;
    if (k === "Kolom") {
      const nama = ["kode", "label", "paket", "guru", "berlakuSampai", "hariIni", "tujuhHari", "status", "aksi"];
      t.split(" · ").forEach((x, i) => (konsol[`latihan.kolom.${nama[i]}`] = x));
    } else if (k === "latihan.status") {
      const [aktif, berakhir, dicabut] = t.split(" · ");
      Object.assign(konsol, { "latihan.status.aktif": aktif, "latihan.status.berakhir": berakhir, "latihan.status.dicabut": dicabut });
    } else konsol[k] = t;
  }
  for (const [k, t] of barisTabel(potong(bagian, "**Galat konsol", ""))) if (k !== "Kode") konsol[`latihan.galat.${k}`] = t;
  // Tambahan T-1.
  const t1 = isi.slice(isi.indexOf("## Tambahan T-1"));
  const teksT1 = potong(t1, "### Teks yang tampil", "### Data, API");
  for (const [k, t] of barisTabel(potong(teksT1, "**Layar pemain (`teks.ts`)**", "**Cara bermain"))) {
    if (k === "Kunci" || k === "kode.latihan (P-60)") continue;
    if (k === "beranda.situsLain") pemain[k] = "(situs lain)";
    else pemain[k] = t;
  }
  const untuk = /\| `privasiLatihan\.untuk` \(diubah\) \| (.+) \|/.exec(teksT1);
  if (untuk) privasi["Untuk apa"] = untuk[1];
  for (const [k, t] of barisTabel(potong(teksT1, "**Konsol (`teks-konsol.ts`", ""))) if (k !== "Kunci") konsol[k] = t;
  // Baris dua kunci "`latihan.umumNyala` · `latihan.umumMatiStatus` | Nyala · Mati".
  const status = /\| `latihan\.umumNyala` · `latihan\.umumMatiStatus` \| (.+) · (.+) \|/.exec(teksT1);
  if (status) Object.assign(konsol, { "latihan.umumNyala": status[1], "latihan.umumMatiStatus": status[2] });
  konsol["latihan.qrIsi"] = QR_ISI_T1;
  return { pemain, konsol, privasi };
}

describe("JS-28: teks final JS-28a, JS-28b, dan Tambahan T-1 (AC-13, AC-17 sampai AC-19, AC-26, AC-33)", () => {
  it("TEKS, TEKS_LATIHAN, dan TEKS_KONSOL memuat tepat teks spesifikasi JS-28 dan T-1", () => {
    const { pemain, konsol, privasi } = kunciJs28();
    expect(Object.keys(pemain).filter((k) => k.startsWith("latihan.galat."))).toHaveLength(10);
    expect(Object.keys(konsol).length).toBeGreaterThan(70);
    const datarPemain = { ...ratakanTeks(TEKS), ...ratakanTeks({ latihan: TEKS_LATIHAN }) };
    const datarKonsol = ratakanTeks(TEKS_KONSOL);
    for (const [k, t] of Object.entries(pemain)) expect(datarPemain[k], k).toBe(t);
    for (const [k, t] of Object.entries(konsol)) expect(datarKonsol[k], k).toBe(t);
    // Tidak ada teks latihan atau beranda di luar spesifikasi.
    const harap = Object.keys(pemain).filter((k) => k.startsWith("latihan.") || k.startsWith("beranda."));
    expect(Object.keys(datarPemain).filter((k) => k.startsWith("latihan.") || k.startsWith("beranda.")).sort()).toEqual(harap.sort());
    expect(Object.keys(datarKonsol).filter((k) => k.startsWith("latihan.") || k === "menu.latihan").sort()).toEqual(Object.keys(konsol).sort());
    expect(datarPemain["kode.latihan"]).toBeUndefined();
    // Panel Privasi latihan (P-75, T-1 P-T29): lima butir; "Di perangkat ini" memakai teks privasi yang sudah ada.
    const P = TEKS.privasiLatihan;
    expect({ disimpan: P.disimpan, untuk: P.untuk, melihat: P.melihat, lama: P.lama, tidak: P.tidak }).toEqual({
      disimpan: privasi["Yang disimpan"],
      untuk: privasi["Untuk apa"],
      melihat: privasi["Siapa yang melihat"],
      lama: privasi["Berapa lama"],
      tidak: privasi["Yang tidak disimpan"],
    });
    expect(TEKS.privasi.perangkat).toBe(privasi["Di perangkat ini"]);
  });

  it("T-1: Cara bermain dan Tentang sesuai tabel; versi sama dengan catatan rilis terbaru; alamat Neraca Warga di satu konstanta", () => {
    const t1 = baca("docs/jejak-setara/specs/JS-28-mode-solo.md").slice(baca("docs/jejak-setara/specs/JS-28-mode-solo.md").indexOf("## Tambahan T-1"));
    const cara = Object.fromEntries(barisTabel(t1.slice(t1.indexOf("**Cara bermain ("), t1.indexOf("**Tentang ("))));
    expect(TEKS_CARA.judul).toBe(cara.Judul);
    expect(TEKS_CARA.tujuan).toBe(cara.Tujuan);
    expect(TEKS_CARA.periksa).toBe(cara.Periksa);
    expect(TEKS_CARA.skill).toBe(cara["Skill dan kotak bantuan"]);
    expect(TEKS_CARA.peta).toBe(cara.Peta);
    expect(`${TEKS_CARA.modeLatihan} ${TEKS_CARA.modeKompetitif}`).toBe(cara["Latihan dan mode kompetitif"]);
    expect(`1. ${TEKS_CARA.langkah[0]} 2. ${TEKS_CARA.langkah[1]} ${TEKS_CARA.langkahKunci}`).toBe(cara["Dua langkah menjawab"]);
    expect(`Jempol kiri: ${TEKS_CARA.hp[0].isi.charAt(0).toLowerCase()}${TEKS_CARA.hp[0].isi.slice(1)} Jempol kanan: ${TEKS_CARA.hp[1].isi.charAt(0).toLowerCase()}${TEKS_CARA.hp[1].isi.slice(1)}`).toBe(cara["Kontrol: Di HP (posisi mendatar)"]);
    expect(TEKS_CARA.wilayah).toBe(cara["Label wilayah isi"]);
    const tentang = Object.fromEntries(barisTabel(t1.slice(t1.indexOf("**Tentang ("), t1.indexOf("**Konsol (`teks-konsol.ts`"))));
    expect(TEKS.tentang.tujuan).toBe(tentang.Tujuan);
    expect(TEKS.tentang.privasi).toBe(tentang.Privasi);
    expect(TEKS.tentang.versi).toBe(tentang.Versi);
    expect(TEKS.tentang.wilayah).toBe(tentang["Label wilayah isi"]);
    const rilis = readdirSync(new URL("docs/jejak-setara/rilis/", AKAR))
      .map((f) => /^v(\d+)\.(\d+)(?:\.(\d+))?\.md$/.exec(f))
      .filter((m): m is RegExpExecArray => m !== null)
      .sort((a, b) => Number(b[1]) - Number(a[1]) || Number(b[2]) - Number(a[2]) || Number(b[3] ?? 0) - Number(a[3] ?? 0))[0];
    expect(VERSI_RILIS).toBe(`${rilis[1]}.${rilis[2]}${rilis[3] ? `.${rilis[3]}` : ""}`);
    expect(ALAMAT_NERACA_WARGA).toBe("https://y4n-d.github.io/neraca-warga/");
    // Alamat Neraca Warga hanya ditulis di satu konstanta (P-T8).
    const kode = ["pemain", "admin", "bersama", "inti"].flatMap((d) =>
      readdirSync(new URL(`app/jejak-setara/${d}/`, AKAR), { recursive: true })
        .map(String)
        .filter((f) => /\.(ts|tsx)$/.test(f))
        .map((f) => baca(`app/jejak-setara/${d}/${f.replaceAll("\\", "/")}`)),
    );
    expect(kode.filter((x) => x.includes("github.io/neraca-warga"))).toHaveLength(0);
  });
});
