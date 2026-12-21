"use client";

import { motion } from "framer-motion";
import { startTransition, useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatedIcon, IconHoverGroup } from "@/components/icons/AnimatedIcon";
import { ConceptIcon } from "@/components/icons/ConceptIcon";
import { X } from "@/components/animate-ui/icons/x";
import { CARD_RADIUS } from "@/components/projects/projectStyle";
import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { ProjectMeta } from "@/components/projects/ProjectMeta";
import { projectCategories } from "@/content/projects";
import { toolLogos, type ToolLogoName } from "@/content/toolLogos";
import { cn } from "@/lib/cn";
import { useModalFocus } from "@/lib/useModalFocus";
import type { Project } from "@/types/content";

const EASE = [0.22, 1, 0.36, 1] as const;
function StackChip({ name }: { name: string }) {
  const logo = (toolLogos as Record<string, (typeof toolLogos)[ToolLogoName]>)[name];
  const label = logo ? logo.title : name;
  const fill = logo ? (logo.hex === "#000000" || logo.hex === "#0A0A0A" || logo.hex === "#010101" ? "var(--color-ink)" : logo.hex) : undefined;
  return (
    <li className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-paper py-1.5 pr-3 pl-2 font-body text-[13px] font-medium text-ink">
      {logo ? (
        <svg viewBox="0 0 24 24" width={14} height={14} fill={fill} aria-hidden="true">
          <path d={logo.d} />
        </svg>
      ) : (
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink/30" />
      )}
      {label}
    </li>
  );
}

