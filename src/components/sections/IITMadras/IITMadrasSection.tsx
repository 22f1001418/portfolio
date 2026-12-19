import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { LearningArc } from "@/components/sections/IITMadras/LearningArc";
import { StudentToTA } from "@/components/sections/IITMadras/StudentToTA";
import { iitMadras } from "@/content/education";
import { experience } from "@/content/experience";

const ta = experience.find((r) => r.id === "iitm-ta")!;

export function IITMadrasSection() {
  return (
    <section
      id="iit-madras"
      className="scroll-mt-24 bg-[linear-gradient(to_bottom,var(--color-paper),var(--color-cream)_12%,var(--color-cream)_88%,var(--color-paper))] px-5 py-20 sm:px-8 md:px-16 md:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="mb-12 max-w-2xl md:mb-14">
          <EditorialHeading>
            IIT Madras: where I learned
            <br />— and then started teaching.
          </EditorialHeading>
        </Reveal>

        <Reveal delay={0.1} className="mb-16">
          <LearningArc />
        </Reveal>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <Reveal delay={0.15} className="md:col-span-7">
            <p className="mb-6 max-w-xl font-body text-lg leading-relaxed text-ink-muted">
              {iitMadras.credential} at {iitMadras.institution} ({iitMadras.start}–
              {iitMadras.end}) — and, for a year in the middle of it, a Teaching Assistant.
            </p>
            <ul className="space-y-4 border-t border-ink/10 pt-6 font-body text-ink-muted">
              {ta.highlights.map((h) => (
                <li key={h} className="flex gap-4">
                  <span aria-hidden="true" className="text-data">
                    →
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className="md:col-span-5">
            <div className="rounded-2xl border border-ink/10 bg-paper p-8">
              <h3 className="mb-1 font-display text-2xl font-bold text-ink">
                Teaching Assistant
              </h3>
              <p className="mb-1 font-body text-base font-semibold text-pitch">{ta.org}</p>
              <p className="mb-6 font-body text-sm text-ink-muted">
                {ta.location} · {ta.start} — {ta.end}
              </p>
              <p className="font-body text-ink-muted">
                The emphasis was never prestige — it was moving from consumer of knowledge to
                communicator of it.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-16 max-w-2xl">
          <StudentToTA />
        </Reveal>
      </div>
    </section>
  );
}
