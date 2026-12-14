'use client';

import './styles/practice.css';
import './styles/help.css';
import './styles/offers.css';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { T } from '@/components/T';
import { EMAIL, waLink } from '@/lib/contact';
import { Atmos } from './Atmos';

/**
 * The work-with-me page: four ways in, chosen by situation, not by service
 * name. No prices or durations are published (owner's decision, Dec 2026):
 * scope and price are agreed after the first conversation.
 *
 * Every "done before" line points at something already sourced on the site
 * (Method, Work, Help, Proof and the case studies). Do not add numbers here
 * that the case studies do not carry.
 */

type L = { en: string; id: string };

type Offer = {
  key: string;
  name: L;
  alias?: string;
  tag?: L;
  forWho: L;
  doing: L;
  get: L[];
  format: L;
  proof: L;
  proofHref?: string;
};

const offers: Offer[] = [
  {
    key: 'diagnosis',
    name: { en: 'Diagnosis session', id: 'Sesi diagnosis' },
    tag: { en: 'The place to start', id: 'Titik awal yang disarankan' },
    forWho: {
      en: 'Business owners who feel something isn’t working (orders, stock, the team, an app that doesn’t help) but can’t yet say exactly what.',
      id: 'Pemilik usaha yang merasa ada yang tidak beres (pesanan, stok, tim, atau aplikasi yang tidak membantu), tapi belum bisa menyebutkan masalahnya dengan tepat.',
    },
    doing: {
      en: 'We go through how your business runs today. I keep asking until the problem fits in one sentence, then look at what should be fixed first.',
      id: 'Kita telusuri cara bisnis Anda berjalan hari ini. Saya terus bertanya sampai masalahnya muat dalam satu kalimat, lalu melihat apa yang sebaiknya dibenahi lebih dulu.',
    },
    get: [
      { en: 'The problem, written in one sentence you can share with your team.', id: 'Masalahnya, ditulis dalam satu kalimat yang bisa Anda bagikan ke tim.' },
      { en: 'The first step I would take, and why that one comes first.', id: 'Langkah pertama yang akan saya ambil, dan alasan kenapa itu yang lebih dulu.' },
      { en: 'An honest answer on whether you need me for the rest. Sometimes you won’t.', id: 'Jawaban jujur apakah Anda butuh saya untuk sisanya. Kadang tidak.' },
    ],
    format: { en: 'One focused session.', id: 'Satu sesi fokus.' },
    proof: {
      en: 'The same first step as at Pro Archery: two months with the stock records before building the online shop, which changed the whole plan.',
      id: 'Langkah pertama yang sama seperti di Pro Archery: dua bulan menelusuri data stok sebelum membangun toko online, dan itu mengubah seluruh rencana.',
    },
    proofHref: '/case/pro-archery',
  },
  {
    key: 'founder',
    name: { en: 'Founder sessions', id: 'Sesi untuk founder' },
    forWho: {
      en: 'Founders with an idea or an early business who need a business plan investors will take seriously. If you need the app itself built, see “Plan and build it”.',
      id: 'Founder yang punya ide atau usaha tahap awal dan butuh rencana bisnis (business plan) yang dipercaya investor. Kalau yang Anda butuhkan aplikasinya dibangun, lihat “Dirancang dan dibangun”.',
    },
    doing: {
      en: 'We work through the idea together: the problem, the customers and the numbers. Then I turn it into a clear, detailed business plan.',
      id: 'Kita bedah idenya bersama: masalahnya, pelanggannya, dan angka-angkanya. Lalu saya susun menjadi rencana bisnis yang jelas dan rinci.',
    },
    get: [
      { en: 'A detailed business plan you can put in front of investors.', id: 'Rencana bisnis yang rinci dan siap ditunjukkan ke investor.' },
      { en: 'Numbers you can explain when someone asks where they came from.', id: 'Angka yang bisa Anda jelaskan saat ada yang bertanya dari mana asalnya.' },
    ],
    format: { en: 'A few focused sessions, not months.', id: 'Beberapa sesi fokus, bukan berbulan-bulan.' },
    proof: {
      en: 'Rated 5.0 on Fiverr, the freelance marketplace, by clients in Norway, the United States and Indonesia.',
      id: 'Rating 5.0 di Fiverr, platform jasa freelance, dari klien di Norwegia, Amerika Serikat, dan Indonesia.',
    },
    proofHref: '/#proof',
  },
  {
    key: 'cpo',
    name: { en: 'Part-time head of product', id: 'Kepala produk paruh waktu' },
    alias: '(Fractional CPO)',
    forWho: {
      en: 'Companies that need software (an app, an internal system, an online shop) but have no senior person to lead it, and aren’t ready to hire one full-time.',
      id: 'Perusahaan yang butuh software (aplikasi, sistem internal, toko online) tapi belum punya orang senior untuk memimpinnya, dan belum siap merekrut satu orang penuh waktu.',
    },
    doing: {
      en: 'I join your team part-time. Together we decide what gets built first, I write down what “finished” means, and I lead the developers until it runs.',
      id: 'Saya bergabung dengan tim Anda secara paruh waktu. Bersama kita tentukan apa yang dibangun lebih dulu, saya tuliskan arti “selesai”, dan saya pimpin developer sampai berjalan.',
    },
    get: [
      { en: 'One person accountable for the product, without a full-time hire.', id: 'Satu orang yang bertanggung jawab atas produk, tanpa harus merekrut penuh waktu.' },
      { en: 'A written order of work, so the team builds the right thing first.', id: 'Urutan kerja tertulis, supaya tim membangun hal yang tepat lebih dulu.' },
      { en: 'Steps that each work before the next one starts.', id: 'Tahapan yang masing-masing harus jalan dulu sebelum tahap berikutnya dimulai.' },
    ],
    format: { en: 'Ongoing and part-time. How many days a week is agreed with you.', id: 'Berkelanjutan dan paruh waktu. Berapa hari per minggu, kita sepakati bersama.' },
    proof: {
      en: 'Pro Archery, since October 2024: stock records first, then sales across the stores, then the online shop, now in trial.',
      id: 'Pro Archery, sejak Oktober 2024: data stok dulu, lalu penjualan di toko-toko, lalu toko online yang kini sedang uji coba.',
    },
    proofHref: '/case/pro-archery',
  },
  {
    key: 'build',
    name: { en: 'Plan and build it', id: 'Dirancang dan dibangun' },
    forWho: {
      en: 'Businesses with a clear problem that needs an app or a system, from plan to launch.',
      id: 'Bisnis dengan masalah yang jelas dan butuh aplikasi atau sistem, dari rencana sampai diluncurkan.',
    },
    doing: {
      en: 'I plan it, build it with a small team, and stay until people are actually using it. We start with the smallest version that shows it works.',
      id: 'Saya rancang, bangun bersama tim kecil, dan tetap mendampingi sampai benar-benar dipakai. Kita mulai dari versi terkecil yang menunjukkan bahwa ia berjalan.',
    },
    get: [
      { en: 'A working app or system that your team or your customers use.', id: 'Aplikasi atau sistem yang berjalan dan dipakai tim atau pelanggan Anda.' },
      { en: 'Something working early, then improved step by step.', id: 'Sesuatu yang sudah bisa dipakai sejak awal, lalu disempurnakan bertahap.' },
    ],
    format: { en: 'A project, with scope and price agreed after the first conversation.', id: 'Sebuah proyek, dengan cakupan dan harga yang disepakati setelah obrolan pertama.' },
    proof: {
      en: 'MyArchery.id, the archery event app: certificates that took days now take minutes, and registration no longer means checking 200 names against transfer screenshots by hand.',
      id: 'MyArchery.id, aplikasi event panahan: sertifikat yang dulu makan berhari-hari kini selesai dalam hitungan menit, dan pendaftaran tidak lagi berarti mencocokkan 200 nama dengan screenshot transfer satu per satu.',
    },
    proofHref: '/case/myarchery',
  },
];

