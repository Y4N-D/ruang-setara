// Dialog kejadian dua langkah (spesifikasi JS-08, P-38 sampai P-50; Design System 3.5, 10, 11, dan 13). Komponen ini
// hanya menampilkan keadaan dari dialogKeadaan.ts dan meneruskan aksi pemain lewat `saatAksi`; aturan pilihan,
// penguncian, dan masa tunggu ada di modul murni itu. Dipakai layar pemain dan, di JS-12, pratinjau konsol.
// JS-09 (P-27 sampai P-32): tombol Petunjuk, kotak petunjuk, pilihan yang dicoret, dan "+1 Kompas" di kartu dampak.
// JS-27a (P-20 sampai P-23): chip bentuk, baris arahan, Dua pilihan dalam satu baris, dan Pilih kalimat dalam satu kolom.
// JS-27b (P-24, P-25, P-29 sampai P-31): kotak centang Pilih beberapa, baris dan layar per pernyataan Kelompokkan, butir
// dari Petunjuk, pita "Sebagian benar", dan status setiap butir di umpan balik.
// JS-27c (P-26, P-27, P-31): kotak nomor Urutkan, dua kolom Pasangkan dengan garis pasangan, dan status per langkah atau
// butir kiri di umpan balik.
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { useKetik } from "../pemain/ketik";
import { IKON } from "../assets/manifest";
import type { Tingkat } from "../inti/tipe";
import { isiTeks, TEKS, teksStatusButir, teksStatusPasang, teksStatusUrut } from "../teks";
import BingkaiPiksel from "./BingkaiPiksel";
import {
  dicoret,
  fokusAwal,
  langkahChip,
  langkahPilihan,
  opsiLangkah,
  opsiUmpanBalik,
  petunjukDipakai,
  pilihanSatuKolom,
  teksPilihanTepat,
  tombolKaki,
  type AksiKaki,
  type KeadaanDialog,
} from "./dialogKeadaan";
import KartuDampak from "./KartuDampak";
import TombolPilihan, { PilihanTerkunci } from "./TombolPilihan";

export type AksiDialog = { jenis: "pilih"; id: string } | { jenis: "nomor"; n: number } | { jenis: "kelompok"; id: string; k: number } | { jenis: "ke"; i: number } | { jenis: AksiKaki };

const HURUF = ["A", "B", "C", "D"] as const;
const LABEL_KAKI: Readonly<Record<AksiKaki, string>> = {
  tutup: TEKS.dialog.tutup,
  kunci: TEKS.dialog.kunci,
  lihat: TEKS.dialog.lihatPilihan,
  situasi: TEKS.dialog.situasi,
  lanjut2: TEKS.dialog.lanjutLangkah2,
  jelajah: TEKS.dialog.lanjutMenjelajah,
  petunjuk: TEKS.skill.petunjuk,
};
const EMOSI_KARTU: Readonly<Record<Tingkat, string>> = {
  tepat: IKON.ikon_emosi_hati.url,
  kurang: IKON.ikon_emosi_keringat.url,
  berisiko: IKON.ikon_emosi_seru.url,
};

/** Label tombol Petunjuk (JS-09, P-27): "Petunjuk ({n})", atau "Petunjuk dipakai" sesudah dipakai. */
function labelPetunjuk(d: KeadaanDialog): string {
  return petunjukDipakai(d) ? TEKS.skill.dipakai : isiTeks(TEKS.skill.tombolDialog, { n: d.petunjuk?.muatan ?? 0 });
}

/** JS-27 (P-20): chip "Langkah 1 dari 2 · {bentuk}" selama Langkah 1 bentuk baru; selain itu "Langkah n dari 2". */
function labelChip(d: KeadaanDialog): string {
  const n = langkahChip(d);
  return d.bentuk && n === 1 ? isiTeks(TEKS.dialog.langkahBentuk, { n, bentuk: TEKS.dialog.bentuk[d.bentuk] }) : isiTeks(TEKS.dialog.langkah, { n });
}

/** Id baris arahan bentuk; juga deskripsi kelompok pilihan Langkah 1 untuk pembaca layar (P-20). */
const ID_ARAHAN = "js-dialog-arahan";

