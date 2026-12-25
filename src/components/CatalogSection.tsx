import { useMemo, useState, type MouseEvent } from 'react';
import { Minus, Plus, RotateCcw, Info } from 'lucide-react';
import {
  CATEGORIES,
  CATALOG_PRODUCTS,
  CATEGORY_MAP,
  PRODUCT_PHOTOS,
  type CategoryId,
  type Product,
} from '../data/catalog';
import { CATEGORY_PAGES, categoryPath } from '../data/categoryPages';
import { formatPrice } from '../data/store';
import {
  TRANSLATIONS,
  UNIT_LABELS,
  type Language,
} from '../i18n/translations';
import { getLocalizedProduct } from '../i18n/catalogTranslations';
import type { PriceMode } from './Header';
import { ProductVisual } from './ProductVisual';

type SortOption = 'popular' | 'priceAsc' | 'priceDesc' | 'name';

interface CatalogSectionProps {
  lang: Language;
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (cat: CategoryId | 'all') => void;
  searchQuery: string;
  onClearSearch: () => void;
  priceMode: PriceMode;
  onPriceModeChange: (mode: PriceMode) => void;
  cart: Record<string, number>;
  onAddToCart: (productId: string) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
}

export function CatalogSection({
  lang,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onClearSearch,
  priceMode,
  onPriceModeChange,
  cart,
  onAddToCart,
  onUpdateQuantity,
}: CatalogSectionProps) {
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [failedCatImages, setFailedCatImages] = useState<Record<string, boolean>>({});
  const t = TRANSLATIONS[lang];
  const units = UNIT_LABELS[lang];

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      building: 0,
      mixes: 0,
      finishing: 0,
      paints: 0,
      tools: 0,
      powertools: 0,
      plumbing: 0,
      electrical: 0,
      household: 0,
    };
    for (const p of CATALOG_PRODUCTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = CATALOG_PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (inStockOnly && !p.inStock) return false;
      if (q) {
        const loc = getLocalizedProduct(p, lang);
        const locKy = getLocalizedProduct(p, 'ky');
        const locEn = getLocalizedProduct(p, 'en');
        const hay = `${p.name} ${p.spec} ${loc.name} ${loc.spec} ${locKy.name} ${locEn.name} ${p.sku} ${CATEGORY_MAP[p.category].name} ${t.categories[p.category].name}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const getActivePrice = (item: Product) =>
      priceMode === 'wholesale' ? item.wholesalePrice : item.retailPrice;

    const localeCode = lang === 'en' ? 'en' : 'ru';
    return [...list].sort((a, b) => {
      if (sortBy === 'priceAsc') return getActivePrice(a) - getActivePrice(b);
      if (sortBy === 'priceDesc') return getActivePrice(b) - getActivePrice(a);
      if (sortBy === 'name') {
        const nameA = getLocalizedProduct(a, lang).name;
        const nameB = getLocalizedProduct(b, lang).name;
        return nameA.localeCompare(nameB, localeCode);
      }
      const popDiff = Number(Boolean(b.popular)) - Number(Boolean(a.popular));
      return popDiff !== 0 ? popDiff : 0;
    });
  }, [selectedCategory, searchQuery, inStockOnly, sortBy, priceMode, lang, t]);

  const activeCategoryName =
    selectedCategory === 'all'
      ? t.catalog.allCategoryName
      : t.categories[selectedCategory].name;

  const activeCategoryPage =
    selectedCategory === 'all'
      ? undefined
      : CATEGORY_PAGES.find((p) => p.id === selectedCategory);

  const handleCategoryLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    target: CategoryId | 'all'
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onSelectCategory(target);
  };

  return (
    <section id="catalog" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            {selectedCategory === 'all' ? (
              <>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#1E2022] sm:text-3xl">
                  {t.catalog.heading}
                </h2>
                <p className="mt-1 text-sm text-zinc-600">{t.catalog.subheading}</p>
              </>
            ) : (
              <>
                <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#1E2022] sm:text-3xl">
                  {lang === 'ru' && activeCategoryPage
                    ? activeCategoryPage.h1
                    : t.categories[selectedCategory].name}
                </h1>
                <p className="mt-1 text-sm text-zinc-600">
                  {lang === 'ru' && activeCategoryPage
                    ? activeCategoryPage.intro
                    : t.catalog.subheading}
                </p>
              </>
            )}
          </div>
          {selectedCategory !== 'all' && (
            <a
              href={categoryPath('all')}
              onClick={(e) => handleCategoryLinkClick(e, 'all')}
              className="cursor-pointer text-sm font-semibold text-[#E85D04] underline decoration-[#E85D04]/40 underline-offset-4 hover:text-[#CF5103]"
            >
              {t.catalog.showAll(CATALOG_PRODUCTS.length)}
            </a>
          )}
        </div>

        {/* 5 Visual Category Cards */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const target = isActive ? 'all' : cat.id;
            const catTr = t.categories[cat.id];
            return (
              <a
                key={cat.id}
                href={categoryPath(target)}
                onClick={(e) => handleCategoryLinkClick(e, target)}
                className={`group flex cursor-pointer flex-col overflow-hidden rounded-xl border bg-white text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D04] ${
                  isActive
                    ? 'border-[#E85D04] ring-1 ring-[#E85D04]'
                    : 'border-zinc-200 hover:-translate-y-0.5 hover:border-zinc-300'
                }`}
              >
                <div className="relative aspect-4/3 w-full overflow-hidden bg-zinc-100">
                  {!failedCatImages[cat.id] ? (
                    <img
                      src={cat.image}
                      alt={catTr.name}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedCatImages((prev) => ({ ...prev, [cat.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-zinc-200 p-3 text-center text-xs font-medium text-zinc-600">
                      {catTr.shortName}
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-3 sm:p-3.5">
                  <span
                    className={`font-display text-sm leading-snug font-bold ${
                      isActive ? 'text-[#E85D04]' : 'text-[#1E2022]'
                    }`}
                  >
                    {catTr.shortName}
                  </span>
                  <span className="mt-1 text-xs text-zinc-500 tabular-nums">
                    {t.catalog.positionsShort(categoryCounts[cat.id])}
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Category Tabs + Toolbar */}
        <div className="mt-8 flex flex-col gap-4 border-y border-zinc-200 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <a
              href={categoryPath('all')}
              onClick={(e) => handleCategoryLinkClick(e, 'all')}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#1E2022] text-white'
                  : 'text-zinc-600 hover:bg-zinc-200/70 hover:text-[#1E2022]'
              }`}
            >
              {t.catalog.allTab(CATALOG_PRODUCTS.length)}
            </a>
            {CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={categoryPath(cat.id)}
                onClick={(e) => handleCategoryLinkClick(e, cat.id)}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-[#1E2022] text-white'
                    : 'text-zinc-600 hover:bg-zinc-200/70 hover:text-[#1E2022]'
                }`}
              >
                {t.categories[cat.id].shortName}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <label className="inline-flex cursor-pointer items-center gap-2 text-zinc-700 select-none">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="h-4 w-4 rounded border-zinc-300 accent-[#E85D04]"
              />
              <span>{t.catalog.inStockOnly}</span>
            </label>

            <div className="flex items-center gap-2">
              <label htmlFor="catalog-sort" className="text-zinc-500">
                {t.catalog.sortLabel}
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-9 rounded-md border border-zinc-200 bg-white px-2.5 text-xs font-medium text-[#1E2022] focus:border-[#E85D04] focus:outline-none"
              >
                <option value="popular">{t.catalog.sortPopular}</option>
                <option value="priceAsc">{t.catalog.sortPriceAsc}</option>
                <option value="priceDesc">{t.catalog.sortPriceDesc}</option>
                <option value="name">{t.catalog.sortName}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active context strip */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[#1E2022]">{activeCategoryName}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{t.catalog.foundCount(filteredProducts.length)}</span>
            {searchQuery.trim() && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  {t.catalog.byQuery} «<strong className="text-[#1E2022]">{searchQuery.trim()}</strong>»
                </span>
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="cursor-pointer font-medium text-[#E85D04] hover:underline"
                >
                  {t.catalog.reset}
                </button>
              </>
            )}
          </div>

          {priceMode === 'wholesale' ? (
            <div className="flex items-center gap-2 text-[#E85D04]">
              <span className="font-semibold">{t.catalog.wholesaleActiveNotice}</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onPriceModeChange('retail')}
                className="cursor-pointer text-zinc-600 underline underline-offset-2 hover:text-[#1E2022]"
              >
                {t.catalog.toRetail}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onPriceModeChange('wholesale')}
              className="cursor-pointer text-zinc-600 underline decoration-zinc-300 underline-offset-2 hover:text-[#E85D04]"
            >
              {t.catalog.showWholesale}
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-white px-6 py-16 text-center">
            <p className="font-display text-lg font-bold text-[#1E2022]">
              {t.catalog.emptyTitle}
            </p>
            <p className="mt-1 max-w-md text-sm text-zinc-500">
              {t.catalog.emptySubtitle}
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onClearSearch();
                setInStockOnly(false);
              }}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1E2022] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#32363A]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t.catalog.resetFilters}</span>
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => {
              const qty = cart[product.id] ?? 0;
              const loc = getLocalizedProduct(product, lang);
              const unitLabel = units[product.unit];
              const activePrice =
                priceMode === 'wholesale' ? product.wholesalePrice : product.retailPrice;
              const discountPct = Math.round(
                ((product.retailPrice - product.wholesalePrice) / product.retailPrice) * 100
              );

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all duration-150 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-sm"
                >
                  <ProductVisual
                    type={product.visualType}
                    color={product.accentColor}
                    sku={product.sku}
                    photo={PRODUCT_PHOTOS[product.id]}
                  />

                  <div className="flex flex-1 flex-col p-4">
                    {/* Clean unboxed metadata line */}
                    <div className="flex items-center gap-1.5 text-[11px] text-zinc-500">
                      <span className="truncate">{t.categories[product.category].shortName}</span>
                      <span aria-hidden="true">·</span>
                      <span className={product.inStock ? 'text-emerald-700' : 'text-amber-700'}>
                        {product.inStock ? t.catalog.inStock : t.catalog.onOrder}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-display text-[15px] leading-snug font-bold text-[#1E2022]">
                      {loc.name}
                    </h3>

                    <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                      {loc.spec}
                    </p>

                    {loc.coverage && (
                      <p className="mt-1 text-[11px] text-zinc-400">
                        {loc.coverage}
                      </p>
                    )}

                    {/* Aligned bottom pricing & action block */}
                    <div className="mt-auto pt-4">
                      <div className="border-t border-zinc-100 pt-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-display text-lg font-extrabold text-[#1E2022] tabular-nums">
                              {formatPrice(activePrice, t.store.currency)}
                            </span>
                            <span className="text-xs text-zinc-500">/ {unitLabel}</span>
                          </div>
                          {priceMode === 'wholesale' && discountPct > 0 && (
                            <span className="font-mono text-xs font-semibold text-[#E85D04] tabular-nums">
                              −{discountPct}%
                            </span>
                          )}
                        </div>

                        <div className="mt-0.5 h-4 text-[11px] text-zinc-400 tabular-nums">
                          {priceMode === 'wholesale' ? (
                            <span>
                              {t.catalog.retailLabel}:{' '}
                              <span className="line-through">
                                {formatPrice(product.retailPrice, t.store.currency)}
                              </span>{' '}
                              · {loc.minWholesale}
                            </span>
                          ) : (
                            <span>
                              {t.catalog.wholesaleLabel}:{' '}
                              {formatPrice(product.wholesalePrice, t.store.currency)} ({loc.minWholesale})
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-3">
                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => onAddToCart(product.id)}
                            className="flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-[#F7F7F5] px-4 text-xs font-semibold text-[#1E2022] transition-colors hover:border-[#E85D04] hover:bg-[#E85D04] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D04]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.catalog.addToCart}</span>
                          </button>
                        ) : (
                          <div className="flex h-10 w-full items-center justify-between overflow-hidden rounded-lg border border-[#E85D04] bg-[#FFF3EB]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, qty - 1)}
                              aria-label={t.catalog.decQtyAria(loc.name)}
                              className="flex h-full w-10 cursor-pointer items-center justify-center text-[#1E2022] transition-colors hover:bg-[#E85D04] hover:text-white"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="font-mono text-xs font-semibold text-[#1E2022] tabular-nums">
                              {qty} {unitLabel}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, qty + 1)}
                              aria-label={t.catalog.incQtyAria(loc.name)}
                              className="flex h-full w-10 cursor-pointer items-center justify-center text-[#1E2022] transition-colors hover:bg-[#E85D04] hover:text-white"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Quiet note about easy catalog editing */}
        <div className="mt-8 flex items-start gap-2.5 rounded-lg border border-zinc-200 bg-white px-4 py-3 text-xs text-zinc-500">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
          <p>
            {t.catalog.editNoteBefore}{' '}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] text-[#1E2022]">
              src/data/catalog.ts
            </code>
            {t.catalog.editNoteAfter}
          </p>
        </div>
      </div>
    </section>
  );
}
