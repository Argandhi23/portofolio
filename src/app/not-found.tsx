import Link from 'next/link';
import { UnfoldLetters } from '@/components/motion/UnfoldLetters';
import { T } from '@/components/public/LanguageProvider';
import { PillButton } from '@/components/public/PillButton';

export default function NotFound() {
  return (
    <main
      className="flex min-h-svh flex-col justify-between overflow-hidden bg-sky"
    >
      <div className="shell pt-7">
        <Link href="/" className="title text-[21px]">
          Argandhi.
        </Link>
      </div>
      <UnfoldLetters text="404" className="shell display text-[min(44vw,62svh)]!" />
      <div className="shell flex flex-wrap items-end justify-between gap-8 pb-10">
        <div>
          <h1 className="title text-[32px] md:text-[48px]">
            <T en="Page Not Found" id="Halaman Tidak Ditemukan" />
          </h1>
          <p className="mt-2 text-[18px]">
            <T
              en="The page you're looking for doesn't exist."
              id="Halaman yang kamu cari tidak tersedia."
            />
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <PillButton href="/">
            <T en="Back to home" id="Kembali ke beranda" />
          </PillButton>
          <PillButton href="/projects" tone="paper">
            <T en="See projects" id="Lihat proyek" />
          </PillButton>
        </div>
      </div>
    </main>
  );
}
