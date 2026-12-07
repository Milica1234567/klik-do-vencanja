import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./CurtainWipe.css";

gsap.registerPlugin(ScrollTrigger);

type CurtainWipeProps = {
  image: string;
  line: string;
  support?: string;
};

function CurtainWipe({ image, line, support }: CurtainWipeProps) {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("curtain--static");
      return;
    }

    const ctx = gsap.context(() => {
      const photo = root.querySelector(".curtain__photo");
      const copy = root.querySelector(".curtain__copy");

      gsap.set(photo, { clipPath: "inset(100% 0 0 0)" });

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        })
        .to(photo, { clipPath: "inset(0% 0 0 0)", duration: 1.35 }, 0)
        .to(copy, { y: -70, opacity: 0, duration: 0.85 }, 0.4);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="curtain" ref={rootRef} aria-hidden="true">
      <div className="curtain__pin">
        <div className="curtain__copy">
          <p className="curtain__line">{line}</p>
          {support ? <p className="curtain__support">{support}</p> : null}
        </div>
        <div className="curtain__photo">
          <img src={image} alt="" draggable={false} />
        </div>
      </div>
    </section>
  );
}

export default CurtainWipe;
