'use client';

import { useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import { Icon, Avatar } from '../../components/layout/Sidebar';
import CorridorMap, { LANES } from '../../components/brand/CorridorMap';

type Ship = {
  id: string;
  client: string;
  goods: string;
  from: string;
  to: string;
  lane: string;
  truck: string;
  at: number;
  eta: string;
  slot: string;
  state: 'late' | 'road' | 'done';
  late?: string;
  view: string;
  steps: { t: string; what: string; where: string; done: boolean; now?: boolean }[];
  docs: string[];
};

const SHIPMENTS: Ship[] = [
  {
    id: 'SH-20418', client: 'Maroc Agrumes', goods: '18 pallets of citrus, 9.6 t', from: 'Tétouan', to: 'Al Hoceima',
    lane: 'tet-alh', truck: 'TTN-23', at: 0.188, eta: '17:47', slot: '17:05', state: 'late', late: '42 min late', view: '1250 640 900 400',
    steps: [
      { t: '11:55', what: 'Loaded and sealed', where: 'Tétouan depot', done: true },
      { t: '12:40', what: 'Left the depot', where: 'Tétouan', done: true },
      { t: '13:23', what: 'Held for inspection', where: 'Oued Laou checkpoint', done: true, now: true },
      { t: '17:47', what: 'Delivery, booked 17:05', where: 'Al Hoceima', done: false },
    ],
    docs: ['CMR waybill', 'Phytosanitary certificate', 'Delivery note'],
  },
  {
    id: 'SH-20411', client: 'Tanger Auto Parts', goods: '2 containers of parts', from: 'Tanger Med', to: 'Tangier Free Zone',
    lane: 'med-tng', truck: 'TNG-45', at: 0.64, eta: '14:20', slot: '14:30', state: 'road', view: '1040 470 300 220',
    steps: [
      { t: '12:10', what: 'Released by customs', where: 'Tanger Med, gate 3', done: true },
      { t: '13:05', what: 'Left the port', where: 'Tanger Med', done: true },
      { t: '13:52', what: 'On the port ring road', where: 'N16', done: true, now: true },
      { t: '14:20', what: 'Delivery', where: 'Tangier Free Zone', done: false },
    ],
    docs: ['Customs release', 'CMR waybill'],
  },
  {
    id: 'SH-20409', client: 'Tétouan depot', goods: '18 mixed pallets', from: 'Tanger Med', to: 'Tétouan',
    lane: 'med-tet', truck: 'MED-31', at: 0.4, eta: '14:45', slot: '15:00', state: 'road', view: '1170 500 240 300',
    steps: [
      { t: '13:20', what: 'Loaded', where: 'Tanger Med, gate 1', done: true },
      { t: '13:58', what: 'Left the port', where: 'Tanger Med', done: true },
      { t: '14:31', what: 'Passing Fnideq', where: 'N16', done: false, now: true },
      { t: '14:45', what: 'Delivery', where: 'Tétouan depot', done: false },
    ],
    docs: ['Transfer note'],
  },
  {
    id: 'SH-20402', client: 'Atlas Tech', goods: '6 pallets of cable', from: 'Tangier', to: 'Larache',
    lane: 'tng-lar', truck: 'LAR-12', at: 0.7, eta: '15:30', slot: '16:00', state: 'road', view: '860 580 330 470',
    steps: [
      { t: '12:45', what: 'Loaded', where: 'Tangier depot', done: true },
      { t: '13:30', what: 'Left the depot', where: 'Tangier', done: true },
      { t: '14:50', what: 'Passing Asilah', where: 'A1', done: true, now: true },
      { t: '15:30', what: 'Delivery', where: 'Larache', done: false },
    ],
    docs: ['CMR waybill', 'Delivery note'],
  },
  {
    id: 'SH-20396', client: 'Rif Ciment', goods: '24 t of cement', from: 'Chefchaouen', to: 'Al Hoceima',
    lane: 'chf-alh', truck: 'CHF-08', at: 1, eta: '11:40', slot: '12:00', state: 'done', view: '1340 760 760 330',
    steps: [
      { t: '06:10', what: 'Loaded', where: 'Chefchaouen', done: true },
      { t: '06:30', what: 'Left', where: 'Chefchaouen', done: true },
      { t: '11:40', what: 'Delivered, signed by H. Ziani', where: 'Al Hoceima', done: true, now: true },
    ],
    docs: ['Signed delivery note', 'CMR waybill'],
  },
];

const GROUPS: { k: Ship['state']; t: string }[] = [
  { k: 'late', t: 'Needs you' },
  { k: 'road', t: 'On the road' },
  { k: 'done', t: 'Delivered today' },
];

const tone = { late: 'bg-amber-400', road: 'bg-violet', done: 'bg-[#22B573]' };

export default function Shipments() {
  const [sel, setSel] = useState('SH-20418');
  const s = SHIPMENTS.find((x) => x.id === sel)!;
  const lane = LANES.find((l) => l.id === s.lane)!;
  const late = s.state === 'late';

  return (
    <AppLayout>
      <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="order-last ml-auto md:hidden"><Avatar size={34} /></span>
          <h1 className="font-tight text-[28px] font-semibold tracking-[-0.03em] md:text-[22px]">Shipments</h1>
          <span className="hidden text-[13px] text-ink-400 md:inline">31 today, 4 on the road</span>
        </div>
        <label className="flex h-9 items-center gap-2 rounded-[10px] bg-ink/[0.055] px-3 text-[13.5px] text-ink-400 md:w-[280px]">
          <Icon name="search" className="h-4 w-4" />
          <span>Shipment, client or truck</span>
        </label>
      </header>

      <div className="mt-4 grid gap-5 lg:grid-cols-[340px_minmax(0,1fr)]">
        {/* List */}
        <nav aria-label="Shipments" className="space-y-4">
          {GROUPS.map((g) => (
            <section key={g.k}>
              <h2 className="px-1 text-[13px] font-semibold text-ink-600">{g.t}</h2>
              <ul className="mt-1.5 divide-y divide-ink/[0.06] overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(23,20,43,.07)]">
                {SHIPMENTS.filter((x) => x.state === g.k).map((x) => {
                  const on = x.id === sel;
                  return (
                    <li key={x.id}>
                      <button
                        onClick={() => setSel(x.id)}
                        aria-current={on ? 'true' : undefined}
                        className={`flex w-full items-center gap-3 px-4 py-3 text-left transition ${on ? 'bg-violet-50' : 'hover:bg-page'}`}
                      >
                        <i className={`h-2 w-2 shrink-0 rounded-full ${tone[x.state]}`} />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[14px] font-semibold">{x.client}</p>
                          <p className="truncate text-[12.5px] text-ink-400">{x.from} to {x.to}</p>
                        </div>
                        <div className="text-right">
                          <p className="oc-num text-[13.5px] font-medium">{x.eta}</p>
                          <p className={`text-[12px] ${x.state === 'late' ? 'font-medium text-amber' : 'text-ink-400'}`}>
                            {x.state === 'late' ? x.late : x.state === 'done' ? 'Delivered' : 'On time'}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </nav>

        {/* Detail */}
        <article className="overflow-hidden rounded-[16px] bg-white shadow-[0_0_0_1px_rgba(23,20,43,.07)]">
          <div className="flex flex-wrap items-start justify-between gap-3 px-5 pb-4 pt-5 md:px-6">
            <div>
              <p className="oc-num text-[12.5px] text-ink-400">{s.id}, truck {s.truck}</p>
              <h2 className="mt-0.5 font-tight text-[24px] font-semibold tracking-[-0.025em]">{s.client}</h2>
              <p className="text-[13.5px] text-ink-600">{s.goods}, {s.from} to {s.to}</p>
            </div>
            <div className="text-right">
              <p className="text-[12.5px] text-ink-400">{s.state === 'done' ? 'Delivered' : 'Arrives'}</p>
              <p className={`oc-num font-tight text-[26px] font-semibold leading-none tracking-[-0.02em] ${late ? 'text-amber' : ''}`}>{s.eta}</p>
              <p className="mt-1 text-[12.5px] text-ink-400">Booked {s.slot}</p>
            </div>
          </div>

          <div className="relative h-[230px] overflow-hidden bg-[#E9EDF4] [contain:paint] md:h-[300px]">
            <CorridorMap
              variant="day"
              lanes={[lane]}
              trucks={[{ id: s.truck, lane: lane.id, dur: 1, at: Math.min(s.at, 0.999) }]}
              viewBox={s.view}
              k={0.9}
              towns={false}
              dots={false}
              className="h-full w-full"
            />
          </div>

          <div className="grid gap-6 px-5 py-5 md:grid-cols-[minmax(0,1fr)_220px] md:px-6">
            <section>
              <h3 className="text-[14px] font-semibold">Journey</h3>
              <ol className="mt-3">
                {s.steps.map((st, i) => (
                  <li key={st.what} className="relative flex gap-3 pb-4 last:pb-0">
                    {i < s.steps.length - 1 && (
                      <span className={`absolute left-[5px] top-[15px] h-[calc(100%-11px)] w-px ${st.done && s.steps[i + 1].done ? 'bg-ink/25' : 'border-l border-dashed border-ink/20'}`} />
                    )}
                    <span
                      className={`relative mt-[4px] h-[11px] w-[11px] shrink-0 rounded-full ${
                        st.now ? (late ? 'bg-amber-400 ring-4 ring-amber-400/20' : s.state === 'done' ? 'bg-[#22B573] ring-4 ring-[#22B573]/15' : 'bg-violet ring-4 ring-violet/15') : st.done ? 'bg-ink/30' : 'border-2 border-ink/25 bg-white'
                      }`}
                    />
                    <div className="flex min-w-0 flex-1 items-baseline justify-between gap-3">
                      <div>
                        <p className={`text-[13.5px] ${st.now ? 'font-semibold' : 'font-medium'}`}>{st.what}</p>
                        <p className="text-[12.5px] text-ink-400">{st.where}</p>
                      </div>
                      <p className="oc-num shrink-0 text-[13px] text-ink-600">{st.t}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h3 className="text-[14px] font-semibold">Papers</h3>
              <ul className="mt-2.5 space-y-1.5">
                {s.docs.map((d) => (
                  <li key={d}>
                    <a href="#" className="flex items-center gap-2.5 rounded-[9px] px-2 py-1.5 text-[13.5px] hover:bg-page">
                      <Icon name="doc" className="h-[17px] w-[17px] text-ink-400" />
                      {d}
                    </a>
                  </li>
                ))}
              </ul>
              {late && (
                <button className="mt-4 h-9 w-full rounded-[9px] bg-ink text-[13px] font-semibold text-white hover:bg-ink-600">
                  Tell Maroc Agrumes
                </button>
              )}
            </section>
          </div>
        </article>
      </div>
    </AppLayout>
  );
}
