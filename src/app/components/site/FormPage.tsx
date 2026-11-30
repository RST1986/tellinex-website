import type { ReactNode } from "react";
import { Check } from "lucide-react";
import LegalNoticeLinks from "../LegalNoticeLinks";
import { Container, Eyebrow } from "./ui";

/** Two-column form page: what this is (and is not) on the left, the form on the right. */
export default function FormPage({
  eyebrow,
  title,
  lead,
  points,
  aside,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: ReactNode;
  points: string[];
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Container className="grid gap-10 pb-20 pt-12 sm:pt-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:pb-28">
      <div className="lg:sticky lg:top-[104px] lg:self-start">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mb-0 mt-4 text-[clamp(2.1rem,4.6vw,3.25rem)] font-extrabold leading-[1.04] tracking-[-0.035em]">{title}</h1>
        <p className="mb-0 mt-5 max-w-[460px] text-[1.08rem] leading-relaxed text-[var(--tlx-ink-muted)]">{lead}</p>
        <ul className="mb-0 mt-8 space-y-3 p-0">
          {points.map((point) => (
            <li key={point} className="flex list-none items-start gap-3 text-[1rem] leading-snug text-[var(--tlx-ink-2)]">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--tlx-lime-soft)]">
                <Check aria-hidden="true" size={14} strokeWidth={3} />
              </span>
              {point}
            </li>
          ))}
        </ul>
        {aside}
      </div>
      <div>
        {children}
        <LegalNoticeLinks />
      </div>
    </Container>
  );
}

/** White card that holds a form. */
export function FormCard({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-[var(--tlx-radius-lg)] bg-[var(--tlx-white)] p-6 shadow-[var(--tlx-shadow-card)] sm:p-9">{children}</div>
  );
}
