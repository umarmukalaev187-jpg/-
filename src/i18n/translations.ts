import type { CategoryId, ProductUnit } from '../data/catalog';

export type Language = 'ru' | 'ky' | 'en';

export const LANGUAGE_LABELS: Record<Language, string> = {
  ru: 'RU',
  ky: 'KG',
  en: 'EN',
};

export const UNIT_LABELS: Record<Language, Record<ProductUnit, string>> = {
  ru: {
    'шт.': 'шт.',
    мешок: 'мешок',
    кг: 'кг',
    л: 'л',
    рулон: 'рулон',
    'м²': 'м²',
    'м': 'м',
  },
  ky: {
    'шт.': 'даана',
    мешок: 'кап',
    кг: 'кг',
    л: 'л',
    рулон: 'рулон',
    'м²': 'м²',
    'м': 'м',
  },
  en: {
    'шт.': 'pcs',
    мешок: 'bag',
    кг: 'kg',
    л: 'L',
    рулон: 'roll',
    'м²': 'm²',
    'м': 'm',
  },
};

export interface Translations {
  meta: {
    title: string;
  };
  store: {
    name: string;
    tagline: string;
    city: string;
    address: string;
    landmark: string;
    landmarkPrefix: string;
    fullAddress: string;
    hours: string;
    hoursShort: string;
    format: string;
    currency: string;
    country: string;
  };
  header: {
    searchPlaceholder: string;
    searchPlaceholderMobile: string;
    searchAria: string;
    clearSearch: string;
    priceModeAria: string;
    retail: string;
    wholesale: string;
    cart: string;
    cartAria: (count: number) => string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    catalogCta: string;
    whatsappCta: string;
    whatsappPrefill: string;
    consultantPrompt: string;
    consultantLink: string;
    imageAlt: string;
    stats: {
      itemsLabel: string;
      formatTitle: string;
      formatSubtitle: string;
      deliveryTitle: string;
      deliverySubtitle: string;
      hoursSubtitle: string;
    };
  };
  catalog: {
    heading: string;
    subheading: string;
    showAll: (total: number) => string;
    allTab: (total: number) => string;
    allCategoryName: string;
    positionsShort: (count: number) => string;
    inStockOnly: string;
    sortLabel: string;
    sortPopular: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortName: string;
    foundCount: (count: number) => string;
    byQuery: string;
    reset: string;
    wholesaleActiveNotice: string;
    toRetail: string;
    showWholesale: string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    inStock: string;
    onOrder: string;
    retailLabel: string;
    wholesaleLabel: string;
    addToCart: string;
    decQtyAria: (name: string) => string;
    incQtyAria: (name: string) => string;
    editNoteBefore: string;
    editNoteAfter: string;
  };
  categories: Record<CategoryId, { name: string; shortName: string }>;
  contacts: {
    heading: string;
    subtitle: string;
    addressLabel: string;
    hoursLabel: string;
    hoursValue: string;
    phoneLabel: string;
    formatLabel: string;
    formatValue: string;
    formatDetails: string;
    callBtn: string;
    whatsappBtn: string;
    whatsappPrefill: string;
    mapTitle: string;
    mapCaption: string;
    mapAddressShort: string;
    openGoogleMaps: string;
  };
  footer: {
    categoriesTitle: string;
    contactsTitle: string;
    hoursLine: string;
    copyright: (year: number) => string;
  };
  cart: {
    dialogAria: string;
    title: string;
    orderTitle: (num: string) => string;
    positionsCount: (count: number) => string;
    closeAria: string;
    submittedTitle: string;
    submittedBodyDelivery: (phone: string) => string;
    submittedBodyPickup: (phone: string) => string;
    whatsappTextLabel: string;
    sendWhatsApp: string;
    copyText: string;
    copied: string;
    backToCatalog: string;
    emptyTitle: string;
    emptySubtitle: string;
    goToProducts: string;
    calcPricesBy: string;
    clearCart: string;
    checkoutTitle: string;
    deliveryMethodLabel: string;
    deliveryOption: string;
    deliveryOptionSub: string;
    pickupOption: string;
    pickupOptionSub: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    addressLabel: string;
    addressPlaceholder: string;
    commentLabel: string;
    commentPlaceholder: string;
    errName: string;
    errPhone: string;
    errAddress: string;
    savingsLabel: string;
    totalLabel: (mode: 'retail' | 'wholesale') => string;
    paymentNote: string;
    submitOrder: string;
    orderMsgHeader: (num: string) => string;
    orderMsgMode: (mode: 'retail' | 'wholesale') => string;
    orderMsgItems: string;
    orderMsgTotal: string;
    orderMsgDelivery: (method: 'delivery' | 'pickup', address: string) => string;
    orderMsgName: string;
    orderMsgPhone: string;
    orderMsgComment: string;
  };
  chat: {
    widgetAria: string;
    title: string;
    subtitle: string;
    newDialogTitle: string;
    closeAria: string;
    openAria: string;
    fabLabel: string;
    welcome: string;
    quickTitle: string;
    quickPrompts: string[];
    loading: string;
    retry: string;
    whatsappHelp: string;
    whatsappPrefill: string;
    inputPlaceholder: string;
    inputAria: string;
    sendAria: string;
    footerNote: string;
    fallbackErr: (phone: string) => string;
  };
  weather: {
    ariaRegion: string;
    cityLabel: string;
    loading: string;
    unavailable: string;
    retry: string;
    feelsLike: string;
    wind: string;
    windUnit: string;
    humidity: string;
    precipChance: string;
    today: string;
    tomorrow: string;
    dayAfter: string;
    conditions: Record<
      'CLEAR' | 'PARTLY_CLOUDY' | 'CLOUDY' | 'FOG' | 'DRIZZLE' | 'RAIN' | 'SNOW' | 'THUNDERSTORM',
      string
    >;
    advisoryWet: string;
    advisoryCold: string;
    advisoryWind: string;
    advisoryGood: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  ru: {
    meta: {
      title: 'Ормон-Хан — Стройматериалы в Балыкчы | Розница и опт, доставка',
    },
    store: {
      name: 'Ормон-Хан',
      tagline: 'Магазин строительных материалов',
      city: 'г. Балыкчы',
      address: 'г. Балыкчы, ул. Толомуша Океева, 70',
      landmark: 'пересечение с ул. Мамбеталиева',
      landmarkPrefix: 'Ориентир',
      fullAddress: 'г. Балыкчы, ул. Толомуша Океева, 70 (ориентир: пересечение с ул. Мамбеталиева)',
      hours: 'ежедневно с 07:30 до 18:00',
      hoursShort: '07:30–18:00, ежедневно',
      format: 'Розница и опт, доставка по городу и области',
      currency: 'сом',
      country: 'Кыргызстан',
    },
    header: {
      searchPlaceholder: 'Поиск товаров: цемент, арматура, краска...',
      searchPlaceholderMobile: 'Поиск по товарам...',
      searchAria: 'Поиск по каталогу товаров',
      clearSearch: 'Очистить поиск',
      priceModeAria: 'Режим цен',
      retail: 'Розница',
      wholesale: 'Опт',
      cart: 'Корзина',
      cartAria: (count) => `Открыть корзину, товаров: ${count}`,
    },
    hero: {
      kicker: 'г. Балыкчы · Розница и опт · Доставка',
      title: 'Строительные материалы для дома и крупных объектов',
      subtitle:
        'Цемент, металл, сухие смеси, отделка, лакокрасочные материалы и инструмент в наличии на складе в Балыкчы. Оперативная доставка по городу и Иссык-Кульской области.',
      catalogCta: 'Открыть каталог',
      whatsappCta: 'WhatsApp',
      whatsappPrefill: 'Здравствуйте! Подскажите по наличию стройматериалов в «Ормон-Хан».',
      consultantPrompt: 'Нужен расчёт смеси, утеплителя или краски на площадь? ',
      consultantLink: 'Спросите онлайн-консультанта',
      imageAlt: 'Склад и торговый зал магазина строительных материалов Ормон-Хан в г. Балыкчы',
      stats: {
        itemsLabel: 'позиций в 9 категориях',
        formatTitle: 'Розница и опт',
        formatSubtitle: 'сниженные цены для бригад',
        deliveryTitle: 'Доставка',
        deliverySubtitle: 'по г. Балыкчы и области',
        hoursSubtitle: 'ежедневно без выходных',
      },
    },
    catalog: {
      heading: 'Каталог товаров',
      subheading: 'Выберите категорию или воспользуйтесь поиском. Цены указаны в сомах.',
      showAll: (total) => `Показать все категории (${total})`,
      allTab: (total) => `Все (${total})`,
      allCategoryName: 'Весь каталог',
      positionsShort: (count) => `${count} поз.`,
      inStockOnly: 'Только в наличии',
      sortLabel: 'Сортировка:',
      sortPopular: 'По популярности',
      sortPriceAsc: 'Сначала дешевле',
      sortPriceDesc: 'Сначала дороже',
      sortName: 'По алфавиту',
      foundCount: (count) => `Найдено: ${count}`,
      byQuery: 'по запросу',
      reset: 'сбросить',
      wholesaleActiveNotice: 'Включён режим «Опт» — показаны сниженные цены',
      toRetail: 'к рознице',
      showWholesale: 'Показать оптовые цены',
      emptyTitle: 'По вашему запросу товары не найдены',
      emptySubtitle:
        'Попробуйте изменить формулировку или сбросить фильтр категории. Вы также можете уточнить наличие у нашего консультанта.',
      resetFilters: 'Сбросить фильтры',
      inStock: 'В наличии',
      onOrder: 'Под заказ',
      retailLabel: 'Розница',
      wholesaleLabel: 'Опт',
      addToCart: 'В корзину',
      decQtyAria: (name) => `Уменьшить количество: ${name}`,
      incQtyAria: (name) => `Увеличить количество: ${name}`,
      editNoteBefore:
        'Показаны демонстрационные цены в сомах. Ассортимент, розничные и оптовые цены, а также статус наличия легко редактируются в едином файле данных каталога',
      editNoteAfter: '. Точные остатки на складе уточняйте по телефону или в WhatsApp.',
    },
    categories: {
      building: { name: 'Строительные материалы', shortName: 'Стройматериалы' },
      mixes: { name: 'Сухие строительные смеси', shortName: 'Сухие смеси' },
      finishing: { name: 'Отделочные материалы', shortName: 'Отделка' },
      paints: { name: 'Лаки и краски', shortName: 'Лаки и краски' },
      tools: { name: 'Инструменты и крепёж', shortName: 'Инструменты' },
      powertools: { name: 'Электроинструмент', shortName: 'Электроинструмент' },
      plumbing: { name: 'Сантехника и трубы', shortName: 'Сантехника' },
      electrical: { name: 'Электрика и освещение', shortName: 'Электрика' },
      household: { name: 'Хозтовары', shortName: 'Хозтовары' },
    },
    contacts: {
      heading: 'Контакты и доставка',
      subtitle:
        'Отпускаем материалы в розницу и оптом со склада в Балыкчы. Для строительных бригад и крупных объектов действуют индивидуальные оптовые условия.',
      addressLabel: 'Адрес',
      hoursLabel: 'Режим работы',
      hoursValue: 'Ежедневно с 07:30 до 18:00',
      phoneLabel: 'Телефон / WhatsApp',
      formatLabel: 'Формат и доставка',
      formatValue: 'Розница и опт',
      formatDetails:
        'Самовывоз со склада в Балыкчы или доставка грузовым транспортом по городу и Иссык-Кульской области. Стоимость и время доставки уточняются при подтверждении заказа.',
      callBtn: 'Позвонить',
      whatsappBtn: 'Написать в WhatsApp',
      whatsappPrefill: 'Здравствуйте! Хочу уточнить наличие и оптовую цену в магазине «Ормон-Хан».',
      mapTitle: 'Карта проезда: Ормон-Хан, г. Балыкчы, ул. Толомуша Океева, 70',
      mapCaption: 'Карта проезда',
      mapAddressShort: 'Балыкчы, ул. Т. Океева, 70',
      openGoogleMaps: 'Открыть в Google Картах',
    },
    footer: {
      categoriesTitle: 'Категории',
      contactsTitle: 'Контакты',
      hoursLine: 'Ежедневно: 07:30–18:00',
      copyright: (year) => `© ${year} Магазин строительных материалов «Ормон-Хан»`,
    },
    cart: {
      dialogAria: 'Корзина и оформление заказа',
      title: 'Корзина',
      orderTitle: (num) => `Заявка ${num}`,
      positionsCount: (count) => `· ${count} поз.`,
      closeAria: 'Закрыть корзину',
      submittedTitle: 'Заявка сформирована',
      submittedBodyDelivery: (phone) =>
        `Чтобы менеджер оперативно подтвердил наличие на складе и согласовал доставку, отправьте готовое сообщение в WhatsApp на номер ${phone}.`,
      submittedBodyPickup: (phone) =>
        `Чтобы менеджер оперативно подтвердил наличие на складе и согласовал время самовывоза, отправьте готовое сообщение в WhatsApp на номер ${phone}.`,
      whatsappTextLabel: 'Текст заявки для WhatsApp',
      sendWhatsApp: 'Отправить заказ в WhatsApp',
      copyText: 'Скопировать текст заявки',
      copied: 'Скопировано',
      backToCatalog: 'Вернуться в каталог',
      emptyTitle: 'Корзина пока пуста',
      emptySubtitle:
        'Добавляйте нужные материалы из каталога, чтобы рассчитать сумму по розничной или оптовой цене.',
      goToProducts: 'Перейти к товарам',
      calcPricesBy: 'Расчёт по ценам:',
      clearCart: 'Очистить корзину',
      checkoutTitle: 'Оформление заявки',
      deliveryMethodLabel: 'Способ получения',
      deliveryOption: 'Доставка',
      deliveryOptionSub: 'По городу и области',
      pickupOption: 'Самовывоз',
      pickupOptionSub: 'ул. Т. Океева, 70',
      nameLabel: 'Ваше имя *',
      namePlaceholder: 'Например, Азамат',
      phoneLabel: 'Телефон / WhatsApp *',
      addressLabel: 'Адрес доставки *',
      addressPlaceholder: 'г. Балыкчы, улица, дом / село',
      commentLabel: 'Комментарий (необязательно)',
      commentPlaceholder: 'Желаемое время доставки, цвет краски или уточнения...',
      errName: 'Укажите ваше имя.',
      errPhone: 'Укажите корректный номер телефона.',
      errAddress: 'Укажите адрес доставки или выберите «Самовывоз».',
      savingsLabel: 'Экономия по оптовым ценам',
      totalLabel: (mode) => `Итого (${mode === 'wholesale' ? 'опт' : 'розница'}):`,
      paymentNote: 'Оплата при получении или по согласованию с менеджером.',
      submitOrder: 'Оформить заявку',
      orderMsgHeader: (num) => `Заявка №${num} — магазин «Ормон-Хан»`,
      orderMsgMode: (mode) => `Режим цен: ${mode === 'wholesale' ? 'Опт' : 'Розница'}`,
      orderMsgItems: 'Товары:',
      orderMsgTotal: 'Итого',
      orderMsgDelivery: (method, addr) =>
        method === 'delivery'
          ? `Способ получения: Доставка (${addr || 'адрес уточнить'})`
          : 'Способ получения: Самовывоз (г. Балыкчы, ул. Толомуша Океева, 70)',
      orderMsgName: 'Имя',
      orderMsgPhone: 'Телефон',
      orderMsgComment: 'Комментарий',
    },
    chat: {
      widgetAria: 'Чат-бот консультант Ормон-Хан',
      title: 'Консультант «Ормон-Хан»',
      subtitle: 'Подбор и расчёт · RU / KG / EN',
      newDialogTitle: 'Начать новый диалог',
      closeAria: 'Свернуть чат',
      openAria: 'Открыть чат-консультант',
      fabLabel: 'Консультант',
      welcome:
        'Здравствуйте! Я онлайн-консультант магазина «Ормон-Хан» в Балыкчы.\n\nПомогу подобрать стройматериалы и рассчитать нужное количество на вашу площадь. Отвечаю на русском, кыргызском и английском языках.',
      quickTitle: 'Популярные вопросы:',
      quickPrompts: [
        'Рассчитай гипсовую штукатурку на 45 м²',
        'Сколько краски нужно на 30 м² в 2 слоя?',
        'Какой адрес и график работы?',
        '50 м² бөлмөгө канча ламинат керек?',
      ],
      loading: 'Подбираю и считаю...',
      retry: 'Повторить',
      whatsappHelp: 'Написать в WhatsApp',
      whatsappPrefill: 'Здравствуйте! Нужна консультация по стройматериалам.',
      inputPlaceholder: 'Спросите про товар или расчёт...',
      inputAria: 'Сообщение консультанту',
      sendAria: 'Отправить сообщение',
      footerNote: 'Точные остатки и оптовые скидки:',
      fallbackErr: (phone) => `Не удалось получить ответ. Напишите нам в WhatsApp: ${phone}`,
    },
    weather: {
      ariaRegion: 'Погода в городе Балыкчы',
      cityLabel: 'Погода · г. Балыкчы',
      loading: 'Загружаем актуальный прогноз погоды в Балыкчы...',
      unavailable: 'Не удалось загрузить погоду в Балыкчы',
      retry: 'Обновить',
      feelsLike: 'ощущается',
      wind: 'ветер',
      windUnit: 'м/с',
      humidity: 'влажность',
      precipChance: 'осадки',
      today: 'Сегодня',
      tomorrow: 'Завтра',
      dayAfter: 'Послезавтра',
      conditions: {
        CLEAR: 'Ясно',
        PARTLY_CLOUDY: 'Переменная облачность',
        CLOUDY: 'Пасмурно',
        FOG: 'Туман',
        DRIZZLE: 'Морось',
        RAIN: 'Дождь',
        SNOW: 'Снег',
        THUNDERSTORM: 'Гроза',
      },
      advisoryWet: 'Осадки по прогнозу — укрывайте цемент и сухие смеси (рубероид и плёнка в наличии)',
      advisoryCold: 'Учитывайте температуру для фасадных и бетонных работ — зимние добавки и утеплители на складе',
      advisoryWind: 'Ветреная погода — надёжно фиксируйте кровельный профнастил и листовые материалы',
      advisoryGood: 'Благоприятная погода для стройки и доставки материалов по Балыкчы и области',
    },
  },

  ky: {
    meta: {
      title: 'Ормон-Хан — Балыкчыдагы курулуш материалдары (Чекене жана Дүң)',
    },
    store: {
      name: 'Ормон-Хан',
      tagline: 'Курулуш материалдары дүкөнү',
      city: 'Балыкчы ш.',
      address: 'Балыкчы ш., Төлөмүш Океев көч., 70',
      landmark: 'Мамбеталиев көчөсү менен кесилиш',
      landmarkPrefix: 'Багыт',
      fullAddress: 'Балыкчы ш., Төлөмүш Океев көч., 70 (багыт: Мамбеталиев көчөсү менен кесилиш)',
      hours: 'күн сайын саат 07:30дан 18:00ге чейин',
      hoursShort: '07:30–18:00, күн сайын',
      format: 'Чекене жана дүң сатуу, шаар жана облус боюнча жеткирүү',
      currency: 'сом',
      country: 'Кыргызстан',
    },
    header: {
      searchPlaceholder: 'Товар издөө: цемент, арматура, боёк...',
      searchPlaceholderMobile: 'Товарлардан издөө...',
      searchAria: 'Каталогдон товар издөө',
      clearSearch: 'Издөөнү тазалоо',
      priceModeAria: 'Баа режими',
      retail: 'Чекене',
      wholesale: 'Дүң',
      cart: 'Себет',
      cartAria: (count) => `Себетти ачуу, товарлар: ${count}`,
    },
    hero: {
      kicker: 'Балыкчы ш. · Чекене жана дүң · Жеткирүү',
      title: 'Үй жана ири курулуштар үчүн курулуш материалдары',
      subtitle:
        'Цемент, темир, кургак аралашмалар, жасалгалоо, лак-боёктор жана шаймандар Балыкчыдагы кампада бар. Шаар ичинде жана Ысык-Көл облусу боюнча тез жеткирүү.',
      catalogCta: 'Каталогду ачуу',
      whatsappCta: 'WhatsApp',
      whatsappPrefill: 'Саламатсызбы! «Ормон-Хан» дүкөнүндө курулуш материалдары боюнча сурайын дедим эле.',
      consultantPrompt: 'Аянтка жараша аралашма, жылуулагыч же боёк эсептөө керекпи? ',
      consultantLink: 'Онлайн-кеңешчиден сураңыз',
      imageAlt: 'Балыкчы шаарындагы Ормон-Хан курулуш материалдары дүкөнүнүн кампасы жана залы',
      stats: {
        itemsLabel: 'товар 9 категорияда',
        formatTitle: 'Чекене жана дүң',
        formatSubtitle: 'усталар үчүн арзандатуулар',
        deliveryTitle: 'Жеткирүү',
        deliverySubtitle: 'Балыкчы ш. жана облус боюнча',
        hoursSubtitle: 'күн сайын дем алышсыз',
      },
    },
    catalog: {
      heading: 'Товарлардын каталогу',
      subheading: 'Категорияны тандаңыз же издөөнү колдонуңуз. Баалар сом менен көрсөтүлгөн.',
      showAll: (total) => `Бардык категорияларды көрсөтүү (${total})`,
      allTab: (total) => `Баары (${total})`,
      allCategoryName: 'Бардык каталог',
      positionsShort: (count) => `${count} түр`,
      inStockOnly: 'Кампада барлары гана',
      sortLabel: 'Иреттөө:',
      sortPopular: 'Популярдуулук боюнча',
      sortPriceAsc: 'Адегенде арзандары',
      sortPriceDesc: 'Адегенде кымбаттары',
      sortName: 'Алфавит боюнча',
      foundCount: (count) => `Табылды: ${count}`,
      byQuery: 'суроо боюнча',
      reset: 'тазалоо',
      wholesaleActiveNotice: '«Дүң» режими күйгүзүлдү — арзандатылган баалар көрсөтүлдү',
      toRetail: 'чекене баага',
      showWholesale: 'Дүң бааларды көрсөтүү',
      emptyTitle: 'Сурооңуз боюнча товар табылган жок',
      emptySubtitle:
        'Издөө сөзүн өзгөртүп же категория чыпкасын тазалап көрүңүз. Бар-жогун кеңешчиден да тактай аласыз.',
      resetFilters: 'Чыпкаларды тазалоо',
      inStock: 'Кампада бар',
      onOrder: 'Буйрутма менен',
      retailLabel: 'Чекене',
      wholesaleLabel: 'Дүң',
      addToCart: 'Себетке',
      decQtyAria: (name) => `Санын азайтуу: ${name}`,
      incQtyAria: (name) => `Санын көбөйтүү: ${name}`,
      editNoteBefore:
        'Сом менен демонстрациялык баалар көрсөтүлгөн. Ассортимент, чекене/дүң баалар жана кампадагы абалы бирдиктүү каталог файлында оңой өзгөртүлөт',
      editNoteAfter: '. Так калдыктарды телефон же WhatsApp аркылуу тактаңыз.',
    },
    categories: {
      building: { name: 'Курулуш материалдары', shortName: 'Курулуш мат.' },
      mixes: { name: 'Кургак курулуш аралашмалары', shortName: 'Кургак аралашма' },
      finishing: { name: 'Жасалгалоо материалдары', shortName: 'Жасалгалоо' },
      paints: { name: 'Лактар жана боёктор', shortName: 'Лак жана боёк' },
      tools: { name: 'Шаймандар жана бекиткичтер', shortName: 'Шаймандар' },
      powertools: { name: 'Электр шаймандары', shortName: 'Электр шайман' },
      plumbing: { name: 'Сантехника жана түтүктөр', shortName: 'Сантехника' },
      electrical: { name: 'Электр жана жарык', shortName: 'Электр' },
      household: { name: 'Чарба товарлары', shortName: 'Чарба товарлары' },
    },
    contacts: {
      heading: 'Байланыш жана жеткирүү',
      subtitle:
        'Материалдарды Балыкчыдагы кампадан чекене жана дүң баада сатабыз. Курулуш бригадалары жана ири объекттер үчүн жеке дүң шарттар каралган.',
      addressLabel: 'Дарек',
      hoursLabel: 'Иштөө тартиби',
      hoursValue: 'Күн сайын 07:30дан 18:00ге чейин',
      phoneLabel: 'Телефон / WhatsApp',
      formatLabel: 'Формат жана жеткирүү',
      formatValue: 'Чекене жана дүң',
      formatDetails:
        'Балыкчыдагы кампадан өзүңүз алып кетүү же шаар жана Ысык-Көл облусу боюнча жүк унаасы менен жеткирүү. Жеткирүү баасы жана убактысы буйрутманы тастыктоодо такталат.',
      callBtn: 'Чалуу',
      whatsappBtn: 'WhatsApp’ка жазуу',
      whatsappPrefill: 'Саламатсызбы! «Ормон-Хан» дүкөнүндө товардын бар-жогун жана дүң баасын тактайын дедим эле.',
      mapTitle: 'Өтүү картасы: Ормон-Хан, Балыкчы ш., Төлөмүш Океев көч., 70',
      mapCaption: 'Өтүү картасы',
      mapAddressShort: 'Балыкчы, Т. Океев көч., 70',
      openGoogleMaps: 'Google Картадан ачуу',
    },
    footer: {
      categoriesTitle: 'Категориялар',
      contactsTitle: 'Байланыш',
      hoursLine: 'Күн сайын: 07:30–18:00',
      copyright: (year) => `© ${year} «Ормон-Хан» курулуш материалдары дүкөнү`,
    },
    cart: {
      dialogAria: 'Себет жана буйрутма берүү',
      title: 'Себет',
      orderTitle: (num) => `Буйрутма ${num}`,
      positionsCount: (count) => `· ${count} түр`,
      closeAria: 'Себетти жабуу',
      submittedTitle: 'Буйрутма түзүлдү',
      submittedBodyDelivery: (phone) =>
        `Менеджер кампадагы калдыкты тез тастыктап, жеткирүүнү макулдашуусу үчүн даяр билдирүүнү ${phone} номерине WhatsApp аркылуу жөнөтүңүз.`,
      submittedBodyPickup: (phone) =>
        `Менеджер кампадагы калдыкты тез тастыктап, алып кетүү убактысын макулдашуусу үчүн даяр билдирүүнү ${phone} номерине WhatsApp аркылуу жөнөтүңүз.`,
      whatsappTextLabel: 'WhatsApp үчүн буйрутма тексти',
      sendWhatsApp: 'WhatsApp аркылуу жөнөтүү',
      copyText: 'Буйрутма текстин көчүрүү',
      copied: 'Көчүрүлдү',
      backToCatalog: 'Каталогго кайтуу',
      emptyTitle: 'Себет азырынча бош',
      emptySubtitle:
        'Чекене же дүң баа боюнча сумманы эсептөө үчүн каталогдон керектүү материалдарды кошуңуз.',
      goToProducts: 'Товарларга өтүү',
      calcPricesBy: 'Баа эсеби:',
      clearCart: 'Себетти тазалоо',
      checkoutTitle: 'Буйрутманы тариздөө',
      deliveryMethodLabel: 'Алуу ыкмасы',
      deliveryOption: 'Жеткирүү',
      deliveryOptionSub: 'Шаар жана облус боюнча',
      pickupOption: 'Өзү алып кетүү',
      pickupOptionSub: 'Т. Океев көч., 70',
      nameLabel: 'Атыңыз *',
      namePlaceholder: 'Мисалы, Азамат',
      phoneLabel: 'Телефон / WhatsApp *',
      addressLabel: 'Жеткирүү дареги *',
      addressPlaceholder: 'Балыкчы ш., көчө, үй / айыл',
      commentLabel: 'Комментарий (милдеттүү эмес)',
      commentPlaceholder: 'Ыңгайлуу жеткирүү убактысы, боёктун түсү же кошумча маалымат...',
      errName: 'Атыңызды жазыңыз.',
      errPhone: 'Туура телефон номерин жазыңыз.',
      errAddress: 'Жеткирүү дарегин жазыңыз же «Өзү алып кетүү» ыкмасын тандаңыз.',
      savingsLabel: 'Дүң баа боюнча үнөмдөө',
      totalLabel: (mode) => `Жалпы (${mode === 'wholesale' ? 'дүң' : 'чекене'}):`,
      paymentNote: 'Төлөм алганда же менеджер менен макулдашуу боюнча жүргүзүлөт.',
      submitOrder: 'Буйрутма берүү',
      orderMsgHeader: (num) => `Буйрутма №${num} — «Ормон-Хан» дүкөнү`,
      orderMsgMode: (mode) => `Баа режими: ${mode === 'wholesale' ? 'Дүң' : 'Чекене'}`,
      orderMsgItems: 'Товарлар:',
      orderMsgTotal: 'Жалпы',
      orderMsgDelivery: (method, addr) =>
        method === 'delivery'
          ? `Алуу ыкмасы: Жеткирүү (${addr || 'даректи тактоо'})`
          : 'Алуу ыкмасы: Өзү алып кетүү (Балыкчы ш., Төлөмүш Океев көч., 70)',
      orderMsgName: 'Аты',
      orderMsgPhone: 'Телефон',
      orderMsgComment: 'Комментарий',
    },
    chat: {
      widgetAria: 'Ормон-Хан онлайн-кеңешчиси',
      title: 'Кеңешчи «Ормон-Хан»',
      subtitle: 'Тандоо жана эсептөө · RU / KG / EN',
      newDialogTitle: 'Жаңы маек баштоо',
      closeAria: 'Чатты жыйноо',
      openAria: 'Онлайн-кеңешчини ачуу',
      fabLabel: 'Кеңешчи',
      welcome:
        'Саламатсызбы! Мен Балыкчыдагы «Ормон-Хан» курулуш дүкөнүнүн онлайн-кеңешчисимин.\n\nАянтыңызга жараша курулуш материалдарын тандап, керектүү көлөмүн эсептеп берем. Кыргыз, орус жана англис тилдеринде жооп берем.',
      quickTitle: 'Көп берилүүчү суроолор:',
      quickPrompts: [
        '45 м² дубалга канча гипс шыбагы кетет?',
        '30 м² жерге 2 кат боёкко канча литр керек?',
        'Дүкөндүн дареги жана иштөө убактысы кандай?',
        '50 м² бөлмөгө канча ламинат керек?',
      ],
      loading: 'Тандап жана эсептеп жатам...',
      retry: 'Кайталоо',
      whatsappHelp: 'WhatsApp’ка жазуу',
      whatsappPrefill: 'Саламатсызбы! Курулуш материалдары боюнча кеңеш керек эле.',
      inputPlaceholder: 'Товар же эсептөө тууралуу сураңыз...',
      inputAria: 'Кеңешчиге билдирүү',
      sendAria: 'Билдирүү жөнөтүү',
      footerNote: 'Так калдыктар жана дүң арзандатуулар:',
      fallbackErr: (phone) => `Жооп алууга мүмкүн болбоду. WhatsApp’ка жазыңыз: ${phone}`,
    },
    weather: {
      ariaRegion: 'Балыкчы шаарындагы аба ырайы',
      cityLabel: 'Аба ырайы · Балыкчы ш.',
      loading: 'Балыкчы шаарындагы аба ырайы жүктөлүүдө...',
      unavailable: 'Балыкчыдагы аба ырайын жүктөө мүмкүн болбоду',
      retry: 'Жаңыртуу',
      feelsLike: 'сезилиши',
      wind: 'шамал',
      windUnit: 'м/с',
      humidity: 'нымдуулук',
      precipChance: 'жаан-чачын',
      today: 'Бүгүн',
      tomorrow: 'Эртең',
      dayAfter: 'Бүрсүгүнү',
      conditions: {
        CLEAR: 'Ачык',
        PARTLY_CLOUDY: 'Ала булуттуу',
        CLOUDY: 'Булуттуу',
        FOG: 'Туман',
        DRIZZLE: 'Майда жамгыр',
        RAIN: 'Жамгыр',
        SNOW: 'Кар',
        THUNDERSTORM: 'Чагылган',
      },
      advisoryWet: 'Жаан-чачын күтүлөт — цементти жана кургак аралашмаларды жаап сактаңыз (рубероид кампада бар)',
      advisoryCold: 'Сырткы иштерде абанын температурасын эске алыңыз — жылуулагычтар кампада бар',
      advisoryWind: 'Шамалдуу аба ырайы — профнастилди жана такта материалдарды бекем бекитиңиз',
      advisoryGood: 'Балыкчы жана облус боюнча курулуш жана жеткирүү үчүн ыңгайлуу аба ырайы',
    },
  },

  en: {
    meta: {
      title: 'Ormon-Khan — Building Materials in Balykchy | Retail, Wholesale, Delivery',
    },
    store: {
      name: 'Ormon-Khan',
      tagline: 'Building Materials Store',
      city: 'Balykchy',
      address: 'Balykchy, 70 Tolomush Okeev St.',
      landmark: 'intersection with Mambetaliev St.',
      landmarkPrefix: 'Landmark',
      fullAddress: 'Balykchy, 70 Tolomush Okeev St. (landmark: Mambetaliev St. intersection)',
      hours: 'daily from 07:30 to 18:00',
      hoursShort: '07:30–18:00, daily',
      format: 'Retail & wholesale, delivery across city & region',
      currency: 'KGS',
      country: 'Kyrgyzstan',
    },
    header: {
      searchPlaceholder: 'Search products: cement, rebar, paint...',
      searchPlaceholderMobile: 'Search products...',
      searchAria: 'Search product catalog',
      clearSearch: 'Clear search',
      priceModeAria: 'Price mode',
      retail: 'Retail',
      wholesale: 'Wholesale',
      cart: 'Cart',
      cartAria: (count) => `Open cart, items: ${count}`,
    },
    hero: {
      kicker: 'Balykchy · Retail & Wholesale · Delivery',
      title: 'Building materials for homes and large-scale projects',
      subtitle:
        'Cement, structural steel, dry mixes, interior finishes, paints, and tools in stock at our Balykchy warehouse. Fast delivery across the city and Issyk-Kul region.',
      catalogCta: 'Browse catalog',
      whatsappCta: 'WhatsApp',
      whatsappPrefill: 'Hello! I would like to check building material availability at Ormon-Khan.',
      consultantPrompt: 'Need an estimate for mortar, insulation, or paint by area? ',
      consultantLink: 'Ask our online consultant',
      imageAlt: 'Warehouse and showroom of Ormon-Khan building materials store in Balykchy',
      stats: {
        itemsLabel: 'items across 9 categories',
        formatTitle: 'Retail & Wholesale',
        formatSubtitle: 'discounted rates for crews',
        deliveryTitle: 'Delivery',
        deliverySubtitle: 'Balykchy & Issyk-Kul region',
        hoursSubtitle: 'open 7 days a week',
      },
    },
    catalog: {
      heading: 'Product Catalog',
      subheading: 'Select a category or use search. Prices are listed in Kyrgyz soms (KGS).',
      showAll: (total) => `Show all categories (${total})`,
      allTab: (total) => `All (${total})`,
      allCategoryName: 'Full Catalog',
      positionsShort: (count) => `${count} items`,
      inStockOnly: 'In stock only',
      sortLabel: 'Sort by:',
      sortPopular: 'Most popular',
      sortPriceAsc: 'Price: low to high',
      sortPriceDesc: 'Price: high to low',
      sortName: 'Alphabetical',
      foundCount: (count) => `Found: ${count}`,
      byQuery: 'for',
      reset: 'reset',
      wholesaleActiveNotice: 'Wholesale mode active — showing discounted prices',
      toRetail: 'switch to retail',
      showWholesale: 'Show wholesale prices',
      emptyTitle: 'No products match your search',
      emptySubtitle:
        'Try adjusting your search query or clearing the category filter. You can also check availability with our consultant.',
      resetFilters: 'Reset filters',
      inStock: 'In stock',
      onOrder: 'On order',
      retailLabel: 'Retail',
      wholesaleLabel: 'Wholesale',
      addToCart: 'Add to cart',
      decQtyAria: (name) => `Decrease quantity: ${name}`,
      incQtyAria: (name) => `Increase quantity: ${name}`,
      editNoteBefore:
        'Demo prices are shown in KGS. Product assortment, retail/wholesale prices, and stock status can be easily edited in the catalog data file',
      editNoteAfter: '. Confirm exact warehouse stock by phone or WhatsApp.',
    },
    categories: {
      building: { name: 'Building Materials', shortName: 'Building Mat.' },
      mixes: { name: 'Dry Construction Mixes', shortName: 'Dry Mixes' },
      finishing: { name: 'Finishing Materials', shortName: 'Finishing' },
      paints: { name: 'Paints & Coatings', shortName: 'Paints' },
      tools: { name: 'Hand Tools & Fasteners', shortName: 'Tools' },
      powertools: { name: 'Power Tools', shortName: 'Power Tools' },
      plumbing: { name: 'Plumbing & Pipes', shortName: 'Plumbing' },
      electrical: { name: 'Electrical & Lighting', shortName: 'Electrical' },
      household: { name: 'Household Goods', shortName: 'Household' },
    },
    contacts: {
      heading: 'Contacts & Delivery',
      subtitle:
        'We supply both retail and wholesale orders from our Balykchy warehouse. Custom wholesale pricing is available for contractors and large construction sites.',
      addressLabel: 'Address',
      hoursLabel: 'Working hours',
      hoursValue: 'Daily from 07:30 to 18:00',
      phoneLabel: 'Phone / WhatsApp',
      formatLabel: 'Sales & Delivery',
      formatValue: 'Retail & Wholesale',
      formatDetails:
        'Warehouse pickup in Balykchy or freight delivery across the city and Issyk-Kul region. Delivery cost and schedule are confirmed with your order.',
      callBtn: 'Call Us',
      whatsappBtn: 'Message on WhatsApp',
      whatsappPrefill: 'Hello! I would like to inquire about stock and wholesale pricing at Ormon-Khan.',
      mapTitle: 'Location map: Ormon-Khan, Balykchy, 70 Tolomush Okeev St.',
      mapCaption: 'Location map',
      mapAddressShort: 'Balykchy, 70 T. Okeev St.',
      openGoogleMaps: 'Open in Google Maps',
    },
    footer: {
      categoriesTitle: 'Categories',
      contactsTitle: 'Contacts',
      hoursLine: 'Daily: 07:30–18:00',
      copyright: (year) => `© ${year} Ormon-Khan Building Materials Store`,
    },
    cart: {
      dialogAria: 'Cart and checkout',
      title: 'Cart',
      orderTitle: (num) => `Order ${num}`,
      positionsCount: (count) => `· ${count} items`,
      closeAria: 'Close cart',
      submittedTitle: 'Order Request Ready',
      submittedBodyDelivery: (phone) =>
        `To confirm warehouse stock and arrange delivery, send the prepared order message via WhatsApp to ${phone}.`,
      submittedBodyPickup: (phone) =>
        `To confirm warehouse stock and arrange pickup time, send the prepared order message via WhatsApp to ${phone}.`,
      whatsappTextLabel: 'WhatsApp order message',
      sendWhatsApp: 'Send Order via WhatsApp',
      copyText: 'Copy order text',
      copied: 'Copied',
      backToCatalog: 'Back to catalog',
      emptyTitle: 'Your cart is empty',
      emptySubtitle:
        'Add materials from the catalog to calculate your total at retail or wholesale rates.',
      goToProducts: 'Browse products',
      calcPricesBy: 'Price tier:',
      clearCart: 'Clear cart',
      checkoutTitle: 'Checkout Details',
      deliveryMethodLabel: 'Fulfillment method',
      deliveryOption: 'Delivery',
      deliveryOptionSub: 'City & region',
      pickupOption: 'Pickup',
      pickupOptionSub: '70 T. Okeev St.',
      nameLabel: 'Your name *',
      namePlaceholder: 'e.g. Azamat',
      phoneLabel: 'Phone / WhatsApp *',
      addressLabel: 'Delivery address *',
      addressPlaceholder: 'Balykchy, street, building / village',
      commentLabel: 'Comment (optional)',
      commentPlaceholder: 'Preferred delivery time, paint color, or notes...',
      errName: 'Please enter your name.',
      errPhone: 'Please enter a valid phone number.',
      errAddress: 'Please enter a delivery address or choose Pickup.',
      savingsLabel: 'Wholesale savings',
      totalLabel: (mode) => `Total (${mode === 'wholesale' ? 'wholesale' : 'retail'}):`,
      paymentNote: 'Payment on delivery/pickup or by arrangement with our manager.',
      submitOrder: 'Create Order Request',
      orderMsgHeader: (num) => `Order #${num} — Ormon-Khan Store`,
      orderMsgMode: (mode) => `Price tier: ${mode === 'wholesale' ? 'Wholesale' : 'Retail'}`,
      orderMsgItems: 'Items:',
      orderMsgTotal: 'Total',
      orderMsgDelivery: (method, addr) =>
        method === 'delivery'
          ? `Fulfillment: Delivery (${addr || 'address to confirm'})`
          : 'Fulfillment: Store Pickup (Balykchy, 70 Tolomush Okeev St.)',
      orderMsgName: 'Name',
      orderMsgPhone: 'Phone',
      orderMsgComment: 'Comment',
    },
    chat: {
      widgetAria: 'Ormon-Khan Consultant Chatbot',
      title: 'Ormon-Khan Consultant',
      subtitle: 'Advice & Estimates · RU / KG / EN',
      newDialogTitle: 'Start new conversation',
      closeAria: 'Minimize chat',
      openAria: 'Open consultant chat',
      fabLabel: 'Consultant',
      welcome:
        'Hello! I am the online consultant for the Ormon-Khan building materials store in Balykchy.\n\nI can help you choose materials and calculate quantities for your project area. Ask me in English, Russian, or Kyrgyz.',
      quickTitle: 'Quick questions:',
      quickPrompts: [
        'Calculate gypsum plaster for 45 m²',
        'How much paint is needed for 30 m² (2 coats)?',
        'What is your address and working hours?',
        'Estimate laminate flooring for a 50 m² room',
      ],
      loading: 'Calculating and checking...',
      retry: 'Retry',
      whatsappHelp: 'Message on WhatsApp',
      whatsappPrefill: 'Hello! I need a consultation on building materials.',
      inputPlaceholder: 'Ask about products or estimates...',
      inputAria: 'Message to consultant',
      sendAria: 'Send message',
      footerNote: 'Exact stock & wholesale discounts:',
      fallbackErr: (phone) => `Could not get a response. Please message us on WhatsApp: ${phone}`,
    },
    weather: {
      ariaRegion: 'Weather in Balykchy',
      cityLabel: 'Weather · Balykchy',
      loading: 'Loading live weather forecast for Balykchy...',
      unavailable: 'Unable to load Balykchy weather right now',
      retry: 'Retry',
      feelsLike: 'feels like',
      wind: 'wind',
      windUnit: 'km/h',
      humidity: 'humidity',
      precipChance: 'precip.',
      today: 'Today',
      tomorrow: 'Tomorrow',
      dayAfter: 'Day after',
      conditions: {
        CLEAR: 'Clear sky',
        PARTLY_CLOUDY: 'Partly cloudy',
        CLOUDY: 'Overcast',
        FOG: 'Fog',
        DRIZZLE: 'Drizzle',
        RAIN: 'Rain',
        SNOW: 'Snow',
        THUNDERSTORM: 'Thunderstorm',
      },
      advisoryWet: 'Precipitation expected — keep cement and dry mixes covered (tarps & roofing felt in stock)',
      advisoryCold: 'Mind outdoor curing temperatures — insulation and cold-weather building supplies in stock',
      advisoryWind: 'Breezy conditions — secure roofing sheets and panel deliveries tightly',
      advisoryGood: 'Good weather for outdoor construction and deliveries across Balykchy & region',
    },
  },
};
