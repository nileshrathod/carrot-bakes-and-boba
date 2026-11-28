import { useState } from 'react';
import {
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
  useApiIsLoaded,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import { ExternalLink, Navigation, Loader2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePlaceData } from '../context/PlaceContext';
import { GoogleMapsIcon } from './BrandIcons';

interface LocationMapProps {
  quotaExceeded?: boolean;
  heightClassName?: string;
  caption?: string;
}

function InteractiveShopMap({
  location,
  address,
  mapsUri,
}: {
  location: { lat: number; lng: number };
  address: string;
  mapsUri: string;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={location}
      defaultZoom={16}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <AdvancedMarker
        ref={markerRef}
        position={location}
        title={SITE_CONFIG.brandName}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#C96836" borderColor="#8F431D" glyphColor="#FFF9F2" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#302820] font-sans">
            <p className="font-semibold text-sm leading-snug">{SITE_CONFIG.brandName}</p>
            <p className="text-xs text-[#6E6256] mt-1 leading-relaxed">{address}</p>
            <a
              href={mapsUri}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#C96836] hover:underline mt-2"
            >
              Open in Google Maps
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

function MapFallbackCard({
  displayAddress,
  directionsUrl,
  listingUrl,
}: {
  displayAddress: string;
  directionsUrl: string;
  listingUrl: string;
}) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 py-8 text-center bg-[var(--bg-elevated)]">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xs">
        <GoogleMapsIcon className="w-6 h-6" />
      </div>
      <div className="max-w-md space-y-1.5">
        <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
          {SITE_CONFIG.brandName}
        </h3>
        <p className="text-sm text-[var(--text-secondary)]">{displayAddress}</p>
        <p className="text-xs text-[var(--text-muted)] pt-1">
          Interactive map preview is unavailable right now. Open Google Maps for live directions.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-4 py-2.5 text-sm font-semibold whitespace-nowrap"
        >
          <Navigation className="w-4 h-4" aria-hidden="true" />
          <span>Get Directions</span>
        </a>
        <a
          href={listingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors px-4 py-2.5 text-sm font-medium whitespace-nowrap"
        >
          <GoogleMapsIcon className="w-4 h-4" />
          <span>Google Maps</span>
        </a>
      </div>
    </div>
  );
}

function MapsApiStage({
  quotaExceeded,
  displayAddress,
  directionsUrl,
  listingUrl,
}: {
  quotaExceeded: boolean;
  displayAddress: string;
  directionsUrl: string;
  listingUrl: string;
}) {
  const isLoaded = useApiIsLoaded();
  const status = useApiLoadingStatus();
  const { place, loading } = usePlaceData();

  const hasApiError =
    quotaExceeded ||
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE;

  if (hasApiError) {
    return (
      <MapFallbackCard
        displayAddress={displayAddress}
        directionsUrl={directionsUrl}
        listingUrl={listingUrl}
      />
    );
  }

  if (isLoaded && place?.location) {
    return (
      <InteractiveShopMap
        location={place.location}
        address={displayAddress}
        mapsUri={listingUrl}
      />
    );
  }

  if (!isLoaded || loading) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center text-[var(--text-secondary)]">
        <Loader2 className="w-6 h-6 animate-spin text-[var(--accent)]" aria-hidden="true" />
        <p className="text-sm font-medium text-[var(--text-primary)]">
          Loading interactive map for {SITE_CONFIG.location.street}...
        </p>
      </div>
    );
  }

  return (
    <MapFallbackCard
      displayAddress={displayAddress}
      directionsUrl={directionsUrl}
      listingUrl={listingUrl}
    />
  );
}

/**
 * Clean, single-focus Google Maps location widget pointing to Carrot Bakes & Boba.
 * Displays a concise caption and compact Google Maps icon link without duplicating
 * the full address or directions button shown in the adjacent info column.
 */
export function LocationMap({
  quotaExceeded = false,
  heightClassName = 'h-[360px] sm:h-[440px]',
  caption,
}: LocationMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const { place } = usePlaceData();

  const displayAddress = place?.formattedAddress || SITE_CONFIG.location.fullAddress;
  const listingUrl = SITE_CONFIG.location.googleMapsListingUrl;
  const directionsUrl = SITE_CONFIG.location.googleMapsDirectionsUrl;

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      {/* Explicit height container prevents Google Map 0x0 collapse (CF2) */}
      <div className={`relative w-full ${heightClassName} bg-[var(--bg-elevated)]`}>
        {apiKey ? (
          <MapsApiStage
            quotaExceeded={quotaExceeded}
            displayAddress={displayAddress}
            directionsUrl={directionsUrl}
            listingUrl={listingUrl}
          />
        ) : (
          <MapFallbackCard
            displayAddress={displayAddress}
            directionsUrl={directionsUrl}
            listingUrl={listingUrl}
          />
        )}
      </div>

      {/* Concise Caption & Single Compact Google Maps Link */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 sm:px-5 py-3">
        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
          {caption || `${SITE_CONFIG.brandName} · Francis Street, Regina`}
        </p>
        <a
          href={listingUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Carrot Bakes & Boba in Google Maps"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
        >
          <GoogleMapsIcon className="w-4 h-4 shrink-0" />
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
