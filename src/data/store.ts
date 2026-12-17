export const STORE_INFO = {
  name: 'Ормон-Хан',
  tagline: 'Магазин строительных материалов',
  city: 'г. Балыкчы',
  address: 'г. Балыкчы, ул. Толомуша Океева, 70',
  landmark: 'пересечение с ул. Мамбеталиева',
  fullAddress: 'г. Балыкчы, ул. Толомуша Океева, 70 (ориентир: пересечение с ул. Мамбеталиева)',
  hours: 'ежедневно с 07:30 до 18:00',
  hoursShort: '07:30–18:00, ежедневно',
  phoneDisplay: '+996 700 200 987',
  phoneHref: 'tel:+996700200987',
  whatsappNumber: '996700200987',
  instagramHandle: '@ormon_xan_',
  instagramUrl: 'https://www.instagram.com/ormon_xan_/',
  format: 'Розница и опт, доставка по городу и области',
  currency: 'сом',
  heroImage: '/src/assets/images/hero_building_warehouse_1796656573555.jpg',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${STORE_INFO.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(amount: number, currency: string = STORE_INFO.currency): string {
  // Цена 0 = «по запросу» (цена ещё не указана в каталоге)
  if (!amount || amount <= 0) {
    return currency === 'KGS' ? 'price on request' : 'по запросу';
  }
  return `${Math.round(amount).toLocaleString('ru-RU')} ${currency}`;
}
