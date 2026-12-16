'use client';

import { ReactNode } from 'react';
import { useLocale } from 'next-intl';
import { T } from './T';
import { Atmos } from './home/Atmos';

/**
 * Redline document primitives for case studies: ink hero ledger, ruled
 * sections on the drafting grid, display-serif pull quotes and framed
 * figures. See components/home/styles/doc.css and docs/design/landing-redesign.md.
 */

/** One figure in the ruled ledger (`CaseStatGrid`). */
export function CaseStat({
  value,
  labelEn,
  labelId,
}: {
  value: ReactNode;
  labelEn: string;
  labelId: string;
  /** Kept for call-site compatibility; colour follows the surface. */
  accent?: 'dark' | 'light';
}) {
  return (
    <div className="d-stat">
      <dt>
        <T en={labelEn} id={labelId} />
      </dt>
      <dd className="num">{value}</dd>
    </div>
  );
}

/** The figures under a document title, ruled like the landing Ledger. */
export function CaseStatGrid({
  children,
}: {
  children: ReactNode;
  accent?: 'dark' | 'light';
}) {
  return <dl className="d-stats">{children}</dl>;
}

/** Standard reading section: margin note (optional), display title, body. */
export function CaseSection({
  titleEn,
  titleId,
  noteEn,
  noteId,
  ruler = false,
  children,
}: {
  titleEn: string;
  titleId: string;
  noteEn?: string;
  noteId?: string;
  ruler?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="d-sec has-atmos">
      <Atmos grid lamp ruler={ruler} />
      <div className="h-frame">
        <aside className="h-margin">
          {noteEn && noteId && (
            <p className="h-note">
              <T en={noteEn} id={noteId} />
            </p>
          )}
        </aside>
        <div className="h-body">
          <h2 className="d-sec__title">
            <T en={titleEn} id={titleId} />
          </h2>
          <div className="d-sec__body">{children}</div>
        </div>
      </div>
    </section>
  );
}

/** A section band without title: figures, charts, custom blocks. */
export function CaseBand({
  children,
  ruler = false,
  className = '',
}: {
  children: ReactNode;
  ruler?: boolean;
  className?: string;
}) {
  return (
    <section className={`d-sec d-sec--flush has-atmos ${className}`.trim()}>
      <Atmos grid lamp ruler={ruler} />
      <div className="h-frame">
        <div className="h-margin" />
        <div className="h-body">{children}</div>
      </div>
    </section>
  );
}

/** Image with a standalone alt choice and an optional serif caption. */
export function CaseFigure({
  src,
  altEn,
  altId,
  alt,
  captionEn,
  captionId,
  width,
  height,
  priority = false,
  className = '',
}: {
  src: string;
  altEn?: string;
  altId?: string;
  /** Single-language alt fallback (used when altEn/altId are absent). */
  alt?: string;
  captionEn?: string;
  captionId?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
}) {
  const locale = useLocale();
  const altText = locale === 'id' ? (altId ?? altEn ?? alt ?? '') : (altEn ?? altId ?? alt ?? '');
  return (
    <figure className={`d-fig ${className}`.trim()}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={altText}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
      />
      {captionEn && captionId && (
        <figcaption className="d-fig__cap">
          <T en={captionEn} id={captionId} />
        </figcaption>
      )}
    </figure>
  );
}

/** A grid of `CaseFigure`s inside one drafting-grid band. */
export function CaseFigureGrid({
  children,
  cols = 2,
  ruler = false,
}: {
  children: ReactNode;
  cols?: 2 | 3;
  ruler?: boolean;
}) {
  return (
    <CaseBand ruler={ruler}>
      <div className={`d-figs${cols === 3 ? ' d-figs--3' : ''}`}>{children}</div>
    </CaseBand>
  );
}

/** Pull quote on a raised paper band. */
export function CaseQuote({ en, id }: { en: ReactNode; id: ReactNode; accentColor?: string }) {
  return (
    <section className="d-quote">
      <div className="h-frame">
        <div className="h-margin" aria-hidden="true">
          <span className="d-quote__mark">“</span>
        </div>
        <blockquote className="h-body d-quote__text">
          <T en={en} id={id} />
        </blockquote>
      </div>
    </section>
  );
}

/** Drafting-sheet placeholder for a screenshot not yet supplied. */
export function CaseScreenshot({ en, id }: { en: string; id: string }) {
  return (
    <CaseBand>
      <div className="d-blank">
        <span>
          <T en={en} id={id} />
        </span>
      </div>
    </CaseBand>
  );
}
