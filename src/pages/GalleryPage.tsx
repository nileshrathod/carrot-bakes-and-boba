import { useMemo, useState } from 'react';
import { Info, Search } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import type { GalleryItem } from '../data/galleryData';
import { usePlaceData } from '../context/PlaceContext';
import { useContent } from '../context/ContentContext';
import { GalleryGrid } from '../components/GalleryGrid';
import { SocialMediaShowcase } from '../components/SocialMediaShowcase';

export function GalleryPage() {
  const { place } = usePlaceData();
  const { cms } = useContent();

  usePageMeta({
    title: `Photo Gallery — ${cms.settings.brandName} | Regina, SK`,
    description: `Explore full-screen photography and videos from ${cms.settings.brandName} in Regina, SK.`,
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const allItems: GalleryItem[] = useMemo(() => {
    const livePhotos = place?.photos ?? [];
    const cmsPhotos: GalleryItem[] = cms.galleries.flatMap((gallery) =>
      gallery.images.map((img) => ({
        id: img.id,
        url: img.src,
        thumbnailUrl: img.src,
        alt: img.alt || img.title || gallery.name,
        title: img.title,
        caption: img.caption || img.title || gallery.name,
        category: gallery.name,
        aspect: 'landscape' as const,
        source: img.source,
        licenseStatus:
          img.source === 'admin-upload'
            ? 'Uploaded shop photography'
            : 'Illustrative demonstration photo',
        objectPosition: img.objectPosition,
      }))
    );
    return [...livePhotos, ...cmsPhotos];
  }, [place?.photos, cms.galleries]);

  const categories = useMemo(() => {
    const seen = new Set<string>();
    for (const item of allItems) {
      seen.add(String(item.category));
    }
    return ['All', ...Array.from(seen)];
  }, [allItems]);

  const activeGallery = useMemo(
    () => cms.galleries.find((g) => g.name === selectedCategory),
    [cms.galleries, selectedCategory]
  );

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allItems.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.caption.toLowerCase().includes(q) ||
        (item.title || '').toLowerCase().includes(q) ||
        String(item.category).toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [allItems, selectedCategory, searchQuery]);

  const liveCount = place?.photos?.length ?? 0;
  const uploadedCount = useMemo(
    () =>
      cms.galleries.reduce(
        (sum, g) => sum + g.images.filter((i) => i.source === 'admin-upload').length,
        0
      ),
    [cms.galleries]
  );

  return (
    <div className="bg-[var(--bg-canvas)] min-h-[75vh]">
      {/* Header */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
            Visual Showcase · Full-Screen Viewer
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
            Photo Gallery &amp; Media
          </h1>
          <p className="text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Browse curated collections by gallery or select any photograph to open the full-screen viewer with keyboard arrows and touch swipe navigation.
          </p>

          {/* Category Filter Bar + Search */}
          <div className="pt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label="Filter gallery by collection"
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

            <div className="relative w-full sm:w-64">
              <Search
                className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search gallery photos..."
                aria-label="Search gallery photos"
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] pl-9 pr-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] min-h-[40px]"
              />
            </div>
          </div>

          {activeGallery?.description && (
            <p className="text-sm text-[var(--text-secondary)] max-w-2xl pt-1">
              {activeGallery.description}
            </p>
          )}
        </div>
      </section>

      {/* Full-Available-Viewport-Width Gallery Container */}
      <section className="py-8 sm:py-10 px-3 sm:px-6 lg:px-8 mx-auto max-w-[1600px] space-y-6">
        {/* Source Transparency Note */}
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 sm:px-5 py-3.5 flex items-start gap-3 text-xs sm:text-sm text-[var(--text-secondary)]">
          <Info className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            Showing{' '}
            <strong className="text-[var(--text-primary)] tabular-nums">
              {visibleItems.length}
            </strong>{' '}
            {visibleItems.length === 1 ? 'photograph' : 'photographs'} across{' '}
            <strong className="text-[var(--text-primary)] tabular-nums">
              {cms.galleries.length}
            </strong>{' '}
            {cms.galleries.length === 1 ? 'gallery' : 'galleries'}
            {uploadedCount > 0 ? ` (including ${uploadedCount} newly uploaded shop photos)` : ''}
            {liveCount > 0 ? ` and ${liveCount} live Google Maps listing photos` : ''}.
          </p>
        </div>

        <GalleryGrid items={visibleItems} />
      </section>

      {/* Social Media & Videos Section */}
      <SocialMediaShowcase
        placement="gallery"
        kicker="Videos & Social Highlights"
        headline="Reels, Videos & Official Channels"
        description="Watch shop videos and explore official social media highlights."
        surface="surface"
      />
    </div>
  );
}
