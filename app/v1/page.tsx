import type { Metadata } from 'next';
import Navbar from './Navbar';
import Hero from './sections/Hero';
import Ventures from './sections/Ventures';
import Work from './sections/Work';
import About from './sections/About';
import OffTheClock from './sections/OffTheClock';
import Writing from './sections/Writing';
import Contact from './sections/Contact';

export const metadata: Metadata = { title: 'Twinkle Rana (v1 design)' };

export default function V1() {
  return (
    <div className="v1 bg-ink font-sans text-bone">
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <Ventures />
        <Work />
        <About />
        <OffTheClock />
        <Writing />
      </main>
      <Contact />
    </div>
  );
}
