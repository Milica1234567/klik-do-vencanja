import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./MomentsChapter.css";

gsap.registerPlugin(ScrollTrigger);

const PANELS = [
  {
    title: "Za velike\ntrenutke.",
    src: "/carousel/invitation-1.jpg",
    label: "Venčanja",
  },
  {
    title: "Za male\ndetalje.",
    src: "/carousel/invitation-6.jpg",
    label: "Detalji i ritam dana",
  },
  {
    title: "Za vašu\npriču.",
    src: "/carousel/invitation-8.jpg",
    label: "Posebni događaji",
  },
] as const;

function MomentsChapter() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("moments--static");
      return;
    }

    const track = root.querySelector<HTMLElement>(".moments__track");
    if (!track) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })
        .to(track, { xPercent: 0, duration: 0.2 })
        .to(track, { xPercent: -33.333, duration: 0.25 })
        .to(track, { xPercent: -33.333, duration: 0.2 })
        .to(track, { xPercent: -66.666, duration: 0.25 })
        .to(track, { xPercent: -66.666, duration: 0.2 });

      root.querySelectorAll<HTMLElement>(".moments__panel img").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.05 },
          {
            scale: 1.12,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom bottom",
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
      className="moments"
      id="trenuci"
      ref={rootRef}
      aria-label="Za velike trenutke, za male detalje"
    >
      <div className="moments__pin">
        <div className="moments__track">
          {PANELS.map((panel) => (
            <article className="moments__panel" key={panel.title}>
              <img src={panel.src} alt="" draggable={false} />
              <div className="moments__veil" aria-hidden="true" />
              <div className="moments__text">
                <p className="moments__label">{panel.label}</p>
                <h2>
                  {panel.title.split("\n").map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h2>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MomentsChapter;
