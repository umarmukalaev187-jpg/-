import { useCallback, useEffect, useState } from 'react';
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Droplets,
  Moon,
  RefreshCw,
  Snowflake,
  Sun,
  Wind,
} from 'lucide-react';
import { TRANSLATIONS, type Language } from '../i18n/translations';

export type WeatherConditionCode =
  | 'CLEAR'
  | 'PARTLY_CLOUDY'
  | 'CLOUDY'
  | 'FOG'
  | 'DRIZZLE'
  | 'RAIN'
  | 'SNOW'
  | 'THUNDERSTORM';

interface WeatherForecastDay {
  date: string;
  minTempC: number | null;
  maxTempC: number | null;
  conditionType: WeatherConditionCode;
  precipProbability: number | null;
}

interface WeatherResponse {
  city: string;
  updatedAt: string;
  isDaytime: boolean;
  temperatureC: number | null;
  feelsLikeC: number | null;
  humidity: number | null;
  windKmh: number | null;
  precipProbability: number | null;
  conditionType: WeatherConditionCode;
  forecast: WeatherForecastDay[];
}

interface WeatherTickerProps {
  lang: Language;
}

function formatTemp(value: number | null, lang: Language): string {
  if (value === null) return '—';
  if (value > 0 && lang !== 'en') return `+${value}°C`;
  return `${value}°C`;
}

function formatRange(min: number | null, max: number | null, lang: Language): string {
  if (min === null && max === null) return '—';
  const minStr = min === null ? '—' : min > 0 && lang !== 'en' ? `+${min}°` : `${min}°`;
  const maxStr = max === null ? '—' : max > 0 && lang !== 'en' ? `+${max}°` : `${max}°`;
  return `${minStr}…${maxStr}`;
}

function ConditionIcon({
  code,
  isDaytime = true,
  className = 'h-3.5 w-3.5 text-[#E85D04]',
}: {
  code: WeatherConditionCode;
  isDaytime?: boolean;
  className?: string;
}) {
  switch (code) {
    case 'CLEAR':
      return isDaytime ? (
        <Sun className={className} aria-hidden="true" />
      ) : (
        <Moon className={className} aria-hidden="true" />
      );
    case 'PARTLY_CLOUDY':
      return <CloudSun className={className} aria-hidden="true" />;
    case 'CLOUDY':
      return <Cloud className={className} aria-hidden="true" />;
    case 'FOG':
      return <CloudFog className={className} aria-hidden="true" />;
    case 'DRIZZLE':
      return <CloudDrizzle className={className} aria-hidden="true" />;
    case 'RAIN':
      return <CloudRain className={className} aria-hidden="true" />;
    case 'SNOW':
      return <Snowflake className={className} aria-hidden="true" />;
    case 'THUNDERSTORM':
      return <CloudLightning className={className} aria-hidden="true" />;
  }
}

