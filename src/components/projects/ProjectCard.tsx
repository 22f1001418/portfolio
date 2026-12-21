"use client";

import { motion } from "framer-motion";
import { AnimatedIcon, IconHoverGroup } from "@/components/icons/AnimatedIcon";
import { useProjectDialog } from "@/components/projects/ProjectDialogProvider";
import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { CARD_RADIUS } from "@/components/projects/projectStyle";
import { cn } from "@/lib/cn";
import { useFinePointer } from "@/lib/useFinePointer";
import type { Project } from "@/types/content";

const EASE = [0.22, 1, 0.36, 1] as const;

/** A project as a matted print: its picture in a frame, its name and one short line beneath. The whole card opens the write-up, which grows out of it. */
export function ProjectCard({
  project,
  wide = false,
  className,
}: {
  project: Project;
  /** Full-row version, with a wider picture. */
  wide?: boolean;
  className?: string;
}) {
  const { open } = useProjectDialog();
  // Growing out of the card means measuring the page as it opens: fine with a mouse, slow on a phone, which gets a sheet.
  const morph = useFinePointer();

  return (
    <IconHoverGroup
      as="button"
      type="button"
      aria-haspopup="dialog"
      aria-label={`${project.title} — open project`}
      onClick={(e: React.MouseEvent<HTMLElement>) =>
        open(project.slug, { morph, opener: e.currentTarget })
      }
      className={cn(
        "group block h-full w-full text-left transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 focus-visible:outline-none motion-reduce:transition-none",
        className,
      )}
    >
      <motion.div
        layoutId={morph ? `project-card-${project.slug}` : undefined}
        transition={{ duration: 0.55, ease: EASE }}
        style={{ borderRadius: CARD_RADIUS }}
        className="flex h-full flex-col bg-paper p-1.5 shadow-[0_1px_2px_rgba(13,23,48,0.06)] ring-1 ring-ink/10 transition-shadow duration-500 group-hover:shadow-[0_2px_4px_rgba(13,23,48,0.04),0_21px_34px_-13px_rgba(13,23,48,0.18)] group-hover:ring-ink/15 group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-energy"
      >
        <div className={cn("relative overflow-hidden rounded-[18px]", wide ? "aspect-[4/3] sm:aspect-[2/1]" : "aspect-[4/3]")}>
          <ProjectMedia project={project} sizes={wide ? "(min-width: 1024px) 870px, 112vw" : undefined} />
        </div>

        <div className="flex flex-1 items-end justify-between gap-4 px-3 pt-4 pb-3">
          <div className="flex min-w-0 flex-col self-stretch">
            <h3
              className={cn(
                "font-display text-lg leading-tight font-semibold tracking-[-0.02em] text-balance text-ink sm:text-xl",
                wide && "sm:text-2xl",
              )}
            >
              {project.title}
            </h3>
            <p className="mt-1 font-body text-[15px] leading-normal text-ink-muted">{project.short}</p>
          </div>
          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink ring-1 ring-ink/12 transition-[background-color,color,rotate,box-shadow] duration-300 group-hover:-rotate-45 group-hover:bg-ink group-hover:text-paper group-hover:ring-ink"
          >
            <AnimatedIcon icon="arrow-right" size={17} />
          </span>
        </div>
      </motion.div>
    </IconHoverGroup>
  );
}
