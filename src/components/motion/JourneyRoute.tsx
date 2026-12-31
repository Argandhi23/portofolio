'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, MOTION_OK, ScrollTrigger } from '@/components/motion/gsap';

/**
 * Draws one continuous line through every `[data-stop-dot]` inside, following the
 * scroll. The path is measured from the layout, so it fits any width or language.
 */
export function JourneyRoute({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const svg = root.querySelector('svg')!;
    const paths = Array.from(svg.querySelectorAll('path'));
    const drawn = paths[1];
    const dots = Array.from(root.querySelectorAll<HTMLElement>('[data-stop-dot]'));
    let stops: number[] = [];
    let progress = 1;

    const paint = () => {
      drawn.style.strokeDashoffset = String(1 - progress);
      const total = drawn.getTotalLength();
      dots.forEach((dot, i) => {
        dot.dataset.passed = String(progress * total >= (stops[i] ?? 0) - 1);
      });
    };

    const measure = () => {
      const box = root.getBoundingClientRect();
      svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
      let d = '';
      stops = dots.map((dot, i) => {
        const rect = dot.getBoundingClientRect();
        const x = rect.left + rect.width / 2 - box.left;
        const y = rect.top + rect.height / 2 - box.top;
        if (i === 0) {
          d = `M${x} ${y}`;
        } else {
          // Straight down past the previous stop's text, then sweep across to this one.
          const previous = dots[i - 1].getBoundingClientRect();
          const px = previous.left + previous.width / 2 - box.left;
          const text = dots[i - 1].parentElement!.querySelector('[data-stop-text]')!;
          const from = text.getBoundingClientRect().bottom - box.top;
          const mid = (from + y) / 2;
          d += ` V${from} C${px} ${mid} ${x} ${mid} ${x} ${y}`;
        }
        drawn.setAttribute('d', d);
        return i === 0 ? 0 : drawn.getTotalLength();
      });
      paths.forEach((path) => path.setAttribute('d', d));
      paint();
    };

    const resize = new ResizeObserver(measure);
    resize.observe(root);

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      progress = 0;
      ScrollTrigger.create({
        trigger: root,
        start: 'top 65%',
        end: 'bottom 70%',
        onRefresh: (self) => {
          progress = self.progress;
          paint();
        },
        onUpdate: (self) => {
          progress = self.progress;
          paint();
        },
      });
      return () => {
        progress = 1;
        paint();
      };
    });

    return () => {
      resize.disconnect();
      mm.revert();
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <svg
        aria-hidden="true"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path stroke="var(--ink)" strokeOpacity="0.14" />
        <path stroke="var(--cobalt)" pathLength={1} strokeDasharray="1 1" />
      </svg>
      {children}
    </div>
  );
}
