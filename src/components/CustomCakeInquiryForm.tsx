import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface InquiryValues {
  name: string;
  email: string;
  phone: string;
  product: string;
  requestedDate: string;
  quantityOrSize: string;
  message: string;
}

type InquiryErrors = Partial<Record<keyof InquiryValues, string>>;

const INITIAL: InquiryValues = {
  name: '',
  email: '',
  phone: '',
  product: 'Custom Celebration Chiffon Cake',
  requestedDate: '',
  quantityOrSize: '',
  message: '',
};

export function CustomCakeInquiryForm() {
  const [values, setValues] = useState<InquiryValues>(INITIAL);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [previewSent, setPreviewSent] = useState<InquiryValues | null>(null);

  const validate = (data: InquiryValues): InquiryErrors => {
    const next: InquiryErrors = {};
    if (!data.name.trim()) next.name = 'Please enter your name.';
    if (!data.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.requestedDate) {
      next.requestedDate = 'Please select your preferred date.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = 'Please share a few details about your cake or pastry request.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setPreviewSent(values);
      setValues(INITIAL);
    }, 450);
  };

  const update = <K extends keyof InquiryValues>(key: K, val: InquiryValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  if (previewSent) {
    return (
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[var(--tea-accent)] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5">
            <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              Demonstration Inquiry Validated
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              This is a demonstration form — no cake order or inquiry has been submitted or confirmed. To check real custom cake availability and pricing, please call {SITE_CONFIG.brandName} at{' '}
              <a href={SITE_CONFIG.contact.phoneHref} className="underline text-[var(--accent)]">
                {SITE_CONFIG.contact.phoneDisplay}
              </a>{' '}
              or message them on Instagram or Facebook.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPreviewSent(null)}
          className="inline-flex items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
        >
          Reset Sample Form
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
          <strong className="text-[var(--text-primary)]">Sample Custom Cake Inquiry Form:</strong> Submitting this demonstration form does not confirm an order. Availability, sizing, and lead times are confirmed directly by {SITE_CONFIG.brandName}.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cake-name" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            Customer Name <span className="text-[var(--accent)]">*</span>
          </label>
          <input
            id="cake-name"
            type="text"
            value={values.name}
            onChange={(e) => update('name', e.target.value)}
            className="w-full min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            placeholder="Your full name"
          />
          {errors.name && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cake-email" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            Email <span className="text-[var(--accent)]">*</span>
          </label>
          <input
            id="cake-email"
            type="email"
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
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

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="cake-product" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            Product of Interest
          </label>
          <select
            id="cake-product"
            value={values.product}
            onChange={(e) => update('product', e.target.value)}
            className="w-full min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          >
            <option value="Custom Celebration Chiffon Cake">Custom Celebration Chiffon Cake</option>
            <option value="Tiramisu Cups Assortment">Tiramisu Cups Assortment</option>
            <option value="Whole Carrot Cake">Whole Carrot Cake</option>
            <option value="Pastry Box / Buns Assortment">Pastry Box / Buns Assortment</option>
            <option value="Other Bakery Inquiry">Other Bakery Inquiry</option>
          </select>
        </div>

        <div>
          <label htmlFor="cake-date" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            Requested Date <span className="text-[var(--accent)]">*</span>
          </label>
          <input
            id="cake-date"
            type="date"
            value={values.requestedDate}
            onChange={(e) => update('requestedDate', e.target.value)}
            className="w-full min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          />
          {errors.requestedDate && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.requestedDate}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cake-qty" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            Quantity or Size <span className="text-xs font-normal text-[var(--text-muted)]">(optional)</span>
          </label>
          <input
            id="cake-qty"
            type="text"
            value={values.quantityOrSize}
            onChange={(e) => update('quantityOrSize', e.target.value)}
            className="w-full min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            placeholder="e.g. 6-inch cake or 6 cups"
          />
        </div>
      </div>

      <div>
        <label htmlFor="cake-message" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
          Additional Message <span className="text-[var(--accent)]">*</span>
        </label>
        <textarea
          id="cake-message"
          rows={4}
          value={values.message}
          onChange={(e) => update('message', e.target.value)}
          className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none resize-y"
          placeholder="Share flavor preferences, occasion details, or questions..."
        />
        {errors.message && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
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
            <span>Checking...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Preview Custom Inquiry</span>
          </>
        )}
      </button>
    </form>
  );
}
