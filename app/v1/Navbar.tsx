'use client';

import { useEffect, useState } from 'react';
import { profile } from '../data';

const navItems = [
  { name: 'Ventures', href: '#ventures' },
  { name: 'Work', href: '#work' },
  { name: 'About', href: '#about' },
  { name: 'Writing', href: '#writing' },
];

function LocalTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: profile.timezone,
      }).format(new Date());
    const tick = () => setTime(fmt());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  return <span suppressHydrationWarning>{time || '--:--'} IST</span>;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
      <nav
        className={`flex w-full max-w-[1352px] items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-5 ${
          scrolled
            ? 'border-line bg-ink/70 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <a href="#top" className="flex items-center gap-2 text-sm font-medium tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-bone text-[11px] font-semibold text-ink">
            TR
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-sm text-mute transition-colors hover:bg-white/5 hover:text-bone"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <span className="label hidden lg:inline">
            <LocalTime />
          </span>
          <a
            href="#contact"
            className="rounded-full bg-bone px-4 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-ember"
          >
            Let&apos;s talk
          </a>
        </div>
      </nav>
    </header>
  );
}
