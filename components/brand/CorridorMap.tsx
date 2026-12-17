'use client';

import corridor from './corridor.json';

/*
  The northern Morocco corridor, drawn from Natural Earth (public domain) data.
  One map for the whole brand: night on the website, day inside the app.
*/

type Pt = [number, number];
export type Lane = { id: string; d: string; tone: 'violet' | 'lagoon' | 'amber'; label?: string };
export type Truck = { id: string; lane: string; dur: number; begin?: number; tone?: Lane['tone'] };

const C = corridor as {
  w: number;
  h: number;
  land: string[];
  roads: Record<string, string[]>;
  places: { n: string; x: number; y: number }[];
  ox: number;
  oy: number;
};

// The corridor frame: Larache to Al Hoceima, Gibraltar to Chefchaouen
export const FRAME = { x: C.ox, y: C.oy, w: 1600, h: 832 };
export const frameBox = (pad = 0, dx = 0, dy = 0) => `${FRAME.x - pad + dx} ${FRAME.y - pad + dy} ${FRAME.w + pad * 2} ${FRAME.h + pad * 2}`;

const place = (n: string): Pt => {
  const p = C.places.find((q) => q.n === n)!;
  return [p.x, p.y];
};

// Smooth path through points (Catmull-Rom to cubic Bézier)
export function through(names: (string | Pt)[]): string {
  const pts = names.map((n): Pt => (typeof n === 'string' ? place(n) : [n[0] + C.ox, n[1] + C.oy]));
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return d;
}

// The lanes OramaChain watches, following the real roads between the hubs
export const LANES: Lane[] = [
  { id: 'med-tng', tone: 'violet', d: through(['Tanger Med', [520, 228], [455, 236], 'Tangier']) },
  { id: 'med-tet', tone: 'lagoon', d: through(['Tanger Med', [640, 205], [650, 260], [672, 322], 'Tétouan']) },
  { id: 'tng-lar', tone: 'violet', d: through(['Tangier', [348, 352], [318, 408], 'Asilah', [312, 540], [276, 598], 'Larache']) },
  { id: 'tet-chf', tone: 'lagoon', d: through(['Tétouan', [630, 440], [642, 520], [676, 600], 'Chefchaouen']) },
  { id: 'tet-alh', tone: 'amber', d: through(['Tétouan', [770, 430], [900, 560], [1060, 640], [1210, 650], [1330, 612], 'Al Hoceima']) },
  { id: 'chf-alh', tone: 'violet', d: through(['Chefchaouen', [860, 690], [1040, 720], [1240, 690], [1360, 640], 'Al Hoceima']) },
];

export const HUBS = ['Tanger Med', 'Tangier', 'Tétouan', 'Chefchaouen', 'Al Hoceima', 'Larache'];

const PAL = {
  night: {
    sea: '#110D27',
    land: '#1E1843',
    dots: 'rgba(185,178,230,.2)',
    road: 'rgba(160,150,230,.22)',
    major: 'rgba(160,150,230,.34)',
    ferry: 'rgba(46,196,198,.45)',
    label: 'rgba(225,221,248,.72)',
    town: 'rgba(225,221,248,.42)',
    halo: '#1E1843',
    hub: '#F4F2FF',
  },
  day: {
    sea: '#E6EBF3',
    land: '#FBFBFD',
    dots: 'rgba(23,20,43,.07)',
    road: 'rgba(23,20,43,.1)',
    major: 'rgba(23,20,43,.16)',
    ferry: 'rgba(46,150,160,.5)',
    label: '#3B3752',
    town: '#8A8698',
    halo: '#FBFBFD',
    hub: '#17142B',
  },
};
const TONE = { violet: '#7B5CFF', lagoon: '#2EC4C6', amber: '#F0A23B' };

