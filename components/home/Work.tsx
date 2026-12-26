'use client';

import './styles/work.css';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import { T } from '@/components/T';
import { useInstallCount } from '@/lib/useInstallCount';
import { Exhibit } from './Exhibit';
import { Atmos } from './Atmos';
import { PencilTick } from './Marks';

/* ── Featured: PRO Archery, four phases in order ─────────────────────── */

// Dates from the PRO Archery repos' git history (Inventory, api-gateway, shops), Dec 2026.
const phases = [
  { en: 'Stock records in one place', id: 'Data stok di satu tempat', whenEn: 'November 2024', whenId: 'November 2024' },
  { en: 'Sales across the stores', id: 'Penjualan di toko-toko', whenEn: '2025', whenId: '2025' },
  { en: 'Warehouse linked to the online shop', id: 'Gudang tersambung ke toko online', whenEn: 'August 2026', whenId: 'Agustus 2026' },
  { en: 'Online shop for customers', id: 'Toko online untuk pembeli', whenEn: 'In trial since September 2026', whenId: 'Uji coba sejak September 2026' },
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
    <article className="h-feat on-ink has-atmos" aria-labelledby="feat-title">
      <Atmos aurora vignette grid lamp />
      <div className="h-frame">
        <div className="h-margin">
          <p className="h-note">
            <T en="Part-time head of product (Fractional CPO), October 2024 to now." id="Kepala produk paruh waktu (Fractional CPO), Oktober 2024 sampai sekarang." />
          </p>
        </div>
        <div className="h-body">
          <h3 id="feat-title" className="h-feat__title">PRO Archery</h3>
          <div className="h-feat__intro">
            <p className="h-feat__body">
              <T
                en="PRO Archery sells archery equipment in its stores and is now opening an online shop. When I joined, no one was leading the product side and the stock records were a mess. We fixed it in four steps, and each step had to work before the next one started."
                id="PRO Archery menjual perlengkapan panahan di toko-tokonya dan kini sedang membuka toko online. Saat saya masuk, belum ada yang memimpin sisi produk dan data stoknya berantakan. Kami membenahinya dalam empat tahap, dan tiap tahap harus jalan dulu sebelum tahap berikutnya dimulai."
              />
            </p>
            <dl className="h-feat__stats">
              <div>
                <dt><T en="Products in one shared stock list" id="Produk dalam satu data stok yang sama" /></dt>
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

        <div className="h-full h-feat__exhibit h-feat__exhibits">
          <Exhibit
            id="pro-archery"
            letter="A.1"
            onInk
            captionEn="Behind the counter: a product goes online, and the cashier sells from the same stock."
            captionId="Di balik layar: produk ditayangkan online, lalu kasir menjual dari stok yang sama."
            altEn="PRO Archery inventory: the cursor publishes a product to e-commerce through a confirmation dialog, opens the point of sale and adds items until the grand total rises."
            altId="Inventori PRO Archery: kursor memublikasikan produk ke e-commerce lewat dialog konfirmasi, membuka kasir, lalu menambah barang sampai grand total naik."
          />
          <Exhibit
            id="pro-archery-shop"
            letter="A.2"
            onInk
            captionEn="Storefront: from the landing page into the shop, and a product into the cart."
            captionId="Etalase: dari landing page masuk ke toko, lalu satu produk masuk keranjang."
            altEn="PRO Archery landing page leading into the online shop, where a product is opened and added to the cart."
            altId="Landing page PRO Archery yang mengarah ke toko online, tempat sebuah produk dibuka lalu dimasukkan ke keranjang."
          />
        </div>

        <div className="h-body h-feat__more">
          <Link href="/case/pro-archery" className="h-btn">
            <T en="Read the PRO Archery case study" id="Baca studi kasus PRO Archery" />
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
  kindEn: string;
  kindId: string;
  proofEn?: string;
  proofId?: string;
  href?: string;
  external?: boolean;
  /** Spans both columns: the book closes the index. */
  wide?: boolean;
  img?: { src: string; w: number; h: number; altEn: string; altId: string; pos?: string };
  exhibit?: { id: string; letter: string; captionEn: string; captionId: string; altEn: string; altId: string };
};

