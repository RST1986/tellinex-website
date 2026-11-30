import { useCallback, useRef, useState, type FormEvent } from "react";
import TurnstileWidget, { type TurnstileWidgetHandle } from "../components/TurnstileWidget";
import FormPage, { FormCard } from "../components/site/FormPage";
import { ChoiceChip, Field, FormError, FormNote, FormSuccess, Select, SubmitButton, TextArea, TextInput } from "../components/site/ui";
import { submitPublicForm } from "../lib/publicForms";

const PARISHES = [
  "Kingston", "St. Andrew", "St. Thomas", "Portland", "St. Mary",
  "St. Ann", "Trelawny", "St. James", "Hanover", "Westmoreland",
  "St. Elizabeth", "Manchester", "Clarendon", "St. Catherine",
];
const PROVIDERS = ["Flow", "Digicel", "Other", "None"];
const SPEND_RANGES = ["Under J$3,000", "J$3,000–5,000", "J$5,000–8,000", "J$8,000–12,000", "Over J$12,000"];
const PRIORITIES = ["Faster speeds", "Lower price", "Better reliability", "Hurricane resilience", "Better customer service", "Symmetrical upload/download"];
const REGISTRATION_TYPES = ["residential", "business", "both"] as const;
const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9(). -]{7,25}$/;

type RegistrationForm = {
  fullName: string;
  email: string;
  phone: string;
  parish: string;
  community: string;
  type: string;
  provider: string;
  monthlySpend: string;
  priorities: string[];
  comments: string;
};

const INITIAL_FORM: RegistrationForm = {
  fullName: "",
  email: "",
  phone: "",
  parish: "",
  community: "",
  type: "",
  provider: "",
  monthlySpend: "",
  priorities: [],
  comments: "",
};

function validateForm(form: RegistrationForm): string | null {
  const fullName = form.fullName.trim();
  const email = form.email.trim().toLowerCase();
  const phone = form.phone.trim();
  const parish = form.parish.trim();
  const community = form.community.trim();
  const provider = form.provider.trim();
  const monthlySpend = form.monthlySpend.trim();
  const comments = form.comments.trim();

  if (fullName.length < 2 || fullName.length > 120) return "Enter a full name between 2 and 120 characters.";
  if (!EMAIL_PATTERN.test(email) || email.length > 254) return "Enter a valid email address.";
  if (phone && !PHONE_PATTERN.test(phone)) return "Enter a valid phone number.";
  if (!parish || parish.length > 100) return "Select a valid parish.";
  if (community.length > 200) return "Community must be 200 characters or fewer.";
  if (!REGISTRATION_TYPES.includes(form.type as (typeof REGISTRATION_TYPES)[number])) return "Select Residential, Business, or Both.";
  if (provider.length > 160) return "Provider must be 160 characters or fewer.";
  if (monthlySpend.length > 80) return "Monthly spend must be 80 characters or fewer.";
  if (form.priorities.length > 10) return "Select no more than 10 priorities.";
  if (comments.length > 4000) return "Comments must be 4,000 characters or fewer.";
  return null;
}

