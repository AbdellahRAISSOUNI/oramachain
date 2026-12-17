'use client';

import CorridorMap, { LANES, through } from '../brand/CorridorMap';

const coast = LANES.find((l) => l.id === 'tet-alh')!.d;
const inland = through(['Tétouan', [630, 440], [642, 520], [676, 600], 'Chefchaouen', [860, 690], [1040, 720], [1240, 690], [1360, 640], 'Al Hoceima']);

function Reroute() {
  return (
    <div className="relative h-[300px] overflow-hidden rounded-[16px] bg-[#E9EDF4] shadow-[0_0_0_1px_rgba(23,20,43,.06)] md:h-[400px]">
      <CorridorMap
        variant="day"
        lanes={[
          { id: 'coast', d: coast, tone: 'amber' as const },
          { id: 'inland', d: inland, tone: 'lagoon' as const },
        ]}
        trucks={[{ id: 'TTN-23', lane: 'inland', dur: 9 }]}
        viewBox="1200 690 1000 400"
        k={1.7}
        towns={false}
        className="h-full w-full"
      />
      <div className="absolute right-4 top-4 flex gap-2 text-[13px]">
        <div className="w-[170px] rounded-[12px] bg-white px-3.5 py-2.5 shadow-[0_0_0_1px_rgba(23,20,43,.07),0_4px_14px_-6px_rgba(23,20,43,.2)]">
          <p className="flex items-center gap-1.5 text-ink-400"><i className="h-[3px] w-3 rounded bg-amber-400" />Coast road</p>
          <p className="oc-num mt-0.5 font-tight text-[18px] font-semibold text-ink-400 line-through decoration-ink/30">2 h 41</p>
        </div>
        <div className="w-[190px] rounded-[12px] bg-white px-3.5 py-2.5 shadow-[0_0_0_2px_#2EC4C6,0_4px_14px_-6px_rgba(23,20,43,.2)]">
          <p className="flex items-center gap-1.5 text-ink-400"><i className="h-[3px] w-3 rounded bg-lagoon-400" />Through Chefchaouen</p>
          <p className="oc-num mt-0.5 font-tight text-[18px] font-semibold text-ink">2 h 15</p>
        </div>
      </div>
    </div>
  );
}

const DEPOTS = [
  { n: 'Tangier', v: 64 },
  { n: 'Tétouan', v: 72 },
  { n: 'Chefchaouen', v: 91 },
  { n: 'Al Hoceima', v: 48 },
];

function Depots() {
  return (
    <ul className="space-y-3.5">
      {DEPOTS.map((d) => (
        <li key={d.n}>
          <div className="flex justify-between text-[14px]">
            <span className="font-medium text-ink">{d.n}</span>
            <span className={`oc-num ${d.v > 85 ? 'font-semibold text-amber' : 'text-ink-600'}`}>{d.v}% full</span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink/[0.07]">
            <div
              className={`h-full rounded-full ${d.v > 85 ? 'bg-[linear-gradient(90deg,#F7C472,#F0A23B)]' : 'bg-[linear-gradient(90deg,#9B85FF,#6B46F5)]'}`}
              style={{ width: `${d.v}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

const SUPPLIERS = [
  { n: 'Tanger Components', c: 'Tangier', s: 96 },
  { n: 'Tanger Auto Parts', c: 'Tangier', s: 91 },
  { n: 'Atlas Tech', c: 'Tétouan', s: 84 },
];

function Suppliers() {
  return (
    <ul className="divide-y divide-ink/[0.06] rounded-[14px] bg-page">
      {SUPPLIERS.map((s, i) => (
        <li key={s.n} className="flex items-center gap-3 px-4 py-3">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[12.5px] font-semibold text-ink-600 shadow-[0_0_0_1px_rgba(23,20,43,.08)]">
            {i + 1}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-medium text-ink">{s.n}</p>
            <p className="text-[12.5px] text-ink-400">{s.c}</p>
          </div>
          <p className="oc-num text-[14px] text-ink-600">
            <span className="font-semibold text-ink">{s.s}%</span> on time
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function Capabilities() {
  return (
    <section className="bg-white px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1120px]">
        <h2 className="max-w-[640px] font-tight text-[34px] font-semibold leading-[1.06] tracking-[-0.035em] text-ink md:text-[48px]">
          It does the working out, so your team can decide.
        </h2>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <article className="flex flex-col gap-6 rounded-[24px] bg-page p-6 md:col-span-2 md:p-8">
            <div>
              <h3 className="font-tight text-[22px] font-semibold tracking-[-0.02em] text-ink">Reroute before a truck runs late</h3>
              <p className="mt-2 max-w-[440px] text-[16px] leading-relaxed text-ink-600">
                OramaChain compares every way to the drop as traffic and checkpoints change, and only asks you when another road is clearly faster.
              </p>
            </div>
            <Reroute />
          </article>

          <article className="rounded-[24px] bg-page p-6 md:p-8">
            <h3 className="font-tight text-[22px] font-semibold tracking-[-0.02em] text-ink">See which depot fills up next</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-ink-600">Space at each depot, with a transfer suggested before one runs out.</p>
            <div className="mt-6">
              <Depots />
            </div>
          </article>

          <article className="rounded-[24px] bg-page p-6 md:p-8">
            <h3 className="font-tight text-[22px] font-semibold tracking-[-0.02em] text-ink">Order from suppliers who deliver</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-ink-600">Suppliers ranked by how often they arrive on time, close to the depot that needs the stock.</p>
            <div className="mt-6">
              <Suppliers />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
