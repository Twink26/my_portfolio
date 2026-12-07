'use client';

import { useEffect, useState } from 'react';

type Track = { isPlaying: boolean; title: string; artist: string; albumArt: string | null; url: string };
type State = { loaded: boolean; track: Track | null };

// One shared poller, so several widgets on the page make a single request.
let shared: State = { loaded: false, track: null };
const listeners = new Set<(s: State) => void>();
let timer: ReturnType<typeof setInterval> | null = null;

async function poll() {
  try {
    const res = await fetch('/api/now-playing');
    const json = await res.json();
    shared = { loaded: true, track: json.track };
  } catch {
    shared = { ...shared, loaded: true };
  }
  listeners.forEach((l) => l(shared));
}

function useNowPlaying() {
  const [state, setState] = useState<State>(shared);
  useEffect(() => {
    listeners.add(setState);
    if (!timer) {
      poll();
      timer = setInterval(poll, 30_000);
    }
    return () => {
      listeners.delete(setState);
      if (listeners.size === 0 && timer) {
        clearInterval(timer);
        timer = null;
      }
    };
  }, []);
  return state;
}

function Bars({ color }: { color: string }) {
  return (
    <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="w-[2.5px] origin-bottom rounded-sm"
          style={{ height: '100%', background: color, animation: `eq 0.9s ${i * 0.15}s ease-in-out infinite alternate` }}
        />
      ))}
    </span>
  );
}

/** A tiny spinning disc for the top bar: what I'm listening to, in one small circle. */
export function RadioDot() {
  const { loaded, track } = useNowPlaying();
  const label = track
    ? `${track.isPlaying ? 'Listening to' : 'Last played'}: ${track.title} · ${track.artist}`
    : loaded
      ? 'Nothing playing right now'
      : 'Tuning in…';
  const disc = (
    <span className="group relative grid h-9 w-9 place-items-center">
      <span
        className="grid h-9 w-9 place-items-center overflow-hidden rounded-full border border-current/25"
        style={{
          background: track?.albumArt ? undefined : 'repeating-radial-gradient(circle, #1b1b1b 0 2px, #2a2a2a 2px 3px)',
          animation: track?.isPlaying ? 'vinyl 5s linear infinite' : undefined,
        }}
      >
        {track?.albumArt ? (
          <img src={track.albumArt} alt="" className="h-full w-full object-cover" />
        ) : (
          <span className="h-2.5 w-2.5 rounded-full bg-sunset" />
        )}
      </span>
      {track?.isPlaying && (
        <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-paper bg-[#1db954]" />
      )}
      {/* name on hover */}
      <span className="tag pointer-events-none absolute top-full right-0 mt-2 w-max max-w-[16rem] rounded-full bg-pine px-3 py-1 text-paper opacity-0 transition-opacity group-hover:opacity-100 [text-shadow:none]">
        {label}
      </span>
    </span>
  );
  return track ? (
    <a href={track.url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
      {disc}
    </a>
  ) : (
    <span aria-label={label} title={label}>
      {disc}
    </span>
  );
}

export default function TrailRadio({ tone = 'dark', compact = false }: { tone?: 'light' | 'dark'; compact?: boolean }) {
  const { loaded, track } = useNowPlaying();
  const light = tone === 'light';

  const status = track?.isPlaying ? 'On my headphones' : track ? 'Last on my headphones' : 'Trail radio';
  const title = track ? track.title : loaded ? 'Quiet trail, nothing playing' : 'Tuning in…';
  const sub = track ? track.artist : 'Spotify';

  if (compact) {
    const chip = (
      <span
        className={`inline-flex max-w-[22rem] items-center gap-3 rounded-full border py-1.5 pr-4 pl-1.5 backdrop-blur-md ${
          light ? 'border-white/25 bg-white/10' : 'border-pine/15 bg-white/40'
        }`}
      >
        <span className="relative grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full bg-black/20">
          {track?.albumArt ? (
            <img src={track.albumArt} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="text-sm">♪</span>
          )}
        </span>
        <span className="min-w-0 text-sm leading-tight">
          <span className="tag flex items-center gap-1.5 opacity-75">
            {track?.isPlaying && <Bars color={light ? '#fff' : '#1e2b25'} />} {status}
          </span>
          <span className="block truncate">
            {title}
            {track && <span className="opacity-70"> · {sub}</span>}
          </span>
        </span>
      </span>
    );
    return track ? (
      <a href={track.url} target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-85">
        {chip}
      </a>
    ) : (
      chip
    );
  }

  const card = (
    <div className="flex items-center gap-4">
      <div className="relative h-20 w-20 shrink-0">
        {/* vinyl peeking out behind the sleeve */}
        <div
          className="absolute top-1 left-6 h-[72px] w-[72px] rounded-full bg-[#161616]"
          style={{
            background: 'repeating-radial-gradient(circle, #1b1b1b 0 2px, #262626 2px 3px)',
            animation: track?.isPlaying ? 'vinyl 4s linear infinite' : undefined,
          }}
        >
          <span className="absolute inset-[38%] rounded-full bg-sunset" />
        </div>
        <div className="relative h-20 w-20 overflow-hidden rounded-sm bg-paper-2 shadow-md">
          {track?.albumArt ? (
            <img src={track.albumArt} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full w-full place-items-center text-2xl text-stone">♪</div>
          )}
        </div>
      </div>
      <div className="min-w-0 flex-1 pl-6">
        <p className="tag flex items-center gap-2 text-stone">
          {track?.isPlaying && <Bars color="#5b7257" />} {status}
        </p>
        <p className="display mt-1 truncate text-xl">{title}</p>
        <p className="truncate text-sm text-stone">{sub}</p>
      </div>
    </div>
  );

  return track ? (
    <a href={track.url} target="_blank" rel="noopener noreferrer" className="block transition-opacity hover:opacity-85">
      {card}
    </a>
  ) : (
    card
  );
}
