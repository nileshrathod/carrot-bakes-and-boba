import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { BrandMark } from './BrandMark';
import { ThemeToggle } from './ThemeToggle';
import { MobileNavigation } from './MobileNavigation';

const DESKTOP_LINKS = [
  { to: '/menu', label: 'Menu' },
  { to: '/bakery', label: 'Bakery' },
  { to: '/drinks', label: 'Drinks' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/visit', label: 'Visit' },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-[var(--bg-canvas)]/95 backdrop-blur-md border-[var(--border-subtle)] shadow-[var(--shadow-card)]'
            : 'bg-[var(--bg-canvas)]/90 backdrop-blur-sm border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark (single line) */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:rounded-md"
          >
            <BrandMark className="w-8 h-8 shrink-0" />
            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap">
              {SITE_CONFIG.brandName}
            </span>
          </Link>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[var(--text-secondary)]"
          >
            {DESKTOP_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[var(--text-primary)] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[var(--accent)] after:rounded-full'
                      : 'hover:text-[var(--text-primary)]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Theme Toggle + Primary Informational CTA / Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <ThemeToggle />

            <Link
              to="/menu"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors duration-150 px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 min-h-[40px]"
            >
              Explore Menu
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
