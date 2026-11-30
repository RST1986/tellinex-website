import LegalPage from "../components/site/LegalPage";
import { COMPANY, LEGAL_REVIEW_REQUIRED } from "../content/commercialFacts";

export default function Privacy() {
  return (
    <LegalPage
      eyebrow="Privacy notice"
      title="How we handle your details."
      lead="What we collect on this website, why, who processes it, and the rights you have under the Jamaican Data Protection Act, 2020."
      draft={LEGAL_REVIEW_REQUIRED}
    >
      <h2>Who we are</h2>
      <p>
        {COMPANY.legalName}, {COMPANY.hqCity}. Contact us about privacy at{" "}
        <a href={`mailto:${COMPANY.publicEmail}`}>{COMPANY.publicEmail}</a>. Company number, registered office and
        licence details are not shown on this draft until they are approved for publication.
      </p>

      <h2>What we collect</h2>
      <p>
        Only what you submit in our forms: interest registrations, address registrations, enquiries, status-update
        requests and feedback. Depending on the form, that is your name, email, phone, parish, community or address,
        property type, the service you are interested in, and anything you write in free-text fields.
      </p>
      <p>
        Submitting a form does not create a customer account, a contract or a service order.
      </p>

      <h2>How forms are protected</h2>
      <p>
        Every public form passes a Cloudflare Turnstile security check and is sent to a server-side gateway. Your
        browser never writes directly to Tellinex databases.
      </p>

      <h2>The website assistant</h2>
      <p>
        If you choose to use the chat assistant, your messages are processed by an AI service after you acknowledge
        that disclosure. The assistant is not an authority on coverage, pricing, dates or service status, and the
        public website does not save quotes from chat as customer records.
      </p>

      <h2>Who processes your details</h2>
      <ul>
        <li>Cloudflare: website hosting and the Turnstile security check.</li>
        <li>Supabase: storage of submitted form details, hosted in the United States.</li>
        <li>Anthropic: processing of chat messages, hosted in the United States.</li>
      </ul>
      <p>
        Submitting a form or using the chat therefore transfers that information outside Jamaica. Fonts are served
        from this website, so viewing pages does not send your address to a font provider.
      </p>

      <h2>Cookies and analytics</h2>
      <p>
        This website does not set analytics or advertising cookies in this build. If analytics are added, this notice
        will be updated first.
      </p>

      <h2>Your rights</h2>
      <p>
        Under the Jamaican Data Protection Act, 2020 you may ask for access to, correction of, or deletion of the
        details you submitted. Email <a href={`mailto:${COMPANY.publicEmail}`}>{COMPANY.publicEmail}</a>.
      </p>

      <h2>How long we keep details</h2>
      <p>
        Retention periods have not yet been approved for this draft. Until they are, deletion and access requests are
        handled individually.
      </p>
    </LegalPage>
  );
}
