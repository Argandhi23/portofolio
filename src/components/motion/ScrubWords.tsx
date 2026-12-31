'use client';

import { useEffect, useRef } from 'react';
import { gsap, MOTION_OK } from '@/components/motion/gsap';
import { useLanguage } from '@/components/public/LanguageProvider';

/** A sentence that inks itself in, word by word, as it is scrolled through. */
export function ScrubWords({ en, id }: { en: string; id: string }) {
  const { lang } = useLanguage();
  const ref = useRef<HTMLParagraphElement>(null);
  const text = lang === 'id' ? id : en;

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        '[data-word]',
        { opacity: 0.18 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.5,
          scrollTrigger: { trigger: root, start: 'top 82%', end: 'top 32%', scrub: true },
        }
      );
    });
    return () => mm.revert();
  }, [text]);

  return (
    <p ref={ref} className="display text-[clamp(36px,6.6vw,108px)]">
      {text.split(' ').map((word, i) => (
        <span key={`${lang}-${i}`} data-word>
          {word}{' '}
        </span>
      ))}
    </p>
  );
}
