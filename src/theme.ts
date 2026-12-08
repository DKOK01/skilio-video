import {loadFont as loadGeist} from '@remotion/google-fonts/Geist';

const geist = loadGeist('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

export const SANS_FONT = geist.fontFamily;

export const COLORS = {
  BG: '#0A0E01',
  TEXT: '#F5F7F0',
  TEXT_DIM: '#9AA58C',
  LIME: '#B8EF0D',
} as const;

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TOTAL_FRAMES = 960;

// Drop lands at 11.1s in carefree-sunbeams; sync to logo reveal at frame 96 (3.2s)
export const MUSIC_TRIM_FRAMES = Math.round((11.1 - 3.2) * FPS);
