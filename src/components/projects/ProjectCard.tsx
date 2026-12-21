"use client";

import { motion } from "framer-motion";
import { AnimatedIcon, IconHoverGroup } from "@/components/icons/AnimatedIcon";
import { useProjectDialog } from "@/components/projects/ProjectDialogProvider";
import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { CARD_RADIUS } from "@/components/projects/projectStyle";
import { cn } from "@/lib/cn";
import type { Project } from "@/types/content";

const EASE = [0.22, 1, 0.36, 1] as const;

/** A project as a matted print: its visual in a frame, its title beneath. The whole card opens the write-up, which grows out of it. */
export function ProjectCard({ project, className }: { project: Project; className?: string }) {
  const { open, openSlug } = useProjectDialog();
  const isOpen = openSlug === project.slug;

  return (
    <IconHoverGroup
      as="button"
      type="button"
      aria-haspopup="dialog"
      aria-label={`${project.title} — open project`}
      onClick={(e: React.MouseEvent<HTMLElement>) =>
        open(project.slug, { morph: true, opener: e.currentTarget })
      }
      className={cn(
        "group block h-full w-full text-left transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 focus-visible:outline-none motion-reduce:transition-none",
        isOpen && "pointer-events-none",
        className,
      )}
    >
      <motion.div
        layoutId={`project-card-${project.slug}`}
        transition={{ duration: 0.55, ease: EASE }}
        style={{ borderRadius: CARD_RADIUS }}
        className="flex h-full flex-col bg-paper p-2 shadow-[0_1px_2px_rgba(13,23,48,0.06)] ring-1 ring-ink/10 transition-shadow duration-500 group-hover:shadow-[0_28px_50px_-30px_rgba(13,23,48,0.5)] group-hover:ring-ink/15 group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-energy"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[16px]">
          <ProjectMedia project={project} />
        </div>

        <div className="flex flex-1 items-center justify-between gap-4 px-3 pt-4 pb-2.5">
          <h3 className="font-display text-[18px] leading-tight font-semibold tracking-tight text-balance text-ink sm:text-[19px]">
            {project.title}
          </h3>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink ring-1 ring-ink/12 transition-[background-color,color,rotate,box-shadow] duration-300 group-hover:-rotate-45 group-hover:bg-ink group-hover:text-paper group-hover:ring-ink"
          >
            <AnimatedIcon icon="arrow-right" size={15} playOnView={false} />
          </span>
        </div>
      </motion.div>
    </IconHoverGroup>
  );
}
