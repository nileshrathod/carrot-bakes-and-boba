interface BrandMarkProps {
  className?: string;
}

/**
 * Tasteful replaceable brand emblem combining a botanical leaf crest and a boba cup silhouette.
 * Swap this component for the shop's official SVG/PNG logo file when approved by the owners.
 */
export function BrandMark({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="var(--accent)" />
      {/* Delicate sprout leaf */}
      <path
        d="M20 7.5C18.2 10.6 17 13.5 17 15.8C17 17.5 18.3 18.8 20 18.8C21.7 18.8 23 17.5 23 15.8C23 13.5 21.8 10.6 20 7.5Z"
        fill="var(--accent-contrast)"
        fillOpacity="0.92"
      />
      {/* Cup silhouette */}
      <path
        d="M12.5 17.5H27.5L25.4 30.8C25.2 32.1 24.1 33 22.8 33H17.2C15.9 33 14.8 32.1 14.6 30.8L12.5 17.5Z"
        fill="var(--accent-contrast)"
      />
      {/* Boba pearls */}
      <circle cx="17.3" cy="28.3" r="1.55" fill="var(--accent)" />
      <circle cx="22.4" cy="28.7" r="1.55" fill="var(--accent)" />
      <circle cx="20.1" cy="25.2" r="1.45" fill="var(--accent)" />
    </svg>
  );
}
