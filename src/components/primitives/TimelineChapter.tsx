import Image from "next/image";
import type { IconName } from "@/components/icons/AnimatedIcon";
import { RailMarker } from "@/components/sections/CareerStory/RailMarker";
import type { Role } from "@/types/content";
import { cn } from "@/lib/cn";

const ROLE_ICONS: Record<string, IconName> = {
  "credence-hardware": "trending-up",
  "school-erp": "chart-column",
  zidio: "sparkles",
  "iitm-ta": "graduation-cap",
  scaler: "layers",
};

/** One role on the story line. The line splits the row in the golden ratio: when and where on the left, what on the right. */
export function TimelineChapter({ role }: { role: Role }) {
  const current = role.status === "current";
  const year = role.start.match(/\d{4}/)?.[0] ?? role.start;

  return (
    <article className="relative grid grid-cols-1 pl-12 md:grid-cols-[minmax(0,1fr)_89px_minmax(0,1.618fr)] md:pl-0">
      {/* Marker on the line: empty until the ball reaches it */}
      <RailMarker
        icon={ROLE_ICONS[role.id] ?? "layers"}
        current={current}
        className="top-0 left-4 h-9 w-9 -translate-x-1/2 md:left-[calc((100%-89px)*0.382+44.5px)] md:h-12 md:w-12"
      />

      <div className="hidden text-right md:block">
        <p
          aria-hidden="true"
          className={cn(
            "font-display text-5xl leading-[48px] font-semibold tracking-tighter tabular-nums",
            current ? "text-energy" : "text-pitch/25",
          )}
        >
          {year}
        </p>
        <p className="mt-2 font-mono text-meta font-medium text-ink">
          {role.start} — {role.end}
        </p>
        <p className="mt-0.5 font-body text-sm text-ink-muted">{role.location}</p>
      </div>

      <div
        className={cn(
          "md:col-start-3",
          current ? "rounded-3xl bg-sky p-f21 max-md:-mt-2 md:-mt-3 md:p-f34" : "border-b border-ink/10 pb-f21 md:pb-f34",
        )}
      >
        <h3 className="font-display text-xl leading-snug font-semibold text-balance text-ink sm:text-2xl">{role.title}</h3>
        <p className="mt-1 flex items-center gap-2 font-body text-[15px] font-semibold text-pitch">
          {role.logo ? (
            <Image
              src={role.logo}
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 shrink-0 rounded-md bg-white object-contain ring-1 ring-ink/10"
            />
          ) : null}
          {role.org}
        </p>
        <p className="mt-1 font-mono text-meta text-ink-muted md:hidden">
          {role.start} — {role.end}
        </p>
        <p className="mt-f13 max-w-[55ch] font-body leading-relaxed text-pretty text-ink-muted">{role.summary}</p>
        <ul className="mt-f13 flex flex-wrap gap-2">
          {role.tags.map((tag) => (
            <li
              key={tag}
              className={cn("rounded-full px-2.5 py-1 font-mono text-xs text-ink-muted", current ? "bg-paper" : "bg-mist")}
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
