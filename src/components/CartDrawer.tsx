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
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const wholesaleSavings = Math.max(0, retailSubtotal - subtotal);

  const buildOrderMessage = (orderNum: string) => {
    const modeLabel = priceMode === 'wholesale' ? 'Опт' : 'Розница';
    const deliveryLabel =
      deliveryMethod === 'delivery'
        ? `Доставка (${address.trim() || 'адрес уточнить'})`
        : `Самовывоз (${STORE_INFO.address})`;

    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.product.name} — ${item.quantity} ${item.product.unit} × ${formatPrice(
          item.unitPrice
        )} = ${formatPrice(item.lineTotal)}`
    );

    const parts = [
      `Заявка №${orderNum} — магазин «${STORE_INFO.name}»`,
      `Режим цен: ${modeLabel}`,
      '',
      'Товары:',
      ...lines,
      '',
      `Итого: ${formatPrice(subtotal)}`,
      '',
      `Способ получения: ${deliveryLabel}`,
      `Имя: ${customerName.trim()}`,
      `Телефон: ${phone.trim()}`,
    ];

    if (comment.trim()) {
      parts.push(`Комментарий: ${comment.trim()}`);
    }

    return parts.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    if (!customerName.trim()) {
      setFormError('Укажите ваше имя.');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 9) {
      setFormError('Укажите корректный номер телефона.');
      return;
    }
    if (deliveryMethod === 'delivery' && !address.trim()) {
      setFormError('Укажите адрес доставки или выберите «Самовывоз».');
      return;
    }

    setFormError('');
    const orderNumber = `ОХ-${String(Math.floor(1000 + Math.random() * 9000))}`;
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
      setCopied(false);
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
      aria-label="Корзина и оформление заказа"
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
              {submittedOrder ? `Заявка ${submittedOrder.orderNumber}` : 'Корзина'}
            </h2>
            {!submittedOrder && items.length > 0 && (
              <span className="text-xs text-zinc-500 tabular-nums">
                · {items.length} поз.
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Закрыть корзину"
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
                    Заявка сформирована
                  </p>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-emerald-900/80">
                  Чтобы менеджер оперативно подтвердил наличие на складе и согласовал {submittedOrder.deliveryMethod === 'delivery' ? 'доставку' : 'время самовывоза'}, отправьте готовое сообщение в WhatsApp на номер{' '}
                  <span className="font-mono font-semibold">{STORE_INFO.phoneDisplay}</span>.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-[#F7F7F5] p-4">
                <p className="text-xs font-medium text-zinc-500">Текст заявки для WhatsApp</p>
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
                  <span>Отправить заказ в WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(submittedOrder.whatsappText)}
                  className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 text-sm font-medium text-[#1E2022] transition-colors hover:bg-zinc-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span>Скопировано</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-zinc-500" />
                      <span>Скопировать текст заявки</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-1 h-10 w-full cursor-pointer rounded-lg text-sm font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-[#1E2022]"
                >
                  Вернуться в каталог
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100 text-zinc-400">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 font-display text-base font-bold text-[#1E2022]">
                Корзина пока пуста
              </p>
              <p className="mt-1 max-w-xs text-sm text-zinc-500">
                Добавляйте нужные материалы из каталога, чтобы рассчитать сумму по розничной или оптовой цене.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 cursor-pointer rounded-lg bg-[#1E2022] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#32363A]"
              >
                Перейти к товарам
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Inline price mode switcher */}
              <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-[#F7F7F5] px-3.5 py-2.5">
                <span className="text-xs font-medium text-zinc-600">Расчёт по ценам:</span>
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
                    Розница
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
                    Опт
                  </button>
                </div>
              </div>

              {/* Itemized List */}
              <ul className="divide-y divide-zinc-200 border-b border-zinc-200">
                {items.map(({ product, quantity, unitPrice, lineTotal }) => (
                  <li key={product.id} className="flex items-start justify-between gap-3 py-3.5">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#1E2022]">
                        {product.name}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-500 tabular-nums">
                        {formatPrice(unitPrice)} / {product.unit}
                        {priceMode === 'wholesale' && (
                          <span className="ml-1.5 text-zinc-400">({product.minWholesale})</span>
                        )}
                      </p>

                      <div className="mt-2.5 flex items-center gap-3">
                        <div className="inline-flex h-8 items-center rounded-md border border-zinc-200 bg-[#F7F7F5]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                            aria-label={`Уменьшить ${product.name}`}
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
                            aria-label={`Количество: ${product.name}`}
                            className="h-full w-12 bg-transparent text-center font-mono text-xs font-semibold text-[#1E2022] tabular-nums focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                            aria-label={`Увеличить ${product.name}`}
                            className="flex h-full w-8 cursor-pointer items-center justify-center text-zinc-600 hover:text-[#1E2022]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Удалить ${product.name}`}
                          className="cursor-pointer p-1 text-zinc-400 transition-colors hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="shrink-0 text-right font-mono text-sm font-semibold text-[#1E2022] tabular-nums">
                      {formatPrice(lineTotal)}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Clear button */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClearCart}
                  className="cursor-pointer text-xs text-zinc-400 underline underline-offset-2 hover:text-zinc-700"
                >
                  Очистить корзину
                </button>
              </div>

              {/* Checkout Form */}
              <form id="checkout-form" onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-display text-base font-bold text-[#1E2022]">
                  Оформление заявки
                </h3>

                {/* Delivery method */}
                <div>
                  <span className="block text-xs font-medium text-zinc-600">
                    Способ получения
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
                      <span className="block font-semibold">Доставка</span>
                      <span className="mt-0.5 block text-[11px] font-normal text-zinc-500">
                        По городу и области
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
                      <span className="block font-semibold">Самовывоз</span>
                      <span className="mt-0.5 block text-[11px] font-normal text-zinc-500">
                        ул. Т. Океева, 70
                      </span>
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="order-name" className="block text-xs font-medium text-zinc-600">
                    Ваше имя *
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Например, Азамат"
                    className="mt-1 h-10 w-full rounded-lg border border-zinc-200 bg-[#F7F7F5] px-3 text-sm text-[#1E2022] placeholder:text-zinc-400 focus:border-[#E85D04] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="order-phone" className="block text-xs font-medium text-zinc-600">
                    Телефон / WhatsApp *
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
                      Адрес доставки *
                    </label>
                    <input
                      id="order-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="г. Балыкчы, улица, дом / село"
                      className="mt-1 h-10 w-full rounded-lg border border-zinc-200 bg-[#F7F7F5] px-3 text-sm text-[#1E2022] placeholder:text-zinc-400 focus:border-[#E85D04] focus:bg-white focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="order-comment"
                    className="block text-xs font-medium text-zinc-600"
                  >
                    Комментарий (необязательно)
                  </label>
                  <textarea
                    id="order-comment"
                    rows={2}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Желаемое время доставки, цвет краски или уточнения..."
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
                  <span>Экономия по оптовым ценам</span>
                  <span className="font-mono font-semibold tabular-nums">
                    −{formatPrice(wholesaleSavings)}
                  </span>
                </div>
              )}
              <div className="flex items-baseline justify-between">
                <span className="font-medium text-zinc-600">
                  Итого ({priceMode === 'wholesale' ? 'опт' : 'розница'}):
                </span>
                <span className="font-display text-xl font-extrabold text-[#1E2022] tabular-nums">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="text-[11px] text-zinc-500">
                Оплата при получении или по согласованию с менеджером.
              </p>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="mt-3.5 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#E85D04] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#CF5103]"
            >
              <span>Оформить заявку</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
