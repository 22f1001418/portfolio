import { AnimatedIcon, IconHoverGroup, type IconName } from "@/components/icons/AnimatedIcon";
import { cn } from "@/lib/cn";

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

/** An icon card: hovering plays the icon's own animation; the card can rise a little. */
export function FlowCard({
  icon,
  tint,
  title,
  body,
  layout = "stack",
  size = "md",
  lift = true,
  titleAs: Title = "h3",
  className,
}: {
  icon: IconName;
  /** Tile colours, e.g. "bg-sky text-data". */
  tint: string;
  title: string;
  body: string;
  layout?: "stack" | "row";
  size?: "md" | "sm";
  /** Rise on hover; off, the outline just darkens. */
  lift?: boolean;
  titleAs?: "h3" | "h4";
  className?: string;
}) {
  return (
    <IconHoverGroup
      as="article"
      className={cn(
        "group flex h-full border border-ink/10 bg-paper/70 transition-[transform,box-shadow,border-color] duration-500 hover:border-ink/25",
        lift && "hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-24px_rgba(13,23,48,0.45)]",
        EASE,
        layout === "row" ? "gap-4 rounded-2xl p-5" : "flex-col gap-4 rounded-3xl p-6 sm:p-7",
        className,
      )}
    >
      <span
        className={cn(
          "flex shrink-0 items-center justify-center transition-transform duration-500 group-hover:scale-110",
          size === "sm" ? "h-10 w-10 rounded-lg" : "h-11 w-11 rounded-xl",
          tint,
          EASE,
        )}
      >
        <AnimatedIcon icon={icon} size={size === "sm" ? 18 : 22} playOnView={false} />
      </span>

      <div className="min-w-0">
        <Title
          className={cn(
            "mb-2 font-display leading-snug font-semibold text-ink",
            size === "sm" ? "text-lg" : "text-xl",
          )}
        >
          {title}
        </Title>
        <p
          className={cn(
            "font-body leading-relaxed text-ink-muted",
            size === "sm" ? "text-sm" : "text-[15px]",
          )}
        >
          {body}
        </p>
      </div>
    </IconHoverGroup>
  );
}
