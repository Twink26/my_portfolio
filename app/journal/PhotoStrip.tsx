'use client';

import { useRef, useState } from 'react';

type Photo = { src: string; caption: string };

/** A swipeable row of polaroids. Add photos in app/data.ts (`photos`). */
export default function PhotoStrip({ photos }: { photos: Photo[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const many = photos.length > 1;

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(photos.length - 1, i));
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      <span className="tape -top-3 left-8 z-10 rotate-[-8deg]" />
      <span className="tape -top-2 right-6 z-10 rotate-[10deg]" />
      <div
        ref={track}
        onScroll={(e) => {
          const el = e.currentTarget;
          setIndex(Math.round(el.scrollLeft / el.clientWidth));
        }}
        className="flex snap-x pb-8 snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Photos"
      >
        {photos.map((p, i) => (
          <figure key={p.src} className="polaroid w-full shrink-0 snap-center">
            <img
              src={p.src}
              alt={p.caption}
              loading={i === 0 ? 'eager' : 'lazy'}
              className="aspect-[4/5] w-full object-cover sepia-[0.15]"
            />
            <figcaption className="hand mt-3 text-2xl">{p.caption}</figcaption>
          </figure>
        ))}
      </div>

      {many && (
        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => go(index - 1)}
            disabled={index === 0}
            aria-label="Previous photo"
            className="grid h-9 w-9 place-items-center rounded-full border border-pine/40 transition hover:bg-pine hover:text-paper disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-current"
          >
            ←
          </button>
          <div className="flex gap-1.5">
            {photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                onClick={() => go(i)}
                aria-label={`Photo ${i + 1}`}
                className={`h-2 rounded-full transition-all ${i === index ? 'w-5 bg-sunset' : 'w-2 bg-pine/30'}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(index + 1)}
            disabled={index === photos.length - 1}
            aria-label="Next photo"
            className="grid h-9 w-9 place-items-center rounded-full border border-pine/40 transition hover:bg-pine hover:text-paper disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-current"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
