import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Manifest.css";

gsap.registerPlugin(ScrollTrigger);

const lines = [
  {
    num: "01",
    title: "Ne šaljete fajl.",
    body: "Šaljete iskustvo — pozivnicu koja živi na telefonu gosta, od prvog dodira do potvrde dolaska.",
  },
  {
    num: "02",
    title: "Jedan link.",
    body: "Program, mapa, galerija, odbrojavanje i RSVP na jednom mestu. Bez štampanja, bez gubitka informacija.",
  },
  {
    num: "03",
    title: "Vaš ritam.",
    body: "Svako izdanje kroji se prema vašem događaju — ton, tipografija, detalji i tempo otvaranja.",
  },
] as const;

function Manifest() {
  const rootRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".manifest__row").forEach((row) => {
        gsap.from(row, {
          opacity: 0,
          y: 48,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 82%",
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section className="manifest" id="manifest" ref={rootRef} aria-labelledby="manifest-title">
      <div className="manifest__inner">
        <header className="manifest__head">
          <p className="sig-kicker">Šta radimo</p>
          <h2 id="manifest-title">
            Digitalna pozivnica
            <em> kao događaj.</em>
          </h2>
        </header>

        <ol className="manifest__list">
          {lines.map((line) => (
            <li className="manifest__row" key={line.num}>
              <span className="manifest__num" aria-hidden="true">
                {line.num}
              </span>
              <div className="manifest__copy">
                <h3>{line.title}</h3>
                <p>{line.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <figure className="manifest__figure">
          <img
            src="/brand/phone-hand.jpg"
            alt="Digitalna pozivnica na telefonu u ruci"
            width={1200}
            height={1500}
            loading="lazy"
          />
          <figcaption>
            Otvara se u sekundi.
            <span> Ostaje sa gostom do dana događaja.</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default Manifest;
