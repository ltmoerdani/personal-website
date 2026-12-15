'use client';

import './styles/journey.css';
import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { T } from '@/components/T';
import { Atmos } from './Atmos';

type Mark = { src: string; w: number; h: number; lockup?: boolean };

type Entry = {
  from: string;
  to: string | null; // null = ongoing
  roleEn: string;
  roleId: string;
  org: string;
  en: string;
  id: string;
  /** The organisation's own logo, shown on a light tile. Decorative: the org
      name is already in the text. */
  marks?: Mark[];
};

const entries: Entry[] = [
  {
    from: '2024', to: null, roleEn: 'Fractional CPO', roleId: 'Fractional CPO', org: 'Pro Archery',
    en: 'Part-time head of product. Making the product decisions that move sales, not advising from the sidelines.',
    id: 'Kepala produk paruh waktu. Mengambil keputusan produk yang menggerakkan penjualan, bukan memberi saran dari pinggir.',
    marks: [{ src: '/logos/timeline/pro-archery.png', w: 640, h: 132 }],
  },
  {
    from: '2021', to: null, roleEn: 'Co-founder', roleId: 'Co-founder', org: 'Reka Cipta Digital',
    en: 'A remote-working team that plans and builds software for businesses, on one rule: name the problem in one sentence, then build the smallest thing that shows whether the idea works.',
    id: 'Tim jarak jauh yang merancang dan membangun software untuk bisnis, dengan satu aturan: sebutkan masalahnya dalam satu kalimat, lalu bangun hal terkecil yang menunjukkan apakah idenya jalan.',
    marks: [{ src: '/logos/timeline/reka-cipta-digital.png', w: 816, h: 156 }],
  },
  {
    from: '2020', to: '2021', roleEn: 'Head of Product', roleId: 'Head of Product', org: 'Plaza Digital Solusi',
    en: '40% more people using the product; new versions shipped in half the time. Less a big strategy than a string of small experiments, most of which worked.',
    id: 'Pemakai produk naik 40%; versi baru selesai dalam separuh waktu. Bukan strategi besar, tapi serangkaian percobaan kecil yang kebanyakan berhasil.',
    // Owner-supplied file (Dropbox, 14 Dec 2026): full lockup, mark and name.
    marks: [{ src: '/logos/timeline/plaza-digital-solusi.png', w: 560, h: 166, lockup: true }],
  },
  {
    from: '2018', to: '2020', roleEn: 'Product Manager', roleId: 'Product Manager', org: 'Plaza Digital Solusi',
    en: 'MyHalalTrip and Pesantren Go Digital (with Telkom Indonesia). Users ranged from people on apps every day to people holding a smartphone for the first time. +35% active users.',
    id: 'MyHalalTrip dan Pesantren Go Digital (bersama Telkom Indonesia). Pengguna dari yang fasih aplikasi sampai pertama kali pegang smartphone. Pengguna aktif +35%.',
    // Owner-supplied file (Dropbox, 14 Dec 2026): full lockup, mark and name.
    marks: [{ src: '/logos/timeline/plaza-digital-solusi.png', w: 560, h: 166, lockup: true }],
  },
  {
    from: '2015', to: '2018', roleEn: 'Project Manager', roleId: 'Project Manager', org: 'Trimedia Global Kreasi',
    en: "What this period quietly built became how Reka Cipta Digital works: small teams, clear owners, and everyone knows what ‘done’ means.",
    id: 'Periode ini diam-diam jadi fondasi cara kerja Reka Cipta Digital: tim kecil, penanggung jawab yang jelas, semua paham apa artinya selesai.',
    // Owner-supplied file (Dropbox, 14 Dec 2026): full lockup, mark and name.
    marks: [{ src: '/logos/timeline/trimedia-global-kreasi.png', w: 560, h: 192, lockup: true }],
  },
  {
    from: '2014', to: '2015', roleEn: 'Founder', roleId: 'Founder', org: 'Photomobs',
    en: "Learned more about what customers will pay for from what didn’t sell than from what did.",
    id: 'Lebih banyak belajar soal apa yang mau dibayar pelanggan dari produk yang nggak laku ketimbang yang laku.',
    marks: [{ src: '/logos/timeline/photomobs.png', w: 717, h: 200 }],
  },
  {
    from: '2009', to: '2011', roleEn: 'Database Engineer', roleId: 'Database Engineer', org: 'McDermott International',
    en: 'Offshore oil and gas engineering, Batam and Thailand. Where the habit of seeing how each part of a system affects the others started.',
    id: 'Proyek engineering lepas pantai (minyak dan gas), Batam dan Thailand. Dari sinilah kebiasaan melihat bagaimana tiap bagian sistem saling memengaruhi bermula.',
    // The badge lockup the company used in those years, not today's wordmark.
    marks: [{ src: '/logos/timeline/mcdermott.png', w: 300, h: 73 }],
  },
  {
    from: '2007', to: '2009', roleEn: 'Web Designer and Instructor', roleId: 'Web Designer dan Instruktur', org: 'Batavianet / BINUS Center',
    en: "First lesson worth keeping: explaining technical work clearly to people who aren’t technical is its own skill.",
    id: 'Pelajaran pertama yang sampai sekarang saya pegang: menjelaskan hal teknis dengan jelas ke orang non-teknis itu keahlian tersendiri.',
    marks: [
      { src: '/logos/timeline/batavianet.png', w: 260, h: 80 },
      { src: '/logos/timeline/binus-center.svg', w: 482, h: 155 },
    ],
  },
];

