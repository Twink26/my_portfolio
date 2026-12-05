import { ArrowUpRight } from 'lucide-react';
import Reveal, { SplitSection } from '../../components/Reveal';
import { ventures } from '../../data';

export default function Ventures() {
  return (
    <SplitSection
      id="ventures"
      index="01"
      label="Ventures"
      title={
        <>
          Things I <span className="serif-italic text-peach">own,</span> not just things I&apos;ve built.
        </>
      }
      intro="I care about the whole picture: the product, the brand, the customer and the money. Here's where that shows up."
    >
      <div className="grid gap-5">
        {ventures.map((v, i) => {
          const Wrapper = v.href ? 'a' : 'div';
          return (
            <Reveal key={v.name} delay={i * 0.08}>
              <Wrapper
                {...(v.href ? { href: v.href, target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="card group relative block min-h-[420px] overflow-hidden p-7 sm:p-10"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -bottom-32 h-96 w-96 rounded-full opacity-40 blur-[100px] transition-opacity duration-700 group-hover:opacity-70"
                  style={{ background: '#ff6a3d' }}
                />
                <div className="relative flex h-full min-h-[360px] flex-col justify-between gap-10">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="label flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-ember px-2.5 py-1 !text-ink">{v.role}</span>
                      <span>Since {v.since}</span>
                      <span className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-400" /> {v.status}
                      </span>
                    </div>
                    {v.href && (
                      <ArrowUpRight
                        className="text-mute transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-bone"
                        size={28}
                      />
                    )}
                  </div>
                  <div>
                    <h3 className="text-[13vw] leading-none font-semibold tracking-[-0.05em] sm:text-8xl xl:text-[7.5rem]">
                      {v.name}
                    </h3>
                    <p className="mt-6 max-w-md text-base leading-relaxed text-mute md:ml-auto md:text-right">
                      {v.description}
                    </p>
                  </div>
                </div>
              </Wrapper>
            </Reveal>
          );
        })}

        <Reveal delay={0.1}>
          <a
            href="#contact"
            className="group flex flex-col items-start justify-between gap-4 rounded-3xl border border-dashed border-line p-7 transition-colors hover:border-ember/50 sm:flex-row sm:items-center"
          >
            <p className="text-mute">
              Have an idea worth building?{' '}
              <span className="serif-italic text-2xl text-bone">Let&apos;s talk.</span>
            </p>
            <span className="label transition-colors group-hover:text-ember">Partner with me →</span>
          </a>
        </Reveal>
      </div>
    </SplitSection>
  );
}
