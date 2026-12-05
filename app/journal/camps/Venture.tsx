import { CampHeader, Rise, Topo } from '../ui';
import { ventures } from '../../data';

export default function Venture() {
  const v = ventures[0];
  return (
    <section id="camp-1" className="relative mx-auto max-w-[1400px] px-5 py-28 sm:px-10 sm:py-36 lg:px-16">
      <CampHeader
        campId="camp-1"
        title={
          <>
            The thing I <span className="display-italic text-sunset">own.</span>
          </>
        }
        aside="Every climb needs a reason. Mine is building something that's truly mine: the product, the brand, the customers and the money."
      />

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* map card */}
        <Rise className="relative overflow-hidden rounded-sm border border-rule bg-paper-2/60 lg:col-span-7" rotate={-0.6}>
          <Topo seed={5} className="absolute inset-0 h-full w-full" rings={16} />
          <div className="relative flex min-h-[440px] flex-col justify-between p-7 sm:p-10">
            <div className="flex items-start justify-between">
              <p className="tag text-stone">Map 01 · Venture</p>
              <p className="tag text-stone">Since {v.since}</p>
            </div>

            {/* map pin */}
            <div className="relative self-center">
              <span className="absolute -top-2 left-1/2 h-24 w-24 -translate-x-1/2 animate-ping rounded-full bg-sunset/15" />
              <div className="relative flex flex-col items-center">
                <span className="grid h-12 w-12 place-items-center rounded-full border-4 border-paper bg-sunset text-paper shadow-lg">
                  ▲
                </span>
                <span className="h-6 w-px bg-pine/50" />
              </div>
            </div>

            <div>
              <h3 className="display text-[clamp(3rem,9vw,7.5rem)] leading-none font-semibold tracking-tight">
                {v.name}
              </h3>
              <p className="hand mt-1 text-2xl text-sunset">← where it all starts</p>
            </div>
          </div>
        </Rise>

        {/* field log */}
        <Rise delay={0.1} className="flex flex-col justify-between gap-8 lg:col-span-5">
          <p className="display text-2xl leading-snug font-light sm:text-3xl">
            <span className="float-left mt-1 mr-3 text-7xl leading-[0.8] font-normal text-sunset">
              {v.description[0]}
            </span>
            {v.description.slice(1)}
          </p>

          <dl className="divide-y divide-rule border-y border-rule">
            {[
              ['Role', v.role],
              ['Since', v.since],
              ['Status', v.status],
              ['Building', 'Product, brand, operations, growth'],
            ].map(([k, val]) => (
              <div key={k} className="flex items-baseline justify-between gap-6 py-3.5">
                <dt className="tag text-stone">{k}</dt>
                <dd className="text-right">
                  {k === 'Status' && <span className="mr-2 inline-block h-2 w-2 rounded-full bg-moss" />}
                  {val}
                </dd>
              </div>
            ))}
          </dl>

          <a
            href="#postcard"
            className="group inline-flex items-center justify-between rounded-full border border-pine px-6 py-3.5 transition-colors hover:bg-pine hover:text-paper"
          >
            <span>Have an idea worth climbing for? Let&apos;s talk.</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </Rise>
      </div>
    </section>
  );
}
