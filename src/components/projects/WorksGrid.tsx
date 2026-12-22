"use client";

import { motion } from "framer-motion";
import { useDeferredValue, useEffect, useState, type ReactNode } from "react";
import { FilterPills } from "@/components/primitives/FilterPills";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { LabGrid } from "@/components/sections/Lab/LabGrid";
import { labEntries, labGroups } from "@/content/lab";
import { projectCategories, projects } from "@/content/projects";
import type { LabGroup, Project, ProjectCategory } from "@/types/content";

type View = "projects" | "labs";

const VIEWS: { id: View; label: string; count: number }[] = [
  { id: "projects", label: "Projects", count: projects.length },
  { id: "labs", label: "Labs", count: labEntries.length },
];

const AREAS = [
  { id: "all" as const, label: "All projects", count: projects.length },
  ...projectCategories
    .map((c) => ({ ...c, count: projects.filter((p) => p.category === c.id).length }))
    .filter((c) => c.count > 0),
];

const TOPICS = [
  { id: "all" as const, label: "All labs", count: labEntries.length },
  ...labGroups.map((g) => ({ ...g, count: labEntries.filter((e) => e.group === g.id).length })),
];

/** Every project as the same framed card. One you can see running leads, full width. */
function ProjectCards({ shown }: { shown: Project[] }) {
  return (
    <ul className="grid grid-cols-1 gap-f21 sm:grid-cols-2">
      {[...shown]
        .sort((a, b) => Number(!!b.preview) - Number(!!a.preview))
        .map((p) => (
          <li key={p.slug} className={p.preview ? "sm:col-span-2" : undefined}>
            <ProjectCard project={p} wide={!!p.preview} golden />
          </li>
        ))}
    </ul>
  );
}

/** Everything he has built, one kind at a time. The hash keeps the choice (/works#labs), so it can be linked to. */
export function WorksGrid({ title }: { title: ReactNode }) {
  const [view, setView] = useState<View>("projects");
  const [area, setArea] = useState<ProjectCategory | "all">("all");
  const [topic, setTopic] = useState<LabGroup | "all">("all");

  useEffect(() => {
    const read = () => {
      if (window.location.hash === "#labs") setView("labs");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  // The switch and filters move at once; the cards behind them follow a moment later, so a tap never waits for them.
  const shownView = useDeferredValue(view);
  const shownArea = useDeferredValue(area);
  const shownTopic = useDeferredValue(topic);

  const choose = (next: View) => {
    setView(next);
    history.replaceState(null, "", next === "labs" ? "#labs" : window.location.pathname);
  };

  return (
    <>
      {/* The big choice sits with the title; the finer one in the rail. */}
      <div className="mb-f13 flex flex-col gap-f21 border-b border-ink/10 pb-f21 sm:mb-f34 sm:flex-row sm:pb-f34 sm:items-end sm:justify-between">
        {title}
        <FilterPills
          id="works-view"
          label="Show projects or labs"
          variant="segment"
          options={VIEWS}
          value={view}
          onChange={choose}
          className="w-full sm:w-[300px]"
        />
      </div>

      {/* Side rail to content is 1 : 2φ, so the pictures get the room. */}
      <div className="grid grid-cols-1 gap-f21 lg:grid-cols-[minmax(0,1fr)_minmax(0,3.236fr)] lg:gap-f55">
      <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
        <div className="max-lg:-mx-5 max-lg:px-4 sm:max-lg:-mx-8 sm:max-lg:px-7 md:max-lg:-mx-16 md:max-lg:px-[60px] lg:-ml-4">
          {view === "projects" ? (
            <FilterPills id="works-area" label="Filter projects by area" variant="rail" options={AREAS} value={area} onChange={setArea} />
          ) : (
            <FilterPills id="works-topic" label="Filter labs by topic" variant="rail" options={TOPICS} value={topic} onChange={setTopic} />
          )}
        </div>
      </div>

      <motion.div
        key={`${shownView}-${shownView === "projects" ? shownArea : shownTopic}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="min-w-0"
      >
        <h2 className="sr-only">{shownView === "projects" ? "Projects" : "Labs"}</h2>
        {shownView === "projects" ? (
          <ProjectCards shown={shownArea === "all" ? projects : projects.filter((p) => p.category === shownArea)} />
        ) : (
          <LabGrid entries={shownTopic === "all" ? labEntries : labEntries.filter((e) => e.group === shownTopic)} />
        )}
      </motion.div>
      </div>
    </>
  );
}
