import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';

import { locales, defaultLocale, siteBaseUrl, type Locale } from '@/i18n/config';
import { DocShell } from '@/components/doc/DocShell';
import { DocHero } from '@/components/doc/DocHero';
import { CaseBand } from '@/components/CasePrimitives';
import { CaseFooter } from '@/components/CaseFooter';
import { getSortedPosts, formatDate, type BlogPost } from '@/lib/blog';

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
      ? 'Tulisan · Oci Moerdani'
      : 'Writing · Oci Moerdani';
  const description =
    active === 'id'
      ? 'Catatan tentang product, AI tooling, dan membangun perangkat lunak di Indonesia.'
      : 'Notes on product, AI tooling, and building software in Indonesia.';

  const path = '/writing';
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
      siteName: 'ltmoerdani.com',
    },
  };
}

function PostRow({ post, locale }: { post: BlogPost; locale: Locale }) {
  const id = locale === 'id';

  return (
    <li>
      {/* The whole row is the link: title, date and summary are one target. */}
      <Link href={`/writing/${post.slug}`} className="d-post">
        <span className="d-post__meta">
          <span className="d-post__cat">{id ? post.category.id : post.category.en}</span>
          <span>
            <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
            {' · '}
            {post.readingTime} {id ? 'menit baca' : 'min read'}
          </span>
          {post.syndicatedFrom && (
            <span className="d-post__badge">
              {id ? 'Juga terbit di ' : 'Also published on '}
              {post.syndicatedFrom}
            </span>
          )}
        </span>
        <div>
          <h2 className="d-post__title">{id ? post.title.id : post.title.en}</h2>
          <p className="d-post__desc">{id ? post.description.id : post.description.en}</p>
        </div>
        <span className="d-post__go" aria-hidden="true">
          →
        </span>
      </Link>
    </li>
  );
}

export default async function WritingIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(locales, locale)) {
    notFound();
  }

  const active = locale as Locale;
  setRequestLocale(active);

  const posts = getSortedPosts();

  return (
    <DocShell footer={<CaseFooter />}>
      <DocHero
        noteEn="Writing · Oci Moerdani"
        noteId="Tulisan · Oci Moerdani"
        titleEn="Notes from building."
        titleId="Catatan dari membangun."
        ledeEn="Product, AI tooling, and lessons from building software in Indonesia. Some pieces are cross-published on dev.to."
        ledeId="Product, AI tooling, dan pelajaran dari membangun perangkat lunak di Indonesia. Beberapa tulisan juga saya terbitkan di dev.to."
      />
      <CaseBand ruler>
        <ol className="d-posts">
          {posts.map((post) => (
            <PostRow key={post.slug} post={post} locale={active} />
          ))}
        </ol>
      </CaseBand>
    </DocShell>
  );
}
