import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, SearchX } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategoryId } from '../data/menuData';
import { SITE_CONFIG } from '../data/siteConfig';
import { MenuCategoryFilter, type CategoryOption } from '../components/MenuCategoryFilter';
import { ProductCard } from '../components/ProductCard';

export function MenuPage() {
  usePageMeta({
    title: 'Full Menu — Carrot Bakes & Boba | Regina, SK',
    description:
      'Browse the Carrot Bakes & Boba menu: signature milk teas, brown sugar boba, fruit jasmine teas, matcha, Vietnamese coffee, 200g tiramisu cups, egg tarts, and savory buns.',
  });

  const [selectedCategory, setSelectedCategory] = useState<'all' | MenuCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryOptions: CategoryOption[] = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of MENU_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return [
      { id: 'all', label: 'All Items', count: MENU_ITEMS.length },
      ...MENU_CATEGORIES.map((c) => ({
        id: c.id,
        label: c.label,
        count: counts[c.id] || 0,
      })),
    ];
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const activeCategoryMeta = MENU_CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="bg-[var(--bg-canvas)] min-h-[70vh]">
      {/* Page Header */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
            {SITE_CONFIG.brandName} · Regina Menu
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
            Full Bakery &amp; Beverage Menu
          </h1>
          <p className="text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Explore our public menu selection across milk teas, fruit infusions, matcha, Vietnamese coffees, layered tiramisu cups, and Asian-inspired pastries.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-sm font-medium text-[var(--text-secondary)]">
            <Link to="/drinks" className="hover:text-[var(--accent)] underline underline-offset-4">
              Dedicated Drinks Page
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/bakery" className="hover:text-[var(--accent)] underline underline-offset-4">
              Dedicated Cakes &amp; Baked Goods Page
            </Link>
          </div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <MenuCategoryFilter
            categories={categoryOptions}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          {/* Pricing & Imagery Transparency Notice */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 sm:px-5 py-3.5 flex items-start gap-3 text-xs sm:text-sm text-[var(--text-secondary)]">
            <Info className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              {SITE_CONFIG.ordering.pricingDisclaimer} Product photographs shown below are illustrative demonstration images ready to be replaced with approved shop photography.
            </p>
          </div>

          {activeCategoryMeta && (
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                {activeCategoryMeta.label}
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                {activeCategoryMeta.description}
              </p>
            </div>
          )}

          {filteredItems.length === 0 ? (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-16 text-center space-y-3">
              <SearchX className="w-9 h-9 text-[var(--text-muted)] mx-auto" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                No menu items found
              </h2>
              <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                No items matched &ldquo;{searchQuery}&rdquo; in the selected category. Try clearing your search or viewing all categories.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-4 py-2 text-sm font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filteredItems.map((item) => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
