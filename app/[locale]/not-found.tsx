import { Link } from '@/i18n/navigation';
import { T } from '@/components/T';
import { DocShell } from '@/components/doc/DocShell';
import { Atmos } from '@/components/home/Atmos';

export default function NotFound() {
  return (
    <DocShell>
      <section className="d-hero d-404 on-ink has-atmos">
        <Atmos aurora vignette grid lamp />
        <div className="h-frame">
          <aside className="h-margin">
            <p className="h-note">
              <T en="Page not found" id="Halaman tidak ditemukan" />
            </p>
          </aside>
          <div className="h-body">
            <h1 className="d-404__code">
              4<span>0</span>4
            </h1>
            <p className="d-hero__lede">
              <T
                en="This address does not lead to a page. The work is still on the home page."
                id="Alamat ini tidak mengarah ke halaman mana pun. Karya saya tetap ada di beranda."
              />
            </p>
            <div className="d-hero__actions">
              <Link href="/" className="h-btn h-btn--primary">
                <T en="Go to the home page" id="Buka beranda" />
              </Link>
              <Link href="/writing" className="h-btn">
                <T en="Read the writing" id="Baca tulisan" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </DocShell>
  );
}
