import { useCallback, useRef, useState, type FormEvent } from "react";
import { Clock, Mail, MapPin } from "lucide-react";
import TurnstileWidget, { type TurnstileWidgetHandle } from "../components/TurnstileWidget";
import FormPage, { FormCard } from "../components/site/FormPage";
import { Field, FormError, FormNote, FormSuccess, Select, SubmitButton, TextArea, TextInput } from "../components/site/ui";
import { COMPANY } from "../content/commercialFacts";
import { submitPublicForm } from "../lib/publicForms";

const CONTACTS = [
  { icon: Mail, label: "General enquiries", value: COMPANY.publicEmail, href: `mailto:${COMPANY.publicEmail}` },
  { icon: Mail, label: "Enterprise and wholesale", value: COMPANY.enterpriseEmail, href: `mailto:${COMPANY.enterpriseEmail}` },
  { icon: MapPin, label: "Based in", value: COMPANY.hqCity, href: null },
  { icon: Clock, label: "Response target", value: "We aim to review enquiries within one working day", href: null },
];

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9(). -]{7,25}$/;

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  company: "",
  subject: "",
  location: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const turnstileRef = useRef<TurnstileWidgetHandle>(null);


  const handleTurnstileToken = useCallback((token: string | null) => {
    setTurnstileToken(token);
    if (token) setSubmitError("");
  }, []);

  const handleTurnstileUnavailable = useCallback(() => {
    setSubmitError("The security check could not load. Please refresh the page and try again.");
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const phone = form.phone.trim();
    const company = form.company.trim();
    const subject = form.subject.trim();
    const location = form.location.trim();
    const message = form.message.trim();

    if (name.length < 2 || name.length > 120) {
      setSubmitError("Enter a name between 2 and 120 characters.");
      return;
    }
    if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      setSubmitError("Enter a valid email address.");
      return;
    }
    if (phone && !PHONE_PATTERN.test(phone)) {
      setSubmitError("Enter a valid phone number.");
      return;
    }
    if (!subject || subject.length > 80) {
      setSubmitError("Select the type of enquiry.");
      return;
    }
    if (company.length > 200 || location.length > 500) {
      setSubmitError("Company or location is too long.");
      return;
    }
    if (message.length < 5 || message.length > 4000) {
      setSubmitError("Enter a message between 5 and 4,000 characters.");
      return;
    }
    if (!turnstileToken) {
      setSubmitError("Complete the security check before submitting.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      await submitPublicForm("quote_request", turnstileToken, {
        quote_type: subject,
        customer_name: name,
        customer_email: email,
        customer_phone: phone || null,
        company_name: company || null,
        location: location || null,
        service_requested: subject,
        additional_requirements: message,
      });
      setForm(INITIAL_FORM);
      setSubmitted(true);
      setTurnstileToken(null);
      turnstileRef.current?.reset();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Your enquiry could not be submitted. Please try again.");
      turnstileRef.current?.reset();
    } finally {
      setSubmitting(false);
    }
  }

  const update = (field: keyof typeof INITIAL_FORM, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (submitted) setSubmitted(false);
  };

  return (
    <FormPage
      eyebrow="Contact"
      title="Talk to Tellinex."
      lead="Homes, businesses, enterprise, wholesale, government or partnerships. Tell us what you need and where."
      points={[
        "A person reads every enquiry",
        "Not a contract or an order",
        "Your details are used only to reply",
      ]}
      aside={
        <ul className="mb-0 mt-10 space-y-5 p-0">
          {CONTACTS.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="flex list-none items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[var(--tlx-white)] shadow-[inset_0_0_0_1px_var(--tlx-line)]">
                <Icon aria-hidden="true" size={20} strokeWidth={1.9} />
              </span>
              <p className="m-0">
                <span className="block text-[0.85rem] font-semibold text-[var(--tlx-ink-muted)]">{label}</span>
                <span className="mt-0.5 block text-[1rem] font-semibold">
                  {href ? (
                    <a href={href} className="text-[var(--tlx-teal-text)]">
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </span>
              </p>
            </li>
          ))}
        </ul>
      }
    >
      {submitted ? (
        <FormSuccess eyebrow="REQUEST RECEIVED" title="Thanks. We have your enquiry.">
          The gateway confirmed your enquiry. This is not a service activation and not a contract. We aim to reply
          within one working day.
        </FormSuccess>
      ) : (
        <FormCard>
          <form onSubmit={submit} noValidate className="flex flex-col gap-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="contact-name" label="Name" required>
                <TextInput id="contact-name" autoComplete="name" value={form.name} onChange={(e) => update("name", e.target.value)} required maxLength={120} />
              </Field>
              <Field id="contact-email" label="Email" required>
                <TextInput id="contact-email" autoComplete="email" inputMode="email" value={form.email} onChange={(e) => update("email", e.target.value)} type="email" required maxLength={254} />
              </Field>
              <Field id="contact-phone" label="Phone">
                <TextInput id="contact-phone" autoComplete="tel" inputMode="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} type="tel" maxLength={25} />
              </Field>
              <Field id="contact-company" label="Company">
                <TextInput id="contact-company" autoComplete="organization" value={form.company} onChange={(e) => update("company", e.target.value)} maxLength={200} />
              </Field>
            </div>
            <Field id="contact-enquiry-type" label="What is it about?" required>
              <Select id="contact-enquiry-type" value={form.subject} onChange={(e) => update("subject", e.target.value)} required>
                <option value="" disabled>Select an enquiry type</option>
                <option value="residential">Residential service</option>
                <option value="business">Business service</option>
                <option value="enterprise">Enterprise or wholesale</option>
                <option value="government">Government services</option>
                <option value="partnership">Partnership opportunity</option>
                <option value="other">Something else</option>
              </Select>
            </Field>
            <Field id="contact-location" label="Service location">
              <TextInput id="contact-location" value={form.location} onChange={(e) => update("location", e.target.value)} maxLength={500} placeholder="Community, parish or site address" />
            </Field>
            <Field id="contact-requirements" label="What do you need?" required>
              <TextArea id="contact-requirements" value={form.message} onChange={(e) => update("message", e.target.value)} required minLength={5} maxLength={4000} rows={5} />
            </Field>

            <TurnstileWidget
              ref={turnstileRef}
              action="quote_request"
              onTokenChange={handleTurnstileToken}
              onUnavailable={handleTurnstileUnavailable}
            />

            <div role="alert">{submitError && <FormError message={submitError} />}</div>

            <SubmitButton busy={submitting} disabled={!turnstileToken}>
              Send enquiry
            </SubmitButton>
            <FormNote>Sending an enquiry is not a contract, an order or service activation.</FormNote>
          </form>
        </FormCard>
      )}
    </FormPage>
  );
}
