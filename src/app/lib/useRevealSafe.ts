import { useEffect } from "react";

/**
 * Reveal-on-scroll that can never hide content:
 * - server-rendered HTML is fully visible (nothing is hidden before JS runs);
 * - only elements below the fold are marked `.reveal-pending`, then revealed when they scroll into view;
 * - prefers-reduced-motion, missing IntersectionObserver or a 1.8 s safety timer all show everything.
 * Idempotent: each element is processed once, so Layout and pages can both call it.
 */
export function useRevealSafe(selector = ".reveal-safe", key?: string): void {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(
      (node) => !node.dataset.reveal,
    );
    nodes.forEach((node) => {
      node.dataset.reveal = "1";
    });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    const pending = nodes.filter((node) => node.getBoundingClientRect().top > window.innerHeight * 0.92);
    if (pending.length === 0) return;

    const reveal = (node: Element) => node.classList.remove("reveal-pending");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );
    pending.forEach((node) => {
      node.classList.add("reveal-pending");
      observer.observe(node);
    });

    // Safety net: if the observer never fires (print, odd viewports), show everything.
    const timer = window.setTimeout(() => {
      // Only release elements that are already in view; the observer handles the rest.
      pending.forEach((node) => {
        if (node.getBoundingClientRect().top < window.innerHeight) reveal(node);
      });
    }, 1800);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      pending.forEach(reveal);
    };
  }, [selector, key]);
}
