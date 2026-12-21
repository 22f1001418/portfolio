import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { WorkCarousel } from "@/components/projects/WorkCarousel";
import { featuredProjects, projects } from "@/content/projects";

/** Picked projects in a sideways row. Each opens its full write-up; the rest live on /works. */
export function SelectedWork() {
  return (
    <section
      id="work"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-f55 sm:px-8 md:px-16 md:py-f89"
    >
      <Reveal className="mb-f21 max-w-2xl md:mb-f34">
        <EditorialHeading>The question, the mess, and the approach.</EditorialHeading>
      </Reveal>

      <Reveal delay={0.08}>
        <WorkCarousel projects={featuredProjects} total={projects.length} />
      </Reveal>
    </section>
  );
}
