// Small, slow travel scenes that sit between sections. Each one is different and
// runs on its own (it doesn't follow the scroll). Pure SVG + CSS, no JavaScript.

import type { CSSProperties, ReactNode } from 'react';

const INK = 'color-mix(in srgb, var(--color-pine) 55%, transparent)';
const FAINT = 'color-mix(in srgb, var(--color-pine) 18%, transparent)';

/** The strip every scene lives in: content width, fixed height, clipped at the sides. */
function Strip({ children, h = 'h-20' }: { children: ReactNode; h?: string }) {
  return (
    <div className="relative z-[1] mx-auto max-w-[1400px] px-5 py-5 sm:px-10 lg:px-16" aria-hidden="true">
      <div className={`scene relative overflow-hidden ${h}`} style={{ color: INK }}>
        {children}
      </div>
    </div>
  );
}

/** Moves its child across the strip, forever. */
function Travel({
  children,
  seconds,
  delay = 0,
  reverse = false,
  className = '',
  style,
}: {
  children: ReactNode;
  seconds: number;
  delay?: number;
  reverse?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`absolute left-0 ${className}`}
      style={{
        animation: `${reverse ? 'travel-back' : 'travel'} ${seconds}s linear ${-delay}s infinite`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

const Pine = ({ x, s = 1 }: { x: string; s?: number }) => (
  <svg viewBox="0 0 12 18" className="absolute bottom-[2px]" style={{ left: x, width: 12 * s, height: 18 * s, color: FAINT }}>
    <path d="M6 0 L10 7 H8 L11 12 H7 V18 H5 V12 H1 L4 7 H2 Z" fill="currentColor" />
  </svg>
);

const Cloud = ({ x, y, s = 1 }: { x: string; y: string; s?: number }) => (
  <svg viewBox="0 0 40 16" className="absolute" style={{ left: x, top: y, width: 40 * s, height: 16 * s, color: FAINT }}>
    <path d="M6 16 a6 6 0 0 1 2-11.6 A9 9 0 0 1 25 3 a7 7 0 0 1 9 6 a3.6 3.6 0 0 1 0 7 Z" fill="currentColor" />
  </svg>
);

/* ───────── 1. a little bus on a mountain road ───────── */
export function BusRide() {
  return (
    <Strip>
      {/* far hills */}
      <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[2px] h-10 w-full" style={{ color: FAINT }}>
        <path d="M0 40 L0 30 L90 14 L170 28 L260 8 L360 30 L470 18 L560 32 L680 6 L790 28 L880 16 L1000 30 L1000 40 Z" fill="currentColor" opacity="0.6" />
      </svg>
      <Pine x="12%" />
      <Pine x="47%" s={0.8} />
      <Pine x="83%" />
      {/* road */}
      <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full" style={{ background: INK }} />
      <Travel seconds={48} delay={14} className="bottom-[3px]">
        <svg viewBox="0 0 64 34" className="bob h-[44px] w-[83px]">
          {/* luggage on the roof */}
          <rect x="14" y="0" width="12" height="5" rx="1" style={{ fill: 'var(--color-sunset)' }} />
          <rect x="28" y="1" width="9" height="4" rx="1" fill="currentColor" />
          {/* body */}
          <rect x="2" y="5" width="58" height="20" rx="5" fill="currentColor" />
          <rect x="2" y="17" width="58" height="2.4" style={{ fill: 'var(--color-sunset)' }} />
          {[8, 17, 26, 35, 44].map((x) => (
            <rect key={x} x={x} y="8.5" width="7" height="6" rx="1" className="fill-paper" />
          ))}
          <rect x="53" y="8.5" width="5" height="9" rx="1.5" className="fill-paper" />
          {/* wheels */}
          {[15, 47].map((cx) => (
            <g key={cx} className="spin">
              <circle cx={cx} cy="26" r="5" fill="currentColor" className="stroke-paper" strokeWidth="1.6" />
              <path d={`M${cx - 3} 26 H${cx + 3}`} className="stroke-paper" strokeWidth="1.2" />
            </g>
          ))}
        </svg>
      </Travel>
    </Strip>
  );
}

/* ───────── 2. on a bicycle, the other way ───────── */
export function BikeRide() {
  return (
    <Strip>
      <svg viewBox="0 0 1000 30" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[2px] h-6 w-full" style={{ color: FAINT }}>
        <path d="M0 30 C120 10 220 10 330 22 S560 30 680 14 S900 8 1000 24 L1000 30 Z" fill="currentColor" opacity="0.55" />
      </svg>
      <Cloud x="18%" y="10%" s={0.9} />
      <Cloud x="70%" y="0%" />
      <span className="absolute inset-x-0 bottom-0 h-[2px] border-t-2 border-dashed" style={{ borderColor: INK }} />
      <Travel seconds={38} delay={22} reverse className="bottom-[2px]">
        {/* drawn facing right, flipped to ride left */}
        <svg viewBox="0 0 46 38" className="bob h-[50px] w-[60px] -scale-x-100">
          {[9, 37].map((cx) => (
            <g key={cx} className="spin">
              <circle cx={cx} cy="30" r="7" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d={`M${cx - 7} 30 H${cx + 7} M${cx} 23 V37`} stroke="currentColor" strokeWidth="0.8" />
            </g>
          ))}
          {/* frame */}
          <path d="M9 30 L19 30 L29 18 L17 18 Z M19 30 L15 14 M29 18 L37 30 M29 18 L30 13 L33 13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
          {/* rider */}
          <path d="M16 13 L22 4 L31 13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path className="pedal" d="M16 14 L22 22 L19 30" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="1.5" r="3" fill="currentColor" />
          <path d="M21 -0.2 Q24 -3.6 27 -0.6 Z" style={{ fill: 'var(--color-sunset)' }} />
          <path className="ponytail-wave" d="M21.4 1 Q17 1 16 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </Travel>
    </Strip>
  );
}

/* ───────── 3. a small train over a bridge ───────── */
export function TrainCrossing() {
  return (
    <Strip h="h-24">
      {/* bridge in the middle */}
      <svg viewBox="0 0 300 40" className="absolute bottom-0 left-1/2 h-10 w-[300px] -translate-x-1/2" style={{ color: FAINT }}>
        <path d="M0 6 H300 V12 H0 Z" fill="currentColor" />
        {[0, 60, 120, 180, 240].map((x) => (
          <path key={x} d={`M${x} 12 H${x + 60} V40 H${x + 52} A22 22 0 0 0 ${x + 8} 40 H${x} Z`} fill="currentColor" />
        ))}
      </svg>
      <span className="absolute bottom-[30px] h-[3px] w-full" style={{ background: INK }} />
      <Travel seconds={56} delay={30} className="bottom-[33px]">
        <svg viewBox="0 0 130 34" className="h-[42px] w-[160px] overflow-visible">
          {/* steam */}
          {[0, 1, 2].map((i) => (
            <circle key={i} cx="111" cy="4" r="3" className="steam" style={{ fill: FAINT, animationDelay: `${i * 0.9}s` }} />
          ))}
          {/* carriages */}
          {[2, 44].map((x) => (
            <g key={x}>
              <rect x={x} y="10" width="38" height="16" rx="2.5" fill="currentColor" />
              {[6, 15, 24].map((w) => (
                <rect key={w} x={x + w} y="13" width="6" height="5" rx="1" className="fill-paper" />
              ))}
              <rect x={x} y="21" width="38" height="2" style={{ fill: 'var(--color-sunset)' }} />
            </g>
          ))}
          {/* engine */}
          <rect x="86" y="12" width="32" height="14" rx="2.5" fill="currentColor" />
          <rect x="86" y="4" width="14" height="10" rx="1.5" fill="currentColor" />
          <rect x="89" y="6.5" width="8" height="5" rx="1" className="fill-paper" />
          <rect x="108" y="5" width="6" height="8" fill="currentColor" />
          <path d="M118 26 L126 26 L118 18 Z" fill="currentColor" />
          {[10, 32, 52, 74, 94, 110].map((cx) => (
            <circle key={cx} cx={cx} cy="28" r="3.5" fill="currentColor" className="stroke-paper" strokeWidth="1.2" />
          ))}
        </svg>
      </Travel>
    </Strip>
  );
}

/* ───────── 4. a hot-air balloon drifting over the clouds ───────── */
export function BalloonDrift() {
  return (
    <Strip h="h-28">
      <Cloud x="8%" y="58%" s={1.2} />
      <Cloud x="38%" y="70%" s={0.8} />
      <Cloud x="64%" y="52%" s={1.4} />
      <Cloud x="88%" y="72%" s={0.9} />
      <Travel seconds={90} delay={40} className="top-1">
        <svg viewBox="0 0 30 46" className="float h-[66px] w-[44px]">
          <path d="M15 1 C25 1 29.5 10 27.5 17.5 C25.5 24 19.5 27 18.5 31 L11.5 31 C10.5 27 4.5 24 2.5 17.5 C0.5 10 5 1 15 1 Z" style={{ fill: 'var(--color-sunset)' }} />
          <path d="M15 1 C11 6 10 22 11.5 31 M15 1 C19 6 20 22 18.5 31" fill="none" className="stroke-paper" strokeWidth="1" opacity="0.7" />
          <path d="M11.5 31 L12.5 37 M18.5 31 L17.5 37" stroke="currentColor" strokeWidth="0.8" />
          <rect x="11.5" y="37" width="7" height="6" rx="1" fill="currentColor" />
        </svg>
      </Travel>
      {/* a bird or two, much faster */}
      <Travel seconds={26} delay={5} reverse className="top-[30%]">
        <svg viewBox="0 0 22 8" className="h-2 w-6">
          <path d="M1 6 q5 -6 10 0 q5 -6 10 0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </Travel>
    </Strip>
  );
}

/* ───────── 5. a quiet beach: waves, a palm, a little sailboat ───────── */
const WAVE = 'M0 10 Q25 2 50 10 T100 10 T150 10 T200 10 T250 10 T300 10 T350 10 T400 10 V30 H0 Z';

export function BeachDay() {
  return (
    <Strip h="h-28">
      {/* low sun on the horizon */}
      <span
        className="absolute bottom-[12px] left-[72%] h-14 w-14 rounded-full"
        style={{ background: 'color-mix(in srgb, var(--color-sunset) 35%, transparent)' }}
      />
      <Cloud x="20%" y="8%" s={0.9} />
      <Cloud x="56%" y="2%" s={0.7} />

      {/* the sea: two layers of waves rolling at different speeds */}
      <div className="absolute inset-x-0 bottom-0 h-[38px] overflow-hidden">
        <svg viewBox="0 0 800 30" preserveAspectRatio="none" className="wave absolute bottom-0 h-full w-[200%]" style={{ animationDuration: '14s' }}>
          <path d={WAVE} style={{ fill: 'color-mix(in srgb, var(--color-pine) 14%, transparent)' }} />
          <path d={WAVE} transform="translate(400 0)" style={{ fill: 'color-mix(in srgb, var(--color-pine) 14%, transparent)' }} />
        </svg>
        <svg viewBox="0 0 800 30" preserveAspectRatio="none" className="wave absolute -bottom-1 h-[70%] w-[200%]" style={{ animationDuration: '9s', animationDirection: 'reverse' }}>
          <path d={WAVE} style={{ fill: 'color-mix(in srgb, var(--color-pine) 20%, transparent)' }} />
          <path d={WAVE} transform="translate(400 0)" style={{ fill: 'color-mix(in srgb, var(--color-pine) 20%, transparent)' }} />
        </svg>
      </div>

      {/* a little sailboat, very slow */}
      <Travel seconds={95} delay={30} className="bottom-[22px]">
        <svg viewBox="0 0 30 30" className="float-soft h-9 w-9">
          <path d="M15 2 L15 22 L4 22 Z" style={{ fill: 'var(--color-sunset)' }} />
          <path d="M16.5 6 L16.5 22 L25 22 Z" fill="currentColor" opacity="0.6" />
          <path d="M3 24 H27 L23 29 H7 Z" fill="currentColor" />
        </svg>
      </Travel>

      {/* the shore, a palm and an umbrella */}
      <svg viewBox="0 0 260 60" className="absolute bottom-0 left-0 h-[60px] w-[260px]">
        <path d="M0 60 L0 40 C60 34 140 40 260 60 Z" style={{ fill: 'color-mix(in srgb, #e6cf9f 70%, transparent)' }} />
      </svg>
      <svg viewBox="0 0 60 80" className="absolute bottom-[14px] left-[34px] h-20 w-[60px] overflow-visible">
        <path d="M30 80 C28 60 26 42 33 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <g className="palm">
          {['M33 24 C22 16 10 18 4 26', 'M33 24 C26 10 14 6 8 8', 'M33 24 C40 10 52 8 58 14', 'M33 24 C46 18 56 24 58 32', 'M33 24 C34 12 32 4 28 0'].map((d) => (
            <path key={d} d={d} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          ))}
        </g>
      </svg>
      <svg viewBox="0 0 40 40" className="absolute bottom-[10px] left-[150px] h-9 w-9">
        <path d="M20 12 L22 40" stroke="currentColor" strokeWidth="1.4" />
        <path d="M2 14 Q20 -4 38 14 Z" style={{ fill: 'var(--color-sunset)' }} />
        <path d="M14 14 Q20 -4 26 14 Z" className="fill-paper" opacity="0.6" />
      </svg>

      {/* a gull */}
      <Travel seconds={30} delay={12} reverse className="top-[18%]">
        <svg viewBox="0 0 22 8" className="h-2 w-6">
          <path d="M1 6 q5 -6 10 0 q5 -6 10 0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </Travel>
    </Strip>
  );
}
