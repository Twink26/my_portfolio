import { ArrowUpRight } from 'lucide-react';
import Reveal, { SplitSection } from '../../components/Reveal';
import { platforms, posts } from '../../data';

export default function Writing() {
  return (
    <SplitSection
      id="writing"
      index="05"
      label="In public"
      tone="light"
      title={
        <>
          I think out loud, <span className="serif-italic text-ember">and people listen.</span>
        </>
      }
      intro="Notes on building, selling and learning, shared where people actually read them."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {posts.map((p, i) => (
          <Reveal key={p.href} delay={i * 0.07} className={i === 0 ? 'sm:col-span-2' : ''}>
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex h-full flex-col justify-between rounded-3xl border border-ink/10 p-7 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-cocoa/10 ${
                i === 0 ? 'min-h-[280px] bg-ink text-bone' : 'min-h-[260px] bg-[#f8f2e9]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`label ${i === 0 ? '' : '!text-cocoa/60'}`}>{p.platform}</span>
                <ArrowUpRight
                  size={22}
                  className="transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember"
                />
              </div>
              <div className={i === 0 ? 'grid gap-6 md:grid-cols-2 md:items-end' : ''}>
                <h3
                  className={`leading-tight font-medium tracking-tight ${
                    i === 0 ? 'text-3xl sm:text-4xl' : 'text-2xl'
                  }`}
                >
                  {p.title}
                </h3>
                <div>
                  <p className={`mt-3 text-sm leading-relaxed ${i === 0 ? 'text-mute' : 'text-cocoa/70'}`}>
                    {p.insight}
                  </p>
                  <p className="mt-5 font-mono text-xs text-ember">{p.metric}</p>
                </div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal
        delay={0.1}
        className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 md:grid-cols-4"
      >
        {platforms.map((pl) => (
          <a
            key={pl.name}
            href={pl.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-1 bg-[#f8f2e9] p-5 transition-colors hover:bg-white"
          >
            <span className="label !text-cocoa/60">{pl.name}</span>
            <span className="text-lg font-medium transition-colors group-hover:text-ember">{pl.value}</span>
          </a>
        ))}
      </Reveal>
    </SplitSection>
  );
}
