import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPublicEnv } from '@/lib/env';
import { pickLocalized } from '@/lib/i18n/localized';
import {
  getNextPublishedProject,
  getProjectBySlug,
  getPublishedProjects,
  getSiteSettings,
} from '@/lib/queries/portfolio.queries';
import { resolveGalleryCaption } from '@/lib/queries/project-fallbacks';
import { formatDisplayDomain, isMobileProject } from '@/lib/utils';
import { getProjectTheme, themeStyle } from '@/lib/project-theme';
import { PUBLIC_COPY } from '@/lib/i18n/dictionary';
import { ExpandOnScroll } from '@/components/motion/ExpandOnScroll';
import { Unfold } from '@/components/motion/Unfold';
import { CaseStudyArticle } from '@/components/public/CaseStudyArticle';
import { FooterBookend } from '@/components/public/FooterBookend';
import { ImageLightbox } from '@/components/public/ImageLightbox';
import { JsonLd } from '@/components/public/JsonLd';
import { CmsText, T } from '@/components/public/LanguageProvider';
import { PhoneFrame } from '@/components/public/PhoneFrame';
import { PillButton } from '@/components/public/PillButton';
import { ProjectShot } from '@/components/public/ProjectShot';
import { PublicNavbar } from '@/components/public/PublicNavbar';
import { ReadingProgressBar } from '@/components/public/ReadingProgressBar';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  try {
    const projects = await getPublishedProjects();
    return projects.map((project) => ({ slug: project.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found — Argandhi.',
    };
  }

  const cleanTitle = pickLocalized(project.title, 'en');
  const cleanSummary = pickLocalized(project.summary, 'en');

  return {
    title: `${cleanTitle} — Argandhi.`,
    description: cleanSummary || `${cleanTitle} by Faqih Rafasha Argandhi.`,
    openGraph: {
      title: cleanTitle,
      description: cleanSummary || undefined,
      images: project.thumbnail_url ? [project.thumbnail_url] : undefined,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const [project, settings, nextProject] = await Promise.all([
    getProjectBySlug(slug),
    getSiteSettings(),
    getNextPublishedProject(slug),
  ]);

  if (!project) {
    notFound();
  }

  const { NEXT_PUBLIC_SITE_URL } = getPublicEnv();
  const brandName = settings?.brand_name || 'Argandhi.';
  const gallery = project.gallery_urls ?? [];
  const cleanTitleEn = pickLocalized(project.title, 'en');
  const cleanSummaryEn = pickLocalized(project.summary, 'en');
  const isMobile = isMobileProject(project);

  const caseStudySchema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: cleanTitleEn,
    description: cleanSummaryEn || undefined,
    url: `${NEXT_PUBLIC_SITE_URL}/projects/${project.slug}`,
    author: {
      '@type': 'Person',
      name: 'Faqih Rafasha Argandhi',
    },
    keywords: project.tech_stack?.join(', '),
  };

  return (
    <main>
      <JsonLd data={caseStudySchema} />
      <ReadingProgressBar />
      <PublicNavbar
        brandName={brandName}
        ctaUrl={settings?.cta_url || '#contact'}
        topColor={getProjectTheme(project.slug).fg}
      />

      {/* The project's own colour, ending halfway behind its screenshot */}
      <div style={themeStyle(project.slug)}>
        <header className="bg-(--sheet-bg) text-(--sheet-fg)">
          <div className="shell pt-28 pb-12 md:pt-40 md:pb-16">
            <p className="text-[16px] font-medium md:text-[19px]">
              <Link href="/projects" className="link">
                <T {...PUBLIC_COPY.nav.projects} />
              </Link>
              <span aria-hidden="true"> / </span>
              <CmsText value={project.category} />
            </p>
            <h1 className="display unfold-in mt-4 text-[clamp(44px,9.4vw,164px)]">
              <CmsText value={project.title} />
            </h1>
            <div className="mt-7 grid gap-8 md:mt-10 md:grid-cols-12 md:items-end">
              {project.summary && (
                <p className="max-w-[40em] text-[19px] leading-[1.45] md:col-span-7 md:text-[25px]">
                  <CmsText value={project.summary} />
                </p>
              )}
              <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
                {project.project_url && (
                  <PillButton href={project.project_url} tone="current" external>
                    <T en="Visit the site" id="Buka situs" />
                  </PillButton>
                )}
                {project.apk_url && (
                  <PillButton href={project.apk_url} tone="current" external>
                    <T en="Download APK" id="Unduh APK" />
                  </PillButton>
                )}
                {project.github_url && (
                  <PillButton href={project.github_url} tone="current" external>
                    <T en="Source code" id="Kode sumber" />
                  </PillButton>
                )}
              </div>
            </div>
          </div>
        </header>

        {project.thumbnail_url && (
          <div className="bg-[linear-gradient(var(--sheet-bg)_50%,transparent_50%)]">
            <div className="shell">
              <ExpandOnScroll>
                <ImageLightbox src={project.thumbnail_url} alt={cleanTitleEn}>
                  <ProjectShot
                    src={project.thumbnail_url}
                    alt={cleanTitleEn}
                    sizes="(min-width: 1480px) 1352px, 92vw"
                    eager
                  />
                </ImageLightbox>
              </ExpandOnScroll>
            </div>
          </div>
        )}
      </div>

      <dl className="shell grid grid-cols-2 gap-x-8 gap-y-8 py-16 text-[17px] md:grid-cols-4 md:py-28 md:text-[19px]">
        {project.client_name && (
          <div>
            <dt className="text-[15px] text-ink/75">
              <T en="Client" id="Klien" />
            </dt>
            <dd className="mt-1 font-semibold">{project.client_name}</dd>
          </div>
        )}
        <div>
          <dt className="text-[15px] text-ink/75">
            <T en="Category" id="Kategori" />
          </dt>
          <dd className="mt-1 font-semibold">
            <CmsText value={project.category} />
          </dd>
        </div>
        {project.project_url && (
          <div className="min-w-0">
            <dt className="text-[15px] text-ink/75">
              <T en="Live at" id="Situs" />
            </dt>
            <dd className="mt-1 font-semibold">
              <a
                href={project.project_url}
                target="_blank"
                rel="noopener noreferrer"
                className="link break-words"
              >
                {formatDisplayDomain(project.project_url, project.slug)}
              </a>
            </dd>
          </div>
        )}
        {project.tech_stack?.length > 0 && (
          <div className="col-span-2 md:col-span-1">
            <dt className="text-[15px] text-ink/75">
              <T en="Built with" id="Dibuat dengan" />
            </dt>
            <dd className="mt-1 font-semibold">{project.tech_stack.join(', ')}</dd>
          </div>
        )}
      </dl>

      <CaseStudyArticle rawContent={project.content} />

      {gallery.length > 0 && (
        <section
          id="gallery"
          style={themeStyle(project.slug)}
          className="bg-(--sheet-bg) pt-20 pb-28 text-(--sheet-fg) md:pt-32 md:pb-40"
        >
          <div className="shell">
            <h2 className="display text-[clamp(38px,6vw,92px)]">
              <Unfold>
                <T en="Screenshots" id="Tampilan Sistem" />
              </Unfold>
            </h2>
            <div
              className={
                isMobile
                  ? 'mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-20 md:grid-cols-4 md:gap-x-8 md:gap-y-16'
                  : 'mt-12 grid gap-x-8 gap-y-12 md:mt-20 md:grid-cols-2 md:gap-y-16'
              }
            >
              {gallery.map((image, i) => {
                const en = resolveGalleryCaption(project, i, 'en');
                const id = resolveGalleryCaption(project, i, 'id');
                const wide = !isMobile && gallery.length % 2 === 1 && i === 0;
                return (
                  <figure key={image} className={wide ? 'md:col-span-2' : undefined}>
                    <Unfold effect="wipe" delay={(i % 2) * 90}>
                      {isMobile ? (
                        <PhoneFrame src={image} alt={en} />
                      ) : (
                        <ImageLightbox src={image} alt={en}>
                          <ProjectShot
                            src={image}
                            alt={en}
                            sizes={
                              wide
                                ? '(min-width: 1480px) 1352px, 92vw'
                                : '(min-width: 768px) 46vw, 92vw'
                            }
                          />
                        </ImageLightbox>
                      )}
                    </Unfold>
                    <figcaption
                      className={`mt-4 text-[16px] font-medium md:text-[18px] ${isMobile ? 'text-center' : ''}`}
                    >
                      <T en={en} id={id} />
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {nextProject && (
        <Link
          href={`/projects/${nextProject.slug}`}
          style={themeStyle(nextProject.slug)}
          className="next-project relative -mt-7 block rounded-t-[28px] bg-(--sheet-bg) text-(--sheet-fg)"
        >
          <div className="shell grid gap-10 pt-20 pb-28 md:grid-cols-12 md:items-center md:pt-32 md:pb-40">
            <div className="md:col-span-7">
              <p className="text-[17px] font-medium md:text-[20px]">
                <T en="Next project" id="Proyek berikutnya" />
              </p>
              <h2 className="display mt-3 text-[clamp(42px,7vw,116px)]">
                <CmsText value={nextProject.title} />
              </h2>
            </div>
            <div className="md:col-span-5">
              <ProjectShot
                src={nextProject.thumbnail_url}
                alt=""
                sizes="(min-width: 768px) 38vw, 92vw"
              />
            </div>
          </div>
        </Link>
      )}

      <div className="relative -mt-7 overflow-hidden rounded-t-[28px]">
        <FooterBookend settings={settings} showContactGrid={false} />
      </div>
    </main>
  );
}