/** The logo at its display size, with the box reserved before the file loads
    so the row does not re-wrap when a lazy image arrives. Lockups (mark plus
    name) get more height and width, since the name has to stay legible. */
function Logo({ m }: { m: Mark }) {
  const capW = m.lockup ? 290 : 132;
  const capH = m.lockup ? 54 : 28;
  const k = Math.min(capW / m.w, capH / m.h);
  return (
    <span className={`h-journey__mark${m.lockup ? ' is-lockup' : ''}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={m.src}
        alt=""
        width={m.w}
        height={m.h}
        style={{ width: Math.round(m.w * k), aspectRatio: `${m.w} / ${m.h}` }}
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}

export function Journey() {
  const locale = useLocale();
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const listRef = useRef<HTMLOListElement | null>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (obs) => {
        obs.forEach((o) => {
          if (o.isIntersecting) setActive(Number((o.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // Scroll progress rail: sets --jp (0 to 1) on the list while it passes the
  // middle of the viewport. One frame per scroll burst; off for reduced motion.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      list.style.setProperty('--jp', '1');
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - rect.top) / rect.height));
      list.style.setProperty('--jp', String(p));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const now = locale === 'id' ? 'sekarang' : 'now';
  const a = entries[active];

  return (
    <section id="timeline" className="h-section on-ink h-journey has-atmos" aria-labelledby="timeline-title">
      <Atmos aurora vignette grid lamp ruler />
      <div className="h-frame">
        <aside className="h-margin">
          <p className="h-note">2007 – 2026</p>
        </aside>
        <div className="h-body">
          <h2 id="timeline-title" className="h-title">
            <T en="Twenty years, one pattern" id="Dua puluh tahun, satu pola" />
          </h2>
          <p className="h-lead h-journey__lead">
            <T
              en="Enough time to watch the same failure repeat, and to learn which order things actually have to happen in."
              id="Cukup lama untuk menyaksikan kegagalan yang sama berulang, dan belajar urutan yang sebenarnya harus terjadi."
            />
          </p>
        </div>

        <div className="h-margin h-journey__year" aria-hidden="true">
          <div className="h-journey__sticky">
            <span key={a.from} className="h-journey__num num">{a.from}</span>
            <span key={`${a.from}-to`} className="h-journey__to num">
              {locale === 'id' ? 's/d ' : 'to '}
              {a.to ?? now}
            </span>
          </div>
        </div>

        <ol ref={listRef} className="h-body h-journey__list" reversed>
          {entries.map((e, i) => (
            <li
              key={e.from + e.org}
              ref={(el) => {
                items.current[i] = el;
              }}
              data-i={i}
              className={`h-journey__item ${i === active ? 'is-active' : ''}`}
            >
              <p className="h-journey__when num">
                {e.from}–{e.to ?? now}
              </p>
              <h3 className="h-journey__role">
                <T en={e.roleEn} id={e.roleId} />
                <span className="h-journey__org">{e.org}</span>
              </h3>
              <p className="h-journey__text">
                <T en={e.en} id={e.id} />
              </p>
              {e.marks && (
                <span className="h-journey__marks" aria-hidden="true">
                  {e.marks.map((m) => (
                    <Logo key={m.src} m={m} />
                  ))}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
