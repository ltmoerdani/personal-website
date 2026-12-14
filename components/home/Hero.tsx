'use client';

import './styles/hero.css';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { T } from '@/components/T';
import { Redline, RedlineFrom, RedlineTo } from './Redline';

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
      <div className="h-frame">
        <aside className="h-margin h-hero__margin">
          <figure className="h-hero__portrait">
            <Image
              src="/profile.png"
              alt={id ? 'Potret Oci Moerdani' : 'Portrait of Oci Moerdani'}
              width={1024}
              height={1024}
              priority
              sizes="(max-width: 899px) 40vw, 260px"
            />
            <figcaption className="h-note">
              <T
                en="Laksmana (Oci) Tri Moerdani, Jakarta. Twenty years in digital work, clients on three continents."
                id="Laksmana (Oci) Tri Moerdani, Jakarta. Dua puluh tahun di dunia digital, klien di tiga benua."
              />
            </figcaption>
          </figure>
        </aside>

        <div className="h-body">
          <h1 className="h-hero__title">
            <span className="h-sr">
              {id
                ? 'Kebanyakan produk gagal bukan karena engineering, tapi karena tidak jelas.'
                : 'Most product failures aren’t engineering problems. They’re clarity problems.'}
            </span>
            <span aria-hidden="true">
              {id ? (
                <>
                  <Line i={0}>Kebanyakan produk</Line>
                  <Line i={1}>gagal karena masalah</Line>
                  <Line i={2}>
                    <Redline from="engineering" to="kejelasan." play={play} delay={650} />
                  </Line>
                </>
              ) : (
                <>
                  {/* Three lines, set by hand like the Indonesian version: the
                      struck word and its caret end line 2, the correction opens
                      line 3 so "clarity" sits flush with the lines above. */}
                  <Line i={0}>Most product failures</Line>
                  <Line i={1}>
                    are <RedlineFrom from="engineering" caret play={play} delay={650} />
                  </Line>
                  <Line i={2}>
                    <RedlineTo to="clarity" caret={false} play={play} delay={650} /> problems.
                  </Line>
                </>
              )}
            </span>
          </h1>

          <div className="h-hero__foot">
            <p className="h-hero__lead">
              <T
                en="Fractional CPO and co-founder of Reka Cipta Digital. Twenty years in digital work, most of it learning the hard way which product decisions actually hold up."
                id="Fractional CPO dan co-founder Reka Cipta Digital. Dua puluh tahun di dunia digital, sebagian besarnya habis untuk belajar mana keputusan produk yang benar-benar bertahan dan mana yang tidak."
              />
            </p>
            <div className="h-hero__actions">
              <a href="#contact" className="h-btn h-btn--primary">
                <T en="Start a conversation" id="Mulai obrolan" />
                <span className="h-arrow" aria-hidden="true">→</span>
              </a>
              <a href="#work" className="h-btn">
                <T en="See the work" id="Lihat karya" />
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
