import React, { createContext, useContext, useEffect, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { SITE_CONFIG } from '../data/siteConfig';
import type { GalleryItem } from '../data/galleryData';

export interface LivePlaceDetails {
  displayName?: string;
  formattedAddress?: string;
  location?: { lat: number; lng: number };
  googleMapsURI?: string;
  nationalPhoneNumber?: string;
  weekdayDescriptions?: string[];
  rating?: number;
  userRatingCount?: number;
  photos: GalleryItem[];
}

interface PlaceContextValue {
  place: LivePlaceDetails | null;
  loading: boolean;
  error: string | null;
}

const PlaceContext = createContext<PlaceContextValue>({
  place: null,
  loading: false,
  error: null,
});

/**
 * Fetches verified live Google Place information for Carrot Bakes & Boba
 * using Places API (New) via the official JS SDK wrapper (`useMapsLibrary('places')`).
 * Never uses legacy PlacesService or hardcoded coordinates.
 */
export function PlaceDataProvider({ children }: { children: React.ReactNode }) {
  const placesLib = useMapsLibrary('places');
  const [place, setPlace] = useState<LivePlaceDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!placesLib) return;
    let cancelled = false;

    async function loadShopPlace() {
      setLoading(true);
      setError(null);
      try {
        const PlaceClass = placesLib?.Place;
        if (!PlaceClass || typeof PlaceClass.searchByText !== 'function') {
          setLoading(false);
          return;
        }

        const { places } = await PlaceClass.searchByText({
          textQuery: SITE_CONFIG.location.placeSearchQuery,
          fields: [
            'displayName',
            'formattedAddress',
            'location',
            'googleMapsURI',
            'nationalPhoneNumber',
            'regularOpeningHours',
            'rating',
            'userRatingCount',
            'photos',
          ],
          language: 'en',
          region: 'CA',
          maxResultCount: 1,
        });

        if (cancelled) return;

        const match = places?.[0];
        if (!match) {
          setLoading(false);
          return;
        }

        const loc = match.location;
        const coords =
          loc && typeof loc.lat === 'function' && typeof loc.lng === 'function'
            ? { lat: loc.lat(), lng: loc.lng() }
            : undefined;

        interface PlacePhotoAuthor {
          displayName?: string | null;
          uri?: string | null;
        }
        interface PlacePhotoItem {
          getURI: (options: { maxWidth?: number; maxHeight?: number }) => string;
          widthPx?: number;
          heightPx?: number;
          authorAttributions?: PlacePhotoAuthor[];
        }

        const rawPhotos = (match.photos ?? []) as PlacePhotoItem[];
        const livePhotos: GalleryItem[] = rawPhotos
          .slice(0, 8)
          .map((photo: PlacePhotoItem, index: number) => {
            const fullUrl = photo.getURI({ maxWidth: 1400 });
            const thumbUrl = photo.getURI({ maxWidth: 720 });
            const author = photo.authorAttributions?.[0];
            return {
              id: `google-place-photo-${index + 1}`,
              url: fullUrl,
              thumbnailUrl: thumbUrl,
              alt: `Carrot Bakes & Boba photo ${index + 1} from Google Maps listing`,
              caption: author?.displayName
                ? `Authentic Google Maps listing photograph contributed by ${author.displayName}.`
                : 'Authentic photograph from the Carrot Bakes & Boba Google Maps listing.',
              category: 'Google Maps Photos',
              aspect:
                photo.widthPx && photo.heightPx && photo.heightPx > photo.widthPx
                  ? 'portrait'
                  : 'landscape',
              source: 'google-places-live',
              licenseStatus: 'Live Google Maps Place photo (displayed via Places API with attribution)',
              authorAttribution: author?.displayName ?? undefined,
              authorUri: author?.uri ?? undefined,
            };
          });

        setPlace({
          displayName: match.displayName ?? undefined,
          formattedAddress: match.formattedAddress ?? undefined,
          location: coords,
          googleMapsURI: match.googleMapsURI ?? undefined,
          nationalPhoneNumber: match.nationalPhoneNumber ?? undefined,
          weekdayDescriptions: match.regularOpeningHours?.weekdayDescriptions ?? undefined,
          rating: typeof match.rating === 'number' ? match.rating : undefined,
          userRatingCount:
            typeof match.userRatingCount === 'number' ? match.userRatingCount : undefined,
          photos: livePhotos,
        });
      } catch (err: unknown) {
        if (cancelled) return;
        const message = err instanceof Error ? err.message : String(err);
        if (
          message.includes('RESOURCE_EXHAUSTED') ||
          message.includes('OVER_QUERY_LIMIT') ||
          message.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setError('Unable to fetch live map place details at this time.');
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadShopPlace();
    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  return (
    <PlaceContext.Provider value={{ place, loading, error }}>
      {children}
    </PlaceContext.Provider>
  );
}

export function usePlaceData(): PlaceContextValue {
  return useContext(PlaceContext);
}
