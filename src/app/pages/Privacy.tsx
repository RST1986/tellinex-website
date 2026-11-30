import LegalPage from "../components/site/LegalPage";
import { COMPANY, LEGAL_REVIEW_REQUIRED } from "../content/commercialFacts";

const LAST_UPDATED = "30 November 2026";

export default function Privacy() {
  const mail = <a href={`mailto:${COMPANY.publicEmail}`}>{COMPANY.publicEmail}</a>;
  return (
    <LegalPage
      title="Privacy notice"
      lead="What we collect on this website, why we collect it, who processes it for us, how long we keep it, and your rights under the Data Protection Act, 2020."
      draft={LEGAL_REVIEW_REQUIRED}
    >
      <p>Last updated: {LAST_UPDATED}.</p>

      <h2>1. Who we are</h2>
      <p>
        {COMPANY.legalName} ("Tellinex", "we", "us") of {COMPANY.hqCity} is the data controller for personal data
        collected through {COMPANY.website.replace("https://", "")}. Tellinex is building a fibre network in Jamaica and
        does not yet provide internet service. For anything in this notice, contact us at {mail}.
      </p>

      <h2>2. What we collect, and why</h2>
      <p>We only collect what you type into a form, plus the minimum technical data needed to keep the forms secure.</p>
      <ul>
        <li>
          <strong>Register interest:</strong> name, email, mobile number (optional), parish, whether the service is for
          your home, business or both. If you choose to tell us, we also collect your neighbourhood, current provider,
          what you pay now, what matters most to you and your comments. We use this to decide where to build first and
          to tell you when we reach your area.
        </li>
        <li>
          <strong>Check availability:</strong> name, contact details, address, parish, property type and the service you
          are interested in. We use this to check your address against our build plans and reply to you.
        </li>
        <li>
          <strong>Contact and business enquiries:</strong> name, email, phone, company, location and your message. We
          use this to answer you.
        </li>
        <li>
          <strong>Status updates:</strong> email, the type of alerts you want and, optionally, a parish. We use this to
          send the updates you asked for.
        </li>
        <li>
          <strong>Early feedback:</strong> name, email (never published), rating and your comments. Feedback is
          moderated. If we publish it, only your name, rating, title and comments are shown.
        </li>
        <li>
          <strong>Security data:</strong> when you submit a form, our systems process your IP address and browser
          information to block automated abuse and limit repeated submissions. For status-update sign-ups, these are
          stored with your request as a record of how it was made.
        </li>
      </ul>
      <p>
        Submitting a form does not create a customer account, a contract or a service order. We do not sell personal
        data and we do not use it for automated decisions that have legal or similarly significant effects on you.
      </p>

      <h2>3. Our legal basis</h2>
      <p>
        We process your details because you asked us to: to register your interest, check your address, answer your
        enquiry or send the updates you requested. Your consent is our legal basis (Data Protection Act, 2020, section 9). You can withdraw your
        consent at any time; this does not affect anything we did before you withdrew it.
      </p>

      <h2>4. WhatsApp and other marketing messages</h2>
      <p>
        We only send you news about Tellinex (direct marketing) if you have agreed to it, as section 10 of the Act
        requires. On the registration form this is the "Send me launch updates on WhatsApp" box, which is unticked by
        default. We will not ask you for that consent more than once. To stop, reply to any message or email {mail}
        and we will stop promptly. When we send you a WhatsApp message, your number is also processed by WhatsApp
        (Meta Platforms).
      </p>

      <h2>5. The website assistant</h2>
      <p>
        If you choose to use the chat assistant, your messages are sent to an AI service to generate replies. Tellinex
        does not store chat transcripts or turn them into customer records. Do not type sensitive information (such as
        health, financial or identity details) into the chat. The assistant is not an authority on coverage, prices,
        dates or service status.
      </p>

      <h2>6. Who processes your details for us</h2>
      <p>These service providers process personal data on our behalf and only on our instructions:</p>
      <ul>
        <li>Cloudflare, Inc. (United States): hosts this website and runs the Turnstile security check on forms.</li>
        <li>Supabase, Inc. (United States): stores the details you submit in our forms.</li>
        <li>Anthropic, PBC (United States): processes chat messages if you use the assistant.</li>
        <li>WhatsApp (Meta Platforms): delivers WhatsApp updates, only if you opted in.</li>
      </ul>
      <p>
        We may also share personal data where the law requires it, for example with a regulator or court. We do not
        share it with other companies for their own marketing.
      </p>

      <h2>7. Transfers outside Jamaica</h2>
      <p>
        The providers above process data outside Jamaica, mainly in the United States. Under the eighth data protection
        standard (section 31 of the Act), we only transfer personal data where the receiving provider is bound by
        written data-processing terms that protect it, or where another ground in the Act applies. You can ask us for
        details of the safeguards for any transfer.
      </p>

      <h2>8. How long we keep your details</h2>
      <ul>
        <li>Interest registrations and availability checks: until 24 months after we start offering service in your
          parish, or until you ask us to delete them, whichever is sooner.</li>
        <li>Enquiries: 24 months after our last exchange with you.</li>
        <li>Status-update subscriptions: until you unsubscribe.</li>
        <li>Feedback: unpublished submissions for 12 months; published feedback until you ask us to remove it.</li>
        <li>Records of consent and of rights requests: for as long as we need to show we complied with the law.</li>
      </ul>

      <h2>9. How we protect your details</h2>
      <p>
        Forms pass a security check and go through a server-side gateway; your browser never writes to our database
        directly. Data is encrypted in transit, and access is limited to Tellinex staff who need it. If a security
        breach affects your personal data, we will report it to the Information Commissioner within 72 hours of
        becoming aware of it, as the Act requires, and tell you where it affects you.
      </p>

      <h2>10. Cookies and visit statistics</h2>
      <p>
        This website uses no cookies for analytics or advertising. We count visits and page speed with Cloudflare Web
        Analytics, which sets no cookies, does not use local storage and does not follow you across websites; we see
        totals only. The Turnstile security check processes technical signals from your browser (such as IP address
        and browser type) only to tell people from bots. Fonts are served from this website.
      </p>

      <h2>11. Your rights</h2>
      <p>Under the Data Protection Act, 2020 you can ask us to:</p>
      <ul>
        <li>tell you whether we hold your personal data and give you a copy (section 6);</li>
        <li>stop sending you marketing, at any time and free of charge (section 10);</li>
        <li>stop, or not begin, processing your personal data (section 11);</li>
        <li>correct data that is inaccurate (section 13);</li>
        <li>delete the details you submitted. We will do this unless the law requires us to keep them.</li>
      </ul>
      <p>
        Email {mail}. We will reply within 30 days. We may need to confirm who you are before we act on a request.
      </p>
      <p>
        If you are unhappy with how we handled your data or your request, you can complain to the Office of the
        Information Commissioner: <a href="https://oic.gov.jm" rel="noopener noreferrer" target="_blank">oic.gov.jm</a>,{" "}
        <a href="mailto:info@oic.gov.jm">info@oic.gov.jm</a>.
      </p>

      <h2>12. Children</h2>
      <p>This website is for adults arranging internet service. We do not knowingly collect details from anyone under 18.</p>

      <h2>13. Changes to this notice</h2>
      <p>
        We will update this notice when how we use personal data changes, and change the date at the top. If a change
        affects how we use details you already gave us, we will tell you before it applies.
      </p>
    </LegalPage>
  );
}
