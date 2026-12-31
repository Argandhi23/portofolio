import type { Metadata } from 'next';
import {
  getPublishedProjects,
  getSiteSettings,
} from '@/lib/queries/portfolio.queries';
import { PublicNavbar } from '@/components/public/PublicNavbar';
import { ProjectsArchiveGrid } from '@/components/public/ProjectsArchiveGrid';
import { FooterBookend } from '@/components/public/FooterBookend';
import { T } from '@/components/public/LanguageProvider';

export const metadata: Metadata = {
  title: 'Projects — Argandhi.',
  description:
    'Web applications, Flutter mobile APKs, and AI software by Faqih Rafasha Argandhi.',
};

export default async function ProjectsArchivePage() {
  const [projects, settings] = await Promise.all([
    getPublishedProjects(),
    getSiteSettings(),
  ]);

  const brandName = settings.brand_name || 'Argandhi.';

  return (
    <main>
      <PublicNavbar brandName={brandName} ctaUrl={settings.cta_url || '#contact'} />

      <header className="bg-sky">
        <div className="shell pt-32 pb-16 md:pt-48 md:pb-24">
          <h1 className="display unfold-in text-[clamp(46px,9.4vw,164px)]">
            <T en="Selected Works" id="Daftar Proyek" />
          </h1>
          <p className="mt-6 max-w-[32em] text-[19px] leading-[1.45] md:mt-9 md:text-[25px]">
            <T
              en={`${projects.length} web apps, mobile APKs, and AI systems.`}
              id={`${projects.length} aplikasi web, APK mobile, dan sistem AI.`}
            />
          </p>
        </div>
      </header>

      <section className="shell pt-10 pb-32 md:pt-14 md:pb-44">
        <ProjectsArchiveGrid projects={projects} />
      </section>

      <div className="relative -mt-7 overflow-hidden rounded-t-[28px]">
        <FooterBookend settings={settings} showContactGrid={false} />
      </div>
    </main>
  );
}
