import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { X, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { BrandMark } from './BrandMark';
import { ThemeToggle } from './ThemeToggle';
import { FacebookIcon, GoogleMapsIcon, InstagramIcon } from './BrandIcons';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

const MOBILE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Full Menu' },
  { to: '/bakery', label: 'Cakes & Baked Goods' },
  { to: '/drinks', label: 'Bubble Tea & Drinks' },
  { to: '/gallery', label: 'Photo Gallery' },
  { to: '/about', label: 'About Us' },
  { to: '/visit', label: 'Visit Us' },
  { to: '/contact', label: 'Contact Us' },
  { to: '/faq', label: 'FAQ' },
  { to: '/privacy', label: 'Privacy Policy' },
];

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] border-l border-[var(--border-subtle)] shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2.5">
            <BrandMark className="w-7 h-7" />
            <span className="font-display text-base font-semibold tracking-tight whitespace-nowrap">
              {SITE_CONFIG.brandName}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Mobile navigation">
          <ul className="space-y-1">
            {MOBILE_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center min-h-[44px] px-3.5 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] space-y-4 px-2">
            <ThemeToggle showLabel className="w-full justify-between px-4 py-2.5" />

            <div className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              <a
                href={SITE_CONFIG.location.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-[var(--accent)] transition-colors"
              >
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{SITE_CONFIG.location.fullAddress}</span>
              </a>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="flex items-center gap-2.5 hover:text-[var(--accent)] transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span className="tabular-nums">{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={SITE_CONFIG.location.googleMapsListingUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Carrot Bakes & Boba on Google Maps"
                title="Google Maps"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] transition-colors"
              >
                <GoogleMapsIcon className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Carrot Bakes & Boba on Instagram"
                title="Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[#E1306C] transition-colors"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Carrot Bakes & Boba on Facebook"
                title="Facebook"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[#1877F2] transition-colors"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
