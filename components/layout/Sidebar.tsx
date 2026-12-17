'use client';

import Link from 'next/link';
import Mark from '../brand/Mark';
import { usePathname } from 'next/navigation';

export type IconName =
  | 'home' | 'chart' | 'network' | 'box' | 'route' | 'truck'
  | 'supplier' | 'spark' | 'stack' | 'doc' | 'gear' | 'search' | 'map' | 'more' | 'chevrons' | 'help' | 'bell' | 'plus';

export function Icon({ name, className = 'h-[18px] w-[18px]' }: { name: IconName; className?: string }) {
  const p = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  const d: Record<IconName, JSX.Element> = {
    home: <path {...p} d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" />,
    chart: <><path {...p} d="M4 20h16" /><path {...p} d="M7 16v-5M12 16V7M17 16v-8" /></>,
    network: <><circle {...p} cx="6" cy="6" r="2.2" /><circle {...p} cx="18" cy="9" r="2.2" /><circle {...p} cx="9" cy="18" r="2.2" /><path {...p} d="M8 7.2l7.9 1.2M7 8l1.5 7.8M16.6 10.8l-5.9 5.6" /></>,
    box: <><path {...p} d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5z" /><path {...p} d="M4 8.5 12 13l8-4.5M12 13v7" /></>,
    route: <><circle {...p} cx="6" cy="18" r="2" /><circle {...p} cx="18" cy="6" r="2" /><path {...p} d="M8 18h7.5a3.5 3.5 0 0 0 0-7h-7a3.5 3.5 0 0 1 0-7H16" /></>,
    truck: <><path {...p} d="M3 6.5h11v9H3zM14 9.5h3.8l3.2 3.3v2.7h-7" /><circle {...p} cx="7" cy="17.5" r="1.8" /><circle {...p} cx="17" cy="17.5" r="1.8" /></>,
    supplier: <><path {...p} d="M4 20V9l5 3V9l5 3V6l6 3v11z" /><path {...p} d="M8 16h1.5M12.5 16H14M17 16h.5" /></>,
    spark: <><path {...p} d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z" /><path {...p} d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" /></>,
    stack: <><path {...p} d="M12 4 4 8l8 4 8-4z" /><path {...p} d="M4 12l8 4 8-4M4 16l8 4 8-4" /></>,
    doc: <><path {...p} d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10.5A.5.5 0 0 1 6.5 20V4a.5.5 0 0 1 .5-.5z" /><path {...p} d="M13.5 3.5V8h4.5M9.5 12.5h5M9.5 16h5" /></>,
    gear: <><circle {...p} cx="12" cy="12" r="2.8" /><path {...p} d="M12 3.5v2.2M12 18.3v2.2M20.5 12h-2.2M5.7 12H3.5M18 6l-1.6 1.6M7.6 16.4 6 18M18 18l-1.6-1.6M7.6 7.6 6 6" /></>,
    search: <><circle {...p} cx="11" cy="11" r="6" /><path {...p} d="m20 20-4.5-4.5" /></>,
    map: <><path {...p} d="M9 4.5 3.5 6.8v12.7L9 17.2l6 2.3 5.5-2.3V4.5L15 6.8z" /><path {...p} d="M9 4.5v12.7M15 6.8v12.7" /></>,
    chevrons: <path {...p} d="m8.5 9.5 3.5-3.5 3.5 3.5M8.5 14.5l3.5 3.5 3.5-3.5" />,
    help: <><circle {...p} cx="12" cy="12" r="8" /><path {...p} d="M9.8 9.7a2.3 2.3 0 0 1 4.4.9c0 1.6-2.2 2-2.2 3.3M12 16.6v.1" /></>,
    bell: <><path {...p} d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5z" /><path {...p} d="M10 20.5h4" /></>,
    plus: <path {...p} d="M12 6v12M6 12h12" />,
    more: <><circle cx="6" cy="12" r="1.5" fill="currentColor" /><circle cx="12" cy="12" r="1.5" fill="currentColor" /><circle cx="18" cy="12" r="1.5" fill="currentColor" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {d[name]}
    </svg>
  );
}

export const NAV: { name: string; href: string; icon: IconName; count?: string; alert?: boolean }[] = [
  { name: 'Corridor', href: '/dashboard', icon: 'map' },
  { name: 'Shipments', href: '/shipment-tracking', icon: 'box', count: '3', alert: true },
  { name: 'Routes', href: '/route-optimization', icon: 'route' },
  { name: 'Supply chain', href: '/supply-chain', icon: 'network' },
  { name: 'Suppliers', href: '/suppliers', icon: 'supplier' },
  { name: 'Supplier picks', href: '/supplier-recommendations', icon: 'spark' },
  { name: 'Reports', href: '#', icon: 'doc' },
];

export const LANE_NAV = [
  { name: 'Tanger Med, Tangier', trucks: 6, color: '#7B5CFF' },
  { name: 'Tanger Med, Tétouan', trucks: 5, color: '#2EC4C6' },
  { name: 'Tangier, Larache', trucks: 4, color: '#7B5CFF' },
  { name: 'Tétouan, Chefchaouen', trucks: 2, color: '#2EC4C6' },
  { name: 'Tétouan, Al Hoceima', trucks: 4, color: '#F0A23B', late: true },
  { name: 'Chefchaouen, Al Hoceima', trucks: 3, color: '#7B5CFF' },
];