const chooser: { key: string; situation: L }[] = [
  { key: 'diagnosis', situation: { en: '“Something is wrong, but I’m not sure what, or where to start.”', id: '“Ada yang tidak beres, tapi saya belum tahu apa, atau harus mulai dari mana.”' } },
  { key: 'founder', situation: { en: '“I have an idea and need a plan investors will take seriously.”', id: '“Saya punya ide dan butuh rencana yang dipercaya investor.”' } },
  { key: 'cpo', situation: { en: '“We need software, but nobody senior is leading it.”', id: '“Kami butuh software, tapi tidak ada orang senior yang memimpinnya.”' } },
  { key: 'build', situation: { en: '“I know the problem. I need someone to plan it and build it.”', id: '“Masalahnya sudah jelas. Saya butuh orang untuk merancang dan membangunnya.”' } },
];

const steps: L[] = [
  { en: 'Tell me what is going on, by email or WhatsApp. No technical words needed.', id: 'Ceritakan situasinya lewat email atau WhatsApp. Tidak perlu istilah teknis.' },
  { en: 'I reply personally, and we set up a short call.', id: 'Saya balas sendiri, lalu kita atur panggilan singkat.' },
  { en: 'On the call I suggest which way fits, or tell you honestly if I’m not the right person.', id: 'Di panggilan itu saya sarankan cara yang pas, atau bilang terus terang kalau saya bukan orang yang tepat.' },
  { en: 'We agree on the scope and the price before any work starts.', id: 'Kita sepakati cakupan dan harganya sebelum pekerjaan dimulai.' },
];

