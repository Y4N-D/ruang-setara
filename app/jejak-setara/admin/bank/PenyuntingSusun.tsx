// Isian Susun kata di penyunting kejadian (spesifikasi JS-27, P-62; JS-27d): awalan, 4–6 kepingan dengan "Tambah
// kepingan" dan "Hapus", 1–3 susunan benar yang dibuat dengan mengetuk kepingan, dan dua umpan balik. Dimuat dinamis
// dari BagianPenyunting (AC-16).
import { isiTeks } from "../../teks";
import { TEKS_KONSOL } from "../../teks-konsol";
import type { Langkah1Susun } from "../../inti/tipe";
import { DaftarTemuan, HURUF, KolomTeks, type PetaTemuan, type PropsForm } from "./BagianPenyunting";
import { hapusKepingan, hapusSusunan, ketukSusunan, tambahKepingan, tambahSusunan, ubahIsianSusun, ulangiSusunan } from "./bentuk-susun";

const t = TEKS_KONSOL.sunting;

/**
 * JS-27d (P-62): isian Susun kata. Kepingan ditulis dengan tombol "Hapus" (sedikitnya 4) dan "Tambah kepingan"
 * (paling banyak 6). Setiap susunan benar dibuat dengan mengetuk kepingan sesuai urutan kalimat; kepingan yang sudah
 * dipakai di susunan itu nonaktif.
 */
export default function PenyuntingSusun({ l1, ubah, peta, nonaktif }: { l1: Langkah1Susun; ubah: PropsForm["ubah"]; peta: PetaTemuan; nonaktif: boolean }) {
  const umum = { peta, nonaktif, bentuk: "susun" as const };
  const teksKeping = (id: string) => l1.kepingan.find((k) => k.id === id)?.teks || HURUF[l1.kepingan.findIndex((k) => k.id === id)] || id;
  return (
    <>
      <KolomTeks kolom="langkah1.awalan" label={t.awalan} nilai={l1.awalan ?? ""} ubah={(v) => ubah((x) => ubahIsianSusun(x, "awalan", v))} {...umum} />
      {l1.kepingan.map((k, i) => (
        <div key={k.id} className="js-sunting-opsi js-sunting-kepingan">
          <KolomTeks kolom={`langkah1.kepingan.${i}.teks`} label={isiTeks(t.kepingan, { huruf: HURUF[i] })} nilai={k.teks} ubah={(v) => ubah((x) => ubahIsianSusun(x, i, v))} {...umum} />
          <div className="js-konsol-tombol-baris">
            <button type="button" className="js-konsol-tombol" disabled={nonaktif || l1.kepingan.length <= 4} aria-label={`${t.hapus} ${isiTeks(t.kepingan, { huruf: HURUF[i] })}`} onClick={() => ubah((x) => hapusKepingan(x, i))}>
              {t.hapus}
            </button>
          </div>
        </div>
      ))}
      <div className="js-konsol-tombol-baris">
        <button type="button" className="js-konsol-tombol" disabled={nonaktif || l1.kepingan.length >= 6} onClick={() => ubah((x) => tambahKepingan(x))}>
          {t.tambahKepingan}
        </button>
      </div>
      <DaftarTemuan id="js-sunting-susunan-t" daftar={peta.get("langkah1.susunan")} bentuk="susun" />
      {l1.susunan.map((x, s) => (
        <div key={s} className="js-sunting-opsi js-sunting-susunan" role="group" aria-labelledby={`js-susunan-${s}`}>
          <span id={`js-susunan-${s}`} className="js-sunting-susunan-judul">
            {isiTeks(t.susunanKe, { n: s + 1 })}
          </span>
          <p className="js-sunting-susunan-kalimat" aria-live="polite">
            {x.length === 0 ? t.susunanKosong : [l1.awalan ?? "", ...x.map(teksKeping)].filter((y) => y !== "").join(" ")}
          </p>
          <div className="js-konsol-tombol-baris">
            {l1.kepingan.map((k, i) => (
              <button key={k.id} type="button" className="js-konsol-tombol" disabled={nonaktif || x.includes(k.id)} onClick={() => ubah((y) => ketukSusunan(y, s, k.id))}>
                {k.teks || HURUF[i]}
              </button>
            ))}
          </div>
          <div className="js-konsol-tombol-baris">
            <button type="button" className="js-konsol-tombol" disabled={nonaktif || x.length === 0} onClick={() => ubah((y) => ulangiSusunan(y, s))}>
              {t.ulangiSusunan}
            </button>
            <button type="button" className="js-konsol-tombol" disabled={nonaktif || l1.susunan.length <= 1} onClick={() => ubah((y) => hapusSusunan(y, s))}>
              {t.hapusSusunan}
            </button>
          </div>
        </div>
      ))}
      <div className="js-konsol-tombol-baris">
        <button type="button" className="js-konsol-tombol" disabled={nonaktif || l1.susunan.length >= 3} onClick={() => ubah((x) => tambahSusunan(x))}>
          {t.tambahSusunan}
        </button>
      </div>
      <KolomTeks kolom="langkah1.umpanBalikBenar" label={t.umpanBalikBenar} nilai={l1.umpanBalikBenar} baris={2} ubah={(v) => ubah((x) => ubahIsianSusun(x, "umpanBalikBenar", v))} {...umum} />
      <KolomTeks kolom="langkah1.umpanBalikKeliru" label={t.umpanBalikKeliru} nilai={l1.umpanBalikKeliru} baris={2} ubah={(v) => ubah((x) => ubahIsianSusun(x, "umpanBalikKeliru", v))} {...umum} />
    </>
  );
}
