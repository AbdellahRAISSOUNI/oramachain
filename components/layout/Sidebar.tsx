'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export type IconName =
  | 'home' | 'chart' | 'network' | 'box' | 'route' | 'truck'
  | 'supplier' | 'spark' | 'stack' | 'doc' | 'gear' | 'search' | 'map' | 'more';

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
    more: <><circle cx="6" cy="12" r="1.5" fill="currentColor" /><circle cx="12" cy="12" r="1.5" fill="currentColor" /><circle cx="18" cy="12" r="1.5" fill="currentColor" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {d[name]}
    </svg>
  );
}

export const NAV: { group: string; items: { name: string; href: string; icon: IconName; badge?: string }[] }[] = [
  {
    group: 'Overview',
    items: [
      { name: 'Corridor', href: '/dashboard', icon: 'home' },
      { name: 'Analytics', href: '#', icon: 'chart' },
    ],
  },
  {
    group: 'Network',
    items: [
      { name: 'Supply chain', href: '/supply-chain', icon: 'network' },
      { name: 'Shipments', href: '/shipment-tracking', icon: 'box', badge: '3' },
      { name: 'Routes', href: '/route-optimization', icon: 'route' },
      { name: 'Fleet', href: '#', icon: 'truck' },
    ],
  },
  {
    group: 'Partners',
    items: [
      { name: 'Suppliers', href: '/suppliers', icon: 'supplier' },
      { name: 'Supplier picks', href: '/supplier-recommendations', icon: 'spark' },
    ],
  },
  {
    group: 'Workspace',
    items: [
      { name: 'Inventory', href: '#', icon: 'stack' },
      { name: 'Reports', href: '#', icon: 'doc' },
      { name: 'Settings', href: '#', icon: 'gear' },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[252px] flex-col border-r border-ink/[0.07] bg-[#FBFBFD] md:flex">
      <div className="flex h-[68px] items-center px-5">
        <Link href="/" className="flex items-center gap-2.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet">
          <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-ink-900 shadow-[inset_0_0_0_1px_rgba(255,255,255,.08)]">
            <Image src="/logo/logo-icon-light-transparent.png" alt="" width={22} height={22} className="h-[22px] w-[22px]" />
          </span>
          <span className="font-tight text-[17px] font-semibold tracking-[-0.02em] text-ink">OramaChain</span>
        </Link>
      </div>

      <div className="px-4">
        <label className="flex h-9 items-center gap-2 rounded-[10px] bg-ink/[0.045] px-3 text-[13.5px] text-ink-400 focus-within:ring-2 focus-within:ring-violet/40">
          <Icon name="search" className="h-4 w-4 shrink-0" />
          <input
            className="w-full bg-transparent text-ink placeholder:text-ink-400 focus:outline-none"
            placeholder="Search trucks and lanes"
            aria-label="Search"
          />
        </label>
      </div>

      <nav className="mt-4 flex-1 overflow-y-auto px-3 pb-4" aria-label="Main">
        {NAV.map((g) => (
          <div key={g.group} className="mb-4">
            <p className="px-2.5 pb-1.5 text-[12px] font-medium text-ink-400">{g.group}</p>
            <ul className="space-y-0.5">
              {g.items.map((it) => {
                const active = pathname === it.href;
                return (
                  <li key={it.name}>
                    <Link
                      href={it.href}
                      aria-current={active ? 'page' : undefined}
                      className={`group flex h-9 items-center gap-2.5 rounded-[10px] px-2.5 text-[14px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet ${
                        active
                          ? 'bg-white font-semibold text-ink shadow-[0_1px_2px_rgba(23,20,43,.06),0_0_0_1px_rgba(23,20,43,.06)]'
                          : 'font-medium text-ink-600 hover:bg-ink/[0.04] hover:text-ink'
                      }`}
                    >
                      <span className={active ? 'text-violet' : 'text-ink-400 group-hover:text-ink-600'}>
                        <Icon name={it.icon} />
                      </span>
                      <span className="flex-1">{it.name}</span>
                      {it.badge && (
                        <span className="oc-num grid h-5 min-w-[20px] place-items-center rounded-full bg-amber-50 px-1.5 text-[11.5px] font-semibold text-amber">
                          {it.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="mx-3 mb-3 rounded-[14px] bg-white p-3 shadow-[0_0_0_1px_rgba(23,20,43,.06)]">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[linear-gradient(140deg,#7B5CFF,#2EC4C6)] text-[13px] font-semibold text-white">
            DC
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13.5px] font-semibold text-ink">David Chen</p>
            <p className="truncate text-[12.5px] text-ink-400">Supply chain manager</p>
          </div>
          <span className="text-ink-300">
            <Icon name="more" className="h-4 w-4" />
          </span>
        </div>
      </div>
    </aside>
  );
}
