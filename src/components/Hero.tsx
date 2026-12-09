import { useState } from 'react';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/store';
import { CATALOG_PRODUCTS } from '../data/catalog';

interface HeroProps {
  onOpenChat: () => void;
}

export function Hero({ onOpenChat }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-zinc-500">
                {STORE_INFO.city} <span aria-hidden="true">·</span> Розница и опт <span aria-hidden="true">·</span> Доставка
              </p>
              <h1
                className="mt-3 font-display font-extrabold tracking-tight text-[#1E2022]"
                style={{
                  fontSize: 'clamp(2rem, 3.6vw, 3.15rem)',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                }}
              >
                Строительные материалы для дома и крупных объектов
              </h1>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-zinc-600">
                Цемент, металл, сухие смеси, отделка, лакокрасочные материалы и инструмент в наличии на складе в Балыкчы. Оперативная доставка по городу и Иссык-Кульской области.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#catalog"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#E85D04] px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#CF5103] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D04]"
                >
                  <span>Открыть каталог</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppUrl('Здравствуйте! Подскажите по наличию стройматериалов в «Ормон-Хан».')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 text-sm font-semibold whitespace-nowrap text-[#1E2022] transition-colors hover:border-zinc-400 hover:bg-zinc-50"
                >
                  <MessageCircle className="h-4 w-4 text-zinc-700" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-zinc-200 pt-5 text-sm text-zinc-600">
              <span>Нужен расчёт смеси, утеплителя или краски на площадь? </span>
              <button
                type="button"
                onClick={onOpenChat}
                className="cursor-pointer font-semibold text-[#E85D04] underline decoration-[#E85D04]/40 underline-offset-4 transition-colors hover:text-[#CF5103]"
              >
                Спросите онлайн-консультанта
              </button>
            </div>
          </div>

          {/* Right full-bleed architectural warehouse photograph */}
          <div className="relative overflow-hidden rounded-xl bg-zinc-100 lg:col-span-7">
            {!imgError ? (
              <img
                src={STORE_INFO.heroImage}
                alt="Склад и торговый зал магазина строительных материалов Ормон-Хан в г. Балыкчы"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="aspect-16/9 h-full w-full object-cover lg:aspect-auto"
              />
            ) : (
              <div className="flex aspect-16/9 h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-200 to-zinc-300 p-8 text-center lg:aspect-auto">
                <span className="font-display text-2xl font-bold text-[#1E2022]">{STORE_INFO.name}</span>
                <span className="mt-1 text-sm text-zinc-600">{STORE_INFO.address}</span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-5 text-white">
              <p className="text-xs text-zinc-200">{STORE_INFO.fullAddress}</p>
            </div>
          </div>
        </div>

        {/* 4-column unboxed hairline-divided info strip */}
        <div className="mt-10 grid grid-cols-2 gap-y-6 border-t border-zinc-200 pt-7 md:grid-cols-4 md:divide-x md:divide-zinc-200">
          <div className="pr-4 md:pr-6">
            <p className="font-display text-2xl font-bold text-[#1E2022] tabular-nums">
              {CATALOG_PRODUCTS.length}+
            </p>
            <p className="mt-0.5 text-xs text-zinc-500">позиций в 5 категориях</p>
          </div>
          <div className="pl-2 md:px-6">
            <p className="font-display text-2xl font-bold text-[#1E2022]">
              Розница и опт
            </p>
            <p className="mt-0.5 text-xs text-zinc-500">сниженные цены для бригад</p>
          </div>
          <div className="pr-4 md:px-6">
            <p className="font-display text-2xl font-bold text-[#1E2022]">
              Доставка
            </p>
            <p className="mt-0.5 text-xs text-zinc-500">по г. Балыкчы и области</p>
          </div>
          <div className="pl-2 md:pl-6">
            <p className="font-display text-2xl font-bold text-[#1E2022] tabular-nums">
              08:30–19:00
            </p>
            <p className="mt-0.5 text-xs text-zinc-500">ежедневно без выходных</p>
          </div>
        </div>
      </div>
    </section>
  );
}
