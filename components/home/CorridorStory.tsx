'use client';

import type React from 'react';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion';
import CorridorMap, { LANES, HUBS, road, TONES } from '../brand/CorridorMap';
import corridor from '../brand/corridor.json';

/*
  The landing page is one afternoon on the corridor, told on the real roads.
  Scrolling moves the camera and the trucks; nothing plays on its own except the live network in the first frame.
*/

type P = { n: string; x: number; y: number; minor?: boolean };
const PLACES = (corridor as unknown as { places: P[] }).places;
const at = (n: string) => PLACES.find((p) => p.n === n)!;

const COAST = road('tet-alh');
const INLAND = road('tet-chf', 'chf-alh');
const OUED = at('Oued Laou');
const T_OUED = 0.188; // where the Oued Laou checkpoint sits on the coast road

// Camera keyframes: progress, centre x, centre y, width and height that must stay in view
const CAM: [number, number, number, number, number][] = [
  [0, 1311, 800, 1613, 760],
  [0.08, 1311, 800, 1613, 760],
  [0.2, 1400, 760, 760, 420],
  [0.33, OUED.x, OUED.y, 470, 270],
  [0.55, OUED.x, OUED.y, 430, 250],
  [0.66, 1640, 880, 1260, 560],
  [0.85, 1640, 880, 1260, 560],
  [0.95, 1311, 800, 1613, 760],
  [1, 1311, 800, 1613, 760],
];
// On a phone the inland road needs a wider, more central frame to fit both towns
const CAM_PHONE = CAM.map((k) => (k[0] === 0.66 || k[0] === 0.85 ? [k[0], 1680, 960, 1860, 560] : k)) as typeof CAM;

// The clock in the corner, in minutes since midnight
const CLOCK: [number, number][] = [
  [0.1, 12 * 60 + 40],
  [0.31, 13 * 60 + 23],
  [0.45, 13 * 60 + 23],
  [0.49, 13 * 60 + 24],
  [0.58, 13 * 60 + 24],
  [0.64, 14 * 60 + 10],
  [1, 14 * 60 + 10],
];

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

function keyed<T extends number[]>(keys: T[], p: number, smooth = true): number[] {
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (p <= b[0]) {
      const t = b[0] === a[0] ? 1 : clamp((p - a[0]) / (b[0] - a[0]));
      const e = smooth ? ease(t) : t;
      return a.slice(1).map((v, j) => v + (b[j + 1] - v) * e);
    }
  }
  return keys[keys.length - 1].slice(1);
}

const STEPS = [
  {
    from: 0.1,
    to: 0.3,
    title: 'TTN-23 leaves Tétouan on the coast road.',
    body: 'Eighteen pallets of citrus for Maroc Agrumes in Al Hoceima, due at 17:05.',
  },
  {
    from: 0.33,
    to: 0.45,
    title: 'Customs holds it at Oued Laou.',
    body: 'OramaChain sees the stop within a minute and moves the arrival to 17:47, 42 minutes late.',
  },
  {
    from: 0.47,
    to: 0.57,
    title: 'Maroc Agrumes hears it first.',
    body: 'The new time reaches the client at 13:24, before anyone has to pick up the phone.',
  },
  {
    from: 0.61,
    to: 0.84,
    title: 'TTN-26 takes the inland road instead.',
    body: 'It hasn’t left Tétouan yet. Through Chefchaouen it drives 230 km instead of 160, and still arrives 25 minutes sooner than the queue.',
  },
];

function useFade(p: MotionValue<number>, a: number, b: number) {
  const opacity = useTransform(p, [a - 0.03, a, b, b + 0.03], [0, 1, 1, 0]);
  const y = useTransform(p, [a - 0.03, a, b, b + 0.03], [18, 0, 0, -18]);
  return { opacity, y };
}

function Step({ p, s }: { p: MotionValue<number>; s: (typeof STEPS)[number] }) {
  const st = useFade(p, s.from, s.to);
  return (
    <motion.div style={st} className="absolute inset-x-0 top-0 md:bottom-0 md:top-auto">
      <h2 className="font-tight text-[26px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[44px] md:leading-[1.04] md:tracking-[-0.035em]">
        {s.title}
      </h2>
      <p className="mt-3 max-w-[440px] text-[15.5px] leading-[1.55] text-white/70 md:mt-4 md:text-[18px]">{s.body}</p>
    </motion.div>
  );
}

