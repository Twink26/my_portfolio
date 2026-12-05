'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { profile, roles, stats } from '../../data';

const ease = [0.22, 1, 0.36, 1] as const;

const lines = [
  <>I build <span className="serif-italic text-ember">products,</span></>,
  <>brands &amp; <span className="serif-italic text-peach">businesses</span></>,
  <>from zero.</>,
];

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 right-[-8%] h-[680px] w-[680px] rounded-full opacity-35 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #ff6a3d 0%, transparent 65%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-12%] h-[420px] w-[520px] rounded-full opacity-[0.12] blur-[120px]"
        style={{ background: 'radial-gradient(circle, #f6c7a5 0%, transparent 65%)' }}
      />

      <div className="shell relative grid flex-1 grid-cols-1 content-center gap-12 pt-32 pb-14 lg:grid-cols-12 lg:gap-10">
        {/* Left: headline */}
        <div className="lg:col-span-8 lg:self-end">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="label mb-8 flex items-center gap-2"
          >
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-green-400" />
            {profile.status}
          </motion.div>

          <h1 className="text-[clamp(2.9rem,7.4vw,6.8rem)] leading-[0.94] font-medium tracking-[-0.045em]">
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.1, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        {/* Right: profile card */}
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45, ease }}
          className="card overflow-hidden lg:col-span-4 lg:col-start-9 lg:self-end"
        >
          <div className="relative aspect-[5/4] overflow-hidden sm:aspect-[16/10] lg:aspect-[5/4]">
            <img
              src={profile.photo}
              alt={profile.name}
              className="h-full w-full object-cover object-[center_30%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-transparent" />
            <span className="label absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1.5 !text-bone backdrop-blur">
              <MapPin size={12} /> {profile.location}
            </span>
          </div>
          <div className="flex items-end justify-between gap-4 p-5">
            <div>
              <p className="text-lg font-medium">{profile.name}</p>
              <p className="text-sm text-mute">
                Founder, <span className="text-peach">PRINTNOAH</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-medium tracking-tight">{stats[1].value}</p>
              <p className="label !text-[0.62rem]">days shipping</p>
            </div>
          </div>
        </motion.aside>

        {/* Bottom row: intro + CTAs, spread across the width */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease }}
          className="grid gap-8 border-t border-line pt-8 lg:col-span-12 lg:grid-cols-12 lg:items-center"
        >
          <p className="max-w-md text-lg leading-relaxed text-mute lg:col-span-5">{profile.intro}</p>
          <div className="hidden gap-10 lg:col-span-3 lg:flex">
            {[stats[0], stats[2]].map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-medium tracking-tight">{s.value}</p>
                <p className="label mt-1 !text-[0.62rem]">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <a
              href="#ventures"
              className="group inline-flex items-center gap-2 rounded-full bg-ember px-6 py-3 text-sm font-medium text-ink transition-transform hover:scale-[1.03]"
            >
              What I&apos;m building
              <ArrowDownRight size={16} className="transition-transform group-hover:rotate-[-45deg]" />
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-bone/40"
            >
              Resume <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* role marquee — orange band */}
      <div className="relative mt-4 mb-8 -rotate-1 scale-[1.03] bg-ember py-4 text-ink">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0" aria-hidden={dup === 1}>
              {[...roles, ...roles].map((r, i) => (
                <span key={i} className="flex items-center gap-8 pr-8 text-2xl font-medium tracking-tight sm:text-3xl">
                  <span className={i % 2 ? 'serif-italic' : ''}>{r}</span>
                  <span>✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
