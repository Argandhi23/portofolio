'use client';

import { useCallback, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { gsap, MOTION_OK, ScrollTrigger } from '@/components/motion/gsap';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

interface NameGateProps {
  /** Two halves of the name; the window opens between them. */
  halves: [string, string];
  /** What screen readers and search engines get instead of the letters. */
  label: ReactNode;
  intro: ReactNode;
  /** Columns of screenshots seen through the window. */
  wall: ReactNode;
  /** Shown once the window fills the screen. */
  reveal: ReactNode;
}

/**
 * The hero. The gap inside the name is a window on the work. Scrolling widens the
 * window, its edges push the letters off screen, and the wall of projects takes over.
 */
export function NameGate({ halves, label, intro, wall, reveal }: NameGateProps) {
  const rootRef = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const opening = useRef(0);

  const draw = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const stage = root.querySelector<HTMLElement>('[data-gate-stage]')!;
    const slot = root.querySelector<HTMLElement>('[data-gate-slot]')!;
    const windowEl = root.querySelector<HTMLElement>('[data-gate-window]')!;
    const wallEl = root.querySelector<HTMLElement>('[data-gate-wall]')!;
    const revealEl = root.querySelector<HTMLElement>('[data-gate-reveal]')!;
    const introEl = root.querySelector<HTMLElement>('[data-gate-intro]')!;
    const column = wallEl.children[1] as HTMLElement | undefined;
    const [first, second] = root.querySelectorAll<HTMLElement>('[data-gate-half]');

    const stageRect = stage.getBoundingClientRect();
    const slotRect = slot.getBoundingClientRect();
    const W = stageRect.width;
    const H = stageRect.height;
    const s = {
      l: slotRect.left - stageRect.left,
      r: slotRect.right - stageRect.left,
      t: slotRect.top - stageRect.top,
      b: slotRect.bottom - stageRect.top,
    };
    const inline = second.offsetTop === first.offsetTop;

    const p = progress.current;
    const e = easeInOut(clamp01(p / 0.8));
    const left = lerp(s.l, 0, e);
    const right = lerp(s.r, W, e);
    const top = lerp(s.t, 0, e);
    const bottom = lerp(s.b, H, e);
    // On load the window grows out of its own centre line.
    const closed = ((bottom - top) / 2) * (1 - opening.current);
    const radius = lerp(Math.min(22, (s.b - s.t) * 0.16), 0, e);

    windowEl.style.clipPath = `inset(${(top + closed).toFixed(1)}px ${(W - right).toFixed(1)}px ${(H - bottom + closed).toFixed(1)}px ${left.toFixed(1)}px round ${radius.toFixed(1)}px)`;

    if (inline) {
      first.style.transform = `translate3d(${(left - s.l).toFixed(1)}px,0,0)`;
      second.style.transform = `translate3d(${(right - s.r).toFixed(1)}px,0,0)`;
    } else {
      first.style.transform = `translate3d(0,${(top - s.t).toFixed(1)}px,0)`;
      second.style.transform = `translate3d(${(left - s.l).toFixed(1)}px,0,0)`;
    }
    // On phones the first half rises through the intro, so the intro clears the way.
    introEl.style.opacity = inline ? '' : (1 - clamp01((p - 0.06) / 0.16)).toFixed(2);

    // Scale the wall so its middle column exactly fills the slot, then grow to full size.
    const k0 = column ? (s.r - s.l) / column.offsetWidth : 0.4;
    const k = lerp(k0, 1, e);
    const x = lerp((s.l + s.r) / 2 - (k0 * W) / 2, 0, e);
    const y = lerp((s.t + s.b) / 2 - (k0 * H) / 2, 0, e);
    wallEl.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${k.toFixed(4)})`;

    const shown = clamp01((p - 0.66) / 0.22);
    revealEl.style.opacity = shown.toFixed(3);
    revealEl.style.setProperty('--open', (1 - (1 - shown) ** 3).toFixed(3));
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const slot = root.querySelector<HTMLElement>('[data-gate-slot]')!;

    const resize = new ResizeObserver(draw);
    resize.observe(slot);
    resize.observe(root);

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.to(opening, {
        current: 1,
        duration: 0.9,
        delay: 0.35,
        ease: 'expo.out',
        onUpdate: draw,
      });
      const trigger = ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: () => `+=${window.innerHeight * 1.3}`,
        onUpdate: (self) => {
          progress.current = self.progress;
          draw();
        },
        onRefresh: (self) => {
          progress.current = self.progress;
          draw();
        },
      });
      // The columns slide past each other with the scroll and rest when it rests.
      const strips = gsap.utils.toArray<HTMLElement>('[data-gate-wall] > * > *', root);
      strips.forEach((strip, i) => {
        const tile = 100 / Math.max(1, strip.children.length);
        const direction = i % 2 === 0 ? -1 : 1;
        gsap.fromTo(
          strip,
          { y: 0, yPercent: -direction * tile * 0.5 },
          {
            yPercent: direction * tile * 1.5,
            ease: 'none',
            scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true },
          }
        );
      });
      return () => trigger.kill();
    });
    mm.add('(prefers-reduced-motion: reduce)', () => {
      progress.current = 0;
      opening.current = 1;
      draw();
    });

    return () => {
      resize.disconnect();
      mm.revert();
    };
  }, [draw]);

  const letters = (text: string, offset: number) =>
    Array.from(text).map((char, i) => (
      <span
        key={i}
        data-letter
        className="letter"
        style={{ '--i': i + offset } as CSSProperties}
      >
        {char}
      </span>
    ));

  return (
    <section ref={rootRef} id="home" className="gate">
      <div data-gate-stage className="gate-stage text-ink">
        <div className="shell flex h-full flex-col justify-between pt-28 pb-[max(28px,3.4vw)] md:pt-32">
          <div data-gate-intro>{intro}</div>
          <h1
            className="gate-name"
            style={
              {
                '--letters': halves[0].length + halves[1].length,
                '--long': halves[0].length,
              } as CSSProperties
            }
          >
            <span className="sr-only">{label}</span>
            <span aria-hidden="true" data-gate-half className="gate-half gate-half-a">
              {letters(halves[0], 0)}
            </span>
            <span aria-hidden="true" data-gate-half className="gate-half gate-half-b">
              {letters(halves[1], halves[0].length)}
            </span>
            <span aria-hidden="true" data-gate-slot className="gate-slot" />
          </h1>
        </div>

        <div data-gate-window aria-hidden="true" className="gate-window">
          <div data-gate-wall className="gate-wall">
            {wall}
          </div>
          <div
            data-gate-reveal
            style={{ opacity: 0 }}
            className="absolute inset-0 flex items-center bg-ink/85 text-white"
          >
            <div
              className="shell origin-left"
              style={{ transform: 'scaleX(calc(0.5 + var(--open, 0) * 0.5))' }}
            >
              {reveal}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
