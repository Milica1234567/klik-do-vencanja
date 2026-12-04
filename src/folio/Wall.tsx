import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import "./Wall.css";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const plates = [
  { src: "/carousel/invitation-2.jpg?v=6", alt: "Koverta", className: "wall__plate--a" },
  { src: "/carousel/invitation-5.jpg?v=6", alt: "Soft Floral", className: "wall__plate--b" },
  { src: "/carousel/invitation-3.jpg?v=6", alt: "Leto", className: "wall__plate--c" },
  { src: "/carousel/invitation-7.jpg?v=6", alt: "Akvarel", className: "wall__plate--d" },
  { src: "/carousel/invitation-10.jpg?v=6", alt: "Veo", className: "wall__plate--e" },
  { src: "/carousel/invitation-4.jpg?v=6", alt: "Biser", className: "wall__plate--f" },
] as const;

function Wall() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="wall" id="home" aria-labelledby="wall-brand">
      <div className="wall__canvas" aria-hidden="true">
        {plates.map((plate, index) => (
          <motion.figure
            key={plate.src}
            className={`wall__plate ${plate.className}`}
            initial={reduceMotion ? false : { opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, ease, delay: 0.08 + index * 0.07 }}
          >
            <img src={plate.src} alt="" width={480} height={680} fetchPriority={index < 2 ? "high" : "auto"} />
          </motion.figure>
        ))}
      </div>

      <div className="wall__content">
        <motion.p
          className="folio-kicker"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.35 }}
        >
          Studio digitalnih pozivnica
        </motion.p>

        <motion.h1
          id="wall-brand"
          className="wall__brand"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.42 }}
        >
          <span className="wall__brand-line">Klik do</span>
          <span className="wall__brand-line wall__brand-line--accent">venčanja</span>
        </motion.h1>

        <motion.p
          className="wall__lede"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.55 }}
        >
          Personalizovane digitalne pozivnice — program, mapa i potvrda dolaska
          u jednom linku koji gosti zaista otvaraju.
        </motion.p>

        <motion.div
          className="wall__actions"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease, delay: 0.65 }}
        >
          <a className="folio-btn folio-btn--ember" href="#invitation-showcase">
            Pogledaj kolekciju
          </a>
          <Link className="folio-btn folio-btn--ghost" to="/katalog">
            Otvori katalog
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default Wall;
