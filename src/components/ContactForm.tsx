import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  phone: '',
  subject: 'General Question',
  message: '',
  consent: false,
};

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedPreview, setSubmittedPreview] = useState<FormValues | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!data.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim()) {
      next.subject = 'Please enter a subject for your message.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    if (!data.consent) {
      next.consent = 'Please confirm that you understand how this demonstration form works.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    // Simulated async handoff ready to connect to a secure server-side endpoint (e.g., POST /api/contact)
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedPreview(values);
      setValues(INITIAL_VALUES);
    }, 500);
  };

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  if (submittedPreview) {
    return (
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[var(--tea-accent)] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5">
            <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              Demonstration Form Validated
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Thank you, <span className="font-medium text-[var(--text-primary)]">{submittedPreview.fullName}</span>. Because this website is currently running in demonstration mode without a connected email service, your message has <strong>not</strong> been delivered to {SITE_CONFIG.brandName}.
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 text-xs text-[var(--text-secondary)] space-y-1">
          <p>
            <span className="font-semibold text-[var(--text-primary)]">Subject:</span>{' '}
            {submittedPreview.subject}
          </p>
          <p>
            <span className="font-semibold text-[var(--text-primary)]">To reach the shop today:</span>{' '}
            Call{' '}
            <a href={SITE_CONFIG.contact.phoneHref} className="underline text-[var(--accent)]">
              {SITE_CONFIG.contact.phoneDisplay}
            </a>{' '}
            or message{' '}
            <a
              href={SITE_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-[var(--accent)]"
            >
              Instagram {SITE_CONFIG.social.instagramHandle}
            </a>
            .
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSubmittedPreview(null)}
          className="inline-flex items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
        >
          Send Another Demonstration Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5"
    >
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
        <Info className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="text-[var(--text-primary)]">Demonstration Contact Form:</strong> Ready to connect to a secure server-side email service once launched. For immediate questions, please call{' '}
          <a href={SITE_CONFIG.contact.phoneHref} className="underline hover:text-[var(--accent)]">
            {SITE_CONFIG.contact.phoneDisplay}
          </a>
          .
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            Full Name <span className="text-[var(--accent)]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            className="w-full min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            placeholder="Your full name"
          />
          {errors.fullName && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            Email Address <span className="text-[var(--accent)]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className="w-full min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            Phone Number <span className="text-xs font-normal text-[var(--text-muted)]">(optional)</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            className="w-full min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            placeholder="(306) 555-0123"
          />
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            Subject <span className="text-[var(--accent)]">*</span>
          </label>
          <select
            id="contact-subject"
            value={values.subject}
            onChange={(e) => updateField('subject', e.target.value)}
            className="w-full min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          >
            <option value="General Question">General Question</option>
            <option value="Menu or Allergen Inquiry">Menu or Allergen Inquiry</option>
            <option value="Custom Cake Inquiry">Custom Cake Inquiry</option>
            <option value="Feedback">Feedback</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
          Message <span className="text-[var(--accent)]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={values.message}
          onChange={(e) => updateField('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none resize-y"
          placeholder="How can we help?"
        />
        {errors.message && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] cursor-pointer">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(e) => updateField('consent', e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-[var(--border-strong)] accent-[var(--accent)] cursor-pointer"
          />
          <span>
            I agree to the{' '}
            <Link to="/privacy" className="underline hover:text-[var(--accent)]">
              Privacy Policy
            </Link>{' '}
            and understand this form is a demonstration preview until connected to the shop&apos;s inbox.
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.consent}</span>
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] disabled:opacity-60 transition-colors px-6 py-3 text-sm font-semibold cursor-pointer min-h-[44px]"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Validating...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Submit Demonstration Message</span>
          </>
        )}
      </button>
    </form>
  );
}
