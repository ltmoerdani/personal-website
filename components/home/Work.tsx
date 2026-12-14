'use client';

import './styles/work.css';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { T } from '@/components/T';
import { useInstallCount, formatInstalls } from '@/lib/useInstallCount';
import { Exhibit } from './Exhibit';

/* ── Featured: Pro Archery, four phases in order ─────────────────────── */

// Dates from the Pro Archery repos' git history (Inventory, api-gateway, shops), Dec 2026.
const phases = [
  { en: 'Internal inventory', id: 'Inventori internal', whenEn: 'November 2024', whenId: 'November 2024' },
  { en: 'Multi-store transactions', id: 'Transaksi multi-toko', whenEn: '2025', whenId: '2025' },
  { en: 'Warehouse-to-storefront UX', id: 'UX gudang ke etalase', whenEn: 'August 2026', whenId: 'Agustus 2026' },
  { en: 'Consumer platform', id: 'Platform konsumen', whenEn: 'In trial since September 2026', whenId: 'Uji coba sejak September 2026' },
];

/** 0 → 1 as the element travels from 85% to 35% of the viewport height. */
function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setP(1);
      return;
    }
    let raf = 0;
    const measure = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.35;
      const v = (start - r.top) / (start - end);
      setP(Math.max(0, Math.min(1, v)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return { ref, p };
}

function Featured() {
  const { ref, p } = useScrollProgress<HTMLOListElement>();
  const reached = Math.floor(p * (phases.length - 1) + 0.0001);

  return (
    <article className="h-feat on-ink" aria-labelledby="feat-title">
      <div className="h-frame">
        <div className="h-margin">
          <p className="h-note">
            <T en="Fractional CPO, October 2024 to now." id="Fractional CPO, Oktober 2024 sampai sekarang." />
          </p>
        </div>
        <div className="h-body">
          <h3 id="feat-title" className="h-feat__title">Pro Archery</h3>
          <div className="h-feat__intro">
            <p className="h-feat__body">
              <T
                en="No product function existed before this. Four phases, and each phase had to work before the next one started."
                id="Sebelumnya tidak ada fungsi produk sama sekali. Empat fase, dan tiap fase harus jalan dulu sebelum fase berikutnya dimulai."
              />
            </p>
            <dl className="h-feat__stats">
              <div>
                <dt><T en="Products in the live catalogue" id="Produk di katalog live" /></dt>
                <dd className="num">700+</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="h-full">
          <ol
            ref={ref}
            className="h-feat__phases"
            style={{ ['--p' as string]: p.toFixed(3) }}
          >
            {phases.map((ph, i) => (
              <li
                key={ph.en}
                className={`h-feat__phase ${i <= reached && p > 0 ? 'is-reached' : ''} ${i === phases.length - 1 ? 'is-next' : ''}`}
              >
                <span className="h-feat__when">
                  <T en={ph.whenEn} id={ph.whenId} />
                </span>
                <span className="h-feat__name">
                  <T en={ph.en} id={ph.id} />
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="h-body h-feat__exhibit">
          <Exhibit
            id="pro-archery"
            letter="A"
            onInk
            captionEn="Inventory first, then the point of sale that depends on it."
            captionId="Inventori dulu, lalu kasir yang bergantung padanya."
            altEn="Pro Archery inventory table where a product becomes publishable, then a cashier adding items until the grand total rises."
            altId="Tabel inventori Pro Archery tempat sebuah produk menjadi bisa dijual, lalu kasir menambah barang sampai grand total naik."
          />
        </div>

        <div className="h-body h-feat__more">
          <Link href="/case/pro-archery" className="h-btn">
            <T en="Read the Pro Archery case study" id="Baca studi kasus Pro Archery" />
            <span className="h-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ── Index of the rest ───────────────────────────────────────────────── */

type Entry = {
  key: string;
  title: React.ReactNode;
  bodyEn: string;
  bodyId: string;
  metaEn: string;
  metaId: string;
  href?: string;
  external?: boolean;
  img?: { src: string; w: number; h: number; altEn: string; altId: string; pos?: string };
  exhibit?: { id: string; letter: string; captionEn: string; captionId: string; altEn: string; altId: string };
};

function useEntries(): Entry[] {
  const { installs } = useInstallCount();
  const n = formatInstalls(installs);
  return [
    {
      key: 'myarchery',
      title: 'MyArchery.id',
      bodyEn:
        'The platform most archery clubs in Indonesia now run their events on. Built from inside the sport, not from a pitch deck. I hold a Grade C judge license.',
      bodyId:
        'Platform yang kini dipakai mayoritas klub panahan Indonesia untuk menjalankan event. Dibangun dari dalam olahraganya, bukan dari pitch deck. Saya pemegang lisensi juri Grade C.',
      metaEn: 'Sports platform, SaaS. 8,000+ active users.',
      metaId: 'Platform olahraga, SaaS. 8.000+ pengguna aktif.',
      href: '/case/myarchery',
      exhibit: {
        id: 'myarchery',
        letter: 'B',
        captionEn: 'An end scored on the shooting line reaches the public leaderboard.',
        captionId: 'Satu rambahan yang dicatat di garis tembak langsung sampai ke leaderboard publik.',
        altEn: 'A phone scoring app entering arrows and closing an end, then the live leaderboard moving that archer up.',
        altId: 'Aplikasi skoring di ponsel mencatat anak panah lalu menutup satu rambahan, lalu leaderboard live menaikkan peringkat pemanah itu.',
      },
    },
    {
      key: 'campaignforge',
      title: 'CampaignForge',
      bodyEn:
        'Turns one brief into 5 ad copies, a self-hostable landing page and a 3-email sequence, then deploys to Meta, Vercel and Brevo in one click. Built in two weeks.',
      bodyId:
        'Mengubah satu brief jadi 5 ad copy, landing page yang bisa self-host, dan 3 email sequence, lalu deploy ke Meta, Vercel, dan Brevo dalam satu klik. Dibangun dua minggu.',
      metaEn: 'AI tool for affiliates, Next.js.',
      metaId: 'AI tool untuk affiliate, Next.js.',
      href: '/case/campaign-forge',
      exhibit: {
        id: 'campaignforge',
        letter: 'C',
        captionEn: 'One brief in; ad copies, landing pages and emails out.',
        captionId: 'Satu brief masuk; ad copy, landing page, dan email keluar.',
        altEn: 'A product brief is typed and generated into five ad copies, five landing pages and three emails.',
        altId: 'Brief produk diketik lalu dihasilkan menjadi lima ad copy, lima landing page, dan tiga email.',
      },
    },
    {
      key: 'opencode',
      title: (
        <>
          OpenCode <span className="h-work__sub">for Copilot Chat</span>
        </>
      ),
      bodyEn:
        '30+ frontier AI models inside GitHub Copilot Chat, at a fraction of Copilot Pro+ cost. Same UI, same Agent Mode, no context switching.',
      bodyId:
        '30+ model AI frontier di dalam GitHub Copilot Chat, dengan biaya sebagian kecil dari Copilot Pro+. UI yang sama, Agent Mode yang sama, tanpa pindah konteks.',
      metaEn: `Open source dev tool. ${n} installs, rated 5.0.`,
      metaId: `Dev tool open source. ${n} instalasi, rating 5.0.`,
      href: '/case/opencode',
      exhibit: {
        id: 'opencode',
        letter: 'D',
        captionEn: 'More models in the same Copilot Chat picker, with usage in the status bar.',
        captionId: 'Lebih banyak model di pemilih Copilot Chat yang sama, dengan pemakaian di status bar.',
        altEn: 'VS Code with Copilot Chat: a model is picked from the extended list, a prompt is sent and answered, and the usage meter ticks up.',
        altId: 'VS Code dengan Copilot Chat: model dipilih dari daftar tambahan, prompt dikirim dan dijawab, lalu meter pemakaian naik.',
      },
    },
    {
      key: 'blazz',
      title: 'Blazz',
      bodyEn:
        'WhatsApp-native SaaS for Indonesian SMEs. Built where business actually happens: inside the chat, not in a slide deck.',
      bodyId:
        'SaaS WhatsApp untuk UKM Indonesia. Dibangun di tempat bisnis beneran terjadi: di dalam chat, bukan di slide deck.',
      metaEn: 'B2B SaaS on WhatsApp, for SMEs.',
      metaId: 'B2B SaaS di WhatsApp, untuk UKM.',
      exhibit: {
        id: 'blazz',
        letter: 'E',
        captionEn: 'The AI suggests the reply; a person puts it in and sends it.',
        captionId: 'AI mengusulkan balasan; orangnya yang memasukkan dan mengirim.',
        altEn: 'A WhatsApp inbox where the AI suggests a reply, a person inserts it and sends it.',
        altId: 'Inbox WhatsApp tempat AI mengusulkan balasan, lalu orangnya memasukkannya dan mengirim.',
      },
    },
    {
      key: 'jaki',
      title: (
        <>
          Jalan Kita 2.0 <span className="h-work__sub">(JAKI)</span>
        </>
      ),
      bodyEn:
        "Road and bridge condition monitoring for Indonesia’s national roads authority. A bridge that goes unreported stays broken.",
      bodyId:
        'Pemantauan kondisi jalan dan jembatan untuk Ditjen Bina Marga. Jembatan yang nggak dilaporkan ya tetap rusak.',
      metaEn: 'GovTech, IoT dashboard.',
      metaId: 'GovTech, dashboard IoT.',
    },
    {
      key: 'novaliners',
      title: 'Novaliners',
      bodyEn:
        'Revenue Navigation: reads a business owner’s verified state, names what is still unknown, and returns the next step it can defend. Gemini via Vertex AI on Cloud Run.',
      bodyId:
        'Revenue Navigation: membaca keadaan terverifikasi pemilik usaha, menyebut apa yang belum diketahui, lalu memberi langkah berikutnya yang bisa dipertanggungjawabkan. Gemini via Vertex AI di Cloud Run.',
      metaEn: 'Decision tool, live on Cloud Run. AI Builder Cup 2026 entry.',
      metaId: 'Alat pengambilan keputusan, live di Cloud Run. Peserta AI Builder Cup 2026.',
      href: 'https://novaliners-4sphntnsyq-et.a.run.app',
      external: true,
    },
    {
      key: 'book',
      title: 'Cara Validasi Ide Bisnis dalam Waktu Cepat',
      bodyEn:
        'A self-published 7-day framework for validating a business idea, before the money and the building start.',
      bodyId: 'Framework 7 hari untuk memvalidasi ide bisnis, sebelum uang dan pembangunan dimulai.',
      metaEn: 'Book. validasiidebisnis.com',
      metaId: 'Buku. validasiidebisnis.com',
      href: 'https://validasiidebisnis.com',
      external: true,
      img: { src: '/ebook-validasi-ide-bisnis.webp', w: 1024, h: 901, altEn: 'Book cover', altId: 'Sampul buku', pos: '50% 50%' },
    },
  ];
}

/** Cursor-following preview, desktop pointers only. Moves with transform. */
function usePreview() {
  const box = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine.matches) return;
    let raf = 0;
    const loop = () => {
      const k = still ? 1 : 0.18;
      pos.current.x += (target.current.x - pos.current.x) * k;
      pos.current.y += (target.current.y - pos.current.y) * k;
      if (box.current) {
        box.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    // Scrolling moves rows out from under a still cursor: drop the preview.
    const hide = () => setActive(null);
    window.addEventListener('scroll', hide, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', hide);
    };
  }, []);

  // The preview lives in the (empty) margin column and only follows the
  // cursor vertically, so it never covers the text being read.
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !box.current) return;
    const margin = e.currentTarget.querySelector('.h-margin');
    if (!margin) return;
    const r = margin.getBoundingClientRect();
    box.current.style.width = `${Math.min(r.width, 360)}px`;
    const h = box.current.offsetHeight;
    target.current = { x: r.left, y: e.clientY - h / 2 };
    if (!active) pos.current = { ...target.current };
  };

  return { box, active, setActive, onMove };
}

function Row({ e, onEnter, onLeave }: { e: Entry; onEnter: () => void; onLeave: () => void }) {
  const inner = (
    <>
      {e.img && (
        <span className="h-work__thumb" aria-hidden="true">
          <Image
            src={e.img.src}
            alt=""
            width={e.img.w}
            height={e.img.h}
            sizes="(max-width: 899px) 92vw, 1px"
            style={{ objectPosition: e.img.pos ?? '50% 50%' }}
          />
        </span>
      )}
      <span className="h-work__title">{e.title}</span>
      <span className="h-work__body">
        <T en={e.bodyEn} id={e.bodyId} />
      </span>
      <span className="h-work__meta">
        <T en={e.metaEn} id={e.metaId} />
      </span>
      <span className="h-work__go" aria-hidden="true">
        {e.href ? (e.external ? '↗' : '→') : ''}
      </span>
    </>
  );

  // Only rows with an image drive the hover preview; exhibit rows show their loop inline.
  const handlers = e.img ? { onPointerEnter: onEnter, onPointerLeave: onLeave, onFocus: onEnter, onBlur: onLeave } : {};

  if (!e.href) {
    return <div className="h-work__row is-static">{inner}</div>;
  }
  if (e.external) {
    return (
      <a className="h-work__row" href={e.href} target="_blank" rel="noopener noreferrer" {...handlers}>
        {inner}
      </a>
    );
  }
  return (
    <Link className="h-work__row" href={e.href} {...handlers}>
      {inner}
    </Link>
  );
}

export function Work() {
  const entries = useEntries();
  const { box, active, setActive, onMove } = usePreview();
  const current = entries.find((e) => e.key === active && e.img);

  return (
    <section id="work" className="h-work" aria-labelledby="work-title">
      <div className="h-section h-work__head">
        <div className="h-frame">
          <aside className="h-margin">
            <p className="h-note">
              <T en="The technology came after." id="Teknologinya menyusul." />
            </p>
          </aside>
          <div className="h-body">
            <h2 id="work-title" className="h-title">
              <T
                en="Every one of these started as a business problem."
                id="Semuanya berangkat dari masalah bisnis."
              />
            </h2>
          </div>
        </div>
      </div>

      <Featured />

      <div className="h-section h-work__index" onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
        <div className="h-frame">
          <aside className="h-margin">
            <p className="h-note">
              <T en="Products built, and one book." id="Produk yang dibangun, dan satu buku." />
            </p>
          </aside>
          <ul className="h-body h-work__list">
            {entries.map((e) => (
              <li key={e.key}>
                <Row
                  e={e}
                  onEnter={() => setActive(e.key)}
                  onLeave={() => setActive((a) => (a === e.key ? null : a))}
                />
                {e.exhibit && (
                  <div className="h-work__exhibit">
                    <Exhibit {...e.exhibit} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div ref={box} className={`h-work__preview ${current ? 'is-on' : ''}`} aria-hidden="true">
          {entries
            .filter((e) => e.img)
            .map((e) => (
              <Image
                key={e.key}
                src={e.img!.src}
                alt=""
                width={e.img!.w}
                height={e.img!.h}
                sizes="360px"
                className={active === e.key ? 'is-on' : ''}
                style={{ objectPosition: e.img!.pos ?? '50% 50%' }}
              />
            ))}
        </div>
      </div>
    </section>
  );
}
