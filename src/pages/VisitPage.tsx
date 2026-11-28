import { Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { usePlaceData } from '../context/PlaceContext';
import { useContent } from '../context/ContentContext';
import { isSafeHttpUrl } from '../services/cmsStorage';
import { LocationMap } from '../components/LocationMap';
import { ShopHoursList } from '../components/ShopHoursList';
import { FacebookIcon, GoogleMapsIcon, InstagramIcon } from '../components/BrandIcons';

interface VisitPageProps {
  quotaExceeded: boolean;
}

export function VisitPage({ quotaExceeded }: VisitPageProps) {
  const { place } = usePlaceData();
  const { cms } = useContent();

  usePageMeta({
    title: `Visit Us — ${cms.settings.brandName} | ${cms.contact.street}, ${cms.contact.city}`,
    description: `Find ${cms.settings.brandName} at ${cms.contact.fullAddress}. View our interactive Google Map, get directions, opening hours, phone number, and social links.`,
  });

  const address = cms.contact.fullAddress || place?.formattedAddress || '';
  const phone = cms.contact.phoneDisplay || place?.nationalPhoneNumber || '';

  return (
    <div className="bg-[var(--bg-canvas)] min-h-[75vh]">
      {/* Page Header */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
            Location &amp; Hours
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
            Visit {cms.settings.brandName}
          </h1>
          <p className="text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            {cms.homepage.visitDescription}
          </p>
        </div>
      </section>

      {/* Balanced Two-Column Layout: Left Visit Info, Right Single Map */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Visit Information */}
            <div className="lg:col-span-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7 space-y-6">
              <div className="space-y-3.5">
                <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {cms.settings.brandName}
                </h2>

                <a
                  href={cms.contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                >
                  <MapPin className="w-4 h-4 mt-1 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{address}</span>
                </a>

                <a
                  href={cms.contact.phoneHref}
                  className="flex items-center gap-2.5 text-sm sm:text-base text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span className="tabular-nums">{phone}</span>
                </a>

                {cms.contact.email && (
                  <a
                    href={`mailto:${cms.contact.email}`}
                    className="flex items-center gap-2.5 text-sm sm:text-base text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span className="break-all">{cms.contact.email}</span>
                  </a>
                )}
              </div>

              <div className="pt-5 border-t border-[var(--border-subtle)]">
                <ShopHoursList />
              </div>

              {/* Primary Directions Action */}
              <div className="pt-5 border-t border-[var(--border-subtle)] space-y-4">
                <a
                  href={cms.contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-5 py-3 text-sm font-semibold min-h-[46px]"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>

                {/* Compact Recognizable Brand Icon Row */}
                <div className="space-y-2.5 pt-1">
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    Follow for daily bakes &amp; seasonal updates
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {isSafeHttpUrl(cms.contact.instagramUrl) && (
                      <a
                        href={cms.contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Follow ${cms.settings.brandName} on Instagram`}
                        className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] hover:text-[#E1306C] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors min-h-[42px]"
                      >
                        <InstagramIcon className="w-4 h-4 shrink-0" />
                        <span>Instagram</span>
                      </a>
                    )}

                    {isSafeHttpUrl(cms.contact.facebookUrl) && (
                      <a
                        href={cms.contact.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Follow ${cms.settings.brandName} on Facebook`}
                        className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] hover:text-[#1877F2] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors min-h-[42px]"
                      >
                        <FacebookIcon className="w-4 h-4 shrink-0" />
                        <span>Facebook</span>
                      </a>
                    )}

                    {isSafeHttpUrl(cms.contact.googleMapsListingUrl) && (
                      <a
                        href={cms.contact.googleMapsListingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${cms.settings.brandName} on Google Maps`}
                        className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors min-h-[42px]"
                      >
                        <GoogleMapsIcon className="w-4 h-4 shrink-0" />
                        <span>Google Maps</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Single Embedded Map */}
            <div className="lg:col-span-7">
              <LocationMap
                quotaExceeded={quotaExceeded}
                heightClassName="h-[420px] sm:h-[520px]"
                caption={`${cms.settings.brandName} — ${cms.contact.street}, ${cms.contact.city}`}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
