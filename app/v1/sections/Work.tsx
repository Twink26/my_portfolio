'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { SectionHeader } from '../../components/Reveal';
import { work, type WorkKind } from '../../data';

const filters: ('All' | WorkKind)[] = ['All', 'Product', 'Case Study', 'Experiment'];

export default function Work() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [hovered, setHovered] = useState<string | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 28 });
  const sy = useSpring(y, { stiffness: 250, damping: 28 });

  const items = useMemo(
    () => (filter === 'All' ? work : work.filter((w) => w.kind === filter)),
    [filter]
  );
  const hoveredItem = work.find((w) => w.id === hovered);

  return (
    <section id="work" className="shell py-28 sm:py-36">
      <SectionHeader
        index="02"
        label="Selected work"
        title={
          <>
            Products, case studies &amp; <span className="serif-italic text-peach">experiments.</span>
          </>
        }
        aside="What I've shipped, what I've studied, and what I've broken on purpose to learn. Hover a row to preview it."
      />

      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              filter === f
                ? 'border-bone bg-bone text-ink'
                : 'border-line text-mute hover:border-bone/30 hover:text-bone'
            }`}
          >
            {f}
            <span className="ml-1.5 font-mono text-[10px] opacity-60">
              {f === 'All' ? work.length : work.filter((w) => w.kind === f).length}
            </span>
          </button>
        ))}
      </div>

      <div
        className="relative"
        onMouseMove={(e) => {
          x.set(e.clientX);
          y.set(e.clientY);
        }}
        onMouseLeave={() => setHovered(null)}
      >
        <ul className="border-b border-line">
          <AnimatePresence initial={false} mode="popLayout">
            {items.map((item, i) => {
              const primary = item.readUrl ?? item.liveUrl ?? item.githubUrl;
              return (
                <motion.li
                  key={item.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  onMouseEnter={() => setHovered(item.id)}
                  className="group border-t border-line"
                >
                  <div className="grid grid-cols-12 items-start gap-x-4 gap-y-3 py-7 transition-[padding] duration-500 md:items-center md:group-hover:px-4">
                    <span className="label col-span-2 pt-2 md:col-span-1 md:pt-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    <a
                      href={primary}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="col-span-10 md:col-span-6"
                    >
                      <h3 className="text-2xl font-medium tracking-[-0.02em] transition-colors group-hover:text-ember sm:text-4xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-mute">
                        {item.summary}
                      </p>
                    </a>

                    {/* mobile image */}
                    {item.image && (
                      <img
                        src={item.image}
                        alt=""
                        className="col-span-10 col-start-3 aspect-video w-full rounded-xl border border-line object-cover md:hidden"
                      />
                    )}

                    <div className="col-span-10 col-start-3 flex flex-wrap gap-1.5 md:col-span-3 md:col-start-auto">
                      <span className="rounded-full border border-ember/40 px-2.5 py-0.5 text-xs text-ember">
                        {item.kind}
                      </span>
                      {item.tags.slice(0, 3).map((t) => (
                        <span key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-mute">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="col-span-10 col-start-3 flex items-center gap-4 md:col-span-2 md:col-start-auto md:justify-end">
                      <span className="label hidden md:inline">{item.year}</span>
                      {item.githubUrl && (
                        <a
                          href={item.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${item.title} source code`}
                          className="text-mute transition-colors hover:text-bone"
                        >
                          <Github size={18} />
                        </a>
                      )}
                      <a
                        href={primary}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${item.title}`}
                        className="grid h-10 w-10 place-items-center rounded-full border border-line transition-all group-hover:border-ember group-hover:bg-ember group-hover:text-ink"
                      >
                        <ArrowUpRight size={18} />
                      </a>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>

        {/* floating cursor preview (desktop) */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-40 hidden md:block"
          style={{ x: sx, y: sy }}
        >
          <AnimatePresence>
            {hoveredItem && (
              <motion.div
                key={hoveredItem.id}
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="-translate-x-1/2 -translate-y-[115%] overflow-hidden rounded-2xl border border-line shadow-2xl shadow-black/60"
              >
                {hoveredItem.image ? (
                  <img src={hoveredItem.image} alt="" className="h-52 w-80 object-cover" />
                ) : (
                  <div className="flex h-52 w-80 flex-col justify-between bg-bone p-6 text-ink">
                    <span className="font-mono text-[10px] tracking-[0.15em] uppercase">
                      {hoveredItem.kind} · {hoveredItem.readUrl ? 'Read it' : 'Open it'}
                    </span>
                    <span className="serif-italic text-3xl leading-tight">{hoveredItem.title}</span>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
