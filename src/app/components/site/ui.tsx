import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router";
import { AlertCircle, ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { cn } from "../ui/utils";

/* ─── Layout ─── */

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-8", className)}>{children}</div>;
}

export function Eyebrow({ children, tone = "teal" }: { children: ReactNode; tone?: "teal" | "lime" | "night" }) {
  return (
    <p
      className={cn(
        "m-0 text-[0.78rem] font-bold uppercase tracking-[0.14em]",
        tone === "teal" && "text-[var(--tlx-teal-text)]",
        tone === "lime" && "text-[var(--tlx-lime)]",
        tone === "night" && "text-[var(--tlx-night-text)]",
      )}
    >
      {children}
    </p>
  );
}

/** Honest pre-launch state, written for people. */
export function StatusPill({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.82rem] font-semibold",
        tone === "light"
          ? "bg-[var(--tlx-white)] text-[var(--tlx-ink)] shadow-[inset_0_0_0_1px_var(--tlx-line)]"
          : "bg-[var(--tlx-night-2)] text-[var(--tlx-paper)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]",
      )}
    >
      <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
        <span className="status-dot absolute inset-0 rounded-full bg-[var(--tlx-lime)]" />
        <span className="relative h-2.5 w-2.5 rounded-full bg-[var(--tlx-lime)] shadow-[0_0_0_2px_rgba(163,230,53,0.25)]" />
      </span>
      {children}
    </span>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-[var(--tlx-line)] bg-[var(--tlx-paper)] pb-12 pt-14 sm:pb-16 sm:pt-20">
      <Container>
        <div className="max-w-[760px]">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mb-0 mt-4 text-[clamp(2.25rem,5.2vw,3.75rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--tlx-ink)]">
            {title}
          </h1>
          {lead && (
            <p className="mb-0 mt-5 max-w-[620px] text-[1.125rem] leading-[1.65] text-[var(--tlx-ink-muted)]">{lead}</p>
          )}
          {children}
        </div>
      </Container>
    </header>
  );
}

/* ─── Actions ─── */

const BUTTON_BASE =
  "inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[0.98rem] font-bold no-underline transition-[transform,background-color,box-shadow] duration-200 [transition-timing-function:var(--tlx-ease)] active:scale-[0.98]";

export const BUTTON_VARIANTS = {
  primary:
    "bg-[var(--tlx-lime)] text-[var(--tlx-ink)] shadow-[inset_0_-2px_0_rgba(11,31,42,0.12)] hover:bg-[#b4ee55]",
  dark: "bg-[var(--tlx-ink)] text-[var(--tlx-paper)] hover:bg-[var(--tlx-night-2)]",
  outline:
    "bg-transparent text-[var(--tlx-ink)] shadow-[inset_0_0_0_1.5px_var(--tlx-line-strong)] hover:shadow-[inset_0_0_0_1.5px_var(--tlx-ink)]",
  ghostDark:
    "bg-transparent text-[var(--tlx-paper)] shadow-[inset_0_0_0_1.5px_rgba(247,244,236,0.28)] hover:shadow-[inset_0_0_0_1.5px_var(--tlx-paper)]",
} as const;

export function ButtonLink({
  to,
  variant = "primary",
  arrow = false,
  className,
  children,
}: {
  to: string;
  variant?: keyof typeof BUTTON_VARIANTS;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const classes = cn(BUTTON_BASE, BUTTON_VARIANTS[variant], className);
  const content = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden="true" size={18} strokeWidth={2.25} />}
    </>
  );
  if (/^(mailto:|https?:)/.test(to)) {
    return (
      <a href={to} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link to={to} className={classes}>
      {content}
    </Link>
  );
}

export function SubmitButton({
  busy,
  disabled,
  children,
  busyLabel = "Sending…",
}: {
  busy: boolean;
  disabled?: boolean;
  children: ReactNode;
  busyLabel?: string;
}) {
  return (
    <button
      type="submit"
      disabled={busy || disabled}
      aria-busy={busy}
      className={cn(
        BUTTON_BASE,
        BUTTON_VARIANTS.primary,
        "w-full cursor-pointer border-0 text-[1rem] disabled:cursor-not-allowed disabled:opacity-55 disabled:active:scale-100",
      )}
    >
      {busy ? busyLabel : children}
    </button>
  );
}

