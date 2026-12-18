// Halaman Latihan konsol (spesifikasi JS-28, P-50 sampai P-58): daftar kode latihan sendiri dengan hitungan hari ini
// dan 7 hari terakhir, dialog kode baru, salin tautan, QR, cabut, dan ringkasan pemakaian untuk admin. Hasil latihan
// tidak pernah tampil di sini (KT-21).
import { lazy, Suspense, useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { Saya } from "../../inti/akun";
import {
  BATAS_HARIAN_LATIHAN,
  LABEL_LATIHAN_MAKS,
  MASA_LATIHAN_BAWAAN,
  MASA_LATIHAN_HARI,
  periksaLatihanBaru,
  tautanLatihan,
  type GalatIsianLatihan,
  type KodeLatihan,
  type MasaLatihan,
  type RingkasanLatihan,
  type UmumLatihan,
} from "../../inti/latihan";
import type { PilihanRuang } from "../../inti/ruang";
import { isiTeks } from "../../teks";
import { TEKS_KONSOL } from "../../teks-konsol";
import { api, useMuat, type GalatApi } from "../api";
import Dialog from "../Dialog";
import { Kolom, PesanGalat } from "../Formulir";
import { FORMAT_WAKTU_RUANG } from "./Ruang";

// P-54: pembuat QR JS-16b dimuat dinamis dari potongan layar kelas, sehingga konsol awal tidak membawanya.
const GambarQr = lazy(() => import("../kelas/LayarKelas").then((m) => ({ default: m.GambarQr })));

const t = TEKS_KONSOL.latihan;
const batal = TEKS_KONSOL.ruangBaru.batal;

interface PropsLatihan {
  akun: Saya;
  galatSesi: (galat: GalatApi) => boolean;
  umumkan: (pesan: string) => void;
}

type Dialognya = { jenis: "baru" } | { jenis: "qr"; kode: KodeLatihan } | { jenis: "cabut"; kode: KodeLatihan } | { jenis: "matikanUmum" };

export default function Latihan({ akun, galatSesi, umumkan }: PropsLatihan) {
  const { muatan, muatUlang, segarkan } = useMuat(api.daftarLatihan, galatSesi);
  const [dialog, setDialog] = useState<Dialognya | null>(null);
  const [pembuka, setPembuka] = useState<HTMLElement | null>(null);
  const [gagalSalin, setGagalSalin] = useState<string | null>(null);
  const admin = akun.peran === "admin";
  const asal = typeof window === "undefined" ? "" : window.location.origin;

  const buka = (d: Dialognya, el: HTMLElement) => {
    setPembuka(el);
    setDialog(d);
  };

  async function salin(kode: KodeLatihan) {
    const tautan = tautanLatihan(asal, kode.kode);
    try {
      if (!navigator.clipboard) throw new Error("tanpa papan klip");
      await navigator.clipboard.writeText(tautan);
      setGagalSalin(null);
      umumkan(t.disalin);
    } catch {
      setGagalSalin(tautan); // P-53
    }
  }

  // T-1 (P-T19): kotak latihan tanpa kode di bawah kalimat pengantar dan di atas tombol "Kode latihan baru".
  const umum = muatan.jenis === "ada" ? muatan.data.umum : undefined;
  const kepala = (
    <>
      <p className="js-latihan-pengantar">{t.pengantar}</p>
      {umum ? (
        <KotakUmum
          umum={umum}
          admin={admin}
          galatSesi={galatSesi}
          saatMatikan={(el) => buka({ jenis: "matikanUmum" }, el)}
          berubah={(pesan) => {
            umumkan(pesan);
            segarkan();
          }}
        />
      ) : null}
      <div className="js-konsol-baris-atas">
        <button type="button" className="js-konsol-tombol js-konsol-tombol-utama" onClick={(e) => buka({ jenis: "baru" }, e.currentTarget)}>
          {t.baru}
        </button>
      </div>
    </>
  );

  let isi;
  if (muatan.jenis === "memuat") isi = <p role="status">{TEKS_KONSOL.dasbor.memuat}</p>;
  else if (muatan.jenis === "gagal") {
    isi = (
      <div className="js-konsol-tumpuk">
        <p role="alert">{t.gagalMuat}</p>
        <button type="button" className="js-konsol-tombol" onClick={muatUlang}>
          {t.cobaLagi}
        </button>
      </div>
    );
  } else {
    const daftar = muatan.data.latihan;
    isi = (
      <>
        {gagalSalin ? <KotakSalin tautan={gagalSalin} /> : null}
        {daftar.length === 0 ? (
          <p>{t.kosong}</p>
        ) : (
          <div className="js-konsol-gulung">
            <table className="js-konsol-tabel js-latihan-tabel">
              <thead>
                <tr>
                  <th scope="col">{t.kolom.kode}</th>
                  <th scope="col">{t.kolom.label}</th>
                  <th scope="col">{t.kolom.paket}</th>
                  {admin ? <th scope="col">{t.kolom.guru}</th> : null}
                  <th scope="col">{t.kolom.berlakuSampai}</th>
                  <th scope="col">{t.kolom.hariIni}</th>
                  <th scope="col">{t.kolom.tujuhHari}</th>
                  <th scope="col">{t.kolom.status}</th>
                  <th scope="col">{t.kolom.aksi}</th>
                </tr>
              </thead>
              <tbody>
                {daftar.map((k) => (
                  <tr key={k.id}>
                    <td>
                      <span className="js-ruang-kode js-latihan-kode">{k.kode}</span>
                    </td>
                    <td>{k.label}</td>
                    <td>{k.paket.nama}</td>
                    {admin ? <td>{k.guru ?? "—"}</td> : null}
                    <td>{FORMAT_WAKTU_RUANG.format(k.berlakuSampai)}</td>
                    <td>
                      <span className="js-konsol-angka-kecil">{isiTeks(t.hariIni, { n: k.hariIni, batas: k.batasHarian })}</span>
                    </td>
                    <td>{isiTeks(t.tujuhHari, { mulai: k.tujuhHari.mulai, selesai: k.tujuhHari.selesai })}</td>
                    <td>
                      <span className={`js-konsol-tanda ${k.status === "aktif" ? "js-konsol-tanda-aktif" : "js-konsol-tanda-belum"}`}>{t.status[k.status]}</span>
                    </td>
                    <td>
                      {k.status === "aktif" ? (
                        <div className="js-konsol-sel-aksi">
                          <button type="button" className="js-konsol-tombol js-latihan-aksi" onClick={() => void salin(k)}>
                            {t.salin}
                          </button>
                          <button type="button" className="js-konsol-tombol js-latihan-aksi" onClick={(e) => buka({ jenis: "qr", kode: k }, e.currentTarget)}>
                            {t.qr}
                          </button>
                          <button type="button" className="js-konsol-tombol js-latihan-aksi js-latihan-cabut" onClick={(e) => buka({ jenis: "cabut", kode: k }, e.currentTarget)}>
                            {t.cabut}
                          </button>
                        </div>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {admin && muatan.data.ringkasan ? <Ringkasan r={muatan.data.ringkasan} /> : null}
      </>
    );
  }

  return (
    <>
      {kepala}
      {isi}
      {dialog?.jenis === "baru" ? (
        <DialogKodeBaru
          tutup={() => setDialog(null)}
          kembaliKe={pembuka}
          galatSesi={galatSesi}
          berhasil={(k) => {
            setDialog(null);
            umumkan(isiTeks(t.dibuat, { kode: k.kode }));
            segarkan();
          }}
        />
      ) : null}
      {dialog?.jenis === "matikanUmum" ? (
        <DialogMatikanUmum
          tutup={() => setDialog(null)}
          kembaliKe={pembuka}
          galatSesi={galatSesi}
          berhasil={() => {
            setDialog(null);
            umumkan(t.umumDimatikan);
            segarkan();
          }}
        />
      ) : null}
      {dialog?.jenis === "qr" ? <DialogQr kode={dialog.kode} tautan={tautanLatihan(asal, dialog.kode.kode)} tutup={() => setDialog(null)} kembaliKe={pembuka} /> : null}
      {dialog?.jenis === "cabut" ? (
        <DialogCabut
          kode={dialog.kode}
          tutup={() => setDialog(null)}
          kembaliKe={pembuka}
          galatSesi={galatSesi}
          berhasil={() => {
            setDialog(null);
            umumkan(isiTeks(t.dicabut, { kode: dialog.kode.kode }));
            segarkan();
          }}
        />
      ) : null}
    </>
  );
}

/** P-53: tautan yang belum tersalin, sudah terpilih di kotak teks. */
function KotakSalin({ tautan }: { tautan: string }) {
  const kotak = useRef<HTMLInputElement>(null);
  const id = useId();
  useEffect(() => {
    kotak.current?.focus();
    kotak.current?.select();
  }, [tautan]);
  return (
    <div className="js-konsol-kolom js-latihan-salin">
      <label className="js-konsol-label" htmlFor={id}>
        {t.gagalSalin}
      </label>
      <input id={id} ref={kotak} className="js-konsol-isian" type="text" readOnly value={tautan} onFocus={(e) => e.currentTarget.select()} />
    </div>
  );
}

/** P-56 (D-4): ringkasan pemakaian latihan 30 hari untuk admin. */
function Ringkasan({ r }: { r: RingkasanLatihan }) {
  const angka = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 });
  return (
    <section className="js-latihan-ringkasan" aria-labelledby="js-latihan-ringkasan-judul">
      <h2 id="js-latihan-ringkasan-judul">{t.ringkasanJudul}</h2>
      <ul>
        <li>{isiTeks(t.ringkasanSesi, { n: angka.format(r.sesi) })}</li>
        <li>{isiTeks(t.ringkasanPermintaan, { n: angka.format(r.permintaan) })}</li>
        <li>{isiTeks(t.ringkasanDurasi, { n: angka.format(r.gbDetik) })}</li>
      </ul>
      <p>{isiTeks(t.ringkasanHariIni, { n: angka.format(r.hariIni), maks: angka.format(r.harianMaks) })}</p>
    </section>
  );
}

const PESAN_ISIAN: Record<GalatIsianLatihan, string> = { label: t.galat.LABEL, batas: t.galat.BATAS };

interface PropsDialogBaru {
  tutup: () => void;
  kembaliKe: HTMLElement | null;
  galatSesi: (galat: GalatApi) => boolean;
  berhasil: (kode: KodeLatihan) => void;
}

/** P-52. */
function DialogKodeBaru({ tutup, kembaliKe, galatSesi, berhasil }: PropsDialogBaru) {
  const [pilihan, setPilihan] = useState<PilihanRuang["paket"] | null>(null);
  const [gagalMuat, setGagalMuat] = useState(false);
  const [label, setLabel] = useState("");
  const [paketId, setPaketId] = useState("");
  const [masa, setMasa] = useState<MasaLatihan>(MASA_LATIHAN_BAWAAN);
  const [batas, setBatas] = useState(String(BATAS_HARIAN_LATIHAN.bawaan));
  const [galat, setGalat] = useState<GalatIsianLatihan[]>([]);
  const [galatUmum, setGalatUmum] = useState<string | null>(null);
  const [mengirim, setMengirim] = useState(false);
  const idPaket = useId();
  const idMasa = useId();

  useEffect(() => {
    let aktif = true;
    api.pilihanRuang().then((h) => {
      if (!aktif) return;
      if (h.ok) {
        setPilihan(h.data.paket);
        const siap = h.data.paket.find((p) => p.siapRuangBiasa);
        if (siap) setPaketId(siap.id);
      } else if (!galatSesi(h)) setGagalMuat(true);
    });
    return () => {
      aktif = false;
    };
  }, [galatSesi]);

  async function kirim(e: FormEvent) {
    e.preventDefault();
    const isi = { label: label.trim(), paketId, masaHari: masa, batasHarian: Number(batas.trim() === "" ? Number.NaN : batas) };
    const g = periksaLatihanBaru(isi);
    setGalat(g);
    setGalatUmum(null);
    if (g.length > 0 || !paketId) return;
    setMengirim(true);
    const h = await api.buatLatihan(isi);
    setMengirim(false);
    if (h.ok) {
      berhasil(h.data.latihan);
      return;
    }
    if (galatSesi(h)) return;
    const isian = (h.isi as { isian?: unknown } | undefined)?.isian;
    if (Array.isArray(isian) && isian.length > 0) {
      setGalat(isian.filter((x): x is GalatIsianLatihan => x === "label" || x === "batas"));
      return;
    }
    if (h.kode === "PAKET_BELUM_SIAP") setGalatUmum(t.galat.PAKET_BELUM_SIAP);
    else if (h.kode === "LATIHAN_TERLALU_BANYAK" || h.kode === "KODE_HABIS" || h.kode === "JARINGAN") setGalatUmum(h.pesan);
    else setGalatUmum(TEKS_KONSOL.galat.UMUM);
  }

  const galatDi = (k: GalatIsianLatihan) => (galat.includes(k) ? PESAN_ISIAN[k] : null);
  const panjang = [...label.trim()].length;
  return (
    <Dialog judul={t.dialogJudul} tutup={mengirim ? null : tutup} kembaliKe={kembaliKe}>
      {gagalMuat ? (
        <div className="js-konsol-tumpuk">
          <PesanGalat pesan={TEKS_KONSOL.galat.UMUM} />
          <button type="button" className="js-konsol-tombol" onClick={tutup}>
            {batal}
          </button>
        </div>
      ) : pilihan === null ? (
        <p role="status">{TEKS_KONSOL.dasbor.memuat}</p>
      ) : (
        <form className="js-konsol-formulir" onSubmit={(e) => void kirim(e)} noValidate>
          <div className="js-latihan-label">
            <Kolom label={t.label} nilai={label} ubah={setLabel} galat={galatDi("label")} petunjuk={t.labelKet} />
            <span className="js-latihan-hitung" aria-live="polite" data-lebih={panjang > LABEL_LATIHAN_MAKS ? "ya" : undefined}>
              {`${panjang}/${LABEL_LATIHAN_MAKS}`}
            </span>
          </div>
          <div className="js-konsol-kolom">
            <label className="js-konsol-label" htmlFor={idPaket}>
              {t.paket}
            </label>
            <select id={idPaket} className="js-konsol-isian" value={paketId} onChange={(e) => setPaketId(e.target.value)}>
              {pilihan.map((p) => (
                <option key={p.id} value={p.id} disabled={!p.siapRuangBiasa}>
                  {p.siapRuangBiasa ? p.nama : isiTeks(t.paketBelum, { nama: p.nama })}
                </option>
              ))}
            </select>
          </div>
          <div className="js-konsol-kolom" role="group" aria-labelledby={idMasa}>
            <span id={idMasa} className="js-konsol-label">
              {t.berlaku}
            </span>
            <div className="js-ruang-pilih">
              {MASA_LATIHAN_HARI.map((m) => (
                <button key={m} type="button" className="js-konsol-tombol" aria-pressed={masa === m} onClick={() => setMasa(m)}>
                  {isiTeks(t.hari, { n: m })}
                </button>
              ))}
            </div>
          </div>
          <Kolom label={t.batas} nilai={batas} ubah={setBatas} galat={galatDi("batas")} petunjuk={t.batasKet} />
          <PesanGalat pesan={galatUmum} />
          <div className="js-konsol-tombol-baris">
            <button type="button" className="js-konsol-tombol" onClick={tutup} disabled={mengirim}>
              {batal}
            </button>
            <button type="submit" className="js-konsol-tombol js-konsol-tombol-utama" disabled={mengirim || !paketId}>
              {t.buat}
            </button>
          </div>
        </form>
      )}
    </Dialog>
  );
}

/** P-54. */
function DialogQr({ kode, tautan, tutup, kembaliKe }: { kode: KodeLatihan; tautan: string; tutup: () => void; kembaliKe: HTMLElement | null }) {
  return (
    <Dialog judul={isiTeks(t.qrJudul, { kode: kode.kode })} tutup={tutup} kembaliKe={kembaliKe}>
      <div className="js-latihan-qr">
        <Suspense fallback={<p role="status">{TEKS_KONSOL.dasbor.memuat}</p>}>
          <GambarQr teks={tautan} label={isiTeks(t.qrJudul, { kode: kode.kode })} />
        </Suspense>
        <p className="js-ruang-kode js-ruang-kode-besar">{kode.kode}</p>
        <p className="js-latihan-tautan">{tautan}</p>
        <p>{t.qrIsi}</p>
        <div className="js-konsol-tombol-baris">
          <button type="button" className="js-konsol-tombol" onClick={tutup} data-fokus-awal>
            {t.tutup}
          </button>
        </div>
      </div>
    </Dialog>
  );
}

interface PropsCabut {
  kode: KodeLatihan;
  tutup: () => void;
  kembaliKe: HTMLElement | null;
  galatSesi: (galat: GalatApi) => boolean;
  berhasil: () => void;
}

/** P-55. */
function DialogCabut({ kode, tutup, kembaliKe, galatSesi, berhasil }: PropsCabut) {
  const [mengirim, setMengirim] = useState(false);
  const [galat, setGalat] = useState<string | null>(null);
  async function cabut() {
    setMengirim(true);
    setGalat(null);
    const h = await api.cabutLatihan(kode.id);
    setMengirim(false);
    if (h.ok) {
      berhasil();
      return;
    }
    if (!galatSesi(h)) setGalat(h.pesan);
  }
  return (
    <Dialog judul={isiTeks(t.cabutJudul, { kode: kode.kode })} tutup={mengirim ? null : tutup} kembaliKe={kembaliKe}>
      <div className="js-konsol-tumpuk">
        <p>{t.cabutIsi}</p>
        <PesanGalat pesan={galat} />
        <div className="js-konsol-tombol-baris">
          <button type="button" className="js-konsol-tombol" onClick={tutup} disabled={mengirim} data-fokus-awal>
            {batal}
          </button>
          <button type="button" className="js-konsol-tombol js-konsol-tombol-bahaya" onClick={() => void cabut()} disabled={mengirim}>
            {t.cabutYa}
          </button>
        </div>
      </div>
    </Dialog>
  );
}

interface PropsUmum {
  umum: UmumLatihan;
  admin: boolean;
  galatSesi: (galat: GalatApi) => boolean;
  saatMatikan: (pembuka: HTMLElement) => void;
  berubah: (pesan: string) => void;
}

/** T-1 (P-T19): kotak latihan tanpa kode; admin mengatur, guru hanya membaca satu baris. */
function KotakUmum({ umum, admin, galatSesi, saatMatikan, berubah }: PropsUmum) {
  const [pilihan, setPilihan] = useState<PilihanRuang["paket"] | null>(null);
  const [paketId, setPaketId] = useState(umum.paket?.id ?? "");
  const [mengirim, setMengirim] = useState(false);
  const [galat, setGalat] = useState<string | null>(null);
  const idPaket = useId();

  useEffect(() => {
    if (!admin) return;
    let aktif = true;
    api.pilihanRuang().then((h) => {
      if (!aktif) return;
      if (h.ok) {
        setPilihan(h.data.paket);
        setPaketId((lama) => lama || (h.data.paket.find((p) => p.siapRuangBiasa)?.id ?? ""));
      } else if (!galatSesi(h)) setGalat(TEKS_KONSOL.galat.UMUM);
    });
    return () => {
      aktif = false;
    };
  }, [admin, galatSesi]);

  if (!admin) {
    return (
      <p className="js-latihan-umum-guru">
        {umum.nyala && umum.paket ? isiTeks(t.umumGuruNyala, { paket: umum.paket.nama }) : t.umumGuruMati}
      </p>
    );
  }

  const server0 = umum.harianMaks === 0;
  const berbeda = paketId !== "" && paketId !== umum.paket?.id;
  async function simpan() {
    if (!paketId || mengirim || server0 || (umum.nyala && !berbeda)) return;
    setMengirim(true);
    setGalat(null);
    const h = await api.nyalakanUmum(paketId);
    setMengirim(false);
    if (h.ok) {
      berubah(umum.nyala ? t.umumDiganti : t.umumDinyalakan);
      return;
    }
    if (galatSesi(h)) return;
    setGalat(h.kode === "PAKET_BELUM_SIAP" ? t.galat.PAKET_BELUM_SIAP : h.pesan);
  }

  const angka = new Intl.NumberFormat("id-ID");
  return (
    <section className="js-latihan-umum" aria-labelledby="js-latihan-umum-judul">
      <div className="js-latihan-umum-kepala">
        <h2 id="js-latihan-umum-judul">{t.umumJudul}</h2>
        <span className={`js-konsol-tanda ${umum.nyala ? "js-konsol-tanda-aktif" : "js-konsol-tanda-belum"}`}>{umum.nyala ? t.umumNyala : t.umumMatiStatus}</span>
      </div>
      <p>{t.umumKet}</p>
      {umum.nyala && umum.paket && !umum.paket.siap ? (
        <p className="js-latihan-umum-peringatan" role="note">
          <span aria-hidden="true">! </span>
          {t.umumBelumSiap}
        </p>
      ) : null}
      <div className="js-latihan-umum-baris">
        <div className="js-konsol-kolom">
          <label className="js-konsol-label" htmlFor={idPaket}>
            {t.umumPaket}
          </label>
          <select id={idPaket} className="js-konsol-isian" value={paketId} onChange={(e) => setPaketId(e.target.value)} disabled={pilihan === null}>
            {pilihan === null ? <option value={paketId}>{umum.paket?.nama ?? TEKS_KONSOL.dasbor.memuat}</option> : null}
            {(pilihan ?? []).map((p) => (
              <option key={p.id} value={p.id} disabled={!p.siapRuangBiasa}>
                {p.siapRuangBiasa ? p.nama : isiTeks(t.paketBelum, { nama: p.nama })}
              </option>
            ))}
          </select>
        </div>
        <div className="js-konsol-tombol-baris">
          {umum.nyala ? (
            <>
              <button type="button" className="js-konsol-tombol js-konsol-tombol-utama" aria-disabled={!berbeda || mengirim} onClick={() => void simpan()}>
                {t.umumSimpan}
              </button>
              <button type="button" className="js-konsol-tombol js-latihan-cabut" onClick={(e) => saatMatikan(e.currentTarget)} disabled={mengirim}>
                {t.umumMatikan}
              </button>
            </>
          ) : (
            <button type="button" className="js-konsol-tombol js-konsol-tombol-utama" aria-disabled={server0 || !paketId || mengirim} aria-describedby={server0 ? "js-latihan-umum-server0" : undefined} onClick={() => void simpan()}>
              {t.umumNyalakan}
            </button>
          )}
        </div>
      </div>
      {server0 ? <p id="js-latihan-umum-server0">{t.umumServer0}</p> : null}
      <PesanGalat pesan={galat} />
      <ul>
        <li>{isiTeks(t.umumHariIni, { n: angka.format(umum.hariIni ?? 0), maks: angka.format(umum.harianMaks), aktif: angka.format(umum.aktifMaks) })}</li>
        <li>{isiTeks(t.umumTujuh, { mulai: angka.format(umum.tujuhHari?.mulai ?? 0), selesai: angka.format(umum.tujuhHari?.selesai ?? 0) })}</li>
      </ul>
    </section>
  );
}

/** T-1 (P-T19): konfirmasi mematikan latihan tanpa kode. */
function DialogMatikanUmum({ tutup, kembaliKe, galatSesi, berhasil }: { tutup: () => void; kembaliKe: HTMLElement | null; galatSesi: (galat: GalatApi) => boolean; berhasil: () => void }) {
  const [mengirim, setMengirim] = useState(false);
  const [galat, setGalat] = useState<string | null>(null);
  async function matikan() {
    setMengirim(true);
    setGalat(null);
    const h = await api.matikanUmum();
    setMengirim(false);
    if (h.ok) {
      berhasil();
      return;
    }
    if (!galatSesi(h)) setGalat(h.pesan);
  }
  return (
    <Dialog judul={t.umumMatikanJudul} tutup={mengirim ? null : tutup} kembaliKe={kembaliKe}>
      <div className="js-konsol-tumpuk">
        <p>{t.umumMatikanIsi}</p>
        <PesanGalat pesan={galat} />
        <div className="js-konsol-tombol-baris">
          <button type="button" className="js-konsol-tombol" onClick={tutup} disabled={mengirim} data-fokus-awal>
            {batal}
          </button>
          <button type="button" className="js-konsol-tombol js-konsol-tombol-bahaya" onClick={() => void matikan()} disabled={mengirim}>
            {t.umumMatikan}
          </button>
        </div>
      </div>
    </Dialog>
  );
}
