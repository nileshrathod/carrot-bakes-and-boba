import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { ASSET_MANIFEST, SITE_CONFIG } from '../data/siteConfig';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  usePageMeta({
    title: 'About Us — Carrot Bakes & Boba | Regina, SK',
    description:
      'Learn about Carrot Bakes & Boba (Carrot Artisan Bakery & Tea) at 1920 D Francis St in Regina, SK — Asian-inspired pastries, tiramisu cups, bubble tea, matcha, and specialty coffee.',
  });

  return (
    <div className="bg-[var(--bg-canvas)]">
      {/* Photographic Banner */}
      <section className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-3xl space-y-4 mb-10">
            <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
              About {SITE_CONFIG.brandName}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
              Bakery Craft &amp; Tea Culture in Regina
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              Known across Regina as {SITE_CONFIG.brandName} and {SITE_CONFIG.alternateName}, our café on Francis Street brings together Asian-inspired pastries, layered desserts, bubble tea, and specialty coffee in one inviting space.
            </p>
          </div>

          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
            <SafeImage
              src={ASSET_MANIFEST.cafeInterior.url}
              alt={ASSET_MANIFEST.cafeInterior.alt}
              loading="eager"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-5 py-3.5">
              <p className="text-xs text-white/90">
                Illustrative café interior — replaceable with approved shop photography
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes the Shop Special (Verified Public Offerings Only) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
                What We Offer
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
                Two Crafts Under One Roof
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6 text-base leading-relaxed text-[var(--text-secondary)]">
              <p>
                At {SITE_CONFIG.brandName}, the pastry display and the beverage bar are built to complement each other. Visitors stop in for flaky garlic butter croissants, caramelized egg tarts, soft savory BBQ pork and teriyaki chicken buns, and layered 200g tiramisu cups in classic mascarpone, matcha, and blueberry.
              </p>
              <p>
                On the beverage side, the menu spans signature milk teas such as Carrot&apos;s Original Milk Tea, Brown Sugar Milk Tea, Roasted Oolong, and Red &amp; Green Thai Milk Tea, alongside bright jasmine fruit teas, sparkling passion fruit lemon drinks, matcha lattes, and Vietnamese specialty coffees including Cà Phê Phin and Bạc Xỉu.
              </p>
              <p>
                Whether you are meeting friends for an afternoon drink, grabbing a box of buns for home, or inquiring about a custom celebration cake, our goal is a warm, comfortable visit every time you walk through the doors on Francis Street.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Split Pillars */}
      <section className="py-16 sm:py-20 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--bg-elevated)]">
                <SafeImage
                  src={ASSET_MANIFEST.bakeryPastries.url}
                  alt={ASSET_MANIFEST.bakeryPastries.alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-7 space-y-3 flex-1 flex flex-col">
                <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  Bakery &amp; Desserts
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed flex-1">
                  Asian-inspired sweet and savory pastries, individual tiramisu dessert cups, coffee flan, and spiced carrot cake prepared for everyday treats and celebrations.
                </p>
                <div className="pt-2">
                  <Link
                    to="/bakery"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)]"
                  >
                    <span>Explore Cakes &amp; Baked Goods</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--bg-elevated)]">
                <SafeImage
                  src={ASSET_MANIFEST.fruitMatchaDrinks.url}
                  alt={ASSET_MANIFEST.fruitMatchaDrinks.alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-7 space-y-3 flex-1 flex flex-col">
                <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  Tea Bar &amp; Specialty Coffee
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed flex-1">
                  Rich boba milk teas, fragrant jasmine fruit infusions, sparkling refreshers, smooth matcha lattes, and Vietnamese-style coffees made to pair with your pastry.
                </p>
                <div className="pt-2">
                  <Link
                    to="/drinks"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)]"
                  >
                    <span>Explore Bubble Tea &amp; Drinks</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visit Call to Action */}
      <section className="py-16 sm:py-20 bg-[var(--bg-canvas)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] text-balance">
            Come Visit Us in Regina
          </h2>
          <p className="text-base text-[var(--text-secondary)] max-w-xl mx-auto">
            Find us at {SITE_CONFIG.location.fullAddress}, or explore the full menu before your next visit.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link
              to="/menu"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-6 py-3 text-sm font-semibold min-h-[46px]"
            >
              <span>Explore Full Menu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/visit"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors px-6 py-3 text-sm font-medium min-h-[46px]"
            >
              <MapPin className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Directions &amp; Hours</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
