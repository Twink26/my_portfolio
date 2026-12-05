// Time-of-day palettes for the live landscape. The page follows the real time in India.

export type Phase = 'dawn' | 'day' | 'golden' | 'dusk' | 'night';

export const PHASES: Phase[] = ['dawn', 'day', 'golden', 'dusk', 'night'];

export const PHASE_LABEL: Record<Phase, string> = {
  dawn: 'first light',
  day: 'clear skies',
  golden: 'golden hour',
  dusk: 'dusk',
  night: 'under the stars',
};

type Palette = {
  sky: [string, string, string]; // top, middle, horizon
  ridges: [string, string, string, string]; // far → near (the nearest ridge is always paper)
  text: 'light' | 'dark';
  stars: number; // 0–1 opacity
  clouds: number;
  body: { kind: 'sun' | 'moon'; x: number; y: number; color: string; glow: string } | null;
};

export const PALETTES: Record<Phase, Palette> = {
  dawn: {
    sky: ['#3f4a78', '#c48a9c', '#f6c69e'],
    ridges: ['#a1879c', '#7f6884', '#5b4b66', '#3b3349'],
    text: 'light',
    stars: 0.25,
    clouds: 0.55,
    body: { kind: 'sun', x: 18, y: 62, color: '#ffd9a8', glow: 'rgba(255,190,140,0.55)' },
  },
  day: {
    sky: ['#5d97cf', '#a3cbe6', '#e6eff0'],
    ridges: ['#a9bcc4', '#83a0a8', '#5f7c84', '#3c565b'],
    text: 'dark',
    stars: 0,
    clouds: 0.9,
    body: { kind: 'sun', x: 72, y: 16, color: '#fff7e0', glow: 'rgba(255,250,220,0.7)' },
  },
  golden: {
    sky: ['#56709f', '#eea877', '#f8d79f'],
    ridges: ['#c0907c', '#966c63', '#674b4b', '#3e3034'],
    text: 'light',
    stars: 0,
    clouds: 0.7,
    body: { kind: 'sun', x: 78, y: 54, color: '#ffe0a6', glow: 'rgba(255,170,90,0.6)' },
  },
  dusk: {
    sky: ['#25275a', '#86578a', '#ea8a6a'],
    ridges: ['#6f5373', '#523e5e', '#372b48', '#241d33'],
    text: 'light',
    stars: 0.55,
    clouds: 0.4,
    body: null,
  },
  night: {
    sky: ['#070b1f', '#141c45', '#2e3769'],
    ridges: ['#2c3456', '#212846', '#181e37', '#11162a'],
    text: 'light',
    stars: 1,
    clouds: 0.15,
    body: { kind: 'moon', x: 76, y: 18, color: '#f4f1e6', glow: 'rgba(220,225,255,0.35)' },
  },
};

export function phaseForHour(h: number): Phase {
  if (h >= 5 && h < 7) return 'dawn';
  if (h >= 7 && h < 16) return 'day';
  if (h >= 16 && h < 18.5) return 'golden';
  if (h >= 18.5 && h < 20) return 'dusk';
  return 'night';
}

/** Current hour (fractional) in India. */
export function indiaHour(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone: 'Asia/Kolkata',
  }).formatToParts(date);
  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
  const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
  return h + m / 60;
}

/** Small deterministic RNG so server and client render identical shapes. */
export function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Mountain ridge path in a 1440 × 600 viewBox: a few explicit peaks
 * (placed between xFrom and xTo, as fractions of the width) roughened by midpoint displacement.
 */
export function ridgePath(seed: number, baseY: number, height: number, peaks = 2, xFrom = 0.1, xTo = 0.9) {
  const r = rng(seed);
  const W = 1440;
  const H = 600;
  const anchors: [number, number][] = [[0, baseY + (r() - 0.3) * height * 0.3]];
  // evenly spaced with jitter, so two peaks never pinch into a crack
  const span = (xTo - xFrom) / peaks;
  const peakXs = Array.from({ length: peaks }, (_, i) => W * (xFrom + span * (i + 0.5) + (r() - 0.5) * span * 0.5));
  peakXs.forEach((x, i) => {
    anchors.push([x, baseY - height * (0.65 + r() * 0.45)]);
    // a saddle between peaks
    const nx = peakXs[i + 1] ?? W;
    anchors.push([(x + nx) / 2, baseY - height * (0.1 + r() * 0.3)]);
  });
  anchors.push([W, baseY + (r() - 0.5) * height * 0.3]);

  let pts = anchors;
  let disp = height * 0.35;
  for (let iter = 0; iter < 6; iter++) {
    const next: [number, number][] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[i + 1];
      next.push([x1, y1], [(x1 + x2) / 2, (y1 + y2) / 2 + (r() - 0.5) * disp]);
    }
    next.push(pts[pts.length - 1]);
    pts = next;
    disp *= 0.55;
  }
  return `M0,${H} L` + pts.map(([x, y]) => `${x.toFixed(1)},${Math.max(4, y).toFixed(1)}`).join(' L') + ` L${W},${H} Z`;
}

