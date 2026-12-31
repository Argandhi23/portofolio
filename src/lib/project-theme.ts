import type { CSSProperties } from 'react';

export interface ProjectTheme {
  /** Full-bleed field colour used behind the project. */
  bg: string;
  /** Text colour on top of `bg` (always >= 4.5:1). */
  fg: string;
}

/** Colours sampled from each client's own brand, so every project keeps its identity. */
const THEME_BY_SLUG: Record<string, ProjectTheme> = {
  alparfume: { bg: '#CFC9C1', fg: '#171411' },
  griyanesa: { bg: '#FFD08A', fg: '#231502' },
  vetsy: { bg: '#A9E2DC', fg: '#06292A' },
  'kubik-society': { bg: '#1713D6', fg: '#FFFFFF' },
  'villa-pondok-rumi': { bg: '#2C4A3B', fg: '#F7EFE3' },
  'belajar-animasi': { bg: '#D3CCFA', fg: '#171033' },
  'desa-bogem': { bg: '#0B6B45', fg: '#FFFFFF' },
  craftbyhanifa: { bg: '#F8BED2', fg: '#380D1E' },
  'sistem-paket-warga': { bg: '#C5D4EE', fg: '#10244A' },
  prabaswara: { bg: '#DCC27E', fg: '#1E1808' },
  sumberwangi: { bg: '#E9C62B', fg: '#171300' },
  fajartrans: { bg: '#0D1B52', fg: '#FFFFFF' },
};

/** Used for projects added later from the admin panel. */
const FALLBACK_THEMES: readonly ProjectTheme[] = [
  { bg: '#B7D6FF', fg: '#0B1638' },
  { bg: '#FFC531', fg: '#0B1638' },
  { bg: '#BFE6C8', fg: '#08291A' },
  { bg: '#D3CCFA', fg: '#171033' },
  { bg: '#0B1638', fg: '#FFFFFF' },
];

export function getProjectTheme(slug: string): ProjectTheme {
  const known = THEME_BY_SLUG[slug];
  if (known) return known;

  let hash = 0;
  for (const char of slug) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return FALLBACK_THEMES[hash % FALLBACK_THEMES.length];
}

/** The project's colours as CSS variables, read by `.sheet`, `.index-row` and buttons. */
export function themeStyle(slug: string): CSSProperties {
  const { bg, fg } = getProjectTheme(slug);
  return { '--sheet-bg': bg, '--sheet-fg': fg } as CSSProperties;
}
