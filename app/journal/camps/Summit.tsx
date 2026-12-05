import { CampHeader, Rise } from '../ui';
import TrailRadio from '../TrailRadio';
import { dreams } from '../../data';

export default function Summit() {
  const done = dreams.filter((d) => d.done).length;
  return (
    <section id="summit" className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-10 sm:py-28 lg:px-16">
      <CampHeader
        campId="summit"
        title={
          <>
            Peaks I still want to <span className="display-italic text-sunset">climb.</span>
          </>
        }
      />

      <div className="grid gap-6 md:grid-cols-12">
        {/* life list: summit flags */}
        <Rise className="light-card rounded-sm border border-rule bg-[#fbf8f2] p-6 shadow-[0_10px_30px_-18px_rgba(30,43,37,0.4)] md:col-span-7" rotate={-0.5}>
          <div className="mb-4 flex items-baseline justify-between">
            <p className="tag text-stone">Life list</p>
            <p className="hand text-xl text-sunset">
              {done} of {dreams.length} summited
            </p>
          </div>
          <ul className="space-y-1">
            {dreams.map((d) => (
              <li key={d.label} className="flex items-center gap-3 border-b border-dashed border-rule py-2">
                <span
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-[4px] border-[1.5px] ${
                    d.done ? 'border-sunset bg-sunset text-paper' : 'border-pine/40'
                  }`}
                >
                  {d.done && (
                    <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                      <path d="M2 6.5 L5 9 L10 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  )}
                </span>
                <span className={`hand text-2xl leading-none ${d.done ? 'text-stone line-through decoration-sunset decoration-2' : ''}`}>
                  {d.label}
                </span>
                {d.done && <span className="ml-auto text-lg" aria-label="summited">⛳</span>}
              </li>
            ))}
          </ul>
        </Rise>

        {/* trail radio */}
        <Rise delay={0.08} className="flex flex-col justify-between gap-6 rounded-sm border border-rule bg-paper-2/60 p-6 md:col-span-5">
          <p className="tag text-stone">Trail radio · what&apos;s playing on the climb</p>
          <TrailRadio />
        </Rise>
      </div>
    </section>
  );
}
