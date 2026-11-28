import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { ASSET_MANIFEST, SITE_CONFIG } from '../data/siteConfig';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Typography Column */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[var(--accent)]">
              Regina, Saskatchewan · 1920 D Francis St
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.1] tracking-tight text-[var(--text-primary)] text-balance">
              A Little Sweetness in Every Sip &amp; Bite
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-xl">
              Discover Asian-inspired pastries, layered tiramisu cups, signature boba milk teas, ceremonial matcha, and Vietnamese coffee at {SITE_CONFIG.brandName}.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors duration-150 px-6 py-3 text-sm sm:text-base font-semibold min-h-[46px] whitespace-nowrap"
              >
                <span>Explore the Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/visit"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-150 px-5 py-3 text-sm sm:text-base font-medium min-h-[46px] whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Find Our Shop</span>
              </Link>
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
              <span>Signature Milk Teas</span>
              <span aria-hidden="true">·</span>
              <span>200g Tiramisu Cups</span>
              <span aria-hidden="true">·</span>
              <span>Pastries &amp; Savory Buns</span>
            </div>
          </div>

          {/* Right Wide Editorial Photography Column */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-[var(--shadow-card)]">
              <SafeImage
                src={ASSET_MANIFEST.heroSpread.url}
                alt={ASSET_MANIFEST.heroSpread.alt}
                objectPosition={ASSET_MANIFEST.heroSpread.objectPosition}
                loading="eager"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-5 py-4">
                <p className="text-xs text-white/90">
                  Illustrative demonstration photography — replaceable with official shop photos
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
