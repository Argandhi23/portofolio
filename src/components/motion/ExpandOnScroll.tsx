'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, MOTION_OK } from '@/components/motion/gsap';

/** Media that starts inset and opens to its full width as it scrolls up the screen. */
export function ExpandOnScroll({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        root,
        { clipPath: 'inset(0% 9% 12% 9% round 24px)' },
        {
          clipPath: 'inset(-1% -1% -1% -1% round 24px)',
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top 85%', end: 'top 25%', scrub: true },
        }
      );
    });
    return () => mm.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}
