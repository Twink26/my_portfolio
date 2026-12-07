import { CampHeader, Rise, Topo } from '../ui';
import PhotoStrip from '../PhotoStrip';
import GitHubChart from '../../components/GitHubChart';
import { journey, photos, profile, stack, stats } from '../../data';

export default function Climber() {
  return (
    <section id="camp-3" className="relative mx-auto max-w-[1400px] px-5 py-12 sm:px-10 sm:py-16 lg:px-16">
      <CampHeader
        campId="camp-3"
        title={
          <>
            The person behind the <span className="display-italic text-sunset">trail.</span>
          </>
        }
      />

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        {/* photos: swipe through */}
        <Rise className="relative mx-auto w-full max-w-sm lg:col-span-4" rotate={-2.5}>
          <PhotoStrip photos={photos} />
        </Rise>

        {/* bio */}
        <Rise delay={0.08} className="lg:col-span-8">
          <div className="max-w-3xl space-y-5">
            {profile.bio.map((p, i) => (
              <p key={i} className="text-xl leading-relaxed sm:text-[1.65rem] sm:leading-[1.5]">
                {p}
              </p>
            ))}
          </div>

          {/* trail stats */}
          <div className="mt-10 grid grid-cols-2 border-y border-rule sm:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} className={`py-6 ${i > 0 ? 'sm:border-l sm:border-rule sm:pl-6' : ''} ${i % 2 === 1 ? 'border-l border-rule pl-6 sm:pl-6' : ''}`}>
                <p className="display text-6xl font-extrabold">{s.value}</p>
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
                <span className="grid h-4 w-4 place-items-center rounded-[3px] border border-sunset text-[10px] text-sunset">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </Rise>
      </div>

      {/* the trail so far */}
      <Rise className="mt-24">
        <p className="tag mb-8 text-stone">The trail so far</p>
        <ol className="relative grid gap-10 md:grid-cols-3 md:gap-x-8 md:gap-y-14">
          {[...journey].reverse().map((j, i) => (
            <li key={j.title + j.org} className="relative [&:last-child>.trail-line]:right-0 [&:nth-child(3n)>.trail-line]:right-0">
              <span className="trail-line absolute top-[7px] -right-8 left-0 hidden border-t-2 border-dashed border-pine/25 md:block" />
              <span
                className={`relative z-10 mb-5 block h-4 w-4 rotate-45 border-2 ${
                  i === journey.length - 1 ? 'border-sunset bg-sunset' : 'border-pine bg-paper'
                }`}
              />
              <p className="tag text-stone">{j.period}</p>
              <h3 className="display mt-2 text-3xl font-bold">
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
