import { getPublicEnv } from '@/lib/env';
import { pickLocalized } from '@/lib/i18n/localized';
import { PUBLIC_COPY } from '@/lib/i18n/dictionary';
import {
  getSiteSettings,
  getServices,
  getBrands,
  getPublishedProjects,
} from '@/lib/queries/portfolio.queries';
import type { ProjectSummary } from '@/types/database.types';
import { NameGate } from '@/components/motion/NameGate';
import { ScrubWords } from '@/components/motion/ScrubWords';
import { Unfold } from '@/components/motion/Unfold';
import { VelocityMarquee } from '@/components/motion/VelocityMarquee';
import { FooterBookend } from '@/components/public/FooterBookend';
import { Journey } from '@/components/public/Journey';
import { JsonLd } from '@/components/public/JsonLd';
import { CmsText, T } from '@/components/public/LanguageProvider';
import { PillButton } from '@/components/public/PillButton';
import { ProjectShot } from '@/components/public/ProjectShot';
import { PublicNavbar } from '@/components/public/PublicNavbar';
import { ServicesSection } from '@/components/public/ServicesSection';
import { WorkHeading, WorkSection } from '@/components/public/WorkSection';
import { StackLogo } from '@/components/ui/StackLogo';

/** "Argandhi." -> ["Argan", "dhi"]: the window opens between the two halves. */
function splitName(brandName: string): [string, string] {
  const letters = Array.from(brandName.replace(/\.$/, '').trim() || 'Argandhi');
  const cut = Math.max(1, Math.ceil(letters.length * 0.6));
  return [letters.slice(0, cut).join(''), letters.slice(cut).join('')];
}

/** Three drifting columns; the middle one is what the closed window shows. */
function ScreenshotWall({ projects }: { projects: ProjectSummary[] }) {
  const shots = projects.filter((project) => project.thumbnail_url);
  // Every column needs at least four tiles to cover a tall screen while it drifts.
  const columns = [1, 0, 2].map((offset) => {
    const own = shots.filter((_, i) => i % 3 === offset);
    if (own.length === 0) return [];
    return Array.from({ length: Math.max(4, own.length) }, (_, i) => own[i % own.length]);
  });
  return columns.map((column, i) => (
    <div key={i} className="gate-col">
      <div>
        {[...column, ...column].map((project, j) => (
          <div key={j} className="gate-tile">
            <ProjectShot
              src={project.thumbnail_url}
              alt=""
              sizes="(min-width: 900px) 24vw, 50vw"
              className="h-full rounded-none!"
            />
          </div>
        ))}
      </div>
    </div>
  ));
}

