import { ButtonLink, Container } from "../components/site/ui";
import { COMPANY, SITE_MODE } from "../content/commercialFacts";

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32">
      <div className="max-w-[620px]">
        <h1 className="m-0 text-[clamp(2.4rem,6vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
          This page isn&rsquo;t on the network.
        </h1>
        <p className="mb-0 mt-5 text-[1.12rem] leading-relaxed text-[var(--tlx-ink-muted)]">
          Error 404: the link may be old or mistyped. Everything we publish is reachable from the home page.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/" variant="dark" arrow>
            Go to the home page
          </ButtonLink>
          <ButtonLink to={SITE_MODE === "landing" ? `mailto:${COMPANY.publicEmail}` : "/contact"} variant="outline">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
