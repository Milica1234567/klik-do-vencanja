import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import Reveal from "../components/motion/Reveal";
import { invitationTemplates } from "../data/invitations";
import "./CatalogPage.css";

const LEAD_PART_1 = "Vaša priča, ";
const LEAD_PART_2 = "u jednom linku.";
const LEAD_FULL = LEAD_PART_1 + LEAD_PART_2;

const catalogOrder = [
  { slug: "invitation-11", name: "Rubin" },
  { slug: "invitation-1", name: "Aurelia" },
  { slug: "invitation-7", name: "Akvarel" },
  { slug: "invitation-2", name: "Velvet" },
  { slug: "invitation-8", name: "Monogram" },
  { slug: "invitation-3", name: "Amalfi" },
  { slug: "invitation-9", name: "Ivory" },
  { slug: "invitation-4", name: "Perla" },
  { slug: "invitation-10", name: "Serena" },
  { slug: "invitation-5", name: "Flora" },
  { slug: "invitation-6", name: "Rosé" },
] as const;

const PHONE_DESIGN_W = 390;
const PHONE_DESIGN_H = Math.round(PHONE_DESIGN_W * (19.5 / 9));

function CatalogPage() {
  const { slug } = useParams<{ slug?: string }>();
  const navigate = useNavigate();
  const screenRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const screen = screenRef.current;
    const viewport = viewportRef.current;
    if (!screen || !viewport) return;

    viewport.style.width = `${PHONE_DESIGN_W}px`;
    viewport.style.height = `${PHONE_DESIGN_H}px`;

    let raf = 0;
    let lastW = 0;
    let locked = false;

    const isMobileCatalog = () =>
      window.matchMedia("(max-width: 980px)").matches;

    const apply = (force = false) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const w = screen.clientWidth;
        if (!w) return;
        if (!force && locked) return;
        if (!force && Math.abs(w - lastW) < 2) return;
        lastW = w;
        viewport.style.transform = `scale(${w / PHONE_DESIGN_W})`;
        // On phones, lock after first paint — scroll/URL-bar must not rescale.
        if (isMobileCatalog()) locked = true;
      });
    };

    apply(true);

    const onResize = () => apply(false);
    const onOrientation = () => {
      locked = false;
      apply(true);
    };

    const ro = new ResizeObserver(onResize);
    if (!isMobileCatalog()) {
      ro.observe(screen);
      window.addEventListener("resize", onResize);
    }
    window.addEventListener("orientationchange", onOrientation);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onOrientation);
    };
  }, [slug]);
  const [typedCount, setTypedCount] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? LEAD_FULL.length
      : 0,
  );

  useEffect(() => {
    if (typedCount >= LEAD_FULL.length) return;
    const timer = window.setTimeout(() => {
      setTypedCount((c) => c + 1);
    }, 52);
    return () => window.clearTimeout(timer);
  }, [typedCount]);

  const part1 = LEAD_PART_1.slice(0, typedCount);
  const part2 =
    typedCount > LEAD_PART_1.length
      ? LEAD_PART_2.slice(0, typedCount - LEAD_PART_1.length)
      : "";
  const isTyping = typedCount < LEAD_FULL.length;

  const entries = useMemo(
    () =>
      catalogOrder.map((item) => ({
        name: item.name,
        template: invitationTemplates.find((template) => template.slug === item.slug)!,
      })),
    [],
  );

  const selectedIndex = Math.max(
    0,
    entries.findIndex((entry) => entry.template.slug === slug),
  );
  const selected = entries[selectedIndex] ?? entries[0];

  const open = (index: number) => {
    const next = entries[index];
    if (!next) return;
    navigate(`/katalog/${next.template.slug}`);
  };

  return (
    <>
      <Header variant="page" />
      <main className="catalog">
        <div className="catalog__head">
          <p className="catalog__lead" aria-label={LEAD_FULL}>
            <span>{part1}</span>
            <em>{part2}</em>
            {isTyping ? <span className="catalog__cursor" aria-hidden="true" /> : null}
          </p>
        </div>

        <div className="catalog__stage">
          <button
            type="button"
            className="catalog__arrow catalog__arrow--prev"
            aria-label="Prethodna pozivnica"
            onClick={() => open((selectedIndex - 1 + entries.length) % entries.length)}
          >
            ‹
          </button>

          <div className="catalog-phone">
            <div className="catalog-phone__screen" ref={screenRef}>
              <div
                className="catalog-phone__viewport"
                ref={viewportRef}
                style={{
                  width: PHONE_DESIGN_W,
                  height: PHONE_DESIGN_H,
                  transform: "scale(0.54)",
                }}
              >
                <iframe
                  key={selected.template.previewPath}
                  src={`${selected.template.previewPath}?embed=1`}
                  title={selected.name}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            className="catalog__arrow catalog__arrow--next"
            aria-label="Sledeća pozivnica"
            onClick={() => open((selectedIndex + 1) % entries.length)}
          >
            ›
          </button>
        </div>

        <Reveal as="div" kind="up" className="catalog__list-wrap">
        <ol className="catalog__list" aria-label="Pozivnice">
          {entries.map((entry, index) => {
            const active = index === selectedIndex;
            return (
              <li key={entry.template.id}>
                <button
                  type="button"
                  className={active ? "is-on" : ""}
                  aria-current={active ? "true" : undefined}
                  onClick={() => open(index)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {entry.name}
                </button>
              </li>
            );
          })}
        </ol>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}

export default CatalogPage;
