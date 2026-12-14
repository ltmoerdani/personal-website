'use client';

import './styles/method.css';
import { useLocale } from 'next-intl';
import { T } from '@/components/T';
import { Redline } from './Redline';
import { useInView } from './useInView';

const principles = [
  {
    key: 'sentence',
    titleEn: 'Name the problem in a sentence',
    titleId: 'Sebutkan masalahnya dalam satu kalimat',
    bodyEn:
      "Then build the smallest thing that proves or kills the assumption. If the problem doesn’t fit in a sentence, the project isn’t ready, no matter how good the deck looks.",
    bodyId:
      'Lalu bangun hal terkecil yang membuktikan atau mematikan asumsinya. Kalau masalahnya tidak muat dalam satu kalimat, proyeknya belum siap, sebagus apa pun presentasinya.',
  },
  {
    key: 'sequence',
    titleEn: 'Sequence beats speed',
    titleId: 'Urutan mengalahkan kecepatan',
    bodyEn:
      'At Pro Archery I wanted the consumer platform first. Two months with the inventory mess showed it would only expose the same chaos prettied up. Each phase has to work before the next begins.',
    bodyId:
      'Di Pro Archery saya awalnya ingin mulai dari platform konsumen. Tapi dua bulan bergelut dengan inventori bikin saya sadar: itu cuma menutupi kekacauan yang sama dengan tampilan lebih rapi. Tiap fase harus jalan dulu sebelum fase berikutnya.',
  },
  {
    key: 'cfo',
    titleEn: 'Words a CFO would sign off on',
    titleId: 'Kata-kata yang berani diteken CFO',
    bodyEn:
      "The failures I’ve watched weren’t process failures. The product owner was never forced to define what the business actually needed, in words a CFO would sign off on. That definition is the job.",
    bodyId:
      'Kegagalan yang saya lihat bukan soal proses. Pemilik produknya nggak pernah dipaksa nulis apa yang bisnis sebenarnya butuh, dalam bahasa yang berani diteken CFO. Itulah pekerjaan yang sebenarnya.',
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
        {id ? 'Rencana awal: platform konsumen dulu. Diperbaiki: inventori dulu.' : 'First plan: consumer platform first. Corrected: inventory first.'}
      </span>
      <Redline
        from={id ? 'Platform konsumen dulu.' : 'Consumer platform first.'}
        to={id ? 'Inventori dulu.' : 'Inventory first.'}
        play={inView}
        delay={120}
      />
    </p>
  );
}

export function Method() {
  return (
    <section id="approach" className="h-section h-method" aria-labelledby="approach-title">
      <div className="h-frame">
        <aside className="h-margin">
          <p className="h-note">
            <T en="How I work. Three rules, learned in that order." id="Cara saya bekerja. Tiga aturan, dipelajari dengan urutan itu." />
          </p>
        </aside>
        <div className="h-body">
          <h2 id="approach-title" className="h-title">
            <T
              en="Forcing clarity before the money and the building start."
              id="Memaksa kejelasan sebelum uang dan pembangunan dimulai."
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