function useEntries(): Entry[] {
  const { installs } = useInstallCount();
  const locale = useLocale();
  // Thousands as the page's locale writes them ("5,734" en, "5.734" id), so
  // the count never contradicts the 8.000+ figure in the prose beside it.
  const n = installs.toLocaleString(locale === 'id' ? 'id-ID' : 'en-US');
  return [
    {
      key: 'myarchery',
      title: 'MyArchery.id',
      bodyEn:
        'Archery clubs use it to run their competitions: archers sign up, scores are entered, rankings appear. Most clubs in Indonesia now run their events on it. Built from inside the sport: I am a licensed archery judge.',
      bodyId:
        'Klub panahan memakainya untuk menjalankan kompetisi: atlet mendaftar, skor dicatat, peringkat langsung tampil. Kini mayoritas klub panahan Indonesia menjalankan event-nya di sini. Dibangun dari dalam olahraganya: saya juri panahan berlisensi.',
      kindEn: 'Sports app for clubs and event organisers.',
      kindId: 'Aplikasi olahraga untuk klub dan panitia.',
      proofEn: '8,000+ active users.',
      proofId: '8.000+ pengguna aktif.',
      href: '/case/myarchery',
      exhibit: {
        id: 'myarchery',
        letter: 'B',
        captionEn: 'The organiser’s scoring screen: enter one round of arrows, and the ranking updates itself.',
        captionId: 'Layar skor panitia: satu putaran tembakan diisi, peringkat langsung diperbarui sendiri.',
        altEn: 'The MyArchery admin qualification scoring screen: an operator opens an archer, enters six arrows for an end, saves, and the archer moves up the ranking table.',
        altId: 'Layar skoring kualifikasi admin MyArchery: operator membuka satu pemanah, mengisi enam anak panah untuk satu rambahan, menyimpan, lalu pemanah itu naik di tabel peringkat.',
      },
    },
    {
      key: 'campaignforge',
      title: 'CampaignForge',
      bodyEn:
        'For people who earn a commission by promoting other companies’ products. Describe the product once, and it writes 5 ads, 5 sales pages and 3 welcome emails, then sets them up on three platforms in one click. Built in two weeks.',
      bodyId:
        'Untuk orang yang mendapat komisi dari mempromosikan produk perusahaan lain. Cukup jelaskan produknya sekali, lalu alat ini menulis 5 iklan, 5 halaman penjualan, dan 3 email sambutan, kemudian memasangnya di tiga platform dalam satu klik. Dibangun dalam dua minggu.',
      kindEn: 'AI tool. Sends the work to Meta (Facebook and Instagram ads), Vercel (web pages) and Brevo (email).',
      kindId: 'Alat AI. Hasilnya dikirim ke Meta (iklan Facebook dan Instagram), Vercel (halaman web), dan Brevo (email).',
      href: '/case/campaign-forge',
      exhibit: {
        id: 'campaignforge',
        letter: 'C',
        captionEn: 'One product description in; ads, sales pages and emails out.',
        captionId: 'Satu deskripsi produk masuk; iklan, halaman penjualan, dan email keluar.',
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
        'A free add-on for programmers. It lets them use 30+ of the newest AI models inside the coding assistant they already use, for a fraction of what the paid plan costs. Nothing new to learn.',
      bodyId:
        'Add-on gratis untuk programmer. Mereka bisa memakai 30+ model AI terbaru di dalam asisten coding yang sudah mereka pakai, dengan biaya jauh di bawah paket berbayarnya. Tidak ada yang perlu dipelajari ulang.',
      kindEn: 'Free, open-source tool for GitHub Copilot Chat.',
      kindId: 'Alat open source gratis untuk GitHub Copilot Chat.',
      proofEn: `${n} installs, rated 5.0.`,
      proofId: `${n} instalasi, rating 5.0.`,
      href: '/case/opencode',
      exhibit: {
        id: 'opencode',
        letter: 'D',
        captionEn: 'More AI models in the same picker, with usage shown at the bottom of the screen.',
        captionId: 'Lebih banyak model AI di menu pilihan yang sama, dengan pemakaian tampil di bawah layar.',
        altEn: 'VS Code with Copilot Chat: a model is picked from the extended list, a prompt is sent and answered, and the usage meter ticks up.',
        altId: 'VS Code dengan Copilot Chat: model dipilih dari daftar tambahan, prompt dikirim dan dijawab, lalu meter pemakaian naik.',
      },
    },
    {
      key: 'blazz',
      title: 'Blazz',
      bodyEn:
        'Many Indonesian small businesses sell through WhatsApp. Blazz helps them keep up with customer chats: the AI suggests a reply, and a person puts it in and sends it.',
      bodyId:
        'Banyak UKM Indonesia berjualan lewat WhatsApp. Blazz membantu mereka melayani chat pelanggan: AI mengusulkan balasan, lalu orangnya memasukkan dan mengirim.',
      kindEn: 'WhatsApp software for small businesses.',
      kindId: 'Software WhatsApp untuk UKM.',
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
        "Helps Indonesia’s national roads authority keep track of road and bridge conditions, so damage gets reported instead of overlooked. A bridge nobody reports stays broken.",
      bodyId:
        'Membantu Ditjen Bina Marga memantau kondisi jalan dan jembatan nasional, supaya kerusakan tercatat dan tidak terlewat. Jembatan yang tidak dilaporkan akan tetap rusak.',
      kindEn: 'Government, monitoring screen with field sensors.',
      kindId: 'Pemerintahan, layar pemantauan dengan sensor lapangan.',
    },
    {
      key: 'novaliners',
      title: 'Novaliners',
      bodyEn:
        'Helps a business owner decide what to do next to grow sales. It looks at what is known about the business, points out what is still unknown, and suggests one next step it can justify.',
      bodyId:
        'Membantu pemilik usaha memutuskan langkah berikutnya untuk menaikkan penjualan. Alat ini membaca apa yang sudah diketahui tentang usahanya, menunjukkan apa yang belum diketahui, lalu menyarankan satu langkah yang bisa dipertanggungjawabkan.',
      kindEn: 'Decision tool built on Google’s AI (Gemini).',
      kindId: 'Alat bantu keputusan dengan AI Google (Gemini).',
      proofEn: 'AI Builder Cup 2026 entry.',
      proofId: 'Peserta AI Builder Cup 2026.',
      href: 'https://novaliners-4sphntnsyq-et.a.run.app',
      external: true,
    },
    {
      key: 'book',
      title: 'Cara Validasi Ide Bisnis dalam Waktu Cepat',
      bodyEn:
        'A 7-day method to check whether people will pay for a business idea, before you spend money building it.',
      bodyId: 'Metode 7 hari untuk mengecek apakah orang mau membayar sebuah ide bisnis, sebelum uang keluar untuk membangunnya.',
      kindEn: 'Book.',
      kindId: 'Buku.',
      proofEn: 'validasiidebisnis.com',
      proofId: 'validasiidebisnis.com',
      href: 'https://validasiidebisnis.com',
      external: true,
      wide: true,
      img: { src: '/ebook-validasi-ide-bisnis.webp', w: 1024, h: 901, altEn: 'Book cover', altId: 'Sampul buku', pos: '50% 50%' },
    },
  ];
}

function Row({ e }: { e: Entry }) {
  const inner = (
    <>
      {e.img && (
        <span className="h-work__thumb" aria-hidden="true">
          <Image
            src={e.img.src}
            alt=""
            width={e.img.w}
            height={e.img.h}
            sizes="(max-width: 899px) 92vw, 220px"
            style={{ objectPosition: e.img.pos ?? '50% 50%' }}
          />
        </span>
      )}
      <h3 className="h-work__title">{e.title}</h3>
      <span className="h-work__body">
        <T en={e.bodyEn} id={e.bodyId} />
      </span>
      <span className="h-work__meta">
        <span className="h-work__kind">
          <T en={e.kindEn} id={e.kindId} />
        </span>
        {e.proofEn && (
          <span className="h-work__proof">
            <PencilTick />
            <T en={e.proofEn} id={e.proofId ?? e.proofEn} />
          </span>
        )}
      </span>
      <span className="h-work__go" aria-hidden="true">
        {e.href ? (e.external ? '↗' : '→') : null}
      </span>
    </>
  );

  const cls = `h-work__row${e.wide ? ' is-wide' : ''}`;

  if (!e.href) {
    return <div className={`${cls} is-static`}>{inner}</div>;
  }
  if (e.external) {
    return (
      <a className={cls} href={e.href} target="_blank" rel="noopener noreferrer">
        {inner}
        <span className="h-sr">
          {' '}
          <T en="(opens in a new tab)" id="(membuka di tab baru)" />
        </span>
      </a>
    );
  }
  return (
    <Link className={cls} href={e.href}>
      {inner}
    </Link>
  );
}

export function Work() {
  const entries = useEntries();

  return (
    <section id="work" className="h-work" aria-labelledby="work-title">
      <div className="h-section h-work__head has-atmos">
        <Atmos grid lamp ruler spill />
        <div className="h-frame">
          <aside className="h-margin">
            <p className="h-note">
              <T en="The problem first. The technology after." id="Masalahnya dulu. Teknologinya menyusul." />
            </p>
          </aside>
          <div className="h-body">
            <h2 id="work-title" className="h-title">
              <T
                en="Each of these started with a business problem. Here is the problem, and what was built."
                id="Semuanya berangkat dari masalah bisnis. Ini masalahnya, dan apa yang dibangun."
              />
            </h2>
          </div>
        </div>
      </div>

      <Featured />

      <div className="h-section h-work__index has-atmos">
        <Atmos grid lamp />
        <div className="h-frame">
          <aside className="h-margin">
            <p className="h-note">
              <T en="Other things I have built, and one book." id="Hal lain yang saya bangun, dan satu buku." />
            </p>
          </aside>
          {/* Two columns across the full frame: the index is a ledger, not a
              stack of full-width rows. The book closes it on a full-width row. */}
          <ul className="h-full h-work__list">
            {entries.map((e) => (
              <li key={e.key} className={e.wide ? 'is-wide' : undefined}>
                <Row e={e} />
                {e.exhibit && (
                  <div className="h-work__exhibit">
                    <Exhibit {...e.exhibit} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
