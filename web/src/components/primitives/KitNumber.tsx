import { cn } from "@/lib/cn";

/**
 * A numeral in kit-number style: solid ink with a contrast outline, the way a
 * shirt number carries a border.
 *
 * Drawn as SVG rather than styled HTML because the effect needs the stroke
 * *outside* the glyph — `paint-order` gives that in SVG, whereas CSS
 * `-webkit-text-stroke` centres the stroke and eats into the letterform at
 * small sizes. Matches the numeral on <JerseyBack />.
 */
export function KitNumber({
  value,
  strokeClassName = "stroke-energy",
  className,
}: {
  value: string;
  strokeClassName?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 46"
      role="img"
      aria-label={value}
      className={cn("h-11 w-auto shrink-0 overflow-visible", className)}
    >
      <text
        x="32"
        y="38"
        textAnchor="middle"
        strokeWidth="6"
        className={cn("fill-ink font-display text-[42px] font-bold", strokeClassName)}
        style={{ letterSpacing: "0.06em", paintOrder: "stroke fill" }}
      >
        {value}
      </text>
    </svg>
  );
}
