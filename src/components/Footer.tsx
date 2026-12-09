import { CATEGORIES, type CategoryId } from '../data/catalog';
import { STORE_INFO, buildWhatsAppUrl } from '../data/store';

interface FooterProps {
  onSelectCategory: (cat: CategoryId) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  return (
    <footer className="bg-[#1E2022] text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#E85D04] font-display text-sm font-extrabold text-white">
                ОХ
              </span>
              <span className="font-display text-lg font-extrabold text-white">
                {STORE_INFO.name}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-zinc-400">
              {STORE_INFO.tagline} в {STORE_INFO.city}. {STORE_INFO.format}.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-white">Категории</p>
            <ul className="mt-3 space-y-2 text-xs">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#catalog"
                    onClick={() => onSelectCategory(cat.id)}
                    className="transition-colors hover:text-white"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-white">Контакты</p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>{STORE_INFO.fullAddress}</li>
              <li>Ежедневно: 08:30–19:00</li>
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
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 pt-6 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Магазин строительных материалов «{STORE_INFO.name}»</p>
          <p>{STORE_INFO.city}, Кыргызстан</p>
        </div>
      </div>
    </footer>
  );
}
