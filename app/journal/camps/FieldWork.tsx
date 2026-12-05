'use client';

import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { CampHeader, Rise } from '../ui';
import { work } from '../../data';

const tilts = [-2.2, 1.6, -1, 2.4, -1.8];
// how many entries show before "open the full logbook"
const FIRST = 6;

export default function FieldWork() {
  const [open, setOpen] = useState(false);
  const shown = open ? work : work.slice(0, FIRST);
  return (
    <section id="camp-2" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-16">
        <CampHeader
          campId="camp-2"
          title={
            <>
              Things I&apos;ve <span className="display-italic">built</span> along the way.
            </>
          }
          note="each one taught me something about the next"
          aside="Products and experiments, pinned in the order I'd want you to see them."
        />

        <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((w, i) => {
            const primary = w.readUrl ?? w.liveUrl ?? w.githubUrl;
            return (
              <Rise key={w.id} delay={(i % 3) * 0.08} rotate={tilts[i % tilts.length]} className={i % 3 === 1 ? 'lg:mt-16' : ''}>
                <article className="group relative transition-transform duration-500 hover:z-10 hover:scale-[1.03] hover:rotate-0">
                  <span className="tape -top-3 left-1/2 z-10 -translate-x-1/2 rotate-[-3deg]" />
                  <a href={primary} target="_blank" rel="noopener noreferrer" className="polaroid block">
                    {w.image ? (
                      <img src={w.image} alt={w.title} width={800} height={600} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover saturate-[0.85] transition duration-500 group-hover:saturate-100" />
                    ) : (
                      // case study: a lined notebook page instead of a photo
                      <div
                        className="flex aspect-[4/3] w-full flex-col justify-between p-5"
                        style={{
                          background:
                            'repeating-linear-gradient(180deg, transparent 0 27px, rgba(91,114,87,0.22) 27px 28px), #fbf8f2',
                          borderLeft: '2px solid rgba(224,102,58,0.45)',
                        }}
                      >
                        <span className="tag text-stone">{w.kind}</span>
                        <span className="display-italic text-2xl leading-tight">{w.title}</span>
                      </div>
                    )}
                    <p className="hand mt-3 px-1 text-2xl leading-none">{w.image ? w.title : "my field research"}</p>
                  </a>

                  <div className="mt-5 px-1">
                    <div className="tag mb-2 flex items-center gap-2 text-stone">
                      <span className="text-sunset">Entry {String(i + 1).padStart(2, '0')}</span>
                      <span>·</span>
                      <span>{w.kind}</span>
                      <span>·</span>
                      <span>{w.year}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-pine/80">{w.summary}</p>
                    <div className="mt-3 flex items-center gap-4 text-sm">
                      <a href={primary} target="_blank" rel="noopener noreferrer" className="scribble inline-flex items-center gap-1">
                        {w.readUrl ? 'Read it' : w.liveUrl ? 'Visit' : 'View code'} <ArrowUpRight size={14} />
                      </a>
                      {w.githubUrl && (w.liveUrl || w.readUrl) && (
                        <a
                          href={w.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-stone hover:text-pine"
                        >
                          <Github size={14} /> Code
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Rise>
            );
          })}
        </div>

        {work.length > FIRST && (
          <div className="mt-20 flex justify-center">
            <button
              onClick={() => {
                if (open) document.getElementById('camp-2')?.scrollIntoView({ behavior: 'smooth' });
                setOpen(!open);
              }}
              className="group inline-flex items-center gap-3 rounded-full border border-pine/30 px-6 py-3 text-sm transition-colors hover:border-pine hover:bg-pine hover:text-paper"
            >
              {open ? 'Close the logbook' : `Open the full logbook · ${work.length - FIRST} more entries`}
              <span className="hand text-xl text-sunset group-hover:text-paper">{open ? '↑' : '↓'}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
