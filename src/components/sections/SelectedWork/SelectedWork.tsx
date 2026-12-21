import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { WorkCarousel } from "@/components/projects/WorkCarousel";
import { featuredProjects, projects } from "@/content/projects";

/** Picked projects in a sideways row. Each opens its full write-up; the rest live on /works. */
export function SelectedWork() {
  return (
    <section
      id="work"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-8 md:px-16 md:py-28"
    >
      <Reveal className="mb-6 max-w-2xl md:mb-8">
        <EditorialHeading>The question, the mess, and the approach.</EditorialHeading>
      </Reveal>

      <Reveal delay={0.08}>
        <WorkCarousel projects={featuredProjects} total={projects.length} />
      </Reveal>
    </section>
  );
}
