'use client';

import { useEffect, useRef } from 'react';
import type { MotionValue } from 'framer-motion';

// Side view of a mountain with a switchback trail, in an 80 × 400 viewBox.
const MOUNTAIN =
  'M0,400 L0,330 L8,300 L4,262 L14,214 L10,176 L22,120 L30,84 L36,40 L42,14 L48,30 L54,22 L60,64 L66,110 L64,160 L72,210 L70,262 L78,312 L80,400 Z';
const TRAIL =
  'M12,392 C30,380 52,370 64,352 C52,334 30,322 18,302 C30,284 50,274 62,256 C50,238 32,226 22,206 C32,188 48,176 58,158 C48,140 34,128 26,110 C34,92 44,80 50,64 C46,50 42,38 42,18';
// where the camps sit along the trail (fraction of its length)
const CAMP_AT = [0.15, 0.31, 0.47, 0.63, 0.79];

/** The tiny climber: ponytail, backpack, walking legs. Drawn facing right, ~16 × 22 units. */
function Girl() {
  return (
    <g className="climber-body">
      {/* backpack */}
      <rect x="-7.5" y="-17" width="5.5" height="8" rx="1.6" fill="#7d9a6e" />
      <rect x="-7" y="-11" width="4.5" height="1.2" rx="0.6" fill="#5b7257" />
      {/* legs */}
      <g className="leg leg-a">
        <path d="M-0.5,-8 L-1.5,0" stroke="#3a3354" strokeWidth="2" strokeLinecap="round" />
        <path d="M-1.5,0 L0.6,0" stroke="#7a5a44" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <g className="leg leg-b">
        <path d="M0.5,-8 L1.5,0" stroke="#4a4270" strokeWidth="2" strokeLinecap="round" />
        <path d="M1.5,0 L3.6,0" stroke="#7a5a44" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      {/* body (jacket) */}
      <path d="M-2.6,-16 Q0,-18 2.6,-16 L2.4,-8 L-2.4,-8 Z" fill="#f0875a" />
      {/* arm + trekking pole */}
      <g className="arm">
        <path d="M1.5,-14.5 L4.5,-10.5" style={{ stroke: 'var(--color-sunset)' }} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M4.5,-12 L6.5,0" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
      </g>
      {/* head + hair */}
      <circle cx="0.4" cy="-19.8" r="2.7" fill="#c98f6b" />
      <path d="M-2.4,-20.5 Q-1.5,-23.6 1.2,-23 Q3,-22.6 3,-20.6 Q1,-22 -1,-21 Z" fill="#2a2030" />
      <path className="ponytail" d="M-2.2,-21 Q-5.5,-20 -5,-16.5" stroke="#2a2030" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </g>
  );
}

export default function TrailClimber({ progress }: { progress: MotionValue<number> }) {
  const trailRef = useRef<SVGPathElement>(null);
  const doneRef = useRef<SVGPathElement>(null);
  const girlRef = useRef<SVGGElement>(null);
  const wrapRef = useRef<SVGSVGElement>(null);
  const campRefs = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    const trail = trailRef.current;
    if (!trail) return;
    const total = trail.getTotalLength();

    // place camp tents along the trail
    CAMP_AT.forEach((f, i) => {
      const p = trail.getPointAtLength(f * total);
      campRefs.current[i]?.setAttribute('transform', `translate(${p.x + (p.x > 40 ? 7 : -7)} ${p.y})`);
    });

    if (doneRef.current) doneRef.current.style.strokeDasharray = `${total} ${total}`;

    // Pre-sample the trail once, so scrolling never has to measure the SVG path.
    const SAMPLES = 400;
    const pts = Array.from({ length: SAMPLES + 1 }, (_, i) => {
      const q = trail.getPointAtLength((i / SAMPLES) * total);
      return [q.x, q.y] as const;
    });

    let walking = false;
    let lastMove = 0;
    let idleCheck = 0;
    const stopWhenIdle = () => {
      if (performance.now() - lastMove > 160) {
        walking = false;
        wrapRef.current?.classList.remove('is-walking');
      } else {
        idleCheck = requestAnimationFrame(stopWhenIdle);
      }
    };

    const place = (v: number, animate = true) => {
      const t = Math.min(Math.max(v, 0), 1);
      const f = t * SAMPLES;
      const i = Math.min(Math.floor(f), SAMPLES - 1);
      const k = f - i;
      const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k;
      const y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k;
      const facing = pts[i + 1][0] >= pts[i][0] ? 1 : -1;
      girlRef.current?.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${facing * 0.9} 0.9)`);
      if (doneRef.current) doneRef.current.style.strokeDashoffset = `${(total - t * total).toFixed(1)}`;
      if (!animate) return;
      // legs move only while you're scrolling
      lastMove = performance.now();
      if (!walking) {
        walking = true;
        wrapRef.current?.classList.add('is-walking');
        idleCheck = requestAnimationFrame(stopWhenIdle);
      }
    };

    place(progress.get(), false);
    const unsub = progress.on('change', (v) => place(v));
    return () => {
      unsub();
      cancelAnimationFrame(idleCheck);
    };
  }, [progress]);

  return (
    <svg ref={wrapRef} viewBox="-6 -6 92 412" className="trail-climber h-full w-full overflow-visible" style={{ color: 'var(--color-pine)' }} aria-hidden="true">
      <defs>
        <linearGradient id="mtn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.16" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <path d={MOUNTAIN} fill="url(#mtn)" />
      {/* snow cap */}
      <path d="M30,84 L36,40 L42,14 L48,30 L54,22 L60,64 L52,54 L46,66 L40,52 L34,72 Z" fill="currentColor" opacity="0.3" />

      {/* trail ahead (dashed) and trail walked (solid) */}
      <path ref={trailRef} d={TRAIL} fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" strokeDasharray="2 3" />
      <path ref={doneRef} d={TRAIL} fill="none" style={{ stroke: 'var(--color-sunset)' }} strokeWidth="1.6" strokeLinecap="round" />

      {/* camp tents */}
      {CAMP_AT.map((_, i) => (
        <g key={i} ref={(el) => { campRefs.current[i] = el; }}>
          <path d="M-4,0 L0,-6 L4,0 Z" fill="currentColor" opacity="0.5" />
          <path d="M0,-6 L0,0" style={{ stroke: 'var(--color-paper)' }} strokeWidth="0.6" />
        </g>
      ))}

      {/* summit flag */}
      <g transform="translate(42 18)">
        <path d="M0,0 L0,-14" stroke="currentColor" strokeWidth="1" />
        <path className="summit-flag" d="M0,-14 L9,-11 L0,-8 Z" fill="#f0875a" />
      </g>

      <g ref={girlRef}>
        <Girl />
      </g>
    </svg>
  );
}
