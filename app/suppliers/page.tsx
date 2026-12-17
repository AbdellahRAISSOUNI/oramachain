'use client';

import { useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import { Icon, Avatar } from '../../components/layout/Sidebar';
import CorridorMap from '../../components/brand/CorridorMap';

type Sup = {
  n: string;
  city: string;
  cat: string;
  x?: number;
  y?: number;
  onTime: number;
  lead: string;
  dist: string;
  last: (0 | 1)[];
  supplies: string;
  note: string;
};

const SUPPLIERS: Sup[] = [
  { n: 'Tanger Components', city: 'Tangier Free Zone', cat: 'Electronics', x: 1040, y: 655, onTime: 96, lead: '1 day', dist: '55 km', last: [1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1], supplies: 'Circuit boards, wiring looms', note: 'Same-day pickup when ordered before 11:00.' },
  { n: 'Tanger Auto Parts', city: 'Tanger Automotive City', cat: 'Automotive', x: 1195, y: 655, onTime: 91, lead: '2 days', dist: '25 km', last: [1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1], supplies: 'Brake parts, seat frames', note: 'Two late in March, both on the port ring road.' },
  { n: 'Atlas Tech', city: 'Tétouan', cat: 'Electronics', x: 1310, y: 756, onTime: 84, lead: '2 days', dist: '64 km', last: [1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1], supplies: 'Cable, connectors', note: 'Late deliveries cluster on Mondays.' },
  { n: 'Coopérative Rif Agrumes', city: 'Chefchaouen', cat: 'Food', x: 1372, y: 1000, onTime: 89, lead: '1 day', dist: '126 km', last: [1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1], supplies: 'Citrus, olives', note: 'Seasonal. Volume doubles from November.' },
  { n: 'Larache Emballage', city: 'Larache', cat: 'Packaging', x: 915, y: 990, onTime: 93, lead: '3 days', dist: '128 km', last: [1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1], supplies: 'Cartons, pallet wrap', note: 'Minimum order of 200 cartons.' },
  { n: 'Maroc Electronique', city: 'Casablanca', cat: 'Electronics', onTime: 78, lead: '4 days', dist: '370 km', last: [1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1], supplies: 'Sensors, displays', note: 'Off the map. Trucks come up the A1 through Larache.' },
];

const CATS = ['All', 'Electronics', 'Automotive', 'Food', 'Packaging'];

export default function Suppliers() {
  const [cat, setCat] = useState('All');
  const [sel, setSel] = useState('Tanger Components');
  const list = SUPPLIERS.filter((s) => cat === 'All' || s.cat === cat);
  const s = SUPPLIERS.find((x) => x.n === sel)!;
  const pins = SUPPLIERS.filter((x) => x.x != null);

  return (
    <AppLayout>
      <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="order-last ml-auto md:hidden"><Avatar size={34} /></span>
          <h1 className="font-tight text-[28px] font-semibold tracking-[-0.03em] md:text-[22px]">Suppliers</h1>
          <span className="hidden text-[13px] text-ink-400 md:inline">Ranked by deliveries on time, last 90 days</span>
        </div>
        <div role="tablist" aria-label="Category" className="-mx-4 flex gap-1.5 overflow-x-auto px-4 md:mx-0 md:px-0">
          {CATS.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`h-8 shrink-0 rounded-full px-3.5 text-[13px] font-medium transition ${cat === c ? 'bg-ink text-white' : 'bg-white text-ink-600 shadow-[0_0_0_1px_rgba(23,20,43,.08)] hover:text-ink'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </header>

      <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1fr)_400px]">
        <section className="overflow-hidden rounded-[16px] bg-white shadow-[0_0_0_1px_rgba(23,20,43,.07)]">
          <table className="w-full text-left text-[13.5px]">
            <thead className="hidden border-b border-ink/[0.07] text-[12.5px] text-ink-400 md:table-header-group">
              <tr>
                <th className="py-2.5 pl-5 font-medium">Supplier</th>
                <th className="px-3 py-2.5 font-medium">On time</th>
                <th className="px-3 py-2.5 font-medium">Lead time</th>
                <th className="py-2.5 pr-5 text-right font-medium">To Tanger Med</th>
              </tr>
            </thead>
            <tbody>
              {[...list].sort((a, b) => b.onTime - a.onTime).map((x, i) => {
                const on = x.n === sel;
                return (
                  <tr key={x.n} onClick={() => setSel(x.n)} className={`cursor-pointer border-t border-ink/[0.06] first:border-t-0 ${on ? 'bg-violet-50' : 'hover:bg-page'}`}>
                    <td className="py-3 pl-4 md:pl-5">
                      <div className="flex items-center gap-3">
                        <span className={`oc-num grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] font-semibold ${i === 0 ? 'bg-ink text-white' : 'bg-page text-ink-600'}`}>{i + 1}</span>
                        <div className="min-w-0">
                          <p className="truncate font-semibold">{x.n}</p>
                          <p className="truncate text-[12.5px] text-ink-400">{x.city}, {x.cat.toLowerCase()}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="hidden h-1 w-20 overflow-hidden rounded-full bg-ink/[0.07] md:block">
                          <div className={`h-full rounded-full ${x.onTime < 85 ? 'bg-amber-400' : 'bg-ink/40'}`} style={{ width: `${x.onTime}%` }} />
                        </div>
                        <span className={`oc-num ${x.onTime < 85 ? 'font-semibold text-amber' : 'text-ink-600'}`}>{x.onTime}%</span>
                      </div>
                    </td>
                    <td className="oc-num hidden px-3 py-3 text-ink-600 md:table-cell">{x.lead}</td>
                    <td className="oc-num hidden py-3 pr-5 text-right text-ink-600 md:table-cell">{x.dist}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        <article className="overflow-hidden rounded-[16px] bg-white shadow-[0_0_0_1px_rgba(23,20,43,.07)]">
          <div className="relative h-[240px] bg-[#E9EDF4] [contain:paint]">
            <CorridorMap variant="day" lanes={[]} viewBox="830 610 720 430" k={1.5} towns={false} dots={false} className="h-full w-full">
              {pins.map((p) => {
                const on = p.n === sel;
                return (
                  <g key={p.n}>
                    {on && <circle cx={p.x} cy={p.y} r={18} fill="#6B46F5" opacity={0.18} />}
                    <circle cx={p.x} cy={p.y} r={on ? 8 : 5.5} fill={on ? '#6B46F5' : '#fff'} stroke={on ? '#fff' : '#6B46F5'} strokeWidth={on ? 3 : 2.5} />
                  </g>
                );
              })}
            </CorridorMap>
            {s.x == null && (
              <p className="absolute inset-x-4 bottom-3 rounded-[10px] bg-white/95 px-3 py-2 text-[12.5px] text-ink-600 shadow-[0_0_0_1px_rgba(23,20,43,.06)]">
                {s.city} is south of this map.
              </p>
            )}
          </div>
          <div className="p-5">
            <h2 className="font-tight text-[22px] font-semibold tracking-[-0.025em]">{s.n}</h2>
            <p className="text-[13px] text-ink-400">{s.city}</p>

            <dl className="mt-4 grid grid-cols-3 gap-3">
              {[
                ['On time', `${s.onTime}%`],
                ['Lead time', s.lead],
                ['Distance', s.dist],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[12px] text-ink-400">{k}</dt>
                  <dd className={`oc-num font-tight text-[18px] font-semibold ${k === 'On time' && s.onTime < 85 ? 'text-amber' : ''}`}>{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4">
              <p className="text-[12.5px] text-ink-400">Last 12 deliveries</p>
              <div className="mt-2 flex gap-1.5" aria-label={`${s.last.filter(Boolean).length} of 12 on time`}>
                {s.last.map((ok, i) => (
                  <span key={i} className={`h-6 flex-1 rounded-[4px] ${ok ? 'bg-[#22B573]/80' : 'bg-amber-400'}`} />
                ))}
              </div>
            </div>

            <dl className="mt-4 space-y-2 border-t border-ink/[0.07] pt-4 text-[13px]">
              <div className="flex gap-3"><dt className="w-16 shrink-0 text-ink-400">Supplies</dt><dd className="font-medium">{s.supplies}</dd></div>
              <div className="flex gap-3"><dt className="w-16 shrink-0 text-ink-400">Note</dt><dd className="text-ink-600">{s.note}</dd></div>
            </dl>

            <div className="mt-4 flex gap-2">
              <button className="h-9 flex-1 rounded-[9px] bg-violet text-[13px] font-semibold text-white hover:bg-violet-600">Place an order</button>
              <button aria-label="Message supplier" className="grid h-9 w-9 place-items-center rounded-[9px] bg-ink/[0.05] text-ink-600 hover:bg-ink/[0.08]">
                <Icon name="doc" className="h-[17px] w-[17px]" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </AppLayout>
  );
}
