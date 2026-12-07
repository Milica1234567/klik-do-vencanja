import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import "./Lens.css";

type Mode = "link" | "file";

function Lens() {
  const [mode, setMode] = useState<Mode>("link");
  const reduceMotion = useReducedMotion();

  return (
    <section className="lens" id="iskustvo" aria-labelledby="lens-title">
      <div className="lens__intro">
        <p className="folio-kicker">Živa pozivnica</p>
        <h2 id="lens-title">
          Isti događaj.
          <em> Dva načina.</em>
        </h2>
        <p className="lens__lede">
          Prebacujte prikaz i osetite razliku — statičan fajl naspram digitalnog
          iskustva koje gosti zaista koriste.
        </p>

        <div className="lens__toggle" role="tablist" aria-label="Način prikaza">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "link"}
            className={mode === "link" ? "is-on" : ""}
            onClick={() => setMode("link")}
          >
            Jedan link
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "file"}
            className={mode === "file" ? "is-on" : ""}
            onClick={() => setMode("file")}
          >
            Običan fajl
          </button>
        </div>
      </div>

      <div className="lens__stage">
        <motion.div
          className={`lens__panel lens__panel--live ${mode === "link" ? "is-front" : "is-back"}`}
          animate={
            reduceMotion
              ? undefined
              : mode === "link"
                ? { rotate: -2, scale: 1, y: 0, opacity: 1 }
                : { rotate: 4, scale: 0.92, y: 24, opacity: 0.55 }
          }
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="lens__frame">
            <iframe
              src="/p/invitation-2?embed=1"
              title="Živa digitalna pozivnica"
              loading="lazy"
            />
          </div>
          <p className="lens__caption">Interaktivno · RSVP · mapa · program</p>
        </motion.div>

        <motion.div
          className={`lens__panel lens__panel--flat ${mode === "file" ? "is-front" : "is-back"}`}
          animate={
            reduceMotion
              ? undefined
              : mode === "file"
                ? { rotate: 2, scale: 1, y: 0, opacity: 1 }
                : { rotate: -6, scale: 0.9, y: 30, opacity: 0.5 }
          }
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="lens__flat">
            <img
              src="/carousel/invitation-2.jpg?v=6"
              alt="Statičan prikaz pozivnice"
              width={640}
              height={900}
            />
            <span className="lens__flat-tag">Samo slika / PDF</span>
          </div>
          <p className="lens__caption">Bez RSVP-a · bez mape · bez ažuriranja</p>
        </motion.div>
      </div>

      <div className="lens__actions">
        <Link className="folio-btn folio-btn--ember" to="/p/invitation-2">
          Otvori pun primer
        </Link>
        <Link className="folio-btn folio-btn--ghost" to="/katalog">
          Sve u katalogu
        </Link>
      </div>
    </section>
  );
}

export default Lens;
