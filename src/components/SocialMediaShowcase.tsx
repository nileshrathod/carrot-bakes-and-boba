import { useState } from 'react';
import { ExternalLink, Film, Globe, Play, Video } from 'lucide-react';
import type { CmsSocialMediaItem } from '../types/cms';
import { useContent, useMediaUrl } from '../context/ContentContext';
import { isSafeHttpUrl, resolveSocialEmbed } from '../services/cmsStorage';
import { SafeImage } from './SafeImage';
import { FacebookIcon, InstagramIcon } from './BrandIcons';

interface SocialMediaShowcaseProps {
  placement: 'homepage' | 'gallery';
  kicker?: string;
  headline?: string;
  description?: string;
  surface?: 'canvas' | 'surface';
}

function UploadedVideoCard({ item }: { item: CmsSocialMediaItem }) {
  const videoUrl = useMediaUrl(item.videoSrc);
  const posterUrl = useMediaUrl(item.thumbnailSrc);

  return (
    <article className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden flex flex-col">
      <div className="relative aspect-video w-full bg-[#151515] overflow-hidden">
        {videoUrl ? (
          <video
            src={videoUrl}
            poster={posterUrl || undefined}
            controls
            playsInline
            preload="metadata"
            className="h-full w-full object-contain bg-black"
          />
        ) : (
          <div className="h-full w-full flex flex-col items-center justify-center gap-2 text-[#C8BCAF] px-4 text-center">
            <Video className="w-7 h-7 text-[var(--accent)]" aria-hidden="true" />
            <span className="text-xs">Video stored in local browser demo storage</span>
          </div>
        )}
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[var(--accent)] flex items-center gap-1.5">
            <Film className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Shop Video</span>
          </p>
          <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] leading-snug">
            {item.title}
          </h3>
          {item.description && (
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {item.description}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

function EmbeddedOrLinkCard({ item }: { item: CmsSocialMediaItem }) {
  const [embedActive, setEmbedActive] = useState(item.contentType === 'youtube');
  const embedInfo = resolveSocialEmbed(item.contentType, item.url);
  const safeHref = isSafeHttpUrl(item.url) ? item.url.trim() : '';
  const previewThumb = item.thumbnailSrc || embedInfo.youtubeThumbnailUrl || '';

  const platformIcon =
    item.contentType === 'instagram' || /instagram\.com/i.test(safeHref) ? (
      <InstagramIcon className="w-3.5 h-3.5" />
    ) : item.contentType === 'facebook' || /facebook\.com|fb\.watch/i.test(safeHref) ? (
      <FacebookIcon className="w-3.5 h-3.5" />
    ) : item.contentType === 'youtube' ? (
      <Play className="w-3.5 h-3.5" aria-hidden="true" />
    ) : (
      <Globe className="w-3.5 h-3.5" aria-hidden="true" />
    );

  const canRenderIframe = embedInfo.supportsDirectIframe && Boolean(embedInfo.embedUrl);

  return (
    <article className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden flex flex-col">
      {/* Media / Embed Stage */}
      <div className="relative aspect-video w-full bg-[var(--bg-elevated)] overflow-hidden border-b border-[var(--border-subtle)]">
        {canRenderIframe && embedActive && embedInfo.embedUrl ? (
          <iframe
            src={embedInfo.embedUrl}
            title={item.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full w-full border-0 bg-[var(--bg-surface)]"
          />
        ) : (
          <div className="relative h-full w-full">
            {previewThumb ? (
              <SafeImage
                src={previewThumb}
                alt={item.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full flex flex-col items-center justify-center gap-2 text-[var(--text-secondary)] px-4 text-center">
                <span className="text-[var(--accent)]">{platformIcon}</span>
                <span className="text-xs font-medium">{embedInfo.platformLabel}</span>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end justify-between p-4">
              {canRenderIframe ? (
                <button
                  type="button"
                  onClick={() => setEmbedActive(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-3 py-1.5 text-xs font-semibold cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Load Embedded Preview</span>
                </button>
              ) : (
                <span className="text-xs font-medium text-white/90">{embedInfo.platformLabel}</span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[var(--accent)] flex items-center gap-1.5">
            {platformIcon}
            <span>{embedInfo.platformLabel}</span>
          </p>
          <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] leading-snug">
            {item.title}
          </h3>
          {item.description && (
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {item.description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
          {safeHref ? (
            <a
              href={safeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
            >
              <span>Open Original Post</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-xs text-[var(--text-muted)]">Link unavailable</span>
          )}

          {canRenderIframe && embedActive && (
            <button
              type="button"
              onClick={() => setEmbedActive(false)}
              className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Show Card Preview
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function SocialMediaShowcase({
  placement,
  kicker = 'Social Media & Videos',
  headline = 'Follow Along & Watch Inside the Shop',
  description = 'Highlights, reels, and announcements from Carrot Bakes & Boba.',
  surface = 'canvas',
}: SocialMediaShowcaseProps) {
  const { cms } = useContent();

  const items = cms.socialMediaItems.filter(
    (item) => item.visible && (item.placement === 'both' || item.placement === placement)
  );

  if (items.length === 0) return null;

  const bgClass =
    surface === 'surface'
      ? 'bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]'
      : 'bg-[var(--bg-canvas)] border-t border-[var(--border-subtle)]';

  return (
    <section className={`py-14 sm:py-16 ${bgClass}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium tracking-wide text-[var(--accent)]">{kicker}</p>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
            {headline}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {description}
          </p>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            items.length === 1
              ? 'md:grid-cols-1 max-w-2xl'
              : items.length === 2
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {items.map((item) =>
            item.contentType === 'uploaded-video' ? (
              <UploadedVideoCard key={item.id} item={item} />
            ) : (
              <EmbeddedOrLinkCard key={item.id} item={item} />
            )
          )}
        </div>
      </div>
    </section>
  );
}
