'use client';

import Link from 'next/link';
import CorridorMap, { FRAME } from './brand/CorridorMap';

const trucks = [
  { id: 'TNG-45', lane: 'med-tng', dur: 14 },
  { id: 'TTN-23', lane: 'tet-alh', dur: 26, begin: -9 },
  { id: 'CHF-08', lane: 'chf-alh', dur: 22, begin: -4 },
  { id: 'MED-31', lane: 'med-tet', dur: 12, begin: -6 },
  { id: 'LAR-12', lane: 'tng-lar', dur: 18, begin: -11 },
  { id: 'TET-02', lane: 'tet-chf', dur: 13, begin: -2 },
];

const rows = [
  { id: 'TNG-45', from: 'Tanger Med', to: 'Tangier', eta: '14:20', state: 'On time', tone: 'ok' },
  { id: 'TTN-23', from: 'Tétouan', to: 'Al Hoceima', eta: '17:05', state: '42 min late', tone: 'late' },
  { id: 'CHF-08', from: 'Chefchaouen', to: 'Al Hoceima', eta: '18:40', state: 'On time', tone: 'ok' },
];

export default function HeroSection() {
  // Wide frame: the Atlantic on the left leaves room for the words
  const vb = `${FRAME.x - 540} ${FRAME.y - 420} 2080 1300`;
  const vbMob = '800 330 1420 1240';
  return (
    <section className="relative isolate overflow-hidden bg-[#110D27] text-white">
      {/* Map */}
      <div className="absolute inset-0 hidden md:block">
        <CorridorMap variant="night" trucks={trucks} viewBox={vb} className="h-full w-full" />
      </div>
      <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,#110D27_0%,rgba(17,13,39,.94)_26%,rgba(17,13,39,.5)_42%,rgba(17,13,39,0)_58%)] md:block" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-32 bg-gradient-to-t from-[#110D27] to-transparent md:block" />

      <div className="relative mx-auto flex max-w-[1240px] flex-col px-5 pb-6 pt-24 md:min-h-[max(100svh,760px)] md:justify-center md:px-8 md:pb-16 md:pt-24">
        <div className="max-w-[560px]">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/[.07] px-3 py-1.5 text-[13px] font-medium text-white/80 ring-1 ring-white/10">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lagoon-400 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lagoon-400" />
            </span>
            Live across northern Morocco
          </p>
          <h1 className="font-tight text-[36px] font-semibold leading-[1.04] tracking-[-0.032em] md:text-[58px] md:leading-[1.02] md:tracking-[-0.038em]">
            Every truck from Tanger Med to Al Hoceima, on one live map.
          </h1>
          <p className="mt-5 max-w-[470px] text-[17px] leading-[1.55] text-white/65 md:mt-6 md:text-[18px]">
            OramaChain follows your fleet, depots and suppliers across the region, and tells your team which route, load or
            supplier to change next.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-white px-5 py-3 text-[15px] font-semibold tracking-[-0.01em] text-ink-900 transition hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon-400"
            >
              Book a demo
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full px-5 py-3 text-[15px] font-medium text-white ring-1 ring-white/20 transition hover:bg-white/[.06]"
            >
              Open the dashboard
            </Link>
          </div>
          <p className="mt-10 hidden max-w-[440px] text-[13.5px] leading-[1.55] text-white/45 md:block">
            Watching 42 trucks, 8 warehouses and 1,450 km of road in the Tanger-Tétouan-Al Hoceima region.
          </p>
        </div>

        {/* Map on phones */}
        <div className="relative -mx-5 mt-8 h-[360px] md:hidden">
          <CorridorMap variant="night" trucks={trucks} viewBox={vbMob} k={2.7} towns={false} className="h-full w-full" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#110D27] to-transparent" />
          <div className="oc-glass-dark absolute inset-x-4 bottom-3 flex items-center justify-between rounded-2xl px-4 py-3 ring-1 ring-white/10">
            <div>
              <p className="oc-num text-[15px] font-semibold">TTN-23</p>
              <p className="text-[13px] text-white/55">Tétouan to Al Hoceima</p>
            </div>
            <div className="text-right">
              <p className="oc-num text-[15px] font-medium">17:05</p>
              <p className="text-[13px] font-medium text-amber-400">42 min late</p>
            </div>
          </div>
        </div>

        {/* Live panel */}
        <div className="oc-glass-dark absolute right-8 top-[112px] hidden w-[372px] overflow-hidden rounded-[22px] ring-1 ring-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,.6)] lg:block">
          <div className="flex items-center justify-between px-5 pb-3 pt-4">
            <span className="text-[13px] font-medium text-white/60">Right now</span>
            <span className="oc-num text-[13px] font-medium text-white/60">24 trucks on the road</span>
          </div>
          <div className="mx-3 rounded-2xl bg-white/[.06] p-4 ring-1 ring-white/[.08]">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-violet text-white">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19c4-1 4-7 8-7s4 6 8 7M12 12V4M9 7l3-3 3 3" />
                </svg>
              </span>
              <div>
                <p className="text-[15px] font-semibold leading-snug tracking-[-0.01em]">Send TTN-23 through Chefchaouen</p>
                <p className="mt-1 text-[13.5px] leading-[1.45] text-white/60">
                  It is stuck in a checkpoint queue on the coast road. Going inland saves 26 minutes and still makes the 18:00 drop.
                </p>
              </div>
            </div>
            <div className="mt-3.5 flex gap-2 pl-10">
              <button className="rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-ink-900">Apply route</button>
              <button className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-white/70 ring-1 ring-white/15">Not now</button>
            </div>
          </div>
          <ul className="mt-1 divide-y divide-white/[.07] px-5 pb-2">
            {rows.map((r) => (
              <li key={r.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="oc-num text-[14px] font-semibold tracking-[-0.01em]">{r.id}</p>
                  <p className="text-[12.5px] text-white/50">
                    {r.from} to {r.to}
                  </p>
                </div>
                <div className="text-right">
                  <p className="oc-num text-[14px] font-medium">{r.eta}</p>
                  <p className={`text-[12.5px] font-medium ${r.tone === 'late' ? 'text-amber-400' : 'text-lagoon-400'}`}>{r.state}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
