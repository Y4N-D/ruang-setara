// Isian penyunting kejadian (spesifikasi JS-12, P-6 dan P-8): bagian identitas, tokoh dan properti, situasi, Langkah 1,
// Langkah 2, dan kartu dampak, dengan hitungan karakter dan temuan validasi di bawah kolomnya.
// JS-27a (P-60 sampai P-64): pilihan bentuk Langkah 1 (Pilih satu, Dua pilihan, Pilih kalimat) dengan konfirmasi pindah
// bentuk, tombol "Isi Benar dan Salah", dan kalimat Pilih kalimat yang diambil dari situasi (hanya baca).
// JS-27b (P-62): kunci Pilih beberapa berupa kotak centang; Kelompokkan dengan dua label dan kelompok setiap pernyataan.
// JS-27c (P-62): Urutkan dengan tombol Naik dan Turun; Pasangkan dengan daftar pilihan "Pasangan" dan empat butir kanan.
// JS-27d (P-62): Susun kata dengan awalan, 4–6 kepingan, 1–3 susunan benar yang dibuat dengan mengetuk kepingan, dan dua
// umpan balik.
import { Component, lazy, Suspense, useId, useState, type ReactNode } from "react";
import { kolomDariLetak, type PilihanBank, type TemuanApi } from "../../inti/bank";
import { PANJANG_KONTEN } from "../../inti/konten/skema";
import type { Butir1, IsiKejadian } from "../../inti/tipe";
import { isiTeks } from "../../teks";
import { TEKS_KONSOL } from "../../teks-konsol";
import Dialog from "../Dialog";
import { gambarTokoh, namaTokoh } from "./aset-tokoh";
import { BENTUK_PENYUNTING, bentukIsi, geserLangkah, isianHilang, kananTanpaPasangan, selaraskanKalimat, ubahBentukIsi, ubahKanan, type BentukPenyunting } from "./bentuk";

// JS-27d (P-62, AC-16): isian Susun kata dimuat hanya saat kejadian Susun kata disunting, di potongan kode sendiri.
const PenyuntingSusun = lazy(() => import("./PenyuntingSusun"));

/** JS-27d: potongan isian Susun kata yang gagal dimuat (misalnya berkas lama hilang sesudah deploy). */
class BatasPotongan extends Component<{ children: ReactNode }, { gagal: boolean }> {
  state = { gagal: false };
  static getDerivedStateFromError() {
    return { gagal: true };
  }
  render() {
    if (!this.state.gagal) return this.props.children;
    return (
      <div className="js-konsol-pesan" role="alert">
        <p>{TEKS_KONSOL.versiKonsol.baru}</p>
        <button type="button" className="js-konsol-tombol" onClick={() => window.location.reload()}>
          {TEKS_KONSOL.versiKonsol.muatUlang}
        </button>
      </div>
    );
  }
}

const t = TEKS_KONSOL.sunting;
const tb = TEKS_KONSOL.bank;
export const HURUF = ["A", "B", "C", "D", "E", "F"] as const;

/** Batas karakter kolom menurut kunci kolomnya (Architecture 5.4). JS-27 (P-64): teks Pilih kalimat sampai 160. */
export function batasKolom(kolom: string, bentuk: BentukPenyunting = "satu"): number | null {
  const akhir = kolom.split(".").pop() ?? "";
  if (kolom === "judul") return PANJANG_KONTEN.judul;
  if (kolom === "situasi") return PANJANG_KONTEN.situasi;
  if (kolom === "topik") return PANJANG_KONTEN.topik;
  if (akhir === "pertanyaan") return PANJANG_KONTEN.pertanyaan;
  if (kolom.startsWith("langkah1.opsi.") && akhir === "teks") {
    const batas = { kalimat: PANJANG_KONTEN.opsiKalimat, kelompok: PANJANG_KONTEN.pernyataan, urut: PANJANG_KONTEN.langkahUrut, pasang: PANJANG_KONTEN.butirKiri } as Partial<Record<BentukPenyunting, number>>;
    return batas[bentuk] ?? PANJANG_KONTEN.opsi1;
  }
  if (kolom.startsWith("langkah1.kanan.")) return PANJANG_KONTEN.butirKanan; // JS-27c (P-8)
  if (kolom.startsWith("langkah1.kepingan.")) return PANJANG_KONTEN.kepingan; // JS-27d (P-9)
  if (kolom === "langkah1.awalan") return PANJANG_KONTEN.awalan;
  if (kolom === "langkah1.umpanBalikBenar" || kolom === "langkah1.umpanBalikKeliru") return PANJANG_KONTEN.umpanBalik;
  if (kolom.startsWith("langkah1.kelompok.")) return PANJANG_KONTEN.labelKelompok; // JS-27b (P-6)
  if (akhir === "umpanBalik") return PANJANG_KONTEN.umpanBalik;
  if (kolom === "langkah1.petunjuk") return PANJANG_KONTEN.petunjuk;
  if (kolom.startsWith("langkah2.opsi.") && akhir === "teks") return PANJANG_KONTEN.opsi2;
  if (akhir === "terjadi") return PANJANG_KONTEN.terjadi;
  if (kolom === "kartu.hak") return PANJANG_KONTEN.hak;
  if (kolom === "kartu.kewajiban") return PANJANG_KONTEN.kewajiban;
  return null;
}

