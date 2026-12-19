import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

const VARIANTS = {
  // Fluid: fits a 360px phone without "DATA STORIES." running off-screen,
  // and stays inside one laptop screen at 1280×720 instead of filling it.
  hero: "text-[clamp(2.15rem,10vw,3.75rem)] md:text-[clamp(3.25rem,4.7vw,4.75rem)] leading-[0.94] tracking-tight",
  section:
    "text-[clamp(1.9rem,8vw,2.75rem)] md:text-[clamp(2.75rem,4.6vw,3.75rem)] leading-[0.98] tracking-tight text-balance",
  stat: "text-3xl leading-none tracking-tight",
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
        "font-display font-bold text-ink uppercase",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </Component>
  );
}
