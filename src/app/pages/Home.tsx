import { Link } from "react-router";
import { ArrowRight, Building2, CloudLightning, Home as HomeIcon, Network, Plus, ShieldCheck, Waves, Zap } from "lucide-react";
import NetworkBuildStatus from "../components/NetworkBuildStatus";
import UndergroundIllustration from "../components/site/UndergroundIllustration";
import { ButtonLink, Container, Eyebrow, StatusPill } from "../components/site/ui";
import { useRevealSafe } from "../lib/useRevealSafe";
import { FAQ } from "../content/site";
import { PILOT_CORRIDOR, SYMMETRICAL_SPEED_INTENT } from "../content/commercialFacts";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Underground-first",
    text: "Fibre in ducts under the road, placed by micro-trenching. Designed to keep the network off poles and out of the wind.",
  },
  {
    icon: Zap,
    title: "Gigabit-class, both ways",
    text: SYMMETRICAL_SPEED_INTENT.value,
  },
  {
    icon: Network,
    title: "One network, many uses",
    text: "Homes, businesses, enterprise circuits and wholesale transport designed on the same underground plant.",
  },
];

const SERVICES = [
  { icon: HomeIcon, title: "Residential fibre", text: "Home connectivity designed around symmetrical, gigabit-class fibre." },
  { icon: Building2, title: "Business fibre", text: "Dedicated business connectivity with fault-response targets set before launch." },
  { icon: Network, title: "Enterprise", text: "Dedicated circuits and dark fibre, designed per organisation." },
  { icon: Waves, title: "Wholesale & backhaul", text: "Transport and tower fibre for carriers, on an open-access design intent." },
];

export default function Home() {
  useRevealSafe();

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden">
        <Container className="grid items-center gap-12 pb-16 pt-10 sm:pt-16 md:pb-24 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-20">
          <div>
            <StatusPill>Pre-launch · network being built</StatusPill>
            <h1 className="mb-0 mt-6 max-w-[11ch] text-[clamp(2.75rem,7vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-[var(--tlx-ink)]">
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
            <p className="mb-0 mt-4 text-[0.9rem] text-[var(--tlx-ink-muted)]">Free · not a contract · no payment taken</p>
          </div>

          <div className="reveal-safe relative">
            <div className="rounded-[28px] bg-[var(--tlx-white)] p-3 shadow-[var(--tlx-shadow-pop)] sm:p-4">
              <UndergroundIllustration className="h-auto w-full" />
            </div>
          </div>
        </Container>
      </section>

      {/* ─── WHAT WE'RE BUILDING ─── */}
      <section aria-labelledby="pillars-heading" className="border-y border-[var(--tlx-line)] bg-[var(--tlx-white)]">
        <Container className="py-16 md:py-20">
          <div className="max-w-[640px]">
            <Eyebrow>JAMAICA DIGITAL INFRASTRUCTURE</Eyebrow>
            <h2 id="pillars-heading" className="mb-0 mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
              Built for the conditions Jamaica actually gets.
            </h2>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {PILLARS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="reveal-safe">
                <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[var(--tlx-lime-soft)]">
                  <Icon aria-hidden="true" size={24} strokeWidth={1.9} className="text-[var(--tlx-ink)]" />
                </span>
                <h3 className="mb-0 mt-5 text-[1.25rem] font-bold tracking-[-0.01em]">{title}</h3>
                <p className="mb-0 mt-2 text-[1rem] leading-relaxed text-[var(--tlx-ink-muted)]">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ─── WHY UNDERGROUND ─── */}
      <section aria-labelledby="underground-heading" className="bg-[var(--tlx-night)] text-[var(--tlx-paper)]">
        <Container className="grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <Eyebrow tone="lime">Why underground</Eyebrow>
            <h2 id="underground-heading" className="mb-0 mt-3 text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
              Cable on poles is exposed to every storm. We are putting ours under the road.
            </h2>
            <p className="mb-0 mt-6 max-w-[520px] text-[1.08rem] leading-relaxed text-[var(--tlx-night-text)]">
              Our design principle is underground, micro-trenched fibre, intended to reduce storm exposure compared
              with aerial plant. It is a design principle, not a guarantee against every storm, and not a claim that
              the national network is already built.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="reveal-safe rounded-[var(--tlx-radius-lg)] bg-[var(--tlx-night-2)] p-7">
              <CloudLightning aria-hidden="true" size={26} className="text-[var(--tlx-night-text)]" />
              <h3 className="mb-0 mt-5 text-[1.15rem] font-bold">On poles</h3>
              <ul className="mb-0 mt-3 space-y-2 pl-5 text-[0.98rem] leading-relaxed text-[var(--tlx-night-text)]">
                <li>Exposed to wind and flying debris</li>
                <li>Brought down by falling trees and poles</li>
                <li>Hit by vehicles and tall loads</li>
              </ul>
            </div>
            <div className="reveal-safe rounded-[var(--tlx-radius-lg)] bg-[var(--tlx-lime)] p-7 text-[var(--tlx-ink)]">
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
      <section aria-labelledby="open-heading">
        <Container className="grid gap-12 py-20 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:pt-6">
            <Eyebrow>Built in the open</Eyebrow>
            <h2 id="open-heading" className="mb-0 mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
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
      <section aria-labelledby="services-heading" className="border-y border-[var(--tlx-line)] bg-[var(--tlx-white)]">
        <Container className="py-20 md:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[560px]">
              <Eyebrow>Planned services</Eyebrow>
              <h2 id="services-heading" className="mb-0 mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
                One underground network, four ways to use it.
              </h2>
            </div>
            <ButtonLink to="/services" variant="outline" arrow>
              See planned services
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map(({ icon: Icon, title, text }) => (
              <Link
                key={title}
                to="/services"
                className="reveal-safe group flex flex-col rounded-[var(--tlx-radius-lg)] bg-[var(--tlx-paper)] p-6 text-[var(--tlx-ink)] no-underline shadow-[inset_0_0_0_1px_var(--tlx-line)] transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[inset_0_0_0_1px_var(--tlx-line-strong),var(--tlx-shadow-card)]"
              >
                <Icon aria-hidden="true" size={26} strokeWidth={1.9} />
                <h3 className="mb-0 mt-6 text-[1.15rem] font-bold">{title}</h3>
                <p className="mb-0 mt-2 flex-1 text-[0.96rem] leading-relaxed text-[var(--tlx-ink-muted)]">{text}</p>
                <p className="mb-0 mt-5 text-[0.85rem] font-semibold text-[var(--tlx-ink-muted)]">Planned · pricing confirmed before launch</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ─── FAQ ─── */}
      <section aria-labelledby="faq-heading">
        <Container className="grid gap-10 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <h2 id="faq-heading" className="mb-0 mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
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