function Stats({ stats }: { stats: NonNullable<Project["stats"]> }) {
  return (
    <ul className="mb-f21 flex flex-wrap gap-x-f34 gap-y-f13">
      {stats.map((s) => (
        <li key={s.label}>
          <span className="block font-display text-sub leading-none font-semibold tracking-[-0.04em] text-pitch tabular-nums">
            {s.value}
          </span>
          <span className="mt-1.5 block max-w-[16ch] font-body text-meta leading-snug text-ink-muted">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionTitle({ children }: { children: string }) {
  return <h3 className="mb-f13 font-display text-lede leading-tight font-semibold tracking-[-0.02em] text-ink">{children}</h3>;
}

/** The pipeline as a track: an icon per step on one line, left to right (top to bottom on phones). */
function FlowTrack({ flow }: { flow: Project["flow"] }) {
  return (
    <ol
      className="grid md:grid-cols-[repeat(var(--steps),minmax(0,1fr))] md:gap-x-f21"
      style={{ "--steps": flow.length } as CSSProperties}
    >
      {flow.map((step, i) => (
        <li key={step.label} className="relative flex gap-4 pb-f21 last:pb-0 md:block md:pb-0">
          {/* The line on to the next step. */}
          {i < flow.length - 1 ? (
            <span
              aria-hidden="true"
              className="absolute top-11 bottom-0 left-[21px] w-[2px] bg-pitch/20 md:top-[21px] md:right-[-21px] md:bottom-auto md:left-11 md:h-[2px] md:w-auto"
            />
          ) : null}
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pitch text-paper">
            <ConceptIcon name={step.icon} size={21} />
          </span>
          <div className="min-w-0 md:mt-f13">
            <p className="font-display text-base leading-tight font-semibold text-ink">{step.label}</p>
            <p className="mt-1 font-body text-sm leading-normal text-ink-muted">{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** One project, in full: grows out of its card with the same picture beside its name, then the write-up beneath. */
export function ProjectDialog({
  project,
  morph,
  onClose,
}: {
  project: Project;
  morph: boolean;
  onClose: () => void;
}) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const titleId = `project-${project.slug}-title`;
  const category = projectCategories.find((c) => c.id === project.category)?.label;

  useModalFocus(sheetRef, closeRef, onClose);

  // Phones: the header opens at once and the write-up below it follows, so a tap is answered straight away.
  const [full, setFull] = useState(morph);
  useEffect(() => {
    if (full) return;
    const t = setTimeout(() => startTransition(() => setFull(true)), 60);
    return () => clearTimeout(t);
  }, [full]);

  const sheetMotion = morph
    ? { layoutId: `project-card-${project.slug}` }
    : {
        initial: { transform: "translateY(100%)" },
        animate: { transform: "translateY(0%)" },
        exit: { transform: "translateY(100%)", transition: { duration: 0.26, ease: [0.4, 0, 1, 1] as const } },
      };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-ink/45 backdrop-blur-[3px]"
      />

      <motion.div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        {...sheetMotion}
        transition={{ duration: morph ? 0.55 : 0.42, ease: EASE }}
        style={{ borderRadius: CARD_RADIUS } as CSSProperties}
        className={cn(
          "relative flex h-[94dvh] w-full max-w-[1040px] flex-col overflow-hidden shadow-[0_40px_120px_-30px_rgba(13,23,48,0.6)] sm:h-auto sm:max-h-[90dvh]",
          // Phones: a sheet from the bottom edge, square at the bottom.
          "max-sm:!rounded-b-none",
          "bg-paper text-ink",
        )}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project"
          className="absolute top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-paper text-ink shadow-[0_8px_24px_-10px_rgba(13,23,48,0.5)] ring-1 ring-ink/10 transition-[background-color,color,transform] duration-300 hover:rotate-90 hover:bg-energy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-energy sm:top-5 sm:right-5"
        >
          <X size={20} animateOnHover />
        </button>

        {/* Once the header scrolls away, a slim bar keeps the name in view and the write-up clear of the close button. */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 z-10 flex h-[76px] items-center border-b border-ink/10 bg-paper pr-20 pl-f21 transition-[opacity,translate] duration-300 sm:h-[84px] sm:pl-[40px]",
            scrolled ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
          )}
        >
          <span className="truncate font-display text-lede font-semibold tracking-[-0.02em] text-ink">{project.title}</span>
        </div>

        <div
          data-lenis-prevent
          onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 260)}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <motion.div
            initial={morph ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            exit={morph ? { opacity: 0, transition: { duration: 0.12 } } : undefined}
            transition={{ duration: 0.45, ease: EASE, delay: 0.12 }}
          >
            {/* Name and picture share the row, 1 : 1.618, with the same picture as the card. */}
            <header className="m-1.5 mb-0 grid gap-f21 md:grid-cols-[minmax(0,1fr)_minmax(0,1.618fr)] md:items-center">
              <div className="group relative aspect-golden overflow-hidden rounded-[18px] md:order-2">
                <ProjectMedia project={project} sizes="(min-width: 768px) 720px, 110vw" />
              </div>

              <div className="px-f21 pt-2 sm:px-f34 md:pt-0 md:pr-0">
                <h2
                  id={titleId}
                  className="font-display text-[clamp(2.125rem,3.6vw,2.6875rem)]/[1.05] font-semibold tracking-[-0.045em] text-balance"
                >
                  {project.title}
                </h2>
                <p className="mt-f13 max-w-[34ch] font-serif text-lede leading-[1.4] text-ink-muted">{project.tagline}</p>

                <div className="mt-f21 flex flex-wrap items-center gap-2.5">
                  {project.live ? (
                    <IconHoverGroup
                      as="a"
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-energy px-5 font-body text-[15px] font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy"
                    >
                      Open live site
                      <AnimatedIcon icon="external-link" size={15} />
                    </IconHoverGroup>
                  ) : null}
                  {project.repo ? (
                    <IconHoverGroup
                      as="a"
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full px-5 font-body text-[15px] font-semibold ring-1 ring-current/25 transition-colors duration-300 hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy"
                    >
                      <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor" aria-hidden="true">
                        <path d={toolLogos.github.d} />
                      </svg>
                      View code
                    </IconHoverGroup>
                  ) : null}
                </div>
              </div>
            </header>
          </motion.div>

          {/* The write-up */}
          {full ? (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.26 }}
            className="px-f21 pt-f34 pb-f55 sm:px-[40px]"
          >
            <div className="grid gap-f34 md:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)] md:gap-f55">
              <section>
                <SectionTitle>Overview</SectionTitle>
                <div className="space-y-f13 font-body text-base leading-relaxed text-ink-muted">
                  {project.overview.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </section>

              <aside>
                {project.stats?.length ? (
                  <Stats stats={project.stats} />
                ) : null}
                <SectionTitle>Stack</SectionTitle>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((name) => (
                    <StackChip key={name} name={name} />
                  ))}
                </ul>
                <div className="mt-f21 flex flex-wrap gap-x-4 gap-y-1 border-t border-ink/10 pt-f13">
                  <ProjectMeta project={project} />
                  <span className="inline-flex items-center gap-1.5 font-mono text-meta text-ink-muted">
                    <ConceptIcon name="folder-tag" size={15} />
                    {category}
                  </span>
                </div>
              </aside>
            </div>

            <section className="mt-f34 rounded-3xl bg-sky/60 p-f21 sm:p-f34 max-sm:-mx-2">
              <SectionTitle>How it works</SectionTitle>
              <div className="pt-2">
                <FlowTrack flow={project.flow} />
              </div>
            </section>

            <div
              className={cn(
                "mt-f34 grid gap-f34 md:mt-f55",
                project.decisions?.length && "md:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)] md:gap-f55",
              )}
            >
              <section>
                <SectionTitle>What I built</SectionTitle>
                <ul className={cn("grid gap-f13", !project.decisions?.length && "md:grid-cols-2 md:gap-x-f55")}>
                  {project.built.map((item) => (
                    <li key={item.slice(0, 32)} className="flex gap-3 font-body text-[15px] leading-relaxed text-ink-muted">
                      <ConceptIcon name="circle-check" size={18} className="mt-[3px] shrink-0 text-data" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {project.decisions?.length ? (
                <section>
                  <SectionTitle>Decisions worth noting</SectionTitle>
                  <ul className="divide-y divide-ink/10">
                    {project.decisions.map((d) => (
                      <li key={d.title} className="flex gap-3 py-f13 first:pt-0 last:pb-0">
                        <ConceptIcon name="road-fork" size={20} className="mt-0.5 shrink-0 text-sunset" />
                        <div>
                          <p className="font-display text-base leading-snug font-semibold text-ink">{d.title}</p>
                          <p className="mt-1 font-body text-[15px] leading-relaxed text-ink-muted">{d.body}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>
          </motion.div>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}
