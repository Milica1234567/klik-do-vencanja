import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Pulse.css";

gsap.registerPlugin(ScrollTrigger);

const phrases = [
  { word: "Ne šaljete", soft: true },
  { word: "PDF.", soft: false },
  { word: "Šaljete", soft: true },
  { word: "iskustvo.", soft: false },
] as const;

function Pulse() {
  const rootRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduceMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".pulse__word");
      gsap.from(words, {
        yPercent: 110,
        opacity: 0,
        stagger: 0.08,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 70%",
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      className="pulse"
      ref={rootRef}
      aria-labelledby="pulse-title"
      onMouseLeave={() => setActive(0)}
    >
      <p className="folio-kicker pulse__kicker">Suština</p>
      <h2 id="pulse-title" className="pulse__title">
        {phrases.map((phrase, index) => (
          <button
            type="button"
            key={phrase.word}
            className={`pulse__word ${phrase.soft ? "is-soft" : "is-hard"} ${active === index ? "is-on" : ""}`}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
          >
            <span>{phrase.word}</span>
          </button>
        ))}
      </h2>
      <p className="pulse__note">
        Gosti otvaraju link i odmah imaju program, mapu i potvrdu dolaska —
        bez pretraživanja poruka i bez štampanja.
      </p>
    </section>
  );
}

export default Pulse;
