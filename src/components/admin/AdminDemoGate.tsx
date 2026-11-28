import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, HardDrive, ShieldAlert } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { BrandMark } from '../BrandMark';
import { ThemeToggle } from '../ThemeToggle';

export function AdminDemoGate() {
  const { cms, unlockDemoAdmin } = useContent();

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      <header className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to {cms.settings.brandName}</span>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:py-16">
        <div className="w-full max-w-xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-9 shadow-[var(--shadow-card)] space-y-6">
          <div className="flex items-center gap-3">
            <BrandMark className="w-10 h-10 shrink-0" />
            <div>
              <p className="text-xs font-medium text-[var(--accent)]">
                Demonstration Content Management System
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                {cms.settings.brandName} Admin
              </h1>
            </div>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            Manage galleries, bulk-upload shop photographs, embed YouTube, Instagram, and Facebook videos, update opening hours, and customize website text live for client demonstrations.
          </p>

          <div className="space-y-3 border-y border-[var(--border-subtle)] py-5 text-xs sm:text-sm text-[var(--text-secondary)]">
            <div className="flex items-start gap-3">
              <ShieldAlert className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong className="text-[var(--text-primary)]">Demonstration-Only Access:</strong>{' '}
                Client-side access is not a substitute for real authentication. No passwords or credentials are stored in this application. When deploying to production, connect a backend authentication provider.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <HardDrive className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong className="text-[var(--text-primary)]">Local Browser Storage:</strong>{' '}
                Edits are saved in this browser&apos;s <code className="text-xs">localStorage</code> and uploaded images/videos in <code className="text-xs">IndexedDB</code>. Changes persist across refreshes here, but do not sync across devices or other visitors.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <button
              type="button"
              onClick={unlockDemoAdmin}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-6 py-3 text-sm font-semibold min-h-[46px] cursor-pointer flex-1"
            >
              <span>Enter Demo Admin Panel</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors min-h-[46px]"
            >
              Return to Website
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