/** Topographic contour rings around a point, for map textures. */
export function contourPaths(seed: number, cx: number, cy: number, rings: number, step: number) {
  const r = rng(seed);
  const wobble = Array.from({ length: 5 }, () => r() * Math.PI * 2);
  const paths: string[] = [];
  for (let k = 1; k <= rings; k++) {
    const pts: string[] = [];
    for (let a = 0; a <= 72; a++) {
      const t = (a / 72) * Math.PI * 2;
      const rad =
        k * step +
        Math.sin(t * 2 + wobble[0] + k * 0.15) * k * 2.2 +
        Math.sin(t * 3 + wobble[1]) * k * 1.6 +
        Math.cos(t * 5 + wobble[2] + k * 0.3) * 4;
      pts.push(`${(cx + Math.cos(t) * rad * 1.25).toFixed(1)},${(cy + Math.sin(t) * rad).toFixed(1)}`);
    }
    paths.push(`M${pts.join(' L')} Z`);
  }
  return paths;
}

/** Colours for the whole journal page (below the hero), per time of day. */
type PagePalette = {
  paper: string; // page background
  paper2: string; // slightly raised surfaces
  ink: string; // main text
  stone: string; // secondary text
  rule: string; // hairlines
  moss: string;
  sunset: string; // accent
  stars: number; // 0–1 star visibility on the page
  glow: string; // soft horizon glow at the bottom of the screen
};

export const PAGE: Record<Phase, PagePalette> = {
  dawn: {
    paper: '#ecdfdc', paper2: '#e3d3d2', ink: '#2c2236', stone: '#7d6f80', rule: 'rgb(44 34 54 / 0.14)',
    moss: '#5f7a63', sunset: '#d45d3a', stars: 0.12, glow: 'rgb(246 198 158 / 0.35)',
  },
  day: {
    paper: '#f0f1ec', paper2: '#e4e9e4', ink: '#1e2b25', stone: '#6c7670', rule: 'rgb(30 43 37 / 0.13)',
    moss: '#5b7257', sunset: '#d9603a', stars: 0, glow: 'rgb(163 203 230 / 0.28)',
  },
  golden: {
    paper: '#f1dcc5', paper2: '#e8cdb2', ink: '#2e201b', stone: '#86695a', rule: 'rgb(46 32 27 / 0.14)',
    moss: '#6b7a4f', sunset: '#c4501f', stars: 0, glow: 'rgb(240 150 80 / 0.32)',
  },
  dusk: {
    paper: '#261b2d', paper2: '#32233a', ink: '#f3e6da', stone: '#b59fb1', rule: 'rgb(243 230 218 / 0.13)',
    moss: '#a5bd97', sunset: '#f39a68', stars: 0.45, glow: 'rgb(234 138 106 / 0.22)',
  },
  night: {
    paper: '#14162c', paper2: '#1c1f3b', ink: '#ece8f1', stone: '#a29fbd', rule: 'rgb(236 232 241 / 0.12)',
    moss: '#a5bd97', sunset: '#f0875a', stars: 1, glow: 'rgb(90 100 190 / 0.18)',
  },
};

/** CSS for every phase, keyed on <html data-sky="…">. Night is the default. */
export function skyCss() {
  const block = (ph: Phase) => {
    const p = PALETTES[ph];
    const g = PAGE[ph];
    return [
      `--color-paper:${g.paper}`, `--color-paper-2:${g.paper2}`, `--color-pine:${g.ink}`,
      `--color-stone:${g.stone}`, `--color-rule:${g.rule}`, `--color-moss:${g.moss}`,
      `--color-sunset:${g.sunset}`, `--page-stars:${g.stars}`, `--page-glow:${g.glow}`,
      `--sky-0:${p.sky[0]}`, `--sky-1:${p.sky[1]}`, `--sky-2:${p.sky[2]}`,
      ...p.ridges.map((c, i) => `--ridge-${i}:${c}`),
      `--hero-text:${p.text === 'light' ? '#fbf6ec' : '#1e2b25'}`,
      `--hero-stars:${p.stars}`, `--hero-clouds:${p.clouds}`,
    ].join(';');
  };
  return [
    `:root{${block('night')}}`,
    ...PHASES.map((ph) => `html[data-sky="${ph}"]{${block(ph)}}`),
  ].join('\n');
}

/** Runs in <head> before first paint so the page never flashes the wrong time of day. */
export const SKY_BOOT_SCRIPT = `(function(){try{var ok=['dawn','day','golden','dusk','night'];var q=new URLSearchParams(location.search).get('sky');var p;if(q&&ok.indexOf(q)>-1){p=q}else{var f=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Asia/Kolkata'}).formatToParts(new Date());var h=0,m=0;f.forEach(function(x){if(x.type==='hour')h=+x.value;if(x.type==='minute')m=+x.value});h+=m/60;p=h>=5&&h<7?'dawn':h>=7&&h<16?'day':h>=16&&h<18.5?'golden':h>=18.5&&h<20?'dusk':'night'}document.documentElement.setAttribute('data-sky',p)}catch(e){}})();`;
