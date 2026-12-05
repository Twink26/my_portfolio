import { CampHeader, Rise } from '../ui';
import TrailRadio from '../TrailRadio';
import DreamList from '../DreamList';
import { dreams } from '../../data';

export default function Summit() {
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
          <p className="tag mb-4 text-stone">Life list</p>
          <DreamList dreams={dreams} />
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
