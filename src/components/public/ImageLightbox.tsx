'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

interface ImageLightboxProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Interactive high-resolution lightbox modal for inspecting UI/architecture screenshots.
 * Uses React Portal into document.body to prevent containing-block traps caused by parent CSS transforms.
 */
export function ImageLightbox({
  src,
  alt,
  caption,
  className,
  children,
}: ImageLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    closeRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'Tab') {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const modal = open && mounted ? (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      data-lenis-prevent
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-100 flex cursor-zoom-out flex-col items-center justify-center gap-4 bg-ink/96 p-4 text-white md:p-8"
    >
      <button
        type="button"
        ref={closeRef}
        aria-label="Close image preview"
        onClick={() => setOpen(false)}
        className="absolute top-4 right-4 z-10 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-spark md:top-6 md:right-6"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="pop-in relative h-[76svh] w-full max-w-[1400px]">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain select-none"
          sizes="100vw"
          unoptimized={src.startsWith('data:') || src.endsWith('.svg')}
        />
      </div>
      <p className="max-w-2xl text-center text-[16px]">{caption || alt}</p>
    </div>
  ) : null;

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        aria-label={`Zoom image: ${alt}`}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className={cn(
          'relative w-full cursor-zoom-in',
          className
        )}
      >
        {children}
      </div>

      {mounted && typeof document !== 'undefined' && modal
        ? createPortal(modal, document.body)
        : null}
    </>
  );
}
