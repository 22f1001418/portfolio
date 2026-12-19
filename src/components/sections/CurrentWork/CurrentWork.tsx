import type { IconName } from "@/components/icons/AnimatedIcon";
import { FlowCard } from "@/components/primitives/FlowCard";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { currentRole } from "@/content/experience";

const REFLECTIONS: { label: string; body: string; icon: IconName }[] = [
  {
    icon: "layers",
    label: "What I work on",
    body: "Data science curriculum and subject-matter depth for Scaler's learners.",
  },
  {
    icon: "lightbulb",
    label: "What I think about",
    body: "How to make a statistical or ML concept click for someone seeing it for the first time.",
  },
  {
    icon: "book-open",
    label: "What I'm learning because of the role",
    body: "That translating deep technical material into something someone can actually use is a different skill than knowing the material yourself.",
  },
];

export function CurrentWork() {
  return (
    <section
      id="current-work"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-8 md:px-16 md:py-28"
    >
      <Reveal>
        <EditorialHeading className="mb-4">
          {currentRole.title}
          <br />
          {currentRole.org}
        </EditorialHeading>
        <p className="mb-10 font-mono text-xs text-ink-muted sm:text-sm md:mb-12">
          {currentRole.location} · {currentRole.start} — {currentRole.end}
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {REFLECTIONS.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.08} className="h-full">
            <FlowCard icon={item.icon} tint="bg-sky text-pitch" title={item.label} body={item.body} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
