import { useEffect } from "react";
import type { RefObject } from "react";

export function useReveal(
  rootRef: RefObject<HTMLElement | null>,
  onDemoEnter?: (id: string) => void,
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const fired: Record<string, boolean> = {};
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const t = entry.target as HTMLElement;
          if (t.classList.contains("r")) {
            t.classList.add("in");
            obs.unobserve(t);
          }
          if (
            (t.id === "d1" || t.id === "d2" || t.id === "d3") &&
            !fired[t.id]
          ) {
            fired[t.id] = true;
            onDemoEnter?.(t.id);
          }
        });
      },
      { threshold: 0.35 },
    );

    const targets = root.querySelectorAll<HTMLElement>(".r, #d1, #d2, #d3");
    targets.forEach((el) => obs.observe(el));

    return () => {
      obs.disconnect();
    };
  }, [rootRef, onDemoEnter]);
}
