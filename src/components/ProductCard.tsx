import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { MenuItem } from '../data/menuData';
import { formatPrice, MENU_CATEGORIES } from '../data/menuData';
import { SafeImage } from './SafeImage';
import { ProductDetailModal } from './ProductDetailModal';

interface ProductCardProps {
  item: MenuItem;
  showCategory?: boolean;
}

export function ProductCard({ item, showCategory = true }: ProductCardProps) {
  const [detailOpen, setDetailOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const categoryLabel =
    MENU_CATEGORIES.find((c) => c.id === item.category)?.label ?? item.category;

  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
        {/* Uniform 4:3 Editorial Product Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-elevated)]">
          <SafeImage
            src={item.image}
            alt={item.imageAlt}
            objectPosition={item.imageObjectPosition}
            fallbackLabel={item.name}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </div>

        {/* Informational Card Body */}
        <div className="flex flex-1 flex-col p-5">
          {showCategory && (
            <p className="text-xs text-[var(--text-muted)] mb-1.5">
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
          )}

          {!showCategory && (item.sizeNote || item.signature) && (
            <p className="text-xs text-[var(--text-muted)] mb-1.5">
              {item.sizeNote && <span>{item.sizeNote}</span>}
              {item.sizeNote && item.signature && <span aria-hidden="true"> · </span>}
              {item.signature && (
                <span className="text-[var(--accent)] font-medium">House favorite</span>
              )}
            </p>
          )}

          <h3 className="font-display text-lg font-semibold leading-snug text-[var(--text-primary)]">
            {item.name}
          </h3>

          <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
            {item.description}
          </p>

          {/* Informational Reference Footer (no shopping/cart controls) */}
          <div className="mt-4 pt-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
            <div className="min-w-0">
              {item.price !== null ? (
                <>
                  <p className="text-sm font-semibold tabular-nums text-[var(--text-primary)]">
                    {formatPrice(item.price)}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">Reference price</p>
                </>
              ) : (
                <p className="text-xs text-[var(--text-muted)]">Available in-store</p>
              )}
            </div>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setDetailOpen(true)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1.5"
            >
              <span>View Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>

      <ProductDetailModal
        item={detailOpen ? item : null}
        onClose={() => setDetailOpen(false)}
        returnFocusTo={triggerRef.current}
      />
    </>
  );
}
