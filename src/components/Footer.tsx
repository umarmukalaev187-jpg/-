import { CATEGORIES, type CategoryId } from '../data/catalog';
import { categoryPath } from '../data/categoryPages';
import { STORE_INFO, buildWhatsAppUrl } from '../data/store';
import { TRANSLATIONS, type Language } from '../i18n/translations';

const COOKIE_NOTICE: Record<Language, string> = {
  ru: 'Сайт использует cookie и Google Аналитику, чтобы считать посещения.',
  ky: 'Сайт баруу санын эсептөө үчүн cookie жана Google Analytics колдонот.',
  en: 'This site uses cookies and Google Analytics to count visits.',
};

const WEATHER_CREDIT: Record<Language, string> = {
  ru: 'Данные о погоде',
  ky: 'Аба ырайы маалыматтары',
  en: 'Weather data',
};

interface FooterProps {
  lang: Language;
  onSelectCategory: (cat: CategoryId) => void;
}

export function Footer({ lang, onSelectCategory }: FooterProps) {
  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-[#1E2022] text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#E85D04] font-display text-sm font-extrabold text-white">
                {lang === 'en' ? 'OK' : 'ОХ'}
              </span>
              <span className="font-display text-lg font-extrabold text-white">
                {t.store.name}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-zinc-400">
              {t.store.tagline} ({t.store.city}). {t.store.format}.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-white">{t.footer.categoriesTitle}</p>
            <ul className="mt-3 space-y-2 text-xs">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={categoryPath(cat.id)}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                        return;
                      }
                      e.preventDefault();
                      onSelectCategory(cat.id);
                    }}
                    className="transition-colors hover:text-white"
                  >
                    {t.categories[cat.id].name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-white">{t.footer.contactsTitle}</p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>{t.store.fullAddress}</li>
              <li>{t.footer.hoursLine}</li>
              <li>
                <a
                  href={STORE_INFO.phoneHref}
                  className="font-mono text-white transition-colors hover:text-[#E85D04]"
                >
                  {STORE_INFO.phoneDisplay}
                </a>{' '}
                ·{' '}
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E85D04] hover:underline"
                >
                  WhatsApp
                </a>{' '}
                ·{' '}
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E85D04] hover:underline"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 pt-6 text-xs text-zinc-500">
          <p>{t.footer.copyright(new Date().getFullYear())}</p>
          <p>
            {t.store.city}, {t.store.country}
          </p>
          <p className="w-full text-zinc-400">{COOKIE_NOTICE[lang]}</p>
          <p className="w-full text-zinc-400">{WEATHER_CREDIT[lang]}: Open-Meteo, MET Norway (CC BY 4.0)</p>
        </div>
      </div>
    </footer>
  );
}
