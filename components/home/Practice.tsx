'use client';

import './styles/practice.css';
import { T } from '@/components/T';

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
    role: 'Fractional CPO',
    en: 'Inside organizations, not advising from a slide deck. Leading product at Pro Archery: roadmap, team, priorities. Decisions that move revenue.',
    id: 'Di dalam organisasi, bukan sekadar ngasih saran dari slide deck. Memimpin produk di Pro Archery: roadmap, tim, prioritas. Keputusan yang menggerakkan revenue.',
  },
  {
    key: 'builder',
    role: 'Builder',
    en: 'MyArchery.id, Blazz, OpenCode for Copilot Chat. Each started as a business problem and ships today. Technology came after, the same order every time.',
    id: 'MyArchery.id, Blazz, OpenCode for Copilot Chat. Semua berawal dari masalah bisnis dan berjalan sampai hari ini. Teknologinya menyusul, urutannya selalu sama.',
  },
  {
    key: 'founder-consulting',
    role: <T en="Founder consulting" id="Konsultan founder" />,
    en: 'Turning a raw concept into something that survives a real conversation with an investor. A few focused sessions, not months. Rated 5.0.',
    id: 'Mengubah konsep mentah jadi materi yang siap dilontarkan ke investor. Beberapa sesi fokus, bukan berbulan-bulan. Rating 5.0.',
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
              en="Three ways in. Pick the one that fits where you are."
              id="Tiga cara masuk. Pilih yang paling pas dengan posisi Anda."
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
              <T en="Tell me where you are" id="Ceritakan posisi Anda" />
              <span className="h-arrow" aria-hidden="true">→</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
