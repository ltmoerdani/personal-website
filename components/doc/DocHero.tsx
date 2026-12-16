import type { ReactNode } from 'react';
import { Atmos } from '@/components/home/Atmos';
import { T } from '@/components/T';

/**
 * Document hero on the ink stage: margin note carries the context that used
 * to be an eyebrow, body carries the title, the lede and (children) the
 * ruled figure ledger. Same night-shift atmosphere as the landing page.
 */
export function DocHero({
  noteEn,
  noteId,
  titleEn,
  titleId,
  ledeEn,
  ledeId,
  logo,
  meta,
  actions,
  children,
}: {
  noteEn: string;
  noteId: string;
  titleEn: ReactNode;
  titleId: ReactNode;
  ledeEn: ReactNode;
  ledeId: ReactNode;
  /** Decorative or brand mark shown above the title. */
  logo?: ReactNode;
  /** Italic serif note under the lede (syndication, licence, date). */
  meta?: ReactNode;
  /** Buttons under the lede (404). */
  actions?: ReactNode;
  /** Ruled figure ledger, e.g. <CaseStatGrid>…</CaseStatGrid>. */
  children?: ReactNode;
}) {
  return (
    <header className="d-hero on-ink has-atmos">
      <Atmos aurora vignette grid lamp />
      <div className="h-frame">
        <aside className="h-margin">
          <p className="h-note d-hero__note">
            <T en={noteEn} id={noteId} />
          </p>
        </aside>
        <div className="h-body">
          {logo && <div className="d-hero__logo">{logo}</div>}
          <h1 className="d-hero__title">
            <T en={titleEn} id={titleId} />
          </h1>
          <p className="d-hero__lede">
            <T en={ledeEn} id={ledeId} />
          </p>
          {meta && <p className="d-hero__meta">{meta}</p>}
          {actions && <div className="d-hero__actions">{actions}</div>}
          {children}
        </div>
      </div>
    </header>
  );
}
