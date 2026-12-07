'use client';

import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Rise } from '../ui';
import { ridgePath, rng } from '../sky';
import { profile, socials } from '../../data';

export default function Postcard() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const mini = useMemo(() => [ridgePath(91, 300, 220, 2), ridgePath(92, 400, 150, 1)], []);
  const stars = useMemo(() => {
    const r = rng(42);
    return Array.from({ length: 60 }, () => ({ x: r() * 100, y: r() * 80, s: r() * 1.6 + 0.5, d: r() * 4 }));
  }, []);

  return (
    <footer id="postcard" className="relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 pt-20 pb-24 sm:px-10 lg:px-16">
        <Rise className="mb-10 text-center">
          <p className="tag text-stone">Before you head back down</p>
          <h2 className="poster mt-4 text-[3.4rem] sm:text-8xl">
            Send me a <span className="display-italic text-sunset">postcard.</span>
          </h2>
        </Rise>

        <Rise rotate={-1.2} className="mx-auto max-w-4xl">
          <div className="light-card grid overflow-hidden rounded-sm bg-[#fbf8f2] shadow-[0_30px_60px_-30px_rgba(30,43,37,0.55)] md:grid-cols-2">
            {/* picture side */}
            <div className="relative min-h-[260px] overflow-hidden" style={{ background: 'linear-gradient(180deg,#56709f 0%,#eea877 70%,#f8d79f 100%)' }}>
              <div className="absolute top-[22%] right-[20%] h-16 w-16 rounded-full bg-[#ffe0a6] shadow-[0_0_60px_20px_rgba(255,170,90,0.5)]" />
              {mini.map((d, i) => (
                <svg key={i} viewBox="0 0 1440 600" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[70%] w-full" aria-hidden="true">
                  <path d={d} fill={i === 0 ? '#966c63' : '#3e3034'} />
                </svg>
              ))}
              <p className="display-italic absolute top-6 left-6 text-3xl leading-tight text-white drop-shadow">
                Greetings from
                <br />
                the summit
              </p>
            </div>

            {/* message side */}
            <div className="relative p-7 sm:p-9">
              {/* stamp + postmark */}
              <div className="absolute top-6 right-6 flex items-start">
                <div className="absolute -left-12 top-3 grid h-16 w-16 place-items-center rounded-full border-2 border-sunset/60 text-center">
                  <span className="tag !text-[8px] leading-tight text-sunset/80">India<br />2026</span>
                </div>
                <div className="relative grid h-20 w-16 place-items-center border-[3px] border-dotted border-sunset/50 bg-paper-2 p-1">
                  <div className="grid h-full w-full place-items-center bg-sunset text-paper">
                    <span className="display text-2xl">T</span>
                  </div>
                </div>
              </div>

              <p className="hand max-w-[60%] text-2xl leading-snug">
                Partnerships, product ideas, early teams, or just a good chat about building. Write to me!
              </p>
              <p className="hand mt-3 text-2xl text-sunset">— Twinkle</p>

              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-2 border-b border-pine/30 pb-2">
                  <span className="tag text-stone">To</span>
                  <a href={`mailto:${profile.email}`} className="truncate font-medium hover:text-sunset">
                    {profile.email}
                  </a>
                  <button
                    onClick={copy}
                    aria-label="Copy email address"
                    className="ml-auto grid h-8 w-8 shrink-0 place-items-center rounded-full border border-rule hover:border-pine"
                  >
                    {copied ? <Check size={14} className="text-sunset" /> : <Copy size={14} />}
                  </button>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2 border-b border-pine/30 pb-2">
                  {socials.map((s) => (
                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-sunset">
                      {s.name}
                    </a>
                  ))}
                </div>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tag inline-block pt-1 text-stone hover:text-pine"
                >
                  Résumé →
                </a>
              </div>
            </div>
          </div>
        </Rise>
      </div>

      {/* horizon: the same sky as right now (follows the time of day) */}
      <div
        className="relative h-56 overflow-hidden"
        style={{ background: 'linear-gradient(180deg, var(--color-paper) 0%, var(--sky-1) 55%, var(--sky-0) 100%)' }}
      >
        <div className="absolute inset-0" style={{ opacity: 'var(--hero-stars)' }} aria-hidden="true">
        {stars.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${s.x}%`,
              top: `${40 + s.y * 0.6}%`,
              width: s.s,
              height: s.s,
              animation: `twinkle 3s ${s.d}s ease-in-out infinite`,
            }}
            aria-hidden="true"
          />
        ))}
        </div>
        <div
          className="tag absolute inset-x-0 bottom-6 flex flex-col items-center justify-between gap-2 px-5 opacity-75 sm:flex-row sm:px-10 lg:px-16"
          style={{ color: 'var(--hero-text)' }}
        >
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#top" className="hover:opacity-70">Back to base camp ↑</a>
        </div>
      </div>
    </footer>
  );
}
