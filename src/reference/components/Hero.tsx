import { useEffect, useRef } from "react";
import "./Hero.css";

function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const hcRef = useRef<HTMLDivElement>(null);
  const ghRef = useRef<HTMLDivElement>(null);
  const l1Ref = useRef<HTMLSpanElement>(null);
  const l2Ref = useRef<HTMLSpanElement>(null);
  const l3Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const hc = hcRef.current;
    const gh = ghRef.current;
    const l1 = l1Ref.current;
    const l2 = l2Ref.current;
    const l3 = l3Ref.current;
    if (!hero || !hc || !gh || !l1 || !l2 || !l3) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fbs = Array.from(hero.querySelectorAll<HTMLElement>(".fb"));
    let mx = 0;
    let my = 0;

    const onTimer = window.setTimeout(() => {
      hero.classList.add("on");
    }, 150);

    let layoutH = window.innerHeight;

    const heroDraw = () => {
      const mobile = window.innerWidth < 900;
      const viewH = mobile ? layoutH : window.innerHeight;
      const y = Math.min(window.scrollY, viewH * 1.2);
      const p = y / viewH;
      document.body.classList.toggle("onhero", window.scrollY < viewH * 0.85);
      if (reduce) return;
      l1.style.transform = `translateX(${-p * 14}vw)`;
      l2.style.transform =
        window.innerWidth > 899
          ? `translateX(${5 + p * 16}vw)`
          : `translateX(${p * 16}vw)`;
      l3.style.transform = `translateX(${-p * 8}vw)`;
      hc.style.opacity = String(1 - p * 1.15);
      gh.style.transform = `translateX(${-p * 38}vw)`;
      fbs.forEach((f) => {
        const k = Number(f.dataset.k || 0);
        f.style.transform = `translate(${mx * k}px,${my * k - y * k * 0.012 * 8}px)`;
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * -1;
      my = (e.clientY / window.innerHeight - 0.5) * -1;
      heroDraw();
    };

    const onResize = () => {
      if (window.innerWidth >= 900 || Math.abs(window.innerHeight - layoutH) > 80) {
        layoutH = window.innerHeight;
      }
      heroDraw();
    };

    window.addEventListener("scroll", heroDraw, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    heroDraw();

    if (!reduce) {
      hero.addEventListener("pointermove", onPointerMove);
    }

    return () => {
      window.clearTimeout(onTimer);
      window.removeEventListener("scroll", heroDraw);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      if (!reduce) {
        hero.removeEventListener("pointermove", onPointerMove);
      }
      document.body.classList.remove("onhero");
    };
  }, []);

  return (
    <>
      <header id="top"></header>
      <section className="hero" id="hero" ref={heroRef}>
        <div className="gl gl1"></div>
        <div className="gl gl2"></div>
        <div className="hero__c" id="hc" ref={hcRef}>
          <p className="hero__eye">Klik do venčanja · Digitalne pozivnice</p>
          <h1>
            <span className="ln l1" ref={l1Ref}>
              <i>Lepe vesti</i>
            </span>
            <span className="ln l2" ref={l2Ref}>
              <i>zaslužuju</i>
            </span>
            <span className="ln l3" ref={l3Ref}>
              <i>
                poseban poziv.
                <svg
                  className="ul"
                  viewBox="0 0 600 24"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M4 15 C 120 4, 240 21, 360 10 S 540 7, 596 13" />
                </svg>
              </i>
            </span>
          </h1>
          <div className="hero__lower">
            <p className="hero__sub">
              <span>
                Vaša ljubav. Vaši ljudi.
                <br />
                Jedan link koji ih okuplja.
              </span>
            </p>
            <a className="btn" href="#pozivnice">
              Pronađite svoju pozivnicu
            </a>
          </div>
        </div>
        <div className="ghost" id="gh" ref={ghRef} aria-hidden="true">
          <div className="gt">
            <span>za svaku lepu vest</span>
            <span>za svaku lepu vest</span>
            <span>za svaku lepu vest</span>
            <span>za svaku lepu vest</span>
          </div>
        </div>
        <div className="hero__foot">
          <a href="#prica">
            <b></b>Priča se nastavlja
          </a>
          <span>Pozivnice sa vašim potpisom</span>
        </div>
      </section>
    </>
  );
}

export default Hero;
