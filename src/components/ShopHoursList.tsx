import { Clock } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePlaceData } from '../context/PlaceContext';

export function ShopHoursList() {
  const { place } = usePlaceData();
  const liveDescriptions = place?.weekdayDescriptions;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
        <Clock className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
        <span>
          {liveDescriptions && liveDescriptions.length > 0
            ? 'Opening Hours (via Google Maps)'
            : 'Typical Hours (Public Directory Reference)'}
        </span>
      </div>

      {liveDescriptions && liveDescriptions.length > 0 ? (
        <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] tabular-nums">
          {liveDescriptions.map((line) => (
            <li key={line} className="leading-relaxed">
              {line}
            </li>
          ))}
        </ul>
      ) : (
        <dl className="space-y-1.5 text-sm">
          {SITE_CONFIG.publicHoursReference.map((row) => (
            <div key={row.day} className="flex items-center justify-between gap-4">
              <dt className="text-[var(--text-secondary)]">{row.day}</dt>
              <dd className="font-medium tabular-nums text-[var(--text-primary)]">{row.hours}</dd>
            </div>
          ))}
        </dl>
      )}

      <p className="text-xs leading-relaxed text-[var(--text-muted)] pt-1">
        {SITE_CONFIG.hoursDisclaimer}
      </p>
    </div>
  );
}
