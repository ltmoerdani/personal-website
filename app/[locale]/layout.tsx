import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { HtmlLang } from '@/components/HtmlLang';
import { display, text } from '@/components/home/fonts';

import {
  locales,
  defaultLocale,
  localeHtmlLang,
  siteBaseUrl,
  type Locale,
} from '@/i18n/config';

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
      ? 'Oci Moerdani · Kepala produk paruh waktu (Fractional CPO), Jakarta'
      : 'Oci Moerdani · Part-time head of product (Fractional CPO), Jakarta';
  const description =
    active === 'id'
      ? 'Saya membantu bisnis menentukan software yang benar-benar dibutuhkan, merencanakannya dengan urutan yang tepat, dan memimpin pembangunannya sampai berjalan. Dua puluh tahun di dunia digital; co-founder Reka Cipta Digital.'
      : 'I help businesses work out what software they actually need, plan it in the right order, and lead the build until it runs. Twenty years in digital work; co-founder of Reka Cipta Digital.';

  // hreflang alternates — every page declares both locale variants.
  const path = ''; // root; sub-pages will override metadata via their own generateMetadata
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [l, `${siteBaseUrl}/${l}${path}`]),
  );
  languages['x-default'] = `${siteBaseUrl}/${defaultLocale}${path}`;

  return {
    title,
    description,
    metadataBase: new URL(siteBaseUrl),
    alternates: {
      canonical: `${siteBaseUrl}/${active}${path}`,
      languages,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: localeHtmlLang[active].replace('-', '_'),
      siteName: 'ltmoerdani.com',
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(locales, locale)) {
    notFound();
  }

  const active = locale as Locale;
  // Enable static rendering for this locale segment.
  setRequestLocale(active);

  return (
    <div lang={localeHtmlLang[active]} className={`${display.variable} ${text.variable}`}>
      <HtmlLang lang={localeHtmlLang[active]} />
      <NextIntlClientProvider>{children}</NextIntlClientProvider>
    </div>
  );
}
