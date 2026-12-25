import { DM_Sans, Space_Grotesk } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' });

/** Goes on `<html>`: `globals.css` reads both variables. */
export const FONT_VARIABLES = `${spaceGrotesk.variable} ${dmSans.variable}`;
