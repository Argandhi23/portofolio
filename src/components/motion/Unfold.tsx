'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

let observer: IntersectionObserver | null = null;

/** One shared observer for every reveal on the page. */
function observe(element: HTMLElement) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target.firstElementChild as HTMLElement | null;
        if (target?.dataset.unfold) target.dataset.unfold = 'shown';
        if (target?.dataset.wipe) target.dataset.wipe = 'shown';
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  );
  observer.observe(element);
  return () => observer?.unobserve(element);
}

interface UnfoldProps {
  children: ReactNode;
  /** `unfold` stretches text open, `wipe` uncovers media from the bottom. */
  effect?: 'unfold' | 'wipe';
  delay?: number;
  className?: string;
}

/**
 * The site's reveal. The wrapper is observed (never transformed) so measuring is
 * stable, and the hidden state is applied after mount so no-JS readers see everything.
 */
export function Unfold({
  children,
  effect = 'unfold',
  delay = 0,
  className,
}: UnfoldProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrapper = ref.current;
    const target = wrapper?.firstElementChild as HTMLElement | null;
    if (!wrapper || !target) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Already on screen at load: leave it alone, a late hide would flash.
    const rect = wrapper.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) return;

    target.dataset[effect] = 'pending';
    return observe(wrapper);
  }, [effect]);

  return (
    <span ref={ref} className={`block ${className ?? ''}`}>
      <span
        className="block"
        style={{ '--delay': `${delay}ms` } as CSSProperties}
      >
        {children}
      </span>
    </span>
  );
}