interface Garis {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/**
 * JS-27c (P-27, D-4 a): dua kolom Pasangkan, butir kiri berhuruf A–C dan butir kanan bernomor 1–4. Setiap pasangan
 * digambar sebagai garis `ink` 3 px dari tepi kanan butir kiri ke tepi kiri butir kanan, dan kedua butir menulis
 * pasangannya ("→ 2" dan "A ←"), sehingga makna tidak hanya dari garis.
 */
function PapanPasang({ d, saatAksi, saatTombol }: { d: KeadaanDialog; saatAksi: (a: AksiDialog) => void; saatTombol: (id: string, coret: boolean) => (e: KeyboardEvent<HTMLButtonElement>) => void }) {
  const papan = useRef<HTMLDivElement | null>(null);
  const [garis, aturGaris] = useState<Garis[]>([]);
  const kanan = d.kanan1 ?? [];
  const pasangan = d.pasangan1 ?? {};
  const nomor = (id: string | undefined) => String(kanan.findIndex((o) => o.id === id) + 1);
  const hurufKiri = (kananId: string) => {
    const i = d.opsi1.findIndex((o) => pasangan[o.id] === kananId);
    return i < 0 ? null : HURUF[i];
  };
  const kunciGaris = d.opsi1.map((o) => `${o.id}:${pasangan[o.id] ?? ""}`).join(",");
  useLayoutEffect(() => {
    const el = papan.current;
    if (!el) return;
    const ukur = () => {
      const dasar = el.getBoundingClientRect();
      const kotak = (id: string) => el.querySelector<HTMLElement>(`[data-butir="${id}"]`)?.getBoundingClientRect();
      const baru: Garis[] = [];
      for (const o of d.opsi1) {
        const a = kotak(o.id);
        const b = pasangan[o.id] ? kotak(pasangan[o.id]) : undefined;
        if (a && b) baru.push({ x1: a.right - dasar.left, y1: a.top + a.height / 2 - dasar.top, x2: b.left - dasar.left, y2: b.top + b.height / 2 - dasar.top });
      }
      aturGaris(baru);
    };
    ukur();
    const amati = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(ukur);
    amati?.observe(el);
    return () => amati?.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- garis hanya berubah bila pasangan berubah
  }, [kunciGaris]);
  const tombol = (id: string, isi: React.ReactNode, sr: string, ext: { dipilih?: boolean; coret?: boolean; berpasangan: boolean }) => (
    <button
      key={id}
      type="button"
      className="js-pilihan-dialog js-butir-pasang"
      data-pilihan="ya"
      data-butir={id}
      data-dicoret={ext.coret ? "ya" : undefined}
      data-berpasangan={ext.berpasangan ? "ya" : undefined}
      aria-pressed={ext.dipilih === undefined ? undefined : ext.dipilih}
      aria-disabled={d.mengunci || ext.coret ? true : undefined}
      onClick={() => {
        if (!d.mengunci && !ext.coret) saatAksi({ jenis: "pilih", id });
      }}
      onKeyDown={saatTombol(id, ext.coret === true)}
    >
      {isi}
      <span className="js-sr">{sr}</span>
    </button>
  );
  return (
    <div ref={papan} className="js-papan-pasang">
      <svg className="js-garis-pasang" aria-hidden="true">
        {garis.map((g, i) => (
          <line key={i} x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2} />
        ))}
      </svg>
      <div className="js-kolom-pasang">
        {d.opsi1.map((o, i) => {
          const k = pasangan[o.id];
          const label = k ? isiTeks(TEKS.dialog.keKanan, { nomor: nomor(k) }) : "";
          return tombol(
            o.id,
            <>
              <span className="js-huruf" aria-hidden="true">
                {HURUF[i]}
              </span>
              <span className="js-teks-pilihan" aria-hidden="true">
                {o.teks}
              </span>
              <span className="js-label-pasang" aria-hidden="true">
                {label}
              </span>
            </>,
            `${HURUF[i]}. ${o.teks}, ${k ? isiTeks(TEKS.dialog.berpasangan, { nomor: nomor(k) }) : TEKS.dialog.belumBerpasangan}`,
            { dipilih: d.kiriDipilih === o.id, berpasangan: k !== undefined },
          );
        })}
      </div>
      <div className="js-kolom-pasang">
        {kanan.map((o, i) => {
          const h = hurufKiri(o.id);
          const coret = d.petunjuk?.dicoret === o.id;
          return tombol(
            o.id,
            <>
              <span className="js-huruf" aria-hidden="true">
                {i + 1}
              </span>
              <span className="js-teks-pilihan" aria-hidden="true">
                {o.teks}
              </span>
              <span className="js-label-pasang" aria-hidden="true">
                {h ? isiTeks(TEKS.dialog.keKiri, { huruf: h }) : ""}
              </span>
            </>,
            `${i + 1}. ${o.teks}, ${coret ? TEKS.skill.dicoret : h ? isiTeks(TEKS.dialog.berpasangan, { nomor: h }) : TEKS.dialog.belumBerpasangan}`,
            { coret, berpasangan: h !== null },
          );
        })}
      </div>
    </div>
  );
}