export default function Register() {
  const [form, setForm] = useState<RegistrationForm>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileWidgetHandle>(null);

  const updateField = <K extends keyof RegistrationForm>(field: K, value: RegistrationForm[K]) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const togglePriority = (priority: string) => {
    setForm((current) => ({
      ...current,
      priorities: current.priorities.includes(priority)
        ? current.priorities.filter((item) => item !== priority)
        : [...current.priorities, priority],
    }));
  };

  const handleTurnstileToken = useCallback((token: string | null) => {
    setTurnstileToken(token);
    if (token) setSubmitError(null);
  }, []);

  const handleTurnstileUnavailable = useCallback(() => {
    setSubmitError("The security check could not load. Please refresh the page and try again.");
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const validationError = validateForm(form);
    if (validationError) {
      setSubmitError(validationError);
      return;
    }

    if (!turnstileToken) {
      setSubmitError("Complete the security check before submitting.");
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      await submitPublicForm("registration", turnstileToken, {
        full_name: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim() || null,
        parish: form.parish.trim(),
        community: form.community.trim() || null,
        type: form.type,
        provider: form.provider.trim() || null,
        monthly_spend: form.monthlySpend.trim() || null,
        priorities: form.priorities,
        comments: form.comments.trim() || null,
      });

      setSubmitted(true);
      setForm(INITIAL_FORM);
    } catch (error) {
      console.error("Unable to submit registration", error);
      setSubmitError(error instanceof Error ? error.message : "Registration could not be submitted. Please try again.");
      turnstileRef.current?.reset();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <FormPage
      eyebrow="Register interest"
      title="Help us plan where to build."
      lead="Tell us where you are and what you need. Registrations show us where demand is, and that shapes the build plan."
      points={[
        "Free, and takes about a minute",
        "Not a contract and not an order",
        "No payment is taken",
        "Ask us to delete your details at any time",
      ]}
    >
      {!submitted ? (
        <FormCard>
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="reg-full-name" label="Full name" required>
                <TextInput id="reg-full-name" name="name" autoComplete="name" value={form.fullName} onChange={(e) => updateField("fullName", e.target.value)} type="text" required maxLength={120} />
              </Field>
              <Field id="reg-email" label="Email" required>
                <TextInput id="reg-email" name="email" autoComplete="email" inputMode="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} type="email" required maxLength={254} />
              </Field>
              <Field id="reg-phone" label="Phone">
                <TextInput id="reg-phone" name="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} type="tel" maxLength={25} placeholder="+1 876 …" />
              </Field>
              <Field id="reg-parish" label="Parish" required>
                <Select id="reg-parish" value={form.parish} onChange={(e) => updateField("parish", e.target.value)} required>
                  <option value="" disabled>Select your parish</option>
                  {PARISHES.map((parish) => <option key={parish} value={parish}>{parish}</option>)}
                </Select>
              </Field>
              <Field id="reg-community" label="Neighbourhood">
                <TextInput id="reg-community" value={form.community} onChange={(e) => updateField("community", e.target.value)} maxLength={200} placeholder="e.g. New Kingston" />
              </Field>
              <Field id="reg-type" label="For" required>
                <Select id="reg-type" value={form.type} onChange={(e) => updateField("type", e.target.value)} required>
                  <option value="" disabled>Home, business or both?</option>
                  <option value="residential">Home</option>
                  <option value="business">Business</option>
                  <option value="both">Both</option>
                </Select>
              </Field>
              <Field id="reg-provider" label="Current provider">
                <Select id="reg-provider" value={form.provider} onChange={(e) => updateField("provider", e.target.value)}>
                  <option value="">Who do you use now?</option>
                  {PROVIDERS.map((provider) => <option key={provider} value={provider}>{provider}</option>)}
                </Select>
              </Field>
              <Field id="reg-monthly-spend" label="Monthly spend today">
                <Select id="reg-monthly-spend" value={form.monthlySpend} onChange={(e) => updateField("monthlySpend", e.target.value)}>
                  <option value="">What do you pay now?</option>
                  {SPEND_RANGES.map((range) => <option key={range} value={range}>{range}</option>)}
                </Select>
              </Field>
            </div>

            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-3 p-0 text-[0.92rem] font-semibold text-[var(--tlx-ink)]">
                What matters most to you? <span className="ml-1 text-[0.82rem] font-medium text-[var(--tlx-ink-muted)]">pick any</span>
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {PRIORITIES.map((priority) => (
                  <ChoiceChip key={priority} checked={form.priorities.includes(priority)} onChange={() => togglePriority(priority)}>
                    {priority}
                  </ChoiceChip>
                ))}
              </div>
            </fieldset>

            <Field id="reg-comments" label="Anything else?">
              <TextArea id="reg-comments" value={form.comments} onChange={(e) => updateField("comments", e.target.value)} rows={3} maxLength={4000} placeholder="What do you need from your internet?" />
            </Field>

            <TurnstileWidget
              ref={turnstileRef}
              action="public_registration"
              onTokenChange={handleTurnstileToken}
              onUnavailable={handleTurnstileUnavailable}
            />

            <div role="alert">{submitError && <FormError message={submitError} />}</div>

            <SubmitButton busy={submitting} disabled={!turnstileToken} busyLabel="Submitting…">
              Register my interest
            </SubmitButton>
            <FormNote>Interest only. A received request is not service activation. No payment is taken here.</FormNote>
          </form>
        </FormCard>
      ) : (
        <FormSuccess eyebrow="REQUEST RECEIVED" title="Thank you. You're registered.">
          Your interest registration was received. It is not a service activation and not a contract. We will contact
          you if and when service is offered in your area.
        </FormSuccess>
      )}
    </FormPage>
  );
}
