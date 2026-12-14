import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { CATALOG_PRODUCTS, CATEGORY_MAP } from './src/data/catalog.ts';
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
    return `- [${item.sku}] (${catName}) ${item.name} — ${item.spec}${coverage} | розница: ${item.retailPrice} сом/${item.unit}, опт: ${item.wholesalePrice} сом/${item.unit} (${item.minWholesale}) | ${stock}`;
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
      console.error('[api/weather] Error:', message);
      res.status(502).json({ error: message });
    }
  });

  app.post('/api/chat', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(500).json({
        error: 'Сервис консультанта не настроен: отсутствует ключ GEMINI_API_KEY.',
      });
      return;
    }

    const body = req.body as { messages?: unknown; stream?: boolean };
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

    try {
      if (wantsStream) {
        const stream = await ai.models.generateContentStream({
          model: 'gemini-4-hydrogen',
          contents,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            thinkingConfig: {
              thinkingLevel: ThinkingLevel.LOW,
            },
          },
        });

        res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache, no-transform');
        res.setHeader('Connection', 'keep-alive');
        res.flushHeaders();

        let emitted = false;
        try {
          for await (const chunk of stream) {
            const text = chunk.text;
            if (text) {
              emitted = true;
              res.write(`data: ${JSON.stringify({ delta: text })}\n\n`);
            }
          }
          if (!emitted) {
            res.write(
              `data: ${JSON.stringify({
                error: 'Консультант не смог сформировать ответ. Попробуйте ещё раз.',
              })}\n\n`
            );
          } else {
            res.write('data: [DONE]\n\n');
          }
        } catch (streamErr: unknown) {
          const msg = streamErr instanceof Error ? streamErr.message : 'Ошибка потока';
          console.error('[api/chat] Gemini stream error:', msg);
          res.write(
            `data: ${JSON.stringify({
              error: `Не удалось завершить ответ. Вы можете написать нам в WhatsApp: ${STORE_INFO.phoneDisplay}.`,
            })}\n\n`
          );
        } finally {
          res.end();
        }
        return;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'Консультант не смог сформировать ответ. Попробуйте повторить запрос.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Неизвестная ошибка';
      console.error('[api/chat] Gemini error:', message);
      if (!res.headersSent) {
        res.status(502).json({
          error: `Не удалось получить ответ от консультанта. Вы можете написать нам в WhatsApp: ${STORE_INFO.phoneDisplay}.`,
          details: message,
        });
      } else {
        res.end();
      }
    }
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found' });
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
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
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
