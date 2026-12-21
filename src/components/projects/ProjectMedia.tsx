import Image from "next/image";
import { toolLogos, type ToolLogoName } from "@/content/toolLogos";
import { cn } from "@/lib/cn";
import type { Project } from "@/types/content";

/** The ground behind a project's visual. Products sit on saffron, teaching tools on sky; work without a UI gets a dark plate. */
export function mediaGround(project: Project) {
  if (project.preview) {
    return project.category === "product"
      ? "bg-[linear-gradient(155deg,#fff1e2_0%,#ffd9b3_100%)]"
      : "bg-[linear-gradient(155deg,#eef3fd_0%,#c9d9f6_100%)]";
  }
  return project.category === "ai"
    ? "bg-pitch text-paper"
    : "bg-ink text-paper";
}

/** A dark plate for work without a screen: a soft floodlight in the corner. */
const PLATE_GLOW =
  "before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(120%_80%_at_100%_0%,rgba(31,111,229,0.35),transparent_60%)]";

function stackLogos(project: Project) {
  return project.stack
    .map((name) => (toolLogos as Record<string, (typeof toolLogos)[ToolLogoName]>)[name])
    .filter(Boolean)
    .slice(0, 5);
}

/** What a card shows instead of decoration: the real screenshot, or a datasheet of the pipeline and its headline number. */
export function ProjectMedia({ project, sizes }: { project: Project; sizes?: string }) {
  if (project.preview) {
    return (
      <div className={cn("absolute inset-0", mediaGround(project))}>
        <div className="absolute top-[14%] left-[9%] w-[112%] overflow-hidden rounded-tl-[10px] shadow-[0_30px_60px_-28px_rgba(13,23,48,0.55)] ring-1 ring-ink/10 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1.5 group-hover:-translate-y-1.5 motion-reduce:transition-none">
          <Image
            src={project.preview.src}
            alt=""
            width={project.preview.width}
            height={project.preview.height}
            sizes={sizes ?? "(min-width: 1024px) 420px, 85vw"}
            className="block h-auto w-full"
          />
        </div>
      </div>
    );
  }

  const stat = project.stats?.[0];
  const logos = stackLogos(project);
  const steps = project.flow.slice(0, 5);

  return (
    <div className={cn("absolute inset-0 flex flex-col p-5 sm:p-6", mediaGround(project), PLATE_GLOW)}>
      <div className="relative">
        {stat ? (
          <>
            <p className="font-display text-[clamp(2.25rem,4vw,2.75rem)] leading-none font-bold tracking-tight">
              {stat.value}
            </p>
            <p className="mt-1.5 max-w-[22ch] font-body text-[13px] leading-snug text-paper/60">{stat.label}</p>
          </>
        ) : (
          <ul className="flex gap-2.5" aria-hidden="true">
            {logos.map((l) => (
              <li
                key={l.title}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-paper/10 ring-1 ring-paper/15"
              >
                <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor" className="text-paper/85">
                  <path d={l.d} />
                </svg>
              </li>
            ))}
          </ul>
        )}
      </div>

      <ol className="relative mt-auto font-mono text-[11.5px] leading-none" aria-hidden="true">
        {steps.map((step, i) => (
          <li
            key={step.label}
            className="flex items-center gap-3 border-t border-paper/12 py-[7px] transition-colors duration-500"
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            <span className="w-5 text-energy">{String(i + 1).padStart(2, "0")}</span>
            <span className="truncate text-paper/85 group-hover:text-paper">{step.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
