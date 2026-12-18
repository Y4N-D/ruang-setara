// Layar latihan sendiri (spesifikasi JS-28, P-60 sampai P-76; Tambahan T-1, P-T22 sampai P-T28). Potongan dinamis
// (P-76): dimuat saat "Mulai latihan" diketuk di beranda, saat halaman dibuka dengan ?latihan=, atau saat ronde
// latihan berakhir. Keadaan dan permintaan jaringan diatur App; layar ini hanya menampilkan dan meminta.
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import {
  KODE_GALAT_LATIHAN,
  POLA_KODE_LATIHAN,
  normalkanKodeLatihan,
  skemaMulaiLatihanJawaban,
  skemaPeriksaLatihan,
  type DurasiLatihan,
  type PeriksaLatihan,
} from "../inti/latihan";
import "../styles/latihan.css";
import { isiTeks, TEKS } from "../teks";
import { TEKS_LATIHAN } from "../teks-latihan";
import { IKON_AVATAR } from "./avatar";
import { Panel, PitaGalat } from "./Gabung";
import { Butir } from "./Rekap";
import type { ButirRekap } from "./rekapKeadaan";

const L = { ...TEKS.latihan, ...TEKS_LATIHAN };
const R = TEKS.rekap;
const [INFO_KIRI, INFO_KANAN = ""] = L.infoPaket.split("{paket}");

/** P-61: isian kode latihan, galat format tanpa menghubungi server, dan pita info latihan tanpa kode (P-T22). */
export function LayarKodeLatihan({
  awal,
  memeriksa,
  galat,
  info,
  saatKirim,
  saatKembali,
}: {
  awal: string;
  memeriksa: boolean;
  galat: string | null;
  /** T-1 (P-T22): "Latihan tanpa kode sedang tidak tersedia…" sebagai pita mist. */
  info: string | null;
  saatKirim: (kode: string) => void;
  saatKembali: () => void;
}) {
  const [nilai, setNilai] = useState(awal);
  const [galatFormat, setGalatFormat] = useState(false);
  const sah = POLA_KODE_LATIHAN.test(normalkanKodeLatihan(nilai));
  const teksGalat = galatFormat ? L.galatFormat : galat;
  return (
    <Panel judul={L.judul}>
      {info ? <p className="js-pita-info">{info}</p> : null}
      <form
        className="js-formulir"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (memeriksa) return;
          if (!sah) {
            setGalatFormat(true);
            return;
          }
          setGalatFormat(false);
          saatKirim(normalkanKodeLatihan(nilai));
        }}
      >
        <label className="js-label" htmlFor="js-kode-latihan">
          {L.labelKode}
        </label>
        <input
          id="js-kode-latihan"
          className="js-isian js-isian-kode"
          value={nilai}
          onChange={(e) => {
            setNilai(e.target.value.toUpperCase());
            setGalatFormat(false);
          }}
          maxLength={6}
          autoCapitalize="characters"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          inputMode="text"
          aria-describedby={teksGalat ? "js-kode-latihan-petunjuk js-kode-latihan-galat" : "js-kode-latihan-petunjuk"}
          aria-invalid={teksGalat ? true : undefined}
        />
        <p className="js-petunjuk" id="js-kode-latihan-petunjuk">
          {memeriksa ? L.memeriksa : L.petunjukKode}
        </p>
        <PitaGalat id="js-kode-latihan-galat" teks={teksGalat} />
        <button type="submit" className="js-tombol js-tombol-utama" aria-disabled={nilai.trim() === "" || memeriksa}>
          {L.lanjut}
        </button>
      </form>
      <button type="button" className="js-tombol" onClick={saatKembali}>
        {L.kembali}
      </button>
    </Panel>
  );
}

