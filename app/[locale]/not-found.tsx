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
              <T
                en="Error 404 · Page not found"
                id="Error 404 · Halaman tidak ditemukan"
              />
            </p>
          </aside>
          <div className="h-body">
            <h1 className="d-404__code">
              4<span>0</span>4
            </h1>
            <p className="d-hero__lede">
              <T
                en="This page drifted off-route. The work is still where it was."
                id="Halaman ini keluar jalur. Karyanya masih di tempat yang sama."
              />
            </p>
            <div className="d-hero__actions">
              <Link href="/" className="h-btn h-btn--primary">
                <span aria-hidden="true">←</span>{' '}
                <T en="Back home" id="Kembali ke beranda" />
              </Link>
              <Link href="/#work" className="h-btn">
                <T en="See the work" id="Lihat karya" />{' '}
                <span className="h-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </DocShell>
  );
}
