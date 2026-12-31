import Link from 'next/link';
import type { SiteSettings } from '@/types/database.types';
import { PUBLIC_COPY } from '@/lib/i18n/dictionary';
import { UnfoldLetters } from '@/components/motion/UnfoldLetters';
import { Unfold } from '@/components/motion/Unfold';
import { ContactForm } from '@/components/public/ContactForm';
import { CopyEmailButton } from '@/components/public/CopyEmailButton';
import { T } from '@/components/public/LanguageProvider';
import { PillButton } from '@/components/public/PillButton';

interface FooterBookendProps {
  settings: SiteSettings;
  showContactGrid?: boolean;
}

function formatWhatsAppDisplay(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (!digits.startsWith('62')) return phone;
  const local = `0${digits.slice(2)}`;
  return local.length >= 11
    ? `${local.slice(0, 4)}-${local.slice(4, 8)}-${local.slice(8)}`
    : local;
}

export function FooterBookend({
  settings,
  showContactGrid = true,
}: FooterBookendProps) {
  const brandName = settings.brand_name || 'Argandhi.';
  const email = settings.contact_email || 'argandhi23@gmail.com';
  const whatsapp = settings.whatsapp_number || '6285806912873';
  const github = settings.github_url || 'https://github.com/Argandhi23';
  const whatsappLink = `https://wa.me/${whatsapp.replace(/\D/g, '')}?text=Halo%20Faqih,%20saya%20ingin%20berdiskusi%20tentang%20proyek%20software`;

  return (
    <div id="contact" className="bg-ink">
      {showContactGrid && (
        <section className="relative -mt-7 rounded-t-[28px] bg-sky text-ink">
          <div className="shell grid gap-14 py-24 md:py-36 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-between gap-12 lg:col-span-6">
              <div>
                <h2 className="display text-[clamp(44px,7vw,116px)]">
                  <Unfold>
                    <T {...PUBLIC_COPY.home.contactHeading} />
                  </Unfold>
                </h2>
                <p className="mt-5 max-w-[30em] text-[18px] leading-[1.5] md:text-[21px]">
                  <T {...PUBLIC_COPY.home.contactLead} />
                </p>
              </div>

              <dl className="space-y-6 text-[18px] md:text-[22px]">
                <div>
                  <dt className="text-[15px]">WhatsApp</dt>
                  <dd className="mt-1 font-semibold">
                    <a className="link" href={whatsappLink} target="_blank" rel="noopener noreferrer">
                      {formatWhatsAppDisplay(whatsapp)}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[15px]">Email</dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2 font-semibold">
                    <a className="link break-all" href={`mailto:${email}`}>
                      {email}
                    </a>
                    <CopyEmailButton email={email} />
                  </dd>
                </div>
                <div>
                  <dt className="text-[15px]">GitHub</dt>
                  <dd className="mt-1 font-semibold">
                    <a className="link" href={github} target="_blank" rel="noopener noreferrer">
                      {github.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6 lg:pl-8">
              <ContactForm recipientEmail={email} whatsappNumber={whatsapp} />
            </div>
          </div>
        </section>
      )}

      <footer className="overflow-hidden text-white">
        <div className="shell pt-24 pb-24 md:pt-36 md:pb-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <p className="text-[20px] font-medium md:text-[26px]">
              <T {...PUBLIC_COPY.footer.bookendSub} />
            </p>
            <PillButton href={whatsappLink} tone="spark" external>
              <T {...PUBLIC_COPY.footer.openWa} />
            </PillButton>
          </div>
          <h2 className="mt-8 md:mt-6">
            <span className="sr-only">Let&apos;s Talk.</span>
            <UnfoldLetters text="Let's Talk." className="footer-name" />
          </h2>
          <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/20 pt-6 text-[15px] md:mt-20">
            <Link href="/" className="title text-[21px]">
              {brandName}
            </Link>
            <p className="text-white/80">
              &copy; {new Date().getFullYear()} {brandName}{' '}
              <T {...PUBLIC_COPY.footer.rights} />
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
