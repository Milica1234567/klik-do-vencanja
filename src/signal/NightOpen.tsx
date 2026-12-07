import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./NightOpen.css";

gsap.registerPlugin(ScrollTrigger);

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function NightOpen() {
  const rootRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !rootRef.current || !mediaRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(mediaRef.current, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section className="night-open" id="home" ref={rootRef} aria-labelledby="night-open-brand">
      <div className="night-open__media" ref={mediaRef} aria-hidden="true">
        <img
          src="/brand/hero-scene.jpg"
          alt=""
          width={1920}
          height={1280}
          fetchPriority="high"
        />
        <div className="night-open__veil" />
        <div className="night-open__grain" />
      </div>

      <div className="night-open__frame">
        <motion.p
          className="sig-kicker night-open__kicker"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.1 }}
        >
          Digitalni signal za vaš događaj
        </motion.p>

        <motion.h1
          id="night-open-brand"
          className="night-open__brand"
          initial={reduceMotion ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.18 }}
        >
          Klik do
          <span>venčanja</span>
        </motion.h1>

        <motion.p
          className="night-open__line"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.32 }}
        >
          Personalizovane digitalne pozivnice — program, mapa i potvrda dolaska
          u jednom linku.
        </motion.p>

        <motion.div
          className="night-open__actions"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease, delay: 0.42 }}
        >
          <a className="sig-btn sig-btn--solid" href="#izdanja">
            Pogledaj izdanja
          </a>
          <Link className="sig-btn sig-btn--ghost" to="/katalog">
            Otvori katalog
          </Link>
        </motion.div>
      </div>

      <a className="night-open__scroll" href="#manifest" aria-label="Nastavi naniže">
        <span />
      </a>
    </section>
  );
}

export default NightOpen;