/**
 * JS-27d (P-28, P-29): Susun kata. Baris kalimat berisi awalan (tidak bisa diketuk) dan kepingan yang sudah ditempatkan
 * menurut urutan pemain; di bawahnya kepingan yang belum ditempatkan menurut urutan tampil, sebagai tombol yang membungkus.
 * Pembaca layar membaca kalimat setiap kali berubah (`aria-live`). Kepingan dari Petunjuk terkunci di awal kalimat.
 */
/** JS-27d: memindah fokus ke butir `id` sesudah gambar berikutnya (kepingan Susun kata digambar ulang di tempat lain). */
function fokusButir(akar: HTMLElement | null, id: string | undefined): void {
  if (!akar || !id) return;
  setTimeout(() => akar.querySelector<HTMLElement>(`[data-butir="${id}"]`)?.focus(), 0);
}

function PapanSusun({ d, saatAksi, saatTombol }: { d: KeadaanDialog; saatAksi: (a: AksiDialog) => void; saatTombol: (id: string, coret: boolean) => (e: KeyboardEvent<HTMLButtonElement>) => void }) {
  const isian = d.isian1 ?? {};
  const tetap = d.petunjuk?.tetap;
  const terpasang = d.opsi1.filter((o) => isian[o.id] !== undefined).sort((a, b) => (isian[a.id] ?? 0) - (isian[b.id] ?? 0));
  const tombol = (o: { id: string; teks: string }, diKalimat: boolean) => {
    const dikunci = diKalimat && o.id === tetap;
    return (
      <button
        key={o.id}
        type="button"
        className="js-pilihan-dialog js-kepingan"
        data-pilihan="ya"
        data-butir={o.id}
        data-petunjuk={dikunci ? "ya" : undefined}
        aria-disabled={d.mengunci || dikunci ? true : undefined}
        onClick={(e) => {
          if (d.mengunci || dikunci) return;
          saatAksi({ jenis: "pilih", id: o.id });
          fokusButir(e.currentTarget.closest(".js-papan-susun"), o.id);
        }}
        onKeyDown={(e) => {
          saatTombol(o.id, dikunci)(e);
          if (e.key === "Enter" && !dikunci) fokusButir(e.currentTarget.closest(".js-papan-susun"), o.id);
        }}
      >
        {o.teks}
        {dikunci ? <span className="js-tanda-petunjuk">{TEKS.dialog.dariPetunjuk}</span> : null}
      </button>
    );
  };
  return (
    <div className="js-papan-susun">
      <div className="js-kalimat-susun" aria-live="polite">
        {d.awalan ? <span className="js-awalan-susun">{d.awalan}</span> : null}
        {terpasang.map((o) => tombol(o, true))}
      </div>
      <div className="js-sisa-susun">{d.opsi1.filter((o) => isian[o.id] === undefined).map((o) => tombol(o, false))}</div>
    </div>
  );
}

export interface PropsDialogKejadian {
  d: KeadaanDialog;
  /** Lembar menutupi area dialog (perangkat sentuh dengan tinggi ≤ 500 px), atau panel 70% (P-39). */
  bentuk: "lembar" | "panel";
  ruangUji: boolean;
  saatAksi: (a: AksiDialog) => void;
  /** JS-14 (P-24): teks situasi muncul per huruf; pratinjau konsol tidak mengisinya. */
  ketik?: boolean;
  saatHurufKetik?: (teks: string, dari: number, ke: number) => void;
}

/** JS-14 (P-25): situasi yang sudah tampil penuh di tab ini tidak berjalan lagi. */
const SITUASI_PENUH = new Set<string>();

