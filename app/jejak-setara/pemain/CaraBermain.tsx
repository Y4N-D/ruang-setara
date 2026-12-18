// Dialog "Cara bermain" (spesifikasi JS-28 Tambahan T-1, P-T30; D-21 a, D-22 a). Potongan dinamis: dimuat saat tombol
// "Cara bermain" di beranda diketuk. Memakai pola lembar JS-14 (judul, jebakan Tab, Esc, fokus kembali ke pembuka) dan
// wilayah isi yang bisa digulir dengan papan ketik; judul dan Tutup selalu terlihat.
import "../styles/cara.css";
import { TEKS_CARA } from "../teks-cara";
import { Lembar } from "./PanelPengaturan";

const C = TEKS_CARA;

export default function CaraBermain({ tutup }: { tutup: () => void }) {
  return (
    <Lembar id="js-cara-judul" judul={C.judul} fokusJudul tutup={tutup} wilayah={C.wilayah} kelas="js-lembar-lebar">
      <div className="js-bagian-lembar js-cara">
        <section aria-labelledby="js-cara-tujuan">
          <h3 id="js-cara-tujuan">{C.tujuanJudul}</h3>
          <p>{C.tujuan}</p>
        </section>
        <section className="js-cara-penuh" aria-labelledby="js-cara-kontrol">
          <h3 id="js-cara-kontrol">{C.kontrolJudul}</h3>
          <div className="js-cara-kontrol">
            <div>
              <p>
                <b>{C.hpJudul}</b> {C.hpKet}
              </p>
              <dl>
                {C.hp.map((x) => (
                  <div key={x.kunci}>
                    <dt>{x.kunci}</dt>
                    <dd>{x.isi}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <p>
                <b>{C.laptopJudul}</b>
              </p>
              <dl>
                {C.laptop.map((x) => (
                  <div key={x.dibaca}>
                    <dt>
                      <span aria-hidden="true">
                        {x.tombol.map((t, i) => (
                          <span key={t}>
                            {i > 0 ? (x.tombol.length === 2 && x.dibaca.includes("sampai") ? "–" : " ") : null}
                            <kbd>{t}</kbd>
                          </span>
                        ))}
                      </span>
                      <span className="js-sr">{x.dibaca}</span>
                    </dt>
                    <dd>{x.isi}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
        <section aria-labelledby="js-cara-periksa">
          <h3 id="js-cara-periksa">{C.periksaJudul}</h3>
          <p>{C.periksa}</p>
        </section>
        <section aria-labelledby="js-cara-langkah">
          <h3 id="js-cara-langkah">{C.langkahJudul}</h3>
          <ol>
            {C.langkah.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
          <p>{C.langkahKunci}</p>
        </section>
        <section aria-labelledby="js-cara-skill">
          <h3 id="js-cara-skill">{C.skillJudul}</h3>
          <p>{C.skill}</p>
        </section>
        <section aria-labelledby="js-cara-peta">
          <h3 id="js-cara-peta">{C.petaJudul}</h3>
          <p>{C.peta}</p>
        </section>
        <section aria-labelledby="js-cara-mode">
          <h3 id="js-cara-mode">{C.modeJudul}</h3>
          <p>{C.modeLatihan}</p>
          <p>{C.modeKompetitif}</p>
        </section>
      </div>
    </Lembar>
  );
}