/* ─── Surfaces ─── */

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-[var(--tlx-radius-lg)] bg-[var(--tlx-white)] p-6 shadow-[var(--tlx-shadow-card)] sm:p-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ─── Forms ─── */

const CONTROL =
  "block w-full min-h-12 rounded-[12px] border border-[var(--tlx-line-strong)] bg-[var(--tlx-white)] px-4 text-[1rem] text-[var(--tlx-ink)] shadow-[0_1px_0_rgba(11,31,42,0.03)] outline-none transition-[border-color,box-shadow] duration-150 hover:border-[#b9b19e] focus:border-[var(--tlx-teal-text)] focus:shadow-[0_0_0_4px_var(--tlx-teal-soft)] focus-visible:outline-none";

export function Field({
  id,
  label,
  hint,
  required,
  className,
  children,
}: {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-[0.92rem] font-semibold leading-tight text-[var(--tlx-ink)]">
        {label}
        {required ? (
          <span className="ml-1 text-[var(--tlx-ink-muted)]">
            <span aria-hidden="true">*</span>
            <span className="sr-only">(required)</span>
          </span>
        ) : (
          <span className="ml-1.5 text-[0.82rem] font-medium text-[var(--tlx-ink-muted)]">optional</span>
        )}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="m-0 text-[0.84rem] leading-snug text-[var(--tlx-ink-muted)]">
          {hint}
        </p>
      )}
    </div>
  );
}

export function TextInput({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(CONTROL, "py-3", className)} {...props} />;
}

export function TextArea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(CONTROL, "min-h-[120px] resize-y py-3 leading-relaxed", className)} {...props} />;
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select className={cn(CONTROL, "cursor-pointer appearance-none py-3 pr-11", className)} {...props}>
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        size={18}
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--tlx-ink-muted)]"
      />
    </div>
  );
}

export function ChoiceChip({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
}) {
  return (
    <label
      className={cn(
        "flex min-h-11 cursor-pointer select-none items-center gap-2.5 rounded-[12px] border px-3.5 py-2 text-[0.92rem] font-medium transition-colors",
        checked
          ? "border-[var(--tlx-ink)] bg-[var(--tlx-lime-soft)] text-[var(--tlx-ink)]"
          : "border-[var(--tlx-line-strong)] bg-[var(--tlx-white)] text-[var(--tlx-ink-2)] hover:border-[#b9b19e]",
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-[18px] w-[18px] shrink-0 cursor-pointer accent-[var(--tlx-ink)]"
      />
      {children}
    </label>
  );
}

/** Error message. Render inside the page's persistent `role="alert"` region. */
export function FormError({ message }: { message: string }) {
  return (
    <div
      className="flex items-start gap-3 rounded-[12px] bg-[var(--tlx-danger-soft)] px-4 py-3 text-[0.92rem] leading-snug text-[var(--tlx-danger)] shadow-[inset_0_0_0_1px_rgba(180,35,24,0.25)]"
    >
      <AlertCircle aria-hidden="true" size={18} className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

export function FormSuccess({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div role="status" className="rounded-[var(--tlx-radius-lg)] bg-[var(--tlx-white)] p-8 text-center shadow-[var(--tlx-shadow-card)] sm:p-12">
      <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--tlx-lime-soft)]">
        <CheckCircle2 aria-hidden="true" size={28} className="text-[var(--tlx-ink)]" />
      </span>
      <p className="m-0 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-[var(--tlx-teal-text)]">{eyebrow}</p>
      <h2 className="mb-0 mt-2 text-[1.6rem] font-extrabold tracking-[-0.02em] text-[var(--tlx-ink)]">{title}</h2>
      <div className="mx-auto mt-3 max-w-[460px] text-[1rem] leading-relaxed text-[var(--tlx-ink-muted)]">{children}</div>
    </div>
  );
}

/** Small print under a form: what the submission is and is not. */
export function FormNote({ children }: { children: ReactNode }) {
  return <p className="m-0 text-center text-[0.84rem] leading-snug text-[var(--tlx-ink-muted)]">{children}</p>;
}