export function Avatar({ size = 32, ring = false }: { size?: number; ring?: boolean }) {
  return (
    <span className="relative inline-block shrink-0" style={{ width: size, height: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/people/abdellah.jpg"
        alt="Abdellah Raissouni"
        width={size}
        height={size}
        className={`h-full w-full rounded-full object-cover ${ring ? 'ring-2 ring-white' : 'shadow-[0_0_0_1px_rgba(23,20,43,.08)]'}`}
      />
      <span className="absolute -bottom-px -right-px h-[9px] w-[9px] rounded-full border-2 border-[#F7F7F9] bg-[#22B573]" />
    </span>
  );
}

const row =
  'group flex h-[30px] items-center gap-2.5 rounded-[7px] px-2 text-[13.5px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet';

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[240px] flex-col border-r border-ink/[0.07] bg-[#F7F7F9] md:flex">
      {/* Workspace */}
      <div className="flex items-center gap-1 px-3 pt-3">
        <button className="flex h-10 min-w-0 flex-1 items-center gap-2.5 rounded-[9px] px-2 text-left hover:bg-ink/[0.045] focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet">
          <Mark size={24} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13.5px] font-semibold leading-tight text-ink">OramaChain</span>
            <span className="block truncate text-[12px] leading-tight text-ink-400">Northern corridor</span>
          </span>
          <Icon name="chevrons" className="h-3.5 w-3.5 text-ink-300" />
        </button>
        <button aria-label="Notifications" className="relative grid h-8 w-8 place-items-center rounded-[8px] text-ink-400 hover:bg-ink/[0.045] hover:text-ink">
          <Icon name="bell" className="h-[17px] w-[17px]" />
          <span className="absolute right-[7px] top-[7px] h-1.5 w-1.5 rounded-full bg-amber-400" />
        </button>
      </div>

      <div className="px-3 pt-2">
        <button className="flex h-8 w-full items-center gap-2 rounded-[8px] border border-ink/[0.08] bg-white px-2.5 text-[13px] text-ink-400 hover:border-ink/[0.14]">
          <Icon name="search" className="h-[15px] w-[15px]" />
          <span className="flex-1 text-left">Search</span>
          <kbd className="font-sans text-[11.5px] text-ink-300">⌘K</kbd>
        </button>
      </div>

      <nav className="mt-3 flex-1 overflow-y-auto px-3 pb-3" aria-label="Main">
        <ul className="space-y-px">
          {NAV.map((it) => {
            const active = pathname === it.href;
            return (
              <li key={it.name}>
                <Link
                  href={it.href}
                  aria-current={active ? 'page' : undefined}
                  className={`${row} ${active ? 'bg-ink/[0.065] font-semibold text-ink' : 'font-medium text-ink-600 hover:bg-ink/[0.04] hover:text-ink'}`}
                >
                  <span className={active ? 'text-ink' : 'text-ink-400 group-hover:text-ink-600'}>
                    <Icon name={it.icon} className="h-[17px] w-[17px]" />
                  </span>
                  <span className="flex-1">{it.name}</span>
                  {it.count && (
                    <span className={`oc-num text-[12px] font-semibold ${it.alert ? 'text-amber' : 'text-ink-400'}`}>{it.count}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex items-center justify-between px-2 pb-1">
          <p className="text-[12px] font-medium text-ink-400">Lanes</p>
          <button aria-label="Add lane" className="grid h-5 w-5 place-items-center rounded text-ink-300 hover:bg-ink/[0.05] hover:text-ink-600">
            <Icon name="plus" className="h-3.5 w-3.5" />
          </button>
        </div>
        <ul className="space-y-px">
          {LANE_NAV.map((l) => (
            <li key={l.name}>
              <a href="#" className={`${row} font-medium text-ink-600 hover:bg-ink/[0.04] hover:text-ink`}>
                <span className="grid h-[17px] w-[17px] place-items-center">
                  <i className="h-[7px] w-[7px] rounded-[2px]" style={{ background: l.color }} />
                </span>
                <span className="flex-1 truncate">{l.name}</span>
                <span className={`oc-num text-[12px] ${l.late ? 'font-semibold text-amber' : 'text-ink-300'}`}>{l.trucks}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-ink/[0.06] px-3 py-2">
        <a href="#" className={`${row} font-medium text-ink-600 hover:bg-ink/[0.04] hover:text-ink`}>
          <Icon name="gear" className="h-[17px] w-[17px] text-ink-400" />
          Settings
        </a>
        <a href="#" className={`${row} font-medium text-ink-600 hover:bg-ink/[0.04] hover:text-ink`}>
          <Icon name="help" className="h-[17px] w-[17px] text-ink-400" />
          Help and shortcuts
        </a>
        <button className="mt-1.5 flex w-full items-center gap-2.5 rounded-[9px] px-2 py-1.5 text-left hover:bg-ink/[0.045]">
          <Avatar size={30} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13.5px] font-semibold leading-tight text-ink">Abdellah Raissouni</span>
            <span className="block truncate text-[12px] leading-tight text-ink-400">Operations lead</span>
          </span>
          <Icon name="chevrons" className="h-3.5 w-3.5 text-ink-300" />
        </button>
      </div>
    </aside>
  );
}
