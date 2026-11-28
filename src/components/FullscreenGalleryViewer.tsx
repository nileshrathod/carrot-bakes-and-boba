import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import type { GalleryItem } from '../data/galleryData';
import { SafeImage } from './SafeImage';

interface FullscreenGalleryViewerProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  returnFocusTo?: HTMLElement | null;
}

/**
 * Full-screen responsive lightbox supporting:
 * - Keyboard Left/Right navigation & Escape to close
 * - Touch swipe navigation on mobile
 * - Body scroll lock while open
 * - Accessible focus management and restoration on close
 * - Aspect-ratio preservation, captions, source/attribution label, and tabular counter
 */
export function FullscreenGalleryViewer({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
  returnFocusTo,
}: FullscreenGalleryViewerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button for keyboard accessibility
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (returnFocusTo && typeof returnFocusTo.focus === 'function') {
        returnFocusTo.focus();
      }
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex, returnFocusTo]);

  if (!isOpen) return null;

  const current = items[activeIndex];
  const handlePrev = () => onChangeIndex((activeIndex - 1 + items.length) % items.length);
  const handleNext = () => onChangeIndex((activeIndex + 1) % items.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = touchStartXRef.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartXRef.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${current.caption}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#12100E]/92 dark:bg-[#0B0A09]/95 backdrop-blur-sm text-[#F8F2EA]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-white/10">
        <div className="flex items-center gap-3 text-xs sm:text-sm text-[#D6C9BC]">
          <span className="font-semibold tabular-nums text-[#F8F2EA]">
            {activeIndex + 1} of {items.length}
          </span>
          <span aria-hidden="true">·</span>
          <span>{current.category}</span>
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close full-screen viewer"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/10 hover:bg-white/20 transition-colors px-3 py-2 text-xs sm:text-sm font-medium text-[#F8F2EA] cursor-pointer min-h-[40px]"
        >
          <X className="w-4 h-4" aria-hidden="true" />
          <span>Close</span>
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative flex-1 flex items-center justify-center px-3 sm:px-14 py-4 overflow-hidden"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous image"
            className="absolute left-2 sm:left-5 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 bg-black/50 hover:bg-black/75 text-[#F8F2EA] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        <figure className="max-h-full max-w-6xl flex flex-col items-center justify-center">
          <SafeImage
            src={current.url}
            alt={current.alt}
            loading="eager"
            objectPosition={current.objectPosition}
            className="max-h-[72vh] sm:max-h-[76vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
          />
        </figure>

        {items.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next image"
            className="absolute right-2 sm:right-5 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 bg-black/50 hover:bg-black/75 text-[#F8F2EA] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Caption & Source Attribution Bar */}
      <div className="border-t border-white/10 bg-black/35 px-4 sm:px-6 py-4">
        <div className="mx-auto max-w-4xl flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#F8F2EA] leading-relaxed">{current.caption}</p>
          <p className="text-xs text-[#C8BCAF] shrink-0 sm:text-right">
            {current.source === 'google-places-live' ? (
              <span>
                Google Maps listing photo
                {current.authorAttribution && (
                  <>
                    {' · '}
                    {current.authorUri ? (
                      <a
                        href={current.authorUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline hover:text-white"
                      >
                        Photo by {current.authorAttribution}
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span>Photo by {current.authorAttribution}</span>
                    )}
                  </>
                )}
              </span>
            ) : current.source === 'admin-upload' ? (
              <span>Shop gallery photograph</span>
            ) : (
              <span>Illustrative demonstration photography</span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
