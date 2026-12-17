import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { Product } from '../data/catalog';
import { STORE_INFO, buildWhatsAppUrl, formatPrice } from '../data/store';
import {
  TRANSLATIONS,
  UNIT_LABELS,
  type Language,
} from '../i18n/translations';
import { getLocalizedProduct } from '../i18n/catalogTranslations';
import type { PriceMode } from './Header';

export interface CartItemDetail {
  product: Product;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

type DeliveryMethod = 'delivery' | 'pickup';

interface SubmittedOrder {
  orderNumber: string;
  customerName: string;
  phone: string;
  deliveryMethod: DeliveryMethod;
  address: string;
  comment: string;
  priceMode: PriceMode;
  total: number;
  itemsCount: number;
  whatsappText: string;
}

interface CartDrawerProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  items: CartItemDetail[];
  priceMode: PriceMode;
  onPriceModeChange: (mode: PriceMode) => void;
  subtotal: number;
  retailSubtotal: number;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  lang,
  isOpen,
  onClose,
  items,
  priceMode,
  onPriceModeChange,
  subtotal,
  retailSubtotal,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const t = TRANSLATIONS[lang];
  const units = UNIT_LABELS[lang];
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSubmittedOrder(null);
      setFormError('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const wholesaleSavings = Math.max(0, retailSubtotal - subtotal);

  const buildOrderMessage = (orderNum: string) => {
    const lines = items.map((item, idx) => {
      const locName = getLocalizedProduct(item.product, lang).name;
      const unitLabel = units[item.product.unit];
      return `${idx + 1}. ${locName} — ${item.quantity} ${unitLabel} × ${formatPrice(
        item.unitPrice,
        t.store.currency
      )} = ${formatPrice(item.lineTotal, t.store.currency)}`;
    });

    const parts = [
      t.cart.orderMsgHeader(orderNum),
      t.cart.orderMsgMode(priceMode),
      '',
      t.cart.orderMsgItems,
      ...lines,
      '',
      `${t.cart.orderMsgTotal}: ${formatPrice(subtotal, t.store.currency)}`,
      '',
      t.cart.orderMsgDelivery(deliveryMethod, address.trim()),
      `${t.cart.orderMsgName}: ${customerName.trim()}`,
      `${t.cart.orderMsgPhone}: ${phone.trim()}`,
    ];

    if (comment.trim()) {
      parts.push(`${t.cart.orderMsgComment}: ${comment.trim()}`);
    }

    return parts.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    if (!customerName.trim()) {
      setFormError(t.cart.errName);
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 9) {
      setFormError(t.cart.errPhone);
      return;
    }
    if (deliveryMethod === 'delivery' && !address.trim()) {
      setFormError(t.cart.errAddress);
      return;
    }

    setFormError('');
    const prefix = lang === 'en' ? 'OK' : 'ОХ';
    const orderNumber = `${prefix}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const whatsappText = buildOrderMessage(orderNumber);

    setSubmittedOrder({
      orderNumber,
      customerName: customerName.trim(),
      phone: phone.trim(),
      deliveryMethod,
      address: address.trim(),
      comment: comment.trim(),
      priceMode,
      total: subtotal,
      itemsCount: items.reduce((sum, i) => sum + i.quantity, 0),
      whatsappText,
    });
    onClearCart();
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        setCopied(ok);
        if (ok) setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopied(false);
      }
    }
  };

  const handleResetAndClose = () => {
    setSubmittedOrder(null);
    setFormError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={t.cart.dialogAria}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px] transition-opacity"
        onClick={handleResetAndClose}
        aria-hidden="true"
      />

      {/* Slide-over panel */}
      <div className="relative z-10 flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-lg font-extrabold text-[#1E2022]">
              {submittedOrder ? t.cart.orderTitle(submittedOrder.orderNumber) : t.cart.title}
            </h2>
            {!submittedOrder && items.length > 0 && (
              <span className="text-xs text-zinc-500 tabular-nums">
                {t.cart.positionsCount(items.length)}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label={t.cart.closeAria}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-[#1E2022]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {submittedOrder ? (
            <div className="space-y-5">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                <div className="flex items-center gap-2 text-emerald-800">
                  <Check className="h-5 w-5 shrink-0" />
                  <p className="font-display text-base font-bold">
                    {t.cart.submittedTitle}
                  </p>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-emerald-900/80">
                  {submittedOrder.deliveryMethod === 'delivery'
                    ? t.cart.submittedBodyDelivery(STORE_INFO.phoneDisplay)
                    : t.cart.submittedBodyPickup(STORE_INFO.phoneDisplay)}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-[#F7F7F5] p-4">
                <p className="text-xs font-medium text-zinc-500">{t.cart.whatsappTextLabel}</p>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#1E2022]">
                  {submittedOrder.whatsappText}
                </pre>
              </div>

              <div className="flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl(submittedOrder.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#E85D04] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#CF5103]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.cart.sendWhatsApp}</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(submittedOrder.whatsappText)}
                  className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 text-sm font-medium text-[#1E2022] transition-colors hover:bg-zinc-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span>{t.cart.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-zinc-500" />
                      <span>{t.cart.copyText}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-1 h-10 w-full cursor-pointer rounded-lg text-sm font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-[#1E2022]"
                >
                  {t.cart.backToCatalog}
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100 text-zinc-400">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 font-display text-base font-bold text-[#1E2022]">
                {t.cart.emptyTitle}
              </p>
              <p className="mt-1 max-w-xs text-sm text-zinc-500">
                {t.cart.emptySubtitle}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 cursor-pointer rounded-lg bg-[#1E2022] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#32363A]"
              >
                {t.cart.goToProducts}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Inline price mode switcher */}
              <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-[#F7F7F5] px-3.5 py-2.5">
                <span className="text-xs font-medium text-zinc-600">{t.cart.calcPricesBy}</span>
                <div className="inline-flex rounded-md border border-zinc-200 bg-white p-0.5">
                  <button
                    type="button"
                    onClick={() => onPriceModeChange('retail')}
                    className={`cursor-pointer rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
                      priceMode === 'retail'
                        ? 'bg-[#1E2022] text-white'
                        : 'text-zinc-600 hover:text-[#1E2022]'
                    }`}
                  >
                    {t.header.retail}
                  </button>
                  <button
                    type="button"
                    onClick={() => onPriceModeChange('wholesale')}
                    className={`cursor-pointer rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
                      priceMode === 'wholesale'
                        ? 'bg-[#E85D04] text-white'
                        : 'text-zinc-600 hover:text-[#1E2022]'
                    }`}
                  >
                    {t.header.wholesale}
                  </button>
                </div>
              </div>

              {/* Itemized List */}
              <ul className="divide-y divide-zinc-200 border-b border-zinc-200">
                {items.map(({ product, quantity, unitPrice, lineTotal }) => {
                  const loc = getLocalizedProduct(product, lang);
                  const unitLabel = units[product.unit];
                  return (
                    <li key={product.id} className="flex items-start justify-between gap-3 py-3.5">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#1E2022]">
                          {loc.name}
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-500 tabular-nums">
                          {formatPrice(unitPrice, t.store.currency)} / {unitLabel}
                          {priceMode === 'wholesale' && (
                            <span className="ml-1.5 text-zinc-400">({loc.minWholesale})</span>
                          )}
                        </p>

                        <div className="mt-2.5 flex items-center gap-3">
                          <div className="inline-flex h-8 items-center rounded-md border border-zinc-200 bg-[#F7F7F5]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                              aria-label={t.catalog.decQtyAria(loc.name)}
                              className="flex h-full w-8 cursor-pointer items-center justify-center text-zinc-600 hover:text-[#1E2022]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <input
                              type="number"
                              min={1}
                              max={9999}
                              value={quantity}
                              onChange={(e) => {
                                const parsed = parseInt(e.target.value, 10);
                                if (!Number.isNaN(parsed) && parsed > 0) {
                                  onUpdateQuantity(product.id, parsed);
                                }
                              }}
                              aria-label={loc.name}
                              className="h-full w-12 bg-transparent text-center font-mono text-xs font-semibold text-[#1E2022] tabular-nums focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                              aria-label={t.catalog.incQtyAria(loc.name)}
                              className="flex h-full w-8 cursor-pointer items-center justify-center text-zinc-600 hover:text-[#1E2022]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id)}
                            aria-label={loc.name}
                            className="cursor-pointer p-1 text-zinc-400 transition-colors hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div className="shrink-0 text-right font-mono text-sm font-semibold text-[#1E2022] tabular-nums">
                        {formatPrice(lineTotal, t.store.currency)}
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Clear button */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClearCart}
                  className="cursor-pointer text-xs text-zinc-400 underline underline-offset-2 hover:text-zinc-700"
                >
                  {t.cart.clearCart}
                </button>
              </div>

              {/* Checkout Form */}
              <form id="checkout-form" onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-display text-base font-bold text-[#1E2022]">
                  {t.cart.checkoutTitle}
                </h3>

                {/* Delivery method */}
                <div>
                  <span className="block text-xs font-medium text-zinc-600">
                    {t.cart.deliveryMethodLabel}
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('delivery')}
                      className={`cursor-pointer rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${
                        deliveryMethod === 'delivery'
                          ? 'border-[#E85D04] bg-[#FFF3EB] font-semibold text-[#1E2022]'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                      }`}
                    >
                      <span className="block font-semibold">{t.cart.deliveryOption}</span>
                      <span className="mt-0.5 block text-[11px] font-normal text-zinc-500">
                        {t.cart.deliveryOptionSub}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('pickup')}
                      className={`cursor-pointer rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${
                        deliveryMethod === 'pickup'
                          ? 'border-[#E85D04] bg-[#FFF3EB] font-semibold text-[#1E2022]'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                      }`}
                    >
                      <span className="block font-semibold">{t.cart.pickupOption}</span>
                      <span className="mt-0.5 block text-[11px] font-normal text-zinc-500">
                        {t.cart.pickupOptionSub}
                      </span>
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="order-name" className="block text-xs font-medium text-zinc-600">
                    {t.cart.nameLabel}
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t.cart.namePlaceholder}
                    className="mt-1 h-10 w-full rounded-lg border border-zinc-200 bg-[#F7F7F5] px-3 text-sm text-[#1E2022] placeholder:text-zinc-400 focus:border-[#E85D04] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="order-phone" className="block text-xs font-medium text-zinc-600">
                    {t.cart.phoneLabel}
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+996 700 000 000"
                    className="mt-1 h-10 w-full rounded-lg border border-zinc-200 bg-[#F7F7F5] px-3 font-mono text-sm text-[#1E2022] placeholder:text-zinc-400 focus:border-[#E85D04] focus:bg-white focus:outline-none"
                  />
                </div>

                {deliveryMethod === 'delivery' && (
                  <div>
                    <label
                      htmlFor="order-address"
                      className="block text-xs font-medium text-zinc-600"
                    >
                      {t.cart.addressLabel}
                    </label>
                    <input
                      id="order-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t.cart.addressPlaceholder}
                      className="mt-1 h-10 w-full rounded-lg border border-zinc-200 bg-[#F7F7F5] px-3 text-sm text-[#1E2022] placeholder:text-zinc-400 focus:border-[#E85D04] focus:bg-white focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="order-comment"
                    className="block text-xs font-medium text-zinc-600"
                  >
                    {t.cart.commentLabel}
                  </label>
                  <textarea
                    id="order-comment"
                    rows={2}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={t.cart.commentPlaceholder}
                    className="mt-1 w-full rounded-lg border border-zinc-200 bg-[#F7F7F5] px-3 py-2 text-sm text-[#1E2022] placeholder:text-zinc-400 focus:border-[#E85D04] focus:bg-white focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-600">
                    {formError}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Sticky Footer Totals + Submit */}
        {!submittedOrder && items.length > 0 && (
          <div className="border-t border-zinc-200 bg-[#F7F7F5] px-5 py-4">
            <div className="space-y-1 text-sm">
              {priceMode === 'wholesale' && wholesaleSavings > 0 && (
                <div className="flex items-center justify-between text-xs text-[#E85D04]">
                  <span>{t.cart.savingsLabel}</span>
                  <span className="font-mono font-semibold tabular-nums">
                    −{formatPrice(wholesaleSavings, t.store.currency)}
                  </span>
                </div>
              )}
              <div className="flex items-baseline justify-between">
                <span className="font-medium text-zinc-600">
                  {t.cart.totalLabel(priceMode)}
                </span>
                <span className="font-display text-xl font-extrabold text-[#1E2022] tabular-nums">
                  {formatPrice(subtotal, t.store.currency)}
                </span>
              </div>
              {/* QR-код WhatsApp магазина (0700 200 987) — перед оплатой */}
              <a
                href="https://wa.me/996700200987"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center gap-3 rounded-lg border border-zinc-200 bg-white p-2 transition-colors hover:border-[#25D366]"
              >
                <svg
                  viewBox="0 0 29 29"
                  shapeRendering="crispEdges"
                  className="h-20 w-20 shrink-0"
                  role="img"
                  aria-label="QR-код WhatsApp +996 700 200 987"
                >
                  <path fill="#ffffff" d="M0 0h29v29H0z" />
                  <path stroke="#111827" d="M2 2.5h7m1 0h1m1 0h3m1 0h1m1 0h1m1 0h7M2 3.5h1m5 0h1m1 0h1m2 0h2m2 0h1m2 0h1m5 0h1M2 4.5h1m1 0h3m1 0h1m1 0h1m2 0h1m1 0h3m2 0h1m1 0h3m1 0h1M2 5.5h1m1 0h3m1 0h1m2 0h2m1 0h1m1 0h1m1 0h1m1 0h1m1 0h3m1 0h1M2 6.5h1m1 0h3m1 0h1m1 0h1m3 0h3m1 0h1m1 0h1m1 0h3m1 0h1M2 7.5h1m5 0h1m5 0h1m1 0h2m2 0h1m5 0h1M2 8.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M11 9.5h3m2 0h2M2 10.5h1m2 0h6m1 0h4m1 0h1m1 0h1m2 0h1m1 0h3M4 11.5h1m4 0h4m1 0h5m2 0h5M4 12.5h3m1 0h1m1 0h1m1 0h4m1 0h1m1 0h3m1 0h1m2 0h1M2 13.5h1m1 0h4m3 0h3m2 0h1m1 0h1m1 0h2m1 0h4M2 14.5h1m3 0h1m1 0h1m1 0h2m1 0h2m2 0h1m1 0h2m5 0h1M2 15.5h2m7 0h1m4 0h1m5 0h1m2 0h1M2 16.5h4m1 0h3m2 0h6m1 0h1m2 0h5M2 17.5h1m1 0h1m6 0h1m1 0h1m2 0h2m3 0h1m1 0h2m1 0h1M2 18.5h1m1 0h1m2 0h2m2 0h1m4 0h1m1 0h5m1 0h2M10 19.5h1m2 0h3m2 0h1m3 0h1m1 0h2M2 20.5h7m1 0h4m4 0h1m1 0h1m1 0h1m3 0h1M2 21.5h1m5 0h1m1 0h1m3 0h1m1 0h1m1 0h1m3 0h1M2 22.5h1m1 0h3m1 0h1m1 0h1m1 0h1m1 0h9m2 0h1M2 23.5h1m1 0h3m1 0h1m1 0h1m1 0h1m3 0h5m5 0h1M2 24.5h1m1 0h3m1 0h1m2 0h1m2 0h1m1 0h1m2 0h1m2 0h5M2 25.5h1m5 0h1m3 0h1m3 0h1m4 0h2m1 0h3M2 26.5h7m1 0h1m1 0h1m2 0h2m1 0h1m1 0h1m2 0h1m2 0h1" />
                </svg>
                <span className="text-xs leading-snug text-zinc-600">
                  <span className="block font-semibold text-[#1E2022]">
                    {lang === 'en' ? 'Questions about payment? Scan the code' : lang === 'ky' ? 'Төлөм боюнча суроолор? Кодду сканерлеңиз' : 'Вопросы по оплате? Сканируйте код'}
                  </span>
                  {lang === 'en' ? 'and message us on WhatsApp: ' : lang === 'ky' ? 'жана WhatsApp аркылуу жазыңыз: ' : 'и напишите нам в WhatsApp: '}
                  <span className="font-mono">0700 200 987</span>
                </span>
              </a>
              <p className="text-[11px] text-zinc-500">{t.cart.paymentNote}</p>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="mt-3.5 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#E85D04] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#CF5103]"
            >
              <span>{t.cart.submitOrder}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
