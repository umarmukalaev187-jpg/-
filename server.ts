import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { CATALOG_PRODUCTS, CATEGORY_MAP } from './src/data/catalog.ts';
import { CATEGORY_PAGES, renderCategoryHtml, renderSitemap } from './src/data/categoryPages.ts';
import { STORE_INFO } from './src/data/store.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function buildSystemInstruction(): string {
  const catalogLines = CATALOG_PRODUCTS.map((item) => {
    const catName = CATEGORY_MAP[item.category].shortName;
    const stock = item.inStock ? 'в наличии' : 'под заказ';
    const coverage = item.coverage ? ` | расход: ${item.coverage}` : '';
    return `- [${item.sku}] (${catName}) ${item.name} — ${item.spec}${coverage} | ${item.retailPrice > 0 ? `розница: ${item.retailPrice} сом/${item.unit}, опт: ${item.wholesalePrice} сом/${item.unit} (${item.minWholesale})` : 'цена по запросу — уточнить у менеджера'} | ${stock}`;
  }).join('\n');

  return `Ты — вежливый, опытный онлайн-консультант магазина строительных материалов «${STORE_INFO.name}» в городе Балыкчы (Кыргызстан).

ДАННЫЕ МАГАЗИНА:
- Название: ${STORE_INFO.name}
- Адрес: ${STORE_INFO.fullAddress}
- Режим работы: ${STORE_INFO.hours}
- Телефон / WhatsApp: ${STORE_INFO.phoneDisplay}
- Формат работы: ${STORE_INFO.format}
- Валюта: сом

ПРАВИЛА ОБЩЕНИЯ:
1. Язык: отвечай на русском, кыргызском или английском языке — строго на том языке, на котором написал покупатель (если смешанный или непонятно — используй язык интерфейса клиента или русский).
2. Стиль: вежливо, кратко, по делу, без лишней воды. Используй понятные списки и расчёты, когда помогаешь с подбором.
3. Расчёт материалов: когда клиент указывает площадь, длину или задачу (например, поштукатурить стены, покрасить потолок, утеплить крышу, положить ламинат/плитку), рассчитывай количество по нормам расхода из каталога и добавляй разумный запас ~10% (упоминая это). Называй конкретные товары из каталога «Ормон-Хан» с их розничной и (если объём крупный) оптовой ценой и примерной итоговой суммой в сомах (KGS).
4. Остатки и индивидуальные скидки: если клиент спрашивает о точных остатках на складе, срочной доставке в конкретное село/район или просит индивидуальную оптовую скидку — обязательно предложи позвонить или написать в WhatsApp по номеру ${STORE_INFO.phoneDisplay}.
5. Не выдумывай товары и цены, которых нет в каталоге. Если нужной позиции нет в списке, честно скажи, что её лучше уточнить у менеджера по телефону / WhatsApp ${STORE_INFO.phoneDisplay}.
6. Не используй таблицы; короткие абзацы и маркеры «•» читаются лучше всего в окне чата.

АКТУАЛЬНЫЙ КАТАЛОГ МАГАЗИНА (${CATALOG_PRODUCTS.length} позиций):
${catalogLines}`;
}

const SYSTEM_INSTRUCTION = buildSystemInstruction();

interface IncomingMessage {
  role: 'user' | 'model';
  text: string;
}

