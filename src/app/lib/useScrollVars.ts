import { useEffect, type RefObject } from "react";

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
/** 0 before `start`, 1 after `end`, linear between. */
export const ramp = (p: number, start: number, end: number) => clamp01((p - start) / (end - start));
/** Smoothstep easing of a 0..1 value. */
export const ease = (t: number) => t * t * (3 - 2 * t);
/** Caption window: fades in over [inStart, inEnd], out over [outStart, outEnd]. */
export const window01 = (p: number, inStart: number, inEnd: number, outStart = 2, outEnd = 3) =>
  Math.min(ramp(p, inStart, inEnd), 1 - ramp(p, outStart, outEnd));

/**
 * Pins a scroll story: maps the section's scroll progress (0..1) to CSS custom properties.
 * Adds `.story-live` only when motion is allowed, so no-JS and reduced-motion get the static layout.
 * Writes styles directly; React never re-renders while scrolling.
 */
export function useScrollVars(ref: RefObject<HTMLElement | null>, compute: (p: number) => Record<string, number>) {
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    section.classList.add("story-live");
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const p = clamp01(-rect.top / travel);
      section.style.setProperty("--p", p.toFixed(4));
      for (const [name, value] of Object.entries(compute(p))) {
        section.style.setProperty(`--${name}`, value.toFixed(4));
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      section.classList.remove("story-live");
    };
    // compute is a module-level pure function per story
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}
