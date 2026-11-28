import { Link } from 'react-router-dom';
import { ArrowLeft, UtensilsCrossed } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found — Carrot Bakes & Boba',
    description: 'The page you requested could not be found on Carrot Bakes & Boba.',
  });

  return (
    <section className="bg-[var(--bg-canvas)] py-24 sm:py-32">
      <div className="mx-auto max-w-xl px-4 sm:px-6 text-center space-y-5">
        <p className="text-sm font-semibold tabular-nums text-[var(--accent)]">404</p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[var(--text-primary)] text-balance">
          We couldn&apos;t find that page
        </h1>
        <p className="text-base text-[var(--text-secondary)] leading-relaxed">
          The page you are looking for may have moved or is no longer available. Head back home or explore our bakery and bubble tea menu.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-5 py-2.5 text-sm font-semibold min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)] text-[var(--text-primary)] transition-colors px-5 py-2.5 text-sm font-medium min-h-[44px]"
          >
            <UtensilsCrossed className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
            <span>Browse Menu</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
