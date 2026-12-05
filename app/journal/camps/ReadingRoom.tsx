'use client';

import { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CampHeader, Rise } from '../ui';
import { articles, mediumProfile } from '../../data';

/** Long-form writing: a featured series laid out like a magazine spread, then an index of essays. */
export default function ReadingRoom() {
  const series = articles.filter((a) => a.series).sort((a, b) => a.series!.part - b.series!.part);
  const rest = articles.filter((a) => !a.series);
  const totalMins = series.reduce((n, a) => n + a.readMins, 0);

  // hover preview that follows the cursor (desktop only)
  const [active, setActive] = useState<number | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 28, mass: 0.6 });
  const y = useSpring(my, { stiffness: 260, damping: 28, mass: 0.6 });

  return (
    <section id="reading-room" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-16">
        <CampHeader
          campId="reading-room"
          title={
            <>
              Long reads, <span className="display-italic">written slowly.</span>
            </>
          }
          note="where I think out loud"
          aside="Essays on product, AI, and now and then a detour into life. All of them live on Medium."
        />

        {/* featured series */}
        {series.length > 0 && (
          <Rise>
            <article className="grid overflow-hidden rounded-[28px] border border-rule bg-paper-2 lg:grid-cols-12">
              <a
                href={series[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden bg-[#f4f1ea] lg:col-span-5"
              >
                <img
                  src={series[0].image}
                  alt=""
                  width={1000}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] lg:aspect-auto"
                />
                <span className="tag absolute top-5 left-5 rounded-full bg-[#1e2b25] px-3 py-1.5 text-[#f4f1ea]">
                  A series · {series.length} parts
                </span>
              </a>

              <div className="flex flex-col p-7 sm:p-12 lg:col-span-7">
                <p className="tag text-sunset">
                  Featured series · {totalMins} min total
                </p>
                <h3 className="display mt-4 text-4xl leading-[0.98] font-light sm:text-6xl">
                  {series[0].series!.name.replace(/Starbucks$/, '')}
                  {series[0].series!.name.endsWith('Starbucks') && <span className="display-italic text-sunset">Starbucks</span>}
                </h3>
                <p className="mt-5 max-w-lg leading-relaxed text-pine/75">
                  A product manager&apos;s notebook on one real company: where I&apos;d start, and how I&apos;d prove it worked.
                </p>

                <ol className="mt-auto pt-10">
                  {series.map((a) => (
                    <li key={a.id} className="border-t border-rule last:border-b">
                      <a
                        href={a.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-4 py-5 sm:gap-6"
                      >
                        <span className="display-italic text-3xl text-sunset sm:text-4xl">
                          {String(a.series!.part).padStart(2, '0')}
                        </span>
                        <span>
                          <span className="display block text-xl leading-snug sm:text-2xl">
                            <span className="bg-gradient-to-r from-current to-current bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                              {a.title}
                            </span>
                          </span>
                          <span className="mt-1.5 block text-sm leading-relaxed text-stone">{a.dek}</span>
                        </span>
                        <span className="tag flex items-center gap-1 whitespace-nowrap text-stone group-hover:text-pine">
                          {a.readMins} min <ArrowUpRight size={13} />
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          </Rise>
        )}

        {/* index of essays */}
        <div className="mt-24">
          <Rise className="tag flex items-center justify-between border-b-2 border-pine/70 pb-3 text-stone">
            <span>More essays</span>
            <span>
              {rest.length} {rest.length === 1 ? 'piece' : 'pieces'}
            </span>
          </Rise>

          <ul
            onMouseMove={(e) => {
              mx.set(e.clientX);
              my.set(e.clientY);
            }}
            onMouseLeave={() => setActive(null)}
          >
            {rest.map((a, i) => (
              <li key={a.id}>
                <a
                  href={a.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setActive(i)}
                  className="group flex items-center gap-5 border-b border-rule py-7 sm:gap-8 sm:py-9"
                >
                  <span className="tag hidden w-24 shrink-0 text-stone sm:block">{a.date}</span>

                  <span className="min-w-0 flex-1">
                    <span className="display block text-2xl leading-tight font-light transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl">
                      {a.title}
                    </span>
                    <span className="mt-2 block max-w-2xl text-sm leading-relaxed text-pine/70">{a.dek}</span>
                    <span className="tag mt-3 flex flex-wrap gap-x-3 gap-y-1 text-stone md:hidden">
                      <span>{a.topic}</span>
                      <span>{a.readMins} min read</span>
                    </span>
                  </span>

                  <span className="tag hidden w-48 shrink-0 flex-col items-end gap-1.5 text-right text-stone md:flex">
                    <span className="text-pine">{a.topic}</span>
                    <span>
                      {a.readMins} min read{a.note ? ` · ${a.note}` : ''}
                    </span>
                  </span>

                  {/* small cover on touch screens; desktop gets the floating preview */}
                  <img
                    src={a.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={`h-16 w-20 shrink-0 rounded-md bg-white sm:h-20 sm:w-28 lg:hidden ${a.fit === 'contain' ? 'object-contain p-1' : 'object-cover'}`}
                  />
                  <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-full border border-rule transition-colors group-hover:border-sunset group-hover:bg-sunset group-hover:text-paper lg:grid">
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <Rise className="mt-10 flex justify-end">
            <a
              href={mediumProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="hand inline-flex items-center gap-2 text-2xl text-sunset hover:text-pine"
            >
              read everything on Medium <ArrowUpRight size={18} />
            </a>
          </Rise>
        </div>
      </div>

      {/* cover preview that floats beside the cursor */}
      <motion.div
        aria-hidden="true"
        style={{ x, y }}
        className="pointer-events-none fixed top-0 left-0 z-30 hidden lg:block"
      >
        <motion.div
          initial={false}
          animate={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.85 : 1, rotate: active === null ? 0 : -3 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative ml-8 aspect-[4/3] w-80 -translate-y-1/2 overflow-hidden rounded-lg bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]"
        >
          {rest.map((a, i) => (
            <img
              key={a.id}
              src={a.image}
              alt=""
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${
                a.fit === 'contain' ? 'object-contain p-4' : 'object-cover'
              } ${active === i ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
