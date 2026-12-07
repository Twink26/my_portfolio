'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import TrailClimber from './TrailClimber';
import { CAMPS } from './ui';
import { RadioDot } from './TrailRadio';

/** Top navigation. Transparent over the sky, paper once you start climbing. */
export function JournalNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.7);
    const t = setTimeout(onScroll, 0);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <nav
        className={`mx-auto flex max-w-[1400px] items-center justify-between gap-4 rounded-full border px-4 py-2 transition-[background-color,border-color,color,box-shadow] duration-500 sm:px-5 ${
          scrolled ? 'border-rule bg-paper/90 text-pine shadow-sm backdrop-blur-md' :'border-transparent text-white [text-shadow:0_1px_8px_rgb(0_0_0_/0.25)]'
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5">
          <span className="display grid h-8 w-8 place-items-center rounded-full bg-pine text-sm text-paper">
            T
          </span>
          <span className="tag hidden sm:inline lg:hidden 2xl:inline">
            Twinkle Rana · Field Journal
          </span>
        </a>
        <ul className="hidden items-center gap-0.5 lg:flex">
          {CAMPS.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className="rounded-full px-2.5 py-1.5 text-sm whitespace-nowrap transition-opacity hover:opacity-60 xl:px-3">
                {c.title}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2.5">
          <RadioDot />
          <a
            href="#postcard"
            className="rounded-full bg-pine px-4 py-2 text-sm text-paper transition-colors hover:bg-sunset"
          >
            Send a postcard
          </a>
        </div>
      </nav>
    </header>
  );
}

/** Fixed left sidebar: a tiny climber walks up the mountain as you scroll toward the summit. */
export function AltitudeMeter() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.0005 });
  // altitude text updates straight from the motion value, no React re-render per frame
  const alt = useTransform(smooth, (v) => `${(Math.round((1800 + v * 3800) / 10) * 10).toLocaleString('en-IN')} m`);
  const [camp, setCamp] = useState('Base Camp');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    const t = setTimeout(onScroll, 0);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const els = CAMPS.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const c = CAMPS.find((x) => x.id === e.target.id);
            if (c) setCamp(c.name);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <motion.aside
      animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : -20 }}
      transition={{ duration: 0.5 }}
      className="pointer-events-none fixed top-1/2 left-3 z-40 hidden w-[76px] -translate-y-1/2 flex-col items-center xl:flex"
      aria-hidden="true"
    >
      <div className="h-[58vh] max-h-[520px] w-full">
        <TrailClimber progress={smooth} />
      </div>
      <motion.p className="tag mt-3 text-center !text-[0.62rem] text-pine">{alt}</motion.p>
      <p className="hand text-center text-lg leading-none text-sunset">{camp}</p>
    </motion.aside>
  );
}
