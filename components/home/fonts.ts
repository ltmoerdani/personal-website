import { Newsreader, Atkinson_Hyperlegible_Next } from 'next/font/google';

/**
 * These two families are applied by the `[locale]` layout wrapper and shared
 * by the home, work-with-me, case, writing and 404 pages. The legacy trio in
 * the root layout remains only for /jual-tanah-bogor.
 *
 * Newsreader: display and quotes; an editorial face with optical sizes.
 * Atkinson Hyperlegible Next: text and UI; drawn for legibility, which is the
 * subject of the site.
 */
export const display = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  display: 'swap',
  variable: '--font-display',
});

export const text = Atkinson_Hyperlegible_Next({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-text',
});
