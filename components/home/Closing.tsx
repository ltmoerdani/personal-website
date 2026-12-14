'use client';

import './styles/closing.css';
import { useEffect, useState } from 'react';
import { T } from '@/components/T';
import { useInView } from './useInView';
import { PencilUnderline } from './Redline';

const EMAIL = 'hello@ltmoerdani.com';

export function Closing() {
  const { ref: titleRef, inView } = useInView<HTMLHeadingElement>(0.5);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      // Clipboard unavailable or permission denied: the mailto link still works.
    }
  }

  return (
    <footer id="contact" className="h-section on-ink h-close" aria-labelledby="contact-title">
      <div className="h-frame">
        <p className="h-note h-margin">
          <T
            en="Based in Jakarta. Works with teams on three continents."
            id="Berbasis di Jakarta. Bekerja dengan tim di tiga benua."
          />
        </p>

        <div className="h-body">
          <h2 id="contact-title" ref={titleRef} className="h-close__title">
            <T
              en={
                <>
                  If your product decisions and business outcomes have quietly drifted apart, and nobody’s said it out loud yet, that conversation is{' '}
                  <PencilUnderline play={inView}>welcome</PencilUnderline>.
                </>
              }
              id={
                <>
                  Kalau keputusan produk dan hasil bisnis Anda sudah mulai meleset, dan belum ada yang berani bilang terus terang, saya{' '}
                  <PencilUnderline play={inView}>terbuka</PencilUnderline> untuk obrolan itu.
                </>
              }
            />
          </h2>

          <div className="h-close__actions">
            <a className="h-btn h-close__mail" href={`mailto:${EMAIL}`}>
              {EMAIL}
              <span className="h-arrow" aria-hidden="true">→</span>
            </a>

            <button type="button" className="h-btn h-close__copy" onClick={copyAddress}>
              {copied ? <T en="Copied" id="Tersalin" /> : <T en="Copy address" id="Salin alamat" />}
            </button>
            <span className="h-sr" aria-live="polite">
              {copied ? <T en="Email address copied." id="Alamat email tersalin." /> : null}
            </span>

            <a
              className="h-link h-close__li"
              href="https://www.linkedin.com/in/ltmoerdani"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="h-full h-close__base">
          <span>© 2026 ltmoerdani.com, Jakarta</span>
          <span>
            <T
              en="Fractional CPO and co-founder of Reka Cipta Digital"
              id="Fractional CPO dan co-founder Reka Cipta Digital"
            />
          </span>
          <a href="#top" className="h-link">
            <T en="Back to top ↑" id="Kembali ke atas ↑" />
          </a>
        </div>
      </div>
    </footer>
  );
}
