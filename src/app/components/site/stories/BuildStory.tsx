import { useRef } from "react";
import { ease, ramp, useScrollVars, window01 } from "../../../lib/useScrollVars";

/**
 * About: how a street gets built — mark, cut, duct, fibre, reinstate.
 * Street in plan view plus a small cross-section inset. Original artwork; method only, no dimensions or schedules.
 */

const CAPTIONS = [
  { title: "Mark the route.", text: "The route is surveyed and marked on the road before anything is cut." },
  { title: "Cut a narrow micro-trench.", text: "A narrow slot in the road instead of a wide open trench." },
  { title: "Lay the duct.", text: "A protective duct goes into the slot. The fibre will live inside it." },
  {
    title: "Blow in the fibre.",
    text: "Fibre is blown through the duct, so it can be added to or replaced later without digging the road again.",
  },
  { title: "Reinstate the road.", text: "The slot is filled and the surface restored. The network stays underground." },
];

function compute(p: number) {
  return {
    mark: ease(ramp(p, 0.04, 0.18)),
    cut: ease(ramp(p, 0.22, 0.4)),
    saw: window01(p, 0.2, 0.23, 0.4, 0.44),
    duct: ease(ramp(p, 0.42, 0.58)),
    fibre: ease(ramp(p, 0.6, 0.76)),
    fill: ease(ramp(p, 0.8, 0.92)),
    c1: window01(p, 0, 0.01, 0.18, 0.22),
    c2: window01(p, 0.22, 0.26, 0.38, 0.42),
    c3: window01(p, 0.42, 0.46, 0.56, 0.6),
    c4: window01(p, 0.6, 0.64, 0.76, 0.8),
    c5: ramp(p, 0.8, 0.86),
  };
}

export default function BuildStory() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollVars(sectionRef, compute);

  return (
    <section ref={sectionRef} aria-labelledby="build-story-heading" className="story story-build bg-[var(--tlx-night)] text-[var(--tlx-paper)]">
      <h2 id="build-story-heading" className="sr-only">
        How an underground fibre route is built
      </h2>
      <div className="story-stage">
        <svg
          className="story-scene"
          viewBox="0 0 1200 760"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="A street seen from above, with a small road cross-section. A route is marked, a narrow micro-trench is cut, a duct is laid, fibre is blown in, and the road is reinstated."
        >
          <defs>
            <pattern id="bd-grain" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="5" r="1.3" fill="#4d4434" />
              <circle cx="13" cy="13" r="1" fill="#544a39" />
            </pattern>
            <filter id="bd-glow" x="-10%" y="-300%" width="120%" height="700%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>
          <g className="story-camera">
            {/* Plan view: the street from above */}
            <rect x="-300" y="-300" width="1800" height="1400" fill="#5f7a4e" />
            <rect x="-300" y="-300" width="1800" height="1400" fill="url(#bd-grain)" opacity="0.25" />
            <rect x="-300" y="236" width="1800" height="16" fill="#cfc8b7" />
            <rect x="-300" y="252" width="1800" height="236" fill="#2b3b44" />
            <rect x="-300" y="488" width="1800" height="16" fill="#cfc8b7" />
            <path d="M-300 370 H1500" stroke="#f7f4ec" strokeWidth="5" strokeDasharray="46 34" opacity="0.7" />
            {/* Houses from above */}
            <g stroke="#0b1f2a" strokeWidth="4">
              <rect x="150" y="80" width="150" height="110" fill="#ffffff" />
              <path d="M150 135 H300" />
              <rect x="560" y="70" width="170" height="120" fill="#ffffff" />
              <path d="M560 130 H730" />
              <rect x="940" y="86" width="140" height="104" fill="#ffffff" />
              <path d="M940 138 H1080" />
            </g>

            {/* 1. Marking */}
            <rect className="bd-mark" x="60" y="462" width="1080" height="8" fill="#a3e635" />
            {/* 2. Cut */}
            <rect className="bd-cut" x="60" y="458" width="1080" height="16" fill="#0b1f2a" />
            <g className="bd-saw">
              <circle cx="60" cy="466" r="34" fill="none" stroke="#e2ddd0" strokeWidth="5" strokeDasharray="9 7" />
              <circle cx="60" cy="466" r="7" fill="#e2ddd0" />
            </g>
            {/* 3. Duct */}
            <rect className="bd-duct" x="60" y="462" width="1080" height="8" rx="4" fill="#e2ddd0" />
            {/* 4. Fibre */}
            <path className="bd-fibre" pathLength="100" d="M60 466 H1140" stroke="#a3e635" strokeWidth="10" fill="none" filter="url(#bd-glow)" />
            <path className="bd-fibre" pathLength="100" d="M60 466 H1140" stroke="#eef8d9" strokeWidth="3" fill="none" />
            {/* 5. Reinstatement seam */}
            <rect className="bd-fill" x="56" y="456" width="1088" height="20" fill="#3a4b54" />

            {/* Cross-section inset */}
            <g className="bd-inset" transform="translate(780 540)">
              <rect width="380" height="200" rx="18" fill="#f7f4ec" />
              <text x="20" y="34" fontFamily="Manrope Variable, Manrope, system-ui, sans-serif" fontWeight="700" fontSize="18" fill="#0b1f2a">
                Road in section
              </text>
              <rect x="20" y="52" width="340" height="22" fill="#2b3b44" />
              <rect x="20" y="74" width="340" height="40" fill="#8a826f" />
              <rect x="20" y="114" width="340" height="70" fill="#5d5444" />
              <rect className="bd-x-cut" x="181" y="52" width="18" height="104" fill="#0b1f2a" />
              <circle className="bd-x-duct" cx="190" cy="142" r="11" fill="#e2ddd0" stroke="#0b1f2a" strokeWidth="2" />
              <circle className="bd-x-fibre" cx="190" cy="142" r="5" fill="#a3e635" />
              <rect className="bd-fill" x="181" y="52" width="18" height="78" fill="#56636b" />
              <rect className="bd-fill" x="181" y="52" width="18" height="22" fill="#33444d" />
            </g>
          </g>
        </svg>

        <div className="story-captions">
          {CAPTIONS.map((caption, index) => (
            <div key={caption.title} className={`story-caption story-caption-${index + 1} pos-bl`}>
              <p className="m-0 text-[0.95rem] font-semibold text-[var(--tlx-lime)]">Step {index + 1} of 5</p>
              <p className="mb-0 mt-2 text-[clamp(1.75rem,3.6vw,3rem)] font-extrabold leading-[1.06] tracking-[-0.03em]">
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
