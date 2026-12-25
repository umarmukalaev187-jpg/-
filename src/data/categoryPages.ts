import { CATALOG_PRODUCTS, type CategoryId } from './catalog.ts';

export interface CategoryPage {
  id: CategoryId;
  slug: string;
  h1: string;
  title: string;
  description: string;
  intro: string;
}

const TITLE_SUFFIX = ' | Ормон-Хан';
const DESCRIPTION_SUFFIX = ' Розница и опт. Тел. +996 700 200 987.';

export const CATEGORY_PAGES: CategoryPage[] = [
  {
    id: 'building',
    slug: 'stroymaterialy',
    h1: 'Стройматериалы в Балыкчы',
    title: `Стройматериалы в Балыкчы: гипсокартон, утеплитель, OSB${TITLE_SUFFIX}`,
    description: `Гипсокартон Knauf, профили, утеплитель, пенополистирол, фанера, OSB и доска в Балыкчы.${DESCRIPTION_SUFFIX}`,
    intro:
      'Гипсокартон и профили, утеплители, фанера, OSB, ДСП, доска и брус. Продаём в розницу и оптом, доставляем по Балыкчы и Иссык-Кульской области.',
  },
  {
    id: 'mixes',
    slug: 'suhie-smesi',
    h1: 'Цемент и сухие строительные смеси в Балыкчы',
    title: `Цемент и сухие смеси в Балыкчы: штукатурка, плиточный клей${TITLE_SUFFIX}`,
    description: `Цемент, штукатурка, шпаклёвка, плиточный клей и наливной пол в Балыкчы: Knauf, Verolit, Flux, Alinex.${DESCRIPTION_SUFFIX}`,
    intro:
      'Цемент, штукатурка, шпаклёвка, плиточный клей, наливной пол и затирка: Knauf, Verolit, Flux, Alinex, «Крепость». Добавьте товар в корзину и отправьте заказ в WhatsApp: цену подскажет менеджер.',
  },
  {
    id: 'finishing',
    slug: 'otdelochnye-materialy',
    h1: 'Отделочные материалы в Балыкчы',
    title: `Ламинат, линолеум, панели ПВХ в Балыкчы${TITLE_SUFFIX}`,
    description: `Ламинат, линолеум, панели ПВХ, плинтусы, подложка и плёночный тёплый пол в Балыкчы.${DESCRIPTION_SUFFIX}`,
    intro:
      'Ламинат и подложка, линолеум, панели ПВХ, плинтусы и пороги, плёночный тёплый пол. Декоры и размеры уточняйте в магазине или в WhatsApp.',
  },
  {
    id: 'paints',
    slug: 'kraski-i-laki',
    h1: 'Краски, лаки и грунтовки в Балыкчы',
    title: `Краски и лаки в Балыкчы: эмаль, грунтовка, пена${TITLE_SUFFIX}`,
    description: `Водоэмульсионная и фасадная краска, эмаль ПФ-115, грунтовка, лак, монтажная пена и герметик в Балыкчы.${DESCRIPTION_SUFFIX}`,
    intro:
      'Интерьерные и фасадные краски, эмали, грунтовки, лаки, монтажная пена, герметики и растворители. Поможем выбрать состав для стен, металла и дерева.',
  },
  {
    id: 'tools',
    slug: 'instrumenty',
    h1: 'Инструменты и крепёж в Балыкчы',
    title: `Инструменты и крепёж в Балыкчы: саморезы, свёрла, диски${TITLE_SUFFIX}`,
    description: `Ручной инструмент, свёрла, буры, отрезные диски, саморезы, гвозди, дюбели и спецодежда в Балыкчы.${DESCRIPTION_SUFFIX}`,
    intro:
      'Ручной и малярный инструмент, свёрла, буры и диски, саморезы, гвозди, дюбели и анкеры, перчатки и спецодежда.',
  },
  {
    id: 'powertools',
    slug: 'elektroinstrument',
    h1: 'Электроинструмент в Балыкчы',
    title: `Электроинструмент в Балыкчы: перфоратор, болгарка, дрель${TITLE_SUFFIX}`,
    description: `Шуруповёрты, дрели, перфораторы, болгарки, пилы, лобзики и сварочные аппараты в Балыкчы.${DESCRIPTION_SUFFIX}`,
    intro:
      'Шуруповёрты, дрели, перфораторы, болгарки, пилы, лобзики, шлифмашины и сварочные инверторы для дома и стройки.',
  },
  {
    id: 'plumbing',
    slug: 'santehnika',
    h1: 'Сантехника и трубы в Балыкчы',
    title: `Сантехника в Балыкчы: трубы, смесители, водонагреватели${TITLE_SUFFIX}`,
    description: `Полипропиленовые и канализационные трубы, фитинги, краны, смесители, унитазы и водонагреватели в Балыкчы.${DESCRIPTION_SUFFIX}`,
    intro:
      'Трубы и фитинги, краны, смесители, унитазы, раковины, мойки и водонагреватели. Напишите в WhatsApp, что нужно подключить, и мы подберём детали.',
  },
  {
    id: 'electrical',
    slug: 'elektrika',
    h1: 'Электрика и освещение в Балыкчы',
    title: `Электрика в Балыкчы: кабель, розетки, автоматы, лампы${TITLE_SUFFIX}`,
    description: `Кабель и провод, розетки, выключатели, автоматы, щитки, LED-лампы и прожекторы в Балыкчы.${DESCRIPTION_SUFFIX}`,
    intro:
      'Кабель и провод, розетки и выключатели, автоматы и щитки, удлинители, светодиодные лампы, прожекторы и светильники.',
  },
  {
    id: 'household',
    slug: 'hoztovary',
    h1: 'Хозтовары в Балыкчы',
    title: `Хозтовары в Балыкчы: обогреватели, посуда, уборка${TITLE_SUFFIX}`,
    description: `Вёдра, тазы, контейнеры, всё для уборки, посуда, обогреватели и товары для дома в Балыкчы.${DESCRIPTION_SUFFIX}`,
    intro:
      'Вёдра, тазы и контейнеры, товары для уборки, посуда, обогреватели и мелкая техника для дома.',
  },
];

