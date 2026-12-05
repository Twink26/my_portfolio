import { CampHeader, Rise, Topo } from '../ui';
import GitHubChart from '../../components/GitHubChart';
import { journey, profile, stack, stats } from '../../data';

export default function Climber() {
  return (
    <section id="camp-3" className="relative mx-auto max-w-[1400px] px-5 py-28 sm:px-10 sm:py-36 lg:px-16">
      <CampHeader
        campId="camp-3"
        title={
          <>
            Engineer by training, <span className="display-italic text-sunset">founder</span> by instinct.
          </>
        }
      />

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        {/* portrait */}
        <Rise className="relative mx-auto w-full max-w-sm lg:col-span-4" rotate={-2.5}>
          <span className="tape -top-3 left-8 z-10 rotate-[-8deg]" />
          <span className="tape -top-2 right-6 z-10 rotate-[10deg]" />
          <figure className="polaroid">
            <img src={profile.photo} alt={profile.name} className="aspect-[4/5] w-full object-cover sepia-[0.15]" />
            <figcaption className="hand mt-3 text-2xl">me, somewhere between ideas</figcaption>
          </figure>
        </Rise>

        {/* bio */}
        <Rise delay={0.08} className="lg:col-span-8">
          <div className="gap-10 text-lg leading-relaxed sm:columns-2 [&>p]:mb-5 [&>p]:break-inside-avoid">
            {profile.bio.map((p, i) => (
              <p key={i} className={i === 0 ? 'display text-2xl leading-snug font-light' : 'text-pine/80'}>
                {p}
              </p>
            ))}
          </div>

          {/* trail stats */}
          <div className="mt-10 grid grid-cols-2 border-y border-rule sm:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} className={`py-6 ${i > 0 ? 'sm:border-l sm:border-rule sm:pl-6' : ''} ${i % 2 === 1 ? 'border-l border-rule pl-6 sm:pl-6' : ''}`}>
                <p className="display text-5xl font-light">{s.value}</p>
                <p className="tag mt-2 text-stone">{s.label}</p>
              </div>
            ))}
          </div>
        </Rise>
      </div>

      <div className="mt-20 grid gap-10 lg:grid-cols-12">
        {/* footprints */}
        <Rise className="relative overflow-hidden rounded-sm border border-rule bg-paper-2/50 p-6 sm:p-8 lg:col-span-7">
          <Topo seed={21} className="absolute inset-0 h-full w-full opacity-60" rings={10} />
          <div className="relative">
            <div className="mb-5 flex items-baseline justify-between">
              <p className="tag text-stone">Footprints · GitHub</p>
              <a href="https://github.com/Twink26" target="_blank" rel="noopener noreferrer" className="scribble text-sm">
                @Twink26
              </a>
            </div>
            <GitHubChart user="Twink26" tone="paper" />
            <p className="hand mt-3 text-xl text-sunset">every square is a day I showed up</p>
          </div>
        </Rise>

        {/* kit list */}
        <Rise delay={0.08} className="lg:col-span-5">
          <p className="tag mb-5 text-stone">Kit list · what&apos;s in my pack</p>
          <ul className="grid grid-cols-2 gap-x-8">
            {stack.map((t) => (
              <li key={t} className="flex items-center gap-3 border-b border-dashed border-rule py-2.5">
                <span className="grid h-4 w-4 place-items-center rounded-[3px] border border-moss text-[10px] text-moss">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </Rise>
      </div>

      {/* the trail so far */}
      <Rise className="mt-24">
        <p className="tag mb-8 text-stone">The trail so far</p>
        <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
          <span className="absolute top-[7px] right-0 left-0 hidden border-t-2 border-dashed border-pine/25 md:block" />
          {[...journey].reverse().map((j, i) => (
            <li key={j.title + j.org} className="relative">
              <span
                className={`relative z-10 mb-5 block h-4 w-4 rotate-45 border-2 ${
                  i === journey.length - 1 ? 'border-sunset bg-sunset' : 'border-pine bg-paper'
                }`}
              />
              <p className="tag text-stone">{j.period}</p>
              <h3 className="display mt-2 text-2xl">
                {j.title} <span className="display-italic text-stone">at</span> {j.org}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-pine/75">{j.note}</p>
            </li>
          ))}
        </ol>
      </Rise>
    </section>
  );
}
