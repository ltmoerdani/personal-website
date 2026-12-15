import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import '@/components/home/styles/tokens.css';
import { display, text } from '@/components/home/fonts';
import { HomeNav } from '@/components/home/HomeNav';
import { Offers } from '@/components/home/Offers';
import { Closing } from '@/components/home/Closing';
import { Lamp } from '@/components/home/Lamp';
import { locales, defaultLocale, siteBaseUrl, type Locale } from '@/i18n/config';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const active = (hasLocale(locales, locale) ? locale : defaultLocale) as Locale;

  const title =
    active === 'id'
      ? 'Kerja sama · Oci Moerdani'
      : 'Work with me · Oci Moerdani';
  const description =
    active === 'id'
      ? 'Empat cara bekerja sama: sesi diagnosis, sesi untuk founder, kepala produk paruh waktu (Fractional CPO), dan dirancang sampai dibangun. Untuk siapa, apa yang Anda dapat, dan cara memulainya.'
      : 'Four ways to work together: a diagnosis session, founder sessions, a part-time head of product (Fractional CPO), and plan-and-build. Who each is for, what you get, and how to start.';

  const path = '/work-with-me';
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [l, `${siteBaseUrl}/${l}${path}`]),
  );
  languages['x-default'] = `${siteBaseUrl}/${defaultLocale}${path}`;

  return {
    title,
    description,
    metadataBase: new URL(siteBaseUrl),
    alternates: { canonical: `${siteBaseUrl}/${active}${path}`, languages },
    openGraph: { title, description, type: 'website', siteName: 'ltmoerdani.com' },
  };
}

export default async function WorkWithMePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className={`home ${display.variable} ${text.variable}`}>
      <a href="#main" className="h-skip">
        {locale === 'id' ? 'Langsung ke konten' : 'Skip to content'}
      </a>
      <HomeNav />
      <main id="main">
        <Offers />
      </main>
      <Closing />
      <Lamp />
      <div className="h-grain" aria-hidden="true" />
    </div>
  );
}
