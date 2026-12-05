import './globals.css';
import { SKY_BOOT_SCRIPT, skyCss } from './journal/sky';
import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Serif, JetBrains_Mono, Fraunces, Caveat } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
});
const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['SOFT', 'opsz'],
  variable: '--font-fraunces',
});
const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono-jb' });

export const metadata: Metadata = {
  title: 'Twinkle Rana: Field Journal',
  description:
    'Twinkle Rana is the founder of PRINTNOAH and a full-stack engineer and designer who builds products and businesses.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${instrument.variable} ${fraunces.variable} ${caveat.variable} ${mono.variable}`}
    >
      <head>
        {/* pick the time of day before first paint */}
        <script dangerouslySetInnerHTML={{ __html: SKY_BOOT_SCRIPT }} />
        <style dangerouslySetInnerHTML={{ __html: skyCss() }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
