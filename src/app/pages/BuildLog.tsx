import { useEffect, useState } from "react";
import { Container, PageHeader, StatusLine } from "../components/site/ui";

const SB_URL = import.meta.env.VITE_SUPABASE_URL || "https://egztpclpcnizcdtfugsv.supabase.co";
const SB_ANON = import.meta.env.VITE_SUPABASE_ANON_KEY || "";
const LEDGER_FIELDS = "duct_metres_laid,chambers_installed,premises_passed,permits_granted,approved_at";

/** One founder-approved snapshot. Aggregate counts only — no locations, corridors or future dates. */
type LedgerSnapshot = {
  ductMetresLaid: number;
  chambersInstalled: number;
  premisesPassed: number;
  permitsGranted: number;
  approvedAt: Date;
};

const count = (value: unknown): number | null =>
  typeof value === "number" && Number.isFinite(value) && value >= 0 ? Math.floor(value) : null;

/** Fails closed: any missing or malformed field means nothing is shown. */
export function parseLedgerRow(row: unknown): LedgerSnapshot | null {
  if (!row || typeof row !== "object") return null;
  const r = row as Record<string, unknown>;
  const duct = count(r.duct_metres_laid);
  const chambers = count(r.chambers_installed);
  const premises = count(r.premises_passed);
  const permits = count(r.permits_granted);
  const approvedAt = typeof r.approved_at === "string" ? new Date(r.approved_at) : null;
  if (duct === null || chambers === null || premises === null || permits === null) return null;
  if (!approvedAt || Number.isNaN(approvedAt.getTime())) return null;
  if (duct + chambers + premises + permits === 0) return null; // a ledger at zero is not published
  return { ductMetresLaid: duct, chambersInstalled: chambers, premisesPassed: premises, permitsGranted: permits, approvedAt };
}

const nf = new Intl.NumberFormat("en-JM");
const df = new Intl.DateTimeFormat("en-JM", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Jamaica" });

export default function BuildLog() {
  const [snapshot, setSnapshot] = useState<LedgerSnapshot | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "unavailable">("loading");

  useEffect(() => {
    const controller = new AbortController();
    if (!SB_ANON) {
      setState("unavailable");
      return;
    }
    fetch(`${SB_URL}/rest/v1/v_public_build_ledger?select=${LEDGER_FIELDS}&limit=1`, {
      headers: { apikey: SB_ANON, Authorization: `Bearer ${SB_ANON}` },
      signal: controller.signal,
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`Build ledger request failed: ${r.status}`))))
      .then((rows: unknown) => {
        const parsed = Array.isArray(rows) ? parseLedgerRow(rows[0]) : null;
        setSnapshot(parsed);
        setState(parsed ? "ready" : "unavailable");
      })
      .catch((error: unknown) => {
        if ((error as { name?: string })?.name === "AbortError") return;
        console.error("Unable to load build ledger", error);
        setState("unavailable");
      });
    return () => controller.abort();
  }, []);

  const metrics = snapshot
    ? [
        { label: "Metres of duct laid underground", value: nf.format(snapshot.ductMetresLaid) },
        { label: "Chambers installed", value: nf.format(snapshot.chambersInstalled) },
        { label: "Premises passed", value: nf.format(snapshot.premisesPassed) },
        { label: "Road-opening permits granted", value: nf.format(snapshot.permitsGranted) },
      ]
    : [];

  return (
    <>
      <PageHeader
        title="Build log"
        lead="What we have actually built, counted in our operations system and approved before it is published. Totals for Jamaica only: no locations."
      />
      <section className="py-14 sm:py-20" aria-busy={state === "loading"}>
        <Container>
          {state === "ready" && snapshot && (
            <>
              <dl className="m-0 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--tlx-radius-lg)] border border-[var(--tlx-line)] bg-[var(--tlx-line)] sm:grid-cols-2">
                {metrics.map((m) => (
                  <div key={m.label} className="flex flex-col-reverse gap-2 bg-[var(--tlx-white)] p-6 sm:p-8">
                    <dt className="text-[0.98rem] text-[var(--tlx-ink-muted)]">{m.label}</dt>
                    <dd className="m-0 [font-family:var(--tlx-font-display)] text-[clamp(2.2rem,5vw,3.4rem)] font-extrabold leading-none tracking-[-0.03em] text-[var(--tlx-ink)] [font-variant-numeric:tabular-nums]">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6">
                <StatusLine>
                  Approved figures as of <time dateTime={snapshot.approvedAt.toISOString()}>{df.format(snapshot.approvedAt)}</time>
                </StatusLine>
              </div>
            </>
          )}
          {state === "loading" && <p className="m-0 text-[var(--tlx-ink-muted)]" role="status">Loading the latest approved figures…</p>}
          {state === "unavailable" && (
            <p className="m-0 max-w-[60ch] text-[1.05rem] text-[var(--tlx-ink-2)]" role="status">
              The build log is temporarily unavailable. Please check back later.
            </p>
          )}
          <p className="mb-0 mt-10 max-w-[68ch] text-[0.95rem] leading-relaxed text-[var(--tlx-ink-muted)]">
            These are construction counts, not service. A premise passed means fibre runs past it in the street; it does
            not mean service is available there. No dates of future work are published.
          </p>
        </Container>
      </section>
    </>
  );
}
