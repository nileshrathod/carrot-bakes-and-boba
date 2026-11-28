import { Search, X } from 'lucide-react';
import type { MenuCategoryId } from '../data/menuData';

export interface CategoryOption {
  id: 'all' | MenuCategoryId;
  label: string;
  count: number;
}

interface MenuCategoryFilterProps {
  categories: CategoryOption[];
  selectedCategory: 'all' | MenuCategoryId;
  onSelectCategory: (id: 'all' | MenuCategoryId) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function MenuCategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: MenuCategoryFilterProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Segmented Controls */}
        <div
          role="group"
          aria-label="Filter menu by category"
          className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-xs tabular-nums ${
                    active ? 'opacity-85' : 'text-[var(--text-muted)]'
                  }`}
                >
                  ({cat.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-80 shrink-0">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search milk tea, tiramisu, buns..."
            aria-label="Search menu items"
            className="w-full min-h-[44px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-10 pr-10 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
