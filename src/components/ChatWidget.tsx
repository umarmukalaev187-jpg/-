import { useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, X, RotateCcw, AlertCircle } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/store';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: `Здравствуйте! Саламатсызбы! Я онлайн-консультант магазина «${STORE_INFO.name}» в Балыкчы.\n\nПомогу подобрать стройматериалы и рассчитать нужное количество на вашу площадь. Напишите на русском или кыргызском языке.`,
};

const QUICK_PROMPTS = [
  'Рассчитай гипсовую штукатурку на 45 м²',
  'Сколько краски нужно на 30 м² в 2 слоя?',
  'Какой адрес и график работы?',
  '50 м² бөлмөгө канча ламинат керек?',
];

interface ChatWidgetProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

export function ChatWidget({ isOpen, onToggle, onClose }: ChatWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setError(null);
    setIsLoading(true);

    try {
      // Send only real dialog turns (skip static welcome prompt)
      const payload = nextMessages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: payload }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        throw new Error(
          data.error ||
            `Не удалось получить ответ. Напишите нам в WhatsApp: ${STORE_INFO.phoneDisplay}`
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: data.reply!,
        },
      ]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : `Ошибка соединения. Свяжитесь с нами в WhatsApp: ${STORE_INFO.phoneDisplay}`;
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setError(null);
    setInput('');
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      {isOpen ? (
        <section
          aria-label="Чат-бот консультант Ормон-Хан"
          className="flex h-[min(560px,calc(100dvh-2rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-[#1E2022] px-4 py-3.5 text-white">
            <div className="min-w-0">
              <p className="font-display text-sm font-bold leading-tight">
                Консультант «{STORE_INFO.name}»
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-400">
                Подбор и расчёт · RU / KG
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Начать новый диалог"
                aria-label="Начать новый диалог"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Свернуть чат"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-[#F7F7F5] p-4">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-[#E85D04] text-white'
                        : 'border border-zinc-200 bg-white text-[#1E2022]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {/* Quick starter prompts shown before first user turn */}
            {messages.length === 1 && !isLoading && (
              <div className="flex flex-col gap-1.5 pt-1">
                <p className="text-[11px] font-medium text-zinc-400">Популярные вопросы:</p>
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="cursor-pointer rounded-lg border border-zinc-200 bg-white px-3 py-2 text-left text-xs text-zinc-700 transition-colors hover:border-[#E85D04] hover:text-[#1E2022]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs text-zinc-500">
                  Подбираю и считаю...
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p>{error}</p>
                  <a
                    href={buildWhatsAppUrl('Здравствуйте! Нужна консультация по стройматериалам.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block font-semibold underline"
                  >
                    Написать в WhatsApp ({STORE_INFO.phoneDisplay})
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="border-t border-zinc-200 bg-white p-3">
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                placeholder="Спросите про товар или расчёт..."
                aria-label="Сообщение консультанту"
                className="h-10 flex-1 rounded-lg border border-zinc-200 bg-[#F7F7F5] px-3 text-sm text-[#1E2022] placeholder:text-zinc-400 focus:border-[#E85D04] focus:bg-white focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Отправить сообщение"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#E85D04] text-white transition-colors hover:bg-[#CF5103] disabled:cursor-not-allowed disabled:bg-zinc-300"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-zinc-400">
              Точные остатки и оптовые скидки:{' '}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-zinc-600 hover:text-[#E85D04]"
              >
                {STORE_INFO.phoneDisplay}
              </a>
            </p>
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={onToggle}
          aria-label="Открыть чат-консультант"
          className="flex h-13 cursor-pointer items-center gap-2.5 rounded-full bg-[#1E2022] pr-5 pl-4 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.02] hover:bg-[#2B2E32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D04]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E85D04]">
            <MessageSquare className="h-3.5 w-3.5 text-white" aria-hidden="true" />
          </span>
          <span className="whitespace-nowrap">Консультант</span>
        </button>
      )}
    </div>
  );
}
