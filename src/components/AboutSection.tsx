import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ASSET_MANIFEST, SITE_CONFIG } from '../data/siteConfig';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section className="py-16 sm:py-20 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              <SafeImage
                src={ASSET_MANIFEST.cafeInterior.url}
                alt={ASSET_MANIFEST.cafeInterior.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-5 py-3.5">
                <p className="text-xs text-white/90">
                  Illustrative bakery café atmosphere — ready for interior photography
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
              About {SITE_CONFIG.brandName}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
              A Welcoming Corner for Pastries, Tea &amp; Good Company
            </h2>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              Located on Francis Street in Regina, {SITE_CONFIG.brandName} (also known locally as {SITE_CONFIG.alternateName}) brings together an Asian-inspired bakery case and a thoughtfully crafted tea and coffee bar under one roof.
            </p>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              Whether you are stopping in for a warm savory bun and Vietnamese coffee, catching up over brown sugar boba and matcha, or picking up layered tiramisu cups to share at home, the café is designed to be relaxed, clean, and welcoming.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
