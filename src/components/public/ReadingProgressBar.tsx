'use client';

import { useEffect, useRef } from 'react';
import { ScrollTrigger } from '@/components/motion/gsap';

export function ReadingProgressBar() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const paint = (progress: number) => {
      if (ref.current) ref.current.style.transform = `scaleX(${progress.toFixed(4)})`;
    };
    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => paint(self.progress),
      onRefresh: (self) => paint(self.progress),
    });
    return () => trigger.kill();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ transform: 'scaleX(0)' }}
      className="pointer-events-none fixed inset-x-0 top-0 z-70 h-1 origin-left bg-cobalt"
    />
  );
}
