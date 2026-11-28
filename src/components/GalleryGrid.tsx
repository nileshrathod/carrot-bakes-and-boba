import { useRef, useState } from 'react';
import { Expand } from 'lucide-react';
import type { GalleryItem } from '../data/galleryData';
import { SafeImage } from './SafeImage';
import { FullscreenGalleryViewer } from './FullscreenGalleryViewer';

interface GalleryGridProps {
  items: GalleryItem[];
  compact?: boolean;
}

/**
 * Uniform 4:3 responsive photo grid (4 columns wide desktop, 3 medium desktop,
 * 2 tablet, 1 mobile). Every thumbnail uses identical 4:3 dimensions with
 * centered object-cover framing; clicking opens the full-screen viewer preserving
 * each image's original aspect ratio.
 */
export function GalleryGrid({ items, compact = false }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openViewer = (index: number, el: HTMLButtonElement) => {
    triggerRef.current = el;
    setActiveIndex(index);
  };

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-14 text-center">
        <p className="text-base font-medium text-[var(--text-primary)]">
          No photographs match this category yet.
        </p>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Try selecting another gallery category above.
        </p>
      </div>
    );
  }

  return (
    <>
      <div
        className={
          compact
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5'
            : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5'
        }
      >
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={(e) => openViewer(idx, e.currentTarget)}
            aria-label={`View full size: ${item.caption}`}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <SafeImage
              src={item.thumbnailUrl}
              alt={item.alt}
              objectPosition={item.objectPosition || 'center center'}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />

            {/* Measured hover scrim for legible caption */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-85 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4">
              <div className="flex items-end justify-between gap-2.5">
                <div className="min-w-0">
                  <p className="text-[11px] text-white/80 truncate">
                    {item.category}
                    <span aria-hidden="true"> · </span>
                    {item.source === 'google-places-live'
                      ? item.authorAttribution
                        ? `Google Maps · ${item.authorAttribution}`
                        : 'Google Maps listing'
                      : item.source === 'admin-upload'
                        ? 'Shop photo'
                        : 'Illustrative photo'}
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm font-medium text-white line-clamp-2">
                    {item.caption}
                  </p>
                </div>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/15 text-white shrink-0 backdrop-blur-xs">
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <FullscreenGalleryViewer
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
        returnFocusTo={triggerRef.current}
      />
    </>
  );
}
