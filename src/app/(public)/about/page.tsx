import type { Metadata } from 'next';
import { getBrands, getSiteSettings } from '@/lib/queries/portfolio.queries';
import { ScrubWords } from '@/components/motion/ScrubWords';
import { Unfold } from '@/components/motion/Unfold';
import { FooterBookend } from '@/components/public/FooterBookend';
import { Journey } from '@/components/public/Journey';
import { CmsText, T } from '@/components/public/LanguageProvider';
import { PillButton } from '@/components/public/PillButton';
import { PublicNavbar } from '@/components/public/PublicNavbar';
import { StackLogo } from '@/components/ui/StackLogo';

export const metadata: Metadata = {
  title: 'About — Argandhi.',
  description:
    'Faqih Rafasha Argandhi — Full-Stack Developer, UNESA Informatics student, and Asah AI Engineer cohort.',
};

export default async function AboutPage() {
  const [settings, brands] = await Promise.all([getSiteSettings(), getBrands()]);

  return (
    <main>
      <PublicNavbar
        brandName={settings.brand_name || 'Argandhi.'}
        ctaUrl={settings.cta_url || '#contact'}
      />

      <header className="bg-sky">
        <div className="shell pt-32 pb-20 md:pt-48 md:pb-28">
          <h1 className="display unfold-in text-[clamp(46px,9.4vw,164px)]">
            <T en="Engineering With Clarity" id="Membangun Dengan Jelas" />
          </h1>
          <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end">
            <p className="max-w-[32em] text-[19px] leading-[1.45] md:col-span-7 md:text-[25px]">
              <CmsText
                value={settings.about_description}
                fallbackEn="Full-Stack Developer in Surabaya turning ideas into fast, reliable web and mobile apps."
                fallbackId="Full-Stack Developer di Surabaya yang mengubah ide menjadi aplikasi web & mobile cepat."
              />
            </p>
            <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
              <PillButton href="/projects">
                <T en="View projects" id="Lihat proyek" />
              </PillButton>
              <PillButton href="/#contact" tone="paper">
                <T en="Contact me" id="Hubungi saya" />
              </PillButton>
            </div>
          </div>
        </div>
      </header>

      <section className="shell pt-24 md:pt-40">
        <h2 className="display max-w-[12em] text-[clamp(38px,6vw,92px)]">
          <Unfold>
            <T en="Experience & Education" id="Pengalaman & Pendidikan" />
          </Unfold>
        </h2>
        <div className="mt-16 md:mt-28">
          <Journey />
        </div>
      </section>

      <section className="shell py-28 md:py-52">
        <ScrubWords
          en="Good software is simple, fast, and built to last."
          id="Software yang baik itu simpel, cepat, dan tahan lama."
        />
      </section>

      <section className="relative rounded-t-[28px] bg-spark pt-20 pb-28 md:pt-32 md:pb-40">
        <div className="shell">
          <h2 className="display text-[clamp(38px,6vw,92px)]">
            <Unfold>Tech Stack</Unfold>
          </h2>
          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 md:mt-20 md:grid-cols-4 md:gap-y-12">
            {brands.map((brand) => (
              <li key={brand.id} className="flex items-center gap-3 md:gap-4">
                <StackLogo
                  name={brand.name}
                  logoUrl={brand.logo_url}
                  className="h-7 w-7 md:h-9 md:w-9"
                />
                <span className="title min-w-0 text-[19px] md:text-[26px]">{brand.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="relative -mt-7 overflow-hidden rounded-t-[28px]">
        <FooterBookend settings={settings} showContactGrid={false} />
      </div>
    </main>
  );
}
