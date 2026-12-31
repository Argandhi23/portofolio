'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, MOTION_OK, ScrollTrigger } from '@/components/motion/gsap';

/** Marks one `[data-row]` at a time as active while the list scrolls past. */
export function ActiveRows({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    mm.add(MOTION_OK, () => {
      root.dataset.live = 'true';
      const rows = gsap.utils.toArray<HTMLElement>('[data-row]');
      const update = (self: ScrollTrigger) => {
        // One row per equal slice of the list's trip through the middle of the screen.
        const current = self.isActive
          ? Math.min(rows.length - 1, Math.floor(self.progress * rows.length))
          : -1;
        rows.forEach((row, i) => {
          row.dataset.active = String(i === current);
        });
      };
      ScrollTrigger.create({
        trigger: root,
        start: 'top 60%',
        end: 'bottom 50%',
        onUpdate: update,
        onToggle: update,
        onRefresh: update,
      });
      return () => {
        delete root.dataset.live;
        rows.forEach((row) => delete row.dataset.active);
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="service-rows">
      {children}
    </div>
  );
}
