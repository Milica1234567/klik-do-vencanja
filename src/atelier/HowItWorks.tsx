import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./HowItWorks.css";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: "01",
    title: "Izaberite dizajn",
    body: "Pregledajte našu kolekciju i odaberite stil pozivnice koji najbolje odgovara atmosferi vašeg venčanja.",
  },
  {
    num: "02",
    title: "Pošaljite detalje",
    body: "Podelite sa nama datum, lokacije, satnicu i fotografije. Mi pripremamo pozivnicu i usklađujemo svaki detalj.",
  },
  {
    num: "03",
    title: "Podelite jedan link",
    body: "Dobijate gotovu digitalnu pozivnicu spremnu za slanje svim gostima — uz jednostavno praćenje potvrda dolaska.",
  },
] as const;

function HowItWorks() {
  const rootRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".how-step", {
        opacity: 0,
        y: 28,
        stagger: 0.14,
        duration: 0.75,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".how-works__steps",
          start: "top 82%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      className="how-works"
      id="kako-funkcionise"
      ref={rootRef}
      aria-labelledby="how-works-title"
    >
      <div className="how-works__inner">
        <header className="how-works__head">
          <p className="pearl-eyebrow">Kako funkcioniše</p>
          <h2 id="how-works-title">
            Tri jednostavna koraka
            <em> do vaše pozivnice.</em>
          </h2>
        </header>

        <ol className="how-works__steps">
          {steps.map((step) => (
            <li className="how-step" key={step.num}>
              <span className="how-step__num">{step.num}</span>
              <div className="how-step__rule" aria-hidden="true" />
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowItWorks;
