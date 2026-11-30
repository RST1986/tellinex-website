import type { ReactNode } from "react";
import { FileWarning } from "lucide-react";
import LegalNoticeLinks from "../LegalNoticeLinks";
import { Container, PageHeader } from "./ui";

export default function LegalPage({
  eyebrow,
  title,
  lead,
  draft,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  draft: boolean;
  children: ReactNode;
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} lead={lead}>
        {draft && (
          <p className="mb-0 mt-7 inline-flex items-start gap-3 rounded-[14px] bg-[var(--tlx-white)] px-4 py-3 text-[0.95rem] leading-snug text-[var(--tlx-ink-2)] shadow-[inset_0_0_0_1px_var(--tlx-line)]">
            <FileWarning aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-[var(--tlx-teal-text)]" />
            <span>
              <strong>Draft under legal review.</strong> This is not legal advice and not yet an approved policy.
            </span>
          </p>
        )}
      </PageHeader>
      <Container className="py-14">
        <div className="max-w-[720px] [&_h2]:mb-3 [&_h2]:mt-12 [&_h2]:text-[1.35rem] [&_h2]:font-extrabold [&_h2]:tracking-[-0.015em] [&_h2:first-child]:mt-0 [&_li]:mb-2 [&_p]:mb-4 [&_p]:mt-0 [&_p]:text-[1.02rem] [&_p]:leading-[1.75] [&_p]:text-[var(--tlx-ink-2)] [&_ul]:mb-4 [&_ul]:pl-5 [&_ul]:text-[1.02rem] [&_ul]:leading-[1.7] [&_ul]:text-[var(--tlx-ink-2)] [&_a]:font-semibold [&_a]:text-[var(--tlx-teal-text)] [&_a]:underline [&_a]:underline-offset-4">
          {children}
        </div>
        <LegalNoticeLinks />
      </Container>
    </>
  );
}
