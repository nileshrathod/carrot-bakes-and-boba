import { ExternalLink, Info } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { ASSET_MANIFEST } from '../data/siteConfig';
import { usePlaceData } from '../context/PlaceContext';
import { useContent } from '../context/ContentContext';
import { isSafeHttpUrl } from '../services/cmsStorage';
import { ProductCard } from '../components/ProductCard';
import { CustomCakeInquiryForm } from '../components/CustomCakeInquiryForm';
import { SafeImage } from '../components/SafeImage';
import { GalleryGrid } from '../components/GalleryGrid';
import { FacebookIcon, GoogleMapsIcon, InstagramIcon } from '../components/BrandIcons';

export function BakeryPage() {
  const { place } = usePlaceData();
  const { cms } = useContent();

  usePageMeta({
    title: `Cakes & Baked Goods — ${cms.settings.brandName} | Regina, SK`,
    description: `Explore ${cms.settings.brandName} baked goods: Mascarpone, Matcha, and Blueberry 200g tiramisu cups, garlic butter croissants, egg tarts, carrot cake, and savory buns.`,
  });

  const tiramisuAndCakes = cms.menuItems.filter((i) => i.category === 'tiramisu-cakes');
  const pastriesAndBuns = cms.menuItems.filter((i) => i.category === 'pastries-buns');
  const liveGooglePhotos = (place?.photos ?? []).slice(0, 6);

  return (
    <div className="bg-[var(--bg-canvas)]">
      {/* Editorial Banner */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
              <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
                Bakery Showcase · Regina, SK
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
                Cakes, Tiramisu &amp; Baked Goods
              </h1>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                From layered 200g mascarpone, matcha, and blueberry tiramisu cups to flaky garlic butter croissants, caramelized egg tarts, and savory buns.
              </p>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Daily pastry selection may vary by bake schedule. Please ask our team in-store or call {cms.contact.phoneDisplay} for allergen details and current counter availability.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[260px] sm:min-h-[320px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                <SafeImage
                  src={ASSET_MANIFEST.tiramisuCups.url}
                  alt={ASSET_MANIFEST.tiramisuCups.alt}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-4 py-3">
                  <p className="text-xs text-white/90">
                    Illustrative temporary photography — replaceable with approved shop bakery photos
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tiramisu Cups & Cakes */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              Tiramisu Cups, Flan &amp; Cakes
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              Creamy individual 200g tiramisu cups, coffee flan, and house spiced carrot cake.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {tiramisuAndCakes.map((item) => (
              <ProductCard key={item.id} item={item} showCategory={false} />
            ))}
          </div>
        </div>
      </section>

      {/* Pastries & Savory Buns */}
      <section className="py-14 sm:py-16 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              Pastries &amp; Savory Bakery Buns
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              Golden laminated croissants, caramelized egg tarts, and soft savory buns from the pastry counter.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {pastriesAndBuns.map((item) => (
              <ProductCard key={item.id} item={item} showCategory={false} />
            ))}
          </div>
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
                See Fresh Bakes from {cms.settings.brandName}
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Browse authentic business and customer photographs directly on Google Maps, Instagram, and Facebook below.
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

      {/* Custom Cake Inquiry Preview Section */}
      <section className="py-14 sm:py-20 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
              Special Occasions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              Custom Cake Inquiry Preview
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Local Regina patrons have noted ordering custom celebration cakes such as vanilla chiffon cakes through {cms.settings.brandName}. Use this demonstration form to preview how advance cake inquiries can be captured online.
            </p>
          </div>

          <CustomCakeInquiryForm />

          <div className="flex items-start gap-2.5 text-xs text-[var(--text-muted)]">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent)]" aria-hidden="true" />
            <p>
              Allergy &amp; Dietary Note: Please contact the bakery directly regarding gluten, dairy, egg, nut, or soy sensitivities. No automated dietary guarantees are published online.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
