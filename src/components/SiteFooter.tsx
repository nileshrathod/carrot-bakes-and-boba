import { Link } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePlaceData } from '../context/PlaceContext';
import { BrandMark } from './BrandMark';
import { FacebookIcon, GoogleMapsIcon, InstagramIcon } from './BrandIcons';

export function SiteFooter() {
  const { place } = usePlaceData();
  const year = new Date().getFullYear();

  const address = place?.formattedAddress || SITE_CONFIG.location.fullAddress;

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <BrandMark className="w-8 h-8 shrink-0" />
              <span className="font-display text-lg font-semibold tracking-tight">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] max-w-xs">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              Also known locally as {SITE_CONFIG.alternateName}.
            </p>
          </div>

          {/* Menu & Showcase */}
          <div>
            <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">
              Menu &amp; Showcase
            </h2>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/menu" className="hover:text-[var(--accent)] transition-colors">
                  Full Menu
                </Link>
              </li>
              <li>
                <Link to="/bakery" className="hover:text-[var(--accent)] transition-colors">
                  Cakes &amp; Baked Goods
                </Link>
              </li>
              <li>
                <Link to="/drinks" className="hover:text-[var(--accent)] transition-colors">
                  Bubble Tea &amp; Drinks
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[var(--accent)] transition-colors">
                  Photo Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Shop Info */}
          <div>
            <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">
              Information
            </h2>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/about" className="hover:text-[var(--accent)] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/visit" className="hover:text-[var(--accent)] transition-colors">
                  Visit Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[var(--accent)] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[var(--accent)] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[var(--accent)] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Location & Social Icons */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              Visit &amp; Connect
            </h2>
            <div className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              <a
                href={SITE_CONFIG.location.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-[var(--accent)] transition-colors"
              >
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{address}</span>
              </a>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="flex items-center gap-2.5 hover:text-[var(--accent)] transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span className="tabular-nums">
                  {place?.nationalPhoneNumber || SITE_CONFIG.contact.phoneDisplay}
                </span>
              </a>
            </div>

            {/* Recognizable Social & Maps Icon Row */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={SITE_CONFIG.location.googleMapsListingUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Carrot Bakes & Boba on Google Maps"
                title="Google Maps"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
              >
                <GoogleMapsIcon className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Carrot Bakes & Boba on Instagram"
                title="Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[#E1306C] transition-colors"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Carrot Bakes & Boba on Facebook"
                title="Facebook"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[#1877F2] transition-colors"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border-subtle)] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[var(--text-muted)]">
          <p>
            © {year} {SITE_CONFIG.brandName}. {SITE_CONFIG.demonstrationNotice}
          </p>
          <div className="flex items-center gap-4 whitespace-nowrap">
            <Link to="/privacy" className="hover:text-[var(--text-primary)] transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <a
              href={SITE_CONFIG.location.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
