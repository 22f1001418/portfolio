import type { IconName } from "@/components/icons/AnimatedIcon";
import { FlowCard } from "@/components/primitives/FlowCard";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { SkillFolders } from "@/components/sections/ThingsIKnow/SkillFolders";
import { workingTraits } from "@/content/skills";

const TRAIT_ICONS: Record<string, IconName> = {
  Curious: "search",
  "Hands-on": "hammer",
  Patient: "hourglass",
  Organized: "layout-dashboard",
  "People-first": "heart",
  "Always improving": "trending-up",
};

export function ThingsIKnow() {
  return (
    <section
      id="things-i-know"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-8 md:px-16 md:py-28"
    >
      <Reveal className="mb-12 max-w-2xl md:mb-14">
        <EditorialHeading>Things I&apos;ve learned to make computers do.</EditorialHeading>
      </Reveal>

      <Reveal>
        <SkillFolders />
      </Reveal>

      <div className="mt-16 border-t border-ink/10 pt-12">
        <Reveal className="mb-10">
          <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">How I work</h3>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {workingTraits.map((trait, i) => (
            <Reveal key={trait.label} delay={i * 0.06} className="h-full">
              <FlowCard
                layout="row"
                lift={false}
                size="sm"
                titleAs="h4"
                icon={TRAIT_ICONS[trait.label] ?? "sparkles"}
                tint="bg-blush text-sunset"
                title={trait.label}
                body={trait.body}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
