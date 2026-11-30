import { useEffect, useRef } from "react";

/**
 * Scroll-driven story: calm street → storm takes the aerial line → camera drops under the road
 * to the duct. Original artwork. Progress is written to CSS custom properties on the section;
 * every visual is a CSS calc() of those values, so React never re-renders while scrolling.
 *
 * No JS, or prefers-reduced-motion: the section renders as a static, readable sequence
 * (final scene + all three captions). Motion only switches on after hydration.
 */

const CAPTIONS = [
  {
    title: "Cable on poles lives in the weather.",
    text: "Wind, falling branches and flying debris all reach a line that hangs in the open air.",
  },
  {
    title: "When a storm comes through, the line can come down with the pole.",
    text: "And the service on it goes down too, until crews can reach it and rebuild it.",
  },
  {
    title: "So we are designing ours under the road.",
    text: "Fibre in a protective duct, laid in a narrow micro-trench. A design principle intended to reduce storm exposure, not a guarantee against every storm.",
  },
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ramp = (p: number, start: number, end: number) => clamp((p - start) / (end - start));

export default function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    section.classList.add("story-live");
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const p = clamp(-rect.top / travel);
      const storm = ramp(p, 0.18, 0.46);
      const snap = ramp(p, 0.5, 0.56);
      const dive = ramp(p, 0.62, 0.9);
      const s = section.style;
      s.setProperty("--p", p.toFixed(4));
      s.setProperty("--storm", storm.toFixed(4));
      s.setProperty("--snap", snap.toFixed(4));
      s.setProperty("--dive", (dive * dive * (3 - 2 * dive)).toFixed(4));
      s.setProperty("--c1", (1 - ramp(p, 0.24, 0.3)).toFixed(3));
      s.setProperty("--c2", Math.min(ramp(p, 0.3, 0.36), 1 - ramp(p, 0.6, 0.66)).toFixed(3));
      s.setProperty("--c3", ramp(p, 0.68, 0.76).toFixed(3));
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
  }, []);

  return (
    <section ref={sectionRef} aria-labelledby="story-heading" className="story bg-[var(--tlx-night)] text-[var(--tlx-paper)]">
      <h2 id="story-heading" className="sr-only">
        Why we are building underground
      </h2>
      <div className="story-stage">
        <svg
          className="story-scene"
          viewBox="0 0 1200 760"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="A street with fibre on poles. A storm brings an aerial line down; the view then drops below the road to fibre running safely in a duct."
        >
          <defs>
            <linearGradient id="st-calm" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#dff5f1" />
              <stop offset="1" stopColor="#f7f4ec" />
            </linearGradient>
            <linearGradient id="st-dark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0b1f2a" />
              <stop offset="1" stopColor="#2b3b44" />
            </linearGradient>
            <linearGradient id="st-soil" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3a3326" />
              <stop offset="1" stopColor="#1b1812" />
            </linearGradient>
            <pattern id="st-grain" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="5" r="1.3" fill="#4d4434" />
              <circle cx="13" cy="13" r="1" fill="#544a39" />
            </pattern>
            <filter id="st-glow" x="-20%" y="-200%" width="140%" height="500%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>

          <g className="story-camera">
            {/* Sky */}
            <rect x="-200" y="-420" width="1600" height="900" fill="url(#st-calm)" />
            <rect className="story-storm-sky" x="-200" y="-420" width="1600" height="900" fill="url(#st-dark)" />
            <circle className="story-sun" cx="980" cy="110" r="46" fill="#a3e635" />

            {/* Clouds roll in */}
            <g className="story-clouds" fill="#12303f">
              <ellipse cx="220" cy="90" rx="220" ry="62" />
              <ellipse cx="520" cy="70" rx="260" ry="70" />
              <ellipse cx="860" cy="95" rx="240" ry="64" />
              <ellipse cx="1120" cy="70" rx="200" ry="58" />
            </g>

            {/* Rain */}
            <g className="story-rain" stroke="#a9b4ba" strokeWidth="2" strokeLinecap="round" opacity="0.7">
              {Array.from({ length: 46 }, (_, i) => {
                const x = (i * 97) % 1260;
                const y = (i * 53) % 420;
                return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 34} />;
              })}
            </g>

            {/* Ground line and verge */}
            <rect x="-200" y="470" width="1600" height="30" fill="#c9d9b5" />

            {/* Palm */}
            <g className="story-palm" stroke="#0b1f2a" strokeWidth="5" fill="none" strokeLinecap="round">
              <path d="M520 470 C 526 420, 530 380, 548 330" />
              <path d="M548 330 C 520 312, 490 318, 472 338" />
              <path d="M548 330 C 534 300, 508 288, 482 292" />
              <path d="M548 330 C 566 298, 594 288, 620 296" />
              <path d="M548 330 C 578 320, 604 330, 616 352" />
            </g>

            {/* Houses */}
            <g stroke="#0b1f2a" strokeWidth="4" strokeLinejoin="round">
              <path d="M760 392 L830 336 L900 392" fill="#ffffff" />
              <rect x="772" y="390" width="116" height="82" fill="#ffffff" />
              <rect x="818" y="420" width="24" height="52" fill="#a3e635" />
              <rect x="950" y="398" width="110" height="74" fill="#ffffff" />
              <path d="M942 398 H1068" />
              <rect x="1012" y="424" width="26" height="48" fill="#00c7b1" />
            </g>

            {/* Poles + aerial line */}
            <g stroke="#0b1f2a" strokeWidth="6" strokeLinecap="round">
              <g className="story-pole story-pole-a">
                <path d="M150 472 V250 M120 266 H180" />
              </g>
              <g className="story-pole story-pole-b">
                <path d="M450 472 V262 M420 278 H480" />
              </g>
            </g>
            <path className="story-line-intact" d="M180 266 Q 315 310 420 278 M480 278 Q 640 322 772 400" fill="none" stroke="#0b1f2a" strokeWidth="4" />
            <path className="story-line-broken" d="M180 266 Q 230 330 236 420 M480 278 Q 520 360 506 452 M772 400 Q 730 430 708 468" fill="none" stroke="#0b1f2a" strokeWidth="4" />

            {/* Road */}
            <rect x="-200" y="500" width="1600" height="26" fill="#2b3b44" />
            <path d="M-200 513 H1400" stroke="#f7f4ec" strokeWidth="3" strokeDasharray="34 26" opacity="0.6" />

            {/* Underground */}
            <rect x="-200" y="526" width="1600" height="640" fill="url(#st-soil)" />
            <rect x="-200" y="526" width="1600" height="640" fill="url(#st-grain)" />
            {/* Micro-trench, reinstated */}
            <rect x="286" y="500" width="34" height="132" fill="#5d5444" />
            <rect x="286" y="500" width="34" height="26" fill="#56636b" />
            <g className="story-fibre">
            {/* Duct + fibre */}
              <path d="M303 616 H1040 M830 616 V526 M1025 616 V526" stroke="#e2ddd0" strokeWidth="22" strokeLinecap="round" fill="none" opacity="0.18" />
              <path d="M303 616 H1040 M830 616 V526 M1025 616 V526" stroke="#a3e635" strokeWidth="5" fill="none" filter="url(#st-glow)" opacity="0.9" />
              <path className="fibre-flow" d="M303 616 H1040 M830 616 V526 M1025 616 V526" stroke="#eef8d9" strokeWidth="3" fill="none" strokeLinecap="round" />
              <circle cx="303" cy="616" r="16" fill="none" stroke="#e2ddd0" strokeWidth="4" />
              <circle cx="303" cy="616" r="5" fill="#a3e635" />
              <g fontFamily="Manrope Variable, Manrope, system-ui, sans-serif" fontWeight="700" fill="#f7f4ec" fontSize="22">
                <text x="400" y="598">Micro-trench + duct</text>
                <text x="852" y="560">Home drop</text>
              </g>
            </g>
          </g>
        </svg>

        <div className="story-captions">
          {CAPTIONS.map((caption, index) => (
            <div key={caption.title} className={`story-caption story-caption-${index + 1}`}>
              <p className="m-0 text-[clamp(1.75rem,3.6vw,3rem)] font-extrabold leading-[1.06] tracking-[-0.03em]">
                {caption.title}
              </p>
              <p className="mb-0 mt-4 max-w-[46ch] text-[1.05rem] leading-relaxed text-[var(--tlx-night-text)]">{caption.text}</p>
            </div>
          ))}
        </div>

        <div aria-hidden="true" className="story-progress">
          <span />
        </div>
      </div>
    </section>
  );
}