export default function CorridorMap({
  variant = 'night',
  lanes = LANES,
  trucks = [],
  focus,
  className = '',
  viewBox,
  labels = true,
  live = true,
  k = 1,
  towns = true,
}: {
  variant?: 'night' | 'day';
  lanes?: Lane[];
  trucks?: Truck[];
  focus?: string;
  className?: string;
  viewBox?: string;
  labels?: boolean;
  live?: boolean;
  k?: number;
  towns?: boolean;
}) {
  const P = PAL[variant];
  const id = `cm-${variant}`;
  return (
    <svg
      viewBox={viewBox || frameBox()}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label="Map of the Tanger to Al Hoceima logistics corridor in northern Morocco"
    >
      <defs>
        <pattern id={`${id}-dots`} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" fill={P.dots} />
        </pattern>
        <filter id={`${id}-glow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <rect x="-2000" y="-2000" width="6000" height="6000" fill={P.sea} />
      {C.land.map((d, i) => (
        <path key={i} d={d} fill={P.land} stroke={P.land} strokeWidth={3} strokeLinejoin="round" />
      ))}
      {C.land.map((d, i) => (
        <path key={`t${i}`} d={d} fill={`url(#${id}-dots)`} />
      ))}
      {Object.entries(C.roads).map(([kind, ps]) =>
        ps.map((d, i) => (
          <path
            key={kind + i}
            d={d}
            fill="none"
            stroke={kind === 'Ferry Route' ? P.ferry : kind === 'Major Highway' ? P.major : P.road}
            strokeWidth={kind === 'Major Highway' ? 1.6 : 1}
            strokeDasharray={kind === 'Ferry Route' ? '3 6' : undefined}
            strokeLinecap="round"
          />
        ))
      )}

      {lanes.map((l) => {
        const dim = focus && focus !== l.id;
        return (
          <g key={l.id} opacity={dim ? 0.28 : 1}>
            {variant === 'night' && (
              <path d={l.d} fill="none" stroke={TONE[l.tone]} strokeWidth={7 * k} opacity={0.35} filter={`url(#${id}-glow)`} />
            )}
            <path d={l.d} fill="none" stroke={TONE[l.tone]} strokeWidth={(variant === 'night' ? 2.4 : 3) * k} strokeLinecap="round" />
            {live && (
              <path
                d={l.d}
                fill="none"
                stroke={variant === 'night' ? '#fff' : TONE[l.tone]}
                strokeOpacity={variant === 'night' ? 0.55 : 0.9}
                strokeWidth={variant === 'night' ? 2.4 : 3}
                strokeLinecap="round"
                strokeDasharray="2 26"
                className="oc-flow"
              />
            )}
          </g>
        );
      })}

      {trucks.map((t) => {
        const lane = lanes.find((l) => l.id === t.lane);
        if (!lane) return null;
        const c = TONE[t.tone || lane.tone];
        return (
          <g key={t.id}>
            <circle r={13 * k} fill={c} opacity={0.18}>
              <animateMotion dur={`${t.dur}s`} begin={`${t.begin || 0}s`} repeatCount="indefinite" path={lane.d} />
            </circle>
            <circle r={5.5 * k} fill="#fff" stroke={c} strokeWidth={3 * k}>
              <animateMotion dur={`${t.dur}s`} begin={`${t.begin || 0}s`} repeatCount="indefinite" path={lane.d} />
            </circle>
          </g>
        );
      })}

      {labels &&
        C.places.map((p) => {
          const hub = HUBS.includes(p.n);
          const below = ['Tanger Med', 'Ceuta', 'Gibraltar', 'Al Hoceima'].includes(p.n);
          if (!hub && !towns) return null;
          return (
            <g key={p.n}>
              {hub ? (
                <>
                  <circle cx={p.x} cy={p.y} r={8 * k} fill={P.halo} />
                  <circle cx={p.x} cy={p.y} r={5 * k} fill={P.hub} />
                </>
              ) : (
                <circle cx={p.x} cy={p.y} r={2.6 * k} fill={P.town} />
              )}
              <text
                x={p.x + (below ? 0 : 13 * k)}
                y={p.y + (below ? -16 * k : 5 * k)}
                textAnchor={below ? 'middle' : 'start'}
                fontFamily="var(--font-inter), system-ui, sans-serif"
                fontSize={(hub ? 15 : 12.5) * k}
                fontWeight={hub ? 600 : 500}
                fill={hub ? P.label : P.town}
                stroke={P.halo}
                strokeWidth={4 * k}
                paintOrder="stroke"
                letterSpacing="-0.01em"
              >
                {p.n}
              </text>
            </g>
          );
        })}
    </svg>
  );
}