const PAGE_BY_ID = new Map<CategoryId, CategoryPage>(
  CATEGORY_PAGES.map((page) => [page.id, page])
);

const PAGE_BY_SLUG = new Map<string, CategoryPage>(
  CATEGORY_PAGES.map((page) => [page.slug, page])
);

export function categoryPath(id: CategoryId | 'all'): string {
  if (id === 'all') return '/';
  const page = PAGE_BY_ID.get(id);
  return page ? `/catalog/${page.slug}` : '/';
}

export function categoryFromPath(pathname: string): CategoryId | 'all' {
  const normalized = pathname.replace(/\/+$/, '');
  const match = normalized.match(/^\/catalog\/([^/]+)$/);
  if (!match) return 'all';
  const page = PAGE_BY_SLUG.get(match[1]);
  return page ? page.id : 'all';
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderCategoryHtml(
  template: string,
  page: CategoryPage,
  origin: string
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const pageUrl = `${cleanOrigin}${categoryPath(page.id)}`;
  const safeUrl = escapeHtml(pageUrl);
  const safeTitle = escapeHtml(page.title);
  const safeDescription = escapeHtml(page.description);
  const safeH1 = escapeHtml(page.h1);
  const safeIntro = escapeHtml(page.intro);

  const productsHtml = CATALOG_PRODUCTS.filter((p) => p.category === page.id)
    .map((p) => `<li><strong>${escapeHtml(p.name)}</strong> — ${escapeHtml(p.spec)}</li>`)
    .join('\n          ');

  const navLinksHtml = [
    `<a href="/">Главная</a>`,
    ...CATEGORY_PAGES.map(
      (cp) =>
        `<a href="${escapeHtml(categoryPath(cp.id))}">${escapeHtml(cp.h1)}</a>`
    ),
  ].join('\n          ');

  const fallbackBody = `<div id="root">
      <main>
        <h1>${safeH1}</h1>
        <p>${safeIntro}</p>
        <ul>
          ${productsHtml}
        </ul>
        <nav>
          ${navLinksHtml}
        </nav>
      </main>
    </div>`;

  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${safeTitle}</title>`);

  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    () => `<meta name="description" content="${safeDescription}" />`
  );

  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    () => `<meta property="og:title" content="${safeTitle}" />`
  );

  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    () => `<meta property="og:description" content="${safeDescription}" />`
  );

  html = html.replace(
    '</head>',
    () =>
      `  <link rel="canonical" href="${safeUrl}" />\n    <meta property="og:url" content="${safeUrl}" />\n  </head>`
  );

  html = html.replace(/<div id="root"><\/div>/, () => fallbackBody);

  return html;
}

export function renderSitemap(origin: string, lastmod: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const safeLastmod = escapeHtml(lastmod);

  const entries = [
    { loc: `${cleanOrigin}/`, priority: '1.0' },
    ...CATEGORY_PAGES.map((page) => ({
      loc: `${cleanOrigin}${categoryPath(page.id)}`,
      priority: '0.8',
    })),
  ];

  const urlsXml = entries
    .map(
      (entry) =>
        `  <url>\n    <loc>${escapeHtml(entry.loc)}</loc>\n    <lastmod>${safeLastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;
}
