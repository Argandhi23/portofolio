import Link from 'next/link';
import type { ProjectSummary } from '@/types/database.types';
import { themeStyle } from '@/lib/project-theme';
import { CmsText } from '@/components/public/LanguageProvider';
import { ProjectShot } from '@/components/public/ProjectShot';

export function ProjectIndexRow({
  project,
  heading: Heading = 'h3',
}: {
  project: ProjectSummary;
  heading?: 'h2' | 'h3';
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      style={themeStyle(project.slug)}
      className="index-row grid grid-cols-[1fr_auto] items-center gap-5 py-5 md:grid-cols-[1.25fr_1fr_180px] md:gap-8 md:py-6"
    >
      <div>
        <Heading className="title text-[24px] md:text-[38px]">
          <CmsText value={project.title} />
        </Heading>
        <p className="mt-1 text-[15px]">
          <CmsText value={project.category} />
        </p>
      </div>
      <p className="hidden max-w-[38ch] text-[16px] leading-[1.45] md:block">
        <CmsText value={project.summary} />
      </p>
      <div className="index-thumb w-24 md:w-[180px]">
        <ProjectShot
          src={project.thumbnail_url}
          alt=""
          sizes="180px"
          className="rounded-lg!"
        />
      </div>
    </Link>
  );
}
