import { useEffect, useState } from "react";
import { BUILD_PHASES, CONSTRUCTION_START, CURRENT_PHASE, type BuildPhase } from "../../content/commercialFacts";

const LABELS: Record<BuildPhase, string> = {
  design: "Design",
  permits: "Permits",
  build: "Build",
  light: "Light up",
};

type Parts = { d: number; h: number; m: number; s: number };
function partsUntil(target: number, now: number): Parts | null {
  const ms = target - now;
  if (ms <= 0) return null;
  const t = Math.floor(ms / 1000);
  return { d: Math.floor(t / 86400), h: Math.floor((t % 86400) / 3600), m: Math.floor((t % 3600) / 60), s: t % 60 };
}

/** One digit that rolls in when it changes (keyed remount → CSS animation). */
function Roll({ value }: { value: string }) {
  return (
    <span className="inline-flex overflow-hidden">
      {value.split("").map((ch, i) => (
        <span key={`${i}-${ch}`} className="tlx-roll inline-block">
          {ch}
        </span>
      ))}
    </span>
  );
}

/**
 * The programme drawn as a duct: four stations joined by fibre with light running through it.
 * Station states come from CURRENT_PHASE; the light is ambient, not a progress claim.
 * The live countdown appears only when CONSTRUCTION_START has a founder-approved date.
 */
export default function BuildTracker() {
  const current = BUILD_PHASES.indexOf(CURRENT_PHASE.value);
  const target = CONSTRUCTION_START.value ? Date.parse(CONSTRUCTION_START.value) : NaN;
  const hasDate = Number.isFinite(target);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    if (!hasDate) return;
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [hasDate]);

  const parts = hasDate && now !== null ? partsUntil(target, now) : null;
  const pad = (n: number) => String(n).padStart(2, "0");

  const sub = (phase: BuildPhase, i: number) => {
    if (i < current) return "Done";
    if (i === current) return "Now";
    if (phase === "build") return parts ? `in ${parts.d} days` : "Date TBA";
    return "Next";
  };

  return (
    <div className="tlx-tracker">
      <ol className="relative m-0 grid list-none grid-cols-4 p-0" aria-label="Tellinex programme">
        {/* The duct: casing, the built section, and a pulse of light running through the fibre. */}
        <span aria-hidden="true" className="absolute left-[12.5%] top-[14px] h-2 w-[75%] overflow-hidden rounded-full bg-[var(--tlx-night)]">
          <span className="absolute inset-y-0 left-0 rounded-full bg-[var(--tlx-teal)]" style={{ width: `${(current / (BUILD_PHASES.length - 1)) * 100}%` }} />
          <span className="tlx-pulse-light absolute inset-y-0 left-0 w-1/3" />
        </span>

        {BUILD_PHASES.map((phase, i) => {
          const state = i < current ? "done" : i === current ? "now" : "next";
          return (
            <li key={phase} className="relative flex flex-col items-center text-center" aria-current={state === "now" ? "step" : undefined}>
              <span
                aria-hidden="true"
                className={`relative z-10 grid size-9 place-items-center rounded-[11px] ${
                  state === "done"
                    ? "bg-[var(--tlx-teal)]"
                    : state === "now"
                      ? "tlx-node-now bg-[var(--tlx-lime)] shadow-[0_0_0_4px_var(--tlx-paper),0_6px_18px_-4px_rgba(163,230,53,0.7)]"
                      : "bg-[var(--tlx-white)] shadow-[inset_0_0_0_2px_var(--tlx-line-strong)]"
                }`}
              >
                <span className={`size-2.5 rounded-[4px] ${state === "next" ? "bg-[var(--tlx-line-strong)]" : "bg-[var(--tlx-ink)]"}`} />
              </span>
              <span className={`mt-3 text-[0.98rem] font-bold leading-tight ${state === "next" ? "text-[var(--tlx-ink-muted)]" : "text-[var(--tlx-ink)]"}`}>
                {LABELS[phase]}
              </span>
              <span
                className={`mt-1 text-[0.8rem] font-semibold ${state === "now" ? "text-[var(--tlx-teal-text)]" : "text-[var(--tlx-ink-muted)]"}`}
              >
                <span className="sr-only">{LABELS[phase]}: </span>
                {sub(phase, i)}
              </span>
            </li>
          );
        })}
      </ol>

      {parts && (
        <p className="mb-0 mt-6 flex flex-wrap items-baseline gap-x-3 text-[var(--tlx-ink-muted)]" role="timer" aria-live="off">
          <span className="text-[0.95rem]">Construction starts in</span>
          <span className="[font-family:var(--tlx-font-display)] text-[clamp(1.6rem,4vw,2.2rem)] font-extrabold tracking-[-0.02em] text-[var(--tlx-ink)] [font-variant-numeric:tabular-nums]">
            <Roll value={String(parts.d)} />
            <span className="text-[var(--tlx-ink-muted)]">d </span>
            <Roll value={pad(parts.h)} />
            <span className="text-[var(--tlx-ink-muted)]">:</span>
            <Roll value={pad(parts.m)} />
            <span className="text-[var(--tlx-ink-muted)]">:</span>
            <Roll value={pad(parts.s)} />
          </span>
        </p>
      )}
    </div>
  );
}
