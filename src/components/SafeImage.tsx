import { useEffect, useState } from 'react';
import { Coffee } from 'lucide-react';
import { useMediaUrl } from '../context/ContentContext';
import { isIdbUri } from '../services/mediaDb';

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
 * transparently resolves IndexedDB `idb://` demo uploads, includes referrerPolicy="no-referrer",
 * and renders a warm domain-native fallback surface if an asset fails.
 */
export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  objectPosition,
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const resolvedSrc = useMediaUrl(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src, resolvedSrc]);

  // While an IndexedDB blob URL is resolving, render subtle placeholder surface instead of error state
  if (isIdbUri(src) && !resolvedSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[var(--bg-elevated)] ${className}`}
      />
    );
  }

  if (failed || !resolvedSrc) {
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
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={objectPosition ? { objectPosition } : undefined}
    />
  );
}
