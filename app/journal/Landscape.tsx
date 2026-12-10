'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { PALETTES, PHASES, PHASE_LABEL, indiaHour, mountainRange, phaseForHour, rng, type Phase, type Range } from './sky';
import { profile } from '../data';

// far → near. Tall peaks sit on the right so the text on the left stays clear.
const RIDGES = [
  { seed: 14, base: 330, h: 330, peaks: 3, from: 0.45, to: 0.98, speed: 0.45, snow: true, trees: 0 },
  { seed: 29, base: 390, h: 260, peaks: 3, from: 0.02, to: 0.85, speed: 0.35, snow: true, trees: 0 },
  { seed: 41, base: 440, h: 170, peaks: 3, from: 0.3, to: 1.0, speed: 0.25, snow: false, trees: 18 },
  { seed: 57, base: 482, h: 120, peaks: 2, from: 0.0, to: 0.75, speed: 0.15, snow: false, trees: 34 },
  { seed: 68, base: 518, h: 60, peaks: 2, from: 0.15, to: 0.9, speed: 0.0, snow: false, trees: 46 }, // nearest = paper
];

function Ridge({ range, fill, y, delay }: { range: Range; fill: string; y: MotionValue<number>; delay: number }) {
  return (
    <motion.svg
      viewBox="0 0 1440 600"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-[62vh] w-full"
      style={{ y, willChange: 'transform' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <path d={range.body} style={{ fill }} />
      {range.shade && <path d={range.shade} fill="rgb(8 10 32 / 0.2)" />}
      {range.snow && <path d={range.snow} style={{ fill: '#fbfbff', opacity: 'var(--hero-snow)' }} />}
    </motion.svg>
  );
}

function useIndiaClock() {
  const [now, setNow] = useState<{ hour: number; label: string } | null>(null);
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setNow({
        hour: indiaHour(d),
        label: new Intl.DateTimeFormat('en-IN', {
          hour: 'numeric',
          minute: '2-digit',
          timeZone: 'Asia/Kolkata',
        }).format(d),
      });
    };
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  return now;
}

export default function Landscape() {
  const [override, setOverride] = useState<Phase | null>(null);

  // allow ?sky=night etc. for previewing (declared before the clock so it applies first)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('sky') as Phase | null;
    if (q && PHASES.includes(q)) {
      const t = setTimeout(() => setOverride(q), 0);
      return () => clearTimeout(t);
    }
  }, []);

  const clock = useIndiaClock();
  const livePhase: Phase | null = clock ? phaseForHour(clock.hour) : null;
  const phase = override ?? livePhase;
  const p = phase ? PALETTES[phase] : null;
  const light = p ? p.text === 'light' : true;

  // the whole page follows the sky: colours live in CSS keyed on <html data-sky>
  useEffect(() => {
    if (phase) document.documentElement.setAttribute('data-sky', phase);
  }, [phase]);

  // pause the hero's looping animations once it has scrolled away
  const heroRef = useRef<HTMLElement>(null);
  const heroVisible = useInView(heroRef, { margin: '0px 0px 0px 0px' });

  const { scrollY } = useScroll();
  const y0 = useTransform(scrollY, (v) => v * RIDGES[0].speed);
  const y1 = useTransform(scrollY, (v) => v * RIDGES[1].speed);
  const y2 = useTransform(scrollY, (v) => v * RIDGES[2].speed);
  const y3 = useTransform(scrollY, (v) => v * RIDGES[3].speed);
  const y4 = useTransform(scrollY, (v) => v * RIDGES[4].speed);
  const ys = [y0, y1, y2, y3, y4];
  const titleY = useTransform(scrollY, (v) => v * 0.55);
  const titleOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  const ranges = useMemo(
    () => RIDGES.map((r, i) => {
        const range = mountainRange(r.seed, r.base, r.h, r.peaks, r.from, r.to, { snow: r.snow, trees: r.trees });
        // the nearest ridge melts into the page, so it stays flat
        return i === RIDGES.length - 1 ? { ...range, shade: '' } : range;
      }),
    [],
  );
  const stars = useMemo(() => {
    const r = rng(7);
    return Array.from({ length: 90 }, () => ({
      x: r() * 100,
      y: r() * 55,
      s: r() * 1.8 + 0.6,
      d: r() * 4,
      dur: 2 + r() * 3,
    }));
  }, []);

  // far ridges follow the sky; the nearest ridge is the page itself
  const fills = ['var(--ridge-0)', 'var(--ridge-1)', 'var(--ridge-2)', 'var(--ridge-3)', 'var(--color-paper)'];

  return (
    <section
      ref={heroRef}
      id="top"
      data-offscreen={heroVisible ? undefined : ''}
      className="relative h-[100svh] min-h-[640px] overflow-hidden"
    >
      {/* sky */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, var(--sky-0) 0%, var(--sky-1) 55%, var(--sky-2) 85%)',
        }}
      />

      {/* stars */}
      <div className="absolute inset-0" style={{ opacity: 'var(--hero-stars)' }} aria-hidden="true">
        {stars.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.s,
              height: s.s,
              animation: `twinkle ${s.dur}s ${s.d}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* sun / moon */}
      {p?.body && phase && (
        <motion.div
          key={phase}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6 }}
          className="absolute rounded-full"
          aria-hidden="true"
          style={{
            left: `${p.body.x}%`,
            top: `${p.body.y}%`,
            width: p.body.kind === 'moon' ? 64 : 96,
            height: p.body.kind === 'moon' ? 64 : 96,
            background: p.body.kind === 'moon' ? undefined : p.body.color,
            boxShadow: p.body.kind === 'moon' ? undefined : `0 0 80px 30px ${p.body.glow}, 0 0 200px 80px ${p.body.glow}`,
            filter: p.body.kind === 'moon' ? `drop-shadow(0 0 18px ${p.body.glow}) drop-shadow(0 0 40px ${p.body.glow})` : undefined,
          }}
        >
          {p.body.kind === 'moon' && (
            <svg viewBox="0 0 64 64" className="h-full w-full">
              <defs>
                <mask id="crescent">
                  <rect width="64" height="64" fill="white" />
                  <circle cx="44" cy="24" r="27" fill="black" />
                </mask>
              </defs>
              <circle cx="32" cy="32" r="30" fill={p.body.color} mask="url(#crescent)" />
            </svg>
          )}
        </motion.div>
      )}

      {/* clouds */}
      <div className="absolute inset-0" style={{ opacity: 'var(--hero-clouds)' }} aria-hidden="true">
        {[
          { top: '14%', w: 380, dur: 140, delay: -30 },
          { top: '26%', w: 260, dur: 110, delay: -80 },
          { top: '8%', w: 220, dur: 170, delay: -120 },
        ].map((c, i) => (
          <div
            key={i}
            className="absolute h-16 rounded-full bg-white/60 blur-2xl"
            style={{ top: c.top, width: c.w, willChange: 'transform', animation: `drift ${c.dur}s ${c.delay}s linear infinite` }}
          />
        ))}
      </div>

      {/* birds (daytime) */}
      {(phase === 'day' || phase === 'golden' || phase === 'dawn') && (
        <div className="absolute top-[30%] right-0 left-[52%] h-10 overflow-hidden" aria-hidden="true">
        <svg className="h-10 w-24" style={{ animation: 'fly 38s -12s linear infinite' }}>
          {[
            [0, 10],
            [22, 2],
            [40, 14],
          ].map(([x, y], i) => (
            <path
              key={i}
              d={`M${x} ${y} q5 -5 10 0 q5 -5 10 0`}
              fill="none"
              stroke={light ? 'rgba(40,30,40,0.6)' : 'rgba(30,43,37,0.55)'}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          ))}
        </svg>
        </div>
      )}

      {/* title */}
      <motion.div
        style={{
          y: titleY,
          opacity: titleOpacity,
          color: 'var(--hero-text)',
          // a soft halo in the sky's own colour keeps the words readable over the peaks
          textShadow: '0 0 14px var(--sky-1), 0 0 28px var(--sky-1)',
          willChange: 'transform, opacity',
        }}
        className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col px-5 pt-24 sm:px-10 sm:pt-28 lg:px-16"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="tag opacity-90"
        >
          Field journal · Vol. 01 · {profile.location}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="poster mt-4 text-[clamp(3.2rem,8vw,6.75rem)] [text-shadow:none]"
        >
          Twinkle <span className="display-italic font-normal">Rana</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.1 }}
          className="mt-5 max-w-xl text-lg leading-relaxed sm:text-xl"
        >
          A CS undergrad who cares more about why something gets built than how. I work where technology
          meets business. <span className="display-italic">Scroll down to see how I&apos;ve climbed.</span>
        </motion.p>

      </motion.div>

      {/* ridges */}
      {ranges.map((range, i) => (
        <Ridge key={i} range={range} fill={fills[i]} y={ys[i]} delay={0.1 + i * 0.12} />
      ))}

      {/* live sky readout + phase switcher */}
      <div className="absolute right-5 bottom-6 z-20 flex flex-col items-end gap-2 text-pine sm:right-10 lg:right-16">
        <p className="tag rounded-full bg-paper/70 px-3 py-1 backdrop-blur">
          {clock ? `${clock.label} in India` : 'India'}
          {phase && <> · {override ? `previewing ${PHASE_LABEL[phase]}` : PHASE_LABEL[phase]}</>}
        </p>
        <div className="flex gap-1 rounded-full border border-rule bg-paper/70 p-1 backdrop-blur">
          <button
            onClick={() => setOverride(null)}
            className={`tag rounded-full px-2.5 py-1 transition-colors ${!override ? 'bg-pine text-paper' : 'hover:bg-paper-2'}`}
          >
            Live
          </button>
          {PHASES.map((ph) => (
            <button
              key={ph}
              onClick={() => setOverride(ph)}
              aria-label={`Show the sky at ${ph}`}
              className={`tag hidden rounded-full px-2.5 py-1 transition-colors sm:block ${
                override === ph ? 'bg-pine text-paper' : 'hover:bg-paper-2'
              }`}
            >
              {ph}
            </button>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 left-5 z-20 sm:left-10 lg:left-16">
        <a href="#camp-1" className="tag flex items-center gap-2 text-pine">
          <span className="inline-block h-6 w-px bg-pine/50" /> Begin the climb
        </a>
      </div>
    </section>
  );
}
