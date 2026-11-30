import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle, Star } from "lucide-react";
import TurnstileWidget, { type TurnstileWidgetHandle } from "../components/TurnstileWidget";
import LegalNoticeLinks from "../components/LegalNoticeLinks";
import { Container, Field, FormError, FormSuccess, PageHeader, Select, SubmitButton, TextArea, TextInput } from "../components/site/ui";
import { submitPublicForm } from "../lib/publicForms";
import { sanitizePublicReview, type PublicReviewView } from "../lib/sanitizePublicReview";
import { REVIEWS_MODE } from "../content/commercialFacts";

const SB_URL = import.meta.env.VITE_SUPABASE_URL || "https://egztpclpcnizcdtfugsv.supabase.co";
const SB_ANON = import.meta.env.VITE_SUPABASE_ANON_KEY || "";
const PUBLIC_REVIEW_FIELDS = "id,reviewer_name,reviewer_type,rating,title,review_text,is_featured,is_partner_endorsement,response_text,created_at";

export default function Reviews() {
  const [reviews, setReviews] = useState<PublicReviewView[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isLoadingReviews, setIsLoadingReviews] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", rating: 5, title: "", text: "", type: "residential" });
  const turnstileRef = useRef<TurnstileWidgetHandle>(null);

  useEffect(() => {
    void loadReviews();
  }, []);

  async function loadReviews() {
    setIsLoadingReviews(true);
    setLoadError("");

    if (!SB_ANON) {
      setReviews([]);
      setLoadError("Public reviews are not configured in this environment.");
      setIsLoadingReviews(false);
      return;
    }

    try {
      const response = await fetch(
        `${SB_URL}/rest/v1/v_public_customer_reviews?select=${PUBLIC_REVIEW_FIELDS}&order=is_featured.desc,created_at.desc`,
        { headers: { apikey: SB_ANON, Authorization: `Bearer ${SB_ANON}` } },
      );
      if (!response.ok) throw new Error(`Reviews request failed with status ${response.status}`);
      const data = (await response.json()) as Record<string, unknown>[];
      const sanitized = (Array.isArray(data) ? data : [])
        .map((row) => sanitizePublicReview(row))
        .filter((row): row is PublicReviewView => row !== null);
      setReviews(sanitized);
    } catch (error) {
      console.error("Unable to load public customer reviews", error);
      setReviews([]);
      setLoadError("Reviews are temporarily unavailable. Please try again later.");
    } finally {
      setIsLoadingReviews(false);
    }
  }

  const handleTurnstileToken = useCallback((token: string | null) => {
    setTurnstileToken(token);
    if (token) setSubmitError("");
  }, []);

  const handleTurnstileUnavailable = useCallback(() => {
    setSubmitError("The security check could not load. Please refresh the page and try again.");
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const reviewerName = form.name.trim();
    const reviewerEmail = form.email.trim();
    const reviewTitle = form.title.trim();
    const reviewText = form.text.trim();

    if (reviewerName.length < 2) {
      setSubmitError("Please enter a name with at least 2 characters.");
      return;
    }
    if (reviewText.length < 10) {
      setSubmitError("Please enter a review with at least 10 characters.");
      return;
    }
    if (reviewText.length > 4000) {
      setSubmitError("Please keep your review under 4,000 characters.");
      return;
    }
    if (reviewTitle.length > 160) {
      setSubmitError("Please keep the review title under 160 characters.");
      return;
    }
    if (!turnstileToken) {
      setSubmitError("Complete the security check before submitting.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      await submitPublicForm("customer_review", turnstileToken, {
        reviewer_name: reviewerName,
        reviewer_email: reviewerEmail || null,
        rating: form.rating,
        title: reviewTitle || null,
        review_text: reviewText,
        reviewer_type: form.type,
      });
      setSubmitted(true);
      setShowForm(false);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "We could not submit your review. Please try again.");
      turnstileRef.current?.reset();
    } finally {
      setIsSubmitting(false);
    }
  }

  const stars = (count: number) =>
    Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        aria-hidden="true"
        size={16}
        className={index < count ? "fill-[var(--tlx-ink)] text-[var(--tlx-ink)]" : "fill-none text-[var(--tlx-line-strong)]"}
      />
    ));
  const formatDate = (value: string) =>
    value ? new Date(value).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "";
  const typeLabel: Record<string, string> = {
    residential: "Residential",
    business: "Business",
    hotel: "Hospitality",
    mdu: "Apartment",
    partner: "Partner",
    government: "Government",
  };

  return (
    <div data-reviews-mode={REVIEWS_MODE}>
      <PageHeader
        eyebrow="Early feedback"
        title="What people tell us while we build."
        lead="Tellinex is pre-launch, so this is moderated early feedback, not customer reviews of a live service. We never write or invent feedback."
      >
        {!showForm && !submitted && (
          <div className="mt-8">
            <button
              type="button"
              onClick={() => {
                setSubmitError("");
                setShowForm(true);
              }}
              className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border-0 bg-[var(--tlx-ink)] px-6 text-[0.98rem] font-bold text-[var(--tlx-paper)]"
            >
              <MessageCircle aria-hidden="true" size={18} /> Share feedback
            </button>
          </div>
        )}
      </PageHeader>

      <Container className="max-w-[880px] py-14">
        {submitted && (
          <div className="mb-8">
            <FormSuccess eyebrow="Request received" title="Thanks for your feedback.">
              It was submitted for moderation and is not published yet.
            </FormSuccess>
          </div>
        )}

        {showForm && (
          <div className="mb-10 rounded-[var(--tlx-radius-lg)] bg-[var(--tlx-white)] p-6 shadow-[var(--tlx-shadow-card)] sm:p-9">
            <h2 className="m-0 text-[1.4rem] font-extrabold tracking-[-0.02em]">Share early feedback</h2>
            <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="review-name" label="Name" required>
                  <TextInput id="review-name" autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required minLength={2} maxLength={120} />
                </Field>
                <Field id="review-email" label="Email" hint="Never published.">
                  <TextInput id="review-email" autoComplete="email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} maxLength={254} aria-describedby="review-email-hint" />
                </Field>
              </div>
              <Field id="review-title" label="Title">
                <TextInput id="review-title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} maxLength={160} />
              </Field>
              <Field id="review-text" label="Your feedback" required>
                <TextArea id="review-text" value={form.text} onChange={(event) => setForm({ ...form, text: event.target.value })} required minLength={10} maxLength={4000} rows={4} />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <fieldset className="m-0 border-0 p-0">
                  <legend className="mb-2 p-0 text-[0.92rem] font-semibold">Rating</legend>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <label key={value} className="cursor-pointer rounded-lg p-1.5 hover:bg-[var(--tlx-paper)]">
                        <input
                          type="radio"
                          name="review-rating"
                          value={value}
                          checked={form.rating === value}
                          onChange={() => setForm({ ...form, rating: value })}
                          className="sr-only"
                        />
                        <Star
                          aria-hidden="true"
                          size={26}
                          className={value <= form.rating ? "fill-[var(--tlx-lime)] text-[var(--tlx-ink)]" : "fill-none text-[var(--tlx-line-strong)]"}
                        />
                        <span className="sr-only">{value} out of 5</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <Field id="review-type" label="You are">
                  <Select id="review-type" value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })}>
                    <option value="residential">A resident</option>
                    <option value="business">A business</option>
                    <option value="hotel">A hotel</option>
                    <option value="mdu">An apartment building</option>
                  </Select>
                </Field>
              </div>
              <TurnstileWidget
                ref={turnstileRef}
                action="customer_review"
                onTokenChange={handleTurnstileToken}
                onUnavailable={handleTurnstileUnavailable}
              />
              <div role="alert">{submitError && <FormError message={submitError} />}</div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="sm:w-56">
                  <SubmitButton busy={isSubmitting} disabled={!turnstileToken} busyLabel="Submitting…">
                    Submit feedback
                  </SubmitButton>
                </div>
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => {
                    setSubmitError("");
                    setShowForm(false);
                  }}
                  className="min-h-12 cursor-pointer rounded-full border-0 bg-transparent px-6 text-[0.98rem] font-bold text-[var(--tlx-ink)] shadow-[inset_0_0_0_1.5px_var(--tlx-line-strong)]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {isLoadingReviews && <p className="py-12 text-center text-[var(--tlx-ink-muted)]">Loading published feedback…</p>}

        {loadError && !isLoadingReviews && (
          <div className="rounded-[var(--tlx-radius-lg)] bg-[var(--tlx-paper-2)] px-6 py-12 text-center">
            <MessageCircle aria-hidden="true" size={32} className="mx-auto text-[var(--tlx-ink-muted)]" />
            <p className="mb-0 mt-3 font-semibold text-[var(--tlx-ink-2)]">{loadError}</p>
          </div>
        )}

        {!isLoadingReviews && !loadError && reviews.length > 0 && (
          <div className="flex flex-col gap-4">
            {reviews.map((review) => (
              <article key={review.id} className="rounded-[var(--tlx-radius-lg)] bg-[var(--tlx-white)] p-6 shadow-[var(--tlx-shadow-card)] sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="flex gap-0.5" role="img" aria-label={`${review.rating} out of 5`}>
                      {stars(review.rating)}
                    </span>
                    {review.isPartnerEndorsement && (
                      <span className="rounded-full bg-[var(--tlx-lime-soft)] px-2.5 py-0.5 text-[0.75rem] font-bold">Partner</span>
                    )}
                    {review.isFeatured && (
                      <span className="rounded-full bg-[var(--tlx-teal-soft)] px-2.5 py-0.5 text-[0.75rem] font-bold">Featured</span>
                    )}
                  </div>
                  <time dateTime={review.createdAt} className="shrink-0 text-[0.85rem] text-[var(--tlx-ink-muted)]">
                    {formatDate(review.createdAt)}
                  </time>
                </div>
                {review.title && <h3 className="mb-0 mt-4 text-[1.15rem] font-bold">{review.title}</h3>}
                <p className="mb-0 mt-2 text-[1rem] leading-relaxed text-[var(--tlx-ink-2)]">{review.reviewText}</p>
                <p className="mb-0 mt-4 text-[0.9rem] font-semibold text-[var(--tlx-ink-muted)]">
                  {review.reviewerName}
                  {review.reviewerType && ` · ${typeLabel[review.reviewerType] ?? review.reviewerType}`}
                </p>
                {review.responseText && (
                  <div className="mt-5 rounded-[12px] bg-[var(--tlx-paper)] px-5 py-4">
                    <p className="m-0 text-[0.82rem] font-bold text-[var(--tlx-teal-text)]">Tellinex response</p>
                    <p className="mb-0 mt-1 text-[0.95rem] leading-relaxed text-[var(--tlx-ink-2)]">{review.responseText}</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}

        {!isLoadingReviews && !loadError && reviews.length === 0 && (
          <div className="rounded-[var(--tlx-radius-lg)] bg-[var(--tlx-paper-2)] px-6 py-12 text-center">
            <MessageCircle aria-hidden="true" size={32} className="mx-auto text-[var(--tlx-ink-muted)]" />
            <p className="mb-0 mt-3 font-semibold text-[var(--tlx-ink-2)]">No published feedback yet.</p>
          </div>
        )}
        <LegalNoticeLinks />
      </Container>
    </div>
  );
}
