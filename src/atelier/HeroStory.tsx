import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PhoneShowcase, { type StoryChapter } from "./PhoneShowcase";
import "./HeroStory.css";

gsap.registerPlugin(ScrollTrigger);

const storyBeats = [
  {
    chapter: 1 as StoryChapter,
    num: "01",
    eyebrow: "Detalji venčanja",
    title: "Ceo dan, složen u mirnom ritmu.",
    body: "Satnica ceremonije, prijem, večera i dres kod nalaze se na jednom mestu. Gosti ne traže poruke po telefonu — sve je jasno već pri prvom otvaranju.",
    note: "Program dana · Odbrojavanje · Galerija fotografija",
    align: "right" as const,
  },
  {
    chapter: 2 as StoryChapter,
    num: "02",
    eyebrow: "Lokacija",
    title: "Jedan dodir do tačne adrese.",
    body: "Ugrađena navigacija vodi goste direktno do crkve, matičara i restorana. Možete dodati i preporuke za smeštaj, parking ili prevoz.",
    note: "Google mape · Preporuke za smeštaj · Uputstva za goste",
    align: "left" as const,
  },
  {
    chapter: 3 as StoryChapter,
    num: "03",
    eyebrow: "Potvrda dolaska",
    title: "RSVP bez poziva i papira.",
    body: "Gosti potvrđuju dolazak, broj osoba i posebne napomene za nekoliko sekundi. Vi dobijate uredan spisak odgovora u realnom vremenu.",
    note: "Interaktivna RSVP forma · Pregled gostiju u tabeli",
    align: "right" as const,
  },
] as const;

const mobileTabs: { chapter: StoryChapter; label: string }[] = [
  { chapter: 0, label: "Naslovna" },
  { chapter: 1, label: "Detalji" },
  { chapter: 2, label: "Lokacija" },
  { chapter: 3, label: "RSVP" },
];

function HeroStory() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const phoneRigRef = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState<StoryChapter>(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !wrapRef.current || !phoneRigRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 961px)", () => {
      const rig = phoneRigRef.current!;

      // Initial hero pose: dominant on right, subtle tilt
      gsap.set(rig, {
        xPercent: 52,
        yPercent: 0,
        scale: 1.03,
        rotate: -3.5,
        rotateY: -8,
      });

      // Beat 0 -> 1: glide to left side with opposing gentle tilt
      gsap.to(rig, {
        xPercent: -56,
        yPercent: 2,
        scale: 0.96,
        rotate: 3.2,
        rotateY: 7,
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
          trigger: "#story-beat-1",
          start: "top 88%",
          end: "center 52%",
          scrub: 0.7,
        },
      });

      // Beat 1 -> 2: glide across to right side
      gsap.to(rig, {
        xPercent: 56,
        yPercent: -2,
        scale: 0.99,
        rotate: -2.8,
        rotateY: -6,
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
          trigger: "#story-beat-2",
          start: "top 88%",
          end: "center 52%",
          scrub: 0.7,
        },
      });

      // Beat 2 -> 3: glide to left for RSVP climax
      gsap.to(rig, {
        xPercent: -54,
        yPercent: 0,
        scale: 1.02,
        rotate: 1.8,
        rotateY: 4,
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
          trigger: "#story-beat-3",
          start: "top 88%",
          end: "center 52%",
          scrub: 0.7,
        },
      });

      // Screen content chapter triggers
      const triggers: { selector: string; ch: StoryChapter }[] = [
        { selector: "#pocetak", ch: 0 },
        { selector: "#story-beat-1", ch: 1 },
        { selector: "#story-beat-2", ch: 2 },
        { selector: "#story-beat-3", ch: 3 },
      ];

      triggers.forEach(({ selector, ch }) => {
        ScrollTrigger.create({
          trigger: selector,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => setChapter(ch),
          onEnterBack: () => setChapter(ch),
        });
      });

      // Subtle reveal for story copy blocks
      gsap.utils.toArray<HTMLElement>(".story-beat__content").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 34,
          duration: 0.85,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
        });
      });
    });

    return () => mm.revert();
  }, [reduceMotion]);

  return (
    <div className="hero-story" ref={wrapRef}>
      {/* Sticky phone choreography layer (desktop) */}
      <div className="hero-story__sticky-layer" aria-hidden="false">
        <div className="hero-story__sticky-frame">
          <div className="hero-story__phone-rig" ref={phoneRigRef}>
            <PhoneShowcase chapter={chapter} />
          </div>
        </div>
      </div>

      {/* SECTION 1: HERO */}
      <section className="pearl-hero" id="pocetak" aria-labelledby="pearl-hero-title">
        <div className="pearl-hero__inner">
          <div className="pearl-hero__copy">
            <p className="pearl-eyebrow">Digitalne pozivnice za venčanje</p>
            <h1 id="pearl-hero-title">
              Vaš dan počinje
              <em> jednim klikom.</em>
            </h1>
            <p className="pearl-hero__lead">
              Dizajniramo personalizovane digitalne pozivnice u kojima su
              program dana, lokacija i potvrda dolaska povezani u jedno
              elegantno iskustvo na telefonu svakog gosta.
            </p>
            <div className="pearl-hero__actions">
              <a className="pearl-btn pearl-btn--primary" href="#pozivnice">
                Pogledaj pozivnice
              </a>
              <Link className="pearl-btn pearl-btn--outline" to="/katalog">
                Otvori katalog
              </Link>
            </div>
            <p className="pearl-hero__meta">
              Skrolujte naniže da istražite unutrašnjost pozivnice ↓
            </p>
          </div>

          {/* Mobile-only interactive phone showcase */}
          <div className="pearl-hero__mobile-stage">
            <PhoneShowcase chapter={chapter} />
            <div className="pearl-hero__mobile-tabs" role="tablist" aria-label="Ekrani pozivnice">
              {mobileTabs.map((tab) => (
                <button
                  key={tab.chapter}
                  type="button"
                  role="tab"
                  aria-selected={chapter === tab.chapter}
                  className={chapter === tab.chapter ? "is-active" : ""}
                  onClick={() => setChapter(tab.chapter)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: VISUAL STORY */}
      <section className="pearl-story" id="prica" aria-label="Vizuelna priča o pozivnici">
        {storyBeats.map((beat) => (
          <div
            key={beat.num}
            id={`story-beat-${beat.chapter}`}
            className={`story-beat story-beat--${beat.align}`}
          >
            <div className="story-beat__inner">
              <article className="story-beat__content">
                <span className="story-beat__num">{beat.num}</span>
                <p className="pearl-eyebrow">{beat.eyebrow}</p>
                <h2>{beat.title}</h2>
                <p className="story-beat__body">{beat.body}</p>
                <p className="story-beat__note">{beat.note}</p>
                {beat.chapter === 3 ? (
                  <div className="story-beat__cta">
                    <Link className="pearl-btn pearl-btn--outline" to="/p/invitation-2">
                      Isprobaj punu pozivnicu
                    </Link>
                  </div>
                ) : null}
              </article>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default HeroStory;
