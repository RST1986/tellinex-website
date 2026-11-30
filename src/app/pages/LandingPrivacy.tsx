import LegalPage from "../components/site/LegalPage";
import { COMPANY, LEGAL_REVIEW_REQUIRED } from "../content/commercialFacts";

const LAST_UPDATED = "30 November 2026";

/** Privacy notice for SITE_MODE="landing": the page has no forms and collects no personal data itself. */
export default function LandingPrivacy() {
  const mail = <a href={`mailto:${COMPANY.publicEmail}`}>{COMPANY.publicEmail}</a>;
  return (
    <LegalPage
      title="Privacy"
      lead="This page has no forms and does not ask for your details. Here is the little that is processed, and why."
      draft={LEGAL_REVIEW_REQUIRED}
    >
      <p>Last updated: {LAST_UPDATED}.</p>

      <h2>Who we are</h2>
      <p>
        This website is run by the {COMPANY.marketName} founding team, {COMPANY.hqCity}. Contact: {mail}.
      </p>

      <h2>What this website collects</h2>
      <p>
        Nothing you type: there are no forms, accounts, chat or newsletter sign-ups on this page. We use no cookies
        and no advertising, and fonts are served from this website.
      </p>
      <p>
        Like any website, our host Cloudflare, Inc. (United States) processes technical data when your browser requests
        a page, such as your IP address and browser type, to deliver the page and protect it from abuse.
      </p>

      <h2>Visit statistics</h2>
      <p>
        We use Cloudflare Web Analytics to count visits and measure how fast pages load (for example the page
        visited, the referring website, the country, browser and device type). It sets no cookies, does not use your
        browser's local storage and does not follow you across other websites. We see only totals, never a profile of
        you.
      </p>

      <h2>If you email us</h2>
      <p>
        If you write to us, we receive your email address, name and whatever you include, through our email provider
        Google (United States). We use it only to reply to you and keep it for up to 24 months after our last exchange,
        unless you ask us to delete it sooner. We do not add you to any mailing list.
      </p>

      <h2>Your rights</h2>
      <p>
        Under the Data Protection Act, 2020 you can ask what we hold about you, ask us to correct it, or ask us to delete
        it. Email {mail} and we will reply within 30 days. You can also contact the Office of the Information
        Commissioner: <a href="https://oic.gov.jm" rel="noopener noreferrer" target="_blank">oic.gov.jm</a>.
      </p>

      <h2>Changes</h2>
      <p>
        When the full website opens, with forms and services, this notice will be replaced by a complete privacy
        notice before any of your details are collected.
      </p>
    </LegalPage>
  );
}
