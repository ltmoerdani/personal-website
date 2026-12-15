import { setRequestLocale } from 'next-intl/server';
import '@/components/home/styles/tokens.css';
import { display, text } from '@/components/home/fonts';
import { HomeNav } from '@/components/home/HomeNav';
import { Hero } from '@/components/home/Hero';
import { Ledger } from '@/components/home/Ledger';
import { Help } from '@/components/home/Help';
import { Practice } from '@/components/home/Practice';
import { Work } from '@/components/home/Work';
import { Method } from '@/components/home/Method';
import { Journey } from '@/components/home/Journey';
import { Proof } from '@/components/home/Proof';
import { Record } from '@/components/home/Record';
import { Closing } from '@/components/home/Closing';
import { Atmos } from '@/components/home/Atmos';
import { Lamp } from '@/components/home/Lamp';
import { siteBaseUrl } from '@/i18n/config';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Laksmana Tri Moerdani',
    alternateName: 'Oci Moerdani',
    jobTitle: 'Fractional CPO',
    url: `${siteBaseUrl}/${locale}`,
    image: `${siteBaseUrl}/profile.png`,
    email: 'mailto:hello@ltmoerdani.com',
    telephone: '+62816108641',
    address: { '@type': 'PostalAddress', addressLocality: 'Jakarta', addressCountry: 'ID' },
    worksFor: { '@type': 'Organization', name: 'Reka Cipta Digital' },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Institut Teknologi Bandung' },
      { '@type': 'CollegeOrUniversity', name: 'BINUS University' },
    ],
    award: [
      'Meet the Builders, Google Gen AI Academy APAC Edition 2026 — Novaliners selected among 1,000 builders',
      'PitchFest Series, AMSI 2023 — on behalf of Reka Cipta Digital',
      'Alpha Startups ID #Batch 1, 1337 Ventures 2016 — pre-accelerator',
      '2nd Winner Business Coach, SBM ITB ESTAR 2013',
    ],
    sameAs: ['https://www.linkedin.com/in/ltmoerdani'],
  };

  return (
    <div className={`home ${display.variable} ${text.variable}`}>
      <a href="#main" className="h-skip">
        {locale === 'id' ? 'Langsung ke konten' : 'Skip to content'}
      </a>
      <HomeNav />
      <main id="main">
        {/* Hero and figures share one daylight stage on the page's paper:
            pale light drifts behind both; the desk scene has its own column. */}
        <div className="h-stage h-stage--light has-atmos">
          <Atmos aurora paper grid lamp canvas />
          <Hero />
          <Ledger />
        </div>
        <Help />
        <Work />
        <Practice />
        <Method />
        <Journey />
        <Proof />
        <Record />
      </main>
      <Closing />
      <Lamp />
      <div className="h-grain" aria-hidden="true" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
    </div>
  );
}
