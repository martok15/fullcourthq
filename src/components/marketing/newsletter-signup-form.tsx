"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { newsletterAudienceLabels, newsletterAudiences } from "@/lib/newsletter-common";
import type { NewsletterAudience } from "@/lib/newsletter-common";
import type { NewsletterSignupErrors } from "@/lib/newsletter";

const audienceCopy: Record<NewsletterAudience, string> = {
  parent: "Family app, registration, schedule, and billing updates.",
  staff: "Facility operations, coaching tools, reporting, and admin updates.",
  both: "Everything FullCourtHQ sends for families and organizations.",
};

export function NewsletterSignupForm() {
  const [audience, setAudience] = useState<NewsletterAudience>("parent");
  const [errors, setErrors] = useState<NewsletterSignupErrors>({});
  const [status, setStatus] = useState("");
  const [succeeded, setSucceeded] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!status) return;
    const target = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]') ?? statusRef.current;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [status]);

  function clearError(field: keyof NewsletterSignupErrors) {
    setStatus("");
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || succeeded) return;
    setSubmitting(true);
    setStatus("");
    setErrors({});

    const data = new FormData(event.currentTarget);
    const response = await fetch("/api/newsletter/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: data.get("email"),
        name: data.get("name"),
        audience,
        consent: data.get("consent") === "on",
        company_website: data.get("company_website"),
      }),
    }).catch(() => null);

    if (!response) {
      setSubmitting(false);
      setStatus("We could not reach the server. Please try again in a minute.");
      return;
    }

    const result = (await response.json().catch(() => ({}))) as {
      message?: string;
      error?: string;
      errors?: NewsletterSignupErrors;
    };
    setSubmitting(false);

    if (!response.ok) {
      setErrors(result.errors ?? {});
      setStatus(result.error ?? "A few details still need your attention.");
      return;
    }

    setSucceeded(true);
    setStatus(result.message ?? "Check your email for a confirmation link.");
  }

  if (succeeded) {
    return (
      <p className="newsletter-status newsletter-status--success" role="status" tabIndex={-1} ref={statusRef}>
        <CheckCircle2 aria-hidden="true" size={18} />
        {status}
      </p>
    );
  }

  return (
    <form className="newsletter-form" ref={formRef} onSubmit={onSubmit} noValidate aria-busy={submitting}>
      <div aria-hidden="true" className="newsletter-hp">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="newsletter-field">
        <label htmlFor="newsletter-email">Email</label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          disabled={submitting}
          autoComplete="email"
          placeholder="name@example.com"
          onChange={() => clearError("email")}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "newsletter-email-error" : undefined}
          required
        />
        {errors.email ? (
          <p className="newsletter-error" id="newsletter-email-error">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="newsletter-field">
        <label htmlFor="newsletter-name">Name, optional</label>
        <input
          id="newsletter-name"
          name="name"
          type="text"
          disabled={submitting}
          autoComplete="name"
          placeholder="Your name"
          onChange={() => clearError("name")}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "newsletter-name-error" : undefined}
        />
        {errors.name ? <p id="newsletter-name-error" className="newsletter-error">{errors.name}</p> : null}
      </div>

      <fieldset className="newsletter-audiences" disabled={submitting}>
        <legend>Updates I want</legend>
        {newsletterAudiences.map((option) => (
          <label className="newsletter-choice" data-checked={audience === option} key={option}>
            <input
              type="radio"
              name="audience"
              value={option}
              checked={audience === option}
              onChange={() => setAudience(option)}
            />
            <span>
              <strong>{newsletterAudienceLabels[option]}</strong>
              <small>{audienceCopy[option]}</small>
            </span>
          </label>
        ))}
      </fieldset>

      <label className="newsletter-consent">
        <input
          name="consent"
          type="checkbox"
          disabled={submitting}
          required
          onChange={() => clearError("consent")}
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "newsletter-consent-error" : undefined}
        />
        <span>
          I agree to receive FullCourtHQ and KC Business Lab email updates for the audience I selected. I understand I
          can unsubscribe later.
        </span>
      </label>
      {errors.consent ? <p className="newsletter-error" id="newsletter-consent-error">{errors.consent}</p> : null}

      <button className="btn btn--primary btn--lg newsletter-submit" type="submit" disabled={submitting}>
        {submitting ? "Sending" : "Send confirmation"}
        <ArrowRight aria-hidden="true" size={18} />
      </button>

      {status ? (
        <p className="newsletter-status" role="status" tabIndex={-1} ref={statusRef}>
          {status}
        </p>
      ) : null}
    </form>
  );
}
