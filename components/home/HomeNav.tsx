'use client';

import './styles/nav.css';
import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { T } from '@/components/T';

const sections = [
  { id: 'help', en: 'How I help', idn: 'Yang saya bantu' },
  { id: 'work', en: 'Work', idn: 'Karya' },
  { id: 'practice', en: 'Services', idn: 'Layanan' },
  { id: 'approach', en: 'How I work', idn: 'Cara kerja' },
  { id: 'contact', en: 'Contact', idn: 'Kontak' },
];

export function HomeNav() {
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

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
    // that have no nav item (timeline, proof, record).
    const els = ['top', 'help', 'work', 'practice', 'approach', 'timeline', 'proof', 'record', 'contact']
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

  // Mobile sheet: focus the first link on open (the sheet is hidden until
  // now, so focus has to wait for the render).
  useEffect(() => {
    if (open) sheetRef.current?.querySelector<HTMLElement>('a')?.focus();
  }, [open]);

  // Mobile sheet: Escape closes and returns focus to the Menu button,
  // page doesn't scroll behind it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      menuRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  const links = (items: typeof sections, onClick?: () => void) =>
    items.map((s) => (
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
          {links(sections.slice(0, -1))}
          {writing()}
          {links(sections.slice(-1))}
        </ul>

        <div className="h-nav__end">
          {lang}
          <button
            ref={menuRef}
            type="button"
            className="h-nav__menu"
            aria-expanded={open}
            aria-controls="h-nav-sheet"
            onClick={() => {
              // Keep focus on the Menu/Close button (Safari drops focus on click).
              if (open) menuRef.current?.focus();
              setOpen(!open);
            }}
          >
            {open ? <T en="Close" id="Tutup" /> : <T en="Menu" id="Menu" />}
          </button>
        </div>
      </div>

      <div
        ref={sheetRef}
        id="h-nav-sheet"
        className={`h-nav__sheet ${open ? 'is-open' : ''}`}
        hidden={!open}
      >
        <ul>
          {links(sections.slice(0, -1), () => setOpen(false))}
          {writing(() => setOpen(false))}
          {links(sections.slice(-1), () => setOpen(false))}
        </ul>
      </div>
    </nav>
  );
}
