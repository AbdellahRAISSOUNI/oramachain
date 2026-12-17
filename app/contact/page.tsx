'use client';

import { useState } from 'react';
import Header from '../../components/Header';

const field =
  'mt-1.5 w-full rounded-[12px] bg-white px-4 py-3 text-[15px] text-ink shadow-[0_0_0_1px_rgba(23,20,43,.12)] outline-none transition placeholder:text-ink-400 focus:shadow-[0_0_0_2px_#6B46F5]';

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <Header />
      <main className="min-h-screen bg-page">
        <div className="mx-auto grid max-w-[1120px] gap-14 px-5 pb-28 pt-36 md:grid-cols-[minmax(0,1fr)_480px] md:gap-20 md:px-8 md:pt-44">
          <section>
            <h1 className="font-tight text-[40px] font-semibold leading-[1.04] tracking-[-0.045em] text-ink md:text-[60px]">
              Bring a week of deliveries.
            </h1>
            <p className="mt-5 max-w-[440px] text-[17px] leading-relaxed text-ink-600 md:text-[19px]">
              Send us your routes and delivery slots. In a 30 minute call we put them on the map and show you which trucks would have needed you, and when.
            </p>
            <dl className="mt-10 grid max-w-[440px] gap-5 text-[15px]">
              <div className="flex gap-4 border-t border-ink/10 pt-4">
                <dt className="w-28 shrink-0 text-ink-400">Where</dt>
                <dd className="text-ink">Tangier, Morocco</dd>
              </div>
              <div className="flex gap-4 border-t border-ink/10 pt-4">
                <dt className="w-28 shrink-0 text-ink-400">Reply</dt>
                <dd className="text-ink">Within one working day</dd>
              </div>
              <div className="flex gap-4 border-t border-ink/10 pt-4">
                <dt className="w-28 shrink-0 text-ink-400">Languages</dt>
                <dd className="text-ink">Arabic, French and English</dd>
              </div>
            </dl>
          </section>

          <section className="rounded-[20px] bg-white p-6 shadow-[0_0_0_1px_rgba(23,20,43,.06),0_30px_60px_-40px_rgba(23,20,43,.35)] md:p-8">
            {sent ? (
              <div className="py-16 text-center" role="status">
                <h2 className="font-tight text-[24px] font-semibold tracking-[-0.025em] text-ink">Request sent</h2>
                <p className="mt-2 text-[15px] text-ink-600">We will reply within one working day to set a time.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="grid gap-5"
              >
                <h2 className="font-tight text-[22px] font-semibold tracking-[-0.025em] text-ink">Book a demo</h2>
                <label className="text-[14px] font-medium text-ink">
                  Name
                  <input required className={field} autoComplete="name" />
                </label>
                <label className="text-[14px] font-medium text-ink">
                  Work email
                  <input required type="email" className={field} placeholder="you@company.ma" autoComplete="email" />
                </label>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-[14px] font-medium text-ink">
                    Company
                    <input className={field} autoComplete="organization" />
                  </label>
                  <label className="text-[14px] font-medium text-ink">
                    Trucks on the road
                    <select className={field} defaultValue="10 to 50">
                      <option>Under 10</option>
                      <option>10 to 50</option>
                      <option>50 to 200</option>
                      <option>Over 200</option>
                    </select>
                  </label>
                </div>
                <label className="text-[14px] font-medium text-ink">
                  Your main lanes
                  <textarea rows={3} className={field} placeholder="For example Tanger Med to Fès, daily" />
                </label>
                <button type="submit" className="mt-1 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-ink/90">
                  Book a demo
                </button>
              </form>
            )}
          </section>
        </div>
      </main>
    </>
  );
}
