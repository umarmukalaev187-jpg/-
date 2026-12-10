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

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, hasGeminiKey: Boolean(process.env.GEMINI_API_KEY) });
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
