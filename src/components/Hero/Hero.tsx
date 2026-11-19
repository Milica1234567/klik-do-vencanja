import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Hero.css";

gsap.registerPlugin(ScrollTrigger);

const NAV = [
  { label: "Kolekcija", href: "#invitation-showcase" },
  { label: "Katalog", href: "/katalog" },
  { label: "Cene", href: "#cenovnik" },
  { label: "Kontakt", href: "#contacts-atelier" },
] as const;

function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("home-hero--static");
      return;
    }

    const ctx = gsap.context(() => {
      const surface = root.querySelector(".hero__surface");
      const rows = root.querySelectorAll(".hero__row");
      const rail = root.querySelector(".hero__rail");
      const veil = root.querySelector(".hero__veil");
      const hint = root.querySelector(".hero__hint");
      const mast = root.querySelector(".hero__mast");

      // Opening frame is already complete — scroll intensifies the product
      gsap.set(rail, { scaleY: 1, transformOrigin: "top center" });
      gsap.set(veil, { clipPath: "inset(100% 0 0 0)" });
      gsap.set(surface, { scale: 1, y: 0 });
      gsap.set(rows, { opacity: 1, y: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.65,
          invalidateOnRefresh: true,
        },
      });

      tl.to(hint, { opacity: 0, duration: 0.35 }, 0.2)
        .to(rows, { y: -6, duration: 1 }, 0.15)
        .to(surface, { scale: 1.06, y: -12, duration: 1.1 }, 0.2)
        .to(mast, { y: -22, opacity: 0.7, duration: 1.1 }, 0.2)
        .to(rail, { scaleY: 1.08, duration: 1.1 }, 0.2);

      // Bridge into next chapter
      tl.to(veil, { clipPath: "inset(0% 0 0 0)", duration: 0.95 }, 1.5)
        .to(surface, { y: -48, duration: 0.95 }, 1.5);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="home-hero" id="home-hero" ref={rootRef} aria-labelledby="hero-title">
      <div className="hero__pin">
        <div className="hero__atmosphere" aria-hidden="true" />

        <header className="hero__nav">
          <Link className="hero__nav-brand" to="/">
            Klik do venčanja
          </Link>
          <nav aria-label="Glavna navigacija">
            {NAV.map((item) =>
              item.href.startsWith("/") ? (
                <Link key={item.label} to={item.href}>
                  {item.label}
                </Link>
              ) : (
                <a key={item.label} href={item.href}>
                  {item.label}
                </a>
              ),
            )}
          </nav>
        </header>

        <div className="hero__compose">
          <div className="hero__mast">
            <p className="af-eyebrow">Digitalni studio</p>
            <p className="hero__brand" aria-hidden="true">
              Klik do venčanja
            </p>
            <h1 id="hero-title">
              Jedan link.
              <em> Cela proslava.</em>
            </h1>
            <p className="hero__lead">
              Dizajniramo interaktivne digitalne pozivnice — program, mapa i
              potvrda dolaska u jednom iskustvu.
            </p>
            <div className="hero__actions">
              <a className="af-btn" href="#invitation-showcase">
                Pogledaj kolekciju
              </a>
              <a className="af-link" href="#studio">
                Kako funkcioniše
              </a>
            </div>
          </div>

          <div className="hero__product" aria-hidden="true">
            <div className="hero__rail" />
            <article className="hero__surface">
              <header className="hero__surface-head">
                <span>klikdovencanja.rs</span>
                <strong>uživo</strong>
              </header>
              <div className="hero__surface-body">
                <p className="hero__surface-kicker">Pozivaju vas</p>
                <h2>
                  Teodora
                  <span>&</span>
                  Lazar
                </h2>
                <p className="hero__surface-meta">17. oktobar 2026 · Trebinje</p>

                <div className="hero__row hero__row--details">
                  <span>Detalji</span>
                  <strong>Ceremonija · 17:00</strong>
                </div>
                <div className="hero__row hero__row--map">
                  <span>Lokacija</span>
                  <strong>Otvorena mapa</strong>
                </div>
                <div className="hero__row hero__row--program">
                  <span>Program</span>
                  <strong>Doček · Večera · Igraanka</strong>
                </div>
                <div className="hero__row hero__row--rsvp">
                  <span>RSVP</span>
                  <strong>Potvrdi dolazak</strong>
                </div>
              </div>
            </article>
          </div>
        </div>

        <p className="hero__hint">Skrolujte</p>
        <div className="hero__veil" />
      </div>
    </section>
  );
}

export default Hero;
