export default function LegalNoticeLinks() {
  return (
    <p className="mt-10 text-center [font-family:var(--tlx-font-sans)] text-[0.85rem] text-[var(--tlx-text-low)]">
      <a href="/privacy" className="font-semibold text-[var(--tlx-primary)] underline-offset-4 hover:underline">
        Privacy
      </a>
      <span className="mx-2">·</span>
      <a href="/terms" className="font-semibold text-[var(--tlx-primary)] underline-offset-4 hover:underline">
        Terms
      </a>
      <span className="mx-2">·</span>
      <span>Draft — legal review required</span>
    </p>
  );
}