function normalizeContents(messages: IncomingMessage[]) {
  const merged: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
  for (const msg of messages) {
    const prev = merged[merged.length - 1];
    if (prev && prev.role === msg.role) {
      prev.parts[0].text = `${prev.parts[0].text}\n${msg.text}`;
    } else {
      merged.push({ role: msg.role, parts: [{ text: msg.text }] });
    }
  }
  while (merged.length > 0 && merged[0].role !== 'user') {
    merged.shift();
  }
  return merged;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const WEATHER_CACHE_TTL_MS = 15 * 60 * 1000;

interface CachedCoords {
  lat: number;
  lng: number;
  timezone: string;
}

export type WeatherConditionCode =
  | 'CLEAR'
  | 'PARTLY_CLOUDY'
  | 'CLOUDY'
  | 'FOG'
  | 'DRIZZLE'
  | 'RAIN'
  | 'SNOW'
  | 'THUNDERSTORM';

export interface WeatherForecastDaySummary {
  date: string;
  minTempC: number | null;
  maxTempC: number | null;
  conditionType: WeatherConditionCode;
  precipProbability: number | null;
}

export interface WeatherPayload {
  city: string;
  updatedAt: string;
  isDaytime: boolean;
  temperatureC: number | null;
  feelsLikeC: number | null;
  humidity: number | null;
  windKmh: number | null;
  precipProbability: number | null;
  conditionType: WeatherConditionCode;
  forecast: WeatherForecastDaySummary[];
}

let cachedBalykchyCoords: CachedCoords | null = null;
let cachedWeather: { data: WeatherPayload; expiresAt: number } | null = null;

function mapWmoToCondition(code: number | undefined): WeatherConditionCode {
  if (code === 0) return 'CLEAR';
  if (code === 1 || code === 2) return 'PARTLY_CLOUDY';
  if (code === 3) return 'CLOUDY';
  if (code === 45 || code === 48) return 'FOG';
  if (code !== undefined && [51, 53, 55, 56, 57].includes(code)) return 'DRIZZLE';
  if (code !== undefined && [61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'RAIN';
  if (code !== undefined && [71, 73, 75, 77, 85, 86].includes(code)) return 'SNOW';
  if (code !== undefined && [95, 96, 99].includes(code)) return 'THUNDERSTORM';
  return 'PARTLY_CLOUDY';
}

async function resolveBalykchyCoords(): Promise<CachedCoords> {
  if (cachedBalykchyCoords) {
    return cachedBalykchyCoords;
  }

  const geoUrl = new URL('https://geocoding-api.open-meteo.com/v1/search');
  geoUrl.searchParams.set('name', 'Balykchy');
  geoUrl.searchParams.set('count', '5');
  geoUrl.searchParams.set('language', 'en');
  geoUrl.searchParams.set('format', 'json');

  const geoRes = await fetch(geoUrl.toString());
  if (!geoRes.ok) {
    throw new Error(`Geocoding failed (${geoRes.status})`);
  }

  const geoJson = (await geoRes.json()) as {
    results?: Array<{
      latitude?: number;
      longitude?: number;
      country_code?: string;
      timezone?: string;
    }>;
  };

  const match =
    geoJson.results?.find((r) => r.country_code === 'KG') ?? geoJson.results?.[0];

  if (typeof match?.latitude !== 'number' || typeof match?.longitude !== 'number') {
    throw new Error('Could not resolve coordinates for Balykchy');
  }

  cachedBalykchyCoords = {
    lat: match.latitude,
    lng: match.longitude,
    timezone: match.timezone || 'Asia/Bishkek',
  };
  return cachedBalykchyCoords;
}

function mapMetSymbol(symbol: string | undefined): WeatherConditionCode {
  const s = symbol || '';
  if (s.includes('thunder')) return 'THUNDERSTORM';
  if (s.includes('snow') || s.includes('sleet')) return 'SNOW';
  if (s.includes('lightrain')) return 'DRIZZLE';
  if (s.includes('rain')) return 'RAIN';
  if (s.startsWith('fog')) return 'FOG';
  if (s.startsWith('clearsky')) return 'CLEAR';
  if (s === 'cloudy') return 'CLOUDY';
  return 'PARTLY_CLOUDY';
}

// Запасной источник погоды (MET Norway), если Open-Meteo не отвечает
async function fetchMetNorwayWeather(): Promise<WeatherPayload> {
  const res = await fetch(
    'https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=42.46&lon=76.19',
    {
      headers: { 'User-Agent': 'StoreWeatherWidget/1.0' },
      signal: AbortSignal.timeout(10_000),
    }
  );
  if (!res.ok) throw new Error('MET Norway error (' + res.status + ')');

  type Period = { summary?: { symbol_code?: string } };
  const json = (await res.json()) as {
    properties?: {
      timeseries?: Array<{
        time: string;
        data: {
          instant: {
            details: {
              air_temperature?: number;
              relative_humidity?: number;
              wind_speed?: number;
            };
          };
          next_1_hours?: Period;
          next_6_hours?: Period;
          next_12_hours?: Period;
        };
      }>;
    };
  };

  // Время Бишкека: UTC+6, без перехода на летнее время
  const toLocal = (time: string | number) =>
    new Date(new Date(time).getTime() + 6 * 60 * 60 * 1000).toISOString();
  const symbolOf = (d: { next_1_hours?: Period; next_6_hours?: Period; next_12_hours?: Period }) =>
    (d.next_6_hours ?? d.next_1_hours ?? d.next_12_hours)?.summary?.symbol_code;

  const series = json.properties?.timeseries ?? [];
  const now = Date.now();
  const past = series.filter((e) => new Date(e.time).getTime() <= now);
  const current = past[past.length - 1] ?? series[0];
  const details = current?.data.instant.details;
  if (typeof details?.air_temperature !== 'number') {
    throw new Error('MET Norway returned no data');
  }

  const temp = details.air_temperature;
  const wind = details.wind_speed;
  const humidity = details.relative_humidity;
  let feelsLike: number | null = null;
  if (typeof wind === 'number' && typeof humidity === 'number') {
    const vapour = (humidity / 100) * 6.105 * Math.exp((17.27 * temp) / (237.7 + temp));
    feelsLike = Math.round(temp + 0.33 * vapour - 0.7 * wind - 4);
  }

  const forecast: WeatherForecastDaySummary[] = [0, 1, 2].map((offset) => {
    const date = toLocal(now + offset * 24 * 60 * 60 * 1000).slice(0, 10);
    const entries = series.filter((e) => toLocal(e.time).slice(0, 10) === date);
    const temps = entries
      .map((e) => e.data.instant.details.air_temperature)
      .filter((t): t is number => typeof t === 'number');
    const noon = entries.find((e) => Number(toLocal(e.time).slice(11, 13)) >= 12) ?? entries[0];
    return {
      date,
      minTempC: temps.length ? Math.round(Math.min(...temps)) : null,
      maxTempC: temps.length ? Math.round(Math.max(...temps)) : null,
      conditionType: mapMetSymbol(noon ? symbolOf(noon.data) : undefined),
      precipProbability: null,
    };
  });

  const localHour = Number(toLocal(now).slice(11, 13));
  return {
    city: 'Balykchy',
    updatedAt: toLocal(current.time).slice(0, 16),
    isDaytime: localHour >= 7 && localHour < 19,
    temperatureC: Math.round(temp),
    feelsLikeC: feelsLike,
    humidity: typeof humidity === 'number' ? Math.round(humidity) : null,
    windKmh: typeof wind === 'number' ? Math.round(wind * 3.6) : null,
    precipProbability: null,
    conditionType: mapMetSymbol(
      (current.data.next_1_hours ?? current.data.next_6_hours)?.summary?.symbol_code
    ),
    forecast,
  };
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  app.get('/api/weather', async (_req, res) => {
    if (cachedWeather && Date.now() < cachedWeather.expiresAt) {
      res.json(cachedWeather.data);
      return;
    }

    try {
      const coords = await resolveBalykchyCoords();

      const forecastUrl = new URL('https://api.open-meteo.com/v1/forecast');
      forecastUrl.searchParams.set('latitude', String(coords.lat));
      forecastUrl.searchParams.set('longitude', String(coords.lng));
      forecastUrl.searchParams.set(
        'current',
        'temperature_2m,apparent_temperature,relative_humidity_2m,is_day,weather_code,wind_speed_10m'
      );
      forecastUrl.searchParams.set(
        'daily',
        'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max'
      );
      forecastUrl.searchParams.set('timezone', coords.timezone);
      forecastUrl.searchParams.set('forecast_days', '3');

      const weatherRes = await fetch(forecastUrl.toString());
      if (!weatherRes.ok) {
        throw new Error(`Weather API error (${weatherRes.status})`);
      }

      const weatherJson = (await weatherRes.json()) as {
        current?: {
          time?: string;
          temperature_2m?: number;
          apparent_temperature?: number;
          relative_humidity_2m?: number;
          is_day?: number;
          weather_code?: number;
          wind_speed_10m?: number;
        };
        daily?: {
          time?: string[];
          weather_code?: number[];
          temperature_2m_max?: number[];
          temperature_2m_min?: number[];
          precipitation_probability_max?: number[];
        };
      };

      const current = weatherJson.current;
      const daily = weatherJson.daily;
      const daysCount = Array.isArray(daily?.time) ? Math.min(3, daily.time.length) : 0;

      const forecast: WeatherForecastDaySummary[] = [];
      for (let i = 0; i < daysCount; i += 1) {
        const minVal = daily?.temperature_2m_min?.[i];
        const maxVal = daily?.temperature_2m_max?.[i];
        const probVal = daily?.precipitation_probability_max?.[i];
        forecast.push({
          date: daily?.time?.[i] || '',
          minTempC: typeof minVal === 'number' ? Math.round(minVal) : null,
          maxTempC: typeof maxVal === 'number' ? Math.round(maxVal) : null,
          conditionType: mapWmoToCondition(daily?.weather_code?.[i]),
          precipProbability: typeof probVal === 'number' ? Math.round(probVal) : null,
        });
      }

      const payload: WeatherPayload = {
        city: 'Balykchy',
        updatedAt: current?.time || new Date().toISOString(),
        isDaytime: current?.is_day !== 0,
        temperatureC:
          typeof current?.temperature_2m === 'number'
            ? Math.round(current.temperature_2m)
            : null,
        feelsLikeC:
          typeof current?.apparent_temperature === 'number'
            ? Math.round(current.apparent_temperature)
            : null,
        humidity:
          typeof current?.relative_humidity_2m === 'number'
            ? Math.round(current.relative_humidity_2m)
            : null,
        windKmh:
          typeof current?.wind_speed_10m === 'number'
            ? Math.round(current.wind_speed_10m)
            : null,
        precipProbability: forecast[0]?.precipProbability ?? null,
        conditionType: mapWmoToCondition(current?.weather_code),
        forecast,
      };

      cachedWeather = {
        data: payload,
        expiresAt: Date.now() + WEATHER_CACHE_TTL_MS,
      };

      res.json(payload);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Weather fetch error';
      console.warn('[api/weather] Open-Meteo:', message);
      try {
        const payload = await fetchMetNorwayWeather();
        cachedWeather = { data: payload, expiresAt: Date.now() + WEATHER_CACHE_TTL_MS };
        res.json(payload);
      } catch (backupErr: unknown) {
        console.error(
          '[api/weather] MET Norway:',
          backupErr instanceof Error ? backupErr.message : backupErr
        );
        // Оба источника недоступны: показываем последнюю погоду, если ей меньше 6 часов
        if (cachedWeather && Date.now() - cachedWeather.expiresAt < 6 * 60 * 60 * 1000) {
          res.json(cachedWeather.data);
          return;
        }
        res.status(502).json({ error: message });
      }
    }
  });

  const STORE_LOCATION_TTL_MS = 24 * 60 * 60 * 1000;
  let cachedStoreLocation: {
    data: {
      lat: number;
      lng: number;
      placeId: string;
      displayName: string;
      formattedAddress: string;
    };
    expiresAt: number;
  } | null = null;

  app.get('/api/store-location', async (req, res) => {
    if (cachedStoreLocation && Date.now() < cachedStoreLocation.expiresAt) {
      res.json(cachedStoreLocation.data);
      return;
    }

    const mapsApiKey =
      process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY;
    if (!mapsApiKey) {
      res.status(503).json({ error: 'Google Maps API key is not configured.' });
      return;
    }

    const referer =
      (typeof req.headers.origin === 'string' && req.headers.origin) ||
      process.env.APP_URL ||
      `http://localhost:${PORT}`;

    try {
      const placesRes = await fetch(
        'https://places.googleapis.com/v1/places:searchText',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': mapsApiKey,
            'X-Goog-FieldMask':
              'places.id,places.displayName,places.formattedAddress,places.location',
            'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
            Referer: referer,
          },
          body: JSON.stringify({
            textQuery: 'Ормон Хан Балыкчы',
            regionCode: 'KG',
          }),
        }
      );

      const placesJson = (await placesRes.json().catch(() => ({}))) as {
        places?: Array<{
          id?: string;
          displayName?: { text?: string };
          formattedAddress?: string;
          location?: { latitude?: number; longitude?: number };
        }>;
        error?: { status?: string; message?: string };
      };

      if (
        placesRes.status === 429 ||
        placesJson.error?.status === 'RESOURCE_EXHAUSTED'
      ) {
        res.status(429).json({
          error: placesJson.error?.message || 'Google Maps Platform quota reached',
          quotaExceeded: true,
        });
        return;
      }

      const first =
        placesJson.places?.find((p) =>
          /balyk|балык/i.test(p.formattedAddress || '')
        ) ?? placesJson.places?.[0];
      const lat = first?.location?.latitude;
      const lng = first?.location?.longitude;

      if (!placesRes.ok || typeof lat !== 'number' || typeof lng !== 'number') {
        res.status(502).json({
          error:
            placesJson.error?.message ||
            `Places API error (${placesRes.status})`,
        });
        return;
      }

      const payload = {
        lat,
        lng,
        placeId: first?.id || '',
        displayName: first?.displayName?.text || 'Ормон-Хан',
        formattedAddress: first?.formattedAddress || STORE_INFO.fullAddress,
      };

      cachedStoreLocation = {
        data: payload,
        expiresAt: Date.now() + STORE_LOCATION_TTL_MS,
      };

      res.json(payload);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to load store location';
      console.error('[api/store-location] Error:', message);
      res.status(502).json({ error: message });
    }
  });

  const CHAT_MODEL_CANDIDATES = [
    { model: 'gemini-3.5-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL },
    { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
  ] as const;

  const CHAT_FIRST_BYTE_TIMEOUT_MS = 7000;

  function isTransientGeminiError(err: unknown): boolean {
    const msg = err instanceof Error ? err.message : String(err);
    return /503|UNAVAILABLE|429|RESOURCE_EXHAUSTED|overloaded|high demand|aborted|timeout|ECONNRESET|ETIMEDOUT/i.test(
      msg
    );
  }

  function localizedChatError(lang: unknown): string {
    if (lang === 'ky') {
      return `Кеңешчиден жооп алууга мүмкүн болбоду. WhatsApp’ка жазыңыз: ${STORE_INFO.phoneDisplay}.`;
    }
    if (lang === 'en') {
      return `Could not get a response from the consultant. Please message us on WhatsApp: ${STORE_INFO.phoneDisplay}.`;
    }
    return `Не удалось получить ответ от консультанта. Вы можете написать нам в WhatsApp: ${STORE_INFO.phoneDisplay}.`;
  }

  app.post('/api/chat', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(500).json({
        error: 'Сервис консультанта не настроен: отсутствует ключ GEMINI_API_KEY.',
      });
      return;
    }

    const body = req.body as { messages?: unknown; stream?: boolean; lang?: unknown };
    if (!Array.isArray(body?.messages) || body.messages.length === 0) {
      res.status(400).json({ error: 'Передайте сообщение для консультанта.' });
      return;
    }

    const sanitized: IncomingMessage[] = body.messages
      .filter(
        (m): m is IncomingMessage =>
          Boolean(m) &&
          typeof m === 'object' &&
          ((m as IncomingMessage).role === 'user' || (m as IncomingMessage).role === 'model') &&
          typeof (m as IncomingMessage).text === 'string' &&
          (m as IncomingMessage).text.trim().length > 0
      )
      .slice(-16)
      .map((m) => ({
        role: m.role,
        text: m.text.trim().slice(0, 2000),
      }));

    const contents = normalizeContents(sanitized);
    if (contents.length === 0 || contents[contents.length - 1].role !== 'user') {
      res.status(400).json({ error: 'Последнее сообщение должно быть от покупателя.' });
      return;
    }

    const wantsStream = req.query.stream === '1' || body.stream === true;
    const uiLang = body.lang === 'ky' || body.lang === 'en' ? body.lang : 'ru';
    const uiLangName =
      uiLang === 'ky' ? 'кыргызский (ky)' : uiLang === 'en' ? 'английский (en)' : 'русский (ru)';
    const requestSystemInstruction = `${SYSTEM_INSTRUCTION}\n\nТЕКУЩИЙ ЯЗЫК ИНТЕРФЕЙСА КЛИЕНТА: ${uiLangName}. Обязательно отвечай строго на языке последнего сообщения покупателя (если он пишет на английском — отвечай на английском; если на кыргызском — отвечай на кыргызском; если на русском — на русском).`;
    const fallbackNotice = localizedChatError(uiLang);

    let clientClosed = false;
    let activeAbortCtrl: AbortController | null = null;
    res.on('close', () => {
      if (!res.writableEnded) {
        clientClosed = true;
        activeAbortCtrl?.abort();
      }
    });

    const generateNonStreamingReply = async (): Promise<string> => {
      let lastErr: unknown = null;
      for (const candidate of CHAT_MODEL_CANDIDATES) {
        for (let attempt = 0; attempt < 2; attempt += 1) {
          if (clientClosed) {
            throw new Error('Client closed connection');
          }
          const abortCtrl = new AbortController();
          activeAbortCtrl = abortCtrl;
          const timer = setTimeout(() => abortCtrl.abort(), CHAT_FIRST_BYTE_TIMEOUT_MS);
          try {
            const response = await ai.models.generateContent({
              model: candidate.model,
              contents,
              config: {
                systemInstruction: requestSystemInstruction,
                thinkingConfig: {
                  thinkingLevel: candidate.thinkingLevel,
                },
                abortSignal: abortCtrl.signal,
              },
            });
            clearTimeout(timer);

            const reply = response.text?.trim();
            if (!reply) {
              throw new Error(`Empty response from ${candidate.model}`);
            }

            return reply;
          } catch (err: unknown) {
            clearTimeout(timer);
            lastErr = err;
            if (clientClosed) break;
            console.warn(
              `[api/chat] ${candidate.model} attempt ${attempt + 1} failed:`,
              err instanceof Error ? err.message : err
            );
            if (!isTransientGeminiError(err)) break;
            if (attempt === 0) {
              await new Promise((r) => setTimeout(r, 200));
            }
          }
        }
      }
      throw lastErr || new Error('All chat models unavailable');
    };

    try {
      if (wantsStream) {
        let lastErr: unknown = null;

        for (const candidate of CHAT_MODEL_CANDIDATES) {
          for (let attempt = 0; attempt < 2; attempt += 1) {
            if (clientClosed) return;
            const abortCtrl = new AbortController();
            activeAbortCtrl = abortCtrl;
            const firstByteTimer = setTimeout(
              () => abortCtrl.abort(),
              CHAT_FIRST_BYTE_TIMEOUT_MS
            );
            try {
              const stream = await ai.models.generateContentStream({
                model: candidate.model,
                contents,
                config: {
                  systemInstruction: requestSystemInstruction,
                  thinkingConfig: {
                    thinkingLevel: candidate.thinkingLevel,
                  },
                  abortSignal: abortCtrl.signal,
                },
              });

              const iterator = stream[Symbol.asyncIterator]();
              let firstText = '';
              let doneEarly = false;

              while (!firstText) {
                const step = await iterator.next();
                if (step.done) {
                  doneEarly = true;
                  break;
                }
                if (step.value.text) {
                  firstText = step.value.text;
                }
              }

              clearTimeout(firstByteTimer);

              if (!firstText || doneEarly) {
                throw new Error(`Empty stream from ${candidate.model}`);
              }

              if (clientClosed) return;

              res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
              res.setHeader('Cache-Control', 'no-cache, no-transform');
              res.setHeader('Connection', 'keep-alive');
              res.setHeader('X-Accel-Buffering', 'no');
              res.flushHeaders();

              res.write(`data: ${JSON.stringify({ delta: firstText })}\n\n`);

              try {
                while (true) {
                  const step = await iterator.next();
                  if (step.done || clientClosed) break;
                  const text = step.value.text;
                  if (text) {
                    res.write(`data: ${JSON.stringify({ delta: text })}\n\n`);
                  }
                }
                if (!clientClosed) {
                  res.write('data: [DONE]\n\n');
                }
              } catch (streamErr: unknown) {
                const msg = streamErr instanceof Error ? streamErr.message : 'Stream error';
                console.error('[api/chat] Mid-stream Gemini error:', msg);
                if (!clientClosed) {
                  res.write(`data: ${JSON.stringify({ error: fallbackNotice })}\n\n`);
                }
              } finally {
                if (!res.writableEnded) {
                  res.end();
                }
              }
              return;
            } catch (err: unknown) {
              clearTimeout(firstByteTimer);
              lastErr = err;
              if (clientClosed) return;
              console.warn(
                `[api/chat] ${candidate.model} stream attempt ${attempt + 1} failed:`,
                err instanceof Error ? err.message : err
              );
              if (!isTransientGeminiError(err)) break;
              if (attempt === 0) {
                await new Promise((r) => setTimeout(r, 200));
              }
            }
          }
        }

        if (!res.headersSent && !clientClosed) {
          try {
            const reply = await generateNonStreamingReply();
            if (!clientClosed && !res.headersSent) {
              res.json({ reply });
            }
            return;
          } catch (rescueErr: unknown) {
            lastErr = rescueErr;
          }
        }

        throw lastErr || new Error('All chat models unavailable');
      }

      const reply = await generateNonStreamingReply();
      if (!clientClosed && !res.headersSent) {
        res.json({ reply });
      }
    } catch (err: unknown) {
      if (clientClosed) return;
      const message = err instanceof Error ? err.message : 'Unknown error';
      console.error('[api/chat] Gemini error:', message);
      if (!res.headersSent) {
        res.status(502).json({
          error: fallbackNotice,
          details: message,
        });
      } else if (!res.writableEnded) {
        res.end();
      }
    }
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found' });
  });

  // SEO: robots.txt и карта сайта для Google
  const siteOrigin = (req: { headers: Record<string, string | string[] | undefined>; protocol: string; get(name: string): string | undefined }): string => {
    const proto = String(req.headers['x-forwarded-proto'] || req.protocol).split(',')[0];
    return `${proto}://${req.get('host')}`;
  };

  app.get('/robots.txt', (req, res) => {
    res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin(req)}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const today = new Date().toISOString().slice(0, 10);
    res.type('application/xml').send(renderSitemap(siteOrigin(req), today));
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    const indexPath = path.join(distPath, 'index.html');
    const indexHtml = fs.readFileSync(indexPath, 'utf-8');
    app.use(express.static(distPath));
    app.get('/catalog/:slug', (req, res) => {
      const page = CATEGORY_PAGES.find((p) => p.slug === req.params.slug);
      if (!page) {
        res.status(404).type('html').send(indexHtml);
        return;
      }
      res.type('html').send(renderCategoryHtml(indexHtml, page, siteOrigin(req)));
    });
    app.get('*', (_req, res) => {
      res.sendFile(indexPath);
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ормон-Хан server running on http://0.0.0.0:${PORT}`);
  });

  // Бесплатный Render усыпляет сайт после 15 минут без запросов.
  // Раз в 10 минут обращаемся к своему публичному адресу, чтобы он не засыпал.
  // RENDER_EXTERNAL_URL есть только на Render, в других местах это не работает.
  const publicUrl = process.env.RENDER_EXTERNAL_URL;
  if (publicUrl) {
    setInterval(async () => {
      try {
        const response = await fetch(`${publicUrl}/api/health?keepalive=1`, {
          signal: AbortSignal.timeout(30_000),
        });
        await response.text();
        console.log(`[keep-alive] ${response.status}`);
      } catch (err: unknown) {
        console.warn('[keep-alive]', err instanceof Error ? err.message : err);
      }
    }, 10 * 60 * 1000);
  }
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
