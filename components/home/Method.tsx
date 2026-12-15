'use client';

import './styles/method.css';
import { useLocale } from 'next-intl';
import { T } from '@/components/T';
import { Redline } from './Redline';
import { Atmos } from './Atmos';
import { useInView } from './useInView';

const principles = [
  {
    key: 'sentence',
    titleEn: 'Name the problem in one sentence',
    titleId: 'Sebutkan masalahnya dalam satu kalimat',
    bodyEn:
      "Then build the smallest version that shows whether the idea works. If the problem can’t be said in one sentence, it isn’t ready to build, however good the presentation looks. This is what keeps you from paying for the wrong thing.",
    bodyId:
      'Lalu bangun versi terkecil yang bisa menunjukkan apakah idenya jalan. Kalau masalahnya tidak bisa diucapkan dalam satu kalimat, proyeknya belum siap dibangun, sebagus apa pun presentasinya. Inilah yang menjaga Anda dari membayar untuk hal yang salah.',
  },
  {
    key: 'sequence',
    titleEn: 'The right order beats speed',
    titleId: 'Urutan yang benar mengalahkan kecepatan',
    bodyEn:
      'At PRO Archery I first wanted to start with the online shop for customers. Two months inside the messy stock records showed me it would only put the same mess behind a nicer screen. Each step has to work before the next one begins.',
    bodyId:
      'Di PRO Archery saya awalnya ingin mulai dari toko online untuk pembeli. Tapi dua bulan berurusan dengan data stok yang berantakan bikin saya sadar: itu cuma menaruh kekacauan yang sama di balik tampilan yang lebih rapi. Tiap tahap harus jalan dulu sebelum tahap berikutnya.',
  },
  {
    key: 'cfo',
    titleEn: 'Goals the person paying would approve',
    titleId: 'Tujuan yang disetujui pemegang anggaran',
    bodyEn:
      "The failed projects I’ve seen didn’t fail on process. Nobody was made to write down what the business actually needed, in plain words the person holding the budget would sign. Writing that down is my job.",
    bodyId:
      'Proyek gagal yang pernah saya lihat bukan gagal karena prosesnya. Tidak ada yang diminta menuliskan apa yang sebenarnya dibutuhkan bisnis, dalam bahasa sederhana yang mau disetujui pemegang anggaran. Menuliskan itu adalah pekerjaan saya.',
  },
];

/** The second pencil edit: the plan as first written, and as corrected. */
function Correction() {
  const locale = useLocale();
  const { ref, inView } = useInView<HTMLParagraphElement>(0.8);
  const id = locale === 'id';
  return (
    <p ref={ref} className="h-method__edit">
      <span className="h-sr">
        {id ? 'Rencana awal: toko online dulu. Diperbaiki: data stok dulu.' : 'First plan: online shop first. Corrected: stock records first.'}
      </span>
      <Redline
        from={id ? 'Toko online dulu.' : 'Online shop first.'}
        to={id ? 'Data stok dulu.' : 'Stock records first.'}
        play={inView}
        delay={120}
      />
    </p>
  );
}

export function Method() {
  return (
    <section
      id="approach"
      className="h-section h-method on-ink has-atmos h-method--blueprint"
      aria-labelledby="approach-title"
    >
      <Atmos grid lamp ruler />
      <div className="h-frame">
        <aside className="h-margin">
          <p className="h-note">
            <T en="How I work. Three rules, learned in that order." id="Cara saya bekerja. Tiga aturan, dipelajari dengan urutan itu." />
          </p>
        </aside>
        <div className="h-body">
          <h2 id="approach-title" className="h-title">
            <T
              en="Agree on what the business needs before any money goes into building."
              id="Sepakati dulu apa yang dibutuhkan bisnis, sebelum uang keluar untuk membangun."
            />
          </h2>

          <div className="h-method__list">
            {principles.map((p) => (
              <article key={p.key} className={`h-method__item h-method__item--${p.key}`}>
                <h3 className="h-method__title">
                  <T en={p.titleEn} id={p.titleId} />
                </h3>
                <div className="h-method__text">
                  {p.key === 'sequence' && <Correction />}
                  <p>
                    <T en={p.bodyEn} id={p.bodyId} />
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
