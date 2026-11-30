import { Link } from "react-router";
import LegalPage from "../components/site/LegalPage";
import { COMPANY, LEGAL_REVIEW_REQUIRED } from "../content/commercialFacts";

const LAST_UPDATED = "30 November 2026";

/** Terms for SITE_MODE="landing". */
export default function LandingTerms() {
  const mail = <a href={`mailto:${COMPANY.publicEmail}`}>{COMPANY.publicEmail}</a>;
  return (
    <LegalPage
      title="Terms of use"
      lead="Short terms for a short website."
      draft={LEGAL_REVIEW_REQUIRED}
    >
      <p>Last updated: {LAST_UPDATED}.</p>

      <h2>What this website is</h2>
      <p>
        {COMPANY.marketName} is designing a fibre network in Jamaica and does not provide any service yet. This page
        describes plans. Nothing on it is an offer, a price, a coverage commitment or a launch date, and plans can
        change. See our <Link to="/privacy" viewTransition>privacy page</Link> for how emails are handled.
      </p>

      <h2>Our name and content</h2>
      <p>
        The {COMPANY.marketName} name, logo, illustrations, animations and text belong to {COMPANY.marketName} or its
        licensors. You may view and share this page for personal, non-commercial use. Do not copy, adapt or reuse them
        commercially, or scrape this website, including to train AI models, without our written permission.
      </p>

      <h2>Use of the website</h2>
      <p>
        Do not attack, overload or probe the website or try to get around its protections. The website is provided "as
        is" and may change or be unavailable at times. To the extent the law allows, we are not liable for loss
        arising from relying on it. Nothing here limits rights you have that cannot be limited under Jamaican law.
      </p>

      <h2>Law</h2>
      <p>These terms are governed by the laws of Jamaica, and the courts of Jamaica decide any dispute.</p>

      <h2>Contact</h2>
      <p>{mail}</p>
    </LegalPage>
  );
}
