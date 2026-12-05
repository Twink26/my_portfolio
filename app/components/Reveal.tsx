'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Label({ index, label, tone = 'dark' }: { index: string; label: string; tone?: 'dark' | 'light' }) {
  return (
    <div className={`label flex gap-3 ${tone === 'light' ? '!text-cocoa/60' : ''}`}>
      <span className="text-ember">{index}</span>
      <span>{label}</span>
    </div>
  );
}

/** Full-width header: label on the left, big title on the left under it, optional aside on the right. */
export function SectionHeader({
  index,
  label,
  title,
  aside,
}: {
  index: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <Reveal className="mb-14 grid gap-8 border-t border-line pt-6 sm:mb-20 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <Label index={index} label={label} />
        <h2 className="mt-8 text-4xl leading-[1.02] font-medium tracking-[-0.035em] sm:text-6xl lg:text-7xl">
          {title}
        </h2>
      </div>
      {aside && (
        <div className="self-end text-base leading-relaxed text-mute lg:col-span-3 lg:col-start-10">
          {aside}
        </div>
      )}
    </Reveal>
  );
}

/** Split layout: sticky title column on the left, content on the right. */
export function SplitSection({
  id,
  index,
  label,
  title,
  intro,
  children,
  tone = 'dark',
  className = '',
}: {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const light = tone === 'light';
  return (
    <section id={id} className={`${light ? 'bg-cream text-ink' : ''} ${className}`}>
      <div className="shell grid gap-12 py-28 sm:py-36 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className={`lg:sticky lg:top-28 border-t pt-6 ${light ? 'border-ink/10' : 'border-line'}`}>
            <Reveal>
              <Label index={index} label={label} tone={tone} />
              <h2 className="mt-8 text-4xl leading-[1.02] font-medium tracking-[-0.035em] sm:text-5xl">
                {title}
              </h2>
              {intro && (
                <p className={`mt-6 max-w-sm leading-relaxed ${light ? 'text-cocoa/70' : 'text-mute'}`}>
                  {intro}
                </p>
              )}
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}
