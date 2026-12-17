'use client';

import { motion, useReducedMotion } from 'framer-motion';
import CorridorMap from '../brand/CorridorMap';
import Mark from '../brand/Mark';
import { Icon, IconName, Avatar, LANE_NAV } from '../layout/Sidebar';

const TRUCKS = [
  { id: 'TNG-45', lane: 'med-tng', dur: 16 },
  { id: 'TTN-23', lane: 'tet-alh', dur: 30, begin: -12, tone: 'amber' as const },
  { id: 'CHF-08', lane: 'chf-alh', dur: 26, begin: -6 },
  { id: 'MED-31', lane: 'med-tet', dur: 14, begin: -3 },
  { id: 'LAR-12', lane: 'tng-lar', dur: 18, begin: -7 },
  { id: 'TET-02', lane: 'tet-chf', dur: 12, begin: -4 },
];

function Window() {
  return (
    <div className="overflow-hidden rounded-[18px] bg-white shadow-[0_0_0_1px_rgba(23,20,43,.08),0_40px_80px_-30px_rgba(18,14,42,.45),0_18px_36px_-18px_rgba(18,14,42,.25)]">
      {/* title bar */}
      <div className="flex h-10 items-center border-b border-ink/[0.07] bg-[#F7F7FA] px-4">
        <div className="flex gap-2">
          <i className="h-3 w-3 rounded-full bg-[#FF5F57]" />
          <i className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
          <i className="h-3 w-3 rounded-full bg-[#28C840]" />
        </div>
        <p className="flex-1 text-center text-[12.5px] font-medium text-ink-400">Northern corridor</p>
        <span className="w-[52px]" />
      </div>
      <div className="grid grid-cols-[190px_minmax(0,1fr)_260px] max-lg:grid-cols-[minmax(0,1fr)]">
        {/* sidebar */}
        <div className="flex flex-col border-r border-ink/[0.06] bg-[#F7F7F9] p-2.5 max-lg:hidden">
          <div className="flex items-center gap-2 px-1.5 pb-3 pt-1">
            <Mark size={20} />
            <span className="text-[12.5px] font-semibold leading-tight">
              OramaChain
              <span className="block text-[11px] font-normal text-ink-400">Northern corridor</span>
            </span>
          </div>
          {[
            ['Corridor', 'map'],
            ['Shipments', 'box'],
            ['Routes', 'route'],
            ['Supply chain', 'network'],
            ['Suppliers', 'supplier'],
          ].map(([n, ic], i) => (
            <p
              key={n}
              className={`mb-px flex items-center gap-2 rounded-[6px] px-1.5 py-1 text-[12px] ${
                i === 0 ? 'bg-ink/[0.065] font-semibold' : 'font-medium text-ink-600'
              }`}
            >
              <Icon name={ic as IconName} className={`h-[14px] w-[14px] ${i === 0 ? 'text-ink' : 'text-ink-400'}`} />
              <span className="flex-1">{n}</span>
              {n === 'Shipments' && <span className="text-[11px] font-semibold text-amber">3</span>}
            </p>
          ))}
          <p className="px-1.5 pb-1 pt-4 text-[11px] font-medium text-ink-400">Lanes</p>
          {LANE_NAV.slice(0, 4).map((l) => (
            <p key={l.name} className="flex items-center gap-2 px-1.5 py-1 text-[11.5px] font-medium text-ink-600">
              <i className="h-[6px] w-[6px] rounded-[2px]" style={{ background: l.color }} />
              <span className="flex-1 truncate">{l.name}</span>
            </p>
          ))}
          <div className="mt-auto flex items-center gap-2 border-t border-ink/[0.06] px-1.5 pt-2.5">
            <Avatar size={22} />
            <span className="truncate text-[11.5px] font-semibold">Abdellah Raissouni</span>
          </div>
        </div>
        {/* map */}
        <div className="relative h-[420px] bg-[#E9EDF4] max-md:h-[300px]">
          <CorridorMap variant="day" trucks={TRUCKS} viewBox="760 380 1500 1120" k={1.7} className="h-full w-full" />
          <div className="absolute bottom-3 left-3 right-3 grid grid-cols-3 rounded-[12px] bg-white/90 text-left shadow-[0_0_0_1px_rgba(23,20,43,.06),0_8px_20px_-10px_rgba(23,20,43,.25)] backdrop-blur">
            {[
              ['On time today', '92%'],
              ['On the road', '24 trucks'],
              ['Average transit', '12.4 h'],
            ].map(([l, v], i) => (
              <div key={l} className={`px-3.5 py-2.5 ${i ? 'border-l border-ink/[0.07]' : ''}`}>
                <p className="text-[11.5px] text-ink-400">{l}</p>
                <p className="oc-num font-tight text-[17px] font-semibold tracking-[-0.02em]">{v}</p>
              </div>
            ))}
          </div>
        </div>
        {/* needs you */}
        <div className="border-l border-ink/[0.06] p-4 text-left max-lg:hidden">
          <p className="text-[13.5px] font-semibold">Needs you</p>
          {[
            ['bg-amber-400', 'TTN-23 held at a checkpoint', '42 minutes late for the 17:05 drop'],
            ['bg-violet', 'Shorter route for TNG-45', 'Saves 18.7 km through the port ring road'],
            ['bg-lagoon-400', 'Chefchaouen depot at 91%', 'Move 40 pallets to Tétouan'],
          ].map(([c, t, b]) => (
            <div key={t} className="mt-3 flex gap-2.5 border-t border-ink/[0.06] pt-3 first-of-type:border-0">
              <i className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${c}`} />
              <div>
                <p className="text-[12.5px] font-semibold leading-snug">{t}</p>
                <p className="text-[12px] leading-snug text-ink-400">{b}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProductReveal() {
  const still = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-page px-5 pb-24 pt-24 md:px-8 md:pb-32 md:pt-32">
      <div className="mx-auto max-w-[1120px] text-center">
        <h2 className="mx-auto max-w-[760px] font-tight text-[34px] font-semibold leading-[1.06] tracking-[-0.035em] text-ink md:text-[52px]">
          A control room for the whole corridor.
        </h2>
        <p className="mx-auto mt-4 max-w-[580px] text-[17px] leading-relaxed text-ink-600 md:text-[19px]">
          Trucks, depots and suppliers sit on one map. What needs a decision comes to the top, with the change already worked out.
        </p>
        <motion.div
          initial={still ? false : { opacity: 0, y: 48, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 md:mt-16"
        >
          <Window />
        </motion.div>
      </div>
    </section>
  );
}
