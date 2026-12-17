'use client';

import { useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import { Icon } from '../../components/layout/Sidebar';
import CorridorMap, { FRAME } from '../../components/brand/CorridorMap';

const TRUCKS = [
  { id: 'TNG-45', lane: 'med-tng', dur: 16 },
  { id: 'TNG-51', lane: 'med-tng', dur: 16, begin: -9 },
  { id: 'TTN-23', lane: 'tet-alh', dur: 30, begin: -12, tone: 'amber' as const },
  { id: 'CHF-08', lane: 'chf-alh', dur: 26, begin: -6 },
  { id: 'MED-31', lane: 'med-tet', dur: 14, begin: -3 },
  { id: 'LAR-12', lane: 'tng-lar', dur: 18, begin: -7 },
  { id: 'TET-02', lane: 'tet-chf', dur: 12, begin: -4 },
];

const STATS = [
  { label: 'On time today', value: '92%', note: '3 points better', tone: 'text-lagoon' },
  { label: 'Trucks on the road', value: '24', note: 'Of 42 trucks', tone: 'text-ink-400' },
  { label: 'Average transit', value: '12.4 h', note: 'Port to last drop', tone: 'text-ink-400' },
  { label: 'Cost per km', value: '12.7 MAD', note: 'Fuel, tolls, driver', tone: 'text-ink-400' },
];

const ASKS = [
  {
    id: 'TTN-23',
    tone: 'amber',
    title: 'TTN-23 is held at a checkpoint',
    body: 'Tétouan to Al Hoceima, now 42 minutes late for the 17:05 drop.',
    action: 'Notify client',
    time: '42 min ago',
  },
  {
    id: 'TNG-45',
    tone: 'violet',
    title: 'Shorter route for TNG-45',
    body: 'Through the port ring road. Saves 18.7 km and about 14 minutes.',
    action: 'Apply route',
    time: '10 min ago',
  },
  {
    id: 'CHF',
    tone: 'lagoon',
    title: 'Chefchaouen depot is at 91%',
    body: 'Move 40 pallets to Tétouan before tomorrow’s inbound.',
    action: 'Plan transfer',
    time: '1 h ago',
  },
];

const LANES = [
  { from: 'Tanger Med', to: 'Tangier', trucks: 6, onTime: 97, next: '14:20', tone: '#7B5CFF' },
  { from: 'Tanger Med', to: 'Tétouan', trucks: 5, onTime: 94, next: '14:45', tone: '#2EC4C6' },
  { from: 'Tangier', to: 'Larache', trucks: 4, onTime: 95, next: '15:30', tone: '#7B5CFF' },
  { from: 'Tétouan', to: 'Chefchaouen', trucks: 2, onTime: 100, next: '16:10', tone: '#2EC4C6' },
  { from: 'Tétouan', to: 'Al Hoceima', trucks: 4, onTime: 78, next: '17:05', late: '42 min late', tone: '#F0A23B' },
  { from: 'Chefchaouen', to: 'Al Hoceima', trucks: 3, onTime: 91, next: '18:40', tone: '#7B5CFF' },
];

const ACTIVITY = [
  { time: '13:58', text: 'MED-31 left Tanger Med with 18 pallets for Tétouan' },
  { time: '13:41', text: 'Atlas Packaging confirmed Thursday’s order' },
  { time: '13:20', text: 'LAR-12 delivered to Larache, 6 minutes early' },
  { time: '12:55', text: 'Route plan for tomorrow sent to 14 drivers' },
];

const dot: Record<string, string> = { amber: 'bg-amber-400', violet: 'bg-violet', lagoon: 'bg-lagoon-400' };
const btn: Record<string, string> = {
  amber: 'bg-ink text-white hover:bg-ink-600',
  violet: 'bg-violet text-white hover:bg-violet-600',
  lagoon: 'bg-white text-ink shadow-[0_0_0_1px_rgba(23,20,43,.12)] hover:bg-page',
};

function Segmented() {
  const opts = ['Today', '7 days', '30 days'];
  const [v, setV] = useState('Today');
  return (
    <div role="tablist" aria-label="Period" className="flex rounded-[10px] bg-ink/[0.055] p-0.5">
      {opts.map((o) => (
        <button
          key={o}
          role="tab"
          aria-selected={v === o}
          onClick={() => setV(o)}
          className={`h-8 rounded-[8px] px-3.5 text-[13px] font-medium transition ${
            v === o ? 'bg-white text-ink shadow-[0_1px_2px_rgba(23,20,43,.1)]' : 'text-ink-600 hover:text-ink'
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const [done, setDone] = useState<string[]>([]);
  const vb = `${FRAME.x + 60} ${FRAME.y - 10} 1600 1220`;
  const vbPhone = '780 360 1480 1170';

  return (
    <AppLayout>
      {/* Header */}
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[13px] font-medium text-ink-400">Tuesday, 17 December, updated 14:05</p>
          <h1 className="mt-1 font-tight text-[32px] font-semibold leading-tight tracking-[-0.03em] md:text-[30px]">
            Northern corridor
          </h1>
        </div>
        <div className="hidden items-center gap-2.5 md:flex">
          <Segmented />
          <button className="flex h-9 items-center gap-2 rounded-[10px] bg-white px-3.5 text-[13px] font-medium shadow-[0_0_0_1px_rgba(23,20,43,.1),0_1px_2px_rgba(23,20,43,.05)] hover:bg-page">
            <Icon name="doc" className="h-4 w-4 text-ink-400" />
            Export report
          </button>
        </div>
      </header>

      {/* Stat strip */}
      <section
        aria-label="Today in numbers"
        className="-mx-4 mt-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 md:hidden"
      >
        {STATS.map((s) => (
          <div
            key={s.label}
            className="min-w-[164px] snap-start rounded-[14px] bg-white px-4 py-3 shadow-[0_0_0_1px_rgba(23,20,43,.06)]"
          >
            <p className="text-[13px] font-medium text-ink-400">{s.label}</p>
            <p className="oc-num mt-1 font-tight text-[22px] font-semibold tracking-[-0.02em]">{s.value}</p>
            <p className={`mt-0.5 text-[12.5px] ${s.tone}`}>{s.note}</p>
          </div>
        ))}
      </section>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_368px]">
        {/* Map */}
        <section className="relative overflow-hidden rounded-[22px] bg-[#E9EDF4] shadow-[0_0_0_1px_rgba(23,20,43,.07),0_10px_30px_-14px_rgba(23,20,43,.18)]">
          <div className="relative h-[300px] md:h-[560px]">
            <CorridorMap variant="day" trucks={TRUCKS} viewBox={vb} k={1.6} className="hidden h-full w-full md:block" />
            <CorridorMap variant="day" trucks={TRUCKS} viewBox={vbPhone} k={2.4} towns={false} className="h-full w-full md:hidden" />
          </div>

          <div className="absolute left-3 top-3 flex items-center gap-2 md:left-4 md:top-4">
            <span className="flex items-center gap-2 rounded-full bg-white/90 py-1.5 pl-2.5 pr-3 text-[12.5px] font-medium shadow-[0_0_0_1px_rgba(23,20,43,.06),0_2px_8px_rgba(23,20,43,.08)] backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lagoon-400 opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-lagoon" />
              </span>
              Live, 24 trucks on the road
            </span>
          </div>
          <div className="absolute right-4 top-4 hidden flex-col gap-1.5 rounded-[12px] bg-white/90 px-3 py-2.5 text-[12.5px] text-ink-600 shadow-[0_0_0_1px_rgba(23,20,43,.06),0_2px_8px_rgba(23,20,43,.08)] backdrop-blur md:flex">
            <span className="flex items-center gap-2"><i className="h-[3px] w-4 rounded bg-[#7B5CFF]" />Main lanes</span>
            <span className="flex items-center gap-2"><i className="h-[3px] w-4 rounded bg-[#2EC4C6]" />Short haul</span>
            <span className="flex items-center gap-2"><i className="h-[3px] w-4 rounded bg-[#F0A23B]" />Running late</span>
          </div>

          {/* Stats floating on the map */}
          <dl className="absolute inset-x-4 bottom-4 hidden grid-cols-4 rounded-[16px] bg-white/[0.92] shadow-[0_0_0_1px_rgba(23,20,43,.06),0_12px_32px_-12px_rgba(23,20,43,.25)] backdrop-blur-xl md:grid">
            {STATS.map((st, i) => (
              <div key={st.label} className={`px-4 py-3 ${i ? 'border-l border-ink/[0.07]' : ''}`}>
                <dt className="text-[12.5px] font-medium text-ink-400">{st.label}</dt>
                <dd className="oc-num mt-0.5 whitespace-nowrap font-tight text-[24px] font-semibold tracking-[-0.02em]">{st.value}</dd>
                <dd className={`text-[12.5px] ${st.tone}`}>{st.note}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Needs you */}
        <section className="xl:row-span-2">
          <div className="flex items-baseline justify-between px-1">
            <h2 className="text-[17px] font-semibold tracking-[-0.01em]">Needs you</h2>
            <span className="text-[13px] text-ink-400">{ASKS.length - done.length} open</span>
          </div>
          <ul className="mt-2.5 overflow-hidden rounded-[18px] bg-white shadow-[0_0_0_1px_rgba(23,20,43,.06)]">
            {ASKS.map((a, i) => {
              const isDone = done.includes(a.id);
              return (
                <li key={a.id} className={`px-4 py-4 ${i ? 'border-t border-ink/[0.06]' : ''}`}>
                  <div className="flex gap-3">
                    <span className={`mt-[7px] h-2 w-2 shrink-0 rounded-full ${dot[a.tone]}`} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="text-[14.5px] font-semibold leading-snug">{a.title}</p>
                        <span className="shrink-0 text-[12px] text-ink-400">{a.time}</span>
                      </div>
                      <p className="mt-0.5 text-[13.5px] leading-snug text-ink-600">{a.body}</p>
                      <div className="mt-3 flex gap-2">
                        {isDone ? (
                          <span className="flex h-8 items-center gap-1.5 text-[13px] font-medium text-lagoon">
                            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true"><path d="M3.5 8.5 6.5 11.5 12.5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            Done
                          </span>
                        ) : (
                          <>
                            <button
                              onClick={() => setDone((d) => [...d, a.id])}
                              className={`h-8 rounded-[9px] px-3 text-[13px] font-semibold transition ${btn[a.tone]}`}
                            >
                              {a.action}
                            </button>
                            <button className="h-8 rounded-[9px] px-3 text-[13px] font-medium text-ink-600 hover:bg-ink/[0.05]">
                              Details
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <h2 className="mt-6 px-1 text-[17px] font-semibold tracking-[-0.01em]">Today</h2>
          <ol className="mt-2.5 rounded-[18px] bg-white px-4 py-1 shadow-[0_0_0_1px_rgba(23,20,43,.06)]">
            {ACTIVITY.map((e, i) => (
              <li key={e.time} className={`flex gap-3 py-3 ${i ? 'border-t border-ink/[0.06]' : ''}`}>
                <span className="oc-num w-11 shrink-0 text-[13px] font-medium text-ink-400">{e.time}</span>
                <span className="text-[13.5px] leading-snug text-ink-600">{e.text}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Lanes */}
        <section className="overflow-hidden rounded-[20px] bg-white shadow-[0_0_0_1px_rgba(23,20,43,.06)]">
          <div className="flex items-baseline justify-between px-5 pb-2 pt-4">
            <h2 className="text-[15px] font-semibold">Lanes</h2>
            <a href="/route-optimization" className="text-[13px] font-medium text-violet hover:underline">Plan routes</a>
          </div>
          <table className="w-full text-left text-[13.5px]">
            <thead className="hidden text-[12.5px] text-ink-400 md:table-header-group">
              <tr className="border-y border-ink/[0.06] bg-page/60">
                <th className="px-5 py-2 font-medium">Lane</th>
                <th className="px-3 py-2 font-medium">Trucks</th>
                <th className="px-3 py-2 font-medium">On time, last 30 days</th>
                <th className="px-5 py-2 text-right font-medium">Next arrival</th>
              </tr>
            </thead>
            <tbody>
              {LANES.map((l) => (
                <tr key={l.from + l.to} className="border-t border-ink/[0.06] first:border-t-0 md:first:border-t">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <i className="h-6 w-[3px] rounded-full" style={{ background: l.tone }} />
                      <div>
                        <p className="font-medium">{l.from} to {l.to}</p>
                        <p className="text-[12.5px] text-ink-400 md:hidden">
                          {l.trucks} trucks, {l.onTime}% on time
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="oc-num hidden px-3 py-3 text-ink-600 md:table-cell">{l.trucks}</td>
                  <td className="hidden px-3 py-3 md:table-cell">
                    <div className="flex items-center gap-3">
                      <div className="h-1.5 w-32 overflow-hidden rounded-full bg-ink/[0.07]">
                        <div
                          className={`h-full rounded-full ${l.onTime < 85 ? 'bg-amber-400' : 'bg-lagoon-400'}`}
                          style={{ width: `${l.onTime}%` }}
                        />
                      </div>
                      <span className="oc-num w-10 text-ink-600">{l.onTime}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <p className="oc-num font-medium">{l.next}</p>
                    {l.late && <p className="text-[12.5px] font-medium text-amber">{l.late}</p>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </AppLayout>
  );
}
