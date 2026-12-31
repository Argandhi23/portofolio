'use client';

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { sendChatMessage } from '@/actions/chat.actions';
import { useLanguage } from '@/components/public/LanguageProvider';
import { getDefaultSuggestions } from '@/lib/chat-suggestions';
import { cn } from '@/lib/utils';
import type {
  ChatActionLink,
  ChatHistoryItem,
} from '@/lib/validations/chat.schema';

interface ChatBubbleMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  links?: ChatActionLink[];
}

/**
 * Safely renders **bold** segments without dangerouslySetInnerHTML.
 */
function renderInlineBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

/**
 * Renders assistant message paragraphs and bullet lists cleanly.
 */
function FormattedChatMessage({ content }: { content: string }) {
  const lines = content.split('\n');
  const blocks: Array<
    | { type: 'p'; text: string }
    | { type: 'ul'; items: string[] }
  > = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    if (line.startsWith('- ') || line.startsWith('• ')) {
      const itemText = line.slice(2).trim();
      const prev = blocks[blocks.length - 1];
      if (prev && prev.type === 'ul') {
        prev.items.push(itemText);
      } else {
        blocks.push({ type: 'ul', items: [itemText] });
      }
    } else {
      blocks.push({ type: 'p', text: line });
    }
  }

  return (
    <div className="space-y-2">
      {blocks.map((block, i) => {
        if (block.type === 'ul') {
          return (
            <ul key={i} className="space-y-1.5 pl-0.5">
              {block.items.map((item, j) => (
                <li key={j} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" />
                  <span>{renderInlineBold(item)}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={i}>
            {renderInlineBold(block.text)}
          </p>
        );
      })}
    </div>
  );
}

interface ChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Loaded the first time the chat is opened, then kept mounted so the conversation survives. */
export function ChatPanel({ isOpen, onClose }: ChatPanelProps) {
  const { lang } = useLanguage();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatBubbleMessage[]>([]);
  const [customSuggestions, setCustomSuggestions] = useState<string[] | null>(
    null
  );
  const [isPending, startTransition] = useTransition();

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const msgCounterRef = useRef(0);

  const suggestions = useMemo(
    () => customSuggestions ?? getDefaultSuggestions(lang),
    [customSuggestions, lang]
  );

  const welcomeMessage = useMemo<ChatBubbleMessage>(
    () => ({
      id: 'welcome',
      role: 'assistant',
      content:
        lang === 'id'
          ? 'Halo! Lagi mampir lihat portofolio Faqih ya? Kalau mau tanya soal project, layanan web/aplikasi, atau sekadar ngobrol, tulis aja santai di sini.'
          : "Hey there! Exploring Faqih's portfolio? Feel free to ask anything about his projects, web/mobile development, or just say hi.",
    }),
    [lang]
  );

  // Auto-scroll to newest message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({
        block: 'nearest',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
    }
  }, [messages, isPending, isOpen]);

  // Focus input when opened & support Escape key to close
  useEffect(() => {
    if (!isOpen) return;

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleResetChat = () => {
    setMessages([]);
    setInput('');
    setCustomSuggestions(null);
  };

  const submitQuestion = (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || isPending) return;

    msgCounterRef.current += 1;
    const seq = msgCounterRef.current;

    const userMsg: ChatBubbleMessage = {
      id: `user-${seq}`,
      role: 'user',
      content: trimmed,
    };

    const historyForServer: ChatHistoryItem[] = messages
      .slice(-6)
      .map((m) => ({
        role: m.role,
        content: m.content,
      }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    startTransition(async () => {
      const res = await sendChatMessage({
        message: trimmed,
        locale: lang,
        history: historyForServer,
      });

      if (res.success && res.data) {
        const botMsg: ChatBubbleMessage = {
          id: `bot-${seq}`,
          role: 'assistant',
          content: res.data.reply,
          links: res.data.links,
        };
        setMessages((prev) => [...prev, botMsg]);
        if (
          res.data.suggestedQuestions &&
          res.data.suggestedQuestions.length > 0
        ) {
          setCustomSuggestions(res.data.suggestedQuestions);
        }
      } else {
        const errorMsg: ChatBubbleMessage = {
          id: `err-${seq}`,
          role: 'assistant',
          content:
            res.message ||
            (lang === 'id'
              ? 'Maaf, pesan belum dapat diproses saat ini. Silakan coba lagi.'
              : 'Sorry, your message could not be processed right now. Please try again.'),
        };
        setMessages((prev) => [...prev, errorMsg]);
      }
    });
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    submitQuestion(input);
  };

  const allDisplayedMessages = [welcomeMessage, ...messages];

  return (
        <section
          role="dialog"
          hidden={!isOpen}
          aria-label={
            lang === 'id'
              ? 'Asisten Chat Portofolio Argandhi'
              : 'Argandhi Portfolio Chat Assistant'
          }
          className="pop-in mb-3 flex h-[520px] max-h-[calc(100svh-7rem)] w-[calc(100vw-2.5rem)] max-w-[390px] flex-col overflow-hidden rounded-[22px] bg-white text-ink shadow-[0_18px_60px_rgb(11_22_56/0.32)] [&[hidden]]:hidden"
        >
          {/* 1. MINIMALIST HEADER */}
          <header className="flex shrink-0 items-center justify-between gap-3 bg-sky px-5 py-3">
            <h2 className="title truncate text-[18px]">
              Argandhi Assistant
            </h2>

            <div className="flex items-center gap-0.5 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetChat}
                  title={lang === 'id' ? 'Mulai ulang chat' : 'Reset chat'}
                  aria-label={lang === 'id' ? 'Mulai ulang chat' : 'Reset chat'}
                  className="cursor-pointer rounded-full p-2.5 transition-colors hover:bg-ink/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onClose()}
                aria-label={lang === 'id' ? 'Tutup chat' : 'Close chat'}
                className="-mr-2 cursor-pointer rounded-full p-2.5 transition-colors hover:bg-ink/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* 2. MESSAGE STREAM */}
          <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4">
            {allDisplayedMessages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={cn(
                    'flex flex-col gap-1.5',
                    isUser ? 'items-end' : 'items-start'
                  )}
                >
                  <div
                    className={cn(
                      'max-w-[88%] rounded-2xl px-4 py-2.5 text-[15px] leading-[1.5]',
                      isUser
                        ? 'rounded-br-sm bg-ink text-white'
                        : 'rounded-bl-sm bg-[#e8eefa]'
                    )}
                  >
                    {isUser ? (
                      <p className="whitespace-pre-wrap break-words">
                        {msg.content}
                      </p>
                    ) : (
                      <FormattedChatMessage content={msg.content} />
                    )}
                  </div>

                  {/* Contextual Action Links */}
                  {!isUser && msg.links && msg.links.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 max-w-[90%]">
                      {msg.links.map((link) =>
                        link.external ? (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-ink/25 px-3 py-1.5 text-[13.5px] font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-white"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => onClose()}
                            className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-ink/25 px-3 py-1.5 text-[13.5px] font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-white"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isPending && (
              <div className="flex items-start">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-[#e8eefa] px-4 py-3.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink/60 animate-bounce [animation-delay:-0.25s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-ink/60 animate-bounce [animation-delay:-0.12s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-ink/60 animate-bounce" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* 3. STARTER CHIPS (Only shown before the user starts chatting) */}
          {!isPending && messages.length === 0 && suggestions.length > 0 && (
            <div className="shrink-0 px-4 pb-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {suggestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => submitQuestion(q)}
                    className="cursor-pointer rounded-full border-[1.5px] border-ink/25 px-3 py-1.5 text-left text-[13.5px] font-medium transition-colors hover:border-ink hover:bg-ink hover:text-white"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 4. INPUT FORM */}
          <form
            onSubmit={handleFormSubmit}
            className="shrink-0 p-3"
          >
            <div className="flex items-center rounded-full border-[1.5px] border-ink/30 py-1 pr-1 pl-4 transition-colors focus-within:border-ink">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={600}
                disabled={isPending}
                placeholder={
                  lang === 'id' ? 'Ketik pesan...' : 'Type a message...'
                }
                aria-label={
                  lang === 'id' ? 'Ketik pesan chat' : 'Type a chat message'
                }
                className="min-w-0 flex-1 bg-transparent py-1.5 text-[16px] placeholder:text-ink/65 focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isPending || input.trim().length === 0}
                aria-label={lang === 'id' ? 'Kirim pesan' : 'Send message'}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-spark text-ink transition-colors disabled:cursor-default disabled:bg-ink/10 disabled:text-ink/50"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </section>
  );
}
