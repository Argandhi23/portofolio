import type { Service } from '@/types/database.types';
import { pickLocalized } from '@/lib/i18n/localized';
import { PUBLIC_COPY } from '@/lib/i18n/dictionary';
import { ActiveRows } from '@/components/motion/ActiveRows';
import { Unfold } from '@/components/motion/Unfold';
import { CmsText, T } from '@/components/public/LanguageProvider';
import { PillButton } from '@/components/public/PillButton';

interface ServiceCopy {
  en: string;
  id: string;
  tools: string;
}

function getServiceCopy(rawTitle: string): ServiceCopy {
  const title = pickLocalized(rawTitle, 'en').toLowerCase();

  if (title.includes('web')) {
    return {
      en: 'Fast, scalable web apps and custom CMS dashboards.',
      id: 'Aplikasi web cepat dan dashboard CMS kustom.',
      tools: 'Next.js, Supabase, Admin CMS',
    };
  }
  if (/mobile|apk|flutter/.test(title)) {
    return {
      en: 'Smooth cross-platform mobile apps and Android APKs.',
      id: 'Aplikasi mobile responsif dan rilis APK Android.',
      tools: 'Flutter, Android APK, Realtime API',
    };
  }
  if (/\bai\b|data|intelligence/.test(title)) {
    return {
      en: 'Practical AI workflows and smart business automation.',
      id: 'Integrasi fitur AI praktis dan otomasi kerja.',
      tools: 'LLM API, Automation, Data Pipelines',
    };
  }
  if (/ui|ux|design|maint/.test(title)) {
    return {
      en: 'Clean interfaces, speed tuning, and ongoing support.',
      id: 'Antarmuka bersih, optimasi kecepatan, dan pemeliharaan.',
      tools: 'Tailwind UI, Caching, Maintenance',
    };
  }
  return {
    en: 'Clean full-stack architecture built for reliability.',
    id: 'Arsitektur full-stack bersih yang andal.',
    tools: 'TypeScript, Backend, Cloud',
  };
}

export function ServicesSection({
  services,
  ctaUrl,
}: {
  services: Service[];
  ctaUrl: string;
}) {
  return (
    <div className="shell py-24 md:py-40">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
        <div>
          <h2 className="display text-[clamp(44px,8vw,132px)]">
            <Unfold>
              <T {...PUBLIC_COPY.home.servicesHeading} />
            </Unfold>
          </h2>
          <p className="mt-5 max-w-[34em] text-[18px] leading-[1.5] text-white/85 md:text-[21px]">
            <T {...PUBLIC_COPY.home.servicesLead} />
          </p>
        </div>
        <PillButton href={ctaUrl} tone="paper">
          <T {...PUBLIC_COPY.home.servicesCta} />
        </PillButton>
      </div>

      <ActiveRows>
        {services.map((service) => {
          const copy = getServiceCopy(service.title);
          return (
            <div
              key={service.id}
              data-row
              className="service-row grid gap-3 border-t border-white/20 py-8 md:grid-cols-12 md:items-center md:gap-8 md:py-12"
            >
              <h3 className="service-title display text-[clamp(32px,4.6vw,76px)] md:col-span-8">
                <CmsText value={service.title} />
              </h3>
              <div className="service-copy md:col-span-4">
                <p className="text-[17px] leading-[1.5] md:text-[19px]">
                  <T en={copy.en} id={copy.id} />
                </p>
                <p className="mt-2 text-[15px] text-white/75">{copy.tools}</p>
              </div>
            </div>
          );
        })}
      </ActiveRows>
    </div>
  );
}
