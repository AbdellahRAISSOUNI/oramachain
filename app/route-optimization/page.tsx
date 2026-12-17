'use client';

import { useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import { Icon, Avatar } from '../../components/layout/Sidebar';
import CorridorMap, { road } from '../../components/brand/CorridorMap';

/*
  Route planner: one trip, the real ways to drive it, and what each costs.
  Distances are road distances for a loaded truck on the named roads.
*/

const OPTIONS = [
  {
    id: 'inland',
    name: 'Through Chefchaouen',
    roads: 'N16 to Tétouan, then N2 over the Rif',
    d: road('med-tet', 'tet-chf', 'chf-alh'),
    tone: 'lagoon' as const,
    km: 334,
    time: '5 h 52',
    arrive: '11:52',
    fuel: 1540,
    note: 'One long climb after Bab Taza. No checkpoint holds this week.',
    best: true,
  },
  {
    id: 'coast',
    name: 'Along the coast',
    roads: 'N16 to Tétouan, then the coast road',
    d: road('med-tet', 'tet-alh'),
    tone: 'amber' as const,
    km: 326,
    time: '6 h 31',
    arrive: '12:31',
    fuel: 1610,
    note: 'Narrow after Jebha. Oued Laou held trucks twice this week.',
    best: false,
  },
];

const STOPS = {
  inland: [
    { place: 'Tanger Med, gate 3', time: '06:00', what: 'Load 18 pallets' },
    { place: 'Tétouan depot', time: '07:10', what: 'Drop 4 pallets' },
    { place: 'Chefchaouen', time: '08:35', what: 'Driver break, 30 min' },
    { place: 'Maroc Agrumes, Al Hoceima', time: '11:52', what: 'Deliver 14 pallets' },
  ],
  coast: [
    { place: 'Tanger Med, gate 3', time: '06:00', what: 'Load 18 pallets' },
    { place: 'Tétouan depot', time: '07:10', what: 'Drop 4 pallets' },
    { place: 'Jebha', time: '09:20', what: 'Driver break, 30 min' },
    { place: 'Maroc Agrumes, Al Hoceima', time: '12:31', what: 'Deliver 14 pallets' },
  ],
};

function Field({ label, value, icon }: { label: string; value: string; icon?: 'truck' }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      {icon && <Icon name={icon} className="h-[18px] w-[18px] shrink-0 text-ink-400" />}
      <div className="min-w-0">
        <p className="text-[12.5px] text-ink-400">{label}</p>
        <p className="truncate text-[14px] font-medium">{value}</p>
      </div>
    </div>
  );
}

