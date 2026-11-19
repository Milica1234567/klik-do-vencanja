import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./StudioIntro.css";

gsap.registerPlugin(ScrollTrigger);

function StudioIntro() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("studio-intro--static");
      return;
    }

    const ctx = gsap.context(() => {
      const before = root.querySelector(".studio-intro__before");
      const after = root.querySelector(".studio-intro__after");
      const line = root.querySelector(".studio-intro__divide");
      const labelBefore = root.querySelector(".studio-intro__label--before");
      const labelAfter = root.querySelector(".studio-intro__label--after");

      gsap.set(after, { clipPath: "inset(0 100% 0 0)" });
      gsap.set(labelAfter, { opacity: 0.25 });
      gsap.set(line, { xPercent: -50 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });

      // Static PDF yields to living digital experience
      tl.to(after, { clipPath: "inset(0 0% 0 0)", duration: 1.6 }, 0.15)
        .to(line, { xPercent: 50, duration: 1.6 }, 0.15)
        .to(labelBefore, { opacity: 0.25, duration: 0.8 }, 0.4)
        .to(labelAfter, { opacity: 1, duration: 0.8 }, 0.7)
        .to(before, { opacity: 0.35, duration: 1 }, 0.5)
        .to({}, { duration: 0.7 }, 1.9);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="studio-intro"
      id="studio"
      ref={rootRef}
      aria-labelledby="studio-intro-title"
    >
      <div className="studio-intro__pin">
        <div className="studio-intro__copy">
          <p className="af-eyebrow">Zašto digitalno</p>
          <h2 id="studio-intro-title">
            Digitalna pozivnica
            <em> umesto PDF-a.</em>
          </h2>
          <p className="af-lead">
            Statičan fajl postaje živo iskustvo: detalji, lokacija, program i
            potvrda dolaska — u jednom linku koji gosti uvek mogu da otvore.
          </p>
        </div>

        <div className="studio-intro__compare" aria-hidden="true">
          <div className="studio-intro__before">
            <p className="studio-intro__label studio-intro__label--before">PDF</p>
            <article className="studio-intro__sheet studio-intro__sheet--flat">
              <p>pozivnica.pdf</p>
              <h3>
                Teodora
                <span>&</span>
                Lazar
              </h3>
              <p>17. 10. 2026.</p>
              <p>Jedna stranica. Bez odgovora.</p>
            </article>
          </div>

          <div className="studio-intro__divide" />

          <div className="studio-intro__after">
            <p className="studio-intro__label studio-intro__label--after">Link</p>
            <article className="studio-intro__sheet studio-intro__sheet--live">
              <header>
                <span>klikdovencanja.rs/teodora-lazar</span>
              </header>
              <h3>
                Teodora
                <span>&</span>
                Lazar
              </h3>
              <ul>
                <li>
                  <em>Detalji</em> Ceremonija 17:00
                </li>
                <li>
                  <em>Mapa</em> Navigacija
                </li>
                <li>
                  <em>Program</em> Raspored dana
                </li>
                <li>
                  <em>RSVP</em> Potvrdi dolazak
                </li>
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StudioIntro;
