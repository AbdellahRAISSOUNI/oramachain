import Header from '../../components/Header';
import Capabilities from '../../components/home/Capabilities';
import Closing from '../../components/home/Closing';
import CorridorMap, { LANES } from '../../components/brand/CorridorMap';

const STEPS = [
  { t: 'It reads what you already have', b: 'Your truck GPS, the port gate log and your delivery slots. Nothing new to install in the cab.' },
  { t: 'It watches every truck against its slot', b: 'Each arrival time is worked out again every minute, with traffic and checkpoint holds included.' },
  { t: 'It asks only when it matters', b: 'You hear about a truck when it is going to miss a slot, with the faster road already worked out.' },
];

export default function Product() {
  return (
    <>
      <Header tone="dark" />
      <main>
        <section data-header="dark" className="relative overflow-hidden bg-[#110D27] text-white">
          <div className="absolute inset-0 opacity-90">
            <CorridorMap variant="night" lanes={LANES} viewBox="760 330 1500 900" k={1.3} towns={false} className="h-full w-full" />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#110D27_0%,rgba(17,13,39,.88)_38%,rgba(17,13,39,0)_70%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(0deg,#110D27,rgba(17,13,39,0))]" />
          <div className="relative mx-auto flex min-h-[640px] max-w-[1120px] flex-col justify-end px-5 pb-20 pt-36 md:min-h-[720px] md:px-8 md:pb-28">
            <h1 className="max-w-[620px] font-tight text-[44px] font-semibold leading-[1.02] tracking-[-0.045em] md:text-[72px]">
              Six roads, forty-two trucks, one screen.
            </h1>
            <p className="mt-5 max-w-[480px] text-[17px] leading-relaxed text-white/70 md:text-[19px]">
              OramaChain follows every truck between Tanger Med and Al Hoceima and tells your dispatchers which ones need them.
            </p>
          </div>
        </section>

        <section className="bg-white px-5 pt-24 md:px-8 md:pt-32">
          <ol className="mx-auto grid max-w-[1120px] gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map((s, i) => (
              <li key={s.t} className="border-t border-ink/10 pt-5">
                <span className="oc-num font-tight text-[15px] font-semibold text-violet">{i + 1}</span>
                <h2 className="mt-2 font-tight text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink">{s.t}</h2>
                <p className="mt-2 text-[16px] leading-relaxed text-ink-600">{s.b}</p>
              </li>
            ))}
          </ol>
        </section>

        <Capabilities />
      </main>
      <Closing />
    </>
  );
}
