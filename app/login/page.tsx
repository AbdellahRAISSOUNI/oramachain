'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Mark from '../../components/brand/Mark';
import CorridorMap, { LANES } from '../../components/brand/CorridorMap';

const TRUCKS = [
  { id: 'a', lane: 'med-tng', dur: 16 },
  { id: 'b', lane: 'med-tet', dur: 14, begin: -5 },
  { id: 'c', lane: 'tet-alh', dur: 30, begin: -11 },
  { id: 'd', lane: 'chf-alh', dur: 26, begin: -3 },
  { id: 'e', lane: 'tng-lar', dur: 18, begin: -9 },
];

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Enter your work email and password to sign in.');
      return;
    }
    setError('');
    setBusy(true);
    setTimeout(() => router.push('/dashboard'), 700);
  };

  const field =
    'mt-1.5 block h-11 w-full rounded-[10px] bg-white px-3.5 text-[15px] text-ink shadow-[0_0_0_1px_rgba(23,20,43,.12)] outline-none transition placeholder:text-ink-300 focus:shadow-[0_0_0_2px_#6B46F5]';

  return (
    <div className="grid min-h-screen bg-page lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <main className="flex flex-col px-6 py-8 md:px-12">
        <Link href="/" className="flex items-center gap-2.5 self-start">
          <Mark size={30} />
          <span className="font-tight text-[19px] font-semibold tracking-[-0.03em] text-ink">OramaChain</span>
        </Link>

        <div className="mx-auto my-auto w-full max-w-[360px] py-12">
          <h1 className="font-tight text-[32px] font-semibold leading-tight tracking-[-0.035em] text-ink">Sign in</h1>
          <p className="mt-1.5 text-[15px] text-ink-600">Pick up where your team left off.</p>

          <form onSubmit={submit} className="mt-8 space-y-4" noValidate>
            <label className="block">
              <span className="text-[13.5px] font-medium text-ink">Work email</span>
              <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.ma" className={field} />
            </label>
            <label className="block">
              <span className="flex items-baseline justify-between text-[13.5px] font-medium text-ink">
                Password
                <a href="#" className="text-[13px] font-medium text-violet hover:underline">Forgot it?</a>
              </span>
              <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={field} />
            </label>
            {error && <p role="alert" className="text-[13.5px] text-amber">{error}</p>}
            <button
              type="submit"
              disabled={busy}
              className="h-11 w-full rounded-[10px] bg-ink text-[15px] font-semibold text-white transition hover:bg-ink-600 disabled:opacity-70"
            >
              {busy ? 'Signing in' : 'Sign in'}
            </button>
          </form>

          <p className="mt-8 text-[14px] text-ink-600">
            New to OramaChain? <Link href="/contact" className="font-medium text-violet hover:underline">Book a demo</Link>
          </p>
        </div>
      </main>

      <aside className="relative hidden overflow-hidden bg-[#110D27] lg:block">
        <CorridorMap variant="night" lanes={LANES} trucks={TRUCKS} viewBox="860 380 1300 1000" k={1.3} towns={false} className="absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-[linear-gradient(0deg,#110D27,rgba(17,13,39,0))]" />
        <figure className="absolute bottom-10 left-10 right-10 text-white">
          <p className="oc-num font-tight text-[44px] font-semibold leading-none tracking-[-0.035em]">24 of 42</p>
          <figcaption className="mt-2 text-[15px] text-white/65">trucks on the road right now, between Tanger Med and Al Hoceima</figcaption>
        </figure>
      </aside>
    </div>
  );
}
