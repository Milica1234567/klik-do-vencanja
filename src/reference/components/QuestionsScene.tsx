import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { BD } from "../data/themes";
import "./QuestionsScene.css";

function cl(v: number, a?: number, b?: number) {
  return Math.min(b == null ? 1 : b, Math.max(a == null ? 0 : a, v));
}

function io(u: number) {
  return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
}

function po(u: number) {
  return 1 - (1 - u) * (1 - u);
}

function lerp(a: number, b: number, u: number) {
  return a + (b - a) * u;
}

function QuestionsScene() {
  const scRef = useRef<HTMLElement>(null);
  const stRef = useRef<HTMLDivElement>(null);
  const ctrRef = useRef<HTMLDivElement>(null);
  const cnumRef = useRef<HTMLElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const sphRef = useRef<HTMLDivElement>(null);
  const phcRef = useRef<HTMLDivElement>(null);
  const phwRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const hntRef = useRef<HTMLSpanElement>(null);
  const bubRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const sc = scRef.current;
    const st = stRef.current;
    const ctr = ctrRef.current;
    const cnum = cnumRef.current;
    const h1 = h1Ref.current;
    const h2 = h2Ref.current;
    const sph = sphRef.current;
    const phc = phcRef.current;
    const phw = phwRef.current;
    const sub = subRef.current;
    const hnt = hntRef.current;
    if (
      !sc ||
      !st ||
      !ctr ||
      !cnum ||
      !h1 ||
      !h2 ||
      !sph ||
      !phc ||
      !phw ||
      !sub ||
      !hnt
    ) {
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mobile = window.innerWidth < 900;
    /* Lock layout viewport on phones — live innerHeight jumps when iOS chrome
       shows/hides and makes scrub progress + sticky sections snap. */
    let layoutH = window.innerHeight;
    let layoutW = window.innerWidth;

    const drawSc = () => {
      const r = sc.getBoundingClientRect();
      const viewH = mobile ? layoutH : window.innerHeight;
      const viewW = mobile ? layoutW : window.innerWidth;
      const u = reduce ? 1 : cl(-r.top / Math.max(1, r.height - viewH));
      const A = cl(u / 0.5);
      const B = io(cl((u - 0.5) / 0.2));
      const C = cl((u - 0.72) / 0.26);
      const vw = viewW / 100;
      const vh = viewH / 100;
      const k = 1;

      /* brojač */
      const n = Math.round(47 * io(A) * (1 - B));
      cnum.textContent = String(n);
      ctr.style.opacity = String(1 - io(cl((u - 0.74) / 0.12)));

      /* naslovi */
      const o1 = 1 - cl((u - 0.46) / 0.12);
      h1.style.opacity = String(o1);
      h1.style.visibility = o1 > 0.01 ? "visible" : "hidden";
      h1.style.transform = `translateY(-50%) scale(${1 + A * 0.12})`;

      const o2 = cl((u - 0.76) / 0.12);
      h2.style.opacity = String(o2);
      h2.style.transform = `translateY(${(1 - o2) * 20}px)`;

      /* mehurići — isto kao desktop (BD + ista animacija);
         na mobilnom: clamp X + razdvoji parove koji se lepe */
      const nB = BD.length;
      const edgePad = mobile ? 12 : 0;
      /* iPhone: ova dva BD Y su skoro ista pa se preklape posle X-clamp */
      const mobileY: Record<number, number> = {
        2: 40,
        9: 18,
      };
      bubRefs.current.forEach((el, i) => {
        if (!el) return;
        el.textContent = BD[i][0];
        el.style.background = BD[i][4];
        el.style.visibility = "visible";
        const p = po(cl((A - (i / nB) * 0.9) / 0.08));
        const x = BD[i][1] * vw * k;
        const y =
          (mobile && mobileY[i] != null ? mobileY[i] : BD[i][2]) * vh;
        let xx = lerp(x, 0, B);
        const yy = lerp(y, 0, B);
        const s = (0.6 + 0.4 * p) * (1 - B * 0.85);
        if (mobile && edgePad) {
          const half = (el.offsetWidth * s) / 2;
          const maxX = window.innerWidth / 2 - half - edgePad;
          if (maxX > 0) xx = Math.max(-maxX, Math.min(maxX, xx));
        }
        el.style.opacity = String(p * (1 - B));
        el.style.transform = `translate(-50%,-50%) translate(${xx}px,${yy + (1 - p) * 24}px) rotate(${BD[i][3]}deg) scale(${s})`;
      });

      /* telefon */
      const pp = io(cl((u - 0.52) / 0.18));
      sph.style.opacity = String(pp);
      sph.style.transform = `translate(-50%,-50%) translateY(${(1 - pp) * 60 * vh + (mobile ? 3 : 4) * vh}px) scale(${lerp(0.85, 1, pp)})`;
      const sw = io(cl((u - 0.76) / 0.1));
      phc.style.opacity = String(1 - sw);
      phw.style.opacity = String(sw);

      /* kartice */
      const pw = sph.offsetWidth / 2;
      cardRefs.current.forEach((c, i) => {
        if (!c) return;
        const cp = io(cl((C - i * 0.11) / 0.55));

        if (mobile) {
          /* U ekranu + blagi stagger (ne ravan 2×2, ne isečeno) */
          const xTarget = [-20.5, -21.5, 23, 22][i] * vw;
          const yTarget = [-25, 19, -20, 30][i] * vh;
          const rot = [-2, 2, 2, -2][i];
          const half = c.offsetWidth / 2;
          const maxX = Math.max(half + 4, window.innerWidth / 2 - half - 10);
          const xPx = Math.max(-maxX, Math.min(maxX, xTarget));
          c.style.opacity = String(cp);
          c.style.transform = `translate(-50%,-50%) translate(${xPx * cp}px,${yTarget * cp + 2.2 * vh}px) rotate(${rot * cp}deg) scale(${lerp(0.25, 1, cp)})`;
          return;
        }

        const x =
          [-1, -1, 1, 1][i] * ((pw + c.offsetWidth / 2) / vw + 2.4);
        const y = [-17, 13, -9, 21][i];
        c.style.opacity = String(cp);
        c.style.transform = `translate(-50%,-50%) translate(${x * vw * cp}px,${y * vh * cp + 3 * vh}px) rotate(0deg) scale(${lerp(0.25, 1, cp)})`;
      });

      const so = cl((u - 0.9) / 0.08);
      sub.style.opacity = String(so);
      hnt.style.opacity = String(1 - cl(u / 0.06));
    };

    const fit = (forceLayout = false) => {
      const nextMobile = window.innerWidth < 900;
      const widthChanged = Math.abs(window.innerWidth - layoutW) > 2;
      mobile = nextMobile;
      if (!mobile || forceLayout || widthChanged) {
        layoutW = window.innerWidth;
        layoutH = window.innerHeight;
      }
      drawSc();
    };

    if (reduce) {
      sc.style.height = "auto";
      st.style.position = "relative";
      st.style.height = "100vh";
      drawSc();
    } else {
      window.addEventListener("scroll", drawSc, { passive: true });
    }

    const onResize = () => fit(false);
    const onOrientation = () => fit(true);
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onOrientation);
    fit(true);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => fit(true));
    }

    return () => {
      if (!reduce) {
        window.removeEventListener("scroll", drawSc);
      }
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onOrientation);
    };
  }, []);

  return (
    <section className="sc" id="prica" ref={scRef} aria-label="Klik do venčanja">
      <div className="st" id="st" ref={stRef}>
        <div className="ctr" id="ctr" ref={ctrRef}>
          <small>NEODGOVORENIH PORUKA</small>
          <b id="cnum" ref={cnumRef}>
            0
          </b>
        </div>
        <h1 className="h1" id="h1" ref={h1Ref}>
          Svi pitaju <em>isto.</em>
        </h1>
        <h2 className="h2" id="h2" ref={h2Ref}>
          Pozivnica odgovara <em>na sve.</em>
        </h2>
        <div id="bubs">
          {BD.map((b, i) => (
            <div
              key={i}
              className="bub"
              style={{ background: b[4] }}
              ref={(el) => {
                bubRefs.current[i] = el;
              }}
            >
              {b[0]}
            </div>
          ))}
        </div>
        <div className="sph" id="sph" ref={sphRef}>
          <div className="dev">
            <div className="dev__body"></div>
            <span className="dev__island"></span>
            <div className="dev__screen">
              <div className="ph" id="phc" ref={phcRef}>
                <div className="chat">
                  <i>Gde je sala tačno?</i>
                  <i>U koliko sati?</i>
                  <i className="link">
                    Sve na jednom mestu<span>otvori pozivnicu →</span>
                  </i>
                </div>
              </div>
              <div className="ph ph--w" id="phw" ref={phwRef}>
                <span className="k">Vaša pozivnica</span>
                <div className="n">
                  Vaša
                  <br />
                  <em>imena</em>
                </div>
                <span className="d">DATUM VENČANJA</span>
              </div>
            </div>
          </div>
        </div>
        <div
          className="card"
          style={{ "--cb": "#F6EAD4" } as CSSProperties}
          ref={(el) => {
            cardRefs.current[0] = el;
          }}
        >
          <small>KADA</small>
          <strong>Datum i vreme ceremonije</strong>
        </div>
        <div
          className="card"
          style={{ "--cb": "#EFD7CF" } as CSSProperties}
          ref={(el) => {
            cardRefs.current[1] = el;
          }}
        >
          <small>PROGRAM</small>
          <ul>
            <li>
              <b>16:00</b>Skup svatova
            </li>
            <li>
              <b>18:00</b>Večera
            </li>
            <li>
              <b>19:00</b>Građansko venčanje
            </li>
            <li>
              <b>21:00</b>Prvi ples
            </li>
          </ul>
        </div>
        <div
          className="card"
          style={{ "--cb": "#DCD4C1" } as CSSProperties}
          ref={(el) => {
            cardRefs.current[2] = el;
          }}
        >
          <small>LOKACIJA</small>
          <strong>Mesto proslave</strong>
          <svg className="rt2" viewBox="0 0 200 50" aria-hidden="true">
            <path
              d="M4 42 C 40 40, 50 14, 90 22 S 150 40, 190 8"
              fill="none"
              stroke="#5e5f45"
              strokeWidth="2.5"
              strokeDasharray="2 7"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div
          className="card"
          style={{ "--cb": "#C2C395" } as CSSProperties}
          ref={(el) => {
            cardRefs.current[3] = el;
          }}
        >
          <small>POTVRDA DOLASKA</small>
          <strong>Da li dolazite?</strong>
          <div className="yn">
            <i>Dolazim</i>
            <i>Ne dolazim</i>
          </div>
        </div>
        <p className="sub" id="sub" ref={subRef}>
          Datum, program, lokacija i potvrda dolaska. Sve na jednom mestu, u
          jednom linku.
        </p>
        <span className="hnt" id="hnt" ref={hntRef}>
          SKROLUJ ↓
        </span>
      </div>
    </section>
  );
}

export default QuestionsScene;
