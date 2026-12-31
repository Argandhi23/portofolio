'use client';

import { useMemo } from 'react';
import { pickLocalized } from '@/lib/i18n/localized';
import { parseCaseStudyMarkdown } from '@/lib/markdown';
import { useLanguage } from '@/components/public/LanguageProvider';

function ListItem({ text }: { text: string }) {
  const colon = text.indexOf(':');
  if (colon <= 0 || colon >= 70) return <p>{text}</p>;
  return (
    <>
      <p className="text-[19px] font-semibold md:text-[22px]">{text.slice(0, colon)}</p>
      <p className="mt-1">{text.slice(colon + 1).trim()}</p>
    </>
  );
}

export function CaseStudyArticle({
  rawContent,
}: {
  rawContent: string | null | undefined;
}) {
  const { lang } = useLanguage();
  const markdown = pickLocalized(rawContent, lang);
  const blocks = useMemo(() => parseCaseStudyMarkdown(markdown), [markdown]);
  const chapters = blocks.flatMap((block, index) =>
    block.type === 'h2' ? [{ index, id: `chapter-${index}`, title: block.text }] : []
  );

  if (blocks.length === 0) {
    return (
      <article className="shell pb-24 text-[18px]">
        {lang === 'id' ? 'Detail proyek segera hadir.' : 'Case study details coming soon.'}
      </article>
    );
  }

  return (
    <article className="shell grid gap-10 pb-24 md:pb-36 lg:grid-cols-12">
      {chapters.length > 1 && (
        <nav
          aria-label="Case study chapters"
          className="hidden self-start text-[17px] lg:sticky lg:top-28 lg:col-span-4 lg:block"
        >
          <ul className="space-y-3">
            {chapters.map((chapter) => (
              <li key={chapter.id}>
                <a href={`#${chapter.id}`} className="link font-medium">
                  {chapter.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className="text-[17px] leading-[1.6] md:text-[19px] lg:col-span-7 lg:col-start-5">
        {blocks.map((block, index) => {
          const key = `${lang}-${index}`;
          switch (block.type) {
            case 'h2':
              return (
                <h2
                  key={key}
                  id={`chapter-${index}`}
                  className="title mt-16 mb-5 scroll-mt-28 text-[30px] first:mt-0 md:mt-24 md:text-[44px]"
                >
                  {block.text}
                </h2>
              );
            case 'h3':
              return (
                <h3 key={key} className="title mt-10 mb-3 text-[22px] md:text-[26px]">
                  {block.text}
                </h3>
              );
            case 'ul':
              return (
                <ul key={key} className="border-b border-ink/16">
                  {block.items.map((item, i) => (
                    <li key={i} className="border-t border-ink/16 py-5">
                      <ListItem text={item} />
                    </li>
                  ))}
                </ul>
              );
            default:
              return (
                <p key={key} className="mb-5 max-w-[62ch]">
                  {block.text}
                </p>
              );
          }
        })}
      </div>
    </article>
  );
}
