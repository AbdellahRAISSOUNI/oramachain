import Link from 'next/link';
import Mark from '../brand/Mark';

export default function Closing() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink-900 px-5 py-24 text-center text-white md:px-8 md:py-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(107,70,245,.35),transparent_70%)]" />
        <div className="relative mx-auto max-w-[720px]">
          <Mark size={56} className="mx-auto" />
          <h2 className="mt-7 font-tight text-[34px] font-semibold leading-[1.06] tracking-[-0.035em] md:text-[52px]">
            See your own corridor, live.
          </h2>
          <p className="mx-auto mt-4 max-w-[520px] text-[17px] leading-relaxed text-white/65 md:text-[19px]">
            Bring a week of your deliveries. We will put them on the map and show you where the time goes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-ink transition hover:bg-white/90">
              Book a demo
            </Link>
            <Link href="/dashboard" className="rounded-full px-6 py-3 text-[15px] font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/10">
              Open the dashboard
            </Link>
          </div>
        </div>
      </section>
      <footer className="bg-ink-900 px-5 pb-10 text-[13.5px] text-white/50 md:px-8">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <span className="flex items-center gap-2.5 text-white/80">
            <Mark size={22} tile={false} />
            <span className="font-tight font-semibold tracking-[-0.02em]">OramaChain</span>
          </span>
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
            <Link href="/features" className="hover:text-white">Product</Link>
            <Link href="/supply-chain" className="hover:text-white">Network</Link>
            <Link href="/about" className="hover:text-white">About</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
          </nav>
          <p>Tangier, Morocco</p>
        </div>
      </footer>
    </>
  );
}
