import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { locales, defaultLocale, siteBaseUrl, type Locale } from '@/i18n/config';
import { CaseFooter } from '@/components/CaseFooter';
import {
  CaseStat,
  CaseStatGrid,
  CaseSection,
  CaseQuote,
  CaseScreenshot,
} from '@/components/CasePrimitives';
import { T } from '@/components/T';
import { DocShell } from '@/components/doc/DocShell';
import { DocHero } from '@/components/doc/DocHero';
import '@/components/home/styles/doc-pro-archery.css';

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
      ? 'PRO Archery · Studi kasus · Oci Moerdani'
      : 'PRO Archery · Case study · Oci Moerdani';
  const description =
    active === 'id'
      ? 'Retailer perlengkapan panahan profesional Indonesia. Tidak ada fungsi produk sebelum saya mulai. Roadmap, tim, dan prioritas semuanya dimulai dari sini.'
      : "Indonesia's professional archery equipment retailer. No product function existed before I started. The roadmap, the team, the priorities all began here.";

  const path = '/case/pro-archery';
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

const phases = [
  {
    num: '01',
    titleEn: 'Internal inventory',
    titleId: 'Inventori internal',
    bodyEn:
      'Started November 2024: products, locations and stock movements. The record every later phase reads from.',
    bodyId:
      'Dimulai November 2024: produk, lokasi, dan pergerakan stok. Catatan yang dibaca semua fase sesudahnya.',
  },
  {
    num: '02',
    titleEn: 'Multi-store transactions',
    titleId: 'Transaksi multi-toko',
    bodyEn:
      'Stock transfers between locations through 2025, then a point of sale that knows which branch it is selling from.',
    bodyId:
      'Transfer stok antarlokasi sepanjang 2025, lalu kasir yang tahu dari cabang mana ia menjual.',
  },
  {
    num: '03',
    titleEn: 'Warehouse-to-storefront UX',
    titleId: 'UX gudang-ke-etalase',
    bodyEn:
      'From August 2026, public inventory APIs, so the storefront only shows what the warehouse actually holds.',
    bodyId:
      'Sejak Agustus 2026, API inventori publik, sehingga etalase hanya menampilkan yang benar-benar ada di gudang.',
  },
  {
    num: '04',
    titleEn: 'Consumer e-commerce platform',
    titleId: 'Platform e-commerce konsumen',
    bodyEn:
      'What the business asked for first — shipped last, on purpose. In production as a trial since September 2026; online checkout is not open yet.',
    bodyId:
      'Ini yang pertama diminta bisnis, tapi sengaja saya rilis paling akhir. Berjalan di production sebagai uji coba sejak September 2026; checkout online belum dibuka.',
    featured: true,
  },
];

export default async function ProArcheryCase({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <DocShell
      footer={
        <CaseFooter
          next={{ href: '/case/myarchery', en: 'Next: MyArchery.id', id: 'Berikutnya: MyArchery.id' }}
        />
      }
    >
      <DocHero
        noteEn="Case study · Fractional CPO · Oct 2024 – present"
        noteId="Studi kasus · Fractional CPO · Okt 2024 – sekarang"
        titleEn="PRO Archery"
        titleId="PRO Archery"
        ledeEn="Indonesia's professional archery equipment retailer. No product function existed before I started. The roadmap, the team, the priorities all began here."
        ledeId="Retailer perlengkapan panahan profesional Indonesia. Tidak ada fungsi produk sebelum saya mulai. Roadmap, tim, dan prioritas semuanya dimulai dari sini."
      >
        <CaseStatGrid>
          <CaseStat value="700+" labelEn="Products in the live catalogue" labelId="Produk di katalog live" />
          <CaseStat value="4" labelEn="Phases" labelId="Fase" />
          <CaseStat value="Sep 2026" labelEn="Consumer trial" labelId="Uji coba konsumen" />
        </CaseStatGrid>
      </DocHero>

      <CaseSection
        titleEn="The wrong first move"
        titleId="Langkah pertama yang keliru"
      >
        <p>
          <T
            en="I initially wanted to start with the consumer platform, since that's what the business was asking for. It took two months of looking at the inventory mess to realize the consumer platform would just expose the same chaos with a nicer interface."
            id="Awalnya saya mau mulai dari platform konsumen, karena itu yang diminta bisnis. Tapi setelah dua bulan bergelut dengan kekacauan inventori, saya sadar: platform konsumen cuma akan memamerkan kekacauan yang sama dengan tampilan yang lebih bagus."
          />
        </p>
      </CaseSection>

      <CaseSection
        titleEn="Four phases, four problems"
        titleId="Empat fase, empat masalah"
      >
        <ol className="d-phase-ledger">
          {phases.map((phase) => (
            <li
              key={phase.num}
              className={`d-phase${phase.featured ? ' d-phase--featured' : ''}`}
            >
              <span className="d-phase__num num">{phase.num}</span>
              <div>
                <strong className="d-phase__title">
                  <T en={phase.titleEn} id={phase.titleId} />
                </strong>
                <p className="d-phase__body">
                  <T en={phase.bodyEn} id={phase.bodyId} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </CaseSection>

      <CaseScreenshot
        en="[ product screenshot: internal platform dashboard ]"
        id="[ screenshot produk: dashboard platform internal ]"
      />

      <CaseQuote
        en="Not advising from a deck. Making product decisions that move revenue."
        id="Bukan memberi saran dari deck. Mengambil keputusan produk yang menggerakkan revenue."
      />
    </DocShell>
  );
}
