import { Newsreader, Atkinson_Hyperlegible_Next } from 'next/font/google';

/**
 * Home-route fonts. Declared here (not in the root layout) so the case and
 * writing pages keep their own faces and don't download these.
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