/** Kalimat konsol untuk satu temuan (Permintaan A-7). */
export function pesanTemuan(x: TemuanApi): string {
  return pesanTemuanBentuk(x, "satu");
}

/** JS-27 (P-64): kalimat temuan dengan batas karakter menurut bentuk Langkah 1. */
export function pesanTemuanBentuk(x: TemuanApi, bentuk: BentukPenyunting): string {
  const teks = (TEKS_KONSOL.temuan as Record<string, string>)[x.kode] ?? x.pesan;
  return isiTeks(teks, { batas: batasKolom(kolomDariLetak(x.letak), bentuk) ?? "" });
}

export type PetaTemuan = Map<string, TemuanApi[]>;

export function petakanTemuan(temuan: readonly TemuanApi[]): PetaTemuan {
  const peta: PetaTemuan = new Map();
  for (const x of temuan) {
    const k = kolomDariLetak(x.letak);
    peta.set(k, [...(peta.get(k) ?? []), x]);
  }
  return peta;
}

export function DaftarTemuan({ id, daftar, bentuk = "satu" }: { id: string; daftar: readonly TemuanApi[] | undefined; bentuk?: BentukPenyunting }) {
  if (!daftar || daftar.length === 0) return null;
  return (
    <ul id={id} className="js-sunting-temuan">
      {daftar.map((x, i) => (
        <li key={i} data-tingkat={x.tingkat}>
          {pesanTemuanBentuk(x, bentuk)}
        </li>
      ))}
    </ul>
  );
}

interface PropsKolomTeks {
  kolom: string;
  label: string;
  nilai: string;
  ubah: (v: string) => void;
  peta: PetaTemuan;
  nonaktif: boolean;
  baris?: number;
  /** JS-27 (P-62): kalimat Pilih kalimat diambil dari situasi, jadi hanya dibaca. */
  hanyaBaca?: boolean;
  /** JS-27 (P-64): bentuk Langkah 1 untuk batas karakter. */
  bentuk?: BentukPenyunting;
}

export function KolomTeks({ kolom, label, nilai, ubah, peta, nonaktif, baris, hanyaBaca, bentuk }: PropsKolomTeks) {
  const id = useId();
  const batas = batasKolom(kolom, bentuk);
  const daftar = peta.get(kolom);
  const panjang = [...nilai].length;
  const umum = {
    id,
    value: nilai,
    disabled: nonaktif,
    readOnly: hanyaBaca || undefined,
    "aria-invalid": daftar?.some((x) => x.tingkat === "galat") || undefined,
    "aria-describedby": daftar ? `${id}-t` : undefined,
  };
  return (
    <div className="js-sunting-kolom">
      <label htmlFor={id}>{label}</label>
      {baris ? <textarea {...umum} rows={baris} onChange={(e) => ubah(e.target.value)} /> : <input {...umum} type="text" onChange={(e) => ubah(e.target.value)} />}
      {batas ? (
        <span className="js-sunting-hitung" data-lewat={panjang > batas ? "ya" : undefined}>
          {isiTeks(t.hitung, { n: panjang, batas })}
        </span>
      ) : null}
      <DaftarTemuan id={`${id}-t`} daftar={daftar} bentuk={bentuk} />
    </div>
  );
}

function Bagian({ judul, children, temuan }: { judul: string; children: ReactNode; temuan?: readonly TemuanApi[] }) {
  const id = useId();
  return (
    <fieldset className="js-sunting-bagian">
      <legend>{judul}</legend>
      <DaftarTemuan id={id} daftar={temuan} />
      {children}
    </fieldset>
  );
}

