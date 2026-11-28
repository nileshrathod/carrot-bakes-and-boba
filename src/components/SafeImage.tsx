import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

/**
 * Resilient image component enforcing Zero-Broken-Image Policy:
 * includes referrerPolicy="no-referrer" and renders a warm domain-native fallback surface if an asset fails.
 */
export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  objectPosition,
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[var(--bg-elevated)] text-[var(--text-secondary)] px-4 text-center ${className}`}
      >
        <Coffee className="w-7 h-7 text-[var(--accent)]" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide">
          {fallbackLabel || 'Carrot Bakes & Boba'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={objectPosition ? { objectPosition } : undefined}
    />
  );
}
