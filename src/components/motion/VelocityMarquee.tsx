'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, MOTION_OK, ScrollTrigger } from '@/components/motion/gsap';

/** An endless strip that travels with the scroll, both ways, and rests when it rests. */
export function VelocityMarquee({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      const track = root.firstElementChild as HTMLElement;
      const first = track.firstElementChild as HTMLElement;
      let width = first.offsetWidth;
      let x = 0;
      let speed = 0;

      const resize = new ResizeObserver(() => {
        width = first.offsetWidth;
      });
      resize.observe(first);

      const tick = (_time: number, delta: number) => {
        if (Math.abs(speed) < 1) return;
        x = (x + speed * (Math.min(delta, 50) / 1000)) % width;
        speed *= 0.92;
        const shift = x > 0 ? x - width : x;
        track.style.transform = `translate3d(${shift.toFixed(1)}px,0,0)`;
      };

      const trigger = ScrollTrigger.create({
        trigger: root,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => {
          gsap.ticker.remove(tick);
          if (self.isActive) gsap.ticker.add(tick);
        },
        onUpdate: (self) => {
          speed = gsap.utils.clamp(-1400, 1400, -self.getVelocity() * 0.4);
        },
      });
      if (trigger.isActive) gsap.ticker.add(tick);

      return () => {
        gsap.ticker.remove(tick);
        resize.disconnect();
        track.style.removeProperty('transform');
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="overflow-hidden motion-reduce:overflow-x-auto">
      <div className="marquee-track">
        <div className="flex shrink-0">{children}</div>
        <div aria-hidden="true" className="flex shrink-0 motion-reduce:hidden">
          {children}
        </div>
      </div>
    </div>
  );
}
