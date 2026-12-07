import { CampHeader, Rise } from '../ui';
import { platforms, posts } from '../../data';

export default function FieldNotes() {
  const [lead, ...rest] = posts;
  return (
    <section id="camp-4" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-16">
        <CampHeader
          campId="camp-4"
          title={
            <>
              Notes I left <span className="display-italic">on the trail.</span>
            </>
          }
          note="I write in public, and people read it"
        />

        {/* newspaper-style clippings */}
        <div className="border-y-4 border-double border-pine/70 py-2">
          <div className="tag flex justify-between border-b border-rule pb-2 text-stone">
            <span>The Trail Dispatch</span>
            <span className="hidden sm:inline">Posts · Threads · Wins</span>
            <span>Free</span>
          </div>

          <div className="grid lg:grid-cols-12">
            <Rise className="py-8 lg:col-span-7 lg:border-r lg:border-rule lg:pr-10">
              <a href={lead.href} target="_blank" rel="noopener noreferrer" className="group block">
                <p className="tag text-sunset">{lead.platform} · {lead.metric}</p>
                <h3 className="display mt-3 text-4xl leading-[1.02] font-semibold group-hover:underline sm:text-6xl">
                  {lead.title}
                </h3>
                <p className="display-italic mt-4 text-xl text-pine/75">{lead.insight}</p>
                <p className="tag mt-6">Read the full story →</p>
              </a>
            </Rise>

            <div className="divide-y divide-rule lg:col-span-5 lg:pl-10">
              {rest.map((p, i) => (
                <Rise key={p.href} delay={0.08 * (i + 1)} className="py-8">
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="group block">
                    <p className="tag text-sunset">{p.platform} · {p.metric}</p>
                    <h3 className="display mt-2 text-2xl leading-tight font-semibold group-hover:underline">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-pine/75">{p.insight}</p>
                  </a>
                </Rise>
              ))}
            </div>
          </div>
        </div>

        {/* trail register */}
        <Rise className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
          <span className="hand text-2xl text-stone">also signed the register at:</span>
          {platforms.map((pl) => (
            <a key={pl.name} href={pl.href} target="_blank" rel="noopener noreferrer" className="group text-sm">
              <span className="scribble font-medium">{pl.name}</span>
              <span className="ml-2 text-stone">{pl.value}</span>
            </a>
          ))}
        </Rise>
      </div>
    </section>
  );
}
