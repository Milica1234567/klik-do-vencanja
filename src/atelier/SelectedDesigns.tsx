import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { invitationTemplates } from "../data/invitations";
import type { InvitationTemplate } from "../types/invitation";
import InvitationPreviewModal from "../components/InvitationShowcase/InvitationPreviewModal";
import "./SelectedDesigns.css";

gsap.registerPlugin(ScrollTrigger);

const featuredOrder = [
  "invitation-2",
  "invitation-1",
  "invitation-10",
  "invitation-4",
  "invitation-11",
  "invitation-7",
];

function SelectedDesigns() {
  const rootRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<InvitationTemplate | null>(null);
  const [showAll, setShowAll] = useState(false);
  const reduceMotion = useReducedMotion();

  const closeModal = useCallback(() => setSelected(null), []);

  const orderedTemplates = useMemo(() => {
    const featured = featuredOrder
      .map((id) => invitationTemplates.find((item) => item.id === id))
      .filter((item): item is InvitationTemplate => Boolean(item));

    const rest = invitationTemplates.filter(
      (item) => !featuredOrder.includes(item.id),
    );

    return showAll ? [...featured, ...rest] : featured;
  }, [showAll]);

  useEffect(() => {
    if (reduceMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".design-piece").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 36,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reduceMotion, showAll]);

  return (
    <section
      className="selected-designs"
      id="pozivnice"
      ref={rootRef}
      aria-labelledby="selected-designs-title"
    >
      <div className="selected-designs__inner">
        <header className="selected-designs__head">
          <div>
            <p className="pearl-eyebrow">Odabrani dizajni</p>
            <h2 id="selected-designs-title">
              Pozivnice koje možete
              <em> odmah otvoriti.</em>
            </h2>
          </div>
          <p className="selected-designs__lead">
            Svaki dizajn prilagođavamo vašoj priči, bojama i rasporedu dana.
            Kliknite bilo koji prikaz da ga istražite uživo.
          </p>
        </header>

        <div className="selected-designs__gallery">
          {orderedTemplates.map((template, index) => {
            const mediaSrc =
              template.media.type === "video"
                ? template.media.poster ?? template.media.src
                : template.media.src;
            const mediaAlt =
              template.media.type === "image"
                ? template.media.alt
                : template.title;
            const layoutClass =
              index % 6 === 0
                ? "design-piece--wide"
                : index % 6 === 1
                  ? "design-piece--tall"
                  : index % 6 === 2
                    ? "design-piece--offset"
                    : index % 6 === 3
                      ? "design-piece--feature"
                      : index % 6 === 4
                        ? "design-piece--compact"
                        : "design-piece--wide";

            return (
              <article
                className={`design-piece ${layoutClass}`}
                key={template.id}
              >
                <button
                  type="button"
                  className="design-piece__trigger"
                  onClick={() => setSelected(template)}
                  aria-label={`Otvori pregled pozivnice ${template.cardName ?? template.title}`}
                >
                  <div className="design-piece__frame">
                    <img
                      src={mediaSrc}
                      alt={mediaAlt}
                      width={720}
                      height={960}
                      loading="lazy"
                    />
                    <span className="design-piece__badge">Otvori uživo</span>
                  </div>

                  <div className="design-piece__meta">
                    <span className="design-piece__num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="design-piece__titles">
                      <h3>{template.cardName ?? template.title}</h3>
                      <p>{template.shortDescription}</p>
                    </div>
                  </div>
                </button>

                <div className="design-piece__links">
                  <button
                    type="button"
                    className="design-piece__link"
                    onClick={() => setSelected(template)}
                  >
                    Pregled uživo
                  </button>
                  <Link
                    className="design-piece__link"
                    to={`/pozivnice/${template.slug}`}
                  >
                    Detalji
                  </Link>
                  <Link
                    className="design-piece__link design-piece__link--strong"
                    to={`/poruci/${template.slug}`}
                  >
                    Poruči
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="selected-designs__footer">
          {!showAll ? (
            <button
              type="button"
              className="pearl-btn pearl-btn--outline"
              onClick={() => setShowAll(true)}
            >
              Prikaži svih {invitationTemplates.length} dizajna
            </button>
          ) : null}
          <Link className="pearl-btn pearl-btn--primary" to="/katalog">
            Istraži ceo katalog
          </Link>
        </div>
      </div>

      <InvitationPreviewModal template={selected} onClose={closeModal} />
    </section>
  );
}

export default SelectedDesigns;
