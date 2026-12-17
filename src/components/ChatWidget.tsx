import { Fragment, useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, X, RotateCcw, AlertCircle } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/store';
import { TRANSLATIONS, type Language } from '../i18n/translations';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*[^*\n]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

interface ChatWidgetProps {
  lang: Language;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

export function ChatWidget({ lang, isOpen, onToggle, onClose }: ChatWidgetProps) {
  const t = TRANSLATIONS[lang];
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'welcome', role: 'model', text: t.chat.welcome },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const activeControllerRef = useRef<AbortController | null>(null);
  const resetSeqRef = useRef(0);

  // Keep welcome message synced with active UI language when no user turn yet
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [{ id: 'welcome', role: 'model', text: TRANSLATIONS[lang].chat.welcome }];
      }
      return prev;
    });
  }, [lang]);

  useEffect(() => {
    return () => {
      activeControllerRef.current?.abort();
    };
  }, []);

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

  const fetchJsonReply = async (
    payload: Array<{ role: 'user' | 'model'; text: string }>,
    signal: AbortSignal
  ): Promise<string> => {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: payload, stream: false, lang }),
      signal,
    });

    const rawTextBody = await res.text();
    let data: { reply?: string; error?: string } = {};
    try {
      data = JSON.parse(rawTextBody) as { reply?: string; error?: string };
    } catch {
      throw new Error(t.chat.fallbackErr(STORE_INFO.phoneDisplay));
    }

    if (!res.ok || !data.reply?.trim()) {
      throw new Error(data.error || t.chat.fallbackErr(STORE_INFO.phoneDisplay));
    }

    return data.reply.trim();
  };

  const fetchStreamOrJson = async (
    payload: Array<{ role: 'user' | 'model'; text: string }>,
    assistantId: string,
    signal: AbortSignal,
    requestSeq: number
  ): Promise<void> => {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: payload, stream: true, lang }),
      signal,
    });

    const contentType = res.headers.get('content-type') || '';

    if (!res.ok) {
      const rawErr = await res.text();
      let errMessage = t.chat.fallbackErr(STORE_INFO.phoneDisplay);
      try {
        const parsed = JSON.parse(rawErr) as { error?: string };
        if (parsed?.error) errMessage = parsed.error;
      } catch {
        // Non-JSON error response
      }
      throw new Error(errMessage);
    }

    if (contentType.includes('text/event-stream') && res.body) {
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';
      let createdBubble = false;

      const processLine = (rawLine: string) => {
        const cleaned = rawLine.trim();
        if (!cleaned.startsWith('data:')) return;
        const dataPart = cleaned.slice(5).trim();
        if (!dataPart || dataPart === '[DONE]') return;

        let event: { delta?: string; error?: string };
        try {
          event = JSON.parse(dataPart) as { delta?: string; error?: string };
        } catch {
          return;
        }

        if (event.error) {
          throw new Error(event.error);
        }

        if (event.delta && requestSeq === resetSeqRef.current) {
          accumulated += event.delta;
          if (!createdBubble) {
            createdBubble = true;
            setMessages((prev) => [
              ...prev,
              { id: assistantId, role: 'model', text: accumulated },
            ]);
          } else {
            setMessages((prev) =>
              prev.map((m) => (m.id === assistantId ? { ...m, text: accumulated } : m))
            );
          }
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          buffer += decoder.decode();
          if (buffer.trim()) {
            for (const trailingLine of buffer.split('\n')) {
              processLine(trailingLine);
            }
          }
          break;
        }
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        for (const line of lines) {
          processLine(line);
        }
      }

      if (!accumulated.trim()) {
        throw new Error(t.chat.fallbackErr(STORE_INFO.phoneDisplay));
      }
      return;
    }

    const rawTextBody = await res.text();
    let data: { reply?: string; error?: string } = {};
    try {
      data = JSON.parse(rawTextBody) as { reply?: string; error?: string };
    } catch {
      throw new Error(t.chat.fallbackErr(STORE_INFO.phoneDisplay));
    }

    if (!data.reply?.trim()) {
      throw new Error(data.error || t.chat.fallbackErr(STORE_INFO.phoneDisplay));
    }

    if (requestSeq === resetSeqRef.current) {
      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: 'model', text: data.reply!.trim() },
      ]);
    }
  };

  const sendMessage = async (rawText: string, options?: { skipUserAppend?: boolean }) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const requestSeq = resetSeqRef.current;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = options?.skipUserAppend ? messages : [...messages, userMsg];
    if (!options?.skipUserAppend) {
      setMessages(nextMessages);
      setInput('');
    }
    setError(null);
    setLastFailedPrompt(null);
    setIsLoading(true);

    const assistantId = `m-${Date.now()}`;
    const payload = nextMessages
      .filter((m) => m.id !== 'welcome' && m.text.trim().length > 0)
      .map((m) => ({ role: m.role, text: m.text }));

    // Ensure payload always ends with the user's prompt on retries
    while (payload.length > 0 && payload[payload.length - 1].role !== 'user') {
      payload.pop();
    }

    const streamController = new AbortController();
    activeControllerRef.current = streamController;
    const streamTimeoutId = window.setTimeout(() => streamController.abort(), 22000);

    try {
      try {
        await fetchStreamOrJson(payload, assistantId, streamController.signal, requestSeq);
      } catch (streamErr: unknown) {
        window.clearTimeout(streamTimeoutId);
        if (requestSeq !== resetSeqRef.current) return;

        // Clean up any partial streamed bubble before falling back to non-streaming JSON
        setMessages((prev) => prev.filter((m) => m.id !== assistantId));

        console.warn('[ChatWidget] Streaming failed, falling back to JSON mode:', streamErr);

        const jsonController = new AbortController();
        activeControllerRef.current = jsonController;
        const jsonTimeoutId = window.setTimeout(() => jsonController.abort(), 20000);

        try {
          const reply = await fetchJsonReply(payload, jsonController.signal);
          if (requestSeq === resetSeqRef.current) {
            setMessages((prev) => [
              ...prev,
              { id: assistantId, role: 'model', text: reply },
            ]);
          }
        } finally {
          window.clearTimeout(jsonTimeoutId);
        }
      }
    } catch (err: unknown) {
      if (requestSeq !== resetSeqRef.current) return;
      setMessages((prev) => prev.filter((m) => m.id !== assistantId));
      const msg =
        err instanceof Error && err.name !== 'AbortError'
          ? err.message
          : t.chat.fallbackErr(STORE_INFO.phoneDisplay);
      setError(msg);
      setLastFailedPrompt(trimmed);
    } finally {
      window.clearTimeout(streamTimeoutId);
      activeControllerRef.current = null;
      if (requestSeq === resetSeqRef.current) {
        setIsLoading(false);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    resetSeqRef.current += 1;
    activeControllerRef.current?.abort();
    activeControllerRef.current = null;
    setMessages([{ id: 'welcome', role: 'model', text: t.chat.welcome }]);
    setError(null);
    setLastFailedPrompt(null);
    setInput('');
    setIsLoading(false);
  };

  const hasAssistantStreamingBubble =
    isLoading && messages[messages.length - 1]?.role === 'model';

  return (
    <div className="fixed right-4 bottom-4 z-[45] sm:right-6 sm:bottom-6">
      {isOpen ? (
        <section
          aria-label={t.chat.widgetAria}
          className="flex h-[min(560px,calc(100dvh-2rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-[#1E2022] px-4 py-3.5 text-white">
            <div className="min-w-0">
              <p className="font-display text-sm font-bold leading-tight">
                {t.chat.title}
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-400">
                {t.chat.subtitle}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title={t.chat.newDialogTitle}
                aria-label={t.chat.newDialogTitle}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.chat.closeAria}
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
                    {isUser ? msg.text : renderFormattedText(msg.text)}
                  </div>
                </div>
              );
            })}

            {/* Quick starter prompts shown before first user turn */}
            {messages.length === 1 && !isLoading && (
              <div className="flex flex-col gap-1.5 pt-1">
                <p className="text-[11px] font-medium text-zinc-400">{t.chat.quickTitle}</p>
                {t.chat.quickPrompts.map((prompt) => (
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

            {isLoading && !hasAssistantStreamingBubble && (
              <div className="flex justify-start">
                <div className="rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs text-zinc-500">
                  {t.chat.loading}
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <div className="space-y-1.5">
                  <p>{error}</p>
                  <div className="flex flex-wrap items-center gap-3">
                    {lastFailedPrompt && (
                      <button
                        type="button"
                        onClick={() =>
                          void sendMessage(lastFailedPrompt, { skipUserAppend: true })
                        }
                        className="cursor-pointer font-semibold text-red-900 underline"
                      >
                        {t.chat.retry}
                      </button>
                    )}
                    <a
                      href={buildWhatsAppUrl(t.chat.whatsappPrefill)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block font-semibold underline"
                    >
                      {t.chat.whatsappHelp} ({STORE_INFO.phoneDisplay})
                    </a>
                  </div>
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
                placeholder={t.chat.inputPlaceholder}
                aria-label={t.chat.inputAria}
                className="h-10 flex-1 rounded-lg border border-zinc-200 bg-[#F7F7F5] px-3 text-sm text-[#1E2022] placeholder:text-zinc-400 focus:border-[#E85D04] focus:bg-white focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label={t.chat.sendAria}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#E85D04] text-white transition-colors hover:bg-[#CF5103] disabled:cursor-not-allowed disabled:bg-zinc-300"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-zinc-400">
              {t.chat.footerNote}{' '}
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
          aria-label={t.chat.openAria}
          className="flex h-13 cursor-pointer items-center gap-2.5 rounded-full bg-[#1E2022] pr-5 pl-4 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.02] hover:bg-[#2B2E32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D04]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E85D04]">
            <MessageSquare className="h-3.5 w-3.5 text-white" aria-hidden="true" />
          </span>
          <span className="whitespace-nowrap">{t.chat.fabLabel}</span>
        </button>
      )}
    </div>
  );
}
