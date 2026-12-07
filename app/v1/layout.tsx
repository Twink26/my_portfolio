import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';

// The archived v1 design keeps its original fonts; the journal home page uses its own.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
});
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono-jb' });

export default function V1Layout({ children }: { children: React.ReactNode }) {
  return <div className={`v1-fonts ${inter.variable} ${instrument.variable} ${mono.variable}`}>{children}</div>;
}
