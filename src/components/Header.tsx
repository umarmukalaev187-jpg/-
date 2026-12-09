import { Search, ShoppingBag, X } from 'lucide-react';
import { STORE_INFO, formatPrice } from '../data/store';

export type PriceMode = 'retail' | 'wholesale';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  priceMode: PriceMode;
  onPriceModeChange: (mode: PriceMode) => void;
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  priceMode,
  onPriceModeChange,
  cartCount,
  cartTotal,
  onOpenCart,
}: HeaderProps) {
  return (
    <>
      {/* Non-sticky top store info bar */}
      <div className="border-b border-zinc-200/80 bg-[#1E2022] text-zinc-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
            <span>{STORE_INFO.address}</span>
            <span className="hidden text-zinc-600 sm:inline" aria-hidden="true">·</span>
            <span className="hidden text-zinc-400 sm:inline">Ориентир: {STORE_INFO.landmark}</span>
          </div>
          <div className="flex items-center gap-x-3 tabular-nums">
            <span className="text-zinc-400">{STORE_INFO.hoursShort}</span>
            <span className="text-zinc-600" aria-hidden="true">·</span>
            <a
              href={STORE_INFO.phoneHref}
              className="font-medium text-white transition-colors hover:text-[#E85D04]"
            >
              {STORE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Compact single-row sticky navigation bar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E85D04]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#E85D04] font-display text-sm font-extrabold tracking-tight text-white">
              ОХ
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-[#1E2022]">
              {STORE_INFO.name}
            </span>
          </a>

          {/* Desktop Search */}
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Поиск товаров: цемент, арматура, краска..."
              aria-label="Поиск по каталогу товаров"
              className="h-10 w-full rounded-lg border border-zinc-200 bg-[#F7F7F5] pr-9 pl-10 text-sm text-[#1E2022] placeholder:text-zinc-400 transition-colors focus:border-[#E85D04] focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Очистить поиск"
                className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-zinc-400 hover:bg-zinc-200/70 hover:text-zinc-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Right Controls: Retail/Wholesale Switch + Cart */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label="Режим цен"
              className="inline-flex items-center rounded-lg border border-zinc-200 bg-[#F2F2EF] p-0.5"
            >
              <button
                type="button"
                onClick={() => onPriceModeChange('retail')}
                aria-pressed={priceMode === 'retail'}
                className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors sm:px-3 ${
                  priceMode === 'retail'
                    ? 'bg-white text-[#1E2022] shadow-xs'
                    : 'text-zinc-600 hover:text-[#1E2022]'
                }`}
              >
                Розница
              </button>
              <button
                type="button"
                onClick={() => onPriceModeChange('wholesale')}
                aria-pressed={priceMode === 'wholesale'}
                className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors sm:px-3 ${
                  priceMode === 'wholesale'
                    ? 'bg-[#E85D04] text-white shadow-xs'
                    : 'text-zinc-600 hover:text-[#1E2022]'
                }`}
              >
                Опт
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Открыть корзину, товаров: ${cartCount}`}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#1E2022] px-3 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-[#32363A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D04] sm:px-4"
            >
              <ShoppingBag className="h-4 w-4 text-[#E85D04]" aria-hidden="true" />
              <span className="hidden lg:inline">
                {cartCount > 0 ? formatPrice(cartTotal) : 'Корзина'}
              </span>
              <span className="inline-flex min-w-5 items-center justify-center rounded bg-[#E85D04] px-1.5 py-0.5 font-mono text-xs font-semibold text-white tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Non-sticky mobile search bar to preserve compact sticky height on phones */}
      <div className="border-b border-zinc-200 bg-white px-4 py-2.5 md:hidden">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Поиск по товарам..."
            aria-label="Поиск по каталогу товаров"
            className="h-10 w-full rounded-lg border border-zinc-200 bg-[#F7F7F5] pr-9 pl-9 text-sm text-[#1E2022] placeholder:text-zinc-400 focus:border-[#E85D04] focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Очистить поиск"
              className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-zinc-400"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </>
  );
}