const faq: { q: L; a: L }[] = [
  {
    q: { en: 'Do I need to know the technical terms?', id: 'Apakah saya perlu paham istilah teknis?' },
    a: {
      en: 'No. Describe the problem the way you would tell a friend. Working out the technical side is my job.',
      id: 'Tidak. Ceritakan masalahnya seperti Anda bercerita ke teman. Urusan teknisnya adalah pekerjaan saya.',
    },
  },
  {
    q: { en: 'How much does it cost?', id: 'Berapa biayanya?' },
    a: {
      en: 'It depends on what needs doing, so there are no fixed prices here. After the first conversation you get a clear scope and price before anything starts.',
      id: 'Tergantung apa yang perlu dikerjakan, jadi tidak ada harga tetap di sini. Setelah obrolan pertama, Anda mendapat cakupan dan harga yang jelas sebelum apa pun dimulai.',
    },
  },
  {
    q: { en: 'What if I’m not sure which one I need?', id: 'Bagaimana kalau saya belum yakin butuh yang mana?' },
    a: {
      en: 'Start with the diagnosis session, or just write in. I’ll suggest one.',
      id: 'Mulai saja dari sesi diagnosis, atau langsung hubungi saya. Nanti saya sarankan yang pas.',
    },
  },
  {
    q: { en: 'Where are you based?', id: 'Anda berbasis di mana?' },
    a: {
      en: 'Jakarta. I also work remotely: clients who reviewed my business plans are in Norway, the United States and Indonesia.',
      id: 'Jakarta. Saya juga bekerja jarak jauh: klien yang mengulas business plan saya berasal dari Norwegia, Amerika Serikat, dan Indonesia.',
    },
  },
];

