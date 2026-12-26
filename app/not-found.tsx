import { display, text } from '@/components/home/fonts';
import '@/components/home/styles/tokens.css';
import '@/components/home/styles/doc.css';
import { Atmos } from '@/components/home/Atmos';
import { Lamp } from '@/components/home/Lamp';

/**
 * Root 404 for paths with no valid locale prefix (proxy normally catches
 * them first). It renders outside the [locale] layout, so it carries its own
 * Redline font variables and English copy.
 */
export default function RootNotFound() {
  return (
    <div className={`home ${display.variable} ${text.variable}`}>
      <main id="main">
        <section className="d-hero d-404 on-ink has-atmos">
          <Atmos aurora vignette grid lamp />
          <div className="h-frame">
            <aside className="h-margin">
              <p className="h-note">Page not found</p>
            </aside>
            <div className="h-body">
              <h1 className="d-404__code">
                4<span>0</span>4
              </h1>
              <p className="d-hero__lede">
                This address does not lead to a page. The work is still on the
                home page.
              </p>
              <div className="d-hero__actions">
                <a href="/" className="h-btn h-btn--primary">
                  Go to the home page
                </a>
                <a href="/writing" className="h-btn">
                  Read the writing
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Lamp />
      <div className="h-grain" aria-hidden="true" />
    </div>
  );
}
