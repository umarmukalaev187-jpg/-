import { useMemo, useState } from 'react';
import { Minus, Plus, RotateCcw, Info } from 'lucide-react';
import {
  CATEGORIES,
  CATALOG_PRODUCTS,
  CATEGORY_MAP,
  type CategoryId,
  type Product,
} from '../data/catalog';
import { formatPrice } from '../data/store';
import type { PriceMode } from './Header';
import { ProductVisual } from './ProductVisual';

type SortOption = 'popular' | 'priceAsc' | 'priceDesc' | 'name';

interface CatalogSectionProps {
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

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      building: 0,
      mixes: 0,
      finishing: 0,
      paints: 0,
      tools: 0,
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
        const hay = `${p.name} ${p.spec} ${p.sku} ${CATEGORY_MAP[p.category].name}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const getActivePrice = (item: Product) =>
      priceMode === 'wholesale' ? item.wholesalePrice : item.retailPrice;

    return [...list].sort((a, b) => {
      if (sortBy === 'priceAsc') return getActivePrice(a) - getActivePrice(b);
      if (sortBy === 'priceDesc') return getActivePrice(b) - getActivePrice(a);
      if (sortBy === 'name') return a.name.localeCompare(b.name, 'ru');
      // popular first, then catalog order
      const popDiff = Number(Boolean(b.popular)) - Number(Boolean(a.popular));
      return popDiff !== 0 ? popDiff : 0;
    });
  }, [selectedCategory, searchQuery, inStockOnly, sortBy, priceMode]);

  const activeCategoryName =
    selectedCategory === 'all' ? 'Весь каталог' : CATEGORY_MAP[selectedCategory].name;

  return (
    <section id="catalog" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#1E2022] sm:text-3xl">
              Каталог товаров
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              Выберите категорию или воспользуйтесь поиском. Цены указаны в сомах.
            </p>
          </div>
          {selectedCategory !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="cursor-pointer text-sm font-semibold text-[#E85D04] underline decoration-[#E85D04]/40 underline-offset-4 hover:text-[#CF5103]"
            >
              Показать все категории ({CATALOG_PRODUCTS.length})
            </button>
          )}
        </div>

        {/* 5 Visual Category Cards */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(isActive ? 'all' : cat.id)}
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
                      alt={cat.name}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedCatImages((prev) => ({ ...prev, [cat.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-zinc-200 p-3 text-center text-xs font-medium text-zinc-600">
                      {cat.shortName}
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-3 sm:p-3.5">
                  <span
                    className={`font-display text-sm leading-snug font-bold ${
                      isActive ? 'text-[#E85D04]' : 'text-[#1E2022]'
                    }`}
                  >
                    {cat.shortName}
                  </span>
                  <span className="mt-1 text-xs text-zinc-500 tabular-nums">
                    {categoryCounts[cat.id]} поз.
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Category Tabs + Toolbar */}
        <div className="mt-8 flex flex-col gap-4 border-y border-zinc-200 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#1E2022] text-white'
                  : 'text-zinc-600 hover:bg-zinc-200/70 hover:text-[#1E2022]'
              }`}
            >
              Все ({CATALOG_PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-[#1E2022] text-white'
                    : 'text-zinc-600 hover:bg-zinc-200/70 hover:text-[#1E2022]'
                }`}
              >
                {cat.shortName}
              </button>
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
              <span>Только в наличии</span>
            </label>

            <div className="flex items-center gap-2">
              <label htmlFor="catalog-sort" className="text-zinc-500">
                Сортировка:
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-9 rounded-md border border-zinc-200 bg-white px-2.5 text-xs font-medium text-[#1E2022] focus:border-[#E85D04] focus:outline-none"
              >
                <option value="popular">По популярности</option>
                <option value="priceAsc">Сначала дешевле</option>
                <option value="priceDesc">Сначала дороже</option>
                <option value="name">По алфавиту</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active context strip */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[#1E2022]">{activeCategoryName}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Найдено: {filteredProducts.length}</span>
            {searchQuery.trim() && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  по запросу «<strong className="text-[#1E2022]">{searchQuery.trim()}</strong>»
                </span>
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="cursor-pointer font-medium text-[#E85D04] hover:underline"
                >
                  сбросить
                </button>
              </>
            )}
          </div>

          {priceMode === 'wholesale' ? (
            <div className="flex items-center gap-2 text-[#E85D04]">
              <span className="font-semibold">Включён режим «Опт» — показаны сниженные цены</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onPriceModeChange('retail')}
                className="cursor-pointer text-zinc-600 underline underline-offset-2 hover:text-[#1E2022]"
              >
                к рознице
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onPriceModeChange('wholesale')}
              className="cursor-pointer text-zinc-600 underline decoration-zinc-300 underline-offset-2 hover:text-[#E85D04]"
            >
              Показать оптовые цены
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-white px-6 py-16 text-center">
            <p className="font-display text-lg font-bold text-[#1E2022]">
              По вашему запросу товары не найдены
            </p>
            <p className="mt-1 max-w-md text-sm text-zinc-500">
              Попробуйте изменить формулировку или сбросить фильтр категории. Вы также можете уточнить наличие у нашего консультанта.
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
              <span>Сбросить фильтры</span>
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => {
              const qty = cart[product.id] ?? 0;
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
                  />

                  <div className="flex flex-1 flex-col p-4">
                    {/* Clean unboxed metadata line */}
                    <div className="flex items-center gap-1.5 text-[11px] text-zinc-500">
                      <span className="truncate">{CATEGORY_MAP[product.category].shortName}</span>
                      <span aria-hidden="true">·</span>
                      <span className={product.inStock ? 'text-emerald-700' : 'text-amber-700'}>
                        {product.inStock ? 'В наличии' : 'Под заказ'}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-display text-[15px] leading-snug font-bold text-[#1E2022]">
                      {product.name}
                    </h3>

                    <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                      {product.spec}
                    </p>

                    {product.coverage && (
                      <p className="mt-1 text-[11px] text-zinc-400">
                        {product.coverage}
                      </p>
                    )}

                    {/* Aligned bottom pricing & action block */}
                    <div className="mt-auto pt-4">
                      <div className="border-t border-zinc-100 pt-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-display text-lg font-extrabold text-[#1E2022] tabular-nums">
                              {formatPrice(activePrice)}
                            </span>
                            <span className="text-xs text-zinc-500">/ {product.unit}</span>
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
                              Розница:{' '}
                              <span className="line-through">{formatPrice(product.retailPrice)}</span>{' '}
                              · {product.minWholesale}
                            </span>
                          ) : (
                            <span>
                              Опт: {formatPrice(product.wholesalePrice)} ({product.minWholesale})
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
                            <span>В корзину</span>
                          </button>
                        ) : (
                          <div className="flex h-10 w-full items-center justify-between overflow-hidden rounded-lg border border-[#E85D04] bg-[#FFF3EB]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, qty - 1)}
                              aria-label={`Уменьшить количество: ${product.name}`}
                              className="flex h-full w-10 cursor-pointer items-center justify-center text-[#1E2022] transition-colors hover:bg-[#E85D04] hover:text-white"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="font-mono text-xs font-semibold text-[#1E2022] tabular-nums">
                              {qty} {product.unit}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, qty + 1)}
                              aria-label={`Увеличить количество: ${product.name}`}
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
            Показаны демонстрационные цены в сомах. Ассортимент, розничные и оптовые цены, а также статус наличия легко редактируются в едином файле данных каталога{' '}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] text-[#1E2022]">
              src/data/catalog.ts
            </code>
            . Точные остатки на складе уточняйте по телефону или в WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}