export interface PropsForm {
  isi: IsiKejadian;
  ubah: (f: (isi: IsiKejadian) => IsiKejadian) => void;
  pilihan: PilihanBank;
  peta: PetaTemuan;
  nonaktif: boolean;
}

/** Isi dengan setiap pilihan Langkah 1 diubah `f`; bentuk dan jumlah pilihan tetap. */
const petakanOpsi1 = (x: IsiKejadian, f: (o: Butir1, j: number) => Butir1): IsiKejadian => ({
  ...x,
  langkah1: { ...x.langkah1, opsi: (x.langkah1.opsi as readonly Butir1[]).map(f) } as IsiKejadian["langkah1"],
});

export function FormKejadian({ isi, ubah, pilihan, peta, nonaktif }: PropsForm) {
  const umum = { peta, nonaktif };
  const opsi1 = (i: number, lain: Partial<Butir1>) => ubah((x) => petakanOpsi1(x, (o, j) => (j === i ? { ...o, ...lain } : o)));
  // JS-27 (P-60, P-61): bentuk Langkah 1 dan konfirmasi pindah bentuk bila ada isian berisi yang akan hilang.
  const bentuk = bentukIsi(isi);
  const [pindahKe, setPindahKe] = useState<{ bentuk: BentukPenyunting; pembuka: HTMLElement } | null>(null);
  const pilihBentuk = (baru: BentukPenyunting, pembuka: HTMLElement) => {
    if (baru === bentuk) return;
    if (isianHilang(isi, baru)) setPindahKe({ bentuk: baru, pembuka });
    else ubah((x) => ubahBentukIsi(x, baru));
  };
  const opsiL1: readonly Butir1[] = isi.langkah1.opsi ?? [];
  const susun = isi.langkah1.bentuk === "susun" ? isi.langkah1 : null;
  const label = isi.langkah1.bentuk === "kelompok" ? isi.langkah1.kelompok : null;
  const kanan = isi.langkah1.bentuk === "pasang" ? isi.langkah1.kanan : null;
  const tanpaPasangan = kananTanpaPasangan(isi);
  const kosongDua = bentuk === "dua" && opsiL1.every((o) => o.teks.trim() === "");
  const opsi2 = (i: number, lain: Partial<IsiKejadian["langkah2"]["opsi"][number]>) =>
    ubah((x) => ({ ...x, langkah2: { ...x.langkah2, opsi: x.langkah2.opsi.map((o, j) => (j === i ? { ...o, ...lain } : o)) as IsiKejadian["langkah2"]["opsi"] } }));
  const idZona = useId();
  const idJenis = useId();
  return (
    <div className="js-sunting-form">
      <Bagian judul={t.bagianIdentitas} temuan={[...(peta.get("") ?? []), ...(peta.get("kode") ?? [])]}>
        <KolomTeks kolom="judul" label={t.judul} nilai={isi.judul} ubah={(v) => ubah((x) => ({ ...x, judul: v }))} {...umum} />
        <div className="js-sunting-kolom">
          <label htmlFor={idZona}>{t.zona}</label>
          <select id={idZona} value={isi.zona} disabled={nonaktif} onChange={(e) => ubah((x) => ({ ...x, zona: e.target.value as IsiKejadian["zona"] }))}>
            {pilihan.zona.map((z) => (
              <option key={z.id} value={z.id}>
                {z.nama}
              </option>
            ))}
          </select>
          <DaftarTemuan id={`${idZona}-t`} daftar={peta.get("zona")} />
        </div>
        <KolomTeks kolom="topik" label={t.topik} nilai={isi.topik} ubah={(v) => ubah((x) => ({ ...x, topik: v }))} {...umum} />
        <div className="js-sunting-kolom">
          <label htmlFor={idJenis}>{t.jenis}</label>
          <select id={idJenis} value={isi.jenis} disabled={nonaktif} onChange={(e) => ubah((x) => ({ ...x, jenis: e.target.value as IsiKejadian["jenis"] }))}>
            <option value="pelanggaran_hak">{tb.jenisPelanggaran}</option>
            <option value="pengabaian_kewajiban">{tb.jenisPengabaian}</option>
            <option value="keduanya">{tb.jenisKeduanya}</option>
          </select>
          <DaftarTemuan id={`${idJenis}-t`} daftar={peta.get("jenis")} />
        </div>
      </Bagian>

      <Bagian judul={t.bagianTokoh} temuan={[...(peta.get("setTokoh") ?? []), ...[0, 1, 2, 3].flatMap((i) => peta.get(`setTokoh.${i}`) ?? [])]}>
        <p className="js-konsol-petunjuk">{t.tokohPetunjuk}</p>
        <PilihTokoh nilai={isi.setTokoh} aset={pilihan.aset} nonaktif={nonaktif} ubah={(v) => ubah((x) => ({ ...x, setTokoh: v }))} />
      </Bagian>

      <Bagian judul={t.bagianSituasi}>
        <KolomTeks kolom="situasi" label={t.situasi} nilai={isi.situasi} baris={3} ubah={(v) => ubah((x) => selaraskanKalimat({ ...x, situasi: v }))} {...umum} />
      </Bagian>

      <Bagian judul={t.bagianLangkah1} temuan={[...(peta.get("langkah1.opsi") ?? []), ...(peta.get("langkah1.kanan") ?? []), ...(peta.get("langkah1.kepingan") ?? [])]}>
        <div className="js-sunting-kolom">
          <span id="js-sunting-bentuk">{t.bentuk}</span>
          <div className="js-konsol-tombol-baris js-sunting-bentuk" role="group" aria-labelledby="js-sunting-bentuk" aria-describedby="js-sunting-bentuk-ket">
            {BENTUK_PENYUNTING.map((b) => (
              <button
                key={b}
                type="button"
                className="js-konsol-tombol"
                aria-pressed={b === bentuk}
                disabled={nonaktif}
                data-bentuk={b}
                onClick={(e) => pilihBentuk(b, e.currentTarget)}
              >
                {t.bentukNama[b]}
              </button>
            ))}
          </div>
          <p id="js-sunting-bentuk-ket" className="js-konsol-petunjuk">
            {t.bentukKet[bentuk]}
          </p>
        </div>
        <KolomTeks kolom="langkah1.pertanyaan" label={t.pertanyaan} nilai={isi.langkah1.pertanyaan} ubah={(v) => ubah((x) => ({ ...x, langkah1: { ...x.langkah1, pertanyaan: v } }))} {...umum} />
        {bentuk === "dua" ? (
          <div className="js-konsol-tombol-baris">
            <button
              type="button"
              className="js-konsol-tombol"
              disabled={nonaktif || !kosongDua}
              onClick={() => ubah((x) => petakanOpsi1(x, (o, j) => ({ ...o, teks: j === 0 ? t.teksBenar : t.teksSalah })))}
            >
              {t.isiBenarSalah}
            </button>
          </div>
        ) : null}
        {label
          ? label.map((l, n) => (
              <KolomTeks
                key={n}
                kolom={`langkah1.kelompok.${n}`}
                label={isiTeks(t.labelKelompok, { n: n + 1 })}
                nilai={l}
                ubah={(v) => ubah((x) => ({ ...x, langkah1: { ...x.langkah1, kelompok: label.map((y, m) => (m === n ? v : y)) } as IsiKejadian["langkah1"] }))}
                {...umum}
              />
            ))
          : null}
        {opsiL1.map((o, i) => (
          <div key={o.id} className="js-sunting-opsi">
            <KolomTeks
              kolom={`langkah1.opsi.${i}.teks`}
              label={isiTeks(bentuk === "kalimat" ? t.kalimatKe : label ? t.pernyataan : bentuk === "urut" ? t.langkahKe : bentuk === "pasang" ? t.butirKiri : t.pilihan, { huruf: HURUF[i], n: i + 1 })}
              nilai={o.teks}
              ubah={(v) => opsi1(i, { teks: v })}
              hanyaBaca={bentuk === "kalimat"}
              bentuk={bentuk}
              {...umum}
            />
            {bentuk === "urut" ? (
              // JS-27c (P-62): langkah ditulis menurut urutan benar; Naik dan Turun memindah langkah ini.
              <div className="js-konsol-tombol-baris">
                <button type="button" className="js-konsol-tombol" disabled={nonaktif || i === 0} onClick={() => ubah((x) => geserLangkah(x, i, -1))}>
                  {t.naik}
                </button>
                <button type="button" className="js-konsol-tombol" disabled={nonaktif || i === opsiL1.length - 1} onClick={() => ubah((x) => geserLangkah(x, i, 1))}>
                  {t.turun}
                </button>
              </div>
            ) : kanan ? (
              <div className="js-sunting-kolom">
                <label htmlFor={`pasangan-${i}`}>{t.pasangan}</label>
                <select id={`pasangan-${i}`} value={o.pasangan ?? ""} disabled={nonaktif} onChange={(e) => opsi1(i, { pasangan: e.target.value })}>
                  {kanan.map((b, k) => (
                    <option key={b.id} value={b.id}>
                      {`${isiTeks(t.butirKanan, { nomor: k + 1 })}${b.teks ? `: ${b.teks}` : ""}`}
                    </option>
                  ))}
                </select>
              </div>
            ) : label ? (
              label.map((l, k) => (
                <label key={k} className="js-bank-centang">
                  <input type="radio" name={`kelompok-${i}`} checked={o.kelompok === k} disabled={nonaktif} onChange={() => opsi1(i, { kelompok: k as 0 | 1 })} />
                  <span>{l}</span>
                </label>
              ))
            ) : (
              <label className="js-bank-centang">
                {bentuk === "beberapa" ? (
                  <input type="checkbox" checked={o.benar === true} disabled={nonaktif} onChange={(e) => opsi1(i, { benar: e.currentTarget.checked })} />
                ) : (
                  <input type="radio" name="kunci1" checked={o.benar === true} disabled={nonaktif} onChange={() => ubah((x) => petakanOpsi1(x, (p, j) => ({ ...p, benar: j === i })))} />
                )}
                <span>{t.kunci}</span>
              </label>
            )}
            <KolomTeks kolom={`langkah1.opsi.${i}.umpanBalik`} label={t.umpanBalik} nilai={o.umpanBalik} baris={2} ubah={(v) => opsi1(i, { umpanBalik: v })} {...umum} />
          </div>
        ))}
        {kanan
          ? kanan.map((b, k) => (
              <div key={b.id} className="js-sunting-opsi">
                <KolomTeks kolom={`langkah1.kanan.${k}.teks`} label={isiTeks(t.butirKanan, { nomor: k + 1 })} nilai={b.teks} ubah={(v) => ubah((x) => ubahKanan(x, k, v))} {...umum} />
                {tanpaPasangan.includes(b.id) ? <p className="js-konsol-petunjuk">{t.tidakBerpasangan}</p> : null}
              </div>
            ))
          : null}
        {susun ? (
          <BatasPotongan>
            <Suspense fallback={null}>
              <PenyuntingSusun l1={susun} ubah={ubah} {...umum} />
            </Suspense>
          </BatasPotongan>
        ) : null}
        <KolomTeks kolom="langkah1.petunjuk" label={t.petunjuk} nilai={isi.langkah1.petunjuk} ubah={(v) => ubah((x) => ({ ...x, langkah1: { ...x.langkah1, petunjuk: v } }))} {...umum} />
      </Bagian>

      {pindahKe ? (
        <Dialog judul={t.ubahBentukJudul} tutup={() => setPindahKe(null)} kembaliKe={pindahKe.pembuka}>
          <p>{t.ubahBentukIsi}</p>
          <div className="js-konsol-tombol-baris">
            <button type="button" className="js-konsol-tombol" onClick={() => setPindahKe(null)}>
              {TEKS_KONSOL.aksi.batal}
            </button>
            <button
              type="button"
              className="js-konsol-tombol js-konsol-tombol-utama"
              onClick={() => {
                const baru = pindahKe.bentuk;
                setPindahKe(null);
                ubah((x) => ubahBentukIsi(x, baru));
              }}
            >
              {t.ubahBentukYa}
            </button>
          </div>
        </Dialog>
      ) : null}

      <Bagian judul={t.bagianLangkah2} temuan={peta.get("langkah2.opsi")}>
        <KolomTeks kolom="langkah2.pertanyaan" label={t.pertanyaan} nilai={isi.langkah2.pertanyaan} ubah={(v) => ubah((x) => ({ ...x, langkah2: { ...x.langkah2, pertanyaan: v } }))} {...umum} />
        {isi.langkah2.opsi.map((o, i) => (
          <div key={o.id} className="js-sunting-opsi">
            <KolomTeks kolom={`langkah2.opsi.${i}.teks`} label={isiTeks(t.pilihan, { huruf: HURUF[i] })} nilai={o.teks} ubah={(v) => opsi2(i, { teks: v })} {...umum} />
            <label className="js-sunting-kolom">
              <span>{t.tingkat}</span>
              <select value={o.tingkat} disabled={nonaktif} onChange={(e) => opsi2(i, { tingkat: e.target.value as "tepat" | "kurang" | "berisiko" })}>
                <option value="tepat">{tb.tingkatTepat}</option>
                <option value="kurang">{tb.tingkatKurang}</option>
                <option value="berisiko">{tb.tingkatBerisiko}</option>
              </select>
            </label>
            <KolomTeks kolom={`langkah2.opsi.${i}.terjadi`} label={t.terjadi} nilai={o.terjadi} baris={2} ubah={(v) => opsi2(i, { terjadi: v })} {...umum} />
          </div>
        ))}
      </Bagian>

      <Bagian judul={t.bagianKartu} temuan={[...(peta.get("kartu.rujukan") ?? []), ...[0, 1, 2, 3].flatMap((i) => peta.get(`kartu.rujukan.${i}`) ?? [])]}>
        <KolomTeks kolom="kartu.hak" label={t.hak} nilai={isi.kartu.hak} baris={2} ubah={(v) => ubah((x) => ({ ...x, kartu: { ...x.kartu, hak: v } }))} {...umum} />
        <KolomTeks kolom="kartu.kewajiban" label={t.kewajiban} nilai={isi.kartu.kewajiban} baris={2} ubah={(v) => ubah((x) => ({ ...x, kartu: { ...x.kartu, kewajiban: v } }))} {...umum} />
        <PilihRujukan nilai={isi.kartu.rujukan} pustaka={pilihan.rujukan} nonaktif={nonaktif} ubah={(v) => ubah((x) => ({ ...x, kartu: { ...x.kartu, rujukan: v } }))} />
      </Bagian>
    </div>
  );
}

