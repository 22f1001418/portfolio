import Image from "next/image";
import { ConceptIcon } from "@/components/icons/ConceptIcon";
import { cn } from "@/lib/cn";
import type { Project, ProjectCategory } from "@/types/content";

/** The colour behind a project's screen, by area. */
const GROUND: Record<ProjectCategory, string> = {
  product: "bg-[linear-gradient(155deg,#fff1e2_0%,#ffd9b3_100%)]",
  ai: "bg-[linear-gradient(155deg,#eef3fd_0%,#c9d9f6_100%)]",
  ml: "bg-[linear-gradient(155deg,#e4ecfb_0%,#a9c3f2_100%)]",
  teaching: "bg-[linear-gradient(155deg,#eef3fd_0%,#c9d9f6_100%)]",
  analytics: "bg-[linear-gradient(155deg,#f8f1e2_0%,#ecdcb9_100%)]",
};

const SCREEN =
  "absolute top-[11%] left-[7%] overflow-hidden rounded-tl-[10px] shadow-[0_8px_18px_-8px_rgba(13,23,48,0.35)] ring-1 ring-ink/10 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1.5 group-hover:-translate-y-1.5 motion-reduce:transition-none";

/** A project's picture: a screen set into a soft ground. It shows the real app, or else the project's icon and the steps it runs through. */
export function ProjectMedia({ project, sizes, eager = false }: { project: Project; sizes?: string; eager?: boolean }) {
  return (
    <div className={cn("absolute inset-0", GROUND[project.category])}>
      {project.preview ? (
        <div className={cn(SCREEN, "w-[112%]")}>
          <Image
            src={project.preview.src}
            alt=""
            loading={eager ? "eager" : "lazy"}
            width={project.preview.width}
            height={project.preview.height}
            sizes={sizes ?? "(min-width: 1024px) 420px, 85vw"}
            className="block h-auto w-full"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          // Runs past the bottom and right edges like the real screens do; the padding keeps its content clear of the crop.
          className={cn(
            SCREEN,
            "right-[-8px] bottom-[-8px] flex items-stretch gap-4 bg-ink pr-[calc(8px+7%)] pb-[calc(8px+6%)] pl-[7%] pt-[6%] text-paper",
          )}
        >
          <ol className="flex min-w-0 flex-1 flex-col">
            {project.flow.map((step, i) => (
              <li key={step.label} className="relative flex flex-1 items-center gap-3">
                {i < project.flow.length - 1 ? (
                  <span className="absolute top-1/2 left-[13px] h-full w-px bg-paper/20" />
                ) : null}
                <span className="relative flex h-[27px] w-[27px] shrink-0 items-center justify-center rounded-full bg-[#1c2a52] text-paper">
                  <ConceptIcon name={step.icon} size={15} />
                </span>
                <span className="truncate font-body text-sm leading-none font-medium text-paper/85">{step.label}</span>
              </li>
            ))}
          </ol>
          <span className="flex aspect-square w-[38%] max-w-[144px] shrink-0 items-center justify-center self-center rounded-full bg-energy text-ink">
            <ConceptIcon name={project.icon} size={64} className="h-[52%] w-[52%]" />
          </span>
        </div>
      )}
    </div>
  );
}
