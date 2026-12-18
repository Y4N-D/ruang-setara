// Menu, Pengaturan, Privasi, dan Tentang di layar pemain (spesifikasi JS-14, P-4 sampai P-19; JFR-55, JFR-56).
// JS-24: tombol Menu, suara, dan ikon layar penuh memakai aturan ketukan HUD (P-7); ikon layar penuh di baris kedua
// kelompok Menu selama ronde (P-2); tombol "Layar penuh" di baris kaki panel Pengaturan (P-4, DRAF D-2 pilihan a).
import { forwardRef, useEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { IKON } from "../assets/manifest";
import { isiTeks, TEKS } from "../teks";
import { VERSI_RILIS } from "../inti/versi";
import { useBisaLayarPenuh } from "./layarPenuh";
import type { PengaturanPemain } from "./pengaturan";
import { klikPertama, useTekanHud } from "./tekanHud";

const T = TEKS.pengaturan;

export function TombolMenu({ saatTekan, laptop }: { saatTekan: () => void; laptop: boolean }) {
  const tekan = useTekanHud(saatTekan);
  return (
    <button type="button" className="js-hud-tombol js-hud-menu" aria-label={TEKS.menu.label} aria-keyshortcuts={laptop ? "Escape" : undefined} {...tekan}>
      {TEKS.menu.tombol}
      {laptop ? <kbd>Esc</kbd> : null}
    </button>
  );
}

export function TombolSuara({ nyala, saatTekan, laptop }: { nyala: boolean; saatTekan: () => void; laptop: boolean }) {
  const ikon = nyala ? IKON.ikon_suara_nyala : IKON.ikon_suara_mati;
  // Klik ganda tetikus tetap membalik suara sekali (P-4 JS-14); setiap ketukan jari membalik sekali (JS-24 P-8).
  const tekan = useTekanHud(saatTekan, klikPertama);
  return (
    <button
      type="button"
      className="js-hud-tombol js-hud-suara"
      aria-pressed={nyala}
      aria-label={nyala ? TEKS.suara.labelNyala : TEKS.suara.labelMati}
      aria-keyshortcuts={laptop ? "M" : undefined}
      {...tekan}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- halaman Vite, bukan Next.js */}
      <img src={ikon.url} alt="" width={32} height={32} />
      {laptop ? <kbd>M</kbd> : null}
    </button>
  );
}

/** JS-24 (P-2, DRAF D-1 pilihan a): ikon layar penuh 48 × 48 px bergaya tombol suara, tanpa tanda papan ketik. */
export function TombolLayarPenuh({ saatTekan }: { saatTekan: () => void }) {
  const tekan = useTekanHud(saatTekan);
  return (
    <button type="button" className="js-hud-tombol js-hud-layar-penuh" aria-label={TEKS.dunia.layarPenuh} {...tekan}>
      {/* eslint-disable-next-line @next/next/no-img-element -- halaman Vite, bukan Next.js */}
      <img src={IKON.ikon_layar_penuh.url} alt="" width={32} height={32} />
    </button>
  );
}

/**
 * P-4: kelompok tombol Menu dan suara; letaknya diatur pemanggil lewat `kelas`. JS-24 (P-2): bila `layarPenuh` diisi,
 * ikon layar penuh tampil sebagai tombol ketiga, di baris kedua di bawah tombol Menu.
 */
export const KelompokMenuSuara = forwardRef<
  HTMLDivElement,
  { kelas: string; laptop: boolean; suara: boolean; saatMenu: () => void; saatSuara: () => void; layarPenuh?: () => void }
>(function KelompokMenuSuara({ kelas, laptop, suara, saatMenu, saatSuara, layarPenuh }, ref) {
  return (
    <div ref={ref} className={kelas}>
      <TombolMenu laptop={laptop} saatTekan={saatMenu} />
      <TombolSuara laptop={laptop} nyala={suara} saatTekan={saatSuara} />
      {layarPenuh ? <TombolLayarPenuh saatTekan={layarPenuh} /> : null}
    </div>
  );
});

