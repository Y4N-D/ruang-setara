// Beranda layar pemain (spesifikasi JS-28 Tambahan T-1, P-T1 sampai P-T8): latar potret dunia kampung, nama game,
// kalimat pengantar, dan lima tombol bertumpuk. Latar digambar sekali sesudah aset dunia termuat, lalu hanya diubah
// ukurannya saat layar berubah; tanpa loop animasi.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PANDANGAN } from "../inti/aturan";
import { ALAMAT_NERACA_WARGA } from "../tautan-neraca-warga";
import { TEKS } from "../teks";
import { PitaGalat } from "./Gabung";
import type { MesinDunia } from "./dunia/mesin";

const B = TEKS.beranda;

/** Tombol beranda yang membuka alur dan menerima fokus lagi saat kembali (P-T6). */
export type TombolBeranda = "latihan" | "kompetitif" | "cara" | "tentang";

/**
 * P-T4: skala bilangan bulat terkecil (dalam piksel perangkat) yang menutupi seluruh layar; ukuran CSS kanvas
 * 320 × 180 piksel logis sesudah diperbesar. Murni, dipakai uji.
 */
export function ukuranLatar(lebar: number, tinggi: number, rasio: number): { k: number; lebarCss: number; tinggiCss: number } {
  const k = Math.max(1, Math.ceil(Math.max((lebar * rasio) / PANDANGAN.lebar, (tinggi * rasio) / PANDANGAN.tinggi)));
  return { k, lebarCss: (PANDANGAN.lebar * k) / rasio, tinggiCss: (PANDANGAN.tinggi * k) / rasio };
}

function LatarBeranda({ mesin, asetSiap }: { mesin: MesinDunia; asetSiap: boolean }) {
  const kanvas = useRef<HTMLCanvasElement>(null);
  const [ukuran, setUkuran] = useState(() => ukuranLatar(window.innerWidth, window.innerHeight, window.devicePixelRatio || 1));
  const [tergambar, setTergambar] = useState(false);
  useEffect(() => {
    const ubah = () => setUkuran(ukuranLatar(window.innerWidth, window.innerHeight, window.devicePixelRatio || 1));
    window.addEventListener("resize", ubah);
    return () => window.removeEventListener("resize", ubah);
  }, []);
  // P-T5: digambar sekali begitu aset siap; sebelumnya latar mist dari CSS.
  useLayoutEffect(() => {
    const ctx = kanvas.current?.getContext("2d");
    if (!asetSiap || !ctx || tergambar) return;
    if (mesin.potret(ctx)) setTergambar(true);
  }, [asetSiap, mesin, tergambar]);
  return (
    <div className="js-beranda-latar" aria-hidden="true" data-tergambar={tergambar ? "ya" : "tidak"}>
      <canvas
        ref={kanvas}
        width={PANDANGAN.lebar}
        height={PANDANGAN.tinggi}
        style={{ width: ukuran.lebarCss, height: ukuran.tinggiCss, visibility: tergambar ? "visible" : "hidden" }}
      />
    </div>
  );
}

export interface PropsBeranda {
  mesin: MesinDunia;
  asetSiap: boolean;
  /** P-T6: tombol yang difokus saat beranda tampil lagi; null saat halaman baru dibuka. */
  fokus: TombolBeranda | null;
  /** Kunci yang naik setiap kali fokus perlu dipindah lagi ke tombol yang sama. */
  fokusKunci: number;
  galat: string | null;
  menyiapkan: boolean;
  saatLatihan: () => void;
  saatKompetitif: () => void;
  saatCara: () => void;
  saatTentang: () => void;
}

export default function Beranda(p: PropsBeranda) {
  const tombol = useRef<Partial<Record<TombolBeranda, HTMLButtonElement | null>>>({});
  useEffect(() => {
    if (p.fokus) tombol.current[p.fokus]?.focus();
  }, [p.fokus, p.fokusKunci]);
  const daftar: [TombolBeranda, string, () => void, boolean][] = [
    ["latihan", B.latihan, p.saatLatihan, true],
    ["kompetitif", B.kompetitif, p.saatKompetitif, false],
    ["cara", B.cara, p.saatCara, false],
    ["tentang", B.tentang, p.saatTentang, false],
  ];
  return (
    <main className="js-beranda" aria-labelledby="js-beranda-judul">
      <LatarBeranda mesin={p.mesin} asetSiap={p.asetSiap} />
      <div className="js-bingkai js-beranda-panel">
        <div className="js-beranda-kepala">
          <h1 id="js-beranda-judul" className="js-beranda-judul" tabIndex={-1}>
            {TEKS.judul}
          </h1>
          <p className="js-beranda-pengantar">{B.pengantar}</p>
        </div>
        <ul className="js-beranda-tombol">
          {daftar.map(([id, teks, aksi, utama]) => (
            <li key={id}>
              <button
                ref={(el) => {
                  tombol.current[id] = el;
                }}
                type="button"
                className={utama ? "js-tombol js-tombol-utama" : "js-tombol"}
                aria-busy={id === "latihan" && p.menyiapkan ? true : undefined}
                onClick={aksi}
              >
                {teks}
              </button>
            </li>
          ))}
          <li>
            <a className="js-tombol" href={ALAMAT_NERACA_WARGA}>
              {B.neraca}
              <span className="js-sr"> {B.situsLain}</span>
            </a>
          </li>
        </ul>
        {p.galat ? (
          <div className="js-beranda-galat">
            <PitaGalat teks={p.galat} />
          </div>
        ) : null}
      </div>
    </main>
  );
}
