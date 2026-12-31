import { describe, expect, it } from 'vitest';
import { getProjectTheme } from '@/lib/project-theme';
import { BUNDLED_PROJECTS, mergeBundledProjects } from '@/lib/queries/bundled-projects';

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

describe('bundled projects', () => {
  it('adds Villa and Kubik when the database does not have them yet', () => {
    const slugs = mergeBundledProjects([], BUNDLED_PROJECTS).map((project) => project.slug);
    expect(slugs).toContain('villa-pondok-rumi');
    expect(slugs).toContain('kubik-society');
  });

  it('lets the database version win once it exists, without duplicates', () => {
    const edited = { ...BUNDLED_PROJECTS[0], title: 'Edited in admin' };
    const merged = mergeBundledProjects([edited], BUNDLED_PROJECTS);
    const same = merged.filter((project) => project.slug === edited.slug);
    expect(same).toHaveLength(1);
    expect(same[0].title).toBe('Edited in admin');
  });
});

describe('project themes', () => {
  it('keeps text readable on every known and fallback colour', () => {
    const slugs = [
      'alparfume', 'griyanesa', 'vetsy', 'kubik-society', 'villa-pondok-rumi',
      'belajar-animasi', 'desa-bogem', 'craftbyhanifa', 'sistem-paket-warga',
      'prabaswara', 'sumberwangi', 'fajartrans',
      ...Array.from({ length: 30 }, (_, i) => `future-project-${i}`),
    ];
    for (const slug of slugs) {
      const { bg, fg } = getProjectTheme(slug);
      expect(contrast(bg, fg), slug).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('gives a project the same colour every time', () => {
    expect(getProjectTheme('new-one')).toEqual(getProjectTheme('new-one'));
  });
});
