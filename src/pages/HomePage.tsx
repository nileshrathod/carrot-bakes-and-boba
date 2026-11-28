import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Navigation, Phone, Star } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { SITE_CONFIG } from '../data/siteConfig';
import { MENU_CATEGORIES, MENU_ITEMS, formatPrice, type MenuCategoryId } from '../data/menuData';
import { INITIAL_GALLERY_ITEMS } from '../data/galleryData';
import { usePlaceData } from '../context/PlaceContext';
import { HeroSection } from '../components/HeroSection';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { AboutSection } from '../components/AboutSection';
import { GalleryGrid } from '../components/GalleryGrid';
import { LocationMap } from '../components/LocationMap';
import { ShopHoursList } from '../components/ShopHoursList';
import { FacebookIcon, InstagramIcon } from '../components/BrandIcons';

interface HomePageProps {
  quotaExceeded: boolean;
}

export function HomePage({ quotaExceeded }: HomePageProps) {
  usePageMeta({
    title: 'Carrot Bakes & Boba — Bakery & Bubble Tea in Regina, SK',
    description:
      'Discover Carrot Bakes & Boba at 1920 D Francis St in Regina, SK. Browse signature milk teas, fruit jasmine teas, matcha, tiramisu cups, egg tarts, and savory buns.',
  });

  const { place } = usePlaceData();
  const [previewCategory, setPreviewCategory] = useState<MenuCategoryId>('milk-tea');

  const previewItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === previewCategory).slice(0, 6),
    [previewCategory]
  );

  const galleryPreview = useMemo(() => {
    const combined = [...(place?.photos ?? []).slice(0, 3), ...INITIAL_GALLERY_ITEMS];
    return combined.slice(0, 6);
  }, [place?.photos]);

  return (
    <div>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Featured Products & Specialties */}
      <FeaturedProducts />

      {/* 3. Compact Menu Preview */}
      <section className="py-16 sm:py-20 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
                Menu at a Glance
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
                Explore Drinks &amp; Daily Bakes
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
              <Link
                to="/bakery"
                className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
              >
                Cakes &amp; Baked Goods
              </Link>
              <span aria-hidden="true" className="text-[var(--border-strong)]">/</span>
              <Link
                to="/drinks"
                className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
              >
                Bubble Tea &amp; Drinks
              </Link>
            </div>
          </div>

          {/* Interactive Category Tabs */}
          <div
            role="tablist"
            aria-label="Menu preview categories"
            className="flex flex-wrap gap-1.5 p-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] mb-8"
          >
            {MENU_CATEGORIES.map((cat) => {
              const active = previewCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setPreviewCategory(cat.id)}
                  className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Clean Editorial Two-Column Menu List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
            {previewItems.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]"
              >
                <div className="space-y-1">
                  <h3 className="font-display text-base sm:text-lg font-semibold text-[var(--text-primary)]">
                    {item.name}
                    {item.sizeNote && (
                      <span className="font-sans text-xs font-normal text-[var(--text-muted)] ml-2">
                        ({item.sizeNote})
                      </span>
                    )}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <span className="text-sm font-semibold tabular-nums text-[var(--text-primary)] whitespace-nowrap shrink-0 pt-0.5">
                  {formatPrice(item.price)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-xs text-[var(--text-muted)] max-w-xl">
              {SITE_CONFIG.ordering.pricingDisclaimer}
            </p>
            <Link
              to="/menu"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>View Full Menu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Brand Story Preview */}
      <AboutSection />

      {/* 5. Photo Gallery Preview */}
      <section className="py-16 sm:py-20 bg-[var(--bg-canvas)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
                Inside the Bakery &amp; Tea Bar
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
                Photo Gallery Preview
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                Click any photograph to open the full-screen viewer with keyboard and swipe navigation.
              </p>
            </div>

            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <GalleryGrid items={galleryPreview} compact />
        </div>
      </section>

      {/* 6. Visit Our Shop + Interactive Google Maps */}
      <section className="py-16 sm:py-20 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
                  Visit Us in Regina
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
                  Stop by Francis Street
                </h2>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  Drop in for a fresh drink, pick up pastries to share, or follow our official social channels for daily bakes.
                </p>
              </div>

              {/* Show live Google Maps rating ONLY if returned dynamically by Places API */}
              {place?.rating && place?.userRatingCount && (
                <div className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
                  <Star className="w-4 h-4 fill-[var(--accent)] text-[var(--accent)]" aria-hidden="true" />
                  <span className="font-semibold tabular-nums text-[var(--text-primary)]">
                    {place.rating.toFixed(1)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {place.userRatingCount} Google Maps reviews
                  </span>
                </div>
              )}

              <div className="space-y-3 pt-1 text-sm">
                <a
                  href={SITE_CONFIG.location.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                >
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{place?.formattedAddress || SITE_CONFIG.location.fullAddress}</span>
                </a>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="flex items-center gap-2.5 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span className="tabular-nums">
                    {place?.nationalPhoneNumber || SITE_CONFIG.contact.phoneDisplay}
                  </span>
                </a>
              </div>

              <div className="pt-2 border-t border-[var(--border-subtle)]">
                <ShopHoursList />
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={SITE_CONFIG.location.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-5 py-2.5 text-sm font-semibold min-h-[44px] whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={SITE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Carrot Bakes & Boba on Instagram"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] hover:text-[#E1306C] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors min-h-[44px] whitespace-nowrap"
                >
                  <InstagramIcon className="w-4 h-4 shrink-0" />
                  <span>Instagram</span>
                </a>
                <a
                  href={SITE_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Carrot Bakes & Boba on Facebook"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] hover:text-[#1877F2] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors min-h-[44px] whitespace-nowrap"
                >
                  <FacebookIcon className="w-4 h-4 shrink-0" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <LocationMap quotaExceeded={quotaExceeded} heightClassName="h-[380px] sm:h-[460px]" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
