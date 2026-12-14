'use client';

import './styles/practice.css';
import { T } from '@/components/T';
import { Link } from '@/i18n/navigation';

type Row = {
  key: string;
  main?: boolean;
  role: React.ReactNode;
  en: string;
  id: string;
};

const rows: Row[] = [
  {
    key: 'fractional-cpo',
    main: true,
    role: (
      <>
        <T en="Part-time head of product" id="Kepala produk paruh waktu" />
        <span className="h-practice__alias">(Fractional CPO)</span>
      </>
    ),
    en: 'For companies that need software but have no senior person to lead it. I join your team part-time, decide what gets built first, and lead the developers until it runs. I do this now for Pro Archery.',
    id: 'Untuk perusahaan yang butuh software tapi belum punya orang senior untuk memimpinnya. Saya bergabung paruh waktu, menentukan apa yang dibangun lebih dulu, dan memimpin tim developer sampai berjalan. Saat ini saya menjalankan peran ini di Pro Archery.',
  },
  {
    key: 'builder',
    role: <T en="Plan and build it" id="Dirancang dan dibangun" />,
    en: 'For a clear problem that needs an app or a system. I plan it, build it with a small team, and stay until people are using it. MyArchery.id and Blazz were built this way.',
    id: 'Untuk masalah yang jelas dan butuh aplikasi atau sistem. Saya rancang, bangun bersama tim kecil, dan tetap mendampingi sampai benar-benar dipakai. MyArchery.id dan Blazz dibangun dengan cara ini.',
  },
  {
    key: 'founder-consulting',
    role: <T en="Founder sessions" id="Sesi untuk founder" />,
    en: 'For founders with an idea who need a business plan investors will take seriously. A few focused sessions, not months. Rated 5.0 on Fiverr, the freelance marketplace.',
    id: 'Untuk founder yang punya ide dan butuh rencana bisnis (business plan) yang dipercaya investor. Beberapa sesi fokus, bukan berbulan-bulan. Rating 5.0 di Fiverr, platform jasa freelance.',
  },
];

export function Practice() {
  return (
    <section id="practice" className="h-section" aria-labelledby="practice-title">
      <div className="h-frame">
        <aside className="h-margin">
          <p className="h-note">
            <T
              en="Same rule in every role: name the problem before building anything."
              id="Aturan yang sama di setiap peran: sebutkan masalahnya sebelum membangun apa pun."
            />
          </p>
        </aside>
        <div className="h-body">
          <h2 className="h-title" id="practice-title">
            <T
              en="Ways to work with me."
              id="Cara bekerja sama dengan saya."
            />
          </h2>
          <dl className="h-practice__list">
            {rows.map((row) => (
              <div className="h-practice__row" key={row.key}>
                <dt className={row.main ? 'h-practice__role h-practice__role--main' : 'h-practice__role'}>
                  {row.role}
                </dt>
                <dd className="h-practice__desc">
                  <T en={row.en} id={row.id} />
                </dd>
              </div>
            ))}
          </dl>
          {/* The heading asks the reader to pick; this is where the pick goes. */}
          <p className="h-practice__next">
            <span className="h-practice__ask">
              <T en="Not sure which one fits?" id="Belum yakin mana yang pas?" />
            </span>
            <a href="#contact" className="h-btn">
              <T en="Tell me the situation and I’ll suggest one" id="Ceritakan situasinya, nanti saya sarankan yang pas" />
              <span className="h-arrow" aria-hidden="true">→</span>
            </a>
            <Link href="/work-with-me" className="h-btn h-btn--primary">
              <T en="See how each one works" id="Lihat rincian tiap cara" />
              <span className="h-arrow" aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
