import Image from "next/image";
import type { IconName } from "@/components/icons/AnimatedIcon";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { FlowCard } from "@/components/primitives/FlowCard";
import { Reveal } from "@/components/primitives/Reveal";
import { currentRole } from "@/content/experience";

const REFLECTIONS: { label: string; body: string; icon: IconName; tint: string }[] = [
  {
    icon: "layers",
    tint: "bg-pitch text-white",
    label: "What I work on",
    body: "Data science curriculum and subject-matter depth for Scaler's learners.",
  },
  {
    icon: "lightbulb",
    tint: "bg-data text-white",
    label: "What I think about",
    body: "How to make a statistical or ML concept click for someone seeing it for the first time.",
  },
  {
    icon: "book-open",
    tint: "bg-data-light text-ink",
    label: "What I'm learning because of the role",
    body: "That translating deep technical material into something someone can actually use is a different skill than knowing the material yourself.",
  },
];

export function CurrentWork() {
  return (
    <section
      id="current-work"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-f34 sm:px-8 md:px-16 md:py-f55"
    >
      <Reveal className="mb-f34">
        <EditorialHeading className="mb-3">
          {currentRole.title},
          <br />
          <span className="inline-flex items-center gap-[0.24em] whitespace-nowrap">
            {currentRole.logo ? (
              <Image
                src={currentRole.logo}
                alt=""
                width={100}
                height={100}
                className="h-[0.86em] w-[0.86em] shrink-0 rounded-[0.2em] bg-white object-contain ring-1 ring-ink/10"
              />
            ) : null}
            {currentRole.org}
          </span>
        </EditorialHeading>
        <p className="flex flex-wrap gap-x-f34 font-mono text-meta text-ink-muted">
          <span>{currentRole.location}</span>
          <span>
            {currentRole.start} — {currentRole.end}
          </span>
        </p>
      </Reveal>

      {/* Below lg the icon sits beside the text, so the stacked cards stay short. The last card has the most to say. */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr_1.5fr]">
        {REFLECTIONS.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.08} className="h-full">
            <FlowCard
              icon={item.icon}
              tint={item.tint}
              title={item.label}
              body={item.body}
              className="max-lg:flex-row max-lg:p-5"
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
