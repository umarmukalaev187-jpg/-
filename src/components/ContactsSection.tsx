import { ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/store';
import { TRANSLATIONS, type Language } from '../i18n/translations';

interface ContactsSectionProps {
  lang: Language;
}

export function ContactsSection({ lang }: ContactsSectionProps) {
  const t = TRANSLATIONS[lang];
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const mapQuery = 'г. Балыкчы, улица Толомуша Океева, 70';
  const mapLang = lang === 'en' ? 'en' : lang === 'ky' ? 'ky' : 'ru';

  const googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(mapQuery);

  const embedUrl = mapsApiKey
    ? `https://www.google.com/maps/embed/v1/place?${new URLSearchParams({
        key: mapsApiKey,
        q: mapQuery,
        zoom: '16',
        language: mapLang,
        region: 'KG',
      }).toString()}`
    : null;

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
            </div>
          </div>

          {/* Right: Interactive Google Maps Embed API Iframe */}
          <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-[#F7F7F5] lg:col-span-6">
            <div className="relative min-h-[340px] flex-1 bg-zinc-100">
              {embedUrl ? (
                <iframe
                  title={t.contacts.mapTitle}
                  src={embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="absolute inset-0 h-full min-h-[340px] w-full"
                />
              ) : (
                <div className="flex h-full min-h-[340px] flex-col items-center justify-center p-6 text-center">
                  <p className="font-display text-base font-bold text-[#1E2022]">
                    {t.store.address}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {t.store.landmarkPrefix}: {t.store.landmark}
                  </p>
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
