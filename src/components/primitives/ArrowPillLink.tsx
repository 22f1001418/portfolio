"use client";

import { AnimateIcon } from "@animate-ui/react/icons";
import Link from "next/link";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";

/** The dark "see everything" button under a selection, with how many there are. */
export function ArrowPillLink({ href, label, count }: { href: string; label: string; count: number }) {
  return (
    <AnimateIcon animateOnHover asChild>
      <Link
        href={href}
        className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-ink py-2 pr-2 pl-5 font-body text-sm font-semibold text-paper transition-[box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-14px_rgba(13,23,48,0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy"
      >
        {label}
        <span className="font-mono text-xs text-paper/65">{count}</span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-energy text-ink">
          <AnimatedIcon icon="arrow-right" size={14} playOnView={false} />
        </span>
      </Link>
    </AnimateIcon>
  );
}
