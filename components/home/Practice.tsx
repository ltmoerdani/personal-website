'use client';

import './styles/practice.css';
import { T } from '@/components/T';
import { Link } from '@/i18n/navigation';
import { Atmos } from './Atmos';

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

/* Compass ornament: 400x400 viewBox, centre (200,200). Angles run clockwise
   from twelve o'clock. Computed once at module level so the markup is stable. */
const C = 200;
const f = (n: number) => n.toFixed(2);
function at(r: number, deg: number): [string, string] {
  const a = (deg * Math.PI) / 180;
  return [f(C + r * Math.sin(a)), f(C - r * Math.cos(a))];
}
const TICKS = Array.from({ length: 24 }, (_, i) => {
  const [x1, y1] = at(190, i * 15);
  const [x2, y2] = at(178, i * 15);
  return `M${x1} ${y1}L${x2} ${y2}`;
}).join('');
const [arcX1, arcY1] = at(165, -30);
const [arcX2, arcY2] = at(165, 80);
const ARC = `M${arcX1} ${arcY1}A165 165 0 0 1 ${arcX2} ${arcY2}`;
const AXES = 'M0 200H400M200 0V400';

function Compass() {
  const hair = { fill: 'none', strokeWidth: 1, vectorEffect: 'non-scaling-stroke' } as const;
  return (
    <svg className="h-practice__compass" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <g className="h-practice__spin">
        <circle cx={C} cy={C} r={190} pathLength={1} stroke="rgba(43,69,212,0.18)" {...hair} />
        <circle cx={C} cy={C} r={140} pathLength={1} stroke="rgba(43,69,212,0.18)" {...hair} />
        <circle cx={C} cy={C} r={70} pathLength={1} stroke="rgba(43,69,212,0.18)" {...hair} />
        <path d={AXES} pathLength={1} stroke="rgba(43,69,212,0.12)" {...hair} />
        <path d={TICKS} pathLength={1} stroke="rgba(43,69,212,0.18)" {...hair} />
        <path d={ARC} pathLength={1} stroke="#2B45D4" strokeOpacity={0.5} strokeWidth={1.5} fill="none" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}

export function Practice() {
  return (
    <section id="practice" className="h-section has-atmos h-practice" aria-labelledby="practice-title">
      <Atmos aurora paper grid lamp ruler />
      <Compass />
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
