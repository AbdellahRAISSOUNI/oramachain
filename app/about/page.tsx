import Header from '../../components/Header';
import Closing from '../../components/home/Closing';
import CorridorMap, { LANES } from '../../components/brand/CorridorMap';

const BELIEFS = [
  {
    t: 'One corridor, known well',
    b: 'We started with the road from Tanger Med to Al Hoceima: its climbs over the Rif, its coast road, its checkpoints. Knowing one region in detail beats a map of the whole world drawn thin.',
  },
  {
    t: 'Dispatchers decide',
    b: 'OramaChain works out the options and the times. The person who knows the driver and the client makes the call, with one tap.',
  },
  {
    t: 'Quiet until it matters',
    b: 'Forty-two trucks on time need nobody. The screen stays calm and only lights up for the one that will miss its slot.',
  },
];

export default function About() {
  return (
    <>
      <Header />
      <main className="bg-page">
        <section className="mx-auto max-w-[1120px] px-5 pb-16 pt-36 md:px-8 md:pb-24 md:pt-44">
          <h1 className="max-w-[760px] font-tight text-[40px] font-semibold leading-[1.04] tracking-[-0.045em] text-ink md:text-[64px]">
            Built in Tangier, for the trucks that leave its port every morning.
          </h1>
          <p className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-ink-600 md:text-[19px]">
            Most delays on the northern corridor are known an hour before they happen: a hold at Oued Laou, a queue at the port gate, a slow climb after Bab Taza. OramaChain puts that hour back in your dispatchers' hands.
          </p>
        </section>

        <section className="px-5 md:px-8">
          <div className="relative mx-auto h-[320px] max-w-[1120px] overflow-hidden rounded-[20px] bg-[#110D27] shadow-[0_30px_80px_-40px_rgba(17,13,39,.6)] md:h-[460px]">
            <CorridorMap variant="night" lanes={LANES} viewBox="880 430 1260 700" k={1.2} className="h-full w-full" />
          </div>
        </section>

        <section className="mx-auto max-w-[1120px] px-5 pb-28 pt-20 md:px-8 md:pb-36 md:pt-28">
          <h2 className="font-tight text-[28px] font-semibold tracking-[-0.03em] text-ink md:text-[36px]">What we hold to</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {BELIEFS.map((x) => (
              <div key={x.t} className="border-t border-ink/10 pt-5">
                <h3 className="font-tight text-[20px] font-semibold leading-tight tracking-[-0.02em] text-ink">{x.t}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-ink-600">{x.b}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Closing />
    </>
  );
}
