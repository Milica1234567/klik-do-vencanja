import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./LivingInvite.css";

gsap.registerPlugin(ScrollTrigger);

function LivingInvite() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("living--static");
      return;
    }

    const ctx = gsap.context(() => {
      const frame = root.querySelector(".living__frame");
      const copy = root.querySelector(".living__copy");

      gsap.set(frame, { scale: 0.92, y: 40 });
      gsap.set(copy, { y: 20, opacity: 0.35 });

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

      tl.to(frame, { scale: 1, y: 0, duration: 1.1 }, 0)
        .to(copy, { y: 0, opacity: 1, duration: 0.8 }, 0.15)
        .to({}, { duration: 1.4 }, 1.2);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="living"
      id="iskustvo"
      ref={rootRef}
      aria-labelledby="living-title"
    >
      <div className="living__pin">
        <div className="living__copy">
          <p className="af-eyebrow">Iskustvo gosta</p>
          <h2 id="living-title">
            Otvorite
            <em> pravu pozivnicu.</em>
          </h2>
          <p className="af-lead">
            Skrolujte unutar okvira ili otvorite pun primer — program, mapa i
            potvrda dolaska rade odmah.
          </p>
          <div className="living__actions">
            <Link className="af-btn" to="/p/invitation-2">
              Otvori pun primer
            </Link>
            <Link className="af-link" to="/katalog">
              Katalog
            </Link>
          </div>
        </div>

        <div className="living__frame">
          <iframe
            title="Primer digitalne pozivnice"
            src="/p/invitation-2?embed=1"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

export default LivingInvite;
