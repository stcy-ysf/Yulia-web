import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  Map as GoogleMap,
  Pin,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import type { LanguageCode } from '../types/site';

interface OfficeMapCardProps {
  activeLanguage: LanguageCode;
  officeTitle: string;
  officeSubtitle: string;
  addressQuery: string;
  viewOnGoogleMapsLabel: string;
}

interface ResolvedOfficeLocation {
  lat: number;
  lng: number;
  googleMapsUri?: string;
}

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

interface FaroOfficeMapInnerProps {
  addressQuery: string;
  officeTitle: string;
  onResolvedUri: (uri: string) => void;
}

function FaroOfficeMapInner({
  addressQuery,
  officeTitle,
  onResolvedUri,
}: FaroOfficeMapInnerProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [resolvedLocation, setResolvedLocation] = useState<ResolvedOfficeLocation | null>(null);
  const lastFetchedQueryRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ query: string; promise: Promise<ResolvedOfficeLocation | null> } | null>(null);
  const onResolvedUriRef = useRef(onResolvedUri);

  useEffect(() => {
    onResolvedUriRef.current = onResolvedUri;
  }, [onResolvedUri]);

  useEffect(() => {
    if (!placesLib || !addressQuery) {
      return;
    }
    if (lastFetchedQueryRef.current === addressQuery) {
      return;
    }

    let cancelled = false;

    const runLookup = async (): Promise<ResolvedOfficeLocation | null> => {
      if (inFlightRef.current && inFlightRef.current.query === addressQuery) {
        return inFlightRef.current.promise;
      }

      const promise = (async (): Promise<ResolvedOfficeLocation | null> => {
        try {
          const { places } = await placesLib.Place.searchByText({
            textQuery: addressQuery,
            fields: ['location', 'googleMapsURI'],
            maxResultCount: 1,
          });

          const match = places?.[0];
          if (!match?.location) {
            return null;
          }

          return {
            lat: match.location.lat(),
            lng: match.location.lng(),
            googleMapsUri: match.googleMapsURI ?? undefined,
          };
        } catch (error) {
          const message = String(error ?? '');
          if (
            message.includes('OVER_QUERY_LIMIT') ||
            message.includes('RESOURCE_EXHAUSTED') ||
            message.includes('429')
          ) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
          return null;
        }
      })();

      inFlightRef.current = { query: addressQuery, promise };
      return promise;
    };

    runLookup().then((result) => {
      if (cancelled) {
        return;
      }
      lastFetchedQueryRef.current = addressQuery;
      inFlightRef.current = null;
      if (result) {
        setResolvedLocation(result);
        if (result.googleMapsUri) {
          onResolvedUriRef.current(result.googleMapsUri);
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [placesLib, addressQuery]);

  useEffect(() => {
    if (map && resolvedLocation) {
      map.setCenter({ lat: resolvedLocation.lat, lng: resolvedLocation.lng });
      map.setZoom(16);
    }
  }, [map, resolvedLocation]);

  if (!resolvedLocation) {
    return null;
  }

  return (
    <AdvancedMarker
      position={{ lat: resolvedLocation.lat, lng: resolvedLocation.lng }}
      title={officeTitle}
    >
      <Pin
        background="#C5A782"
        borderColor="#8A6D49"
        glyphColor="#1B1714"
        scale={1.1}
      />
    </AdvancedMarker>
  );
}

export function OfficeMapCard({
  activeLanguage,
  officeTitle,
  officeSubtitle,
  addressQuery,
  viewOnGoogleMapsLabel,
}: OfficeMapCardProps) {
  const fallbackGoogleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressQuery)}`;
  const [mapsUrl, setMapsUrl] = useState<string>(fallbackGoogleMapsUrl);

  return (
    <div
      data-testid="office-map-card"
      className="relative overflow-hidden border border-[#C2A484]/22 bg-[#221D19]"
    >
      {/* Interactive Google Map Stage */}
      <div className="relative h-[320px] w-full bg-[#181411] sm:h-[380px]">
        {GOOGLE_MAPS_API_KEY ? (
          <APIProvider
            apiKey={GOOGLE_MAPS_API_KEY}
            language={activeLanguage}
            region="PT"
            libraries={['marker', 'places']}
          >
            <GoogleMap
              mapId="DEMO_MAP_ID"
              colorScheme="DARK"
              defaultCenter={{ lat: 0, lng: 0 }}
              defaultZoom={2}
              gestureHandling="cooperative"
              disableDefaultUI={true}
              zoomControl={false}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              className="h-full w-full"
            >
              <FaroOfficeMapInner
                addressQuery={addressQuery}
                officeTitle={officeTitle}
                onResolvedUri={setMapsUrl}
              />
            </GoogleMap>
          </APIProvider>
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#181411] px-6 text-center text-sm text-[#9E8F81]">
            {officeSubtitle}
          </div>
        )}

        {/* Top-Left Architectural Office Overlay Badge */}
        <div className="pointer-events-none absolute top-4 left-4 right-4 z-10 sm:top-5 sm:left-5 sm:right-auto sm:max-w-sm">
          <div className="flex items-center gap-3.5 border border-[#C2A484]/30 bg-[#1B1714]/92 px-4 py-3 backdrop-blur-md">
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#C2A484]/40 bg-[#261F1A] text-[#C5A782]"
            >
              <MapPin className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="font-serif text-lg leading-tight font-normal text-[#F5EFE8]">
                {officeTitle}
              </p>
              <p className="mt-0.5 truncate text-xs text-[#C2B4A6]">
                {officeSubtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom-Right Google Maps Link CTA (positioned clear of attribution footer) */}
        <div className="absolute right-4 bottom-7 z-10 sm:right-5">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 border border-[#C5A782] bg-[#C5A782] px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#1B1714] uppercase shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-colors duration-200 hover:bg-[#D5BA97] whitespace-nowrap"
          >
            <span>{viewOnGoogleMapsLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
