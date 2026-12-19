import Image from "next/image";
import { IconHoverGroup, type IconName } from "@/components/icons/AnimatedIcon";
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

/** One role on the career timeline. */
export function TimelineChapter({
  role,
  side,
  className,
}: {
  role: Role;
  side: "left" | "right";
  className?: string;
}) {
  const current = role.status === "current";
  const left = side === "left";
  const icon = ROLE_ICONS[role.id] ?? "layers";
  const year = role.start.match(/\d{4}/)?.[0] ?? role.start;

  const card = (
    <IconHoverGroup
      as="article"
      className={cn(
        "relative rounded-2xl border p-5 shadow-[0_1px_0_rgba(13,23,48,0.04)] transition-colors duration-500 ease-out hover:border-ink/30 sm:p-6",
        current ? "border-pitch/30 bg-sky/70" : "border-ink/10 bg-paper",
      )}
    >
      {/* Pointer toward the rail (tablet+) */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-8 hidden h-3 w-3 rotate-45 border md:block",
          current ? "border-pitch/30 bg-sky" : "border-ink/10 bg-paper",
          left ? "-right-[7px] border-b-0 border-l-0" : "-left-[7px] border-t-0 border-r-0",
        )}
      />

      <h3 className="font-display text-xl leading-snug font-bold text-ink sm:text-2xl">
        {role.title}
      </h3>
      <p className="mt-1.5 flex items-center gap-2 font-body text-sm font-semibold text-pitch">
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
      <p className="mb-3 font-body text-sm text-ink-muted md:hidden">
        {role.start} — {role.end}
      </p>
      <div className="mb-2 hidden md:block" />
      <p className="font-body text-[15px] leading-relaxed text-ink-muted">{role.summary}</p>

      <ul className="mt-3 flex flex-wrap gap-2">
        {role.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-mist px-2.5 py-1 font-mono text-[10px] tracking-wider text-ink-muted uppercase"
          >
            {tag}
          </li>
        ))}
      </ul>
    </IconHoverGroup>
  );

  // The other side of the rail: a big year stamp, the dates, and where.
  const when = (
    <div className={cn("hidden pt-3 md:block", left ? "text-left" : "text-right")}>
      <p
        aria-hidden="true"
        className={cn(
          "font-display text-6xl leading-none font-bold tracking-tighter",
          current ? "text-energy/35" : "text-pitch/12",
        )}
      >
        {year}
      </p>
      <p className="mt-2 font-display text-lg leading-tight font-bold text-ink">
        {role.start} — {role.end}
      </p>
      <p className="mt-1 font-body text-sm text-ink-muted">
        {role.location}
      </p>
    </div>
  );

  return (
    <div
      className={cn(
        "relative grid grid-cols-1 pl-12 md:grid-cols-[minmax(0,1fr)_88px_minmax(0,1fr)] md:pl-0",
        className,
      )}
    >
      {/* Marker on the rail: empty until the ball reaches it */}
      <RailMarker
        icon={icon}
        current={current}
        className="top-5 left-4 h-9 w-9 -translate-x-1/2 md:top-6 md:left-1/2 md:h-12 md:w-12"
      />

      {left ? (
        <>
          {card}
          <span className="hidden md:block" />
          {when}
        </>
      ) : (
        <>
          {when}
          <span className="hidden md:block" />
          {card}
        </>
      )}
    </div>
  );
}
