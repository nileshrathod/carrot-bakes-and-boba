import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, Menu } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { BrandMark } from './BrandMark';
import { SafeImage } from './SafeImage';
import { ThemeToggle } from './ThemeToggle';
import { MobileNavigation } from './MobileNavigation';
import { isSafeHttpUrl } from '../services/cmsStorage';

export function SiteHeader() {
  const { cms } = useContent();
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

  const enabledNavLinks = cms.navigation.headerLinks.filter((link) => link.enabled);
  const banner = cms.settings.promotionalBanner;

  return (
    <>
      {banner.enabled && banner.text.trim() && (
        <div className="bg-[var(--accent)] text-[var(--accent-contrast)] px-4 py-2 text-xs sm:text-sm">
          <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
            <span className="font-medium">{banner.text}</span>
            {banner.linkLabel.trim() && banner.linkUrl.trim() && (
              isSafeHttpUrl(banner.linkUrl) ? (
                <a
                  href={banner.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline underline-offset-4 font-semibold hover:opacity-85"
                >
                  <span>{banner.linkLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to={banner.linkUrl}
                  className="inline-flex items-center gap-1 underline underline-offset-4 font-semibold hover:opacity-85"
                >
                  <span>{banner.linkLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              )
            )}
          </div>
        </div>
      )}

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
            {cms.settings.logoImageSrc ? (
              <SafeImage
                src={cms.settings.logoImageSrc}
                alt={`${cms.settings.brandName} logo`}
                className="w-8 h-8 rounded-lg object-cover shrink-0 border border-[var(--border-subtle)]"
              />
            ) : (
              <BrandMark className="w-8 h-8 shrink-0" />
            )}
            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap">
              {cms.settings.brandName}
            </span>
          </Link>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[var(--text-secondary)]"
          >
            {enabledNavLinks.map((link) =>
              link.isExternal || isSafeHttpUrl(link.to) ? (
                <a
                  key={link.id}
                  href={link.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[var(--text-primary)]"
                >
                  {link.label}
                </a>
              ) : (
                <NavLink
                  key={link.id}
                  to={link.to}
                  end={link.to === '/'}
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
              )
            )}
          </nav>

          {/* Zone 3: Theme Toggle + Primary Informational CTA / Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <ThemeToggle />

            {cms.navigation.headerCtaEnabled && cms.navigation.headerCtaLabel.trim() && (
              isSafeHttpUrl(cms.navigation.headerCtaTo) ? (
                <a
                  href={cms.navigation.headerCtaTo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors duration-150 px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  {cms.navigation.headerCtaLabel}
                </a>
              ) : (
                <Link
                  to={cms.navigation.headerCtaTo || '/menu'}
                  className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors duration-150 px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  {cms.navigation.headerCtaLabel}
                </Link>
              )
            )}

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
