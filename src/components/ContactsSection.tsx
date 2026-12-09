import { ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/store';

export function ContactsSection() {
  const googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Балыкчы, улица Толомуша Океева 70');

  return (
    <section id="contacts" className="border-t border-zinc-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Store Information */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#1E2022] sm:text-3xl">
                Контакты и доставка
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-zinc-600">
                Отпускаем материалы в розницу и оптом со склада в Балыкчы. Для строительных бригад и крупных объектов действуют индивидуальные оптовые условия.
              </p>

              <dl className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200 text-sm">
                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-zinc-500">Адрес</dt>
                  <dd className="text-[#1E2022] sm:col-span-2">
                    <p className="font-semibold">{STORE_INFO.address}</p>
                    <p className="mt-0.5 text-xs text-zinc-500">
                      Ориентир: {STORE_INFO.landmark}
                    </p>
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-zinc-500">Режим работы</dt>
                  <dd className="font-semibold text-[#1E2022] tabular-nums sm:col-span-2">
                    Ежедневно с 08:30 до 19:00
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-zinc-500">Телефон / WhatsApp</dt>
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
                  <dt className="font-medium text-zinc-500">Формат и доставка</dt>
                  <dd className="text-[#1E2022] sm:col-span-2">
                    <p className="font-medium">Розница и опт</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">
                      Самовывоз со склада в Балыкчы или доставка грузовым транспортом по городу и Иссык-Кульской области. Стоимость и время доставки уточняются при подтверждении заказа.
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
                <span>Позвонить</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Здравствуйте! Хочу уточнить наличие и оптовую цену в магазине «Ормон-Хан».'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#E85D04] px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#CF5103]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Написать в WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right: Clean Architectural Schematic Intersection Map */}
          <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-[#F7F7F5] lg:col-span-6">
            <div className="relative flex flex-1 items-center justify-center p-6 sm:p-8">
              <svg
                viewBox="0 0 520 320"
                className="h-full w-full max-w-lg"
                role="img"
                aria-label="Схема проезда: г. Балыкчы, ул. Толомуша Океева, 70, пересечение с ул. Мамбеталиева"
              >
                {/* City blocks */}
                <rect x="0" y="0" width="520" height="320" rx="8" fill="#EFEFED" />
                <rect x="24" y="24" width="196" height="106" rx="4" fill="#E4E4DF" />
                <rect x="276" y="24" width="220" height="106" rx="4" fill="#E4E4DF" />
                <rect x="24" y="186" width="196" height="110" rx="4" fill="#E4E4DF" />
                <rect x="276" y="186" width="220" height="110" rx="4" fill="#E4E4DF" />

                {/* Highlight store lot */}
                <rect
                  x="288"
                  y="72"
                  width="92"
                  height="46"
                  rx="4"
                  fill="#FFFFFF"
                  stroke="#E85D04"
                  strokeWidth="2"
                />
                <text
                  x="334"
                  y="99"
                  textAnchor="middle"
                  fill="#1E2022"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="Manrope, sans-serif"
                >
                  д. 70
                </text>

                {/* Horizontal Road: ul. Tolomusha Okeeva */}
                <rect x="0" y="138" width="520" height="40" fill="#FFFFFF" />
                <line
                  x1="0"
                  y1="158"
                  x2="520"
                  y2="158"
                  stroke="#D4D4CE"
                  strokeWidth="1.5"
                  strokeDasharray="10 8"
                />

                {/* Vertical Road: ul. Mambetalieva */}
                <rect x="228" y="0" width="40" height="320" fill="#FFFFFF" />
                <line
                  x1="248"
                  y1="0"
                  x2="248"
                  y2="320"
                  stroke="#D4D4CE"
                  strokeWidth="1.5"
                  strokeDasharray="10 8"
                />

                {/* Road Labels */}
                <text
                  x="118"
                  y="162"
                  textAnchor="middle"
                  fill="#52555A"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="IBM Plex Sans, sans-serif"
                >
                  ул. Толомуша Океева
                </text>
                <text
                  x="402"
                  y="162"
                  textAnchor="middle"
                  fill="#52555A"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="IBM Plex Sans, sans-serif"
                >
                  ул. Толомуша Океева
                </text>
                <text
                  x="252"
                  y="250"
                  textAnchor="middle"
                  fill="#52555A"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="IBM Plex Sans, sans-serif"
                  transform="rotate(-90 252 250)"
                >
                  ул. Мамбеталиева
                </text>

                {/* Store Pin */}
                <g transform="translate(334, 68)">
                  <path
                    d="M0 0 C-12 -14 -16 -22 -16 -30 C-16 -39 -9 -46 0 -46 C9 -46 16 -39 16 -30 C16 -22 12 -14 0 0 Z"
                    fill="#E85D04"
                  />
                  <circle cx="0" cy="-30" r="5.5" fill="#FFFFFF" />
                </g>

                {/* Label callout */}
                <g transform="translate(358, 30)">
                  <rect x="0" y="0" width="128" height="36" rx="6" fill="#1E2022" />
                  <text
                    x="12"
                    y="16"
                    fill="#FFFFFF"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="Manrope, sans-serif"
                  >
                    Ормон-Хан
                  </text>
                  <text
                    x="12"
                    y="29"
                    fill="#D4D4D8"
                    fontSize="9.5"
                    fontFamily="IBM Plex Sans, sans-serif"
                  >
                    08:30–19:00
                  </text>
                </g>
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 bg-white px-5 py-3.5 text-xs">
              <span className="text-zinc-600">
                Схема проезда · <strong className="text-[#1E2022]">Балыкчы</strong>
              </span>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#E85D04] hover:text-[#CF5103]"
              >
                <span>Открыть в Google Картах</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
