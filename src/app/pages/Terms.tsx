import LegalPage from "../components/site/LegalPage";
import { COMPANY, LEGAL_REVIEW_REQUIRED } from "../content/commercialFacts";

export default function Terms() {
  return (
    <LegalPage
      eyebrow="Terms of use"
      title="Using this website."
      lead="This website describes a network that is being built. These terms explain what the site is, and what it is not."
      draft={LEGAL_REVIEW_REQUIRED}
    >
      <h2>Nothing here is an offer</h2>
      <p>
        Registering interest is not a service contract, an order or service activation. Plans, speeds, coverage and
        prices described on this website are not offers unless a later written contract says so.
      </p>

      <h2>The assistant is not an authority</h2>
      <p>
        The chat assistant can help you find information. It is not an authority on coverage, pricing, dates or
        operational status, and nothing it says forms part of a contract.
      </p>

      <h2>This website is not a control plane</h2>
      <p>
        The website takes enquiries only. Visitors cannot operate, repair or redeploy any Tellinex system from it.
      </p>

      <h2>Company details</h2>
      <p>
        {COMPANY.legalName}, {COMPANY.hqCity}. Company number, registered address and licence details are omitted until
        they are approved for publication. Questions: <a href={`mailto:${COMPANY.publicEmail}`}>{COMPANY.publicEmail}</a>.
      </p>
    </LegalPage>
  );
}