/** JS-14 (P-24 sampai P-26): teks situasi muncul per huruf bila diaktifkan; teks lengkap tersedia untuk pembaca layar. */
function KotakSituasi({ teks, kunci, aktif, saatHuruf }: { teks: string; kunci: string; aktif: boolean; saatHuruf?: (teks: string, dari: number, ke: number) => void }) {
  const [jalan] = useState(() => aktif && !SITUASI_PENUH.has(kunci));
  const { tampil, selesai, lewati } = useKetik(teks, jalan, saatHuruf ? (dari, ke) => saatHuruf(teks, dari, ke) : undefined);
  useEffect(() => {
    if (selesai) SITUASI_PENUH.add(kunci);
  }, [selesai, kunci]);
  useEffect(
    () => () => {
      SITUASI_PENUH.add(kunci);
    },
    [kunci],
  );
  // Sesudah dilewati, kotak ini tidak lagi bisa difokus, jadi fokus pindah ke pilihan pertama di dialog (P-25, P-67).
  const lewatiDanFokus = (el: HTMLElement) => {
    const dialog = el.closest<HTMLElement>('[role="dialog"]');
    lewati();
    window.requestAnimationFrame(() => (dialog?.querySelector<HTMLElement>('[data-pilihan="ya"]') ?? dialog)?.focus());
  };
  if (!jalan || selesai) return <p className="js-situasi">{teks}</p>;
  return (
    <>
      <p
        className="js-situasi"
        role="button"
        tabIndex={0}
        aria-label={TEKS.ketik.label}
        onClick={(e) => lewatiDanFokus(e.currentTarget)}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          e.stopPropagation();
          lewatiDanFokus(e.currentTarget);
        }}
      >
        <span aria-hidden="true">{tampil}</span>
      </p>
      <p className="js-sr">{teks}</p>
    </>
  );
}