const DAPAT_FOKUS = 'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * P-9 sampai P-11: lembar dialog dengan judul, jebakan Tab, Esc, dan fokus kembali ke pembukanya. JS-28: `wilayah`
 * menjadikan isi wilayah bergulir yang bisa difokus (T-1 P-T30, P-T31), `tanpaTutup` membuang tombol Tutup bawaan
 * (konfirmasi P-68), dan `kelas` menambah kelas panel (Cara bermain yang lebih lebar).
 */
export function Lembar({
  id,
  judul,
  fokusJudul,
  tutup,
  children,
  kaki,
  wilayah,
  tanpaTutup = false,
  kelas = "",
}: {
  id: string;
  judul: string;
  fokusJudul: boolean;
  tutup: () => void;
  children: ReactNode;
  kaki?: ReactNode;
  wilayah?: string;
  tanpaTutup?: boolean;
  kelas?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Fokus kembali ke pembuka diatur pemanggil saat panel terakhir ditutup (P-10).
  useEffect(() => {
    const awal = fokusJudul
      ? ref.current?.querySelector<HTMLElement>("h2")
      : (ref.current?.querySelector<HTMLElement>("[data-fokus-awal]") ?? ref.current?.querySelector<HTMLElement>('[aria-checked="true"]'));
    (awal ?? ref.current)?.focus();
  }, [fokusJudul]);
  const tombol = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      tutup();
      return;
    }
    if (e.key !== "Tab") return;
    const semua = [...(ref.current?.querySelectorAll<HTMLElement>(DAPAT_FOKUS) ?? [])];
    if (semua.length === 0) return;
    const i = semua.indexOf(document.activeElement as HTMLElement);
    if (e.shiftKey && i <= 0) {
      e.preventDefault();
      semua[semua.length - 1].focus();
    } else if (!e.shiftKey && i === semua.length - 1) {
      e.preventDefault();
      semua[0].focus();
    }
  };
  return (
    <div className="js-atur-latar">
      <div ref={ref} className={`js-bingkai js-atur ${kelas}`} role="dialog" aria-modal="true" aria-labelledby={id} onKeyDown={tombol}>
        <h2 id={id} tabIndex={-1}>
          {judul}
        </h2>
        {wilayah ? (
          <div className="js-atur-isi" role="region" aria-label={wilayah} tabIndex={0}>
            {children}
          </div>
        ) : (
          <div className="js-atur-isi">{children}</div>
        )}
        <div className="js-atur-kaki">
          {kaki}
          {tanpaTutup ? null : (
            <button type="button" className="js-tombol js-tombol-utama" onClick={tutup}>
              {T.tutup}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function PilihanDua<N extends string | boolean>({
  id,
  judul,
  ket,
  nilai,
  opsi,
  ubah,
}: {
  id: string;
  judul: string;
  ket?: string;
  nilai: N;
  opsi: readonly (readonly [N, string])[];
  ubah: (v: N) => void;
}) {
  const pindah = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const j = (i + (e.key === "ArrowLeft" || e.key === "ArrowUp" ? opsi.length - 1 : 1)) % opsi.length;
    ubah(opsi[j][0]);
    (e.currentTarget.parentElement?.children[j] as HTMLElement | undefined)?.focus();
  };
  return (
    <div className="js-atur-baris">
      <p className="js-label" id={id}>
        {judul}
      </p>
      <div className="js-atur-opsi" role="radiogroup" aria-labelledby={id}>
        {opsi.map(([v, teks], i) => (
          <button
            key={String(v)}
            type="button"
            role="radio"
            className="js-pilihan"
            aria-checked={v === nilai}
            tabIndex={v === nilai ? 0 : -1}
            onClick={() => ubah(v)}
            onKeyDown={(e) => pindah(e, i)}
          >
            {teks}
          </button>
        ))}
      </div>
      {ket ? <p className="js-petunjuk">{ket}</p> : null}
    </div>
  );
}

export type JenisLembar = "pengaturan" | "privasi" | "tentang" | "cara" | "akhiri";

/**
 * P-9: empat pengaturan, lalu Privasi, Tentang, dan Tutup. JS-24 (P-4): "Layar penuh" paling kiri di baris kaki selama
 * layar penuh bisa dimasuki; menekannya menjalankan `saatLayarPenuh`.
 */
export function PanelPengaturan({
  p,
  ubah,
  gerakPerangkat,
  saatSuara,
  tutup,
  buka,
  saatLayarPenuh,
  latihan,
}: {
  p: PengaturanPemain;
  ubah: (u: Partial<PengaturanPemain>) => void;
  gerakPerangkat: boolean;
  saatSuara: (nyala: boolean) => void;
  tutup: () => void;
  buka: (j: Exclude<JenisLembar, "pengaturan">) => void;
  saatLayarPenuh?: () => void;
  /** JS-28b (P-67): latihan sendiri: "Jeda latihan" (bila bisa dijeda) dan "Akhiri latihan" di kiri Tutup. */
  latihan?: { saatJeda: (() => void) | null; saatAkhiri: () => void; laptop: boolean };
}) {
  const bisaLayarPenuh = useBisaLayarPenuh();
  const matiNyala = [
    [false, T.mati],
    [true, T.nyala],
  ] as const;
  return (
    <Lembar
      id="js-atur-judul"
      judul={T.judul}
      fokusJudul={false}
      tutup={tutup}
      kaki={
        <>
          {bisaLayarPenuh && saatLayarPenuh ? (
            <button type="button" className="js-tombol" onClick={saatLayarPenuh}>
              {TEKS.dunia.layarPenuh}
            </button>
          ) : null}
          <button type="button" className="js-tombol" onClick={() => buka("privasi")}>
            {T.privasi}
          </button>
          <button type="button" className="js-tombol" onClick={() => buka("tentang")}>
            {T.tentang}
          </button>
          {latihan?.saatJeda ? (
            <button type="button" className="js-tombol" onClick={latihan.saatJeda} aria-keyshortcuts={latihan.laptop ? "J" : undefined}>
              {TEKS.latihan.menuJeda}
              {/* Temuan Build JS-28b: P sudah membuka peta besar sejak JS-07, jadi jeda memakai J (pilihan pemilik proyek). */}
              {latihan.laptop ? (
                <kbd className="js-tanda-tombol" aria-hidden="true">
                  J
                </kbd>
              ) : null}
            </button>
          ) : null}
          {latihan ? (
            <button type="button" className="js-tombol" onClick={latihan.saatAkhiri}>
              {TEKS.latihan.menuAkhiri}
            </button>
          ) : null}
        </>
      }
    >
      <div className="js-atur-kisi">
        <PilihanDua id="js-atur-suara" judul={T.suara} nilai={p.suara} opsi={matiNyala} ubah={(v) => saatSuara(v)} />
        <PilihanDua
          id="js-atur-gerak"
          judul={T.gerak}
          nilai={p.kurangiGerak ?? gerakPerangkat}
          opsi={matiNyala}
          ubah={(v) => ubah({ kurangiGerak: v })}
          ket={p.kurangiGerak === null ? T.gerakIkut : undefined}
        />
        <PilihanDua id="js-atur-ketik" judul={T.ketik} ket={T.ketikKet} nilai={p.ketik} opsi={matiNyala} ubah={(v) => ubah({ ketik: v })} />
        <PilihanDua
          id="js-atur-label"
          judul={T.label}
          nilai={p.label}
          opsi={[
            ["biasa", T.biasa],
            ["besar", T.besar],
          ]}
          ubah={(v) => ubah({ label: v })}
        />
      </div>
    </Lembar>
  );
}

const P = TEKS.privasi;
const BUTIR_PRIVASI = [
  [P.disimpanJudul, P.disimpan],
  [P.untukJudul, P.untuk],
  [P.melihatJudul, P.melihat],
  [P.lamaJudul, P.lama],
  [P.tidakJudul, P.tidak],
  [P.perangkatJudul, P.perangkat],
] as const;

const PL = TEKS.privasiLatihan;
/** JS-28 (P-75): butir privasi selama latihan sendiri. */
const BUTIR_PRIVASI_LATIHAN = [
  [P.disimpanJudul, PL.disimpan],
  [P.untukJudul, PL.untuk],
  [P.melihatJudul, PL.melihat],
  [P.lamaJudul, PL.lama],
  [P.tidakJudul, PL.tidak],
  [P.perangkatJudul, P.perangkat],
] as const;

/** P-11 dan P-16: enam butir privasi; fokus awal di judul. JS-28 (P-75): teks latihan selama latihan dan rekapnya. */
export function PanelPrivasi({ tutup, latihan = false }: { tutup: () => void; latihan?: boolean }) {
  return (
    <Lembar id="js-privasi-judul" judul={P.judul} fokusJudul tutup={tutup}>
      <dl className="js-privasi">
        {(latihan ? BUTIR_PRIVASI_LATIHAN : BUTIR_PRIVASI).map(([judul, isi]) => (
          <div key={judul}>
            <dt>{judul}</dt>
            <dd>{isi}</dd>
          </div>
        ))}
      </dl>
    </Lembar>
  );
}

/** P-12: isi Tentang dengan tiga kalimat kredit Design System 15. */
export function PanelTentang({ tutup, saatPrivasi }: { tutup: () => void; saatPrivasi: () => void }) {
  const t = TEKS.tentang;
  // JS-28 T-1 (P-T31; D-23 a): Tujuan, Privasi, Versi, dan Kredit, lalu tombol Privasi dan Tutup.
  return (
    <Lembar
      id="js-tentang-judul"
      judul={t.judul}
      fokusJudul
      tutup={tutup}
      wilayah={t.wilayah}
      kaki={
        <button type="button" className="js-tombol" onClick={saatPrivasi}>
          {t.tombolPrivasi}
        </button>
      }
    >
      <div className="js-bagian-lembar">
        <section aria-labelledby="js-tentang-tujuan">
          <h3 id="js-tentang-tujuan">{t.tujuanJudul}</h3>
          <p>{t.tujuan}</p>
        </section>
        <section aria-labelledby="js-tentang-privasi">
          <h3 id="js-tentang-privasi">{t.privasiJudul}</h3>
          <p>{t.privasi}</p>
        </section>
        <section aria-labelledby="js-tentang-versi">
          <h3 id="js-tentang-versi">{t.versiJudul}</h3>
          <p>{isiTeks(t.versi, { versi: VERSI_RILIS })}</p>
        </section>
        <section aria-labelledby="js-tentang-kredit">
          <h3 id="js-tentang-kredit">{t.kreditJudul}</h3>
          <ul className="js-kredit">
            <li>{t.kreditAset}</li>
            <li>{t.kreditSuara}</li>
            <li>{t.kreditHuruf}</li>
          </ul>
        </section>
      </div>
    </Lembar>
  );
}

/** JS-28b (P-68): konfirmasi "Akhiri latihan?"; fokus awal dan Esc di "Lanjut berlatih". */
export function DialogAkhiriLatihan({ tutup, saatAkhiri }: { tutup: () => void; saatAkhiri: () => void }) {
  const L = TEKS.latihan;
  return (
    <Lembar
      id="js-akhiri-judul"
      judul={L.akhiriJudul}
      fokusJudul={false}
      tutup={tutup}
      tanpaTutup
      kaki={
        <>
          <button type="button" className="js-tombol" onClick={tutup} data-fokus-awal>
            {L.akhiriTidak}
          </button>
          <button type="button" className="js-tombol js-tombol-utama" onClick={saatAkhiri}>
            {L.akhiriYa}
          </button>
        </>
      }
    >
      <p className="js-isi">{L.akhiriIsi}</p>
    </Lembar>
  );
}

/** P-15: kalimat privasi singkat dan tombol Privasi di layar Kode. */
export function PemberitahuanSingkat({ saatBuka }: { saatBuka: () => void }) {
  return (
    <div className="js-privasi-singkat">
      <p>{P.singkat}</p>
      <button type="button" className="js-tombol js-tombol-privasi" onClick={saatBuka}>
        {P.tombol}
      </button>
    </div>
  );
}
