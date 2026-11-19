import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./MoodsStory.css";

gsap.registerPlugin(ScrollTrigger);

const MOODS = [
  {
    label: "01 — Romantično",
    src: "/carousel/invitation-2.jpg",
    name: "Koverta",
  },
  {
    label: "02 — Moderno",
    src: "/carousel/invitation-4.jpg",
    name: "Biser",
  },
  {
    label: "03 — Cvetno",
    src: "/carousel/invitation-5.jpg",
    name: "Soft Floral",
  },
] as const;

function MoodsStory() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("moods--static");
      return;
    }

    const invite = root.querySelector<HTMLElement>(".moods__invite");
    const faces = root.querySelectorAll<HTMLElement>(".moods__face");
    const counter = root.querySelector<HTMLElement>(".moods__counter");
    const caption = root.querySelector<HTMLElement>(".moods__caption");

    if (!invite || !counter || !caption || faces.length < 3) return;

    let moodIndex = 0;

    const applyMood = (index: number) => {
      moodIndex = index;
      faces.forEach((face, i) => {
        face.style.opacity = i === index ? "1" : "0";
      });
      counter.textContent = MOODS[index].label;
      caption.textContent = MOODS[index].name;
    };

    applyMood(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.55,
        onUpdate: (self) => {
          const p = self.progress;
          const sway = Math.sin(p * Math.PI * 2);
          gsap.set(invite, {
            x: sway * 78,
            rotateY: sway * 18,
            rotate: p * 12 - 6,
            scale: 1 + p * 0.12,
          });

          const next =
            p < 0.28 ? 0 : p < 0.36 ? -1 : p < 0.62 ? 1 : p < 0.7 ? -1 : 2;

          if (next === -1) {
            invite.style.filter = "brightness(0.92)";
          } else {
            invite.style.filter = "none";
            if (next !== moodIndex) applyMood(next);
          }
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="moods" id="prica" ref={rootRef} aria-labelledby="moods-title">
      <div className="moods__pin">
        <header className="moods__header">
          <div>
            <p className="af-eyebrow">Stilovi</p>
            <h2 id="moods-title">
              Jedna priča.
              <em> Tri raspoloženja.</em>
            </h2>
          </div>
          <p className="moods__aside">
            Skrolujte — prave pozivnice iz naše kolekcije menjaju karakter.
          </p>
        </header>

        <div className="moods__stage">
          <div className="moods__invite">
            {MOODS.map((mood, index) => (
              <img
                key={mood.src}
                className="moods__face"
                src={mood.src}
                alt={mood.name}
                draggable={false}
                style={{ opacity: index === 0 ? 1 : 0 }}
              />
            ))}
          </div>
        </div>

        <div className="moods__meta">
          <p className="moods__counter">01 — Romantično</p>
          <p className="moods__caption">Koverta</p>
        </div>
      </div>
    </section>
  );
}

export default MoodsStory;
