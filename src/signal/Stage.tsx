import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Stage.css";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    title: "Otvaranje",
    body: "Gost ulazi u atmosferu vašeg dana — ne u PDF, već u pažljivo režirano iskustvo.",
  },
  {
    title: "Program i mesto",
    body: "Satnica, lokacija i mapa ostaju pri ruci. Nema pretraživanja poruka u grupi.",
  },
  {
    title: "Potvrda dolaska",
    body: "RSVP u nekoliko dodira. Vi dobijate jasne odgovore, gosti dobijaju mir.",
  },
] as const;

function Stage() {
  const rootRef = useRef<HTMLElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".stage__phone", {
        scale: 0.92,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 70%",
          end: "top 20%",
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".stage__chapter").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          x: -28,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section className="stage" id="iskustvo" ref={rootRef} aria-labelledby="stage-title">
      <div className="stage__inner">
        <header className="stage__head">
          <p className="sig-kicker">Živa pozivnica</p>
          <h2 id="stage-title">
            Otvorite pravo
            <em> izdanje.</em>
          </h2>
          <p className="sig-lede stage__lede">
            Ovo nije mockup. Unutra je stvarna digitalna pozivnica — ista vrsta
            iskustva koju šaljete gostima.
          </p>
        </header>

        <div className="stage__grid">
          <div className="stage__rail">
            {chapters.map((chapter, i) => (
              <article className="stage__chapter" key={chapter.title}>
                <span className="stage__index">0{i + 1}</span>
                <h3>{chapter.title}</h3>
                <p>{chapter.body}</p>
              </article>
            ))}

            <div className="stage__actions">
              <Link className="sig-btn sig-btn--solid" to="/p/invitation-2">
                Otvori pun primer
              </Link>
              <Link className="sig-btn sig-btn--ghost" to="/katalog">
                Sve u katalogu
              </Link>
            </div>
          </div>

          <div className="stage__device" ref={phoneRef}>
            <div className="stage__phone">
              <div className="stage__bezel">
                <iframe
                  className="stage__live"
                  src="/p/invitation-2?embed=1"
                  title="Primer digitalne pozivnice — Koverta"
                  loading="lazy"
                />
              </div>
            </div>
            <p className="stage__caption">Izdanje 02 · Teodora i Stefan</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stage;
