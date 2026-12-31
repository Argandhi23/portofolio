'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, MOTION_OK } from '@/components/motion/gsap';

/**
 * Drives the stacked project panels. Stacking itself is CSS `position: sticky`; the
 * zero-height `[data-sheet-mark]` before each panel gives ScrollTrigger a trigger
 * that never sticks, so positions stay correct wherever a refresh happens.
 */
export function ProjectSheets({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);

    mm.add(`${MOTION_OK} and (min-height: 560px)`, () => {
      const marks = gsap.utils.toArray<HTMLElement>('[data-sheet-mark]');
      const sheets = gsap.utils.toArray<HTMLElement>('[data-sheet]');

      const fit = () =>
        sheets.forEach((sheet) => {
          const spare = Math.min(0, window.innerHeight - sheet.offsetHeight);
          sheet.style.setProperty('--sheet-top', `${spare}px`);
        });
      const resize = new ResizeObserver(fit);
      sheets.forEach((sheet) => resize.observe(sheet));

      sheets.forEach((sheet, i) => {
        const previous = sheets[i - 1];
        const timeline = gsap.timeline({
          defaults: { ease: 'none', duration: 1 },
          scrollTrigger: {
            trigger: marks[i],
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        });

        timeline
          .fromTo(
            sheet.querySelector('[data-sheet-title]'),
            { scaleX: 0.4 },
            { scaleX: 1, duration: 0.75, ease: 'power2.out' },
            0.25
          )
          .fromTo(
            sheet.querySelector('[data-sheet-shot]'),
            { yPercent: 34, rotate: 5, scale: 0.9 },
            { yPercent: 0, rotate: 0, scale: 1, ease: 'power1.out' },
            0
          )
          // Docked panels fill the screen, so their rounded corners close up.
          .fromTo(
            sheet,
            { borderRadius: '28px 28px 0px 0px' },
            { borderRadius: '0px 0px 0px 0px', duration: 0.1 },
            0.9
          );

        if (previous) {
          timeline
            .to(previous.querySelector('[data-sheet-body]'), { yPercent: -9, scale: 0.95 }, 0)
            .to(previous.querySelector('[data-sheet-shade]'), { opacity: 0.45 }, 0);
        }
      });

      // Keyboard focus can land on a panel that later ones cover: bring it to the front.
      const onFocus = (event: FocusEvent) => {
        const target = event.target as HTMLElement;
        const i = sheets.findIndex((sheet) => sheet.contains(target));
        if (i < 0 || !target.matches(':focus-visible')) return;
        const top = marks[i].getBoundingClientRect().top;
        const next = (marks[i + 1] ?? root.nextElementSibling ?? root).getBoundingClientRect().top;
        if (top <= 1 && next >= window.innerHeight - 1) return;
        window.scrollTo({ top: top + window.scrollY, behavior: 'instant' });
      };
      root.addEventListener('focusin', onFocus);

      return () => {
        resize.disconnect();
        root.removeEventListener('focusin', onFocus);
      };
    });

    return () => mm.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}
