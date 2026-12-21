import { ArrowPillLink } from "@/components/primitives/ArrowPillLink";
import { Carousel } from "@/components/primitives/Carousel";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { Project } from "@/types/content";

/** Picked projects in a row you can drag; the button leads to all of them. */
export function WorkCarousel({ projects, total }: { projects: Project[]; total: number }) {
  return (
    <Carousel
      label="projects"
      itemClassName="w-[80vw] max-w-[400px] sm:w-[360px] lg:w-[390px]"
      items={projects.map((p) => ({ key: p.slug, node: <ProjectCard project={p} /> }))}
      action={<ArrowPillLink href="/works" label="All works" count={total} />}
    />
  );
}
