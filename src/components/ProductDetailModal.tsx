import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, MapPin, Navigation, Info } from 'lucide-react';
import type { MenuItem } from '../data/menuData';
import { formatPrice, MENU_CATEGORIES } from '../data/menuData';
import { SITE_CONFIG } from '../data/siteConfig';
import { SafeImage } from './SafeImage';

interface ProductDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  returnFocusTo?: HTMLElement | null;
}

/**
 * Informational product detail viewer showcasing verified description,
 * category, size note, reference price (if publicly listed), and shop visit actions.
 * Contains no e-commerce or checkout controls.
 */
export function ProductDetailModal({
  item,
  onClose,
  returnFocusTo,
}: ProductDetailModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (returnFocusTo && typeof returnFocusTo.focus === 'function') {
        returnFocusTo.focus();
      }
    };
  }, [item, onClose, returnFocusTo]);

  if (!item) return null;

  const categoryLabel =
    MENU_CATEGORIES.find((c) => c.id === item.category)?.label ?? item.category;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Product details for ${item.name}`}
    >
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl">
        {/* Image Header */}
        <div className="relative aspect-[4/3] w-full bg-[var(--bg-elevated)]">
          <SafeImage
            src={item.image}
            alt={item.imageAlt}
            objectPosition={item.imageObjectPosition}
            loading="eager"
            className="h-full w-full object-cover"
          />
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute top-3 right-3 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-4 py-2.5">
            <p className="text-[11px] text-white/90">
              {item.imageSourceLabel ||
                (item.isPlaceholderImage
                  ? 'Illustrative temporary photography'
                  : 'Authentic Carrot Bakes & Boba photograph')}
            </p>
          </div>
        </div>

        {/* Details Body */}
        <div className="p-6 space-y-4">
          <div className="space-y-1.5">
            <p className="text-xs text-[var(--text-muted)]">
              <span>{categoryLabel}</span>
              {item.sizeNote && (
                <>
                  <span aria-hidden="true"> · </span>
                  <span>{item.sizeNote}</span>
                </>
              )}
              {item.signature && (
                <>
                  <span aria-hidden="true"> · </span>
                  <span className="text-[var(--accent)] font-medium">House favorite</span>
                </>
              )}
            </p>
            <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              {item.name}
            </h2>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            {item.description}
          </p>

          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 space-y-1.5 text-xs text-[var(--text-secondary)]">
            <div className="flex items-center justify-between gap-3">
              <span className="font-medium text-[var(--text-primary)]">
                Reference Menu Price
              </span>
              <span className="font-semibold tabular-nums text-[var(--text-primary)]">
                {formatPrice(item.price)}
              </span>
            </div>
            <p className="flex items-start gap-1.5 text-[var(--text-muted)] leading-relaxed">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--accent)]" aria-hidden="true" />
              <span>
                Available in-store at {SITE_CONFIG.location.street}. Daily availability, customizations, and allergen details are confirmed directly with our staff.
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/visit"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-4 py-2.5 text-sm font-semibold min-h-[42px] whitespace-nowrap"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Find Our Location</span>
            </Link>
            <a
              href={SITE_CONFIG.location.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] text-[var(--text-primary)] transition-colors px-4 py-2.5 text-sm font-medium min-h-[42px] whitespace-nowrap"
            >
              <Navigation className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
