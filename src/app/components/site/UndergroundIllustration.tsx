/**
 * Street cross-section: cabinet → micro-trench → duct → home drops.
 * Decorative explanation of the design principle, not a drawing of a built asset.
 */
export default function UndergroundIllustration({ className }: { className?: string }) {
  const fibrePath = "M96 236 V312 H522 M384 312 V250 M500 312 V258";
  return (
    <svg
      viewBox="0 0 600 440"
      className={className}
      role="img"
      aria-labelledby="ug-title ug-desc"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="ug-title">How underground fibre reaches a home</title>
      <desc id="ug-desc">
        Cross-section of a street. Fibre leaves a street cabinet, runs in a duct inside a narrow micro-trench under the
        road, and rises to each home through an underground drop.
      </desc>
      <defs>
        <pattern id="ug-soil" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="4" r="1.1" fill="#cfc6ae" />
          <circle cx="10" cy="10" r="0.9" fill="#d8cfb8" />
        </pattern>
        <linearGradient id="ug-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f4ec" stopOpacity="0" />
          <stop offset="1" stopColor="#eef8d9" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Above ground */}
      <rect x="0" y="40" width="600" height="210" fill="url(#ug-sky)" />

      {/* Palm */}
      <g stroke="#0b1f2a" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M262 250 C 266 210, 268 176, 280 140" />
        <path d="M280 140 C 260 128, 238 132, 226 146" />
        <path d="M280 140 C 270 118, 252 108, 232 110" />
        <path d="M280 140 C 292 116, 312 108, 330 114" />
        <path d="M280 140 C 302 132, 322 140, 330 156" />
        <path d="M280 140 C 284 120, 280 102, 268 92" />
      </g>

      {/* House 1 */}
      <g stroke="#0b1f2a" strokeWidth="2.2" strokeLinejoin="round">
        <path d="M330 178 L384 134 L438 178" fill="#ffffff" />
        <rect x="340" y="176" width="88" height="74" fill="#ffffff" />
        <rect x="374" y="212" width="20" height="38" fill="#a3e635" />
        <rect x="350" y="190" width="18" height="16" fill="#dff5f1" />
        <rect x="400" y="190" width="18" height="16" fill="#dff5f1" />
      </g>

      {/* House 2 */}
      <g stroke="#0b1f2a" strokeWidth="2.2" strokeLinejoin="round">
        <rect x="462" y="188" width="78" height="62" fill="#ffffff" />
        <path d="M456 188 H546" />
        <rect x="474" y="202" width="22" height="18" fill="#dff5f1" />
        <rect x="506" y="214" width="20" height="36" fill="#00c7b1" />
      </g>

      {/* Street cabinet */}
      <g stroke="#0b1f2a" strokeWidth="2.2" strokeLinejoin="round">
        <rect x="74" y="196" width="44" height="54" rx="4" fill="#ffffff" />
        <path d="M82 210 H110 M82 218 H110" />
      </g>

      {/* Road surface + ground */}
      <rect x="0" y="250" width="600" height="14" fill="#2b3b44" />
      <path d="M20 257 H600" stroke="#f7f4ec" strokeWidth="2" strokeDasharray="22 18" opacity="0.55" />
      <rect x="0" y="264" width="600" height="176" fill="#ebe5d5" />
      <rect x="0" y="264" width="600" height="176" fill="url(#ug-soil)" />
      <rect x="0" y="360" width="600" height="80" fill="#e2dac5" opacity="0.7" />

      {/* Micro-trench (narrow slot cut through the road, reinstated) */}
      <rect x="168" y="250" width="20" height="74" fill="#cfc8b7" />
      <rect x="168" y="250" width="20" height="14" fill="#56636b" />
      <circle cx="178" cy="312" r="9" fill="#ffffff" stroke="#0b1f2a" strokeWidth="2.2" />

      {/* Fibre route */}
      <path d={fibrePath} fill="none" stroke="#0b1f2a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity="0.12" />
      <path d={fibrePath} fill="none" stroke="#00695e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path
        className="fibre-flow"
        d={fibrePath}
        fill="none"
        stroke="#a3e635"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="178" cy="312" r="3.5" fill="#a3e635" stroke="#00695e" strokeWidth="1.5" />

      {/* Callouts */}
      <g fontFamily="Manrope Variable, Manrope, system-ui, sans-serif" fontSize="15" fontWeight="700" fill="#0b1f2a">
        <path d="M188 330 L222 372" stroke="#0b1f2a" strokeWidth="1.5" />
        <circle cx="222" cy="372" r="3" fill="#0b1f2a" />
        <text x="230" y="377">Micro-trench + duct</text>

        <path d="M96 196 L96 170" stroke="#0b1f2a" strokeWidth="1.5" />
        <text x="62" y="162">Street cabinet</text>

        <path d="M384 286 L420 286" stroke="#0b1f2a" strokeWidth="1.5" />
        <text x="428" y="290">Home drop</text>

        <text x="24" y="412" fontSize="12" fontWeight="600" fill="#56636b">
          Design principle · not a drawing of a built asset
        </text>
      </g>
    </svg>
  );
}
