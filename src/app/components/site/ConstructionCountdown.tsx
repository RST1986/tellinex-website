import { useEffect, useState } from "react";
import { CONSTRUCTION_START } from "../../content/commercialFacts";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function partsUntil(target: number, now: number): Parts | null {
  const ms = target - now;
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 };
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Countdown to CONSTRUCTION_START. With no approved date it shows dashes and
 * "date to be announced" — it never invents one. Renders the same static markup on the
 * server and first client paint (no hydration mismatch), then ticks once a second.
 */
export default function ConstructionCountdown() {
  const iso = CONSTRUCTION_START.value;
  const target = iso ? Date.parse(iso) : NaN;
  const hasDate = Number.isFinite(target);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    if (!hasDate) return;
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [hasDate]);

  const parts = hasDate && now !== null ? partsUntil(target, now) : null;
  const started = hasDate && now !== null && parts === null;

  const cells: [string, string][] = [
    ["Days", parts ? String(parts.days) : "–"],
    ["Hours", parts ? pad(parts.hours) : "–"],
    ["Minutes", parts ? pad(parts.minutes) : "–"],
    ["Seconds", parts ? pad(parts.seconds) : "–"],
  ];

  const dateLabel = hasDate
    ? new Intl.DateTimeFormat("en-JM", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Jamaica" }).format(target)
    : null;

  return (
    <div className="rounded-[20px] bg-[var(--tlx-night)] p-5 text-[var(--tlx-paper)] sm:p-6">
      <p className="m-0 text-[0.95rem] font-semibold text-[var(--tlx-night-text)]">
        {started ? "Construction has started." : "Construction starts in"}
      </p>
      {!started && (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3" role="timer" aria-label={hasDate ? `Countdown to ${dateLabel}` : "Construction start date to be announced"}>
          {cells.map(([label, value]) => (
            <div key={label} className="rounded-[14px] bg-[var(--tlx-night-2)] px-2 py-3 text-center">
              <span
                aria-hidden="true"
                className="block [font-family:var(--tlx-font-display)] text-[clamp(1.6rem,4.2vw,2.4rem)] font-extrabold leading-none tracking-[-0.02em] [font-variant-numeric:tabular-nums]"
              >
                {value}
              </span>
              <span aria-hidden="true" className="mt-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.06em] sm:text-[0.75rem] sm:tracking-[0.12em] text-[var(--tlx-night-text)]">
                {label}
              </span>
            </div>
          ))}
        </div>
      )}
      <p className="mb-0 mt-3 text-[0.9rem] text-[var(--tlx-night-text)]">
        {hasDate ? `Planned start: ${dateLabel}. Dates can change.` : "Date to be announced."}
      </p>
    </div>
  );
}
