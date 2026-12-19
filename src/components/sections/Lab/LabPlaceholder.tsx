import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { ExperimentCard } from "@/components/primitives/ExperimentCard";
import { Reveal } from "@/components/primitives/Reveal";
import { DevProcessJoke } from "@/components/sections/Lab/DevProcessJoke";
import { labEntries } from "@/content/lab";

export function LabPlaceholder() {
  return (
    <section id="lab" className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-8 md:px-16 md:py-28">
      <Reveal className="mb-12 max-w-2xl md:mb-14">
        <EditorialHeading>Where the unfinished curiosity lives.</EditorialHeading>
        <p className="mt-5 font-body text-base leading-relaxed sm:text-lg text-ink-muted">
          Tiny ML experiments, data visualizations, cricket analyses, notebooks, prototypes, and
          the occasional interesting failure — the stuff that doesn&apos;t make it into Selected
          Work but is still worth showing.
        </p>
      </Reveal>

      {labEntries.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {labEntries.map((entry) => (
            <ExperimentCard key={entry.title} entry={entry} />
          ))}
        </div>
      ) : (
        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-dashed border-ink/20 p-12 text-center">
            <p className="mb-2 font-mono text-xs tracking-widest text-ink-muted uppercase">
              No entries yet
            </p>
            <p className="mx-auto max-w-md font-body text-ink-muted">
              This corner is genuinely empty right now — no invented experiments here. Real
              notebooks and prototypes will land as they happen. Ask me what I&apos;m tinkering
              with in the meantime.
            </p>
          </div>
        </Reveal>
      )}

      <Reveal delay={0.15} className="mt-16 max-w-xl">
        <DevProcessJoke />
      </Reveal>
    </section>
  );
}
