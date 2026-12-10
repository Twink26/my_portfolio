import './globals.css';
import { SKY_BOOT_SCRIPT, skyCss } from './journal/sky';
import type { Metadata, Viewport } from 'next';
import { Big_Shoulders, Newsreader, Kalam, Martian_Mono } from 'next/font/google';

// Headings: a condensed trail-sign face. Body and italics: a book serif.
const shoulders = Big_Shoulders({ subsets: ['latin'], axes: ['opsz'], variable: '--font-shoulders' });
const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-newsreader',
});
const kalam = Kalam({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-kalam' });
const mono = Martian_Mono({ subsets: ['latin'], axes: ['wdth'], variable: '--font-martian' });

export const metadata: Metadata = {
  title: 'Twinkle Rana: Field Journal',
  description:
    'Twinkle Rana is a CS undergrad interested in product, growth, engineering and operations, and always excited to build something new.',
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
      className={`${shoulders.variable} ${newsreader.variable} ${kalam.variable} ${mono.variable}`}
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
