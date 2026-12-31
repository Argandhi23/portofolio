import type { Metadata, Viewport } from 'next';
import { Mona_Sans } from 'next/font/google';
import { getPublicEnv } from '@/lib/env';
import { LanguageProvider } from '@/components/public/LanguageProvider';
import './globals.css';

// One variable family; the width axis drives the site's unfolding type.
const monaSans = Mona_Sans({
  variable: '--font-mona',
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
});

const siteUrl = (() => {
  try {
    return getPublicEnv().NEXT_PUBLIC_SITE_URL;
  } catch {
    return 'http://localhost:3000';
  }
})();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Faqih Rafasha Argandhi (Argandhi.) — Software Developer',
    template: '%s',
  },
  description:
    'Portfolio of Faqih Rafasha Argandhi — Full-Stack Web, Flutter Mobile APK, and AI Developer.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Argandhi.',
    title: 'Faqih Rafasha Argandhi (Argandhi.) — Software Developer',
    description:
      'Web applications, Flutter mobile APKs, and AI software by Faqih Rafasha Argandhi.',
  },
};

export const viewport: Viewport = {
  themeColor: '#b7d6ff',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${monaSans.variable} antialiased`}>
      <body className="flex min-h-screen flex-col bg-paper font-sans text-ink selection:bg-spark selection:text-ink">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
