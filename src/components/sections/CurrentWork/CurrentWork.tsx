import Image from "next/image";
import type { IconName } from "@/components/icons/AnimatedIcon";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { RoleGraph } from "@/components/sections/CurrentWork/RoleGraph";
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
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-f34 sm:px-8 md:px-16 md:py-f55"
    >
      <RoleGraph
        points={REFLECTIONS}
        heading={
          <Reveal>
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
                {/* The graph's line starts here; on phones, beside the location below. */}
                <span data-start aria-hidden="true" className="ml-[0.2em] hidden h-px w-px md:block" />
              </span>
            </EditorialHeading>
            <p className="relative flex flex-wrap gap-x-f34 pl-[72px] font-mono text-meta text-ink-muted md:pl-0">
              <span data-start aria-hidden="true" className="absolute top-0 left-[22px] h-[1.5em] w-9 md:hidden" />
              <span>{currentRole.location}</span>
              <span>
                {currentRole.start} — {currentRole.end}
              </span>
            </p>
          </Reveal>
        }
      />
    </section>
  );
}
