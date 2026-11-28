import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';
import { ProductCard } from './ProductCard';

export function FeaturedProducts() {
  const featured = MENU_ITEMS.filter((item) => item.featured).slice(0, 6);

  return (
    <section className="py-16 sm:py-20 bg-[var(--bg-canvas)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
              House Favorites &amp; Signatures
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
              Crafted Drinks &amp; Bakery Classics
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Highlights from the Regina menu — from Carrot&apos;s Original Milk Tea and 200g tiramisu cups to flaky garlic butter croissants.
            </p>
          </div>

          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {featured.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
