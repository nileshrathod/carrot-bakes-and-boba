import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { FAQ_ITEMS } from '../data/faqData';
import { SITE_CONFIG } from '../data/siteConfig';
import { FAQAccordion } from '../components/FAQAccordion';

export function FAQPage() {
  usePageMeta({
    title: 'Frequently Asked Questions — Carrot Bakes & Boba | Regina, SK',
    description:
      'Answers to common questions about Carrot Bakes & Boba location, hours, menu items, custom cake inquiries, allergens, and ordering in Regina, SK.',
  });

  return (
    <div className="bg-[var(--bg-canvas)] min-h-[75vh]">
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
            Helpful Information
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            Quick answers about visiting {SITE_CONFIG.brandName}, checking hours, exploring the menu, and confirming special requests.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <FAQAccordion items={FAQ_ITEMS} />

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Still have a question?
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Reach out to the shop directly by phone or visit our contact page.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors min-h-[44px]"
              >
                <Phone className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                <span className="tabular-nums">{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-5 py-2.5 text-sm font-semibold min-h-[44px]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
