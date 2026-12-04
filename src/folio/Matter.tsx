import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Matter.css";

gsap.registerPlugin(ScrollTrigger);

const points = [
  {
    n: "01",
    title: "Sve na jednom mestu",
    body: "Program, lokacija, mapa, galerija i potvrda dolaska — gosti ne lutaju kroz poruke.",
  },
  {
    n: "02",
    title: "Laka komunikacija",
    body: "Jedan link za deljenje. Ažurirate detalj — svi odmah vide novo stanje.",
  },
  {
    n: "03",
    title: "RSVP bez stresa",
    body: "Potvrda dolaska u nekoliko dodira. Vi dobijate jasne odgovore na vreme.",
  },
  {
    n: "04",
    title: "Dizajn po vama",
    body: "Birate stil iz kolekcije ili idemo dublje u personalizaciju — ton, tipografija, detalji.",
  },
] as const;

function Matter() {
  const rootRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".matter__item").forEach((item, i) => {
        gsap.from(item, {
          y: 40,
          opacity: 0,
          duration: 0.7,
          delay: i * 0.05,
          ease: "power2.out",
          scrollTrigger: { trigger: item, start: "top 88%" },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section className="matter" aria-labelledby="matter-title" ref={rootRef}>
      <header className="matter__head">
        <p className="folio-kicker">Zašto digitalno</p>
        <h2 id="matter-title">
          Lepo je.
          <span> I korisno.</span>
        </h2>
      </header>

      <div className="matter__mosaic">
        {points.map((point, index) => (
          <article
            className={`matter__item matter__item--${index + 1}`}
            key={point.n}
          >
            <span className="matter__n" aria-hidden="true">
              {point.n}
            </span>
            <h3>{point.title}</h3>
            <p>{point.body}</p>
          </article>
        ))}

        <figure className="matter__photo">
          <img
            src="/brand/phone-light.jpg"
            alt="Digitalna pozivnica na telefonu"
            width={900}
            height={1100}
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
}

export default Matter;
