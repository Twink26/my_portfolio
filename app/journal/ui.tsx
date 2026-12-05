'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { contourPaths } from './sky';

export const CAMPS = [
  { id: 'camp-1', name: 'Camp I', title: 'The Venture', alt: 2400 },
  { id: 'camp-2', name: 'Camp II', title: 'Field Work', alt: 3300 },
  { id: 'reading-room', name: 'Camp III', title: 'Reading Room', alt: 3800 },
  { id: 'camp-3', name: 'Camp IV', title: 'The Climber', alt: 4300 },
  { id: 'camp-4', name: 'Camp V', title: 'Field Notes', alt: 4900 },
  { id: 'summit', name: 'Summit', title: 'Peaks Ahead', alt: 5600 },
];

export function Rise({
  children,
  delay = 0,
  className,
  rotate = 0,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  rotate?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30, rotate: rotate * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function CampHeader({
  campId,
  title,
  note,
  aside,
}: {
  campId: string;
  title: ReactNode;
  note?: string;
  aside?: ReactNode;
}) {
  const camp = CAMPS.find((c) => c.id === campId)!;
  return (
    <Rise className="mb-14 grid gap-6 sm:mb-20 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <div className="tag flex flex-wrap items-center gap-3 text-stone">
          <span className="rounded-full border border-pine/25 px-2.5 py-1 text-pine">{camp.name}</span>
          <span>{camp.alt.toLocaleString('en-IN')} m</span>
          <span className="h-px w-10 bg-pine/25" />
          <span>{camp.title}</span>
        </div>
        <h2 className="display mt-6 text-5xl leading-[0.95] font-light sm:text-7xl">{title}</h2>
        {note && <p className="hand mt-3 -rotate-1 text-2xl text-sunset">{note}</p>}
      </div>
      {aside && <div className="self-end leading-relaxed text-stone lg:col-span-3 lg:col-start-10">{aside}</div>}
    </Rise>
  );
}

/** Topographic contour texture. */
export function Topo({
  seed = 3,
  className = '',
  stroke = 'color-mix(in srgb, var(--color-pine) 9%, transparent)',
  rings = 14,
}: {
  seed?: number;
  className?: string;
  stroke?: string;
  rings?: number;
}) {
  const a = contourPaths(seed, 300, 220, rings, 16);
  const b = contourPaths(seed + 9, 760, 520, Math.round(rings * 0.7), 15);
  return (
    <svg viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      {[...a, ...b].map((d, i) => (
        <path key={i} d={d} fill="none" style={{ stroke }} strokeWidth={i % 5 === 0 ? 1.3 : 0.7} />
      ))}
    </svg>
  );
}
