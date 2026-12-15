'use client';

import './styles/hero.css';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { T } from '@/components/T';
import { Redline } from './Redline';
import { Hero3D } from './Hero3D';

/**
 * Load choreography (total ≈ 1.5s, each move ≤ 400ms):
 *   0ms     headline lines rise in (80ms stagger)
 *   650ms   blue pencil strikes the vague word, caret, precise word
 *   500ms   lead + actions, portrait
 */
export function Hero() {
  const locale = useLocale();
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setPlay(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const id = locale === 'id';

  return (
    <header id="top" className="h-hero">
      <Hero3D />
      <div className="h-frame">
        <aside className="h-margin h-hero__margin">
          <figure className="h-hero__portrait">
            <span className="h-hero__frame">
            <Image
              src="/profile.png"
              alt={id ? 'Potret Oci Moerdani' : 'Portrait of Oci Moerdani'}
              width={1024}
              height={1024}
              priority
              sizes="(max-width: 899px) 40vw, 260px"
            />
            </span>
            <figcaption className="h-note">
              <T
                en="Laksmana (Oci) Tri Moerdani, Jakarta. Co-founder of Reka Cipta Digital. Twenty years in digital work, clients on three continents."
                id="Laksmana (Oci) Tri Moerdani, Jakarta. Co-founder Reka Cipta Digital. Dua puluh tahun di dunia digital, klien di tiga benua."
              />
            </figcaption>
          </figure>
        </aside>

        <div className="h-body">
          <h1 className="h-hero__title">
            <span className="h-sr">
              {id
                ? 'Saya bantu bisnis membangun aplikasi yang berguna, bukan sekadar keren.'
                : 'I help businesses build the software they need, not just the software they want.'}
            </span>
            {/* Three lines set by hand. The pencil strikes "want" and writes
                "need": the whole practice in one edit, readable by anyone. */}
            <span aria-hidden="true">
              {id ? (
                <>
                  {/* Measured against the column (max ≈ 9.07em per line):
                      "yang diinginkan → dibutuhkan." needs 9.98em and wraps to a
                      fourth line; "keren → berguna" keeps a full sentence in three
                      (7.11 / 8.64 / 8.64em). */}
                  <Line i={0}>Saya bantu bisnis</Line>
                  <Line i={1}>membangun aplikasi</Line>
                  <Line i={2}>
                    yang <Redline from="keren" to="berguna." play={play} delay={650} />
                  </Line>
                </>
              ) : (
                <>
                  <Line i={0}>I help businesses</Line>
                  <Line i={1}>build the software</Line>
                  <Line i={2}>
                    they <Redline from="want" to="need." play={play} delay={650} />
                  </Line>
                </>
              )}
            </span>
          </h1>

          <div className="h-hero__foot">
            <p className="h-hero__lead">
              <T
                en="I’m Oci Moerdani, a part-time head of product (Fractional CPO) in Jakarta. Bring me a business problem; no technical words needed. I work out what has to be built, plan it in the right order, and lead the team until it runs."
                id="Saya Oci Moerdani, kepala produk paruh waktu (Fractional CPO) di Jakarta. Ceritakan masalah bisnisnya, tidak perlu bahasa teknis. Saya tentukan apa yang perlu dibangun, susun urutannya dengan benar, dan pimpin timnya sampai berjalan."
              />
            </p>
            <div className="h-hero__actions">
              <a href="#contact" className="h-btn h-btn--primary">
                <T en="Tell me about your problem" id="Ceritakan masalah Anda" />
                <span className="h-arrow" aria-hidden="true">→</span>
              </a>
              <a href="#help" className="h-btn">
                <T en="See what I can help with" id="Lihat yang bisa saya bantu" />
                <span className="h-arrow h-arrow--down" aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function Line({ children, i }: { children: React.ReactNode; i: number }) {
  return (
    <span className="h-hero__line" style={{ ['--i' as string]: i }}>
      {children}
    </span>
  );
}
