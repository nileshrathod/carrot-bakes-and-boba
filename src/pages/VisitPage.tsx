import { MapPin, Navigation, Phone } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePlaceData } from '../context/PlaceContext';
import { LocationMap } from '../components/LocationMap';
import { ShopHoursList } from '../components/ShopHoursList';
import { FacebookIcon, GoogleMapsIcon, InstagramIcon } from '../components/BrandIcons';

interface VisitPageProps {
  quotaExceeded: boolean;
}

export function VisitPage({ quotaExceeded }: VisitPageProps) {
  usePageMeta({
    title: 'Visit Us — Carrot Bakes & Boba | 1920 D Francis St, Regina, SK',
    description:
      'Find Carrot Bakes & Boba at 1920 D Francis St, Regina, SK S4N 6B3. View our interactive Google Map, get directions, opening hours, phone number, and social links.',
  });

  const { place } = usePlaceData();
  const address = place?.formattedAddress || SITE_CONFIG.location.fullAddress;
  const phone = place?.nationalPhoneNumber || SITE_CONFIG.contact.phoneDisplay;

  return (
    <div className="bg-[var(--bg-canvas)] min-h-[75vh]">
      {/* Page Header */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
            Location &amp; Hours
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
            Visit {SITE_CONFIG.brandName}
          </h1>
          <p className="text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Stop by our bakery and bubble tea shop on Francis Street in Regina, Saskatchewan.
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
                  {SITE_CONFIG.brandName}
                </h2>

                <a
                  href={SITE_CONFIG.location.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                >
                  <MapPin className="w-4 h-4 mt-1 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{address}</span>
                </a>

                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="flex items-center gap-2.5 text-sm sm:text-base text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span className="tabular-nums">{phone}</span>
                </a>
              </div>

              <div className="pt-5 border-t border-[var(--border-subtle)]">
                <ShopHoursList />
              </div>

              {/* Primary Directions Action */}
              <div className="pt-5 border-t border-[var(--border-subtle)] space-y-4">
                <a
                  href={SITE_CONFIG.location.googleMapsDirectionsUrl}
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
                    <a
                      href={SITE_CONFIG.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Follow Carrot Bakes & Boba on Instagram"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] hover:text-[#E1306C] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors min-h-[42px]"
                    >
                      <InstagramIcon className="w-4 h-4 shrink-0" />
                      <span>Instagram</span>
                    </a>

                    <a
                      href={SITE_CONFIG.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Follow Carrot Bakes & Boba on Facebook"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] hover:text-[#1877F2] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors min-h-[42px]"
                    >
                      <FacebookIcon className="w-4 h-4 shrink-0" />
                      <span>Facebook</span>
                    </a>

                    <a
                      href={SITE_CONFIG.location.googleMapsListingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View Carrot Bakes & Boba on Google Maps"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors min-h-[42px]"
                    >
                      <GoogleMapsIcon className="w-4 h-4 shrink-0" />
                      <span>Google Maps</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Single Embedded Map */}
            <div className="lg:col-span-7">
              <LocationMap
                quotaExceeded={quotaExceeded}
                heightClassName="h-[420px] sm:h-[520px]"
                caption={`${SITE_CONFIG.brandName} — ${SITE_CONFIG.location.street}, ${SITE_CONFIG.location.city}`}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
