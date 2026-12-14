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
              className="h-btn h-close__li"
              href="https://www.linkedin.com/in/ltmoerdani"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                className="h-close__li-icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
              <span className="h-arrow" aria-hidden="true">↗</span>
              <span className="h-sr">
                {' '}
                <T en="(opens in a new tab)" id="(membuka di tab baru)" />
              </span>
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
