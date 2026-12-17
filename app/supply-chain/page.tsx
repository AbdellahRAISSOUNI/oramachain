'use client';

import { useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import { Avatar } from '../../components/layout/Sidebar';
import CorridorMap, { LANES } from '../../components/brand/CorridorMap';

const DEPOTS = [
  { n: 'Tanger Med', x: 1245.8, y: 555.8, kind: 'Port terminal', cap: 1200, used: 744, inbound: 'Ship from Algeciras, 16:30', days: [62, 58, 66, 61, 64, 70, 62] },
  { n: 'Tangier', x: 1091.7, y: 631.3, kind: 'Depot', cap: 640, used: 410, inbound: '2 trucks, 14:20', days: [70, 66, 61, 64, 60, 62, 64] },
  { n: 'Tétouan', x: 1314.7, y: 751.4, kind: 'Depot', cap: 520, used: 374, inbound: 'MED-31, 14:45', days: [58, 63, 67, 70, 69, 71, 72] },
  { n: 'Chefchaouen', x: 1365.7, y: 1009.4, kind: 'Depot', cap: 300, used: 273, inbound: '60 pallets, tomorrow 07:00', days: [71, 74, 79, 83, 86, 88, 91] },
  { n: 'Al Hoceima', x: 2057.0, y: 961.6, kind: 'Depot', cap: 420, used: 202, inbound: 'TTN-23, 17:47', days: [55, 52, 49, 51, 47, 46, 48] },
  { n: 'Larache', x: 907.8, y: 995.6, kind: 'Depot', cap: 260, used: 151, inbound: 'LAR-12, 15:30', days: [52, 55, 57, 60, 58, 56, 58] },
];

const pct = (d: (typeof DEPOTS)[number]) => Math.round((d.used / d.cap) * 100);

function Ring({ x, y, v, on }: { x: number; y: number; v: number; on: boolean }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const hot = v > 85;
  return (
    <g>
      <circle cx={x} cy={y} r={r + 9} fill="#FBFBFD" opacity={0.92} />
      <circle cx={x} cy={y} r={r} fill="none" stroke="rgba(23,20,43,.1)" strokeWidth={6} />
      <circle
        cx={x}
        cy={y}
        r={r}
        fill="none"
        stroke={hot ? '#F0A23B' : '#6B46F5'}
        strokeWidth={6}
        strokeLinecap="round"
        strokeDasharray={`${(v / 100) * c} ${c}`}
        transform={`rotate(-90 ${x} ${y})`}
      />
      {on && <circle cx={x} cy={y} r={r + 13} fill="none" stroke="#17142B" strokeWidth={2} />}
      <text x={x} y={y + 5.5} textAnchor="middle" fontSize={15} fontWeight={700} fill="#17142B" fontFamily="var(--font-inter), system-ui, sans-serif">
        {v}
      </text>
    </g>
  );
}

const WEEK = ['Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed'];

export default function Network() {
  const [sel, setSel] = useState('Chefchaouen');
  const d = DEPOTS.find((x) => x.n === sel)!;
  const v = pct(d);
  const hot = v > 85;

  return (
    <AppLayout>
      <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="order-last ml-auto md:hidden"><Avatar size={34} /></span>
          <h1 className="font-tight text-[28px] font-semibold tracking-[-0.03em] md:text-[22px]">Depots</h1>
          <span className="hidden text-[13px] text-ink-400 md:inline">6 sites, 2,154 of 3,340 pallet places in use</span>
        </div>
      </header>

      <div className="mt-4 grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section className="relative -mx-4 overflow-hidden bg-[#E9EDF4] md:mx-0 md:min-h-[560px] md:rounded-[16px] md:shadow-[0_0_0_1px_rgba(23,20,43,.08)]">
          <div className="h-[300px] md:absolute md:inset-0 md:h-auto">
            <CorridorMap variant="day" lanes={LANES.map((l) => ({ ...l, tone: 'violet' as const }))} live={false} viewBox="850 450 820 760" k={1.25} towns={false} dots={false} labels className="h-full w-full">
              {DEPOTS.map((x) => (
                <g key={x.n} onClick={() => setSel(x.n)} className="cursor-pointer" role="button" aria-label={`${x.n}, ${pct(x)}% full`}>
                  <Ring x={x.x} y={x.y} v={pct(x)} on={x.n === sel} />
                </g>
              ))}
            </CorridorMap>
          </div>
          <p className="absolute bottom-3 left-4 rounded-full bg-white/90 px-3 py-1 text-[12.5px] text-ink-600 shadow-[0_0_0_1px_rgba(23,20,43,.06)]">
            Rings show how full each site is, in percent
          </p>
        </section>

        <div className="space-y-5">
          <article className="rounded-[16px] bg-white p-5 shadow-[0_0_0_1px_rgba(23,20,43,.07)]">
            <p className="text-[12.5px] text-ink-400">{d.kind}</p>
            <div className="flex items-baseline justify-between">
              <h2 className="font-tight text-[24px] font-semibold tracking-[-0.025em]">{d.n}</h2>
              <p className={`oc-num font-tight text-[24px] font-semibold ${hot ? 'text-amber' : ''}`}>{v}%</p>
            </div>
            <p className="oc-num text-[13px] text-ink-600">{d.used} of {d.cap} pallet places</p>

            <div className="mt-4">
              <p className="text-[12.5px] text-ink-400">Last 7 days</p>
              <div className="mt-2 flex h-[84px] items-end gap-1.5">
                {d.days.map((h, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1">
                    <div className={`w-full rounded-[4px] ${h > 85 ? 'bg-amber-400' : i === 6 ? 'bg-violet' : 'bg-violet/25'}`} style={{ height: `${(h / 100) * 64}px` }} />
                    <span className="text-[11.5px] text-ink-400">{WEEK[i]}</span>
                  </div>
                ))}
              </div>
            </div>

            <dl className="mt-4 space-y-2 border-t border-ink/[0.07] pt-4 text-[13px]">
              <div className="flex gap-3"><dt className="w-16 shrink-0 text-ink-400">Inbound</dt><dd className="font-medium">{d.inbound}</dd></div>
            </dl>

            {hot && (
              <div className="mt-4 rounded-[12px] bg-amber-50 p-3.5">
                <p className="text-[13.5px] font-semibold">Full by tomorrow morning</p>
                <p className="mt-0.5 text-[13px] leading-snug text-ink-600">Move 40 pallets to Tétouan tonight, which has room for 146.</p>
                <button className="mt-2.5 h-8 rounded-[8px] bg-ink px-3 text-[13px] font-semibold text-white hover:bg-ink-600">Plan the transfer</button>
              </div>
            )}
          </article>

          <section>
            <h2 className="px-1 text-[13px] font-semibold text-ink-600">All sites</h2>
            <ul className="mt-1.5 divide-y divide-ink/[0.06] overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(23,20,43,.07)]">
              {[...DEPOTS].sort((a, b) => pct(b) - pct(a)).map((x) => {
                const p = pct(x);
                return (
                  <li key={x.n}>
                    <button onClick={() => setSel(x.n)} className={`flex w-full items-center gap-3 px-4 py-2.5 text-left ${x.n === sel ? 'bg-violet-50' : 'hover:bg-page'}`}>
                      <span className="w-[100px] truncate text-[13.5px] font-medium">{x.n}</span>
                      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/[0.07]">
                        <span className={`block h-full rounded-full ${p > 85 ? 'bg-amber-400' : 'bg-violet'}`} style={{ width: `${p}%` }} />
                      </span>
                      <span className={`oc-num w-9 text-right text-[13px] ${p > 85 ? 'font-semibold text-amber' : 'text-ink-600'}`}>{p}%</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </AppLayout>
  );
}
