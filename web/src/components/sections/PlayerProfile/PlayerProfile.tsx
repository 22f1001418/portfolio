import { KitNumber } from "@/components/primitives/KitNumber";
import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionLabel } from "@/components/primitives/SectionLabel";

const FRAGMENTS = [
  {
    n: "01",
    emoji: "🔍",
    accent: "stroke-data",
    title: "Curious by default",
    body: "I like knowing why something works, not merely that it works.",
  },
  {
    n: "02",
    emoji: "🏏",
    accent: "stroke-ball",
    title: "Cricket occupies unreasonable amounts of brain space",
    body: "Sports analytics is where a long-standing obsession and my work with data start colliding.",
  },
  {
    n: "03",
    emoji: "🧑‍🏫",
    accent: "stroke-pitch",
    title: "I teach",
    body: "As a Teaching Assistant at IIT Madras, I've cared almost as much about explaining an idea clearly as discovering it.",
  },
  {
    n: "04",
    emoji: "🛠️",
    accent: "stroke-sunset",
    title: "I build things",
    body: "Models, dashboards, and the occasional PostgreSQL query at inconvenient hours.",
  },
  {
    n: "05",
    emoji: "🚀",
    accent: "stroke-data",
    title: "Still exploring",
    body: "I'm ambitious about where data and sports analytics can take me — I'm just not pretending the story's finished.",
  },
] as const;

export function PlayerProfile() {
  return (
    <section
      id="profile"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-24 md:px-16 md:py-32"
    >
      <Reveal className="mb-16 max-w-2xl">
        <SectionLabel>Player profile</SectionLabel>
        <EditorialHeading>So, who is this guy?</EditorialHeading>
      </Reveal>

      <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
        {FRAGMENTS.map((fragment, i) => (
          <Reveal
            key={fragment.n}
            delay={i * 0.08}
            className="group flex gap-6 rounded-2xl p-4 transition-colors hover:bg-mist/60"
          >
            <KitNumber value={fragment.n} strokeClassName={fragment.accent} />
            <div>
              <h3 className="mb-2 flex items-center gap-2 font-display text-xl font-bold text-ink">
                {fragment.title}
                <span aria-hidden="true" className="group-hover:wiggle inline-block text-base">
                  {fragment.emoji}
                </span>
              </h3>
              <p className="max-w-md font-body text-ink-muted">{fragment.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
