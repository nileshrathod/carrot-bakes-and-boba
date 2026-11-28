import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { isSafeHttpUrl } from '../services/cmsStorage';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  const { cms } = useContent();
  const hp = cms.homepage;

  return (
    <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Typography Column */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[var(--accent)]">
              {hp.heroKicker}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.1] tracking-tight text-[var(--text-primary)] text-balance">
              {hp.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-xl">
              {hp.heroWelcomeText}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              {hp.heroPrimaryCtaLabel.trim() && (
                isSafeHttpUrl(hp.heroPrimaryCtaUrl) ? (
                  <a
                    href={hp.heroPrimaryCtaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors duration-150 px-6 py-3 text-sm sm:text-base font-semibold min-h-[46px] whitespace-nowrap"
                  >
                    <span>{hp.heroPrimaryCtaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    to={hp.heroPrimaryCtaUrl || '/menu'}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors duration-150 px-6 py-3 text-sm sm:text-base font-semibold min-h-[46px] whitespace-nowrap"
                  >
                    <span>{hp.heroPrimaryCtaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )
              )}

              {hp.heroSecondaryCtaLabel.trim() && (
                isSafeHttpUrl(hp.heroSecondaryCtaUrl) ? (
                  <a
                    href={hp.heroSecondaryCtaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-150 px-5 py-3 text-sm sm:text-base font-medium min-h-[46px] whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                    <span>{hp.heroSecondaryCtaLabel}</span>
                  </a>
                ) : (
                  <Link
                    to={hp.heroSecondaryCtaUrl || '/visit'}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-150 px-5 py-3 text-sm sm:text-base font-medium min-h-[46px] whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                    <span>{hp.heroSecondaryCtaLabel}</span>
                  </Link>
                )
              )}
            </div>

            {hp.heroHighlights.length > 0 && (
              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                {hp.heroHighlights.map((item, idx) => (
                  <span key={`${item}-${idx}`} className="inline-flex items-center gap-5">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Right Wide Editorial Photography Column */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-[var(--shadow-card)]">
              <SafeImage
                src={hp.heroImageSrc}
                alt={hp.heroImageAlt}
                objectPosition="center 82%"
                loading="eager"
                className="h-full w-full object-cover"
              />
              {hp.heroImageCaption && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-5 py-4">
                  <p className="text-xs text-white/90">{hp.heroImageCaption}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
