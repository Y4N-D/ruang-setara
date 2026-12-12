// Dialog kejadian dua langkah (spesifikasi JS-08, P-38 sampai P-50; Design System 3.5, 10, 11, dan 13). Komponen ini
// hanya menampilkan keadaan dari dialogKeadaan.ts dan meneruskan aksi pemain lewat `saatAksi`; aturan pilihan,
// penguncian, dan masa tunggu ada di modul murni itu. Dipakai layar pemain dan, di JS-12, pratinjau konsol.
// JS-09 (P-27 sampai P-32): tombol Petunjuk, kotak petunjuk, pilihan yang dicoret, dan "+1 Kompas" di kartu dampak.
// JS-27a (P-20 sampai P-23): chip bentuk, baris arahan, Dua pilihan dalam satu baris, dan Pilih kalimat dalam satu kolom.
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { useKetik } from "../pemain/ketik";
import { IKON } from "../assets/manifest";
import type { Tingkat } from "../inti/tipe";
import { isiTeks, TEKS } from "../teks";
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

export type AksiDialog = { jenis: "pilih"; id: string } | { jenis: "nomor"; n: number } | { jenis: AksiKaki };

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
  const fokusPilihan = (i: number) => kotak.current?.querySelectorAll<HTMLElement>('[data-pilihan="ya"]')[i]?.focus();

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
    if (langkah && Number.isInteger(n) && n >= 1 && n <= opsi.length) {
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
    saatAksi(terpilih ? { jenis: "kunci" } : { jenis: "pilih", id });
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
  const pilihan = (l: 1 | 2) => (
    <div
      className={l === 1 ? kolom1 : "js-susun-opsi"}
      role="group"
      aria-label={l === 1 ? d.pertanyaan1 : d.hasil1?.pertanyaan2}
      aria-describedby={l === 1 && teksArahan ? ID_ARAHAN : undefined}
    >
      {opsi.map((o, i) => {
        const coret = l === 1 && dicoret(d, o.id);
        return (
          <TombolPilihan
            key={o.id}
            huruf={HURUF[i]}
            teks={o.teks}
            terpilih={o.id === terpilih}
            nonaktif={d.mengunci}
            dicoret={coret}
            saatPilih={() => saatAksi({ jenis: "pilih", id: o.id })}
            saatTombol={enterPilihan(o.id, coret)}
          />
        );
      })}
    </div>
  );
  // JS-09 (P-29): kotak petunjuk sesudah Petunjuk dipakai; kalimat kosong (pratinjau) tidak menampilkan kotak.
  const kalimatPetunjuk = d.petunjuk?.kalimat;
  const kotakPetunjuk = kalimatPetunjuk ? (
    <div className="js-kotak-petunjuk" role="note" aria-label={TEKS.skill.petunjuk}>
      {/* eslint-disable-next-line @next/next/no-img-element -- halaman Vite, bukan Next.js */}
      <img src={IKON.ikon_petunjuk.url} alt="" width={16} height={16} />
      <p>{kalimatPetunjuk}</p>
    </div>
  ) : null;
  const h1 = d.hasil1;
  const pita = h1 ? (
    <div className="js-pita-umpan" data-benar={h1.benar ? "ya" : "tidak"}>
      <p className="js-pita-kepala">
        {/* eslint-disable-next-line @next/next/no-img-element -- halaman Vite, bukan Next.js */}
        <img className="js-ikon-emosi" src={h1.benar ? IKON.ikon_emosi_hati.url : IKON.ikon_emosi_tanya.url} alt="" width={16} height={16} />
        <span>{h1.benar ? TEKS.dialog.tepat : TEKS.dialog.belumTepat}</span>
        {h1.benar && h1.poin > 0 ? <span className="js-pita-poin">{isiTeks(TEKS.dialog.poin, { poin: h1.poin })}</span> : null}
      </p>
      <p>{h1.umpanBalik}</p>
      {!h1.benar && h1.umpanBalikBenar ? <p>{h1.umpanBalikBenar}</p> : null}
    </div>
  ) : null;
  const terkunci = opsiUmpanBalik(d).map((o) => (
    <PilihanTerkunci key={o.id} huruf={HURUF[d.opsi1.findIndex((x) => x.id === o.id)] ?? "A"} teks={o.teks} label={o.label} />
  ));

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
          <div className="js-susun-opsi">{terkunci}</div>
        </>
      ) : (
        <>
          <div className={kolom1}>{terkunci}</div>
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
