import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export type ButtonTone = 'ink' | 'paper' | 'spark' | 'current';

/** Resting colours plus the colour that floods in on hover. */
export function buttonTone(tone: ButtonTone): {
  className: string;
  style: CSSProperties;
} {
  const tones = {
    ink: ['bg-ink text-white', 'var(--spark)', 'var(--ink)'],
    paper: ['bg-white text-ink', 'var(--spark)', 'var(--ink)'],
    spark: ['bg-spark text-ink', '#ffffff', 'var(--ink)'],
    // Inherits a project's own colours.
    current: [
      'bg-(--sheet-fg) text-(--sheet-bg)',
      'var(--spark)',
      'var(--ink)',
    ],
  } as const;
  const [className, hover, hoverFg] = tones[tone];
  return {
    className,
    style: { '--btn-hover': hover, '--btn-hover-fg': hoverFg } as CSSProperties,
  };
}

interface PillButtonProps {
  href: string;
  children: ReactNode;
  tone?: ButtonTone;
  external?: boolean;
  className?: string;
}

export function PillButton({
  href,
  children,
  tone = 'ink',
  external = false,
  className,
}: PillButtonProps) {
  const { className: toneClass, style } = buttonTone(tone);
  const props = { className: cn('btn', toneClass, className), style };

  if (external || /^(https?:|mailto:|tel:|#)/.test(href)) {
    return (
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}