export default async function HomePage() {
  const [settings, services, brands, publishedProjects] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getBrands(),
    getPublishedProjects(),
  ]);

  const { NEXT_PUBLIC_SITE_URL } = getPublicEnv();
  const ctaUrl = settings.cta_url || '#contact';

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Faqih Rafasha Argandhi',
    alternateName: settings.brand_name || 'Argandhi.',
    url: NEXT_PUBLIC_SITE_URL,
    jobTitle:
      pickLocalized(settings.hero_title, 'en') || 'Software Developer',
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Universitas Negeri Surabaya (UNESA)',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Asah led by Dicoding (Supported by GoTo) — Next-Gen AI Engineer',
      },
      {
        '@type': 'HighSchool',
        name: 'MAN 2 Kota Madiun',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Surabaya',
      addressCountry: 'ID',
    },
    sameAs: settings.github_url ? [settings.github_url] : [],
    knowsAbout: [
      'Next.js',
      'React',
      'Vite',
      'NestJS',
      'TypeScript',
      'Prisma',
      'Supabase',
      'PostgreSQL',
      'GSAP',
      'Three.js',
      'Flutter',
      'Generative AI',
    ],
  };

  return (
    <main>
      <JsonLd data={personSchema} />
      <PublicNavbar brandName={settings.brand_name || 'Argandhi.'} ctaUrl={ctaUrl} />

      <NameGate
        halves={splitName(settings.brand_name || 'Argandhi.')}
        label={
          <>
            Faqih Rafasha Argandhi,{' '}
            <CmsText value={settings.hero_title} fallbackEn="Software Developer" />
          </>
        }
        intro={
          <div className="grid gap-6 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-6">
              <p className="text-[18px] font-medium md:text-[22px]">
                <CmsText
                  value={settings.hero_greeting}
                  fallbackEn="Hi, I'm Faqih Rafasha"
                  fallbackId="Halo, saya Faqih Rafasha"
                />
              </p>
              <p className="title mt-1 text-[clamp(34px,4.6vw,68px)]">
                <CmsText value={settings.hero_title} fallbackEn="Software Developer" />
              </p>
            </div>
            <div className="md:col-span-5 md:col-start-8">
              <p className="text-[17px] leading-[1.45] font-semibold md:text-[21px]">
                <CmsText
                  value={settings.hero_subtitle}
                  fallbackEn="Clean code. Fast products."
                  fallbackId="Kode bersih. Produk cepat."
                />
              </p>
              <p className="mt-1 max-w-[34ch] text-[17px] leading-[1.45] md:text-[21px]">
                <CmsText
                  value={settings.hero_description}
                  fallbackEn="Building web apps, Flutter APKs, and AI tools."
                  fallbackId="Membangun aplikasi web, APK Flutter, dan sistem AI."
                />
              </p>
              <PillButton href={ctaUrl} className="mt-5 lg:hidden!">
                <T {...PUBLIC_COPY.nav.cta} />
              </PillButton>
            </div>
          </div>
        }
        wall={<ScreenshotWall projects={publishedProjects} />}
        reveal={<WorkHeading decorative />}
      />

      <section id="projects" className="work-after-gate relative z-20">
        <WorkSection projects={publishedProjects} />
      </section>

      <section id="about" className="relative z-20 bg-paper">
        <div className="shell pt-20 pb-28 md:pt-32 md:pb-44">
          <ScrubWords
            en={PUBLIC_COPY.home.manifesto.en}
            id={PUBLIC_COPY.home.manifesto.id}
          />

          <div className="mt-24 grid gap-x-10 gap-y-16 md:mt-44 lg:grid-cols-12">
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <h2 className="title text-[clamp(32px,3.6vw,56px)]">
                <Unfold>
                  <CmsText
                    value={settings.about_heading}
                    fallbackEn="Building Practical Digital Products"
                    fallbackId="Membangun Produk Digital Fungsional"
                  />
                </Unfold>
              </h2>
              <p className="mt-5 max-w-[34em] text-[17px] leading-[1.55] md:text-[19px]">
                <CmsText
                  value={settings.about_description}
                  fallbackEn="Full-Stack Developer in Surabaya turning ideas into fast, reliable web and mobile apps."
                  fallbackId="Full-Stack Developer di Surabaya yang mengubah ide menjadi aplikasi web & mobile cepat."
                />
              </p>
              <PillButton href="/about" className="mt-8">
                <T {...PUBLIC_COPY.home.aboutCta} />
              </PillButton>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Journey short />
            </div>
          </div>
        </div>

        {brands.length > 0 && (
          <div className="pb-28 md:pb-40">
            <h2 className="sr-only">Tech Stack</h2>
            <VelocityMarquee>
              {brands.map((brand) => (
                <span
                  key={brand.id}
                  className="flex items-center gap-4 pr-12 md:gap-6 md:pr-20"
                >
                  <StackLogo
                    name={brand.name}
                    logoUrl={brand.logo_url}
                    className="h-9 w-9 md:h-16 md:w-16"
                  />
                  <span className="title text-[34px] whitespace-nowrap md:text-[68px]">
                    {brand.name}
                  </span>
                </span>
              ))}
            </VelocityMarquee>
          </div>
        )}
      </section>

      <section
        id="services"
        className="relative z-20 rounded-t-[28px] bg-ink pb-7 text-white"
      >
        <ServicesSection services={services} ctaUrl={ctaUrl} />
      </section>

      <div className="relative z-20">
        <FooterBookend settings={settings} />
      </div>
    </main>
  );
}
