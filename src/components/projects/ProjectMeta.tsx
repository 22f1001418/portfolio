import { ConceptIcon } from "@/components/icons/ConceptIcon";
import { projectKinds } from "@/components/projects/projectStyle";
import { cn } from "@/lib/cn";
import type { Project } from "@/types/content";

/** Whose project it was and when, in the small type used for facts. */
export function ProjectMeta({ project, className }: { project: Project; className?: string }) {
  const kind = projectKinds[project.kind];
  return (
    <span className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 font-mono sm:gap-x-4 text-meta text-ink-muted", className)}>
      <span className="inline-flex items-center gap-1.5">
        <ConceptIcon name={kind.icon} size={15} />
        {kind.label}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <ConceptIcon name="calendar" size={15} className="max-sm:hidden" />
        {project.year}
      </span>
    </span>
  );
}