const fleet = [
  { lane: 'med-tng', dur: 14, begin: 0 },
  { lane: 'tng-lar', dur: 20, begin: -7 },
  { lane: 'med-tet', dur: 12, begin: -3 },
  { lane: 'tet-chf', dur: 13, begin: -9 },
  { lane: 'chf-alh', dur: 26, begin: -14 },
  { lane: 'tet-alh', dur: 24, begin: -5 },
  { lane: 'chf-alh', dur: 26, begin: -2 },
];

export default function CorridorStory() {
  const section = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const coastRef = useRef<SVGPathElement>(null);
  const inlandRef = useRef<SVGPathElement>(null);
  const refs = useRef<Record<string, SVGElement | HTMLElement | null>>({});
  const set = (k: string) => (el: SVGElement | HTMLElement | null) => {
    refs.current[k] = el;
  };
  const size = useRef({ w: 1440, h: 900 });

  const { scrollYProgress: p } = useScroll({ target: section as unknown as React.RefObject<HTMLElement>, offset: ['start start', 'end end'] });

  const draw = (v: number) => {
    const el = svg.current;
    const coast = coastRef.current;
    const inland = inlandRef.current;
    if (!el || !coast || !inland) return;
    const { w, h } = size.current;
    const wide = w >= 768;
    const aspect = w / h;

    // Camera
    const [cx, cy, sw, sh] = keyed(wide ? CAM : CAM_PHONE, v);
    let vw: number, vh: number;
    if (wide) {
      vw = Math.max(sw * 1.35, sh * aspect);
      vh = vw / aspect;
    } else {
      vh = Math.max(sh * 1.35, sw * 1.05);
      vw = vh * aspect;
    }
    const fx = wide ? 0.63 : 0.5;
    const fy = wide ? 0.5 : 0.34;
    el.setAttribute('viewBox', `${(cx - vw * fx).toFixed(1)} ${(cy - vh * fy).toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`);
    const s = vw / w; // map units per screen pixel

    // The live network: bright in the first and last frames, quiet during the story
    const net = 1 - 0.82 * span(v, 0.06, 0.15) + 0.82 * span(v, 0.86, 0.94);
    refs.current.net?.setAttribute('opacity', net.toFixed(3));
    const story = span(v, 0.07, 0.12) * (1 - span(v, 0.9, 0.96));
    refs.current.story?.setAttribute('opacity', story.toFixed(3));

    // TTN-23 along the coast road
    const t = T_OUED * ease(span(v, 0.11, 0.31));
    const L = coast.getTotalLength();
    // Dash in map units, so the drawn line ends exactly under the truck
    coast.style.strokeDasharray = `${t * L} ${L}`;
    coast.style.strokeWidth = String(4 * s);
    const a = coast.getPointAtLength(t * L);
    refs.current.ttn23?.setAttribute('transform', `translate(${a.x} ${a.y}) scale(${s})`);

    // The checkpoint
    const held = span(v, 0.3, 0.33) * (1 - span(v, 0.86, 0.9));
    refs.current.check?.setAttribute('opacity', held.toFixed(3));
    refs.current.check?.setAttribute('transform', `translate(${OUED.x} ${OUED.y}) scale(${s})`);

    // TTN-26 inland through Chefchaouen
    const r = ease(span(v, 0.62, 0.8));
    const IL = inland.getTotalLength();
    inland.style.strokeDasharray = `${r * IL} ${IL}`;
    inland.style.strokeWidth = String(4 * s);
    refs.current.inlandWrap?.setAttribute('opacity', span(v, 0.6, 0.63).toFixed(3));
    const b = inland.getPointAtLength(ease(span(v, 0.64, 0.84)) * IL);
    refs.current.ttn26?.setAttribute('transform', `translate(${b.x} ${b.y}) scale(${s})`);
    refs.current.ttn26?.setAttribute('opacity', span(v, 0.62, 0.65).toFixed(3));

    // Place names stay the same size on screen while the camera moves
    const x0 = cx - vw * fx;
    for (const q of PLACES) {
      const g = refs.current[`pl-${q.n}`];
      if (!g) continue;
      g.setAttribute('transform', `translate(${q.x} ${q.y}) scale(${s})`);
      const sx = (q.x - x0) / s;
      g.setAttribute('opacity', wide && sx < Math.min(640, w * 0.45) ? '0' : '1');
    }

    // Clock
    const c = refs.current.clock;
    if (c) {
      const m = Math.round(keyed(CLOCK, v, false)[0]);
      c.textContent = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    }
  };

  useMotionValueEvent(p, 'change', draw);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const measure = () => {
      size.current = { w: el.clientWidth || 1440, h: el.clientHeight || 900 };
      draw(p.get());
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hero = useFade(p, -1, 0.05);
  const clock = useFade(p, 0.1, 0.86);
  const panel = useFade(p, 0.33, 0.57);
  const sent = useTransform(p, [0.47, 0.5], [0, 1]);
  const compare = useFade(p, 0.64, 0.84);
  const end = useFade(p, 0.92, 2);
  const late = useTransform(p, [0.3, 0.33], [0, 1]);

  const labelled = PLACES.filter((q) => !q.minor || q.n === 'Oued Laou' || q.n === 'Jebha');

  return (
    <section ref={section} data-header="dark" className="relative h-[560vh] bg-[#110D27] text-white" aria-label="An afternoon on the corridor">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <CorridorMap svgRef={svg} variant="night" lanes={[]} labels={false} className="absolute inset-0 h-full w-full">
          {/* The whole network, live */}
          <g ref={set('net')}>
            {LANES.map((l) => (
              <g key={l.id}>
                <path d={l.d} fill="none" stroke={TONES[l.tone]} strokeWidth={8} opacity={0.3} filter="url(#cm-night-glow)" vectorEffect="non-scaling-stroke" />
                <path d={l.d} fill="none" stroke={TONES[l.tone]} strokeWidth={2.2} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </g>
            ))}
            {fleet.map((f, i) => {
              const l = LANES.find((x) => x.id === f.lane)!;
              return (
                <g key={i}>
                  <circle r={11} fill={TONES[l.tone]} opacity={0.2}>
                    <animateMotion dur={`${f.dur}s`} begin={`${f.begin}s`} repeatCount="indefinite" path={l.d} />
                  </circle>
                  <circle r={4.6} fill="#fff" stroke={TONES[l.tone]} strokeWidth={2.6}>
                    <animateMotion dur={`${f.dur}s`} begin={`${f.begin}s`} repeatCount="indefinite" path={l.d} />
                  </circle>
                </g>
              );
            })}
          </g>

          {/* The story */}
          <g ref={set('story')} opacity={0}>
            <path d={COAST} fill="none" stroke={TONES.amber} strokeOpacity={0.4} strokeWidth={1.6} strokeDasharray="1 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <path d={COAST} strokeDasharray="0 100000" ref={coastRef} fill="none" stroke={TONES.amber} strokeWidth={4} strokeLinecap="round" />

            <g ref={set('inlandWrap')} opacity={0}>
              <path d={INLAND} fill="none" stroke={TONES.lagoon} strokeWidth={10} opacity={0.3} filter="url(#cm-night-glow)" vectorEffect="non-scaling-stroke" />
              <path d={INLAND} strokeDasharray="0 100000" ref={inlandRef} fill="none" stroke={TONES.lagoon} strokeWidth={4} strokeLinecap="round" />
            </g>

            <g ref={set('check')} opacity={0}>
              <circle r={26} fill={TONES.amber} opacity={0.14} className="oc-pulse" />
              <circle r={14} fill="none" stroke={TONES.amber} strokeWidth={1.5} opacity={0.6} />
            </g>

            <g ref={set('ttn26')} opacity={0}>
              <circle r={15} fill={TONES.lagoon} opacity={0.22} />
              <circle r={7} fill="#fff" stroke={TONES.lagoon} strokeWidth={3.5} />
            </g>
            <g ref={set('ttn23')}>
              <circle r={15} fill={TONES.amber} opacity={0.22} />
              <circle r={7} fill="#fff" stroke={TONES.amber} strokeWidth={3.5} />
            </g>
          </g>

          {/* Place names */}
          {labelled.map((q) => {
            const hub = HUBS.includes(q.n);
            const above = ['Tanger Med', 'Gibraltar', 'Al Hoceima', 'Jebha'].includes(q.n);
            return (
              <g key={q.n} ref={set(`pl-${q.n}`)}>
                {hub ? (
                  <>
                    <circle r={7} fill="#1E1843" />
                    <circle r={4.4} fill="#F4F2FF" />
                  </>
                ) : (
                  <circle r={2.6} fill="rgba(225,221,248,.5)" />
                )}
                <text
                  x={above ? 0 : 11}
                  y={above ? -13 : 4.5}
                  textAnchor={above ? 'middle' : 'start'}
                  fontFamily="var(--font-inter), system-ui, sans-serif"
                  fontSize={hub ? 14 : 12}
                  fontWeight={hub ? 600 : 500}
                  fill={hub ? 'rgba(244,242,255,.9)' : 'rgba(225,221,248,.55)'}
                  stroke="#1E1843"
                  strokeWidth={3.5}
                  paintOrder="stroke"
                >
                  {q.n}
                </text>
              </g>
            );
          })}
        </CorridorMap>

        <div className="pointer-events-none relative mx-auto h-full max-w-[1280px] px-5 md:px-8">
          {/* Opening frame */}
          <motion.div
            style={hero}
            className="pointer-events-auto absolute inset-x-3 bottom-3 rounded-[22px] bg-[#16112F]/95 p-6 ring-1 ring-white/10 md:inset-x-auto md:bottom-[12vh] md:left-8 md:max-w-[580px] md:rounded-none md:bg-transparent md:p-0 md:ring-0"
          >
            <h1 className="font-tight text-[34px] font-semibold leading-[1.03] tracking-[-0.035em] md:text-[68px] md:leading-[0.98] md:tracking-[-0.045em]">
              Every truck from Tanger Med to Al Hoceima, on one map.
            </h1>
            <p className="mt-4 max-w-[480px] text-[16px] leading-[1.55] text-white/70 md:mt-6 md:text-[19px]">
              OramaChain follows your fleet on the real roads of the north and tells your team what to change before a delivery runs late.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8">
              <Link
                href="/dashboard"
                className="rounded-full bg-white px-5 py-3 text-[15px] font-semibold tracking-[-0.01em] text-ink-900 transition hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon-400"
              >
                Open the live corridor
              </Link>
              <Link href="/contact" className="rounded-full px-5 py-3 text-[15px] font-medium text-white ring-1 ring-white/20 transition hover:bg-white/[.06]">
                Book a demo
              </Link>
            </div>
            <p className="mt-8 hidden text-[14px] text-white/50 md:block">Scroll to follow one truck through an afternoon.</p>
          </motion.div>

          {/* The clock and the story */}
          <motion.div
            style={{ opacity: clock.opacity }}
            className="absolute inset-x-3 bottom-3 rounded-[22px] bg-[#16112F]/95 p-6 ring-1 ring-white/10 md:inset-x-auto md:bottom-[12vh] md:left-8 md:h-[300px] md:w-[460px] md:rounded-none md:bg-transparent md:p-0 md:ring-0"
          >
            <p
              className="oc-num font-tight text-[15px] font-semibold tracking-[-0.01em] text-white/60 md:absolute md:-top-[124px] md:text-[96px] md:leading-none md:tracking-[-0.05em] md:text-white"
            >
              <span ref={set('clock')}>12:40</span>
            </p>
            <div className="relative mt-2 h-[170px] md:mt-0 md:h-full">
              {STEPS.map((s) => (
                <Step key={s.title} p={p} s={s} />
              ))}
            </div>
          </motion.div>

          {/* What the operations team sees */}
          <motion.aside
            style={panel}
            className="absolute right-8 top-1/2 hidden w-[320px] -translate-y-1/2 rounded-[18px] bg-[#1B1638]/95 p-5 text-[14px] shadow-[0_30px_80px_-20px_rgba(0,0,0,.6)] ring-1 ring-white/10 backdrop-blur md:block"
          >
            <div className="flex items-center justify-between">
              <p className="font-tight text-[20px] font-semibold tracking-[-0.02em]">TTN-23</p>
              <motion.span style={{ opacity: late }} className="rounded-full bg-amber-400/15 px-2.5 py-1 text-[12.5px] font-semibold text-amber-400">
                42 min late
              </motion.span>
            </div>
            <p className="mt-0.5 text-white/55">Tétouan to Al Hoceima, coast road</p>
            <ol className="mt-5 space-y-4">
              {[
                ['Tétouan depot', '12:40', 'Left on time', 'done'],
                ['Oued Laou checkpoint', '13:23', 'Held for inspection', 'now'],
                ['Al Hoceima', '17:47', 'Booked for 17:05', 'next'],
              ].map(([n, tm, sub, st]) => (
                <li key={n} className="flex gap-3">
                  <span
                    className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${st === 'done' ? 'bg-white/35' : st === 'now' ? 'bg-amber-400 ring-4 ring-amber-400/20' : 'ring-2 ring-inset ring-white/35'}`}
                  />
                  <div className="flex-1">
                    <div className="flex justify-between gap-3">
                      <span className="font-medium">{n}</span>
                      <span className={`oc-num ${st === 'next' ? 'font-semibold text-amber-400' : 'text-white/70'}`}>{tm}</span>
                    </div>
                    <p className="text-[13px] text-white/50">{sub}</p>
                  </div>
                </li>
              ))}
            </ol>
            <motion.div style={{ opacity: sent }} className="mt-5 flex items-center gap-3 rounded-xl bg-white/[.06] px-3.5 py-3">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-lagoon-400 text-[#110D27]">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="m3.5 8.5 3 3 6-7" />
                </svg>
              </span>
              <div className="flex-1">
                <p className="font-medium">Maroc Agrumes told</p>
                <p className="text-[12.5px] text-white/55">New arrival 17:47, sent at 13:24</p>
              </div>
            </motion.div>
          </motion.aside>

          {/* The two roads */}
          <motion.aside
            style={compare}
            className="absolute right-8 top-[18vh] hidden w-[320px] rounded-[18px] bg-[#1B1638]/95 p-5 text-[14px] shadow-[0_30px_80px_-20px_rgba(0,0,0,.6)] ring-1 ring-white/10 backdrop-blur md:block"
          >
            <p className="font-tight text-[17px] font-semibold tracking-[-0.015em]">TTN-26 to Al Hoceima</p>
            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3">
                <span className="mt-2 h-[3px] w-5 shrink-0 rounded-full bg-amber-400/70" />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <span className="text-white/60">Coast road, with the queue</span>
                    <span className="oc-num text-white/45 line-through decoration-white/40">5 h 00</span>
                  </div>
                  <p className="text-[12.5px] text-white/40">160 km, 70 min held at Oued Laou</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-2 h-[3px] w-5 shrink-0 rounded-full bg-lagoon-400" />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <span className="font-medium">Inland through Chefchaouen</span>
                    <span className="oc-num font-semibold text-lagoon-400">4 h 35</span>
                  </div>
                  <p className="text-[12.5px] text-white/50">230 km on the N2, no checkpoint</p>
                </div>
              </div>
            </div>
            <p className="mt-4 border-t border-white/10 pt-3 text-[13px] text-white/60">Driver Hamza Ouazzani accepted the new route at 14:10.</p>
          </motion.aside>

          {/* Last frame */}
          <motion.div
            style={end}
            className="pointer-events-auto absolute inset-x-3 bottom-3 rounded-[22px] bg-[#16112F]/95 p-6 ring-1 ring-white/10 md:inset-x-auto md:bottom-[12vh] md:left-8 md:max-w-[560px] md:rounded-none md:bg-transparent md:p-0 md:ring-0"
          >
            <h2 className="font-tight text-[32px] font-semibold leading-[1.04] tracking-[-0.035em] md:text-[60px] md:leading-[0.99] md:tracking-[-0.045em]">
              That was one truck. OramaChain is watching all 42.
            </h2>
            <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
              <Link href="/dashboard" className="rounded-full bg-white px-5 py-3 text-[15px] font-semibold text-ink-900 transition hover:bg-white/90">
                Open the live corridor
              </Link>
              <Link href="/contact" className="rounded-full px-5 py-3 text-[15px] font-medium text-white ring-1 ring-white/20 transition hover:bg-white/[.06]">
                Book a demo
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
