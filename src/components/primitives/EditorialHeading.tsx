import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

const VARIANTS = {
  // Fluid: "data stories." stays on one line on a 360px phone, and the hero
  // stays inside one laptop screen at 1280×720 instead of filling it.
  hero: "text-[clamp(2.5rem,12vw,3.75rem)] md:text-[clamp(3.4375rem,5.6vw,5.5625rem)] leading-[0.98] tracking-[-0.055em]",
  section:
    "text-[clamp(2.125rem,8.6vw,2.6875rem)] md:text-[clamp(2.6875rem,4.4vw,3.4375rem)] leading-[1.02] tracking-[-0.045em] text-balance",
  /** One step down, for sections that support the main ones. */
  sub: "text-[clamp(1.625rem,6.8vw,2.125rem)] leading-[1.1] tracking-[-0.035em] text-balance",
} as const;

export function EditorialHeading({
  as: Component = "h2",
  variant = "section",
  className,
  children,
}: {
  as?: ElementType;
  variant?: keyof typeof VARIANTS;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Component
      className={cn(
        "font-display font-semibold text-ink",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </Component>
  );
}
