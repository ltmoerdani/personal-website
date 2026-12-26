'use client';

import './styles/ledger.css';
import { useEffect, useRef, useState } from 'react';
import { T } from '@/components/T';
import { useInView } from './useInView';
import { useInstallCount } from '@/lib/useInstallCount';
import { useLocale } from 'next-intl';
import { FlagId, FlagNo, FlagUs, VsCodeMark } from './Marks';

type Figure = {
  value: number;
  prefix?: string;
  suffix?: string;
  en: string;
  id: string;
  mark: 'years' | 'pro-archery' | 'myarchery' | 'vscode' | 'flags';
};

/** Counts from 0 to `to` once `run` turns true; afterwards follows `to` (live installs). */
function useCount(to: number, run: boolean, ms = 900) {
  const [n, setN] = useState(to);
  const done = useRef(false);
  const target = useRef(to);
  target.current = to;

  useEffect(() => {
    if (!run || done.current) return;
    done.current = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      setN(Math.round(target.current * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      setN(target.current);
    };
  }, [run, ms]);

  useEffect(() => {
    setN(to);
  }, [to]);

  return n;
}

function Mark({ mark }: { mark: Figure['mark'] }) {
  switch (mark) {
    case 'years':
      return <>2007–2026</>;
    case 'pro-archery':
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/logos/timeline/pro-archery.png"
          alt=""
          width={640}
          height={132}
          loading="lazy"
          decoding="async"
        />
      );
    case 'myarchery':
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/myarchery-logo.svg"
          alt=""
          width={181}
          height={35}
          loading="lazy"
          decoding="async"
        />
      );
    case 'vscode':
      return <VsCodeMark />;
    case 'flags':
      return (
        <>
          <FlagNo />
          <FlagUs />
          <FlagId />
        </>
      );
  }
}

function Cell({ f, run }: { f: Figure; run: boolean }) {
  const n = useCount(f.value, run);
  const locale = useLocale();
  return (
    <div className="h-ledger__cell">
      <dt className="h-ledger__label">
        <T en={f.en} id={f.id} />
      </dt>
      <dd className="h-ledger__value num">
        <span className="h-ledger__num">
          {f.prefix}
          {n.toLocaleString(locale === 'id' ? 'id-ID' : 'en-US')}
          {f.suffix}
        </span>
        {/* Inside the dd so the dl keeps only dt/dd children. */}
        <span className={`h-ledger__mark h-ledger__mark--${f.mark}`} aria-hidden="true">
          <Mark mark={f.mark} />
        </span>
      </dd>
    </div>
  );
}

export function Ledger() {
  const { installs } = useInstallCount();
  const { ref, inView } = useInView<HTMLDListElement>(0.4);
  const locale = useLocale();

  const figures: Figure[] = [
    { value: 20, mark: 'years', en: 'years in digital work', id: 'tahun di dunia digital' },
    { value: 700, suffix: '+', mark: 'pro-archery', en: 'products in the PRO Archery system I lead', id: 'produk di sistem PRO Archery yang saya pimpin' },
    { value: 8000, suffix: '+', mark: 'myarchery', en: 'active users on MyArchery.id, the archery event app', id: 'pengguna aktif MyArchery.id, aplikasi event panahan' },
    { value: installs, mark: 'vscode', en: 'installs of my free tool for programmers, rated 5.0', id: 'instalasi alat gratis saya untuk programmer, rating 5.0' },
    { value: 3, mark: 'flags', en: 'continents where my clients are', id: 'benua tempat klien saya berada' },
  ];

  return (
    <section className="h-ledger" aria-label={locale === 'id' ? 'Dalam angka' : 'In numbers'}>
      <div className="h-frame">
        <dl ref={ref} className="h-full h-ledger__grid">
          {figures.map((f) => (
            <Cell key={f.en} f={f} run={inView} />
          ))}
        </dl>
      </div>
    </section>
  );
}
