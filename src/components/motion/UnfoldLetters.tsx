'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

/** Giant letters that unfold once, when they are scrolled into view. */
export function UnfoldLetters({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.dataset.letters = 'pending';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        root.dataset.letters = 'shown';
        observer.disconnect();
      },
      { threshold: 0.25 }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  let index = 0;
  return (
    <span ref={ref} aria-hidden="true" className={className}>
      {text.split(' ').map((word) => (
        <span key={word} className="block whitespace-nowrap md:inline-block md:not-last:mr-[0.2em]">
          {Array.from(word).map((char) => (
            <span
              key={index}
              data-letter
              className="letter"
              style={{ '--i': index++ } as CSSProperties}
            >
              {char}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}
