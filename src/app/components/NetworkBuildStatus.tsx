import {
  LAUNCH_STATE,
  PUBLIC_LAUNCH_DATE,
  PILOT_CORRIDOR,
  CURRENT_COVERAGE,
  NATIONAL_EXPANSION,
  NETWORK_DESIGN_PRINCIPLE,
} from "../content/commercialFacts";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

/**
 * Architecture-only public network-build status.
 * No fabricated percentages. No live coverage map. No dates unless PUBLIC_LAUNCH_DATE is approved.
 * Machine-readable state is exposed as data attributes; people read plain language.
 */
const STEPS = [
  { key: "design", label: "Design principle", state: "In place", text: NETWORK_DESIGN_PRINCIPLE.value, current: false },
  { key: "build", label: "Building the network", state: "Now", text: CURRENT_COVERAGE.value, current: true },
  { key: "pilot", label: "Pilot corridor", state: "Next", text: PILOT_CORRIDOR.value, current: false },
  { key: "national", label: "National programme", state: "Later", text: NATIONAL_EXPANSION.value, current: false },
] as const;

export default function NetworkBuildStatus() {
  return (
    <section aria-labelledby="network-build-status-heading">
      <Card data-launch-state={LAUNCH_STATE}
        data-commercial-state="COMMERCIAL_LIVE=NO"
        className="gap-0 rounded-[var(--tlx-radius-lg)] border-[var(--tlx-border-interactive)] bg-[var(--tlx-surface)] text-[var(--tlx-ink)] shadow-[var(--tlx-shadow-card)]"
      >
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 px-6 pt-7 sm:px-8">
          <CardTitle
            id="network-build-status-heading"
            role="heading"
            aria-level={3}
            className="text-[1.5rem] font-extrabold leading-tight tracking-[-0.02em] text-[var(--tlx-ink)]"
          >
            Where the build is
          </CardTitle>
          <Badge
            variant="outline"
            className="rounded-full border-[var(--tlx-line-strong)] bg-[var(--tlx-lime-soft)] px-3 py-1 text-[0.8rem] font-semibold text-[var(--tlx-ink)]"
          >
            No live service yet
          </Badge>
        </CardHeader>
        <CardContent className="px-6 pb-7 pt-5 sm:px-8">
          <ol className="relative m-0 list-none p-0">
            {STEPS.map((step, index) => (
              <li key={step.key} className="relative grid grid-cols-[28px_1fr] gap-4 pb-6 last:pb-0">
                {index < STEPS.length - 1 && (
                  <span aria-hidden="true" className="absolute left-[13px] top-7 h-[calc(100%-20px)] w-[2px] bg-[var(--tlx-line)]" />
                )}
                <span
                  aria-hidden="true"
                  className={`relative mt-0.5 flex h-7 w-7 items-center justify-center rounded-full ${
                    step.current
                      ? "bg-[var(--tlx-ink)]"
                      : index === 0
                        ? "bg-[var(--tlx-teal-soft)]"
                        : "bg-[var(--tlx-white)] shadow-[inset_0_0_0_2px_var(--tlx-line-strong)]"
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      step.current ? "status-dot bg-[var(--tlx-lime)]" : index === 0 ? "bg-[var(--tlx-teal-text)]" : "bg-[var(--tlx-line-strong)]"
                    }`}
                  />
                </span>
                <div>
                  <p className="m-0 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-[1.02rem] font-bold text-[var(--tlx-ink)]">{step.label}</span>
                    <span
                      className={`text-[0.78rem] font-bold uppercase tracking-[0.12em] ${
                        step.current ? "text-[var(--tlx-teal-text)]" : "text-[var(--tlx-ink-muted)]"
                      }`}
                    >
                      {step.state}
                    </span>
                  </p>
                  <p className="m-0 mt-1 text-[0.95rem] leading-relaxed text-[var(--tlx-ink-muted)]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 border-t border-[var(--tlx-line)] pt-5 text-[0.9rem] leading-relaxed text-[var(--tlx-ink-muted)]">
            <p className="m-0">
              {PUBLIC_LAUNCH_DATE ? `Public launch date: ${PUBLIC_LAUNCH_DATE}.` : "No public launch date has been announced."}
            </p>
            <p className="m-0 mt-1">
              No public completion percentage is published. Milestones appear here only once they are approved.
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
