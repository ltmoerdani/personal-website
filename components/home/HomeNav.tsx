'use client';

import './styles/nav.css';
import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { T } from '@/components/T';
import { FlagEn, FlagId } from './Marks';

const sections = [
  { id: 'help', en: 'How I help', idn: 'Yang saya bantu' },
  { id: 'work', en: 'Work', idn: 'Karya' },
  { id: 'approach', en: 'How I work', idn: 'Cara kerja' },
  { id: 'contact', en: 'Contact', idn: 'Kontak' },
];

export function HomeNav() {
  const locale = useLocale();
  const pathname = usePathname();
  // Off the homepage, section links go back to '/' with a hash instead of
  // jumping inside the current page.
  const onHome = pathname === '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  // Dark bar when a dark (.on-ink) section sits under the bar.
  const [ink, setInk] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  // Rule under the bar only once the page has moved; ink mode follows the
  // section under the bar. Measured at most once per frame.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      const el = document.elementsFromPoint(window.innerWidth / 2, 32).find((n) => !n.closest('.h-nav') && !!n.closest('main, .h-close, .d-foot'));
      setInk(!!el?.closest('.on-ink'));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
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
  // page doesn't scroll behind it. Tab stays inside the sheet while it is
  // open, so keyboard users cannot land on the page underneath.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab' || !sheetRef.current) return;
      // The sheet's links plus the Menu/Close toggle in the bar: the toggle must
      // stay reachable, or a keyboard user cannot close the sheet again.
      const targets = [
        ...(menuRef.current ? [menuRef.current] : []),
        ...Array.from(
          sheetRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
        ),
      ];
      const first = targets[0];
      const last = targets[targets.length - 1];
      const active = document.activeElement;
      if (!first || !last) return;
      const outside = !sheetRef.current.contains(active) && active !== menuRef.current;
      if (e.shiftKey && (active === first || outside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || outside)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  const links = (items: typeof sections, onClick?: () => void) =>
    items.map((s) => {
      // Contact has the same id on every page, so its anchor stays in-page.
      const inPage = onHome || s.id === 'contact';
      return (
        <li key={s.id}>
          {inPage ? (
            <a
              href={`#${s.id}`}
              className="h-nav__link"
              aria-current={current === s.id ? 'true' : undefined}
              onClick={onClick}
            >
              <T en={s.en} id={s.idn} />
            </a>
          ) : (
            <Link href={`/#${s.id}`} className="h-nav__link" onClick={onClick}>
              <T en={s.en} id={s.idn} />
            </Link>
          )}
        </li>
      );
    });

  const writing = (onClick?: () => void) => (
    <li>
      <Link href="/writing" className="h-nav__link" onClick={onClick}>
        <T en="Writing" id="Tulisan" />
      </Link>
    </li>
  );

  const nextLocale = locale === 'en' ? 'id' : 'en';
  const lang = (
    <Link
      href={pathname}
      locale={nextLocale}
      hrefLang={nextLocale}
      className="h-nav__lang"
      aria-label={locale === 'en' ? 'Switch to Bahasa Indonesia' : 'Ganti ke English'}
      title={nextLocale === 'id' ? 'Bahasa Indonesia' : 'English'}
    >
      {nextLocale === 'id' ? <FlagId /> : <FlagEn />}
    </Link>
  );

  const mark = onHome ? (
    <a href="#top" className="h-nav__mark" aria-label="Oci Moerdani, top of page">
      Oci Moerdani
    </a>
  ) : (
    <Link href="/" className="h-nav__mark" aria-label="Oci Moerdani, home">
      Oci Moerdani
    </Link>
  );

  return (
    <nav
      className={`h-nav ${scrolled ? 'is-scrolled' : ''} ${ink ? 'is-ink' : ''}`.trim()}
      aria-label={locale === 'id' ? 'Utama' : 'Main'}
    >
      <div className="h-nav__bar">
        {mark}

        <ul className="h-nav__links">
          {links(sections.slice(0, 2))}
          {links(sections.slice(2, 3))}
          {writing()}
          {links(sections.slice(3))}
        </ul>

        <div className="h-nav__end">
          {lang}
          <Link
            href="/work-with-me"
            className="h-nav__cta"
            aria-current={pathname === '/work-with-me' ? 'page' : undefined}
          >
            <T en="Work with me" id="Kerja sama" />
            <span className="h-nav__cta-arrow" aria-hidden="true">→</span>
          </Link>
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
          {links(sections.slice(0, 2), () => setOpen(false))}
          {links(sections.slice(2, 3), () => setOpen(false))}
          {writing(() => setOpen(false))}
          {links(sections.slice(3), () => setOpen(false))}
        </ul>
      </div>
    </nav>
  );
}
