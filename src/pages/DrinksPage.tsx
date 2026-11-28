import { ExternalLink, Info } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { ASSET_MANIFEST } from '../data/siteConfig';
import { usePlaceData } from '../context/PlaceContext';
import { useContent } from '../context/ContentContext';
import { isSafeHttpUrl } from '../services/cmsStorage';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { GalleryGrid } from '../components/GalleryGrid';
import { FacebookIcon, GoogleMapsIcon, InstagramIcon } from '../components/BrandIcons';

export function DrinksPage() {
  const { place } = usePlaceData();
  const { cms } = useContent();

  usePageMeta({
    title: `Bubble Tea & Drinks — ${cms.settings.brandName} | Regina, SK`,
    description: `Browse bubble tea, brown sugar milk tea, roasted oolong, Thai milk tea, fresh strawberry jasmine tea, matcha lattes, and Vietnamese coffee at ${cms.settings.brandName}.`,
  });

  const milkTeas = cms.menuItems.filter((i) => i.category === 'milk-tea');
  const fruitAndSpecialty = cms.menuItems.filter((i) => i.category === 'fruit-specialty');
  const liveGooglePhotos = (place?.photos ?? []).slice(0, 6);

  return (
    <div className="bg-[var(--bg-canvas)]">
      {/* Editorial Banner */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
              <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
                Tea &amp; Coffee Bar · Regina, SK
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
                Bubble Tea, Fruit Teas &amp; Specialty Coffee
              </h1>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                Explore Carrot&apos;s Original Milk Tea, brown sugar boba favorites, crisp jasmine fruit infusions, ceremonial-style matcha lattes, and Vietnamese drip coffee variations.
              </p>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
                <Info className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  Customization options (sweetness, ice levels, hot/iced availability, milk alternatives, and boba or jelly toppings) are confirmed at the counter or on participating ordering platforms.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[260px] sm:min-h-[320px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                <SafeImage
                  src={ASSET_MANIFEST.milkTeaBoba.url}
                  alt={ASSET_MANIFEST.milkTeaBoba.alt}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-4 py-3">
                  <p className="text-xs text-white/90">
                    Illustrative temporary photography — replaceable with approved shop drink photos
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Milk Teas & Boba */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              Milk Tea &amp; Boba Classics
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              House signature blends, caramelized brown sugar, roasted oolong, Hong Kong style, and red &amp; green Thai milk teas.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {milkTeas.map((item) => (
              <ProductCard key={item.id} item={item} showCategory={false} />
            ))}
          </div>
        </div>
      </section>

      {/* Fruit Teas, Matcha & Vietnamese Coffee */}
      <section className="py-14 sm:py-16 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              Fruit Teas, Matcha &amp; Vietnamese Coffee
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              Refreshing jasmine fruit teas, sparkling passion fruit lemon drinks, matcha lattes, and Vietnamese specialty coffees including Cà Phê Phin and Bạc Xỉu.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {fruitAndSpecialty.map((item) => (
              <ProductCard key={item.id} item={item} showCategory={false} />
            ))}
          </div>

          <p className="text-xs text-[var(--text-muted)] pt-2">{cms.contact.pricingDisclaimer}</p>
        </div>
      </section>

      {/* Authentic Shop Photography from Verified Public Channels */}
      <section className="py-14 sm:py-16 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
                Authentic Shop Photos
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                See Real Drinks from {cms.settings.brandName}
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Explore authentic business and customer photographs directly from Google Maps, Instagram, and Facebook below.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {isSafeHttpUrl(place?.googleMapsURI || cms.contact.googleMapsListingUrl) && (
                <a
                  href={place?.googleMapsURI || cms.contact.googleMapsListingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors"
                >
                  <GoogleMapsIcon className="w-4 h-4" />
                  <span>Google Maps</span>
                  <ExternalLink className="w-3 h-3 text-[var(--text-muted)]" aria-hidden="true" />
                </a>
              )}
              {isSafeHttpUrl(cms.contact.instagramUrl) && (
                <a
                  href={cms.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>Instagram</span>
                  <ExternalLink className="w-3 h-3 text-[var(--text-muted)]" aria-hidden="true" />
                </a>
              )}
              {isSafeHttpUrl(cms.contact.facebookUrl) && (
                <a
                  href={cms.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors"
                >
                  <FacebookIcon className="w-4 h-4" />
                  <span>Facebook</span>
                  <ExternalLink className="w-3 h-3 text-[var(--text-muted)]" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {liveGooglePhotos.length > 0 && <GalleryGrid items={liveGooglePhotos} compact />}
        </div>
      </section>
    </div>
  );
}
