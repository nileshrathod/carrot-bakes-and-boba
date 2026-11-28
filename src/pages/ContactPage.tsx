import { MapPin, Navigation, Phone } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePlaceData } from '../context/PlaceContext';
import { ContactForm } from '../components/ContactForm';
import { LocationMap } from '../components/LocationMap';
import { ShopHoursList } from '../components/ShopHoursList';
import { FacebookIcon, GoogleMapsIcon, InstagramIcon } from '../components/BrandIcons';

interface ContactPageProps {
  quotaExceeded: boolean;
}

export function ContactPage({ quotaExceeded }: ContactPageProps) {
  usePageMeta({
    title: 'Contact Us — Carrot Bakes & Boba | Regina, SK',
    description:
      'Get in touch with Carrot Bakes & Boba in Regina, SK. Call (306) 559-4546, visit 1920 D Francis St, connect on Instagram or Facebook, or send an inquiry.',
  });

  const { place } = usePlaceData();
  const address = place?.formattedAddress || SITE_CONFIG.location.fullAddress;
  const phone = place?.nationalPhoneNumber || SITE_CONFIG.contact.phoneDisplay;

  return (
    <div className="bg-[var(--bg-canvas)] min-h-[75vh]">
      {/* Header */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
            Get in Touch
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
            Contact {SITE_CONFIG.brandName}
          </h1>
          <p className="text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Have a question about today&apos;s pastry counter, allergens, or a custom cake request? Reach the shop by phone, connect on social media, or preview our inquiry form below.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5">
                <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  Shop Details
                </h2>

                <div className="space-y-3 text-sm">
                  <a
                    href={SITE_CONFIG.location.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span>{address}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="flex items-center gap-2.5 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span className="tabular-nums">{phone}</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)]">
                  <ShopHoursList />
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2.5">
                  <a
                    href={SITE_CONFIG.location.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-4 py-2 text-xs sm:text-sm font-semibold min-h-[40px]"
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Directions</span>
                  </a>
                  <a
                    href={SITE_CONFIG.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Carrot Bakes & Boba on Instagram"
                    title="Instagram"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[#E1306C] transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={SITE_CONFIG.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Carrot Bakes & Boba on Facebook"
                    title="Facebook"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[#1877F2] transition-colors"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={SITE_CONFIG.location.googleMapsListingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Carrot Bakes & Boba on Google Maps"
                    title="Google Maps"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] transition-colors"
                  >
                    <GoogleMapsIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>

          {/* Map Preview */}
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              Find Us on the Map
            </h2>
            <LocationMap quotaExceeded={quotaExceeded} heightClassName="h-[340px] sm:h-[400px]" />
          </div>
        </div>
      </section>
    </div>
  );
}
