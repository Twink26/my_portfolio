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
