// Titik masuk halaman pemain Jejak Setara ("/"). JS-01: halaman kosong.
import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
// Huruf VT323 dari paket @fontsource, hanya subset latin berbobot 400 (JS-16b, P-1). Sehari Setara tetap memakai
// kedua huruf lamanya dari paketnya sendiri.
import "@fontsource/vt323/latin-400.css";
import "../../app/jejak-setara/styles/jejak.css";
import App from "../../app/jejak-setara/pemain/App";

// JS-12 (P-12): `?pratinjau=1` dipakai bingkai penyunting konsol; tanpa sambungan ke ruang. JS-27d (AC-16): layar
// pratinjau dimuat hanya di bingkai itu, di potongan kode sendiri, sehingga HP pemain tidak mengunduhnya.
const LayarPratinjau = lazy(() => import("../../app/jejak-setara/pemain/LayarPratinjau"));
const pratinjau = new URLSearchParams(location.search).has("pratinjau");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {pratinjau ? (
      <Suspense fallback={null}>
        <LayarPratinjau />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);
