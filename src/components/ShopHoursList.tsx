import { Clock } from 'lucide-react';
import { usePlaceData } from '../context/PlaceContext';
import { useContent } from '../context/ContentContext';

export function ShopHoursList() {
  const { place } = usePlaceData();
  const { cms } = useContent();

  // Prefer CMS-configured hours so owner edits in Admin Panel reflect immediately;
  // fall back to live Google Places hours only if CMS hours array is empty.
  const hasCmsHours = cms.contact.hours.length > 0;
  const liveDescriptions = !hasCmsHours ? place?.weekdayDescriptions : undefined;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
        <Clock className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
        <span>
          {liveDescriptions && liveDescriptions.length > 0
            ? 'Opening Hours (via Google Maps)'
            : 'Opening Hours'}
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
          {cms.contact.hours.map((row, idx) => (
            <div key={`${row.day}-${idx}`} className="flex items-center justify-between gap-4">
              <dt className="text-[var(--text-secondary)]">{row.day}</dt>
              <dd className="font-medium tabular-nums text-[var(--text-primary)]">{row.hours}</dd>
            </div>
          ))}
        </dl>
      )}

      {cms.contact.hoursDisclaimer && (
        <p className="text-xs leading-relaxed text-[var(--text-muted)] pt-1">
          {cms.contact.hoursDisclaimer}
        </p>
      )}
    </div>
  );
}
