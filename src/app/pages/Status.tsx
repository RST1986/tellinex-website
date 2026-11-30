import { useCallback, useRef, useState, type FormEvent } from "react";
import TurnstileWidget, { type TurnstileWidgetHandle } from "../components/TurnstileWidget";
import FormPage, { FormCard } from "../components/site/FormPage";
import { Field, FormError, FormNote, FormSuccess, Select, SubmitButton, TextInput } from "../components/site/ui";
import { submitPublicForm } from "../lib/publicForms";

const PARISHES = [
  "", "Kingston", "St. Andrew", "St. Thomas", "Portland", "St. Mary",
  "St. Ann", "Trelawny", "St. James", "Hanover", "Westmoreland",
  "St. Elizabeth", "Manchester", "Clarendon", "St. Catherine",
];
const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export default function Status() {
  const [email, setEmail] = useState("");
  const [severity, setSeverity] = useState("");
  const [parish, setParish] = useState("");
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

    const normalizedEmail = email.trim().toLowerCase();
    if (!EMAIL_PATTERN.test(normalizedEmail) || normalizedEmail.length > 254) {
      setSubmitError("Enter a valid email address.");
      return;
    }
    if (parish.length > 100) {
      setSubmitError("The parish filter is invalid.");
      return;
    }
    if (!turnstileToken) {
      setSubmitError("Complete the security check before subscribing.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      await submitPublicForm("status_subscription", turnstileToken, {
        email: normalizedEmail,
        min_severity: severity || null,
        parish_filter: parish || null,
      });
      setEmail("");
      setSeverity("");
      setParish("");
      setSubmitted(true);
      setTurnstileToken(null);
      turnstileRef.current?.reset();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Your subscription could not be created. Please try again.");
      turnstileRef.current?.reset();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <FormPage
      eyebrow="Status updates"
      title="Get network status updates by email."
      lead="Ask to be told about future service status: planned works, degraded service and outages, filtered by parish."
      points={[
        "This is not a live status feed",
        "Not a service-level commitment",
        "Email notifications are not live yet",
      ]}
    >
      {submitted ? (
        <FormSuccess eyebrow="Request recorded" title="Thanks. Your request is recorded.">
          Your notification request was recorded. Email notifications are not live yet, so no confirmation message is
          sent at this stage. To remove your address, email info@tellinex.com.
        </FormSuccess>
      ) : (
        <FormCard>
          <form onSubmit={submit} noValidate className="flex flex-col gap-6">
            <Field id="status-email" label="Email" required>
              <TextInput id="status-email" autoComplete="email" inputMode="email" value={email} onChange={(event) => { setEmail(event.target.value); if (submitted) setSubmitted(false); }} type="email" required maxLength={254} placeholder="you@example.com" />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="status-severity" label="Tell me about">
                <Select id="status-severity" value={severity} onChange={(event) => setSeverity(event.target.value)}>
                  <option value="">All status updates</option>
                  <option value="planned">Planned works and above</option>
                  <option value="degraded">Degraded service and outages</option>
                  <option value="outage">Outages only</option>
                </Select>
              </Field>
              <Field id="status-parish" label="Parish">
                <Select id="status-parish" value={parish} onChange={(event) => setParish(event.target.value)}>
                  {PARISHES.map((item) => <option key={item || "all"} value={item}>{item || "All parishes"}</option>)}
                </Select>
              </Field>
            </div>

            <TurnstileWidget
              ref={turnstileRef}
              action="status_subscription"
              onTokenChange={handleTurnstileToken}
              onUnavailable={handleTurnstileUnavailable}
            />

            <div role="alert">{submitError && <FormError message={submitError} />}</div>

            <SubmitButton busy={submitting} disabled={!turnstileToken} busyLabel="Subscribing…">
              Ask for updates
            </SubmitButton>
            <FormNote>Not a live status feed and not a service-level commitment.</FormNote>
          </form>
        </FormCard>
      )}
    </FormPage>
  );
}
