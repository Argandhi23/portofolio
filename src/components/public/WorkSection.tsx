import Link from 'next/link';
import type { ProjectSummary } from '@/types/database.types';
import { pickLocalized } from '@/lib/i18n/localized';
import { PUBLIC_COPY } from '@/lib/i18n/dictionary';
import { themeStyle } from '@/lib/project-theme';
import { formatDisplayDomain } from '@/lib/utils';
import { ProjectSheets } from '@/components/motion/ProjectSheets';
import { Unfold } from '@/components/motion/Unfold';
import { CmsText, T } from '@/components/public/LanguageProvider';
import { PillButton } from '@/components/public/PillButton';
import { ProjectIndexRow } from '@/components/public/ProjectIndexRow';
import { ProjectShot } from '@/components/public/ProjectShot';

const MAX_SHEETS = 6;

/** Splits the published list into full-screen panels and the compact index below them. */
function splitWork(projects: ProjectSummary[]) {
  const featured = projects.filter((project) => project.is_featured);
  const sheets = (featured.length > 0 ? featured : projects).slice(0, MAX_SHEETS);
  const shown = new Set(sheets.map((project) => project.id));
  return { sheets, rest: projects.filter((project) => !shown.has(project.id)) };
}

function Sheet({ project }: { project: ProjectSummary }) {
  const title = pickLocalized(project.title, 'en');
  const href = `/projects/${project.slug}`;

  return (
    <>
      <span data-sheet-mark aria-hidden="true" className="block h-0" />
      <article data-sheet className="sheet" style={themeStyle(project.slug)}>
        <div
          data-sheet-body
          className="shell flex flex-col justify-center gap-7 pt-20 pb-10 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:pt-24 lg:pb-14"
        >
          <div className="lg:col-span-5 lg:pr-4">
            <p className="text-[15px] font-medium md:text-[17px]">
              <CmsText value={project.category} />
              {project.client_name && project.client_name !== 'Personal Project' && (
                <T
                  en={` for ${project.client_name}`}
                  id={` untuk ${project.client_name}`}
                />
              )}
            </p>
            <h3
              data-sheet-title
              className="display mt-3 origin-left text-[clamp(42px,11vw,72px)] lg:text-[clamp(52px,5.4vw,96px)]"
            >
              <CmsText value={project.title} />
            </h3>
            {project.summary && (
              <p className="mt-4 max-w-[34em] text-[16px] leading-[1.5] md:mt-6 md:text-[19px]">
                <CmsText value={project.summary} />
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-9">
              <PillButton href={href} tone="current">
                <T en="Read the case study" id="Baca studi kasus" />
              </PillButton>
              {project.project_url && (
                <a
                  href={project.project_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link text-[15px] font-medium"
                >
                  {formatDisplayDomain(project.project_url)}
                </a>
              )}
            </div>
          </div>
          <Link
            href={href}
            tabIndex={-1}
            aria-hidden="true"
            className="sheet-shot block lg:col-span-7"
          >
            <div data-sheet-shot className="origin-bottom-right">
              <ProjectShot
                src={project.thumbnail_url}
                alt={title}
                sizes="(min-width: 1024px) 55vw, 92vw"
              />
            </div>
          </Link>
        </div>
        <div data-sheet-shade className="sheet-shade" />
      </article>
    </>
  );
}

export function WorkSection({ projects }: { projects: ProjectSummary[] }) {
  const { sheets, rest } = splitWork(projects);

  if (projects.length === 0) {
    return (
      <div className="shell bg-paper py-40">
        <h2 className="title text-[32px]">
          <T {...PUBLIC_COPY.home.emptyProjectsTitle} />
        </h2>
        <p className="mt-3">
          <T {...PUBLIC_COPY.home.emptyProjectsSub} />
        </p>
      </div>
    );
  }

  return (
    <>
      {/* With motion on, this heading is already on screen inside the hero's window. */}
      <div className="bg-ink text-white motion-safe:sr-only">
        <div className="shell py-20">
          <WorkHeading />
        </div>
      </div>

      <ProjectSheets>
        {sheets.map((project) => (
          <Sheet key={project.id} project={project} />
        ))}
      </ProjectSheets>

      {rest.length > 0 && (
        <div className="relative -mt-7 rounded-t-[28px] bg-paper pt-20 pb-24 md:pt-32 md:pb-36">
          <div className="shell">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-16">
              <h2 className="display text-[clamp(38px,6vw,92px)]">
                <Unfold>
                  <T {...PUBLIC_COPY.home.moreProjects} />
                </Unfold>
              </h2>
              <PillButton href="/projects">
                <T {...PUBLIC_COPY.home.projectsCta} />
              </PillButton>
            </div>
            <ul className="border-b border-ink/16">
              {rest.map((project) => (
                <li key={project.id}>
                  <ProjectIndexRow project={project} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}

/** `decorative` is the copy inside the hero's window, which assistive tech skips. */
export function WorkHeading({ decorative = false }: { decorative?: boolean }) {
  const Heading = decorative ? 'p' : 'h2';
  return (
    <>
      <Heading className="display text-[clamp(46px,9.4vw,164px)]">
        <T {...PUBLIC_COPY.home.projectsHeading} />
      </Heading>
      <p className="mt-5 max-w-[30em] text-[18px] leading-[1.45] md:mt-8 md:text-[26px]">
        <T {...PUBLIC_COPY.home.projectsLead} />
      </p>
    </>
  );
}
