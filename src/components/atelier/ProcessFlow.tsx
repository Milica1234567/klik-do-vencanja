import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ProcessFlow.css";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    n: "01",
    title: "Razgovor",
    body: "Pišete nam o događaju, stilu i tome šta želite da gosti vide u pozivnici.",
  },
  {
    n: "02",
    title: "Izbor dizajna",
    body: "Birate stil iz kolekcije ili tražite izradu po meri.",
  },
  {
    n: "03",
    title: "Priprema sadržaja",
    body: "Šaljete imena, datum, mesto, fotografije i tekstove. Mi sve raspoređujemo.",
  },
  {
    n: "04",
    title: "Pregled i dorade",
    body: "Dobijate predpregled. Zajedno usklađujemo detalje pre slanja gostima.",
  },
  {
    n: "05",
    title: "Jedan link",
    body: "Delite link. Gosti potvrđuju dolazak, a odgovori ostaju na jednom mestu.",
  },
] as const;

function ProcessFlow() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      root.querySelectorAll(".process-flow__step").forEach((step) => {
        gsap.fromTo(
          step,
          { opacity: 0.25, y: 28 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: step,
              start: "top 88%",
              end: "top 52%",
              scrub: true,
            },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="process-flow"
      id="proces"
      ref={rootRef}
      aria-labelledby="process-title"
    >
      <div className="process-flow__layout">
        <header className="process-flow__lead">
          <p className="af-eyebrow">Proces</p>
          <h2 id="process-title">
            Kako naručujete
            <em> pozivnicu.</em>
          </h2>
          <p className="af-lead">
            Pet jasnih koraka — od prve poruke do linka koji šaljete gostima.
          </p>
        </header>

        <ol className="process-flow__steps">
          {STEPS.map((step) => (
            <li className="process-flow__step" key={step.n}>
              <span className="process-flow__n">{step.n}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default ProcessFlow;
