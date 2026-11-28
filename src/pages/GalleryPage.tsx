import { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { INITIAL_GALLERY_ITEMS, type GalleryCategory, type GalleryItem } from '../data/galleryData';
import { usePlaceData } from '../context/PlaceContext';
import { GalleryGrid } from '../components/GalleryGrid';

export function GalleryPage() {
  usePageMeta({
    title: 'Photo Gallery — Carrot Bakes & Boba | Regina, SK',
    description:
      'Explore full-screen photography of Carrot Bakes & Boba drinks, tiramisu cups, artisan pastries, and café atmosphere in Regina, SK.',
  });

  const { place } = usePlaceData();
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');

  const allItems: GalleryItem[] = useMemo(() => {
    const livePhotos = place?.photos ?? [];
    return [...livePhotos, ...INITIAL_GALLERY_ITEMS];
  }, [place?.photos]);

  const categories = useMemo(() => {
    const seen = new Set<GalleryCategory>();
    for (const item of allItems) {
      seen.add(item.category);
    }
    return ['All', ...Array.from(seen)] as Array<'All' | GalleryCategory>;
  }, [allItems]);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return allItems;
    return allItems.filter((item) => item.category === selectedCategory);
  }, [allItems, selectedCategory]);

  const liveCount = place?.photos?.length ?? 0;

  return (
    <div className="bg-[var(--bg-canvas)] min-h-[75vh]">
      {/* Header */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
            Visual Showcase · Full-Screen Viewer
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
            Photo Gallery
          </h1>
          <p className="text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Select any photograph to open the full-screen viewer. Use keyboard arrows, on-screen controls, or swipe gestures on mobile to browse.
          </p>

          {/* Category Filter Bar */}
          <div className="pt-2">
            <div
              role="group"
              aria-label="Filter gallery by category"
              className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Full-Available-Viewport-Width Gallery Container */}
      <section className="py-8 sm:py-10 px-3 sm:px-6 lg:px-8 mx-auto max-w-[1600px] space-y-6">
        {/* Source Transparency Note */}
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 sm:px-5 py-3.5 flex items-start gap-3 text-xs sm:text-sm text-[var(--text-secondary)]">
          <Info className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            {liveCount > 0 ? (
              <>
                Displaying <strong className="text-[var(--text-primary)] tabular-nums">{liveCount}</strong> live Google Maps listing photos (with photographer attributions) alongside curated illustrative demonstration photography ready to be replaced with approved shop assets.
              </>
            ) : (
              <>
                Curated illustrative demonstration photography is shown below in a centralized gallery data structure so approved shop photographs from Carrot Bakes &amp; Boba can be dropped in directly.
              </>
            )}
          </p>
        </div>

        <GalleryGrid items={visibleItems} />
      </section>
    </div>
  );
}
