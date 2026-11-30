import { useRef } from "react";
import { ramp, useScrollVars, window01 } from "../../../lib/useScrollVars";

/**
 * Services: one duct, four uses. Light travels along the duct and each building lights up
 * as the fibre reaches it. Original artwork; static fallback shows everything lit.
 */

const CAPTIONS = [
  { title: "One duct under the road.", text: "Every planned Tellinex service is designed to run on the same underground plant." },
  { title: "Homes.", text: "Residential fibre, designed around symmetrical, gigabit-class speeds." },
  { title: "Shops, offices and hotels.", text: "Business fibre, with fault-response targets set before launch." },
  { title: "Large organisations.", text: "Dedicated circuits and dark fibre, designed per organisation." },
  {
    title: "Carriers and towers.",
    text: "Wholesale transport and tower fibre, with open access as the design intent. All four are planned, none is live yet, and pricing is confirmed before launch.",
  },
];

// Where each building's drop sits along the duct (0..1 of the flow).
const STOPS = [0.13, 0.37, 0.65, 0.91];

function compute(p: number) {
  const flow = ramp(p, 0.1, 0.9);
  const lit = STOPS.map((stop) => ramp(flow, stop - 0.02, stop + 0.05));
  return {
    flow,
    b1: lit[0],
    b2: lit[1],
    b3: lit[2],
    b4: lit[3],
    c1: 1 - ramp(p, 0.1, 0.16),
    c2: window01(p, 0.16, 0.2, 0.32, 0.36),
    c3: window01(p, 0.36, 0.4, 0.52, 0.56),
    c4: window01(p, 0.56, 0.6, 0.74, 0.78),
    c5: ramp(p, 0.78, 0.84),
  };
}

const WINDOW = "#dff5f1";

export default function NetworkStory() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollVars(sectionRef, compute);

  return (
    <section ref={sectionRef} aria-labelledby="network-story-heading" className="story story-network bg-[var(--tlx-paper)]">
      <h2 id="network-story-heading" className="sr-only">
        One underground network, four planned services
      </h2>
      <div className="story-stage">
        <svg
          className="story-scene"
          viewBox="0 0 1200 760"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="A duct under the road feeds a home, a shop, an office tower and a phone mast. Light travels along the duct and each building lights up in turn."
        >
          <defs>
            <linearGradient id="nw-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#eef8d9" />
              <stop offset="1" stopColor="#f7f4ec" />
            </linearGradient>
            <pattern id="nw-grain" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="5" r="1.3" fill="#4d4434" />
              <circle cx="13" cy="13" r="1" fill="#544a39" />
            </pattern>
            <filter id="nw-glow" x="-10%" y="-200%" width="120%" height="500%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>
          <g className="story-camera">
            <rect x="-300" y="-300" width="1800" height="820" fill="url(#nw-sky)" />
            <rect x="-300" y="500" width="1800" height="22" fill="#c9d9b5" />
            <rect x="-300" y="522" width="1800" height="26" fill="#2b3b44" />
            <path d="M-300 535 H1500" stroke="#f7f4ec" strokeWidth="3" strokeDasharray="34 26" opacity="0.6" />
            <rect x="-300" y="548" width="1800" height="500" fill="#2e2a20" />
            <rect x="-300" y="548" width="1800" height="500" fill="url(#nw-grain)" />

            {/* Buildings */}
            <g stroke="#0b1f2a" strokeWidth="4" strokeLinejoin="round">
              {/* House */}
              <path d="M130 420 L200 362 L270 420" fill="#ffffff" />
              <rect x="142" y="418" width="116" height="82" fill="#ffffff" />
              <rect x="160" y="436" width="26" height="22" fill={WINDOW} />
              <rect className="nw-lit nw-lit-1" x="160" y="436" width="26" height="22" fill="#a3e635" />
              <rect x="210" y="448" width="26" height="52" fill="#a3e635" />
              {/* Shop */}
              <rect x="380" y="400" width="160" height="100" fill="#ffffff" />
              <path d="M372 400 H548 L536 430 H384 Z" fill="#00c7b1" />
              <rect x="398" y="442" width="58" height="40" fill={WINDOW} />
              <rect className="nw-lit nw-lit-2" x="398" y="442" width="58" height="40" fill="#a3e635" />
              <rect x="476" y="442" width="44" height="58" fill={WINDOW} />
              {/* Office tower */}
              <rect x="700" y="200" width="120" height="300" fill="#ffffff" />
              {Array.from({ length: 8 }, (_, row) =>
                [0, 1, 2].map((col) => (
                  <g key={`${row}-${col}`}>
                    <rect x={716 + col * 34} y={220 + row * 34} width="22" height="20" fill={WINDOW} strokeWidth="2" />
                    <rect className="nw-lit nw-lit-3" x={716 + col * 34} y={220 + row * 34} width="22" height="20" fill="#a3e635" strokeWidth="2" />
                  </g>
                )),
              )}
            </g>
            {/* Mast */}
            <g stroke="#0b1f2a" strokeWidth="4" fill="none" strokeLinecap="round">
              <path d="M1010 500 L1040 180 L1070 500 M1018 420 L1062 420 M1024 340 L1056 340 M1030 260 L1050 260 M1018 420 L1056 340 M1062 420 L1024 340" />
              <rect x="1000" y="190" width="14" height="44" fill="#ffffff" />
              <rect x="1066" y="190" width="14" height="44" fill="#ffffff" />
              <rect x="1086" y="452" width="40" height="48" fill="#ffffff" />
            </g>
            <g className="nw-lit nw-lit-4" fill="none" stroke="#a3e635" strokeWidth="4" strokeLinecap="round">
              <path d="M1090 170 q 22 22 0 44 M1106 156 q 36 36 0 72 M990 170 q -22 22 0 44 M974 156 q -36 36 0 72" />
            </g>

            {/* Duct + drops */}
            <path d="M60 640 H1140" stroke="#e2ddd0" strokeWidth="24" strokeLinecap="round" opacity="0.16" />
            <path className="nw-flow" pathLength="100" d="M60 640 H1140" stroke="#a3e635" strokeWidth="6" fill="none" strokeLinecap="round" filter="url(#nw-glow)" />
            <path className="nw-flow" pathLength="100" d="M60 640 H1140" stroke="#eef8d9" strokeWidth="3" fill="none" strokeLinecap="round" />
            {[
              { x: 200, top: 500, n: 1 },
              { x: 460, top: 500, n: 2 },
              { x: 760, top: 500, n: 3 },
              { x: 1106, top: 500, n: 4 },
            ].map(({ x, top, n }) => (
              <g key={n}>
                <path d={`M${x} 640 V${top}`} stroke="#e2ddd0" strokeWidth="14" opacity="0.16" />
                <path className={`nw-drop nw-drop-${n}`} pathLength="100" d={`M${x} 640 V${top}`} stroke="#a3e635" strokeWidth="4" fill="none" />
              </g>
            ))}
            <g fontFamily="Manrope Variable, Manrope, system-ui, sans-serif" fontWeight="700" fill="#f7f4ec" fontSize="22">
              <text x="70" y="694">Duct under the road</text>
            </g>
          </g>
        </svg>

        <div className="story-captions">
          {CAPTIONS.map((caption, index) => (
            <div key={caption.title} className={`story-caption story-caption-${index + 1} pos-tl`}>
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
