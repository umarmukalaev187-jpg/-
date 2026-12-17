import { useCallback, useEffect, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/store';
import { TRANSLATIONS, type Language } from '../i18n/translations';

interface ContactsSectionProps {
  lang: Language;
}

interface StoreLocationData {
  lat: number;
  lng: number;
  placeId: string;
  displayName: string;
  formattedAddress: string;
}

function StoreMapContent({
  location,
  lang,
  googleMapsUrl,
}: {
  location: StoreLocationData;
  lang: Language;
  googleMapsUrl: string;
}) {
  const t = TRANSLATIONS[lang];
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleToggleInfo = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  if (
    loadingStatus === APILoadingStatus.AUTH_FAILURE ||
    loadingStatus === APILoadingStatus.FAILED
  ) {
    return (
      <div className="flex h-full min-h-[360px] flex-col items-center justify-center p-6 text-center">
        <MapPin className="mb-2.5 h-6 w-6 text-[#E85D04]" aria-hidden="true" />
        <p className="font-display text-base font-bold text-[#1E2022]">
          {t.store.address}
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          {t.store.landmarkPrefix}: {t.store.landmark}
        </p>
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#1E2022] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#32363A]"
        >
          <span>{t.contacts.openGoogleMaps}</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  const position = { lat: location.lat, lng: location.lng };

  return (
    <GoogleMap
      defaultCenter={position}
      defaultZoom={16}
      mapId="DEMO_MAP_ID"
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
      className="h-full min-h-[360px] w-full"
    >
      <AdvancedMarker
        ref={markerRef}
        position={position}
        onClick={handleToggleInfo}
        title={t.store.name}
      >
        <Pin background="#E85D04" borderColor="#1E2022" glyphColor="#FFFFFF" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)}>
          <div className="max-w-[220px] p-0.5 text-left text-[#1E2022]">
            <p className="font-display text-sm font-bold">{t.store.name}</p>
            <p className="mt-0.5 text-xs text-zinc-600">{t.store.address}</p>
            <p className="mt-1 text-[11px] text-zinc-500 tabular-nums">
              {t.store.hoursShort}
            </p>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#E85D04] hover:text-[#CF5103]"
            >
              <span>{t.contacts.openGoogleMaps}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function ContactsSection({ lang }: ContactsSectionProps) {
  const t = TRANSLATIONS[lang];
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const mapQuery = 'г. Балыкчы, улица Толомуша Океева, 70';
  const mapLang = lang === 'en' ? 'en' : lang === 'ky' ? 'ky' : 'ru';

  const [storeLocation, setStoreLocation] = useState<StoreLocationData | null>(null);
  const [locationLoading, setLocationLoading] = useState(Boolean(mapsApiKey));
  const [locationError, setLocationError] = useState(false);

  useEffect(() => {
    if (!mapsApiKey) {
      setLocationLoading(false);
      return;
    }

    let cancelled = false;
    setLocationLoading(true);
    setLocationError(false);

    fetch('/api/store-location')
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as StoreLocationData & {
          quotaExceeded?: boolean;
          error?: string;
        };
        if (res.status === 429 || data.quotaExceeded) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          throw new Error(data.error || 'Quota exceeded');
        }
        if (!res.ok || typeof data.lat !== 'number' || typeof data.lng !== 'number') {
          throw new Error(data.error || `HTTP ${res.status}`);
        }
        if (!cancelled) {
          setStoreLocation(data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLocationError(true);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLocationLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [mapsApiKey]);

  const googleMapsUrl = storeLocation
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${storeLocation.lat},${storeLocation.lng}`
      )}${storeLocation.placeId ? `&query_place_id=${encodeURIComponent(storeLocation.placeId)}` : ''}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;

  return (
    <section id="contacts" className="border-t border-zinc-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Store Information */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#1E2022] sm:text-3xl">
                {t.contacts.heading}
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-zinc-600">
                {t.contacts.subtitle}
              </p>

              <dl className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200 text-sm">
                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-zinc-500">{t.contacts.addressLabel}</dt>
                  <dd className="text-[#1E2022] sm:col-span-2">
                    <p className="font-semibold">{t.store.address}</p>
                    <p className="mt-0.5 text-xs text-zinc-500">
                      {t.store.landmarkPrefix}: {t.store.landmark}
                    </p>
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-zinc-500">{t.contacts.hoursLabel}</dt>
                  <dd className="font-semibold text-[#1E2022] tabular-nums sm:col-span-2">
                    {t.contacts.hoursValue}
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-zinc-500">{t.contacts.phoneLabel}</dt>
                  <dd className="sm:col-span-2">
                    <a
                      href={STORE_INFO.phoneHref}
                      className="font-mono text-base font-semibold text-[#1E2022] tabular-nums transition-colors hover:text-[#E85D04]"
                    >
                      {STORE_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-zinc-500">Instagram</dt>
                  <dd className="sm:col-span-2">
                    <a
                      href={STORE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1E2022] transition-colors hover:text-[#E85D04]"
                    >
                      {STORE_INFO.instagramHandle}
                    </a>
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-zinc-500">{t.contacts.formatLabel}</dt>
                  <dd className="text-[#1E2022] sm:col-span-2">
                    <p className="font-medium">{t.contacts.formatValue}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">
                      {t.contacts.formatDetails}
                    </p>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1E2022] px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#32363A]"
              >
                <Phone className="h-4 w-4 text-[#E85D04]" aria-hidden="true" />
                <span>{t.contacts.callBtn}</span>
              </a>
              <a
                href={buildWhatsAppUrl(t.contacts.whatsappPrefill)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#E85D04] px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#CF5103]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.contacts.whatsappBtn}</span>
              </a>
              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-5 text-sm font-semibold whitespace-nowrap text-white transition-opacity hover:opacity-90"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Right: Interactive Google Maps (@vis.gl/react-google-maps) */}
          <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-[#F7F7F5] lg:col-span-6">
            <div className="relative h-[360px] w-full flex-1 bg-zinc-100 lg:h-full lg:min-h-[380px]">
              {mapsApiKey && storeLocation ? (
                <APIProvider
                  apiKey={mapsApiKey}
                  language={mapLang}
                  region="KG"
                >
                  <StoreMapContent
                    location={storeLocation}
                    lang={lang}
                    googleMapsUrl={googleMapsUrl}
                  />
                </APIProvider>
              ) : locationLoading ? (
                <div className="flex h-full min-h-[360px] items-center justify-center p-6 text-center text-sm text-zinc-500">
                  <span>{t.contacts.mapCaption}...</span>
                </div>
              ) : (
                <div className="flex h-full min-h-[360px] flex-col items-center justify-center p-6 text-center">
                  <MapPin className="mb-2.5 h-6 w-6 text-[#E85D04]" aria-hidden="true" />
                  <p className="font-display text-base font-bold text-[#1E2022]">
                    {t.store.address}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {t.store.landmarkPrefix}: {t.store.landmark}
                  </p>
                  {(locationError || !mapsApiKey) && (
                    <a
                      href={googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#1E2022] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#32363A]"
                    >
                      <span>{t.contacts.openGoogleMaps}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 bg-white px-5 py-3.5 text-xs">
              <span className="text-zinc-600">
                {t.contacts.mapCaption} · <strong className="text-[#1E2022]">{t.contacts.mapAddressShort}</strong>
              </span>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#E85D04] hover:text-[#CF5103]"
              >
                <span>{t.contacts.openGoogleMaps}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
