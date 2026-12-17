'use client';

import type React from 'react';
import { useId } from 'react';
import corridor from './corridor.json';

/*
  The northern Morocco corridor, drawn from Natural Earth (public domain) data.
  One map for the whole brand: night on the website, day inside the app.
*/

type Pt = [number, number];
export type Lane = { id: string; d: string; tone: 'violet' | 'lagoon' | 'amber'; label?: string };
export type Truck = { id: string; lane: string; dur: number; begin?: number; tone?: Lane['tone']; at?: number };

const C = corridor as unknown as {
  w: number;
  h: number;
  land: string[];
  roads: Record<string, string[]>;
  places: { n: string; x: number; y: number; minor?: boolean }[];
  routes: Record<string, Pt[]>;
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

// A smooth path along a real road (Natural Earth road network, plus the N16 coast road traced along the coastline)
export function smooth(pts: Pt[]): string {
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
export const roadPts = (id: string): Pt[] => C.routes[id];
export const road = (...ids: string[]): string => smooth(ids.flatMap((id, i) => (i ? C.routes[id].slice(1) : C.routes[id])));

// The lanes OramaChain watches, following the real roads between the hubs
export const LANES: Lane[] = [
  { id: 'med-tng', tone: 'violet', d: road('med-tng') },
  { id: 'med-tet', tone: 'lagoon', d: road('med-tet') },
  { id: 'tng-lar', tone: 'violet', d: road('tng-lar') },
  { id: 'tet-chf', tone: 'lagoon', d: road('tet-chf') },
  { id: 'tet-alh', tone: 'amber', d: road('tet-alh') },
  { id: 'chf-alh', tone: 'violet', d: road('chf-alh') },
];

export const TONES = { violet: '#7B5CFF', lagoon: '#2EC4C6', amber: '#F0A23B' };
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
  dots = true,
  svgRef,
  children,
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
  dots?: boolean;
  svgRef?: React.Ref<SVGSVGElement>;
  children?: React.ReactNode;
}) {
  const P = PAL[variant];
  const id = `cm-${variant}-${useId().replace(/:/g, '')}`;
  const vb = (viewBox || frameBox()).split(/[\s,]+/).map(Number);
  return (
    <svg
      ref={svgRef}
      viewBox={viewBox || frameBox()}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      style={{ background: P.sea }}
      role="img"
      aria-label="Map of the Tanger to Al Hoceima logistics corridor in northern Morocco"
    >
      <defs>
        <pattern id={`${id}-dots`} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" fill={P.dots} />
        </pattern>
        <clipPath id={`${id}-vb`}>
          <rect x={vb[0] - vb[2] * 0.15} y={vb[1] - vb[3] * 0.15} width={vb[2] * 1.3} height={vb[3] * 1.3} />
        </clipPath>
        <filter id={`${id}-glow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <g clipPath={`url(#${id}-vb)`}>
        {C.land.map((d, i) => (
          <path key={i} d={d} fill={P.land} stroke={P.land} strokeWidth={3} strokeLinejoin="round" />
        ))}
      </g>
      {/* Dot texture, kept to the visible area so large crops stay cheap to paint */}
      {dots && (
      <g clipPath={`url(#${id}-vb)`}>
        {C.land.map((d, i) => (
          <path key={`t${i}`} d={d} fill={`url(#${id}-dots)`} />
        ))}
      </g>
      )}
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
              {t.at != null ? <animateMotion dur="1s" keyPoints={`${t.at};${t.at}`} keyTimes="0;1" calcMode="linear" fill="freeze" path={lane.d} /> : <animateMotion dur={`${t.dur}s`} begin={`${t.begin || 0}s`} repeatCount="indefinite" path={lane.d} />}
            </circle>
            <circle r={5.5 * k} fill="#fff" stroke={c} strokeWidth={3 * k}>
              {t.at != null ? <animateMotion dur="1s" keyPoints={`${t.at};${t.at}`} keyTimes="0;1" calcMode="linear" fill="freeze" path={lane.d} /> : <animateMotion dur={`${t.dur}s`} begin={`${t.begin || 0}s`} repeatCount="indefinite" path={lane.d} />}
            </circle>
          </g>
        );
      })}

      {children}

      {labels &&
        C.places.filter((p) => !p.minor).map((p) => {
          const hub = HUBS.includes(p.n);
          const below = ['Tanger Med', 'Gibraltar', 'Al Hoceima'].includes(p.n);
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
