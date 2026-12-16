'use client';

import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { T } from './T';
import { Atmos } from './home/Atmos';

type NavTarget = {
  href: string;
  en: string;
  id: string;
};

/**
 * End of a document: the next and previous pages as large display-serif
 * links on the ink stage. With no `prev`, the back link returns to the index.
 */
export function CaseFooter({
  prev,
  next,
}: {
  prev?: NavTarget;
  next?: NavTarget;
}) {
  const locale = useLocale();
  const back: NavTarget = prev ?? { href: '/', en: 'All work', id: 'Semua karya' };

  return (
    <footer className="d-foot on-ink has-atmos">
      <Atmos aurora vignette grid lamp />
      <div className="h-frame">
        <nav
          className="h-full d-foot__nav"
          aria-label={locale === 'id' ? 'Halaman lain' : 'More pages'}
        >
          <Link href={back.href} className="d-foot__link d-foot__link--prev">
            <span className="d-foot__title">
              <span className="d-foot__arrow" aria-hidden="true">←</span>
              <T en={back.en} id={back.id} />
            </span>
          </Link>
          {next && (
            <Link href={next.href} className="d-foot__link d-foot__link--next">
              <span className="d-foot__title">
                <T en={next.en} id={next.id} />
                <span className="d-foot__arrow" aria-hidden="true">→</span>
              </span>
            </Link>
          )}
        </nav>
      </div>
    </footer>
  );
}