export function WeatherTicker({ lang }: WeatherTickerProps) {
  const t = TRANSLATIONS[lang];
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const loadWeather = useCallback(async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const res = await fetch('/api/weather');
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as WeatherResponse;
      setWeather(data);
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadWeather();
    const timer = window.setInterval(() => {
      void loadWeather();
    }, 15 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, [loadWeather]);

  if (isLoading && !weather) {
    return (
      <div
        role="region"
        aria-label={t.weather.ariaRegion}
        className="border-b border-zinc-800/80 bg-[#232629] text-zinc-300"
      >
        <div className="mx-auto flex h-9 max-w-7xl items-center gap-2 px-4 text-xs sm:px-6 lg:px-8">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E85D04]" aria-hidden="true" />
          <span className="truncate text-zinc-400">{t.weather.loading}</span>
        </div>
      </div>
    );
  }

  if (hasError || !weather) {
    return (
      <div
        role="region"
        aria-label={t.weather.ariaRegion}
        className="border-b border-zinc-800/80 bg-[#232629] text-zinc-300"
      >
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-3 px-4 text-xs sm:px-6 lg:px-8">
          <span className="truncate text-zinc-400">{t.weather.unavailable}</span>
          <button
            type="button"
            onClick={() => void loadWeather()}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 font-medium text-[#E85D04] hover:text-[#ff7b29]"
          >
            <RefreshCw className="h-3 w-3" aria-hidden="true" />
            <span>{t.weather.retry}</span>
          </button>
        </div>
      </div>
    );
  }

  const conditionText =
    t.weather.conditions[weather.conditionType] ?? t.weather.conditions.PARTLY_CLOUDY;

  const windDisplay =
    weather.windKmh === null
      ? '—'
      : lang === 'en'
        ? `${weather.windKmh} ${t.weather.windUnit}`
        : `${Math.max(1, Math.round(weather.windKmh / 3.6))} ${t.weather.windUnit}`;

  const isWet =
    weather.conditionType === 'RAIN' ||
    weather.conditionType === 'DRIZZLE' ||
    weather.conditionType === 'SNOW' ||
    weather.conditionType === 'THUNDERSTORM' ||
    (weather.precipProbability !== null && weather.precipProbability >= 50);

  const isCold = weather.temperatureC !== null && weather.temperatureC <= 3;
  const isWindy = weather.windKmh !== null && weather.windKmh >= 28;

  const advisory = isWet
    ? t.weather.advisoryWet
    : isCold
      ? t.weather.advisoryCold
      : isWindy
        ? t.weather.advisoryWind
        : t.weather.advisoryGood;

  const dayLabels = [t.weather.today, t.weather.tomorrow, t.weather.dayAfter];

  const renderTrackItems = () => (
    <div className="flex shrink-0 items-center gap-5 pr-5 text-xs whitespace-nowrap tabular-nums">
      <span className="inline-flex items-center gap-2 font-semibold text-white">
        <span className="h-1.5 w-1.5 rounded-full bg-[#E85D04]" aria-hidden="true" />
        <span>{t.weather.cityLabel}</span>
      </span>

      <span className="inline-flex items-center gap-1.5 font-semibold text-white">
        <ConditionIcon code={weather.conditionType} isDaytime={weather.isDaytime} />
        <span className="font-mono text-[#ff8b42]">
          {formatTemp(weather.temperatureC, lang)}
        </span>
        <span className="text-zinc-300">{conditionText}</span>
      </span>

      <span className="text-zinc-600" aria-hidden="true">·</span>

      <span className="text-zinc-400">
        {t.weather.feelsLike}{' '}
        <strong className="font-medium text-zinc-200">
          {formatTemp(weather.feelsLikeC, lang)}
        </strong>
      </span>

      <span className="text-zinc-600" aria-hidden="true">·</span>

      <span className="inline-flex items-center gap-1.5 text-zinc-400">
        <Wind className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
        <span>
          {t.weather.wind}:{' '}
          <strong className="font-medium text-zinc-200">{windDisplay}</strong>
        </span>
      </span>

      <span className="text-zinc-600" aria-hidden="true">·</span>

      <span className="inline-flex items-center gap-1.5 text-zinc-400">
        <Droplets className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
        <span>
          {t.weather.humidity}:{' '}
          <strong className="font-medium text-zinc-200">
            {weather.humidity !== null ? `${weather.humidity}%` : '—'}
          </strong>
        </span>
      </span>

      {weather.forecast.map((day, idx) => (
        <span key={day.date || idx} className="inline-flex items-center gap-2">
          <span className="text-zinc-600" aria-hidden="true">·</span>
          <ConditionIcon
            code={day.conditionType}
            isDaytime
            className="h-3.5 w-3.5 text-zinc-400"
          />
          <span className="text-zinc-400">
            {dayLabels[idx] || day.date}:{' '}
            <strong className="font-medium text-zinc-200">
              {formatRange(day.minTempC, day.maxTempC, lang)}
            </strong>{' '}
            <span className="text-zinc-400">
              ({t.weather.conditions[day.conditionType]})
            </span>
          </span>
        </span>
      ))}

      <span className="text-zinc-600" aria-hidden="true">·</span>

      <span className="text-zinc-300">{advisory}</span>

      <span className="text-zinc-600" aria-hidden="true">·</span>
    </div>
  );

  return (
    <div
      role="region"
      aria-label={t.weather.ariaRegion}
      className="weather-marquee-wrapper relative border-b border-zinc-800/80 bg-[#232629] text-zinc-200"
    >
      <div className="weather-marquee-track py-2">
        {renderTrackItems()}
        <div className="weather-marquee-duplicate shrink-0" aria-hidden="true">
          {renderTrackItems()}
        </div>
      </div>
    </div>
  );
}