export default function Routes() {
  const [sel, setSel] = useState<'inland' | 'coast'>('inland');
  const pick = OPTIONS.find((o) => o.id === sel)!;
  // Draw the chosen route last so it sits on top
  const lanes = OPTIONS.filter((o) => o.id !== sel).concat(pick).map((o) => ({ id: o.id, d: o.d, tone: o.tone }));
  const late = sel === 'coast';

  return (
    <AppLayout>
      <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="order-last ml-auto md:hidden"><Avatar size={34} /></span>
          <h1 className="font-tight text-[28px] font-semibold tracking-[-0.03em] md:text-[22px]">Plan a route</h1>
        </div>
        <button className="hidden h-8 items-center gap-2 rounded-[9px] border border-ink/[0.1] bg-white px-3 text-[13px] font-medium hover:bg-page md:flex">
          <Icon name="plus" className="h-4 w-4 text-ink-400" />
          New trip
        </button>
      </header>

      <div className="mt-4 grid gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
        {/* Map and plan */}
        <div className="space-y-5 lg:order-2">
          <section className="relative -mx-4 overflow-hidden bg-[#E9EDF4] md:mx-0 md:rounded-[16px] md:shadow-[0_0_0_1px_rgba(23,20,43,.08)]">
            <div className="h-[290px] md:h-[480px]">
              <CorridorMap variant="day" lanes={lanes} focus={sel} viewBox="1080 480 1110 720" k={1.45} towns={false} className="h-full w-full" />
            </div>
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-[12px] bg-white/[0.96] px-4 py-3 shadow-[0_0_0_1px_rgba(23,20,43,.07),0_12px_28px_-14px_rgba(23,20,43,.35)] backdrop-blur-xl md:bottom-auto md:left-auto md:right-4 md:top-4 md:w-[280px] md:flex-col md:items-stretch md:gap-3 md:p-4">
              <div>
                <p className="text-[12.5px] text-ink-400">Arrives</p>
                <p className="oc-num font-tight text-[26px] font-semibold leading-tight tracking-[-0.02em]">{pick.arrive}</p>
                <p className={`text-[12.5px] ${late ? 'font-medium text-amber' : 'text-ink-600'}`}>
                  {late ? '1 minute after the 12:30 slot' : '38 minutes before the 12:30 slot'}
                </p>
              </div>
              <button className="h-9 shrink-0 rounded-[9px] bg-violet px-4 text-[13px] font-semibold text-white hover:bg-violet-600">
                Send to driver
              </button>
            </div>
          </section>

          <section className="hidden md:block">
            <div className="flex items-baseline justify-between border-b border-ink/[0.08] pb-2">
              <h2 className="text-[15px] font-semibold">The day, stop by stop</h2>
              <span className="text-[13px] text-ink-400">{pick.name}</span>
            </div>
            <ol className="grid grid-cols-4">
              {STOPS[sel].map((s, i, a) => (
                <li key={s.place} className="relative pr-4 pt-6">
                  <span className={`absolute left-0 top-[10px] h-[10px] w-[10px] rounded-full ${i === a.length - 1 ? 'bg-ink' : 'border-2 border-ink/35 bg-page'}`} />
                  {i < a.length - 1 && <span className="absolute left-[16px] right-3 top-[14.5px] h-px bg-ink/15" />}
                  <p className="oc-num text-[13px] font-semibold">{s.time}</p>
                  <p className="mt-0.5 text-[13.5px] font-medium leading-snug">{s.place}</p>
                  <p className="text-[12.5px] text-ink-400">{s.what}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Trip and options */}
        <div className="space-y-5 lg:order-1">
          <section className="divide-y divide-ink/[0.06] overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(23,20,43,.07)]">
            <div className="grid grid-cols-[14px_1fr] gap-x-3 px-4 py-3.5">
              <span className="mt-[6px] flex flex-col items-center">
                <i className="h-[9px] w-[9px] rounded-full border-2 border-ink" />
                <i className="my-1 h-[27px] w-px bg-ink/20" />
                <i className="h-[9px] w-[9px] rounded-[2px] bg-ink" />
              </span>
              <div className="space-y-3">
                <div>
                  <p className="text-[12.5px] text-ink-400">From</p>
                  <p className="text-[14px] font-medium">Tanger Med, gate 3</p>
                </div>
                <div>
                  <p className="text-[12.5px] text-ink-400">To</p>
                  <p className="text-[14px] font-medium">Maroc Agrumes, Al Hoceima</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 divide-x divide-ink/[0.06]">
              <Field label="Leaves" value="Tomorrow, 06:00" />
              <Field label="Load" value="18 pallets, 9.6 t" />
            </div>
            <Field label="Truck and driver" value="TTN-31, Youssef Amrani" icon="truck" />
          </section>

          <section>
            <h2 className="px-1 text-[15px] font-semibold">Two ways to drive it</h2>
            <ul className="mt-2.5 space-y-2.5" role="radiogroup" aria-label="Route options">
              {OPTIONS.map((o) => {
                const on = sel === o.id;
                return (
                  <li key={o.id}>
                    <button
                      role="radio"
                      aria-checked={on}
                      onClick={() => setSel(o.id as 'inland' | 'coast')}
                      className={`w-full rounded-[14px] bg-white p-4 text-left transition ${
                        on ? 'shadow-[0_0_0_2px_#6B46F5,0_10px_24px_-14px_rgba(107,70,245,.55)]' : 'shadow-[0_0_0_1px_rgba(23,20,43,.07)] hover:shadow-[0_0_0_1px_rgba(23,20,43,.16)]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="flex items-center gap-2 text-[14.5px] font-semibold">
                            <i className="h-[3px] w-4 rounded" style={{ background: o.tone === 'amber' ? '#F0A23B' : '#2EC4C6' }} />
                            {o.name}
                          </p>
                          <p className="mt-0.5 text-[12.5px] text-ink-400">{o.roads}</p>
                        </div>
                        {o.best && <span className="shrink-0 rounded-full bg-violet-50 px-2 py-0.5 text-[12px] font-semibold text-violet">39 min faster</span>}
                      </div>
                      <dl className="mt-3 grid grid-cols-3 gap-2">
                        {[
                          ['Drive', o.time],
                          ['Distance', `${o.km} km`],
                          ['Diesel', `${o.fuel.toLocaleString('en-US')} MAD`],
                        ].map(([k, v]) => (
                          <div key={k}>
                            <dt className="text-[12px] text-ink-400">{k}</dt>
                            <dd className="oc-num font-tight text-[16px] font-semibold tracking-[-0.01em]">{v}</dd>
                          </div>
                        ))}
                      </dl>
                      <p className="mt-2.5 text-[12.5px] leading-snug text-ink-600">{o.note}</p>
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
