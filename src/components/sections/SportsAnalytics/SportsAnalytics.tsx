import dynamic from "next/dynamic";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Marquee } from "@/components/primitives/Marquee";
import { Reveal } from "@/components/primitives/Reveal";
import { HiddenEighteen } from "@/components/sections/SportsAnalytics/HiddenEighteen";

// Code-split — this is well below the fold and has no bearing on LCP.
const WagonWheel = dynamic(
  () => import("@/components/sections/SportsAnalytics/WagonWheel").then((mod) => mod.WagonWheel),
  { loading: () => <div className="h-[340px] w-full max-w-[340px]" /> },
);

const TICKER_ITEMS = ["CRICKET", "DATA", "STRATEGY", "PATTERNS", "PERFORMANCE", "CURIOSITY"];

/** The original cricket section, kept in its structure — heading, the two kinds of opinions, the wagon wheel,… */
export function SportsAnalytics() {
  return (
    <section id="cricket" className="relative scroll-mt-24 bg-ink text-paper">
      <HiddenEighteen />
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 md:px-16 md:py-28">
        <Reveal className="mb-12 max-w-2xl md:mb-14">
          {/* bat, ball, stumps — the kit */}
          <div className="mb-6 flex items-center gap-2" aria-hidden="true">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-energy text-ink">
              <AnimatedIcon icon="cricket-bat" size={22} />
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ball text-paper">
              <AnimatedIcon icon="cricket-ball" size={20} />
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-paper/10 text-paper ring-1 ring-paper/15">
              <AnimatedIcon icon="wicket" size={20} />
            </span>
          </div>
          <EditorialHeading className="text-paper">
            Data is fun.
            <br />
            <span className="text-energy">Cricket makes it personal.</span>
          </EditorialHeading>
          <p className="mt-6 font-body text-base leading-relaxed text-paper/70 sm:text-lg">
            Machine learning is my playground, and sports analytics is where I&apos;m headed to
            leave my mark — cricket is where a long-standing obsession and a data career finally
            start pointing the same direction.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          {/* Sits immediately before the serious analytics content — the beat of self-awareness that earns the chart… */}
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-paper/15 bg-paper/[0.04] p-6 sm:p-8">
              <p className="mb-5 font-display text-lg font-bold text-paper">
                I have two kinds of opinions about cricket:
              </p>
              <ol className="space-y-4 font-body text-paper/85">
                <li className="flex items-center gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-data/20 text-data">
                    <AnimatedIcon icon="chart-line" size={18} />
                  </span>
                  <span>Data-backed opinions</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-energy/20 text-energy">
                    <AnimatedIcon icon="search" size={18} />
                  </span>
                  <span>Opinions for which I am currently looking for supporting data</span>
                </li>
              </ol>
              <p className="mt-6 border-t border-paper/10 pt-4 font-mono text-[11px] tracking-wide text-paper/40">
                confirmation_bias.py is still in development
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <WagonWheel />
          </Reveal>
        </div>
      </div>

      <div className="border-t border-paper/10 py-4 font-mono text-xs tracking-widest text-paper/50 uppercase">
        <Marquee items={TICKER_ITEMS} />
      </div>
    </section>
  );
}
