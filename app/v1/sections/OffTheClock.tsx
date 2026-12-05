'use client';

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import Reveal from '../../components/Reveal';
import { dreams } from '../../data';

type Track = {
  isPlaying: boolean;
  title: string;
  artist: string;
  albumArt: string | null;
  url: string;
};

function Equalizer() {
  return (
    <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="w-[3px] origin-bottom rounded-sm bg-[#1ed760]"
          style={{ height: '100%', animation: `eq 0.9s ${i * 0.15}s ease-in-out infinite alternate` }}
        />
      ))}
    </span>
  );
}

function NowPlaying() {
  const [state, setState] = useState<{ loaded: boolean; connected: boolean; track: Track | null }>({
    loaded: false,
    connected: false,
    track: null,
  });

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch('/api/now-playing');
        const json = await res.json();
        if (alive) setState({ loaded: true, connected: json.connected, track: json.track });
      } catch {
        if (alive) setState((s) => ({ ...s, loaded: true }));
      }
    };
    load();
    const id = setInterval(load, 30_000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  const { track } = state;
  const body = (
    <div className="flex items-center gap-4">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-ink-3">
        {track?.albumArt ? (
          <img src={track.albumArt} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center text-2xl text-faint">♪</div>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="label mb-1 flex items-center gap-2">
          {track?.isPlaying ? (
            <>
              <Equalizer /> <span className="!text-[#1ed760]">Listening now</span>
            </>
          ) : track ? (
            'Last played'
          ) : (
            'Spotify'
          )}
        </p>
        <p className="truncate font-medium">
          {track ? track.title : state.loaded ? 'Nothing playing right now' : 'Loading…'}
        </p>
        <p className="truncate text-sm text-mute">{track ? track.artist : 'Probably building in silence'}</p>
      </div>
    </div>
  );

  return track ? (
    <a href={track.url} target="_blank" rel="noopener noreferrer" className="block transition-opacity hover:opacity-80">
      {body}
    </a>
  ) : (
    body
  );
}

export default function OffTheClock() {
  const done = dreams.filter((d) => d.done).length;

  return (
    <section id="life" className="shell py-16 sm:py-20">
      <Reveal className="mb-6 flex items-baseline justify-between border-t border-line pt-6">
        <div className="label flex gap-3">
          <span className="text-ember">04</span>
          <span>Off the clock</span>
        </div>
        <p className="serif-italic hidden text-xl text-peach sm:block">the human behind the work</p>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2">
        <Reveal className="card p-5">
          <NowPlaying />
        </Reveal>

        <Reveal delay={0.05} className="card p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="label">Life list</span>
            <span className="font-mono text-xs text-ember">
              {done}/{dreams.length} done
            </span>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {dreams.map((d) => (
              <li key={d.label} className="flex items-center gap-2 text-sm">
                <span
                  className={`grid h-4 w-4 shrink-0 place-items-center rounded-[5px] border ${
                    d.done ? 'border-ember bg-ember text-ink' : 'border-faint'
                  }`}
                >
                  {d.done && <Check size={11} strokeWidth={3} />}
                </span>
                <span className={d.done ? 'text-mute line-through decoration-ember/70' : ''}>{d.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
