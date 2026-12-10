export const STORE_INFO = {
  name: 'Ормон-Хан',
  tagline: 'Магазин строительных материалов',
  city: 'г. Балыкчы',
  address: 'г. Балыкчы, ул. Толомуша Океева, 70',
  landmark: 'пересечение с ул. Мамбеталиева',
  fullAddress: 'г. Балыкчы, ул. Толомуша Океева, 70 (ориентир: пересечение с ул. Мамбеталиева)',
  hours: 'ежедневно с 08:30 до 19:00',
  hoursShort: '08:30–19:00, ежедневно',
  phoneDisplay: '+996 700 200 987',
  phoneHref: 'tel:+996700200987',
  whatsappNumber: '996700200987',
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
  return `${Math.round(amount).toLocaleString('ru-RU')} ${currency}`;
}
