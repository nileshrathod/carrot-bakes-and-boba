import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin, Phone, SlidersHorizontal, Youtube } from 'lucide-react';
import { usePlaceData } from '../context/PlaceContext';
import { useContent } from '../context/ContentContext';
import { isSafeHttpUrl } from '../services/cmsStorage';
import { BrandMark } from './BrandMark';
import { SafeImage } from './SafeImage';
import { FacebookIcon, GoogleMapsIcon, InstagramIcon } from './BrandIcons';

export function SiteFooter() {
  const { place } = usePlaceData();
  const { cms } = useContent();
  const year = new Date().getFullYear();

  const address = cms.contact.fullAddress || place?.formattedAddress || '';
  const phoneDisplay = cms.contact.phoneDisplay || place?.nationalPhoneNumber || '';

  const enabledFooterLinks = cms.navigation.footerLinks.filter((l) => l.enabled);
  const menuGroupLinks = enabledFooterLinks.filter((l) => l.group !== 'info');
  const infoGroupLinks = enabledFooterLinks.filter((l) => l.group === 'info');

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              {cms.settings.logoImageSrc ? (
                <SafeImage
                  src={cms.settings.logoImageSrc}
                  alt={`${cms.settings.brandName} logo`}
                  className="w-8 h-8 rounded-lg object-cover shrink-0 border border-[var(--border-subtle)]"
                />
              ) : (
                <BrandMark className="w-8 h-8 shrink-0" />
              )}
              <span className="font-display text-lg font-semibold tracking-tight">
                {cms.settings.brandName}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] max-w-xs">
              {cms.settings.footerDescription || cms.settings.tagline}
            </p>
            {cms.settings.alternateName && (
              <p className="text-xs text-[var(--text-muted)]">
                Also known locally as {cms.settings.alternateName}.
              </p>
            )}
          </div>

          {/* Menu & Showcase */}
          <div>
            <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">
              Menu &amp; Showcase
            </h2>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {menuGroupLinks.map((link) => (
                <li key={link.id}>
                  {link.isExternal || isSafeHttpUrl(link.to) ? (
                    <a
                      href={link.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--accent)] transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link to={link.to} className="hover:text-[var(--accent)] transition-colors">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Shop Info */}
          <div>
            <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">
              Information
            </h2>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {infoGroupLinks.map((link) => (
                <li key={link.id}>
                  {link.isExternal || isSafeHttpUrl(link.to) ? (
                    <a
                      href={link.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--accent)] transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link to={link.to} className="hover:text-[var(--accent)] transition-colors">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Social Icons */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              Visit &amp; Connect
            </h2>
            <div className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {address && (
                <a
                  href={cms.contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 hover:text-[var(--accent)] transition-colors"
                >
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{address}</span>
                </a>
              )}
              {phoneDisplay && (
                <a
                  href={cms.contact.phoneHref}
                  className="flex items-center gap-2.5 hover:text-[var(--accent)] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span className="tabular-nums">{phoneDisplay}</span>
                </a>
              )}
              {cms.contact.email && (
                <a
                  href={`mailto:${cms.contact.email}`}
                  className="flex items-center gap-2.5 hover:text-[var(--accent)] transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span className="break-all">{cms.contact.email}</span>
                </a>
              )}
            </div>

            {/* Recognizable Social & Maps Icon Row */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {isSafeHttpUrl(cms.contact.googleMapsListingUrl) && (
                <a
                  href={cms.contact.googleMapsListingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${cms.settings.brandName} on Google Maps`}
                  title="Google Maps"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
                >
                  <GoogleMapsIcon className="w-5 h-5" />
                </a>
              )}
              {isSafeHttpUrl(cms.contact.instagramUrl) && (
                <a
                  href={cms.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow ${cms.settings.brandName} on Instagram`}
                  title="Instagram"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[#E1306C] transition-colors"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>
              )}
              {isSafeHttpUrl(cms.contact.facebookUrl) && (
                <a
                  href={cms.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow ${cms.settings.brandName} on Facebook`}
                  title="Facebook"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[#1877F2] transition-colors"
                >
                  <FacebookIcon className="w-5 h-5" />
                </a>
              )}
              {isSafeHttpUrl(cms.contact.youtubeUrl) && (
                <a
                  href={cms.contact.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow ${cms.settings.brandName} on YouTube`}
                  title="YouTube"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[#FF0000] transition-colors"
                >
                  <Youtube className="w-5 h-5" aria-hidden="true" />
                </a>
              )}
              {isSafeHttpUrl(cms.contact.websiteUrl) && (
                <a
                  href={cms.contact.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Official Website"
                  title="Website"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
                >
                  <Globe className="w-5 h-5" aria-hidden="true" />
                </a>
              )}
              {cms.contact.customSocialLinks
                .filter((item) => item.label.trim() && isSafeHttpUrl(item.url))
                .map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 h-10 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border-subtle)] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[var(--text-muted)]">
          <p>
            © {year} {cms.settings.brandName}. {cms.settings.copyrightText}
          </p>
          <div className="flex flex-wrap items-center gap-4 whitespace-nowrap">
            <Link to="/privacy" className="hover:text-[var(--text-primary)] transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <a
              href={cms.contact.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Get Directions
            </a>
            <span aria-hidden="true">·</span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors font-medium"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Admin Demo</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