export default function DialogKejadian({ d, bentuk, ruangUji, saatAksi, ketik, saatHurufKetik }: PropsDialogKejadian) {
  const kotak = useRef<HTMLElement | null>(null);
  const langkah = langkahPilihan(d);
  const opsi = langkah ? opsiLangkah(d, langkah) : [];
  const terpilih = langkah === 1 ? d.pilihan1 : langkah === 2 ? d.pilihan2 : null;
  const beberapa = d.bentuk === "beberapa";
  const isian = d.isian1 ?? {};
  const tanpaHasil1 = d.hasil1 === null;

  // Fokus awal setiap tampilan baru (P-49): pilihan pertama (atau yang terpilih), atau tombol utama.
  useLayoutEffect(() => {
    const k = kotak.current;
    if (!k) return;
    const sasaran = fokusAwal(d);
    // JS-09 (P-29): fokus awal melewati pilihan yang dicoret Petunjuk.
    const el =
      sasaran === "pilihan"
        ? (k.querySelector<HTMLElement>('[data-pilihan="ya"][aria-pressed="true"]') ?? k.querySelector<HTMLElement>('[data-pilihan="ya"]:not([data-dicoret="ya"])'))
        : k.querySelector<HTMLElement>(`[data-aksi="${sasaran}"]`);
    (el ?? k).focus();
    // Hanya saat tampilan berganti atau Langkah 2 siap, bukan setiap pilihan berubah.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [d.kejadianId, d.tampilan, tanpaHasil1]);

  const daftarFokus = () => [...(kotak.current?.querySelectorAll<HTMLElement>("button") ?? [])];
  // JS-27d: kepingan Susun kata pindah antara kalimat dan bawah (tombol baru), jadi fokus dicari lewat id sesudah digambar.
  const fokusPilihan = (i: number) =>
    d.bentuk === "susun" && langkah === 1 ? fokusButir(kotak.current, d.opsi1[i]?.id) : kotak.current?.querySelectorAll<HTMLElement>('[data-pilihan="ya"]')[i]?.focus();

  // Papan ketik (P-49): angka memilih, panah memindah fokus di antara pilihan, Esc menutup, fokus dikurung.
  const tekan = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      saatAksi({ jenis: "tutup" });
      return;
    }
    if (e.key === "Tab") {
      const semua = daftarFokus();
      if (semua.length === 0) return;
      const i = semua.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        semua[semua.length - 1].focus();
      } else if (!e.shiftKey && i === semua.length - 1) {
        e.preventDefault();
        semua[0].focus();
      }
      return;
    }
    const n = Number(e.key);
    if (langkah && !(langkah === 1 && (d.bentuk === "kelompok" || d.bentuk === "pasang")) && Number.isInteger(n) && n >= 1 && n <= opsi.length) {
      e.preventDefault();
      saatAksi({ jenis: "nomor", n });
      fokusPilihan(n - 1);
      return;
    }
    const pilihanAktif = (document.activeElement as HTMLElement | null)?.dataset.pilihan === "ya";
    if (langkah && pilihanAktif && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      const semua = [...(kotak.current?.querySelectorAll<HTMLElement>('[data-pilihan="ya"]') ?? [])];
      const i = semua.indexOf(document.activeElement as HTMLElement);
      const maju = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
      semua[(i + maju + semua.length) % semua.length]?.focus();
    }
  };

  /** Enter pada pilihan: mengunci bila sudah ada pilihan, selain itu memilihnya (P-43, P-49). Pilihan yang dicoret: diam. */
  const enterPilihan = (id: string, coret: boolean) => (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    e.stopPropagation();
    if (coret) return;
    // JS-27b (P-24): di Pilih beberapa, Enter membalik pilihan dan tidak mengunci. JS-27c: Urutkan dan Pasangkan juga.
    saatAksi(terpilih && !(langkah === 1 && d.isian1) ? { jenis: "kunci" } : { jenis: "pilih", id });
  };

  const situasi = <KotakSituasi key={d.kejadianId} teks={d.situasi} kunci={d.kejadianId} aktif={ketik === true} saatHuruf={saatHurufKetik} />;
  const pertanyaan = (teks: string | undefined) => (teks ? <p className="js-pertanyaan">{teks}</p> : null);
  // JS-27 (P-20, D-2 a): arahan tampil di bawah pertanyaan Langkah 1 pada kemunculan pertama bentuk itu dalam ronde, dan
  // selalu menjadi deskripsi kelompok pilihan; bila tidak tampil, teksnya hanya untuk pembaca layar.
  const teksArahan = d.bentuk ? TEKS.dialog.arahan[d.bentuk] : null;
  const arahan = (tampil: boolean) =>
    teksArahan ? (
      <p id={ID_ARAHAN} className={tampil && d.arahan ? "js-arahan" : "js-sr"}>
        {teksArahan}
      </p>
    ) : null;
  const kolom1 = pilihanSatuKolom(d) ? "js-susun-opsi" : "js-kisi-opsi";
  const label = d.kelompok ?? ["", ""];
  const tetap = d.petunjuk?.tetap;
  // JS-27b (P-25, P-29): satu pernyataan Kelompokkan dengan dua tombol kelompok; pernyataan dari Petunjuk dikunci.
  const barisKelompok = (i: number) => {
    const o = d.opsi1[i];
    const dikunci = o.id === tetap;
    return (
      <div key={o.id} className="js-baris-kelompok" role="group" aria-label={`${HURUF[i]}. ${o.teks}`}>
        <p className="js-teks-pilihan">
          <b>{HURUF[i]}</b> {o.teks}
          {dikunci ? <span className="js-tanda-petunjuk">{TEKS.dialog.dariPetunjuk}</span> : null}
        </p>
        <div className="js-kisi-opsi">
          {[0, 1].map((k) => (
            <button
              key={k}
              type="button"
              className="js-pilihan-dialog js-tombol-kelompok"
              data-pilihan="ya"
              aria-pressed={isian[o.id] === k}
              aria-disabled={d.mengunci || dikunci ? true : undefined}
              onClick={() => {
                if (!d.mengunci && !dikunci) saatAksi({ jenis: "kelompok", id: o.id, k });
              }}
            >
              {label[k]}
              {dikunci ? <span className="js-sr">, {TEKS.dialog.dariPetunjuk}</span> : null}
            </button>
          ))}
        </div>
      </div>
    );
  };
  const ke = d.ke ?? 0;
  const pilihan = (l: 1 | 2) => (
    <div
      className={l === 1 ? (d.bentuk === "kelompok" ? "js-susun-opsi" : d.bentuk === "urut" ? "js-susun-opsi js-susun-urut" : d.bentuk === "pasang" || d.bentuk === "susun" ? undefined : kolom1) : "js-susun-opsi"}
      role="group"
      aria-label={l === 1 ? d.pertanyaan1 : d.hasil1?.pertanyaan2}
      aria-describedby={l === 1 && teksArahan ? ID_ARAHAN : undefined}
    >
      {l === 1 && d.bentuk === "pasang" ? (
        <PapanPasang d={d} saatAksi={saatAksi} saatTombol={enterPilihan} />
      ) : l === 1 && d.bentuk === "susun" ? (
        <PapanSusun d={d} saatAksi={saatAksi} saatTombol={enterPilihan} />
      ) : l === 1 && d.bentuk === "kelompok" ? (
        d.ringkas ? (
          <>
            <p className="js-kelompok-ke">{isiTeks(TEKS.dialog.pernyataanKe, { i: ke + 1 })}</p>
            {barisKelompok(ke)}
            <div className="js-penanda-kelompok">
              {d.opsi1.map((o, i) => (
                <button key={o.id} type="button" className="js-tombol js-penanda" aria-current={i === ke ? "true" : undefined} onClick={() => saatAksi({ jenis: "ke", i })}>
                  {isian[o.id] === undefined ? String(i + 1) : isiTeks(TEKS.dialog.penanda, { i: i + 1, label: label[isian[o.id]] })}
                </button>
              ))}
            </div>
          </>
        ) : (
          d.opsi1.map((_, i) => barisKelompok(i))
        )
      ) : (
        opsi.map((o, i) => {
          const coret = l === 1 && dicoret(d, o.id);
          const centang = l === 1 && beberapa;
          const urut = l === 1 && d.bentuk === "urut";
          return (
            <TombolPilihan
              key={o.id}
              huruf={HURUF[i]}
              teks={o.teks}
              terpilih={centang ? isian[o.id] === 1 : o.id === terpilih}
              nonaktif={d.mengunci}
              dicoret={coret}
              centang={centang}
              nomor={urut ? (isian[o.id] ?? null) : undefined}
              dariPetunjuk={urut && o.id === tetap}
              saatPilih={() => saatAksi({ jenis: "pilih", id: o.id })}
              saatTombol={enterPilihan(o.id, coret)}
            />
          );
        })
      )}
    </div>
  );
  // JS-09 (P-29): kotak petunjuk sesudah Petunjuk dipakai; kalimat kosong (pratinjau) tidak menampilkan kotak.
  const kalimatPetunjuk = d.petunjuk?.kalimat;
  const jumlahBenar = d.petunjuk?.jumlah;
  const kotakPetunjuk = kalimatPetunjuk ? (
    <div className="js-kotak-petunjuk" role="note" aria-label={TEKS.skill.petunjuk}>
      {/* eslint-disable-next-line @next/next/no-img-element -- halaman Vite, bukan Next.js */}
      <img src={IKON.ikon_petunjuk.url} alt="" width={16} height={16} />
      <p>
        {kalimatPetunjuk}
        {/* JS-27b (P-29): Pilih beberapa menambah jumlah jawaban benar. */}
        {jumlahBenar ? ` ${isiTeks(TEKS.skill.jumlahBenar, { n: jumlahBenar })}` : null}
      </p>
    </div>
  ) : null;
  const h1 = d.hasil1;
  // JS-27b (P-30): "Sebagian benar" bila poin lebih dari 0 tetapi kurang dari 40, dengan ikon tingkat kurang tepat.
  const jenisPita = h1?.benar ? "tepat" : h1 && h1.poin > 0 ? "sebagian" : "belum";
  const pita = h1 ? (
    <div className="js-pita-umpan" data-benar={h1.benar ? "ya" : "tidak"} data-jenis={jenisPita}>
      <p className="js-pita-kepala">
        {/* eslint-disable-next-line @next/next/no-img-element -- halaman Vite, bukan Next.js */}
        <img className="js-ikon-emosi" src={jenisPita === "tepat" ? IKON.ikon_emosi_hati.url : jenisPita === "sebagian" ? IKON.ikon_emosi_keringat.url : IKON.ikon_emosi_tanya.url} alt="" width={16} height={16} />
        <span>{jenisPita === "tepat" ? TEKS.dialog.tepat : jenisPita === "sebagian" ? TEKS.dialog.sebagianBenar : TEKS.dialog.belumTepat}</span>
        {h1.poin > 0 ? <span className="js-pita-poin">{isiTeks(TEKS.dialog.poin, { poin: h1.poin })}</span> : null}
      </p>
      <p>{h1.umpanBalik}</p>
      {!h1.benar && h1.umpanBalikBenar ? <p>{h1.umpanBalikBenar}</p> : null}
    </div>
  ) : null;
  // JS-27b (P-31): status setiap butir dengan kata; mode ringkas hanya huruf dan status dalam kisi dua kolom.
  const rincian = h1?.rincian1;
  const kanan1 = d.kanan1 ?? [];
  const nomorKanan = (id: string) => (id === "" ? "" : String(kanan1.findIndex((o) => o.id === id) + 1));
  // JS-27d (P-31): kalimat Susun kata dari id kepingan per posisi, dengan awalan.
  const kalimatSusun = (ids: string[]) => [d.awalan ?? "", ...ids.map((id) => d.opsi1.find((o) => o.id === id)?.teks ?? "")].filter((x) => x !== "").join(" ");
  const terkunci = rincian
    ? d.bentuk === "susun"
      ? [
          <p key="kamu" className="js-status-butir" data-benar={h1?.benar ? "ya" : "tidak"}>
            {isiTeks(TEKS.dialog.susunanmu, { kalimat: kalimatSusun(rincian.map((r) => r.kamu).filter((x) => x !== "")) })}
          </p>,
          ...(h1?.benar
            ? []
            : [
                <p key="tepat" className="js-status-butir" data-benar="ya">
                  {isiTeks(TEKS.dialog.susunanTepat, { kalimat: kalimatSusun(rincian.map((r) => r.tepat)) })}
                </p>,
              ]),
        ]
      : d.bentuk === "urut"
      ? [
          // JS-27c (P-31): urutan benar 1–4, setiap langkah dengan "Sama denganmu" atau "Kamu: ke-{n}" (satu kolom).
          <p key="judul" className="js-kelompok-ke">
            {TEKS.dialog.urutanTepat}
          </p>,
          ...rincian.map((r) => (
            <p key={r.id} className="js-status-butir" data-benar={r.kamu === r.tepat ? "ya" : "tidak"}>
              <b>{r.tepat}</b> <span className="js-teks-pilihan">{d.opsi1.find((o) => o.id === r.id)?.teks}</span> <span className="js-label-pilihan">{teksStatusUrut(r.kamu, r.tepat)}</span>
            </p>
          )),
        ]
      : d.bentuk === "pasang"
        ? // JS-27c (P-31): setiap butir kiri "{huruf} dengan {nomor}: benar" atau "…: seharusnya {nomor}"; mode penuh
          // menambah teks butir kiri dan butir kanan pasangannya yang benar.
          rincian.map((r) => {
            const i = d.opsi1.findIndex((o) => o.id === r.id);
            return (
              <p key={r.id} className="js-status-butir" data-benar={r.kamu === r.tepat ? "ya" : "tidak"}>
                {d.ringkas ? null : (
                  <>
                    <b>{HURUF[i]}</b>{" "}
                    <span className="js-teks-pilihan">
                      {d.opsi1[i]?.teks} → {kanan1.find((o) => o.id === r.tepat)?.teks}
                    </span>{" "}
                  </>
                )}
                <span className="js-label-pilihan">{teksStatusPasang(HURUF[i] ?? "?", nomorKanan(r.kamu), nomorKanan(r.tepat))}</span>
              </p>
            );
          })
        : rincian.map((r) => {
        const i = d.opsi1.findIndex((o) => o.id === r.id);
        const status = d.bentuk === "kelompok" ? teksStatusButir("kelompok", r.kamu === r.tepat, false, label[Number(r.tepat)]) : teksStatusButir(d.bentuk, r.tepat === "1", r.kamu === "1");
        return (
          <p key={r.id} className="js-status-butir" data-benar={r.kamu === r.tepat ? "ya" : "tidak"}>
            <b>{HURUF[i]}</b> {d.ringkas ? null : <span className="js-teks-pilihan">{d.opsi1[i]?.teks}</span>} <span className="js-label-pilihan">{status}</span>
          </p>
        );
      })
    : opsiUmpanBalik(d).map((o) => <PilihanTerkunci key={o.id} huruf={HURUF[d.opsi1.findIndex((x) => x.id === o.id)] ?? "A"} teks={o.teks} label={o.label} />);
  const kolomUmpan = rincian ? (d.ringkas && d.bentuk !== "urut" && d.bentuk !== "susun" ? "js-kisi-status" : "js-susun-opsi") : d.ringkas ? "js-susun-opsi" : kolom1;

  let isi;
  switch (d.tampilan) {
    case "langkah1":
      isi = (
        <>
          {situasi}
          {pertanyaan(d.pertanyaan1)}
          {arahan(true)}
          {kotakPetunjuk}
          {pilihan(1)}
        </>
      );
      break;
    case "situasi1":
      isi = (
        <>
          {situasi}
          {pertanyaan(d.pertanyaan1)}
          {arahan(true)}
        </>
      );
      break;
    case "pilihan1":
      isi = (
        <>
          {kotakPetunjuk ?? pertanyaan(d.pertanyaan1)}
          {arahan(kotakPetunjuk === null)}
          {pilihan(1)}
        </>
      );
      break;
    case "umpan":
      isi = d.ringkas ? (
        <>
          {pita}
          <div className={kolomUmpan}>{terkunci}</div>
        </>
      ) : (
        <>
          <div className={kolomUmpan}>{terkunci}</div>
          {pita}
        </>
      );
      break;
    case "langkah2":
      isi = (
        <>
          {situasi}
          {pertanyaan(d.hasil1?.pertanyaan2)}
          {d.hasil1 ? pilihan(2) : null}
        </>
      );
      break;
    case "situasi2":
      isi = (
        <>
          {situasi}
          {pertanyaan(d.hasil1?.pertanyaan2)}
        </>
      );
      break;
    case "pilihan2":
      isi = (
        <>
          {pertanyaan(d.hasil1?.pertanyaan2)}
          {d.hasil1 ? pilihan(2) : null}
        </>
      );
      break;
    case "kartu":
      isi = d.hasil2 ? (
        <KartuDampak
          tingkat={d.hasil2.tingkat}
          poin={d.hasil2.poin}
          terjadi={d.hasil2.terjadi}
          hak={d.hasil2.kartu.hak}
          kewajiban={d.hasil2.kartu.kewajiban}
          rujukan={d.hasil2.kartu.rujukan}
          pilihanTepat={teksPilihanTepat(d)}
          ruangUji={ruangUji}
          ringkas={d.ringkas}
          ikonEmosi={EMOSI_KARTU}
          tambahKompas={d.tambahKompas ? IKON.ikon_kompas.url : null}
        />
      ) : null;
      break;
  }

  return (
    <section
      ref={kotak}
      className="js-dialog"
      data-bentuk={bentuk}
      data-tampilan={d.tampilan}
      data-ringkas={d.ringkas ? "ya" : "tidak"}
      data-mengunci={d.mengunci ? "ya" : undefined}
      role="dialog"
      aria-modal="true"
      aria-labelledby="js-dialog-judul"
      aria-describedby="js-dialog-chip"
      tabIndex={-1}
      onKeyDown={tekan}
    >
      <BingkaiPiksel className="js-dialog-bingkai">
        <header className="js-dialog-kepala">
          {/* eslint-disable-next-line @next/next/no-img-element -- halaman Vite, bukan Next.js */}
          <img className="js-ikon-zona" src={IKON[`ikon_zona_${d.zona}`]?.url} alt="" width={16} height={16} />
          <h2 id="js-dialog-judul">{d.judul}</h2>
          <span id="js-dialog-chip" className="js-chip">
            {labelChip(d)}
          </span>
        </header>
        <div className="js-dialog-isi">{isi}</div>
        <footer className="js-dialog-kaki">
          {tombolKaki(d).map((b) => (
            <button
              key={b.aksi}
              type="button"
              data-aksi={b.aksi}
              data-dipakai={b.aksi === "petunjuk" && petunjukDipakai(d) ? "ya" : undefined}
              className={`js-tombol js-tombol-dialog${b.utama ? " js-tombol-utama" : ""}`}
              aria-disabled={!b.aktif || d.mengunci ? true : undefined}
              onClick={() => {
                if (b.aktif && !d.mengunci) saatAksi({ jenis: b.aksi });
              }}
            >
              {b.aksi === "petunjuk" ? labelPetunjuk(d) : LABEL_KAKI[b.aksi]}
            </button>
          ))}
        </footer>
      </BingkaiPiksel>
    </section>
  );
}
