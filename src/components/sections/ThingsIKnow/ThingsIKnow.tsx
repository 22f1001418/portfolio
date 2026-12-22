import type { IconName } from "@/components/icons/AnimatedIcon";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { HowIWork } from "@/components/sections/ThingsIKnow/HowIWork";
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
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-f55 sm:px-8 md:px-16 md:py-f89"
    >
      <Reveal className="mb-f34 max-w-2xl md:mb-f55">
        <EditorialHeading>Things I&apos;ve learned to make computers do.</EditorialHeading>
      </Reveal>

      <Reveal>
        <SkillFolders />
      </Reveal>

      <div className="mt-f55 border-t border-ink/10 pt-f34">
        <Reveal className="mb-f21">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">How I work</h3>
        </Reveal>
        <Reveal>
          <HowIWork traits={workingTraits.map((t) => ({ ...t, icon: TRAIT_ICONS[t.label] ?? "sparkles" }))} />
        </Reveal>
      </div>
    </section>
  );
}
