'use client';

import { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { MessageCircle, X } from 'lucide-react';
import { useLanguage } from '@/components/public/LanguageProvider';
import { cn } from '@/lib/utils';

const ChatPanel = dynamic(
  () => import('@/components/public/ChatPanel').then((mod) => mod.ChatPanel),
  { ssr: false }
);

export function ChatWidget() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [wasOpened, setWasOpened] = useState(false);
  const [atRest, setAtRest] = useState(true);
  const close = useCallback(() => setIsOpen(false), []);

  // The home hero uses the full width for the name, so the launcher waits for a scroll.
  useEffect(() => {
    const sync = () => setAtRest(window.scrollY < window.innerHeight * 0.35);
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    return () => window.removeEventListener('scroll', sync);
  }, [pathname]);

  const tucked = pathname === '/' && atRest && !isOpen;
  const isId = lang === 'id';
  const label = isOpen
    ? isId ? 'Tutup asisten chat' : 'Close chat assistant'
    : isId ? 'Buka asisten chat' : 'Open chat assistant';

  return (
    <div
      data-lenis-prevent
      inert={tucked}
      className={cn(
        'fixed right-5 bottom-5 z-50 flex flex-col items-end transition-transform duration-500 ease-out-expo md:right-7 md:bottom-7',
        tucked && 'translate-y-[calc(100%+2rem)]'
      )}
    >
      {wasOpened && <ChatPanel isOpen={isOpen} onClose={close} />}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={label}
        onClick={() => {
          setWasOpened(true);
          setIsOpen((open) => !open);
        }}
        className="inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-spark text-ink shadow-[0_6px_24px_rgb(11_22_56/0.28)] outline-ink transition-colors duration-300 hover:bg-white"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
