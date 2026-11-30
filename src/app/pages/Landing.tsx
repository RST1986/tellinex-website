import { Plus } from "lucide-react";
import UndergroundIllustration from "../components/site/UndergroundIllustration";
import StormStory from "../components/site/stories/StormStory";
import BuildTracker from "../components/site/BuildTracker";
import { ButtonLink, Container, StatusLine } from "../components/site/ui";
import { useRevealSafe } from "../lib/useRevealSafe";
import { COMPANY, SYMMETRICAL_SPEED_INTENT } from "../content/commercialFacts";
import { LANDING_FAQ } from "../content/site";

const PLANNED = [
  { title: "Homes", text: "Fibre to the home, designed around symmetrical, gigabit-class speeds." },
  { title: "Businesses", text: "Business connectivity for shops, offices and hotels." },
  { title: "Large organisations", text: "Dedicated circuits and dark fibre, designed per organisation." },
  { title: "Operators", text: "Wholesale transport and tower backhaul, with open access as the design intent." },
];

const H2 = "m-0 text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em]";

/** SITE_MODE="landing": one page, no forms, no personal data collected. */
export default function Landing() {
  useRevealSafe();

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-8 sm:pt-14 md:pb-24 lg:pt-16">
        <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <h1 className="m-0 max-w-[12ch] text-[clamp(2.35rem,7vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[var(--tlx-ink)]">
              Fibre for Jamaica, <span className="text-[var(--tlx-teal-text)]">built under the road.</span>
            </h1>
            <p className="mb-0 mt-5 max-w-[540px] text-[1.04rem] leading-[1.6] text-[var(--tlx-ink-2)] sm:mt-6 sm:text-[1.22rem] sm:leading-[1.65]">
              Tellinex is designing an underground-first fibre network for homes, businesses and operators across
              Jamaica. Our full website opens when construction starts.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row">
              <ButtonLink to={`mailto:${COMPANY.publicEmail}`} arrow>
                Talk to us
              </ButtonLink>
              <ButtonLink to={`mailto:${COMPANY.enterpriseEmail}`} variant="outline">
                Partners &amp; operators
              </ButtonLink>
            </div>
            <div className="mt-8 max-w-[540px] border-t border-[var(--tlx-line)] pt-6 sm:mt-10 sm:pt-7">
              <BuildTracker />
            </div>
            <div className="mt-6">
              <StatusLine>Pre-launch: no service, registrations or payments yet.</StatusLine>
            </div>
          </div>

          <figure className="reveal-safe relative m-0">
            <div className="rounded-[28px] bg-[var(--tlx-white)] p-3 shadow-[var(--tlx-shadow-pop)] sm:p-4">
              <UndergroundIllustration className="h-auto w-full" />
            </div>
            <figcaption className="mt-4 px-2 text-[0.95rem] text-[var(--tlx-ink-muted)]">
              How the design principle works on a street. A diagram, not a drawing of a built asset.
            </figcaption>
          </figure>
        </Container>
      </section>

      <StormStory />

      <section aria-labelledby="planned-heading" className="py-20 md:py-28">
        <Container>
          <div className="grid gap-6 md:grid-cols-[1fr_1.4fr] md:items-end">
            <h2 id="planned-heading" className={H2}>
              Who we are designing for.
            </h2>
            <p className="m-0 max-w-[560px] text-[1.08rem] leading-relaxed text-[var(--tlx-ink-muted)]">
              {SYMMETRICAL_SPEED_INTENT.value} Services, coverage and prices will be confirmed before anything
              launches.
            </p>
          </div>
          <ul className="m-0 mt-12 list-none border-t border-[var(--tlx-line)] p-0">
            {PLANNED.map(({ title, text }) => (
              <li
                key={title}
                className="grid gap-x-8 gap-y-1 border-b border-[var(--tlx-line)] py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
              >
                <span className="text-[clamp(1.35rem,2.4vw,1.75rem)] font-extrabold tracking-[-0.02em]">{title}</span>
                <span className="text-[1.02rem] leading-relaxed text-[var(--tlx-ink-muted)]">{text}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="faq-heading" className="pb-20 md:pb-28">
        <Container className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <h2 id="faq-heading" className={H2}>
            Questions.
          </h2>
          <div className="border-t border-[var(--tlx-line)] [&>details]:border-b [&>details]:border-[var(--tlx-line)]">
            {LANDING_FAQ.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.12rem] font-bold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus
                    aria-hidden="true"
                    size={22}
                    className="shrink-0 text-[var(--tlx-ink-muted)] transition-transform duration-200 group-open:rotate-45"
                  />
                </summary>
                <p className="m-0 max-w-[640px] pb-6 text-[1.02rem] leading-relaxed text-[var(--tlx-ink-muted)]">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="cta-heading" className="px-5 pb-20 sm:px-8 md:pb-28">
        <div className="mx-auto max-w-[1200px] overflow-hidden rounded-[32px] bg-[var(--tlx-lime)] px-7 py-14 sm:px-14 md:py-20">
          <div className="grid items-end gap-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 id="cta-heading" className="m-0 text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-[var(--tlx-ink)]">
                Building in Jamaica with us?
              </h2>
              <p className="mb-0 mt-4 max-w-[520px] text-[1.08rem] leading-relaxed text-[var(--tlx-ink)]">
                Operators, developers, landlords, contractors and investors: tell us what you are working on.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
              <ButtonLink to={`mailto:${COMPANY.enterpriseEmail}`} variant="dark" arrow>
                {COMPANY.enterpriseEmail}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
