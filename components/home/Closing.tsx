'use client';

import './styles/closing.css';
import { useEffect, useState } from 'react';
import { T } from '@/components/T';
import { useInView } from './useInView';
import { PencilUnderline } from './Redline';
import { Atmos } from './Atmos';
import { useLocale } from 'next-intl';
import { EMAIL, waLink } from '@/lib/contact';

export function Closing() {
  const { ref: titleRef, inView } = useInView<HTMLHeadingElement>(0.5);
  const [copied, setCopied] = useState(false);
  const locale = useLocale();
  const waText =
    locale === 'id'
      ? 'Halo Oci, saya mau cerita soal bisnis saya.'
      : 'Hi Oci, I’d like to tell you about my business.';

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
    <footer id="contact" className="h-section on-ink h-close has-atmos" aria-labelledby="contact-title">
      <Atmos aurora vignette grid lamp />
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
                  Tell me what isn’t working. I’ll tell you{' '}
                  <PencilUnderline play={inView}>honestly</PencilUnderline> whether I can help, and where I’d start.
                </>
              }
              id={
                <>
                  Ceritakan apa yang belum berjalan. Saya akan bilang{' '}
                  <PencilUnderline play={inView}>terus terang</PencilUnderline> apakah saya bisa membantu, dan dari mana saya akan mulai.
                </>
              }
            />
          </h2>

          {/* What happens after the click, so writing in feels safe. */}
          <ol className="h-close__steps">
            <li>
              <T
                en="Email or WhatsApp me a few lines: what your business does and what is going wrong. No technical terms needed."
                id="Kirim email atau WhatsApp beberapa kalimat: bisnis Anda apa, dan apa yang sedang bermasalah. Tidak perlu istilah teknis."
              />
            </li>
            <li>
              <T
                en="I reply personally, and we set up a short call."
                id="Saya balas sendiri, lalu kita atur panggilan singkat."
              />
            </li>
            <li>
              <T
                en="On the call I tell you what I would do first, and whether I’m the right person for it."
                id="Di panggilan itu saya sampaikan apa yang akan saya kerjakan lebih dulu, dan apakah saya orang yang tepat untuk itu."
              />
            </li>
          </ol>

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
              className="h-btn h-close__wa"
              href={waLink(waText)}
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
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm.01 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" />
              </svg>
              WhatsApp
              <span className="h-arrow" aria-hidden="true">↗</span>
              <span className="h-sr">
                {' '}
                <T en="(opens in a new tab)" id="(membuka di tab baru)" />
              </span>
            </a>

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
