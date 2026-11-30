import { Link } from "react-router";
import { ArrowRight, CloudLightning, Plus, ShieldCheck } from "lucide-react";
import NetworkBuildStatus from "../components/NetworkBuildStatus";
import UndergroundIllustration from "../components/site/UndergroundIllustration";
import { ButtonLink, Container, StatusLine } from "../components/site/ui";
import { useRevealSafe } from "../lib/useRevealSafe";
import { FAQ } from "../content/site";
import { PILOT_CORRIDOR, SYMMETRICAL_SPEED_INTENT } from "../content/commercialFacts";

const PILLARS = [
  {
    title: "Underground-first",
    text: "Fibre in ducts under the road, placed by micro-trenching. Designed to keep the network off poles and out of the wind.",
  },
  {
    title: "Gigabit-class, both ways",
    text: SYMMETRICAL_SPEED_INTENT.value,
  },
  {
    title: "One network, many uses",
    text: "Homes, businesses, enterprise circuits and wholesale transport designed on the same underground plant.",
  },
];

const SERVICES = [
  { title: "Residential fibre", audience: "Homes", text: "Fibre to your home, designed around symmetrical, gigabit-class speeds." },
  { title: "Business fibre", audience: "Shops, offices, hotels", text: "Dedicated business connectivity, with fault-response targets set before launch." },
  { title: "Enterprise", audience: "Large organisations, government", text: "Dedicated circuits and dark fibre, designed per organisation." },
  { title: "Wholesale & backhaul", audience: "Carriers and operators", text: "Transport and tower fibre, with open access as the design intent." },
];

const H2 = "m-0 text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em]";