function PilihTokoh({ nilai, aset, ubah, nonaktif }: { nilai: string[]; aset: string[]; ubah: (v: string[]) => void; nonaktif: boolean }) {
  return (
    <div className="js-tokoh-kisi">
      {aset.map((k) => {
        const urutan = nilai.indexOf(k);
        const dipilih = urutan >= 0;
        const gambar = gambarTokoh(k);
        return (
          <label key={k} className="js-tokoh-pilih" data-dipilih={dipilih ? "ya" : undefined} title={k}>
            <input
              type="checkbox"
              checked={dipilih}
              disabled={nonaktif || (!dipilih && nilai.length >= 4)}
              onChange={() => ubah(dipilih ? nilai.filter((x) => x !== k) : [...nilai, k])}
            />
            {/* eslint-disable-next-line @next/next/no-img-element -- halaman Vite, bukan Next.js */}
            {gambar ? <img src={gambar} alt="" className="js-piksel" /> : null}
            <span>{dipilih ? `${urutan + 1}. ${namaTokoh(k)}` : namaTokoh(k)}</span>
          </label>
        );
      })}
    </div>
  );
}

function PilihRujukan({ nilai, pustaka, ubah, nonaktif }: { nilai: string[]; pustaka: PilihanBank["rujukan"]; ubah: (v: string[]) => void; nonaktif: boolean }) {
  const [cari, setCari] = useState("");
  const kata = cari.trim().toLocaleLowerCase("id-ID");
  const tampil = pustaka.filter((r) => nilai.includes(r.id) || !kata || `${r.id} ${r.teks}`.toLocaleLowerCase("id-ID").includes(kata));
  return (
    <div className="js-sunting-kolom">
      <span>{t.rujukan}</span>
      <input type="search" placeholder={t.rujukanCari} aria-label={t.rujukanCari} value={cari} onChange={(e) => setCari(e.target.value)} disabled={nonaktif} />
      <ul className="js-rujukan-pilih">
        {tampil.map((r) => {
          const dipilih = nilai.includes(r.id);
          return (
            <li key={r.id}>
              <label className="js-bank-centang">
                <input type="checkbox" checked={dipilih} disabled={nonaktif || (!dipilih && nilai.length >= 4)} onChange={() => ubah(dipilih ? nilai.filter((x) => x !== r.id) : [...nilai, r.id])} />
                <span>
                  <strong>{r.id}</strong> {r.teks}{" "}
                  <span className={`js-konsol-tanda ${r.status === "terverifikasi" ? "" : "js-konsol-tanda-belum"}`}>
                    {r.status === "terverifikasi" ? TEKS_KONSOL.pustaka.statusTerverifikasi : TEKS_KONSOL.pustaka.statusBelum}
                  </span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
