'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const links = [
  { name: 'Product', href: '/features' },
  { name: 'Network', href: '/supply-chain' },
  { name: 'Suppliers', href: '/suppliers' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export function Wordmark({ light = false, size = 'md' }: { light?: boolean; size?: 'sm' | 'md' }) {
  const s = size === 'sm' ? 26 : 30;
  return (
    <span className="flex items-center gap-2.5">
      <span
        className={`grid place-items-center rounded-[9px] ${light ? 'bg-white/10 ring-1 ring-white/15' : 'bg-violet-50 ring-1 ring-violet-100'}`}
        style={{ width: s + 4, height: s + 4 }}
      >
        <Image
          src={light ? '/logo/logo-icon-light-transparent.png' : '/logo/logo-icon-dark-transparent.png'}
          alt=""
          width={s}
          height={s}
          className="h-[72%] w-[72%]"
        />
      </span>
      <span className={`font-tight text-[19px] font-semibold tracking-[-0.03em] ${light ? 'text-white' : 'text-ink'}`}>
        OramaChain
      </span>
    </span>
  );
}

export default function Header({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const dark = tone === 'dark' && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,color] duration-300 ${
        dark ? 'bg-transparent' : 'oc-glass shadow-[0_.5px_0_rgba(23,20,43,.12)]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 md:px-8">
        <Link href="/" aria-label="OramaChain home">
          <Wordmark light={dark} />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-3.5 py-2 text-[14px] font-medium tracking-[-0.01em] transition-colors ${
                  dark
                    ? active
                      ? 'text-white'
                      : 'text-white/70 hover:text-white'
                    : active
                    ? 'text-ink'
                    : 'text-ink-400 hover:text-ink'
                }`}
              >
                {l.name}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/login"
            className={`rounded-full px-3.5 py-2 text-[14px] font-medium ${dark ? 'text-white/80 hover:text-white' : 'text-ink-600 hover:text-ink'}`}
          >
            Log in
          </Link>
          <Link
            href="/contact"
            className={`rounded-full px-4 py-2 text-[14px] font-semibold tracking-[-0.01em] transition-colors ${
              dark ? 'bg-white text-ink-900 hover:bg-white/90' : 'bg-ink text-white hover:bg-ink-800'
            }`}
          >
            Book a demo
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className={`grid h-10 w-10 place-items-center rounded-full md:hidden ${dark ? 'text-white' : 'text-ink'}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 h-[1.6px] w-5 rounded bg-current transition-all ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 h-[1.6px] w-5 rounded bg-current transition-all ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
          </span>
        </button>
      </div>

      {open && (
        <div className="oc-glass fixed inset-x-0 bottom-0 top-16 z-40 px-5 pt-4 md:hidden">
          <nav className="divide-y divide-ink/10 overflow-hidden rounded-2xl bg-white" aria-label="Mobile">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between px-4 py-3.5 text-[17px] text-ink">
                {l.name}
                <svg width="8" height="13" viewBox="0 0 8 13" fill="none" className="text-ink-300">
                  <path d="M1.5 1.5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Link href="/login" className="rounded-xl bg-white py-3 text-center text-[16px] font-medium text-ink">
              Log in
            </Link>
            <Link href="/contact" className="rounded-xl bg-ink py-3 text-center text-[16px] font-semibold text-white">
              Book a demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
