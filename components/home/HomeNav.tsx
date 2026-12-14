'use client';

import './styles/nav.css';
import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { T } from '@/components/T';

const sections = [
  { id: 'work', en: 'Work', idn: 'Karya' },
  { id: 'approach', en: 'Approach', idn: 'Cara kerja' },
  { id: 'timeline', en: 'Journey', idn: 'Perjalanan' },
  { id: 'contact', en: 'Contact', idn: 'Kontak' },
];

export function HomeNav() {
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  // Rule under the bar only once the page has moved.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mark the section in the middle of the viewport as current.
  useEffect(() => {
    // Watch every landmark section, so the mark clears over sections
    // that have no nav item (practice, proof, record).
    const els = ['top', 'practice', 'work', 'approach', 'timeline', 'proof', 'record', 'contact']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Mobile sheet: Escape closes, page doesn't scroll behind it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  const links = (onClick?: () => void) =>
    sections.map((s) => (
      <li key={s.id}>
        <a
          href={`#${s.id}`}
          className="h-nav__link"
          aria-current={current === s.id ? 'true' : undefined}
          onClick={onClick}
        >
          <T en={s.en} id={s.idn} />
        </a>
      </li>
    ));

  const writing = (onClick?: () => void) => (
    <li>
      <Link href="/writing" className="h-nav__link" onClick={onClick}>
        <T en="Writing" id="Tulisan" />
      </Link>
    </li>
  );

  const lang = (
    <div className="h-nav__lang" role="group" aria-label={locale === 'id' ? 'Bahasa' : 'Language'}>
      <Link href="/" locale="en" hrefLang="en" lang="en" aria-current={locale === 'en' ? 'true' : undefined}>
        EN
      </Link>
      <Link href="/" locale="id" hrefLang="id" lang="id" aria-current={locale === 'id' ? 'true' : undefined}>
        ID
      </Link>
    </div>
  );

  return (
    <nav className={`h-nav ${scrolled ? 'is-scrolled' : ''}`} aria-label={locale === 'id' ? 'Utama' : 'Main'}>
      <div className="h-nav__bar">
        <a href="#top" className="h-nav__mark" aria-label="Oci Moerdani, top of page">
          Oci Moerdani
        </a>

        <ul className="h-nav__links">
          {links()}
          {writing()}
        </ul>

        <div className="h-nav__end">
          {lang}
          <button
            type="button"
            className="h-nav__menu"
            aria-expanded={open}
            aria-controls="h-nav-sheet"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <T en="Close" id="Tutup" /> : <T en="Menu" id="Menu" />}
          </button>
        </div>
      </div>

      <div id="h-nav-sheet" className={`h-nav__sheet ${open ? 'is-open' : ''}`} hidden={!open}>
        <ul>
          {links(() => setOpen(false))}
          {writing(() => setOpen(false))}
        </ul>
      </div>
    </nav>
  );
}
