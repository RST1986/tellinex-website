import NetworkBuildStatus from "../components/NetworkBuildStatus";
import LegalNoticeLinks from "../components/LegalNoticeLinks";
import { ButtonLink, Container, PageHeader } from "../components/site/ui";
import { BIOGRAPHIES, COMPANY } from "../content/commercialFacts";
import BuildStory from "../components/site/stories/BuildStory";

const VALUES = [
  {
    title: "Resilience first",
    text: "Underground, micro-trenched fibre is our design principle, intended to reduce storm exposure compared with cable on poles.",
  },
  {
    title: "Honest by default",
    text: "We publish what is true today. Plans are labelled as plans, targets as targets, and prices only once they are real. We do not publish fundraising totals, licence numbers or primacy claims until they are independently evidenced.",
  },
  {
    title: "Run like infrastructure",
    text: "This website only takes enquiries. Network operations run in separate, access-controlled Tellinex systems.",
  },
  {
    title: "Jamaica-first",
    text: "A Jamaican company building infrastructure for Jamaican homes, businesses and institutions.",
  },
];

const TEAM = [BIOGRAPHIES.omarGentles, BIOGRAPHIES.ruiSantos];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

export default function About() {
  return (
    <>
      <PageHeader
        title="Infrastructure Jamaica can rely on, built underground."
        lead="Tellinex Limited is a Jamaican company building fibre and digital infrastructure: a future fibre operator, enterprise connectivity provider and wholesale transport platform."
      />

      <section aria-labelledby="values-heading" className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 id="values-heading" className="m-0 max-w-[12ch] text-[clamp(1.8rem,3.4vw,2.5rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">
            Four principles we build by.
          </h2>
          <dl className="m-0 divide-y divide-[var(--tlx-line)] border-y border-[var(--tlx-line)]">
            {VALUES.map(({ title, text }) => (
              <div key={title} className="grid gap-2 py-6 sm:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] sm:gap-8">
                <dt className="text-[1.15rem] font-bold tracking-[-0.01em]">{title}</dt>
                <dd className="m-0 text-[1rem] leading-relaxed text-[var(--tlx-ink-muted)]">{text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <BuildStory />

      <section aria-labelledby="team-heading" className="border-y border-[var(--tlx-line)] bg-[var(--tlx-white)] py-16 md:py-24">
        <Container>
          <h2 id="team-heading" className="m-0 text-[clamp(1.8rem,3.4vw,2.5rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">
            The founders.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {TEAM.map((member) => (
              <article key={member.name} className="rounded-[var(--tlx-radius-lg)] bg-[var(--tlx-paper)] p-7 sm:p-9">
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[var(--tlx-ink)] text-[1.25rem] font-extrabold tracking-[0.02em] text-[var(--tlx-lime)]"
                  >
                    {initials(member.name)}
                  </span>
                  <div>
                    <h3 className="m-0 text-[1.35rem] font-extrabold tracking-[-0.01em]">{member.name}</h3>
                    <p className="m-0 mt-1 text-[0.95rem] font-semibold text-[var(--tlx-teal-text)]">{member.role}</p>
                  </div>
                </div>
                <p className="mb-0 mt-6 text-[1.02rem] leading-relaxed text-[var(--tlx-ink-2)]">{member.bio}</p>
              </article>
            ))}
          </div>
          <p className="mb-0 mt-6 text-[0.88rem] text-[var(--tlx-ink-muted)]">Biographies are provided by the founders.</p>
        </Container>
      </section>

      <section aria-labelledby="company-heading" className="pt-16 md:pt-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 id="company-heading" className="m-0 text-[clamp(1.8rem,3.4vw,2.5rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">
              {COMPANY.legalName}
            </h2>
            <dl className="mb-0 mt-8 grid grid-cols-[auto_1fr] gap-x-8 gap-y-4 text-[1rem]">
              <dt className="font-semibold text-[var(--tlx-ink-muted)]">Based in</dt>
              <dd className="m-0 font-semibold">{COMPANY.hqCity}</dd>
              <dt className="font-semibold text-[var(--tlx-ink-muted)]">General</dt>
              <dd className="m-0">
                <a href={`mailto:${COMPANY.publicEmail}`} className="font-semibold text-[var(--tlx-teal-text)]">
                  {COMPANY.publicEmail}
                </a>
              </dd>
              <dt className="font-semibold text-[var(--tlx-ink-muted)]">Enterprise</dt>
              <dd className="m-0">
                <a href={`mailto:${COMPANY.enterpriseEmail}`} className="font-semibold text-[var(--tlx-teal-text)]">
                  {COMPANY.enterpriseEmail}
                </a>
              </dd>
            </dl>
            <div className="mt-9">
              <ButtonLink to="/contact" variant="dark" arrow>
                Contact us
              </ButtonLink>
            </div>
          </div>
          <NetworkBuildStatus />
        </Container>
        <Container className="pb-12">
          <LegalNoticeLinks />
        </Container>
      </section>
    </>
  );
}
