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
        <Rise className="relative overflow-hidden rounded-sm border border-rule bg-paper-2/60 lg:col-span-6" rotate={-0.6}>
          <Topo seed={5} className="absolute inset-0 h-full w-full" rings={16} />
          <div className="relative flex min-h-[300px] flex-col justify-between p-6 sm:p-8">
            <div className="flex items-start justify-between">
              <p className="tag text-stone">Map 01 · Venture</p>
              <p className="tag text-stone">Started in college</p>
            </div>

            {/* map pin */}
            <div className="relative self-center">
              <span className="absolute -top-2 left-1/2 h-16 w-16 -translate-x-1/2 animate-ping rounded-full bg-sunset/15" />
              <div className="relative flex flex-col items-center">
                <span className="grid h-10 w-10 place-items-center rounded-full border-4 border-paper bg-sunset text-paper shadow-lg">
                  ▲
                </span>
                <span className="h-4 w-px bg-pine/50" />
              </div>
            </div>

            <div>
              <h3 className="display text-[clamp(2.4rem,6vw,4.75rem)] leading-none font-semibold tracking-tight">
                {v.name}
              </h3>
              <p className="hand mt-1 text-xl text-sunset">← where it all starts</p>
            </div>
          </div>
        </Rise>

        {/* field log */}
        <Rise delay={0.1} className="flex flex-col justify-center gap-8 lg:col-span-6">
          <p className="display text-xl leading-snug font-light sm:text-2xl">
            <span className="float-left mt-1 mr-3 text-6xl leading-[0.8] font-normal text-sunset">
              {v.description[0]}
            </span>
            {v.description.slice(1)}
          </p>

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
