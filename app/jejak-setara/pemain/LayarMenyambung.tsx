// Lapisan Menyambung ulang dan Dijeda (spesifikasi JS-03, P-29 dan bagian "Status antarmuka"). Sejak JS-07 keduanya
// tampil di atas dunia: lapisan ink 70% menutupi kanvas, dan pemain berhenti selama lapisan tampil (P-34, P-40).
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { isiTeks, TEKS } from "../teks";

export function LapisanMenyambung({ sejak }: { sejak: number }) {
  const [kini, setKini] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setKini(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const lama = kini - sejak;
  return (
    <div className="js-lapisan" role="dialog" aria-modal="true" aria-label={TEKS.menyambung.judul}>
      <div className="js-lapisan-isi">
        <span className="js-ikon-menyambung" aria-hidden="true" />
        <p className="js-lapisan-judul">{TEKS.menyambung.judul}</p>
        {lama >= 30_000 ? <p>{TEKS.menyambung.lama}</p> : null}
        {lama >= 120_000 ? (
          <button type="button" className="js-tombol js-tombol-utama" onClick={() => window.location.reload()}>
            {TEKS.tombol.muatUlang}
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function LapisanJeda() {
  return (
    <div className="js-lapisan" role="dialog" aria-modal="true" aria-label={TEKS.ronde.dijeda}>
      <div className="js-lapisan-isi">
        <p className="js-lapisan-judul">{TEKS.ronde.dijeda}</p>
      </div>
    </div>
  );
}

/** m:ss dari milidetik, dibulatkan ke atas agar 0:00 hanya tampil saat jeda benar-benar habis. */
export function formatJeda(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/**
 * JS-28b (P-69, P-70): lapisan jeda latihan sendiri. Sisa waktu jeda berkurang setiap detik dari `sisaJedaMs` saat
 * pesan diterima; judul dan alasan diumumkan sekali oleh App, bukan setiap detik. Lanjutkan menjadi fokus awal, dan
 * Tab berputar di antara kedua tombol. Menu dan suara tetap di atas lapisan, seperti jeda guru.
 */
export function LapisanJedaLatihan({
  sisaMs,
  diterimaPada,
  alasan,
  saatLanjut,
  saatAkhiri,
}: {
  sisaMs: number;
  diterimaPada: number;
  alasan: "pemain" | "putus";
  saatLanjut: () => void;
  saatAkhiri: () => void;
}) {
  const L = TEKS.latihan;
  const [kini, setKini] = useState(() => Date.now());
  const lanjut = useRef<HTMLButtonElement>(null);
  const akhiri = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const id = window.setInterval(() => setKini(Date.now()), 250);
    return () => window.clearInterval(id);
  }, []);
  useEffect(() => {
    const kembaliKe = document.activeElement as HTMLElement | null;
    lanjut.current?.focus();
    return () => {
      if (kembaliKe && document.contains(kembaliKe)) kembaliKe.focus();
    };
  }, []);
  const sisa = sisaMs - (kini - diterimaPada);
  const jebak = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    (document.activeElement === lanjut.current ? akhiri : lanjut).current?.focus();
  };
  return (
    <div className="js-lapisan js-lapisan-latihan" role="dialog" aria-modal="true" aria-labelledby="js-jeda-latihan-judul" aria-describedby="js-jeda-latihan-alasan" onKeyDown={jebak}>
      <div className="js-bingkai js-jeda-latihan">
        <h2 id="js-jeda-latihan-judul" className="js-lapisan-judul">
          {L.jedaJudul}
        </h2>
        <p id="js-jeda-latihan-alasan">{alasan === "putus" ? L.jedaPutus : L.jedaPemain}</p>
        <p className="js-jeda-latihan-sisa" data-sisa-ms={Math.max(0, Math.round(sisa))}>
          {isiTeks(L.jedaSisa, { waktu: formatJeda(sisa) })}
        </p>
        <p>{L.jedaHabisKet}</p>
        <div className="js-jeda-latihan-tombol">
          <button ref={lanjut} type="button" className="js-tombol js-tombol-utama" onClick={saatLanjut}>
            {L.lanjutkan}
          </button>
          <button ref={akhiri} type="button" className="js-tombol" onClick={saatAkhiri}>
            {L.menuAkhiri}
          </button>
        </div>
      </div>
    </div>
  );
}
