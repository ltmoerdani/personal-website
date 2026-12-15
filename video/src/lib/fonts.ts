import { loadFont as loadNewsreader } from '@remotion/google-fonts/Newsreader';
import { loadFont as loadAtkinson } from '@remotion/google-fonts/AtkinsonHyperlegibleNext';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadMono } from '@remotion/google-fonts/JetBrainsMono';
import { loadFont as loadDMSans } from '@remotion/google-fonts/DMSans';

// Site voice (Redline annotations) + the faces the real products use.
export const SITE_DISPLAY = loadNewsreader('normal', { weights: ['400'], subsets: ['latin'] }).fontFamily;
loadNewsreader('italic', { weights: ['400'], subsets: ['latin'] });
export const SITE_TEXT = loadAtkinson('normal', { weights: ['400', '700'], subsets: ['latin'] }).fontFamily;
export const INTER = loadInter('normal', { weights: ['400', '500', '600', '700'], subsets: ['latin'] }).fontFamily;
export const MONO = loadMono('normal', { weights: ['400', '500'], subsets: ['latin'] }).fontFamily;
export const DM_SANS = loadDMSans('normal', { weights: ['400', '500', '600', '700'], subsets: ['latin'] }).fontFamily;
