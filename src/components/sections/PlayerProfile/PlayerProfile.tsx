import type { IconName } from "@/components/icons/AnimatedIcon";
import { FlowCard } from "@/components/primitives/FlowCard";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";

const FRAGMENTS: {
  icon: IconName;
  tint: string;
  span: string;
  title: string;
  body: string;
}[] = [
  {
    icon: "search",
    tint: "bg-sky text-data",
    span: "lg:col-span-2",
    title: "Curious by default",
    body: "I like knowing why something works, not merely that it works.",
  },
  {
    icon: "cricket-helmet",
    tint: "bg-blush text-ball",
    span: "lg:col-span-2",
    title: "Cricket occupies unreasonable amounts of brain space",
    body: "Sports analytics is where a long-standing obsession and my work with data start colliding.",
  },
  {
    icon: "graduation-cap",
    tint: "bg-pitch/10 text-pitch",
    span: "lg:col-span-2",
    title: "I teach",
    body: "As a Teaching Assistant at IIT Madras, I've cared almost as much about explaining an idea clearly as discovering it.",
  },
  {
    icon: "hammer",
    tint: "bg-energy/25 text-ink",
    span: "lg:col-span-3",
    title: "I build things",
    body: "Models, dashboards, and the occasional PostgreSQL query at inconvenient hours.",
  },
  {
    icon: "rocket",
    tint: "bg-sky text-data",
    span: "md:col-span-2 lg:col-span-3",
    title: "Still exploring",
    body: "I'm ambitious about where data and sports analytics can take me — I'm just not pretending the story's finished.",
  },
];

export function PlayerProfile() {
  return (
    <section
      id="profile"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-f55 sm:px-8 md:px-16 md:py-f89"
    >
      <Reveal className="mb-f34 max-w-2xl md:mb-f55">
        <EditorialHeading>So, who is this guy?</EditorialHeading>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
        {FRAGMENTS.map((fragment, i) => (
          <Reveal key={fragment.title} delay={i * 0.06} className={fragment.span}>
            <FlowCard
              icon={fragment.icon}
              tint={fragment.tint}
              title={fragment.title}
              body={fragment.body}
              className="max-md:flex-row max-md:p-5"
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
