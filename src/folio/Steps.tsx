import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Steps.css";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    title: "Razgovor",
    body: "Pišete nam o datumu, stilu i onome što je vama važno.",
  },
  {
    title: "Izbor dizajna",
    body: "Birate izdanje iz kolekcije ili krećemo od nule.",
  },
  {
    title: "Priprema",
    body: "Unosimo sadržaj, fotografije, satnicu i sve detalje za goste.",
  },
  {
    title: "Pregled",
    body: "Šaljemo link. Doradjujemo dok ne bude tačno po vama.",
  },
  {
    title: "Jedan link",
    body: "Dobijate finalni URL spreman za deljenje — i to je to.",
  },
] as const;

function Steps() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !sectionRef.current || !trackRef.current) return;
    if (window.matchMedia("(max-width: 800px)").matches) return;

    const section = sectionRef.current;
    const track = trackRef.current;

    const ctx = gsap.context(() => {
      const getScroll = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

      gsap.to(track, {
        x: () => -getScroll(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScroll()}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section className="steps" id="proces" ref={sectionRef} aria-labelledby="steps-title">
      <div className="steps__top">
        <p className="folio-kicker">Proces</p>
        <h2 id="steps-title">
          Od ideje
          <em> do linka.</em>
        </h2>
      </div>

      <div className="steps__viewport">
        <div className="steps__track" ref={trackRef}>
          {steps.map((step, index) => (
            <article className="steps__card" key={step.title}>
              <span className="steps__index">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Steps;
