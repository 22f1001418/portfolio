"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projectCategories, projects } from "@/content/projects";
import { cn } from "@/lib/cn";
import type { ProjectCategory } from "@/types/content";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Every project, filterable by area. */
export function WorksGrid() {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  const filters = [
    { id: "all" as const, label: "All", count: projects.length },
    ...projectCategories.map((c) => ({
      ...c,
      count: projects.filter((p) => p.category === c.id).length,
    })),
  ];

  return (
    <LayoutGroup>
      <div role="group" aria-label="Filter projects by area" className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={cn(
                "relative inline-flex items-center gap-2 rounded-full px-4 py-2 font-body text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-energy",
                active ? "text-paper" : "text-ink-muted ring-1 ring-ink/12 hover:text-ink hover:ring-ink/30",
              )}
            >
              {active ? (
                <motion.span
                  layoutId="works-filter-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 -z-10 rounded-full bg-ink"
                />
              ) : null}
              {f.label}
              <span className={cn("font-mono text-xs", active ? "text-energy" : "text-ink-muted/70")}>{f.count}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((project) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </LayoutGroup>
  );
}
