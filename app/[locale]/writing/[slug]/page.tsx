import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';

import { locales, defaultLocale, siteBaseUrl, type Locale } from '@/i18n/config';
import { DocShell } from '@/components/doc/DocShell';
import { DocHero } from '@/components/doc/DocHero';
import { CaseBand } from '@/components/CasePrimitives';
import { CaseFooter } from '@/components/CaseFooter';
import { Atmos } from '@/components/home/Atmos';
import {
  getPostBySlug,
  getAllSlugs,
  formatDate,
} from '@/lib/blog';

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllSlugs().map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const active = (hasLocale(locales, locale) ? locale : defaultLocale) as Locale;
  const post = getPostBySlug(slug);

  if (!post) return {};

  const title = active === 'id' ? post.title.id : post.title.en;
  const description =
    active === 'id' ? post.description.id : post.description.en;
  const path = `/writing/${post.slug}`;

  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [l, `${siteBaseUrl}/${l}${path}`]),
  );
  languages['x-default'] = `${siteBaseUrl}/${defaultLocale}${path}`;

  return {
    title,
    description,
    metadataBase: new URL(siteBaseUrl),
    alternates: {
      // If syndicated, point canonical to the original. Otherwise canonical
      // is the locale-specific URL on this domain.
      canonical: post.canonicalUrl ?? `${siteBaseUrl}/${active}${path}`,
      languages: post.canonicalUrl ? undefined : languages,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      siteName: 'ltmoerdani.com',
      publishedTime: post.date,
      images: post.coverImage ? [{ url: post.coverImage }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!hasLocale(locales, locale)) {
    notFound();
  }

  const active = locale as Locale;
  setRequestLocale(active);

  const post = getPostBySlug(slug);
  if (!post) notFound();

  const title = active === 'id' ? post.title.id : post.title.en;
  const description =
    active === 'id' ? post.description.id : post.description.en;
  const body = active === 'id' ? post.bodyId : post.bodyEn;
  const readingTime = {
    en: `${post.readingTime} min read`,
    id: `${post.readingTime} menit baca`,
  };

  return (
    <DocShell
      footer={
        <CaseFooter
          prev={{
            href: '/writing',
            en: 'All writing',
            id: 'Semua tulisan',
          }}
        />
      }
    >
      <DocHero
        noteEn={`${post.category.en} · ${formatDate(post.date, 'en')} · ${readingTime.en}`}
        noteId={`${post.category.id} · ${formatDate(post.date, 'id')} · ${readingTime.id}`}
        titleEn={post.title.en}
        titleId={post.title.id}
        ledeEn={post.description.en}
        ledeId={post.description.id}
        meta={
          post.canonicalUrl && post.syndicatedFrom ? (
            <>
              {active === 'id'
                ? 'Tulisan ini juga diterbitkan di '
                : 'This post was originally published on '}
              <a
                href={post.canonicalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {post.syndicatedFrom}
              </a>
              .
            </>
          ) : undefined
        }
      />

      {/* JSON-LD structured data for rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: title,
            description,
            datePublished: post.date,
            author: {
              '@type': 'Person',
              name: 'Laksmana Tri Moerdani',
              url: siteBaseUrl,
            },
            publisher: {
              '@type': 'Person',
              name: 'Laksmana Tri Moerdani',
            },
            mainEntityOfPage: `${siteBaseUrl}/${active}/writing/${post.slug}`,
            image: post.coverImage,
            keywords: post.tags.join(', '),
          }),
        }}
      />

      {post.coverImage && (
        <CaseBand>
          <figure className="d-article__cover">
            {/* The cover repeats the title shown in the hero above, so it is
                decorative: empty alt, with width/height reserving its space. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.coverImage}
              alt=""
              width={1000}
              height={420}
              loading="eager"
              decoding="async"
            />
          </figure>
        </CaseBand>
      )}

      <article className="d-sec d-article has-atmos">
        <Atmos grid lamp ruler />
        <div className="h-frame">
          <aside className="h-margin">
            <div className="d-side">
              {post.tags.length > 0 && (
                <p className="h-note">
                  <span className="h-sr">
                    {active === 'id' ? 'Tag: ' : 'Tags: '}
                  </span>
                  {post.tags.join(' · ')}
                </p>
              )}
            </div>
          </aside>
          <div className="h-body">
            <div className="d-prose" dangerouslySetInnerHTML={{ __html: body }} />
          </div>
        </div>
      </article>
    </DocShell>
  );
}
