import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import type { CSSProperties } from "react";
import { invitationTemplates } from "../../data/invitations";
import "./HowItWorksSection.css";

const DEMO_SLUGS = [
  "invitation-1",
  "invitation-2",
  "invitation-4",
  "invitation-5",
  "invitation-10",
];

const DEMO_INVITES = DEMO_SLUGS.map((slug) =>
  invitationTemplates.find((t) => t.slug === slug),
).filter((t): t is NonNullable<typeof t> => Boolean(t));

export interface HowItWorksHandle {
  triggerDemo: (id: string) => void;
}

const HowItWorksSection = forwardRef<HowItWorksHandle>(
  function HowItWorksSection(_props, ref) {
    const swRefs = useRef<(HTMLElement | null)[]>([]);
    const fldRefs = useRef<(HTMLSpanElement | null)[]>([]);
    const msgRef = useRef<HTMLDivElement>(null);
    const msg2Ref = useRef<HTMLDivElement>(null);
    const timersRef = useRef<number[]>([]);

    useEffect(() => {
      return () => {
        timersRef.current.forEach((id) => window.clearTimeout(id));
        timersRef.current = [];
      };
    }, []);

    useImperativeHandle(ref, () => ({
      triggerDemo(id: string) {
        const reduce = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

        if (id === "d1") {
          const is = swRefs.current.filter((x): x is HTMLElement => Boolean(x));
          if (!is.length) return;
          is[0].classList.add("on");
          if (reduce) {
            is.forEach((x) => x.classList.remove("on"));
            is[2]?.classList.add("on");
            return;
          }
          [1, 2, 3, 2].forEach((n, j) => {
            const tid = window.setTimeout(() => {
              is.forEach((x) => x.classList.remove("on"));
              is[n]?.classList.add("on");
            }, 500 + j * 650);
            timersRef.current.push(tid);
          });
        } else if (id === "d2") {
          const fs = fldRefs.current.filter(
            (x): x is HTMLSpanElement => Boolean(x),
          );
          let delay = 0;
          fs.forEach((s) => {
            const t = s.getAttribute("data-t") || "";
            if (reduce) {
              s.textContent = t;
              return;
            }
            for (let i = 1; i <= t.length; i++) {
              const tid = window.setTimeout(() => {
                s.textContent = t.slice(0, i);
              }, delay + i * 55);
              timersRef.current.push(tid);
            }
            delay += t.length * 55 + 350;
          });
        } else if (id === "d3") {
          const tid = window.setTimeout(() => {
            msgRef.current?.classList.add("in");
            msg2Ref.current?.classList.add("in");
          }, 300);
          timersRef.current.push(tid);
        }
      },
    }));

    return (
      <section className="how" id="kako">
        <div className="how__in">
          <h2 className="how__h r">
            Od izbora do slanja, <em>u tri koraka.</em>
          </h2>
          <div
            className="stk"
            style={{ "--i": 0, "--sb": "#EFD7CF" } as CSSProperties}
          >
            <div>
              <div className="no">1</div>
              <h3>
                Izaberite <em>dizajn.</em>
              </h3>
              <p>
                Otvorite pozivnice uživo i odaberite onu koja liči na vaše
                venčanje.
              </p>
            </div>
            <div className="demo" id="d1">
              <div className="sw">
                {DEMO_INVITES.map((inv, idx) => {
                  const src =
                    inv.media.type === "video"
                      ? inv.media.poster ?? inv.media.src
                      : inv.media.src;
                  return (
                    <i
                      key={inv.id}
                      style={{ "--c": inv.paperColor } as CSSProperties}
                      ref={(el) => {
                        swRefs.current[idx] = el;
                      }}
                    >
                      <img src={src} alt={inv.cardName ?? inv.title} loading="lazy" />
                      <b>{inv.cardName ?? inv.title}</b>
                    </i>
                  );
                })}
              </div>
            </div>
          </div>

          <div
            className="stk"
            style={{ "--i": 1, "--sb": "#DCD4C1" } as CSSProperties}
          >
            <div>
              <div className="no">2</div>
              <h3>
                Pošaljite <em>podatke.</em>
              </h3>
              <p>
                Imena, datum, mesto i program dana. Pozivnicu prilagođavamo
                vama.
              </p>
            </div>
            <div className="demo" id="d2">
              <div className="fld">
                <small>IMENA</small>
                <span
                  data-t="Sofija i Aleksandar"
                  ref={(el) => {
                    fldRefs.current[0] = el;
                  }}
                ></span>
              </div>
              <div className="fld">
                <small>DATUM</small>
                <span
                  data-t="18. jul 2027."
                  ref={(el) => {
                    fldRefs.current[1] = el;
                  }}
                ></span>
              </div>
              <div className="fld">
                <small>MESTO</small>
                <span
                  data-t="Vila Aleksandar, Beograd"
                  ref={(el) => {
                    fldRefs.current[2] = el;
                  }}
                ></span>
              </div>
            </div>
          </div>

          <div
            className="stk"
            style={{ "--i": 2, "--sb": "#C2C395" } as CSSProperties}
          >
            <div>
              <div className="no">3</div>
              <h3>
                Podelite <em>link.</em>
              </h3>
              <p>
                Gotovu pozivnicu šaljete gostima kao link, porukom ili preko
                društvenih mreža.
              </p>
            </div>
            <div className="demo" id="d3">
              <div className="msg" ref={msgRef}>
                <b>Sofija i Aleksandar vas pozivaju</b>
                Otvorite pozivnicu: <span>link do pozivnice</span>
              </div>
              <div className="msg2" ref={msg2Ref}>
                Isporučeno ✓
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
);

export default HowItWorksSection;
