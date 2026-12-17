'use client';

import { useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import { Icon, Avatar } from '../../components/layout/Sidebar';
import CorridorMap, { FRAME } from '../../components/brand/CorridorMap';

const TRUCKS = [
  { id: 'TNG-45', lane: 'med-tng', dur: 16 },
  { id: 'TNG-51', lane: 'med-tng', dur: 16, begin: -9 },
  { id: 'TTN-23', lane: 'tet-alh', dur: 30, tone: 'amber' as const, at: 0.188 }, // held at Oued Laou
  { id: 'CHF-08', lane: 'chf-alh', dur: 26, begin: -6 },
  { id: 'MED-31', lane: 'med-tet', dur: 14, begin: -3 },
  { id: 'LAR-12', lane: 'tng-lar', dur: 18, begin: -7 },
  { id: 'TET-02', lane: 'tet-chf', dur: 12, begin: -4 },
];

const FLEET = [
  {
    id: 'TTN-23', lane: 'Tétouan to Al Hoceima', status: 'Held at checkpoint', late: '42 min late', tone: 'amber',
    driver: 'Youssef Amrani', load: '18 pallets of citrus for Maroc Agrumes', progress: 46,
    stops: [
      { place: 'Tétouan depot', time: '12:40', note: 'Left on time', state: 'done' },
      { place: 'Oued Laou checkpoint', time: '13:23', note: 'Held for inspection since 13:23', state: 'now' },
      { place: 'Al Hoceima', time: '17:47', note: 'Booked for 17:05', state: 'next' },
    ],
    action: 'Notify Maroc Agrumes',
  },
  {
    id: 'TNG-45', lane: 'Tanger Med to Tangier', status: 'On the port ring road', late: '', tone: 'violet',
    driver: 'Karim Benali', load: '2 containers of parts for Tanger Auto Parts', progress: 64,
    stops: [
      { place: 'Tanger Med, gate 3', time: '13:05', note: 'Left on time', state: 'done' },
      { place: 'Ring road junction', time: '13:52', note: 'Shorter route available here', state: 'now' },
      { place: 'Tangier Free Zone', time: '14:20', note: 'On time', state: 'next' },
    ],
    action: 'Apply shorter route',
  },
  {
    id: 'MED-31', lane: 'Tanger Med to Tétouan', status: 'On the A4', late: '', tone: 'lagoon',
    driver: 'Hamza Ouazzani', load: '18 pallets for the Tétouan depot', progress: 22,
    stops: [
      { place: 'Tanger Med, gate 1', time: '13:58', note: 'Left 2 minutes early', state: 'done' },
      { place: 'Fnideq exit', time: '14:31', note: 'Expected', state: 'now' },
      { place: 'Tétouan depot', time: '14:45', note: 'On time', state: 'next' },
    ],
    action: 'Message driver',
  },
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

const dot: Record<string, string> = { amber: 'bg-amber-400', violet: 'bg-violet', lagoon: 'bg-lagoon-400' };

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

function Inspector({ t }: { t: (typeof FLEET)[number] }) {
  const late = t.tone === 'amber';
  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="oc-num font-tight text-[22px] font-semibold tracking-[-0.02em]">{t.id}</p>
          <p className="text-[13px] text-ink-400">{t.lane}</p>
        </div>
        <span className={`mt-1 rounded-full px-2.5 py-1 text-[12px] font-semibold ${late ? 'bg-amber-50 text-amber' : 'bg-lagoon-50 text-lagoon'}`}>
          {late ? t.late : 'On time'}
        </span>
      </div>

      <div className="mt-4 h-[5px] overflow-hidden rounded-full bg-ink/[0.07]">
        <div className={`h-full rounded-full ${late ? 'bg-amber-400' : 'bg-violet'}`} style={{ width: `${t.progress}%` }} />
      </div>
      <p className="mt-1.5 text-[12.5px] text-ink-400">{t.status}</p>

      <ol className="mt-4">
        {t.stops.map((s, i) => (
          <li key={s.place} className="relative flex gap-3 pb-4 last:pb-0">
            {i < t.stops.length - 1 && (
              <span className={`absolute left-[5px] top-[14px] h-[calc(100%-10px)] w-px ${s.state === 'done' ? 'bg-ink/25' : 'border-l border-dashed border-ink/20'}`} />
            )}
            <span
              className={`relative mt-[4px] h-[11px] w-[11px] shrink-0 rounded-full ${
                s.state === 'done' ? 'bg-ink/30' : s.state === 'now' ? (late ? 'bg-amber-400 ring-4 ring-amber-400/20' : 'bg-violet ring-4 ring-violet/15') : 'border-2 border-ink/25 bg-white'
              }`}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className={`text-[13.5px] ${s.state === 'next' ? 'font-semibold' : 'font-medium'}`}>{s.place}</p>
                <p className={`oc-num text-[13px] ${s.state === 'next' && late ? 'font-semibold text-amber' : 'text-ink-600'}`}>{s.time}</p>
              </div>
              <p className="text-[12.5px] text-ink-400">{s.note}</p>
            </div>
          </li>
        ))}
      </ol>

      <dl className="mt-4 space-y-2 border-t border-ink/[0.07] pt-4 text-[13px]">
        <div className="flex gap-3"><dt className="w-14 shrink-0 text-ink-400">Driver</dt><dd className="font-medium">{t.driver}</dd></div>
        <div className="flex gap-3"><dt className="w-14 shrink-0 text-ink-400">Load</dt><dd className="text-ink-600">{t.load}</dd></div>
      </dl>

      <div className="mt-4 flex gap-2">
        <button className={`h-9 flex-1 rounded-[9px] text-[13px] font-semibold text-white ${late ? 'bg-ink hover:bg-ink-600' : 'bg-violet hover:bg-violet-600'}`}>
          {t.action}
        </button>
        <button aria-label="Call driver" className="grid h-9 w-9 place-items-center rounded-[9px] bg-ink/[0.05] text-ink-600 hover:bg-ink/[0.08]">
          <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" aria-hidden="true"><path d="M6.6 4.5h2.6l1.3 3.6-1.8 1.2a9.6 9.6 0 0 0 5.9 5.9l1.2-1.8 3.6 1.3v2.6a1.6 1.6 0 0 1-1.7 1.6A14 14 0 0 1 5 6.2a1.6 1.6 0 0 1 1.6-1.7z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
        </button>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [done, setDone] = useState<string[]>([]);
  const [sel, setSel] = useState('TTN-23');
  const t = FLEET.find((f) => f.id === sel)!;
  const vb = '770 330 1990 1050';
  const vbPhone = '820 380 1440 1300';

  return (
    <AppLayout>
      {/* Toolbar */}
      <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="order-last ml-auto md:hidden"><Avatar size={34} /></span>
          <h1 className="font-tight text-[28px] font-semibold tracking-[-0.03em] md:text-[22px]">Corridor</h1>
          <span className="hidden items-center gap-1.5 text-[13px] text-ink-400 md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22B573]" />
            Live, updated 14:05
          </span>
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <Segmented />
          <button className="flex h-8 items-center gap-2 rounded-[9px] border border-ink/[0.1] bg-white px-3 text-[13px] font-medium hover:bg-page">
            <Icon name="doc" className="h-4 w-4 text-ink-400" />
            Export
          </button>
        </div>
      </header>

      {/* Today in one line */}
      <dl className="mt-3 flex gap-x-8 gap-y-2 overflow-x-auto text-[13px] md:mt-4">
        {[
          ['On the road', '24 of 42'],
          ['On time', '92%'],
          ['Average transit', '12.4 h'],
          ['Cost per km', '12.7 MAD'],
        ].map(([k, v]) => (
          <div key={k} className="flex shrink-0 items-baseline gap-2">
            <dt className="text-ink-400">{k}</dt>
            <dd className="oc-num font-semibold text-ink">{v}</dd>
          </div>
        ))}
      </dl>

      {/* Map workspace */}
      <section className="relative -mx-4 mt-4 overflow-hidden bg-[#E9EDF4] md:mx-0 md:rounded-[16px] md:shadow-[0_0_0_1px_rgba(23,20,43,.08)]">
        <div className="relative h-[380px] pt-10 md:h-[600px] md:pt-0">
          <CorridorMap variant="day" trucks={TRUCKS} viewBox={vb} k={1.9} className="hidden h-full w-full md:block" />
          <CorridorMap variant="day" trucks={TRUCKS} viewBox={vbPhone} k={2.4} towns={false} className="h-full w-full md:hidden" />
        </div>

        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[200px] bg-[linear-gradient(90deg,rgba(233,237,244,0),#E9EDF4_70%)] md:block" />

        {/* Fleet picker */}
        <div className="absolute left-4 top-3 flex gap-1.5 md:top-4">
          {FLEET.map((f) => (
            <button
              key={f.id}
              onClick={() => setSel(f.id)}
              aria-pressed={sel === f.id}
              className={`flex h-8 items-center gap-1.5 rounded-full px-3 text-[12.5px] font-semibold shadow-[0_0_0_1px_rgba(23,20,43,.07),0_2px_6px_rgba(23,20,43,.08)] transition ${
                sel === f.id ? 'bg-ink text-white' : 'bg-white/95 text-ink hover:bg-white'
              }`}
            >
              <i className={`h-1.5 w-1.5 rounded-full ${f.tone === 'amber' ? 'bg-amber-400' : f.tone === 'violet' ? 'bg-violet' : 'bg-lagoon-400'}`} />
              <span className="oc-num">{f.id}</span>
            </button>
          ))}
        </div>

        {/* Docked inspector (desktop) */}
        <aside className="absolute right-4 top-4 hidden w-[320px] rounded-[14px] bg-white/[0.96] p-5 shadow-[0_0_0_1px_rgba(23,20,43,.07),0_18px_40px_-16px_rgba(23,20,43,.3)] backdrop-blur-xl md:block">
          <Inspector t={t} />
        </aside>
      </section>

      {/* Bottom sheet (phone) */}
      <section className="relative z-10 -mx-4 -mt-6 rounded-t-[18px] bg-white px-4 pb-5 pt-2 shadow-[0_-8px_24px_-12px_rgba(23,20,43,.25)] md:hidden">
        <span className="mx-auto mb-3 block h-[5px] w-9 rounded-full bg-ink/15" />
        <Inspector t={t} />
      </section>

      <div className="mt-6 grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        {/* Needs you */}
        <section>
          <div className="flex items-baseline justify-between border-b border-ink/[0.08] pb-2">
            <h2 className="text-[15px] font-semibold">Needs you</h2>
            <span className="oc-num text-[13px] text-ink-400">{ASKS.length - done.length} open</span>
          </div>
          <ul>
            {ASKS.map((a) => {
              const isDone = done.includes(a.id);
              return (
                <li key={a.id} className="flex gap-3 border-b border-ink/[0.06] py-3.5">
                  <span className={`mt-[7px] h-2 w-2 shrink-0 rounded-full ${isDone ? 'bg-ink/15' : dot[a.tone]}`} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className={`text-[14px] font-semibold leading-snug ${isDone ? 'text-ink-400 line-through decoration-ink/20' : ''}`}>{a.title}</p>
                      <span className="shrink-0 text-[12px] text-ink-400">{a.time}</span>
                    </div>
                    <p className="mt-0.5 text-[13px] leading-snug text-ink-600">{a.body}</p>
                    {!isDone && (
                      <button
                        onClick={() => setDone((d) => [...d, a.id])}
                        className="mt-2 text-[13px] font-semibold text-violet hover:text-violet-600"
                      >
                        {a.action}
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Lanes */}
        <section>
          <div className="flex items-baseline justify-between border-b border-ink/[0.08] pb-2">
            <h2 className="text-[15px] font-semibold">Lanes</h2>
            <a href="/route-optimization" className="text-[13px] font-medium text-violet hover:underline">Plan routes</a>
          </div>
          <table className="w-full text-left text-[13.5px]">
            <thead className="hidden text-[12.5px] text-ink-400 md:table-header-group">
              <tr>
                <th className="py-2 font-medium">Lane</th>
                <th className="px-3 py-2 font-medium">Trucks</th>
                <th className="px-3 py-2 font-medium">On time, 30 days</th>
                <th className="py-2 text-right font-medium">Next arrival</th>
              </tr>
            </thead>
            <tbody>
              {LANES.map((l) => (
                <tr key={l.from + l.to} className="border-t border-ink/[0.06]">
                  <td className="py-2.5">
                    <div className="flex items-center gap-2.5">
                      <i className="h-[7px] w-[7px] shrink-0 rounded-[2px]" style={{ background: l.tone }} />
                      <div>
                        <p className="font-medium">{l.from} to {l.to}</p>
                        <p className="text-[12.5px] text-ink-400 md:hidden">{l.trucks} trucks, {l.onTime}% on time</p>
                      </div>
                    </div>
                  </td>
                  <td className="oc-num hidden px-3 py-2.5 text-ink-600 md:table-cell">{l.trucks}</td>
                  <td className="hidden px-3 py-2.5 md:table-cell">
                    <div className="flex items-center gap-2.5">
                      <div className="h-1 w-24 overflow-hidden rounded-full bg-ink/[0.07]">
                        <div className={`h-full rounded-full ${l.onTime < 85 ? 'bg-amber-400' : 'bg-ink/40'}`} style={{ width: `${l.onTime}%` }} />
                      </div>
                      <span className={`oc-num w-9 ${l.onTime < 85 ? 'font-semibold text-amber' : 'text-ink-600'}`}>{l.onTime}%</span>
                    </div>
                  </td>
                  <td className="py-2.5 text-right">
                    <p className="oc-num font-medium">{l.next}</p>
                    {l.late && <p className="text-[12px] font-medium text-amber">{l.late}</p>}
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
