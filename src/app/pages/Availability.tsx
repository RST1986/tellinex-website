import { useCallback, useRef, useState, type FormEvent } from "react";
import TurnstileWidget, { type TurnstileWidgetHandle } from "../components/TurnstileWidget";
import FormPage, { FormCard } from "../components/site/FormPage";
import { Field, FormError, FormNote, FormSuccess, Select, SubmitButton, TextArea, TextInput } from "../components/site/ui";
import { PILOT_CORRIDOR } from "../content/commercialFacts";
import { submitPublicForm } from "../lib/publicForms";

const PARISHES = [
  "Kingston", "St. Andrew", "St. Thomas", "Portland", "St. Mary",
  "St. Ann", "Trelawny", "St. James", "Hanover", "Westmoreland",
  "St. Elizabeth", "Manchester", "Clarendon", "St. Catherine",
];
const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9(). -]{7,25}$/;

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  parish: "",
  propertyType: "",
  interest: "",
};

export default function Availability() {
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

  const update = (field: keyof typeof INITIAL_FORM, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (submitted) setSubmitted(false);
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const fullName = form.fullName.trim();
    const email = form.email.trim().toLowerCase();
    const phone = form.phone.trim();
    const address = form.address.trim();
    const parish = form.parish.trim();

    if (fullName.length < 2 || fullName.length > 120) {
      setSubmitError("Enter a full name between 2 and 120 characters.");
      return;
    }
    if (!email && !phone) {
      setSubmitError("Enter an email address or phone number.");
      return;
    }
    if (email && (!EMAIL_PATTERN.test(email) || email.length > 254)) {
      setSubmitError("Enter a valid email address.");
      return;
    }
    if (phone && !PHONE_PATTERN.test(phone)) {
      setSubmitError("Enter a valid phone number.");
      return;
    }
    if (address.length < 5 || address.length > 500) {
      setSubmitError("Enter a service address between 5 and 500 characters.");
      return;
    }
    if (!parish || !form.propertyType || !form.interest) {
      setSubmitError("Select a parish, property type and service interest.");
      return;
    }
    if (!turnstileToken) {
      setSubmitError("Complete the security check before submitting.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      await submitPublicForm("pre_registration", turnstileToken, {
        full_name: fullName,
        email: email || null,
        phone: phone || null,
        address,
        parish,
        property_type: form.propertyType,
        interest: form.interest,
      });
      setForm(INITIAL_FORM);
      setSubmitted(true);
      setTurnstileToken(null);
      turnstileRef.current?.reset();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Your address could not be registered. Please try again.");
      turnstileRef.current?.reset();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <FormPage
      eyebrow="Future availability"
      title="Is Tellinex coming to your address?"
      lead={`Register a service address and we'll assess demand and tell you if planning reaches your area. ${PILOT_CORRIDOR.value}`}
      points={[
        "This is not a live coverage check",
        "Not a contract and not an installation booking",
        "We use your details only for availability updates",
      ]}
    >
      {submitted ? (
        <FormSuccess eyebrow="Address registered" title="Thanks. Your address is in our planning review.">
          We will use the contact details you supplied for relevant availability updates only.
        </FormSuccess>
      ) : (
        <FormCard>
          <form onSubmit={submit} noValidate className="flex flex-col gap-6">
            <Field id="avail-address" label="Service address" required hint="Street, community and any landmark that helps us find it.">
              <TextArea id="avail-address" autoComplete="street-address" value={form.address} onChange={(e) => update("address", e.target.value)} required minLength={5} maxLength={500} rows={2} aria-describedby="avail-address-hint" />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="avail-parish" label="Parish" required>
                <Select id="avail-parish" value={form.parish} onChange={(e) => update("parish", e.target.value)} required>
                  <option value="" disabled>Select parish</option>
                  {PARISHES.map((parish) => <option key={parish} value={parish}>{parish}</option>)}
                </Select>
              </Field>
              <Field id="avail-property-type" label="Property type" required>
                <Select id="avail-property-type" value={form.propertyType} onChange={(e) => update("propertyType", e.target.value)} required>
                  <option value="" disabled>Select type</option>
                  <option value="house">House</option>
                  <option value="apartment">Apartment</option>
                  <option value="business">Business</option>
                  <option value="hotel">Hotel</option>
                  <option value="other">Other</option>
                </Select>
              </Field>
              <Field id="avail-interest" label="Service" required>
                <Select id="avail-interest" value={form.interest} onChange={(e) => update("interest", e.target.value)} required>
                  <option value="" disabled>Select service</option>
                  <option value="residential">Home</option>
                  <option value="business">Business</option>
                  <option value="both">Both</option>
                </Select>
              </Field>
              <Field id="avail-full-name" label="Full name" required>
                <TextInput id="avail-full-name" autoComplete="name" value={form.fullName} onChange={(e) => update("fullName", e.target.value)} required maxLength={120} />
              </Field>
              <Field id="avail-email" label="Email" hint="Email or phone, at least one.">
                <TextInput id="avail-email" autoComplete="email" inputMode="email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} maxLength={254} aria-describedby="avail-email-hint" />
              </Field>
              <Field id="avail-phone" label="Phone">
                <TextInput id="avail-phone" autoComplete="tel" inputMode="tel" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} maxLength={25} placeholder="+1 876 …" />
              </Field>
            </div>

            <TurnstileWidget
              ref={turnstileRef}
              action="pre_registration"
              onTokenChange={handleTurnstileToken}
              onUnavailable={handleTurnstileUnavailable}
            />

            <div role="alert">{submitError && <FormError message={submitError} />}</div>

            <SubmitButton busy={submitting} disabled={!turnstileToken} busyLabel="Registering…">
              Register this address
            </SubmitButton>
            <FormNote>Not a coverage check, a contract or an installation booking.</FormNote>
          </form>
        </FormCard>
      )}
    </FormPage>
  );
}
