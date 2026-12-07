import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { invitationTemplates } from "../data/invitations";
import type { InvitationTemplate } from "../types/invitation";
import InvitationPreviewModal from "../components/InvitationShowcase/InvitationPreviewModal";
import "./Editions.css";

gsap.registerPlugin(ScrollTrigger);

function Editions() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<InvitationTemplate | null>(null);
  const reduceMotion = useReducedMotion();

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (reduceMotion || !sectionRef.current || !trackRef.current) return;
    if (window.matchMedia("(max-width: 860px)").matches) return;

    const section = sectionRef.current;
    const track = trackRef.current;

    const ctx = gsap.context(() => {
      const getScroll = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -getScroll(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScroll()}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    }, section);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      className="editions"
      id="izdanja"
      ref={sectionRef}
      aria-labelledby="editions-title"
    >
      <div className="editions__intro">
        <p className="sig-kicker">Kolekcija</p>
        <div className="editions__intro-row">
          <h2 id="editions-title">
            Jedanaest živih
            <em> izdanja.</em>
          </h2>
          <p className="editions__hint">
            Prevucite kroz kolekciju. Kliknite bilo koje izdanje da ga otvorite
            uživo.
          </p>
        </div>
      </div>

      <div className="editions__viewport">
        <div className="editions__track" ref={trackRef}>
          {invitationTemplates.map((template, index) => {
            const n = String(index + 1).padStart(2, "0");
            return (
              <article className="editions__card" key={template.id}>
                <button
                  type="button"
                  className="editions__hit"
                  onClick={() => setActive(template)}
                  aria-label={`Otvori pregled: ${template.cardName ?? template.title}`}
                >
                  <span className="editions__num">{n}</span>
                  <span className="editions__media">
                    <img
                      src={
                        template.media.type === "video"
                          ? template.media.poster ?? template.media.src
                          : template.media.src
                      }
                      alt={
                        template.media.type === "image"
                          ? template.media.alt
                          : template.title
                      }
                      width={480}
                      height={680}
                      loading="lazy"
                    />
                  </span>
                  <span className="editions__meta">
                    <span className="editions__name">
                      {template.cardName ?? template.title}
                    </span>
                    <span className="editions__couple">{template.title}</span>
                  </span>
                </button>
                <p className="editions__desc">{template.shortDescription}</p>
                <div className="editions__links">
                  <button type="button" onClick={() => setActive(template)}>
                    Pregled
                  </button>
                  <Link to={`/pozivnice/${template.slug}`}>Detalji</Link>
                  <Link to={`/poruci/${template.slug}`}>Poruči</Link>
                </div>
              </article>
            );
          })}

          <aside className="editions__end" aria-label="Katalog">
            <p>Još više u katalogu — sva izdanja u jednom pregledu.</p>
            <Link className="sig-btn sig-btn--solid" to="/katalog">
              Otvori katalog
            </Link>
          </aside>
        </div>
      </div>

      <InvitationPreviewModal template={active} onClose={close} />
    </section>
  );
}

export default Editions;