/** Kelompok tombol radio dengan panah (pola layar identitas JS-03). */
function KelompokRadio<T>({
  id,
  label,
  pilihan,
  terpilih,
  saatPilih,
  kelas,
}: {
  id: string;
  label: string;
  pilihan: readonly { nilai: T; isi: ReactNode; label?: string }[];
  terpilih: T | null;
  saatPilih: (n: T) => void;
  kelas: string;
}) {
  const tombol = useRef<(HTMLButtonElement | null)[]>([]);
  const iTerpilih = pilihan.findIndex((p) => p.nilai === terpilih);
  const pindah = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const maju = e.key === "ArrowRight" || e.key === "ArrowDown";
    const mundur = e.key === "ArrowLeft" || e.key === "ArrowUp";
    if (!maju && !mundur) return;
    e.preventDefault();
    const j = (i + (maju ? 1 : -1) + pilihan.length) % pilihan.length;
    saatPilih(pilihan[j].nilai);
    tombol.current[j]?.focus();
  };
  return (
    <div className="js-kelompok">
      <p className="js-label" id={`${id}-label`}>
        {label}
      </p>
      <div className={kelas} role="radiogroup" aria-labelledby={`${id}-label`}>
        {pilihan.map((p, i) => (
          <button
            key={String(p.nilai)}
            ref={(el) => {
              tombol.current[i] = el;
            }}
            type="button"
            role="radio"
            className="js-pilihan"
            aria-checked={i === iTerpilih}
            aria-label={p.label}
            tabIndex={i === (iTerpilih >= 0 ? iTerpilih : 0) ? 0 : -1}
            onClick={() => saatPilih(p.nilai)}
            onKeyDown={(e) => pindah(e, i)}
          >
            {p.isi}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * P-63 dan T-1 (P-T22, P-T23): layar masuk latihan. Latihan berkode menampilkan label dari guru; latihan tanpa kode
 * menampilkan "Punya kode dari guru?" di kanan judul. "Mulai latihan" aria-disabled sampai avatar dipilih.
 */
export function LayarMasukLatihan({
  info,
  durasi,
  avatar,
  memulai,
  galat,
  kaki,
  saatDurasi,
  saatAvatar,
  saatMulai,
  saatKembali,
  saatPunyaKode,
}: {
  info: PeriksaLatihan;
  durasi: DurasiLatihan;
  avatar: number | null;
  memulai: boolean;
  galat: string | null;
  /** JS-14: Menu dan suara di baris kaki. */
  kaki: ReactNode;
  saatDurasi: (d: DurasiLatihan) => void;
  saatAvatar: (a: number) => void;
  saatMulai: () => void;
  saatKembali: () => void;
  saatPunyaKode: () => void;
}) {
  const siap = avatar !== null && !memulai;
  return (
    <main className="js-layar">
      <div className="js-bingkai js-panel js-masuk-latihan">
        <div className="js-masuk-kepala">
          <h1>{L.judul}</h1>
          {info.umum ? (
            <button type="button" className="js-tautan-tombol" onClick={saatPunyaKode}>
              {L.punyaKode}
            </button>
          ) : null}
        </div>
        <div className="js-masuk-info">
          <p>
            {/* "{paket} · {n} kejadian": nama paket dengan huruf judul (Design System 3.3). */}
            {INFO_KIRI}
            <span className="js-masuk-paket">{info.paket.nama}</span>
            {isiTeks(INFO_KANAN, { n: info.paket.jumlahKejadian })}
          </p>
          {!info.umum && info.label ? <p>{isiTeks(L.dariGuru, { label: info.label })}</p> : null}
        </div>
        <div className="js-identitas">
          <KelompokRadio
            id="js-lama-latihan"
            label={L.kelompokLama}
            kelas="js-masuk-lama"
            terpilih={durasi}
            saatPilih={saatDurasi}
            pilihan={info.durasi.map((n) => ({ nilai: n, isi: isiTeks(L.lama, { n }) }))}
          />
          <KelompokRadio
            id="js-avatar-latihan"
            label={TEKS.identitas.kelompokAvatar}
            kelas="js-kisi-avatar"
            terpilih={avatar}
            saatPilih={saatAvatar}
            pilihan={IKON_AVATAR.map((src, i) => ({
              nilai: i,
              // eslint-disable-next-line @next/next/no-img-element -- halaman Vite, bukan Next.js
              isi: <img src={src} alt="" width={48} height={48} />,
              label: isiTeks(TEKS.identitas.avatar, { n: i + 1 }),
            }))}
          />
        </div>
        <p className="js-masuk-privasi">{L.privasiSingkat}</p>
        <PitaGalat teks={galat} />
        <div className="js-kaki-identitas">
          <button type="button" className="js-tombol" onClick={saatKembali}>
            {L.kembali}
          </button>
          {kaki}
          <button
            type="button"
            className="js-tombol js-tombol-utama"
            aria-disabled={!siap}
            onClick={() => {
              if (siap) saatMulai();
            }}
          >
            {memulai ? L.memulai : L.mulai}
          </button>
        </div>
      </div>
    </main>
  );
}

/** P-74: sambungan ke sesi berakhir sebelum rekap. */
export function LayarBerakhirLatihan({ saatKembali }: { saatKembali: () => void }) {
  return (
    <Panel judul={L.berakhirJudul}>
      <p className="js-isi">{L.berakhirIsi}</p>
      <button type="button" className="js-tombol js-tombol-utama" onClick={saatKembali}>
        {L.kembali}
      </button>
    </Panel>
  );
}

export type AkhirLatihan = "waktu" | "pemain" | "jeda";

/**
 * P-71 sampai P-74: rekap latihan. Skor tanpa peringkat, pembahasan setiap kejadian yang dijawab beserta kartu
 * dampak, kejadian yang belum dijawab tanpa kunci, refleksi, lalu "Latihan lagi" dan "Selesai".
 */
export function LayarRekapLatihan({
  skor,
  rekap,
  akhir,
  belum,
  jumlah,
  menyambung,
  berakhir,
  kepala,
  saatLagi,
  saatSelesai,
}: {
  skor: number;
  /** null selama `selesai` belum tiba. */
  rekap: readonly ButirRekap[] | null;
  akhir: AkhirLatihan;
  belum: readonly string[];
  jumlah: number;
  menyambung: boolean;
  berakhir: boolean;
  kepala: ReactNode;
  saatLagi: () => void;
  saatSelesai: () => void;
}) {
  const judulRefleksi = useRef<HTMLHeadingElement>(null);
  const daftar = rekap ?? [];
  const tepat = daftar.filter((b) => b.benar1).length;
  const kalimat = akhir === "pemain" ? L.akhirPemain : akhir === "jeda" ? L.akhirJeda : L.akhirWaktu;
  const pita = berakhir ? L.pitaBerakhir : menyambung ? R.pitaMenyambung : null;
  return (
    <main className="js-layar js-layar-rekap">
      <div className="js-bingkai js-panel js-rekap js-rekap-latihan">
        {pita ? (
          <p className="js-pita-rekap" data-jenis={berakhir ? "berakhir" : "menyambung"}>
            {pita}
          </p>
        ) : null}
        <h1>{L.selesaiJudul}</h1>
        <p className="js-isi">{kalimat}</p>
        <div className="js-skor-akhir">
          <p className="js-skor-akhir-angka">{isiTeks(TEKS.ronde.skorAkhir, { skor })}</p>
          <p className="js-rekap-ringkas">{isiTeks(L.ringkasJawab, { n: daftar.length, jumlah })}</p>
          <p className="js-rekap-ringkas">{isiTeks(L.ringkasTepat, { n: tepat })}</p>
        </div>
        {rekap === null ? null : (
          <>
            <p className="js-rekap-ke-refleksi">
              <a
                href="#js-refleksi"
                onClick={(e) => {
                  e.preventDefault();
                  judulRefleksi.current?.scrollIntoView({ block: "start" });
                  judulRefleksi.current?.focus({ preventScroll: true });
                }}
              >
                {R.keRefleksi}
              </a>
            </p>
            {daftar.length > 0 ? (
              <section className="js-rekap-bagian" aria-labelledby="js-rekap-judul">
                <h2 id="js-rekap-judul">{isiTeks(L.pembahasanJudul, { n: daftar.length })}</h2>
                <ol className="js-rekap-daftar">
                  {daftar.map((b) => (
                    <Butir key={b.kejadianId} b={b} />
                  ))}
                </ol>
              </section>
            ) : (
              <p className="js-isi">{L.tanpaJawaban}</p>
            )}
            {belum.length > 0 ? (
              <section className="js-rekap-bagian js-rekap-belum" aria-labelledby="js-rekap-belum-judul">
                <h2 id="js-rekap-belum-judul">{isiTeks(L.belumJudul, { n: belum.length })}</h2>
                <p>{L.belumIsi}</p>
                <ol className="js-rekap-belum-daftar">
                  {belum.map((judul, i) => (
                    <li key={`${i}-${judul}`}>{judul}</li>
                  ))}
                </ol>
              </section>
            ) : null}
            <section className="js-rekap-bagian js-refleksi" id="js-refleksi" aria-labelledby="js-refleksi-judul">
              <h2 id="js-refleksi-judul" ref={judulRefleksi} tabIndex={-1}>
                {R.refleksiJudul}
              </h2>
              <p>{R.refleksiPengantar}</p>
              <ol className="js-refleksi-daftar">
                <li>{R.refleksiHak}</li>
                <li>{R.refleksiKewajiban}</li>
              </ol>
            </section>
            <div className="js-rekap-latihan-tombol">
              <button type="button" className="js-tombol js-tombol-utama" onClick={saatLagi}>
                {L.lagi}
              </button>
              <button type="button" className="js-tombol" onClick={saatSelesai}>
                {L.selesai}
              </button>
            </div>
          </>
        )}
        {kepala}
      </div>
    </main>
  );
}

// -------------------------------------------------------------------------------------------
// Alur sebelum bermain (P-13, P-14, P-60 sampai P-64, P-72; T-1 P-T22 sampai P-T25)

export type SumberLatihan = { jenis: "umum" } | { jenis: "kode"; kode: string };
export interface PilihanLatihan {
  sumber: SumberLatihan;
  durasi: DurasiLatihan;
  avatar: number;
}
/** Cara alur dimulai: latihan tanpa kode (beranda), kode (?latihan=), kode tidak sah, Latihan lagi, atau berakhir. */
export type AwalLatihan =
  | { jenis: "umum" }
  | { jenis: "kode"; kode: string }
  | { jenis: "kodeSalah"; kode: string }
  | { jenis: "lagi"; pilihan: PilihanLatihan }
  | { jenis: "berakhir" };

type Tahap = "menyiapkan" | "kode" | "masuk" | "berakhir";
interface Ui {
  tahap: Tahap;
  sumber: SumberLatihan | null;
  info: PeriksaLatihan | null;
  kodeAwal: string;
  kunci: number;
  galat: string | null;
  pitaInfo: string | null;
  memeriksa: boolean;
  memulai: boolean;
  durasi: DurasiLatihan;
  avatar: number | null;
}
const UI_AWAL: Ui = { tahap: "menyiapkan", sumber: null, info: null, kodeAwal: "", kunci: 0, galat: null, pitaInfo: null, memeriksa: false, memulai: false, durasi: 5, avatar: null };

type KodeGalatPemain = keyof typeof TEKS.latihan.galat;
/** Teks galat latihan dari jawaban API (P-13, P-14, P-17, P-T12 sampai P-T14). */
export function teksGalatLatihan(status: number, kode: string | undefined): string {
  if (kode && kode in TEKS.latihan.galat && (KODE_GALAT_LATIHAN as readonly string[]).includes(kode)) return TEKS.latihan.galat[kode as KodeGalatPemain];
  if (status === 429) return TEKS.kode.galatTerlaluSering;
  if (status === 503) return TEKS.api.LAYANAN_BERHENTI;
  return TEKS.kode.galatJaringan;
}
async function bacaGalat(j: Response): Promise<string | undefined> {
  try {
    return ((await j.json()) as { galat?: { kode?: string } }).galat?.kode;
  } catch {
    return undefined;
  }
}
const jalur = (s: SumberLatihan) => `/api/publik/latihan/${s.jenis === "umum" ? "umum" : encodeURIComponent(s.kode)}`;

export interface PropsAlurLatihan {
  awal: AwalLatihan;
  /** JS-14: Menu dan suara untuk baris kaki layar masuk. */
  kaki: ReactNode;
  /** Sesi berhasil dibuat; App menyambung ke `/ws/latihan/{sesiId}`. */
  saatSesi: (sesiId: string, pilihan: PilihanLatihan) => void;
  saatKembali: () => void;
  umumkan: (teks: string) => void;
  /** Tahap yang tampil, agar App tahu kapan Esc membuka Menu (layar masuk). */
  saatTahap: (tahap: Tahap) => void;
}

/** Layar latihan sebelum bermain: menyiapkan, kode latihan, masuk latihan, dan "Latihan sudah berakhir". */
export function AlurLatihan({ awal, kaki, saatSesi, saatKembali, umumkan, saatTahap }: PropsAlurLatihan) {
  const [ui, setUi] = useState<Ui>(UI_AWAL);
  const uiRef = useRef(ui);
  const ubah = (u: Partial<Ui> | ((x: Ui) => Ui)) => {
    const baru = typeof u === "function" ? u(uiRef.current) : { ...uiRef.current, ...u };
    uiRef.current = baru;
    setUi(baru);
  };
  useEffect(() => saatTahap(ui.tahap), [saatTahap, ui.tahap]);

  /** P-13, P-62, P-72, P-T22, P-T25. `pilihan` menyimpan lama latihan dan avatar sebelumnya (D-6). */
  async function periksa(sumber: SumberLatihan, pilihan?: { durasi: DurasiLatihan; avatar: number | null }) {
    const tetap = sumber.jenis === "kode" && uiRef.current.tahap === "kode";
    ubah({ ...(tetap ? {} : { tahap: "menyiapkan" as const }), sumber, galat: null, pitaInfo: null, memeriksa: true, memulai: false });
    const keKode = (u: Partial<Ui>) => ubah((x) => ({ ...x, ...u, tahap: "kode", kodeAwal: sumber.jenis === "kode" ? sumber.kode : "", kunci: x.kunci + 1, memeriksa: false }));
    try {
      const j = await fetch(jalur(sumber), { cache: "no-store", headers: { Accept: "application/json" } });
      if (j.ok) {
        const info = skemaPeriksaLatihan.safeParse(await j.json());
        if (info.success) ubah({ tahap: "masuk", info: info.data, memeriksa: false, durasi: pilihan?.durasi ?? 5, avatar: pilihan?.avatar ?? null });
        else keKode({ galat: TEKS.kode.galatJaringan });
        return;
      }
      const kode = await bacaGalat(j);
      if (sumber.jenis === "umum" && kode === "LATIHAN_UMUM_MATI") keKode({ pitaInfo: TEKS.latihan.umumMati, galat: null });
      else keKode({ galat: teksGalatLatihan(j.status, kode), pitaInfo: null });
    } catch {
      keKode({ galat: TEKS.kode.galatJaringan });
    }
  }

  /** P-14, P-64, P-T13, P-T24: galat tampil di layar masuk dengan pilihan tetap. */
  async function mulai() {
    const u = uiRef.current;
    if (!u.sumber || u.avatar === null || u.memulai) return;
    ubah({ memulai: true, galat: null });
    let teks: string = TEKS.kode.galatJaringan;
    try {
      const j = await fetch(`${jalur(u.sumber)}/mulai`, {
        method: "POST",
        cache: "no-store",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ durasiMenit: u.durasi, avatar: u.avatar }),
      });
      if (j.status === 201) {
        const isi = skemaMulaiLatihanJawaban.safeParse(await j.json());
        if (isi.success) {
          ubah({ memulai: false });
          saatSesi(isi.data.sesiId, { sumber: u.sumber, durasi: u.durasi, avatar: u.avatar });
          return;
        }
      } else teks = teksGalatLatihan(j.status, await bacaGalat(j));
    } catch {
      // Galat jaringan.
    }
    ubah({ memulai: false, galat: teks });
    umumkan(teks);
  }

  const dimulai = useRef(false);
  useEffect(() => {
    if (dimulai.current) return;
    dimulai.current = true;
    if (awal.jenis === "umum" || awal.jenis === "kode") void periksa(awal.jenis === "umum" ? { jenis: "umum" } : { jenis: "kode", kode: awal.kode });
    else if (awal.jenis === "lagi") void periksa(awal.pilihan.sumber, awal.pilihan);
    else if (awal.jenis === "kodeSalah") ubah({ tahap: "kode", kodeAwal: awal.kode.slice(0, 6), kunci: 1, galat: L.galatFormat });
    else ubah({ tahap: "berakhir" });
    // Sekali saat dipasang; App memasang ulang komponen ini dengan `key` baru untuk awal yang lain.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (ui.tahap === "menyiapkan") {
    return (
      <Panel judul={L.judul}>
        <p className="js-isi" role="status">
          {L.menyiapkan}
        </p>
      </Panel>
    );
  }
  if (ui.tahap === "berakhir") return <LayarBerakhirLatihan saatKembali={saatKembali} />;
  if (ui.tahap === "masuk" && ui.info) {
    return (
      <LayarMasukLatihan
        info={ui.info}
        durasi={ui.durasi}
        avatar={ui.avatar}
        memulai={ui.memulai}
        galat={ui.galat}
        kaki={kaki}
        saatDurasi={(d) => ubah({ durasi: d })}
        saatAvatar={(a) => ubah({ avatar: a })}
        saatMulai={() => void mulai()}
        saatKembali={saatKembali}
        saatPunyaKode={() => ubah((x) => ({ ...x, tahap: "kode", sumber: null, galat: null, pitaInfo: null, kodeAwal: "", kunci: x.kunci + 1, durasi: 5, avatar: null }))}
      />
    );
  }
  return (
    <LayarKodeLatihan
      key={ui.kunci}
      awal={ui.kodeAwal}
      memeriksa={ui.memeriksa}
      galat={ui.galat}
      info={ui.pitaInfo}
      saatKirim={(k) => void periksa({ jenis: "kode", kode: k })}
      saatKembali={saatKembali}
    />
  );
}