export default function Home() {
  useRevealSafe();

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden pb-16 pt-10 sm:pt-16 md:pb-24 lg:pt-20">
        <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <h1 className="m-0 max-w-[11ch] text-[clamp(2.75rem,7vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[var(--tlx-ink)]">
              Fibre for Jamaica, <span className="text-[var(--tlx-teal-text)]">built underground.</span>
            </h1>
            <p className="mb-0 mt-6 max-w-[540px] text-[1.15rem] leading-[1.65] text-[var(--tlx-ink-2)] sm:text-[1.22rem]">
              Building resilient digital infrastructure in Jamaica. {PILOT_CORRIDOR.value} Register your interest and
              help decide where we build next.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/register" arrow>
                Register interest
              </ButtonLink>
              <ButtonLink to="/availability" variant="outline">
                Check your address
              </ButtonLink>
            </div>
            <div className="mt-7">
              <StatusLine>Pre-launch: the network is being built. Registering is free and not a contract.</StatusLine>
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

      {/* ─── WHAT WE'RE BUILDING ───
          data-positioning carries the governed positioning marker checked by the commercial-readiness mutants. */}
      <section
        aria-labelledby="pillars-heading"
        data-positioning="JAMAICA DIGITAL INFRASTRUCTURE"
        className="border-y border-[var(--tlx-line)] bg-[var(--tlx-white)] py-16 md:py-24"
      >
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <h2 id="pillars-heading" className={`${H2} max-w-[14ch]`}>
            Built for the conditions Jamaica actually gets.
          </h2>
          <dl className="m-0 divide-y divide-[var(--tlx-line)] border-y border-[var(--tlx-line)]">
            {PILLARS.map(({ title, text }) => (
              <div key={title} className="grid gap-2 py-6 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-8">
                <dt className="text-[1.15rem] font-bold tracking-[-0.01em]">{title}</dt>
                <dd className="m-0 text-[1rem] leading-relaxed text-[var(--tlx-ink-muted)]">{text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ─── WHY UNDERGROUND ─── */}
      <section aria-labelledby="underground-heading" className="bg-[var(--tlx-night)] py-20 text-[var(--tlx-paper)] md:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <h2 id="underground-heading" className="m-0 text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
              Cable on poles is exposed to every storm. We are putting ours under the road.
            </h2>
            <p className="mb-0 mt-6 max-w-[520px] text-[1.08rem] leading-relaxed text-[var(--tlx-night-text)]">
              Our design principle is underground, micro-trenched fibre, intended to reduce storm exposure compared
              with aerial plant. It is a design principle, not a guarantee against every storm, and not a claim that
              the national network is already built.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[var(--tlx-radius-lg)] bg-[var(--tlx-night-2)] p-7">
              <CloudLightning aria-hidden="true" size={26} className="text-[var(--tlx-night-text)]" />
              <h3 className="mb-0 mt-5 text-[1.15rem] font-bold">On poles</h3>
              <ul className="mb-0 mt-3 space-y-2 pl-5 text-[0.98rem] leading-relaxed text-[var(--tlx-night-text)]">
                <li>Exposed to wind and flying debris</li>
                <li>Brought down by falling trees and poles</li>
                <li>Hit by vehicles and tall loads</li>
              </ul>
            </div>
            <div className="rounded-[var(--tlx-radius-lg)] bg-[var(--tlx-lime)] p-7 text-[var(--tlx-ink)]">
              <ShieldCheck aria-hidden="true" size={26} />
              <h3 className="mb-0 mt-5 text-[1.15rem] font-bold">Under the road</h3>
              <ul className="mb-0 mt-3 space-y-2 pl-5 text-[0.98rem] leading-relaxed">
                <li>Fibre runs in a protective duct</li>
                <li>Out of the wind and off the poles</li>
                <li>Narrow micro-trench, quick reinstatement</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* ─── BUILD STATUS ─── */}
      <section aria-labelledby="open-heading" className="py-20 md:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:pt-6">
            <h2 id="open-heading" className={H2}>
              We only publish what is true today.
            </h2>
            <p className="mb-0 mt-5 max-w-[480px] text-[1.05rem] leading-relaxed text-[var(--tlx-ink-muted)]">
              No countdown clocks, no invented coverage maps, no prices before they are real. When a milestone is
              approved, it appears here.
            </p>
            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-2 text-[1rem] font-bold text-[var(--tlx-teal-text)] no-underline hover:underline"
            >
              Who is building Tellinex <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
          <NetworkBuildStatus />
        </Container>
      </section>

      {/* ─── SERVICES ─── */}
      <section aria-labelledby="services-heading" className="border-y border-[var(--tlx-line)] bg-[var(--tlx-white)] py-20 md:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="services-heading" className={`${H2} max-w-[16ch]`}>
              One underground network, four ways to use it.
            </h2>
            <p className="m-0 max-w-[340px] text-[1rem] leading-relaxed text-[var(--tlx-ink-muted)]">
              All four are planned. None is live yet, and pricing is confirmed before launch.
            </p>
          </div>
          <ul className="m-0 mt-12 list-none border-t border-[var(--tlx-ink)] p-0">
            {SERVICES.map(({ title, audience, text }) => (
              <li key={title} className="border-b border-[var(--tlx-line)]">
                <Link
                  to="/services"
                  className="group grid items-baseline gap-x-8 gap-y-1 py-6 text-[var(--tlx-ink)] no-underline md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1.4fr)_auto]"
                >
                  <span className="text-[clamp(1.35rem,2.4vw,1.75rem)] font-extrabold tracking-[-0.02em] transition-colors group-hover:text-[var(--tlx-teal-text)]">
                    {title}
                  </span>
                  <span className="text-[0.95rem] font-semibold text-[var(--tlx-teal-text)]">{audience}</span>
                  <span className="text-[1rem] leading-relaxed text-[var(--tlx-ink-muted)]">{text}</span>
                  <ArrowRight
                    aria-hidden="true"
                    size={22}
                    className="hidden self-center transition-transform duration-200 group-hover:translate-x-1 md:block"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ─── FAQ ─── */}
      <section aria-labelledby="faq-heading" className="py-20 md:py-28">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 id="faq-heading" className={H2}>
              Straight answers.
            </h2>
            <p className="mb-0 mt-5 max-w-[380px] text-[1.02rem] leading-relaxed text-[var(--tlx-ink-muted)]">
              Something else? <Link to="/contact" className="font-bold text-[var(--tlx-teal-text)]">Ask us directly</Link>.
            </p>
          </div>
          <div className="divide-y divide-[var(--tlx-line)] border-y border-[var(--tlx-line)]">
            {FAQ.map((item) => (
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

      {/* ─── CTA ─── */}
      <section aria-labelledby="cta-heading" className="px-5 pb-20 sm:px-8 md:pb-28">
        <div className="mx-auto max-w-[1200px] overflow-hidden rounded-[32px] bg-[var(--tlx-lime)] px-7 py-14 sm:px-14 md:py-20">
          <div className="grid items-end gap-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 id="cta-heading" className="m-0 text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-[var(--tlx-ink)]">
                Want Tellinex on your street?
              </h2>
              <p className="mb-0 mt-4 max-w-[520px] text-[1.08rem] leading-relaxed text-[var(--tlx-ink)]">
                Every registration is a data point in our build plan. It takes a minute, costs nothing and commits you
                to nothing.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
              <ButtonLink to="/register" variant="dark" arrow>
                Register interest
              </ButtonLink>
              <ButtonLink to="/contact" variant="outline" className="shadow-[inset_0_0_0_1.5px_var(--tlx-ink)]">
                Business enquiry
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
