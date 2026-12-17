'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Sidebar, { Icon, IconName } from './Sidebar';

const TABS: { name: string; href: string; icon: IconName }[] = [
  { name: 'Corridor', href: '/dashboard', icon: 'home' },
  { name: 'Shipments', href: '/shipment-tracking', icon: 'box' },
  { name: 'Routes', href: '/route-optimization', icon: 'route' },
  { name: 'Network', href: '/supply-chain', icon: 'network' },
  { name: 'More', href: '/supplier-recommendations', icon: 'more' },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen bg-page text-ink">
      <Sidebar />
      <div className="md:pl-[240px]">
        <main className="mx-auto max-w-[1360px] px-4 pb-28 pt-3 md:px-8 md:pb-12 md:pt-7">{children}</main>
      </div>

      {/* Phone tab bar */}
      <nav
        aria-label="Tabs"
        className="oc-glass fixed inset-x-0 bottom-0 z-40 border-t border-ink/[0.08] pb-[max(env(safe-area-inset-bottom),18px)] md:hidden"
      >
        <ul className="grid grid-cols-5">
          {TABS.map((t) => {
            const active = pathname === t.href;
            return (
              <li key={t.name}>
                <Link
                  href={t.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex flex-col items-center gap-0.5 pt-2 text-[10.5px] font-medium ${
                    active ? 'text-violet' : 'text-ink-400'
                  }`}
                >
                  <Icon name={t.icon} className="h-[24px] w-[24px]" />
                  {t.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
