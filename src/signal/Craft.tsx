import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Craft.css";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    title: "Razgovor",
    body: "Pišete nam o datumu, stilu i onome što je vama važno. Mi predlažemo pravac.",
  },
  {
    title: "Izbor dizajna",
    body: "Birate izdanje iz kolekcije ili krećemo od nule ako tražite potpuno unikatan pristup.",
  },
  {
    title: "Priprema sadržaja",
    body: "Unosimo imena, satnicu, lokacije, fotografije i sve detalje koje gosti treba da znaju.",
  },
  {
    title: "Pregled i dorade",
    body: "Šaljemo link za pregled. Usklađujemo ton, tekst i ritam dok ne bude tačno.",
  },
  {
    title: "Jedan link",
    body: "Dobijate finalni URL spreman za deljenje — WhatsApp, Instagram, email, SMS.",
  },
] as const;

function Craft() {
  const rootRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".craft__step", {
        opacity: 0,
        y: 36,
        stagger: 0.08,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".craft__spine",
          start: "top 75%",
        },
      });

      gsap.fromTo(
        ".craft__progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".craft__spine",
            start: "top 70%",
            end: "bottom 35%",
            scrub: true,
          },
        },
      );
    }, rootRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section className="craft" id="proces" ref={rootRef} aria-labelledby="craft-title">
      <div className="craft__inner">
        <header className="craft__head">
          <p className="sig-kicker">Proces</p>
          <h2 id="craft-title">
            Od ideje
            <em> do linka.</em>
          </h2>
          <p className="sig-lede">
            Pet koraka. Jasna komunikacija. Bez iznenađenja u poslednjem trenutku.
          </p>
        </header>

        <div className="craft__layout">
          <figure className="craft__visual">
            <img
              src="/brand/making.jpg"
              alt="Priprema digitalne pozivnice"
              width={900}
              height={1200}
              loading="lazy"
            />
          </figure>

          <ol className="craft__spine">
            <span className="craft__rail" aria-hidden="true">
              <span className="craft__progress" />
            </span>
            {steps.map((step, index) => (
              <li className="craft__step" key={step.title}>
                <span className="craft__dot" aria-hidden="true" />
                <span className="craft__n">0{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Craft;
