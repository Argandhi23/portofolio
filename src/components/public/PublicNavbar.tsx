'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PillButton } from '@/components/public/PillButton';
import { LanguageToggle, useLanguage } from '@/components/public/LanguageProvider';
import { PUBLIC_COPY, tPick } from '@/lib/i18n/dictionary';
import { cn } from '@/lib/utils';

interface PublicNavbarProps {
  brandName: string;
  ctaUrl?: string;
  /** Text colour while the bar is transparent at the top of the page. */
  topColor?: string;
}

function MenuBars({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-6 w-6 overflow-visible">
      {[-4.5, 4.5].map((offset) => (
        <line
          key={offset}
          x1="2"
          y1="12"
          x2="22"
          y2="12"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          style={{
            transformOrigin: '12px 12px',
            transform: open
              ? `translateY(0px) rotate(${offset < 0 ? 45 : -45}deg)`
              : `translateY(${offset}px) rotate(0deg)`,
            transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      ))}
    </svg>
  );
}

export function PublicNavbar({
  brandName,
  ctaUrl = '#contact',
  topColor = 'var(--ink)',
}: PublicNavbarProps) {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = pathname === '/';
  const anchor = (hash: string) => (isHome ? hash : `/${hash}`);

  const links = [
    { label: PUBLIC_COPY.nav.home, href: '/', active: isHome },
    { label: PUBLIC_COPY.nav.about, href: '/about', active: pathname === '/about' },
    {
      label: PUBLIC_COPY.nav.projects,
      href: '/projects',
      active: pathname.startsWith('/projects'),
    },
    { label: PUBLIC_COPY.nav.services, href: anchor('#services'), active: false },
    { label: PUBLIC_COPY.nav.contact, href: anchor('#contact'), active: false },
  ].map((link) => ({ ...link, label: tPick(link.label, lang) }));

  // Solid once scrolled; steps aside while reading down, returns on the way up.
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const sync = () => {
      frame = 0;
      const y = window.scrollY;
      setSolid(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 160);
        last = y;
      }
    };
    const onScroll = () => {
      frame ||= window.requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 768px)');
    const close = () => setOpen(false);
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', close);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', close);
    };
  }, [open]);

  const goHome = (event: React.MouseEvent) => {
    setOpen(false);
    if (isHome) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '/');
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-60 transition-transform duration-500 ease-out-expo focus-within:translate-y-0',
          hidden && !open ? '-translate-y-full' : 'translate-y-0'
        )}
      >
        <div className="shell pt-3 md:pt-4">
          <div
            style={{ color: solid || open ? 'var(--ink)' : topColor }}
            className={cn(
              'flex h-14 items-center justify-between rounded-full transition-[background-color,padding,color] duration-500 ease-out-expo',
              solid && !open ? 'bg-paper px-5 md:pr-2 md:pl-6' : 'bg-transparent px-0'
            )}
          >
            <Link href="/" onClick={goHome} className="title text-[21px]">
              {brandName}
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-1 text-[15px] font-medium md:flex"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={link.href === '/' ? goHome : undefined}
                  aria-current={link.active ? 'page' : undefined}
                  className={cn(
                    'relative px-3 py-2',
                    'after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:bg-current after:transition-opacity after:duration-300',
                    link.active
                      ? 'after:opacity-100'
                      : 'after:opacity-0 hover:after:opacity-50'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-3 text-[14px] md:flex">
              <LanguageToggle />
              <PillButton
                href={ctaUrl.startsWith('#') ? anchor(ctaUrl) : ctaUrl}
                className="min-h-10! px-5! text-[14px]! max-lg:hidden!"
              >
                {tPick(PUBLIC_COPY.nav.cta, lang)}
              </PillButton>
            </div>

            <button
              type="button"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="-mr-2 inline-flex h-11 w-11 cursor-pointer items-center justify-center md:hidden"
            >
              <MenuBars open={open} />
            </button>
          </div>
        </div>
      </header>

      <div
        inert={!open}
        style={{
          clipPath: open
            ? 'circle(150% at calc(100% - 42px) 40px)'
            : 'circle(0% at calc(100% - 42px) 40px)',
        }}
        className={cn(
          'fixed inset-0 z-55 flex flex-col justify-between overflow-y-auto overscroll-contain bg-sky px-5 pt-28 pb-8 text-ink md:hidden',
          'transition-[clip-path,visibility] duration-700 ease-out-expo',
          open ? 'visible' : 'invisible'
        )}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col">
          {links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={link.href === '/' ? goHome : () => setOpen(false)}
              aria-current={link.active ? 'page' : undefined}
              style={{ transitionDelay: open ? `${120 + i * 45}ms` : '0ms' }}
              className={cn(
                'display origin-left py-2 text-[clamp(40px,13vw,60px)] transition-[transform,opacity] duration-700 ease-out-expo',
                open ? 'scale-x-100' : 'scale-x-50 opacity-0',
                open && (link.active ? 'opacity-100' : 'opacity-75')
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center justify-between gap-4 pt-8">
          <LanguageToggle className="text-[16px]" />
          <div onClick={() => setOpen(false)}>
            <PillButton href={ctaUrl.startsWith('#') ? anchor(ctaUrl) : ctaUrl}>
              {tPick(PUBLIC_COPY.nav.cta, lang)}
            </PillButton>
          </div>
        </div>
      </div>
    </>
  );
}
