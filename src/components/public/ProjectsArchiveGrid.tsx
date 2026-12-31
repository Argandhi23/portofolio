'use client';

import { useMemo, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { flushSync } from 'react-dom';
import { LayoutGrid, List, Search } from 'lucide-react';
import type { ProjectSummary } from '@/types/database.types';
import { pickLocalized } from '@/lib/i18n/localized';
import { themeStyle } from '@/lib/project-theme';
import { cn } from '@/lib/utils';
import { ScrollTrigger } from '@/components/motion/gsap';
import { useLanguage } from '@/components/public/LanguageProvider';
import { ProjectIndexRow } from '@/components/public/ProjectIndexRow';
import { ProjectShot } from '@/components/public/ProjectShot';

type ViewMode = 'grid' | 'list';

/** Lets cards glide to their new places where the browser supports it. */
function withTransition(update: () => void) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !document.startViewTransition) {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
}

export function ProjectsArchiveGrid({ projects }: { projects: ProjectSummary[] }) {
  const { lang } = useLanguage();
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [view, setView] = useState<ViewMode>('grid');

  const categories = useMemo(() => {
    const labels = new Map<string, string>();
    for (const project of projects) {
      const key = pickLocalized(project.category, 'en').trim();
      if (key && !labels.has(key)) labels.set(key, pickLocalized(project.category, lang).trim());
    }
    return [
      { key: 'All', label: lang === 'id' ? 'Semua' : 'All' },
      ...Array.from(labels, ([key, label]) => ({ key, label })),
    ];
  }, [projects, lang]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (category !== 'All' && pickLocalized(project.category, 'en').trim() !== category) {
        return false;
      }
      if (!q) return true;
      return [project.title, project.category, project.summary]
        .map((field) => pickLocalized(field, lang))
        .concat(project.tech_stack)
        .some((text) => text.toLowerCase().includes(q));
    });
  }, [projects, category, query, lang]);

  const change = (update: () => void) => {
    withTransition(update);
    window.requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  return (
    <div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label={lang === 'id' ? 'Saring proyek per kategori' : 'Filter projects by category'}
          className="flex flex-wrap gap-x-6 gap-y-1"
        >
          {categories.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={category === key}
              onClick={() => change(() => setCategory(key))}
              className={cn(
                'relative min-h-11 cursor-pointer text-[17px] font-semibold transition-opacity duration-300',
                'after:absolute after:inset-x-0 after:bottom-1.5 after:h-[3px] after:origin-left after:bg-cobalt after:transition-transform after:duration-500 after:ease-out-expo',
                category === key
                  ? 'after:scale-x-100'
                  : 'opacity-75 after:scale-x-0 hover:opacity-100'
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <div className="relative min-w-0 flex-1 lg:w-72">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-0 h-5 w-5 -translate-y-1/2"
            />
            <input
              type="search"
              aria-label="Search projects by title or tech stack"
              placeholder={lang === 'id' ? 'Cari proyek...' : 'Search projects...'}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="field pl-8!"
            />
          </div>
          <div
            role="group"
            aria-label={lang === 'id' ? 'Tampilan arsip' : 'Archive layout'}
            className="flex"
          >
            {(
              [
                ['grid', LayoutGrid, 'Grid'],
                ['list', List, 'List'],
              ] as const
            ).map(([mode, Icon, label]) => (
              <button
                key={mode}
                type="button"
                aria-label={label}
                aria-pressed={view === mode}
                onClick={() => change(() => setView(mode))}
                className={cn(
                  'flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors duration-300',
                  view === mode ? 'bg-ink text-white' : 'hover:bg-ink/8'
                )}
              >
                <Icon className="h-5 w-5" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="py-28">
          <p className="title text-[30px] md:text-[44px]">
            {lang === 'id' ? 'Tidak ada proyek yang cocok' : 'No matching projects'}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="link mt-4 cursor-pointer text-[18px] font-semibold text-cobalt"
          >
            {lang === 'id' ? 'Tampilkan semua proyek' : 'Show all projects'}
          </button>
        </div>
      ) : view === 'list' ? (
        <ul className="mt-12 border-b border-ink/16">
          {visible.map((project) => (
            <li
              key={project.id}
              style={{ viewTransitionName: `work-${project.slug}` } as CSSProperties}
            >
              <ProjectIndexRow project={project} heading="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-12 grid gap-x-6 gap-y-6 md:grid-cols-2">
          {visible.map((project, i) => {
            const lead = i === 0 && visible.length % 2 === 1;
            return (
              <li
                key={project.id}
                style={{ viewTransitionName: `work-${project.slug}` } as CSSProperties}
                className={lead ? 'md:col-span-2' : undefined}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  style={themeStyle(project.slug)}
                  className="work-card flex h-full flex-col justify-between gap-10 overflow-hidden rounded-[28px] bg-(--sheet-bg) px-6 pt-7 text-(--sheet-fg) md:px-10 md:pt-10"
                >
                  <div>
                    <p className="text-[15px] font-medium md:text-[17px]">
                      {pickLocalized(project.category, lang)}
                    </p>
                    <h2 className="title mt-2 text-[32px] md:text-[48px]">
                      {pickLocalized(project.title, lang)}
                    </h2>
                    <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.5] md:text-[18px]">
                      {pickLocalized(project.summary, lang)}
                    </p>
                  </div>
                  <ProjectShot
                    src={project.thumbnail_url}
                    alt=""
                    eager={i === 0}
                    sizes={lead ? '(min-width: 1480px) 1270px, 88vw' : '(min-width: 768px) 42vw, 84vw'}
                    className="mt-auto rounded-b-none!"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
