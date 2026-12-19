import { AnimatedIcon, IconHoverGroup, type IconName } from "@/components/icons/AnimatedIcon";
import type { CaseStory, Role } from "@/types/content";
import { cn } from "@/lib/cn";

/** Per-role cover: a gradient band in the India palette and an icon, so the four cards read as a set but each… */
const ROLE_STYLE: Record<string, { icon: IconName; cover: string; ink: string }> = {
  "iitm-ta": {
    icon: "library",
    cover: "bg-[linear-gradient(135deg,#0b3a8e_0%,#1f6fe5_100%)]",
    ink: "text-paper",
  },
  zidio: {
    icon: "sparkles",
    cover: "bg-[linear-gradient(135deg,#ff8f1f_0%,#ffb866_100%)]",
    ink: "text-ink",
  },
  "school-erp": {
    icon: "chart-column",
    cover: "bg-[linear-gradient(135deg,#1f6fe5_0%,#7fb0ff_100%)]",
    ink: "text-paper",
  },
  "credence-hardware": {
    icon: "trending-up",
    cover: "bg-[linear-gradient(135deg,#0d1730_0%,#26365e_100%)]",
    ink: "text-paper",
  },
};

const FALLBACK_STYLE = {
  icon: "layers" as IconName,
  cover: "bg-[linear-gradient(135deg,#0d1730,#26365e)]",
  ink: "text-paper",
};

/** One case study: a cover band (who, when, what kind), the question as the headline, the approach, and the… */
export function ProjectStory({ caseStory, role }: { caseStory: CaseStory; role: Role }) {
  const style = ROLE_STYLE[role.id] ?? FALLBACK_STYLE;

  return (
    <IconHoverGroup
      as="article"
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(13,23,48,0.55)]"
    >
      {/* Cover band */}
      <header className={cn("relative isolate overflow-hidden px-6 pt-6 pb-5 sm:px-7", style.cover, style.ink)}>
        {/* Oversized icon as the cover art, bleeding off the corner */}
        <span
          aria-hidden="true"
          className="absolute -right-4 -bottom-6 -z-10 opacity-20 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6"
        >
          <AnimatedIcon icon={style.icon} size={128} playOnView={false} />
        </span>
        {/* Stitched seam, the ball's, across the cover */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px border-b border-dashed border-current opacity-30"
        />

        <div className="flex items-start justify-between gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/30 backdrop-blur-sm">
            <AnimatedIcon icon={style.icon} size={21} />
          </span>
        </div>
        <p className="mt-5 font-display text-lg leading-tight font-bold">{role.org}</p>
        <p className="mt-1 font-body text-sm opacity-80">
          {role.start} — {role.end}
        </p>
      </header>

      {/* Story */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="mb-3 font-display text-lg leading-snug font-bold text-balance text-ink sm:text-xl">
          {caseStory.question}
        </h3>
        <p className="mb-5 line-clamp-3 font-body text-sm leading-relaxed text-ink-muted transition-all group-hover:line-clamp-none">{caseStory.approach}</p>

        <div className="mt-auto">
          <p className="mb-5 border-l-[3px] border-energy pl-4 font-body text-sm leading-relaxed font-medium text-ink">
            {caseStory.outcome}
          </p>
          <ul className="flex flex-wrap gap-2">
            {caseStory.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-mist px-2.5 py-1 font-mono text-[10px] tracking-wider text-ink-muted uppercase"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </IconHoverGroup>
  );
}