function OfferBlock({ o, locale }: { o: Offer; locale: string }) {
  const id = locale === 'id';
  const pick = (l: L) => (id ? l.id : l.en);
  const wa = waLink(
    id ? `Halo Oci, saya tertarik dengan ${o.name.id}. Situasi saya: ` : `Hi Oci, I’m interested in the ${o.name.en}. My situation: `,
  );
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(pick(o.name))}`;

  return (
    <article id={o.key} className="h-offer" aria-labelledby={`${o.key}-title`}>
      <header className="h-offer__head">
        {o.tag && (
          <p className="h-offer__tag">
            <T en={o.tag.en} id={o.tag.id} />
          </p>
        )}
        <h2 id={`${o.key}-title`} className="h-offer__name">
          <T en={o.name.en} id={o.name.id} />
          {o.alias && <span className="h-practice__alias">{o.alias}</span>}
        </h2>
        <p className="h-offer__for">
          <span className="h-help__label">
            <T en="Who it’s for" id="Untuk siapa" />
          </span>
          <T en={o.forWho.en} id={o.forWho.id} />
        </p>
      </header>

      <dl className="h-offer__facts">
        <div>
          <dt className="h-help__label"><T en="What I do" id="Yang saya lakukan" /></dt>
          <dd><T en={o.doing.en} id={o.doing.id} /></dd>
        </div>
        <div>
          <dt className="h-help__label"><T en="What you get" id="Yang Anda dapat" /></dt>
          <dd>
            <ul className="h-offer__get">
              {o.get.map((g) => (
                <li key={g.en}><T en={g.en} id={g.id} /></li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt className="h-help__label"><T en="Format" id="Bentuk" /></dt>
          <dd><T en={o.format.en} id={o.format.id} /></dd>
        </div>
        <div>
          <dt className="h-help__label"><T en="Done before" id="Pernah dikerjakan" /></dt>
          <dd className="h-help__proof">
            {o.proofHref ? (
              <Link href={o.proofHref} className="h-link">
                <T en={o.proof.en} id={o.proof.id} />
              </Link>
            ) : (
              <T en={o.proof.en} id={o.proof.id} />
            )}
          </dd>
        </div>
      </dl>

      <p className="h-offer__actions">
        <a className="h-btn h-btn--primary" href={wa} target="_blank" rel="noopener noreferrer">
          <T en="Ask about this on WhatsApp" id="Tanya lewat WhatsApp" />
          <span className="h-arrow" aria-hidden="true">↗</span>
          <span className="h-sr">
            {' '}
            <T en="(opens in a new tab)" id="(membuka di tab baru)" />
          </span>
        </a>
        <a className="h-btn" href={mail}>
          <T en="Or by email" id="Atau lewat email" />
          <span className="h-arrow" aria-hidden="true">→</span>
        </a>
      </p>
    </article>
  );
}

export function Offers() {
  const locale = useLocale();
  const name = (key: string) => offers.find((o) => o.key === key)!.name;

  return (
    <>
      <div className="h-stage on-ink has-atmos">
        <Atmos aurora vignette grid lamp canvas />
        <header id="top" className="h-section h-offers__intro">
          <div className="h-frame">
            <aside className="h-margin">
              <p className="h-note">
                <T
                  en="Prices depend on the scope, so we talk about them after the first conversation, once the problem is clear."
                  id="Harga tergantung cakupan kerja, jadi kita bicarakan setelah obrolan pertama, saat masalahnya sudah jelas."
                />
              </p>
            </aside>
            <div className="h-body">
              <h1 className="h-offers__title">
                <T en="Four ways to work together." id="Empat cara bekerja sama." />
              </h1>
              <p className="h-lead h-offers__lead">
                <T
                  en="From one conversation about a problem, to leading your product for the long run. You don’t need to know which one you need: tell me what’s going on and I’ll suggest one."
                  id="Dari satu obrolan tentang masalah, sampai memimpin produk Anda dalam jangka panjang. Anda tidak perlu tahu mana yang dibutuhkan: ceritakan situasinya, nanti saya sarankan yang pas."
                />
              </p>
            </div>
          </div>
        </header>
      </div>

      <section className="h-section h-offers__choose has-atmos" aria-labelledby="choose-title">
        <Atmos grid lamp ruler />
        <div className="h-frame">
          <aside className="h-margin">
            <p className="h-note">
              <T en="Pick the sentence that sounds most like you." id="Pilih kalimat yang paling mirip dengan situasi Anda." />
            </p>
          </aside>
          <div className="h-body">
            <h2 id="choose-title" className="h-title">
              <T en="Which one fits?" id="Mana yang cocok?" />
            </h2>
            <ul className="h-offers__chooser">
              {chooser.map((c) => (
                <li key={c.key}>
                  <a href={`#${c.key}`} className="h-offers__pick">
                    <span className="h-offers__situation">
                      <T en={c.situation.en} id={c.situation.id} />
                    </span>
                    <span className="h-offers__to">
                      <T en={name(c.key).en} id={name(c.key).id} />
                      <span className="h-arrow" aria-hidden="true">↓</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="h-section h-offers__list has-atmos" aria-label={locale === 'id' ? 'Rincian tiap cara' : 'Each way in detail'}>
        <Atmos grid lamp />
        <div className="h-frame">
          <div className="h-full h-offers__stack">
            {offers.map((o) => (
              <OfferBlock key={o.key} o={o} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <section className="h-section on-ink h-offers__how has-atmos" aria-labelledby="how-title">
        <Atmos aurora vignette grid lamp />
        <div className="h-frame">
          <aside className="h-margin">
            <p className="h-note">
              <T en="Whichever way you choose, it starts the same." id="Cara mana pun yang Anda pilih, awalnya sama." />
            </p>
          </aside>
          <div className="h-body">
            <h2 id="how-title" className="h-title">
              <T en="How we start" id="Cara memulai" />
            </h2>
            <ol className="h-offers__steps">
              {steps.map((s) => (
                <li key={s.en}><T en={s.en} id={s.id} /></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="h-section h-offers__faq has-atmos" aria-labelledby="faq-title">
        <Atmos aurora paper grid lamp ruler />
        <div className="h-frame">
          <aside className="h-margin">
            <p className="h-note">
              <T en="Questions people usually ask first." id="Pertanyaan yang biasanya diajukan lebih dulu." />
            </p>
          </aside>
          <div className="h-body">
            <h2 id="faq-title" className="h-title">
              <T en="Before you write in" id="Sebelum Anda menghubungi" />
            </h2>
            <dl className="h-practice__list">
              {faq.map((f) => (
                <div className="h-practice__row" key={f.q.en}>
                  <dt className="h-help__problem">
                    <T en={f.q.en} id={f.q.id} />
                  </dt>
                  <dd className="h-practice__desc">
                    <T en={f.a.en} id={f.a.id} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
