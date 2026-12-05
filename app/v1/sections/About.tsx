import Reveal, { SectionHeader } from '../../components/Reveal';
import GitHubChart from '../../components/GitHubChart';
import { journey, profile, stack, stats } from '../../data';

export default function About() {
  return (
    <section id="about" className="shell py-28 sm:py-36">
      <SectionHeader
        index="03"
        label="About"
        title={
          <>
            Engineer by training, <span className="serif-italic text-peach">founder</span> by instinct.
          </>
        }
        aside="A bit about who I am, the numbers behind the work, and the tools I reach for."
      />

      {/* Bento grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(180px,auto)]">
        {/* Photo */}
        <Reveal className="card relative overflow-hidden sm:row-span-2 lg:col-span-1 lg:row-span-2">
          <img
            src={profile.photo}
            alt={profile.name}
            className="h-full min-h-[340px] w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/60 to-transparent p-5">
            <p className="text-lg font-medium">{profile.name}</p>
            <p className="label mt-1">Based in {profile.location}</p>
          </div>
        </Reveal>

        {/* Story */}
        <Reveal delay={0.05} className="card flex flex-col justify-between gap-6 p-7 sm:col-span-1 lg:col-span-2 lg:row-span-2">
          <span className="label">The short version</span>
          <div className="space-y-5">
            {profile.bio.map((p, i) => (
              <p
                key={i}
                className={i === 0 ? 'text-xl leading-snug tracking-tight sm:text-2xl' : 'leading-relaxed text-mute'}
              >
                {p}
              </p>
            ))}
          </div>
        </Reveal>

        {/* Stats */}
        {stats.slice(0, 2).map((s, i) => (
          <Reveal key={s.label} delay={0.1 + i * 0.05} className="card flex flex-col justify-between p-6">
            <span className="label">{s.label}</span>
            <span className="text-5xl font-medium tracking-[-0.04em] sm:text-6xl">{s.value}</span>
          </Reveal>
        ))}

        {/* GitHub graph */}
        <Reveal delay={0.1} className="card flex flex-col gap-5 p-6 sm:col-span-2 lg:col-span-2">
          <div className="flex items-center justify-between">
            <span className="label">Shipping log · GitHub</span>
            <a
              href="https://github.com/Twink26"
              target="_blank"
              rel="noopener noreferrer"
              className="label transition-colors hover:text-ember"
            >
              @Twink26 ↗
            </a>
          </div>
          <GitHubChart user="Twink26" />
        </Reveal>

        {stats.slice(2).map((s, i) => (
          <Reveal key={s.label} delay={0.15 + i * 0.05} className="card flex flex-col justify-between p-6">
            <span className="label">{s.label}</span>
            <span className="text-5xl font-medium tracking-[-0.04em] sm:text-6xl">{s.value}</span>
          </Reveal>
        ))}

        {/* Stack */}
        <Reveal delay={0.1} className="card flex flex-col gap-5 p-6 sm:col-span-2 lg:col-span-4">
          <span className="label">Toolkit</span>
          <div className="flex flex-wrap gap-2">
            {stack.map((t) => (
              <span
                key={t}
                className="rounded-full border border-line bg-ink-3 px-4 py-2 text-sm transition-colors hover:border-ember hover:text-ember"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Journey */}
      <div className="mt-24">
        <Reveal className="label mb-6">Journey</Reveal>
        <ol className="border-b border-line">
          {journey.map((j, i) => (
            <li key={j.title + j.org} className="border-t border-line">
              <Reveal
                delay={i * 0.06}
                className="grid grid-cols-1 gap-2 py-7 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <span className="label md:col-span-3">{j.period}</span>
                <h3 className="text-2xl font-medium tracking-tight md:col-span-4">
                  {j.title} <span className="serif-italic text-mute">at</span> {j.org}
                </h3>
                <p className="text-sm leading-relaxed text-mute md:col-span-5">{j.note}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
