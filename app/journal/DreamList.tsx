'use client';

import { useState } from 'react';

type Dream = { label: string; done: boolean };

const START = 4; // how many show before "show all"

/** Life list that starts short and expands. Edit the items in app/data.ts (`dreams`). */
export default function DreamList({ dreams }: { dreams: Dream[] }) {
  const [open, setOpen] = useState(false);
  const shown = open ? dreams : dreams.slice(0, START);
  const hidden = dreams.length - START;

  return (
    <>
      <ul className="space-y-1">
        {shown.map((d) => (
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
            {d.done && <span className="ml-auto text-lg" aria-label="done">⛳</span>}
          </li>
        ))}
      </ul>

      {hidden > 0 && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="hand mt-4 inline-flex items-center gap-2 text-xl text-sunset transition hover:opacity-75"
        >
          {open ? 'show fewer' : `show ${hidden} more`}
          <span className={`inline-block transition-transform ${open ? 'rotate-180' : ''}`}>↓</span>
        </button>
      )}
    </>
  );
}
