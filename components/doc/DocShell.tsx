import type { ReactNode } from 'react';
import '@/components/home/styles/tokens.css';
import '@/components/home/styles/doc.css';
import { HomeNav } from '@/components/home/HomeNav';
import { Lamp } from '@/components/home/Lamp';
import { T } from '@/components/T';

/**
 * Shared shell for the document pages (case studies, writing, 404): the same
 * Redline system as the landing page — paper tokens, nav, lamp, grain — with
 * page content in <main> and an optional ink footer after it.
 *
 * Font variables (--font-display, --font-text) are set on the [locale]
 * layout wrapper; `.home` re-points the Redline tokens.
 */
export function DocShell({
  children,
  footer,
}: {
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="home">
      <a href="#main" className="h-skip">
        <T en="Skip to content" id="Langsung ke konten" />
      </a>
      <HomeNav />
      <main id="main">{children}</main>
      {footer}
      <Lamp />
      <div className="h-grain" aria-hidden="true" />
    </div>
  );
}
