import { useEffect, useMemo, useState } from 'react';
import { CATALOG_PRODUCTS, type CategoryId } from './data/catalog';
import { CATEGORY_PAGES, categoryFromPath, categoryPath } from './data/categoryPages';
import { TRANSLATIONS, type Language } from './i18n/translations';
import { Header, type PriceMode } from './components/Header';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';
import { CartDrawer, type CartItemDetail } from './components/CartDrawer';
import { ChatWidget } from './components/ChatWidget';
import { WeatherTicker } from './components/WeatherTicker';

const CART_STORAGE_KEY = 'ormon_khan_cart_v1';
const LANG_STORAGE_KEY = 'ormon_khan_lang_v1';

function loadInitialLang(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ru' || saved === 'ky' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return 'ru';
}

function loadInitialCart(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const validIds = new Set(CATALOG_PRODUCTS.map((p) => p.id));
    const clean: Record<string, number> = {};
    for (const [id, qty] of Object.entries(parsed as Record<string, unknown>)) {
      if (validIds.has(id) && typeof qty === 'number' && qty > 0 && Number.isFinite(qty)) {
        clean[id] = Math.floor(qty);
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(loadInitialLang);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(() =>
    categoryFromPath(window.location.pathname)
  );
  const [priceMode, setPriceMode] = useState<PriceMode>('retail');
  const [cart, setCart] = useState<Record<string, number>>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setSelectedCategory(categoryFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    const t = TRANSLATIONS[lang];
    if (selectedCategory === 'all') {
      document.title = t.meta.title;
    } else if (lang === 'ru') {
      const page = CATEGORY_PAGES.find((p) => p.id === selectedCategory);
      document.title = page ? page.title : t.meta.title;
    } else {
      document.title = `${t.categories[selectedCategory].name} | ${t.store.name}`;
    }

    const canonicalHref = `${window.location.origin}${categoryPath(selectedCategory)}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalHref;

    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, selectedCategory]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors inside restricted contexts
    }
  }, [cart]);

  const productById = useMemo(
    () => new Map(CATALOG_PRODUCTS.map((p) => [p.id, p])),
    []
  );

  const cartDetails: CartItemDetail[] = useMemo(() => {
    const list: CartItemDetail[] = [];
    for (const [id, quantity] of Object.entries(cart)) {
      if (quantity <= 0) continue;
      const product = productById.get(id);
      if (!product) continue;
      const unitPrice =
        priceMode === 'wholesale' ? product.wholesalePrice : product.retailPrice;
      list.push({
        product,
        quantity,
        unitPrice,
        lineTotal: unitPrice * quantity,
      });
    }
    return list;
  }, [cart, priceMode, productById]);

  const cartCount = useMemo(
    () => cartDetails.reduce((sum, item) => sum + item.quantity, 0),
    [cartDetails]
  );

  const cartTotal = useMemo(
    () => cartDetails.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartDetails]
  );

  const retailSubtotal = useMemo(
    () =>
      cartDetails.reduce(
        (sum, item) => sum + item.product.retailPrice * item.quantity,
        0
      ),
    [cartDetails]
  );

  const handleAddToCart = (productId: string) => {
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] ?? 0) + 1,
    }));
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCart((prev) => {
      if (quantity <= 0) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return { ...prev, [productId]: Math.min(9999, quantity) };
    });
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  };

  const handleClearCart = () => {
    setCart({});
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
  };

  const handleSelectCategory = (cat: CategoryId | 'all') => {
    setSelectedCategory(cat);
    const nextPath = categoryPath(cat);
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="store-bg flex min-h-screen flex-col text-[#1E2022]">
      <div className="snow" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        lang={lang}
        onLangChange={setLang}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        priceMode={priceMode}
        onPriceModeChange={setPriceMode}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <WeatherTicker lang={lang} />

      <main className="flex-1">
        {selectedCategory === 'all' && (
          <Hero lang={lang} onOpenChat={() => setIsChatOpen(true)} />
        )}

        <CatalogSection
          lang={lang}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          priceMode={priceMode}
          onPriceModeChange={setPriceMode}
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
        />

        <ContactsSection lang={lang} />
      </main>

      <Footer lang={lang} onSelectCategory={handleSelectCategory} />

      <CartDrawer
        lang={lang}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartDetails}
        priceMode={priceMode}
        onPriceModeChange={setPriceMode}
        subtotal={cartTotal}
        retailSubtotal={retailSubtotal}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ChatWidget
        lang={lang}
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen((prev) => !prev)}
        onClose={() => setIsChatOpen(false)}
      />
    </div>
  );
}
