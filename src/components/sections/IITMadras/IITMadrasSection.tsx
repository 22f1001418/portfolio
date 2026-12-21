import { ConceptIcon, type ConceptIconName } from "@/components/icons/ConceptIcon";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { LearningArc } from "@/components/sections/IITMadras/LearningArc";
import { StudentToTA } from "@/components/sections/IITMadras/StudentToTA";
import { iitMadras } from "@/content/education";
import { experience } from "@/content/experience";

const ta = experience.find((r) => r.id === "iitm-ta")!;

/** In the order of the highlights: mentoring, then teaching material. */
const HIGHLIGHT_ICONS: ConceptIconName[] = ["message-text", "book-open"];

export function IITMadrasSection() {
  return (
    <section
      id="iit-madras"
      className="scroll-mt-24 bg-[linear-gradient(to_bottom,var(--color-paper),var(--color-cream)_12%,var(--color-cream)_88%,var(--color-paper))] px-5 py-f55 sm:px-8 md:px-16 md:py-f89"
    >
      <div className="mx-auto max-w-[1072px]">
        <Reveal className="mb-f34 md:mb-f55">
          {/* The name leads; the rest of the sentence is one step down the scale and quieter. */}
          <EditorialHeading>
            IIT Madras:{" "}
            <span className="mt-2 block text-[clamp(1.375rem,5.8vw,2.125rem)] leading-[1.15] tracking-[-0.035em] text-ink/60">
              where I learned — and then started teaching.
            </span>
          </EditorialHeading>
        </Reveal>

        <Reveal delay={0.1} className="mb-f55">
          <LearningArc />
        </Reveal>

        <div className="grid grid-cols-1 gap-f34 md:items-start md:gap-f55 md:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)]">
          <Reveal delay={0.15}>
            <p className="mb-f21 max-w-xl font-serif text-lede text-ink">
              {iitMadras.credential} at {iitMadras.institution} ({iitMadras.start}–
              {iitMadras.end}) — and, for a year in the middle of it, a Teaching Assistant.
            </p>
            <ul className="divide-y divide-ink/10 border-t border-ink/10 font-body text-ink-muted">
              {ta.highlights.map((h, i) => (
                <li key={h} className="flex gap-4 py-f13">
                  <ConceptIcon name={HIGHLIGHT_ICONS[i] ?? "circle-check"} size={22} className="mt-0.5 shrink-0 text-pitch" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="rounded-3xl border border-ink/10 bg-paper p-f34 max-sm:p-f21">
              <h3 className="mb-1 font-display text-2xl font-semibold text-ink">
                Teaching Assistant
              </h3>
              <p className="mb-1 font-body text-base font-semibold text-pitch">{ta.org}</p>
              <p className="mb-f21 font-mono text-meta text-ink-muted">
                {ta.location}
                <br />
                {ta.start} — {ta.end}
              </p>
              <p className="font-body text-ink-muted">
                The emphasis was never prestige — it was moving from consumer of knowledge to
                communicator of it.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-f55 max-w-2xl">
          <StudentToTA />
        </Reveal>
      </div>
    </section>
  );
}
