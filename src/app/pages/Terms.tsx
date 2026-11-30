import { Link } from "react-router";
import LegalPage from "../components/site/LegalPage";
import { COMPANY, LEGAL_REVIEW_REQUIRED } from "../content/commercialFacts";

const LAST_UPDATED = "30 November 2026";

export default function Terms() {
  const mail = <a href={`mailto:${COMPANY.publicEmail}`}>{COMPANY.publicEmail}</a>;
  return (
    <LegalPage
      title="Website terms of use"
      lead="The rules for using this website. Internet service, when it launches, will have its own customer terms."
      draft={LEGAL_REVIEW_REQUIRED}
    >
      <p>Last updated: {LAST_UPDATED}.</p>

      <h2>1. About these terms</h2>
      <p>
        This website is run by {COMPANY.legalName} of {COMPANY.hqCity} ("Tellinex", "we", "us"). By using it you agree
        to these terms. If you do not agree, please do not use the website. Our{" "}
        <Link to="/privacy" viewTransition>privacy notice</Link> explains how we handle personal data.
      </p>

      <h2>2. Tellinex is not yet providing service</h2>
      <p>
        Tellinex is building a fibre network in Jamaica and does not yet provide internet service. Nothing on this
        website is an offer you can accept. Registering interest, checking availability or sending an enquiry does not
        create a contract, an order, a reservation or a right to service, and costs you nothing.
      </p>
      <p>
        Plans, speeds, coverage, prices and dates described on this website are planned and can change. They only
        become binding if they are set out in a written customer agreement signed or accepted later.
      </p>

      <h2>3. Information on this website</h2>
      <p>
        We work to keep the website accurate, but it describes plans for a network that is still being built. We do
        not promise that any information is complete or up to date, or that the website will always be available or
        free of errors. Statements about the future are our current intentions, not guarantees.
      </p>

      <h2>4. The website assistant</h2>
      <p>
        The chat assistant is an automated tool that helps you find information. It can be wrong. It is not an
        authority on coverage, prices, dates or service status, and nothing it says is an offer, a quote or part of any
        contract. For anything you need to rely on, email {mail}.
      </p>

      <h2>5. What you send us</h2>
      <p>When you submit a form or feedback, you agree that:</p>
      <ul>
        <li>the details are true and are yours, or you have permission to share them;</li>
        <li>you will not submit anything unlawful, abusive, defamatory, misleading or that infringes someone else's rights;</li>
        <li>
          if you send feedback, we may edit it for length and clarity (without changing its meaning), publish it on
          this website with your name, and remove it at any time. We never write or invent feedback.
        </li>
      </ul>

      <h2>6. Acceptable use</h2>
      <p>You must not:</p>
      <ul>
        <li>try to get around the security checks, rate limits or any other protection on this website;</li>
        <li>attack, overload, probe or scan the website or its systems, or introduce malicious code;</li>
        <li>submit forms automatically or in bulk, or submit details about other people without their permission;</li>
        <li>copy or scrape the website's content systematically, including to train AI models;</li>
        <li>use the website in any way that breaks the law.</li>
      </ul>
      <p>We may block access or delete submissions that break these rules.</p>

      <h2>7. Our name, logo and content</h2>
      <p>
        The Tellinex name, logo, illustrations, animations and text on this website belong to Tellinex or its
        licensors. You may view and share pages for personal, non-commercial use. You may not copy, adapt or use them
        commercially, or use our name or logo in a way that suggests a connection with us, without our written
        permission.
      </p>

      <h2>8. Links to other websites</h2>
      <p>
        Links to other websites are for convenience. We are not responsible for their content or how they handle your
        data.
      </p>

      <h2>9. Our liability</h2>
      <p>
        The website is free to use and provided "as is". To the extent the law allows, Tellinex is not liable for any
        loss arising from use of, or inability to use, the website or from relying on its content, including the
        assistant's replies. Nothing in these terms limits any liability or any right you have that cannot be limited
        or excluded under Jamaican law, including under the Consumer Protection Act.
      </p>

      <h2>10. Changes</h2>
      <p>
        We may update these terms when the website or the law changes. The date at the top shows the latest version.
        Changes apply from when they are published and do not affect anything that happened before.
      </p>

      <h2>11. Law and disputes</h2>
      <p>
        These terms are governed by the laws of Jamaica. If a dispute arises, please contact us first at {mail} so we
        can try to resolve it. If we cannot, the courts of Jamaica will decide it.
      </p>

      <h2>12. Contact</h2>
      <p>
        {COMPANY.legalName}, {COMPANY.hqCity}. Email {mail}.
      </p>
    </LegalPage>
  );
}
