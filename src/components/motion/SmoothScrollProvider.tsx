'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/components/motion/gsap';

/**
 * Lenis on desktop pointers, native scrolling on touch and with reduced motion.
 * Lenis runs on GSAP's ticker so smoothing and scrubbed animations share one frame.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const isFirstPage = useRef(true);
  const isHistoryStep = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      isHistoryStep.current = true;
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(pointer: fine)');
    let stop: (() => void) | null = null;

    const start = () => {
      stop?.();
      stop = null;
      if (reduced.matches || !finePointer.matches) return;

      const lenis = new Lenis({
        autoRaf: false,
        lerp: 0.12,
        smoothWheel: true,
        syncTouch: false,
        anchors: true,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
      });
      const tick = (time: number) => lenis.raf(time * 1000);
      const unsubscribe = lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      lenisRef.current = lenis;

      stop = () => {
        gsap.ticker.remove(tick);
        unsubscribe();
        lenis.destroy();
        lenisRef.current = null;
      };
    };

    start();
    reduced.addEventListener('change', start);
    return () => {
      reduced.removeEventListener('change', start);
      stop?.();
    };
  }, []);

  // After a route change: go to the hash target (or the top) once layout and fonts settle.
  useEffect(() => {
    let cancelled = false;
    const cancel = () => {
      cancelled = true;
    };

    const settle = () => {
      if (cancelled) return;
      ScrollTrigger.refresh();
      lenisRef.current?.resize();

      const hash = window.location.hash;
      if (!hash || hash === '#home') return;
      let target: HTMLElement | null = null;
      try {
        target = document.getElementById(decodeURIComponent(hash.slice(1)));
      } catch {
        return; // Malformed fragment such as "#%"
      }
      if (!target) return;
      const top = target.getBoundingClientRect().top + window.scrollY;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(top, { immediate: true, force: true });
      } else {
        window.scrollTo({ top, behavior: 'instant' });
      }
    };

    // Reloads and Back/Forward keep the position the browser restores.
    const keepPosition = isFirstPage.current || isHistoryStep.current;
    isFirstPage.current = false;
    isHistoryStep.current = false;
    if (!window.location.hash && !keepPosition) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true, force: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    }

    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    events.forEach((name) =>
      window.addEventListener(name, cancel, { passive: true })
    );
    const frame = window.requestAnimationFrame(settle);
    const timer = window.setTimeout(settle, 160);
    void document.fonts.ready.then(settle);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, cancel));
    };
  }, [pathname]);

  return <>{children}</>;
}
