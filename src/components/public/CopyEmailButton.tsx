'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '@/components/public/LanguageProvider';

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const { lang } = useLanguage();

  useEffect(() => {
    if (!copied && !copyFailed) return;
    const timer = window.setTimeout(() => { setCopied(false); setCopyFailed(false); }, 2000);
    return () => window.clearTimeout(timer);
  }, [copied, copyFailed]);

  const handleCopy = async () => {
    setCopied(false);
    setCopyFailed(false);
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopyFailed(true);
    }
  };

  const isId = lang === 'id';
  const label = copied
    ? isId ? 'Tersalin' : 'Copied'
    : copyFailed
      ? isId ? 'Gagal menyalin' : 'Copy failed'
      : isId ? 'Salin' : 'Copy';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      title={isId ? 'Salin email' : 'Copy email'}
      className="cursor-pointer rounded-full border-[1.5px] border-current px-4 py-1.5 text-[14px] font-semibold transition-colors duration-300 hover:bg-ink hover:text-white"
    >
      {label}
    </button>
  );
}
