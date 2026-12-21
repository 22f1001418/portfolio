"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { AnimatedIcon, IconHoverGroup } from "@/components/icons/AnimatedIcon";
import { X } from "@/components/animate-ui/icons/x";
import { CARD_RADIUS } from "@/components/projects/projectStyle";
import { mediaGround } from "@/components/projects/ProjectMedia";
import { projectCategories } from "@/content/projects";
import { toolLogos, type ToolLogoName } from "@/content/toolLogos";
import { cn } from "@/lib/cn";
import type { Project } from "@/types/content";

const EASE = [0.22, 1, 0.36, 1] as const;
const KIND_LABEL: Record<Project["kind"], string> = {
  Personal: "Personal project",
  Teaching: "Built for teaching",
  Academic: "Academic project",
  Coursework: "Coursework",
  Client: "Client work",
};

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

function SectionTitle({ children }: { children: string }) {
  return <h3 className="mb-4 font-display text-xl font-bold tracking-tight text-ink">{children}</h3>;
}

/** One project, in full: grows out of its card, header in the card's colour, the write-up on paper beneath. */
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
  const titleId = `project-${project.slug}-title`;
  const category = projectCategories.find((c) => c.id === project.category)?.label;

  // Escape closes; Tab stays inside the dialog; focus starts on the close button.
  useEffect(() => {
    const t = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !sheetRef.current) return;
      const focusables = sheetRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const sheetMotion = morph
    ? { layoutId: `project-card-${project.slug}` }
    : {
        initial: { opacity: 0, y: 40, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 24, scale: 0.98 },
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
        transition={{ duration: 0.55, ease: EASE }}
        style={{ borderRadius: CARD_RADIUS } as CSSProperties}
        className={cn(
          "relative flex h-[94dvh] w-full max-w-[980px] flex-col overflow-hidden shadow-[0_40px_120px_-30px_rgba(13,23,48,0.6)] sm:h-auto sm:max-h-[90dvh]",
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

        <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.45, ease: EASE, delay: 0.12 }}
          >
            {/* Hero: the same visual as the card, larger. */}
            {project.preview ? (
              <div className="p-2.5 pb-0">
                <div
                  className={cn(
                    "relative h-[clamp(210px,40vh,380px)] overflow-hidden rounded-[18px]",
                    mediaGround(project),
                  )}
                >
                  <motion.div
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
                    className="absolute top-[11%] left-1/2 w-[88%] max-w-[880px] -translate-x-1/2 overflow-hidden rounded-t-[12px] shadow-[0_30px_70px_-30px_rgba(13,23,48,0.6)] ring-1 ring-ink/10"
                  >
                    <Image
                      src={project.preview.src}
                      alt={`Screenshot of ${project.title}`}
                      width={project.preview.width}
                      height={project.preview.height}
                      sizes="(min-width: 1024px) 880px, 90vw"
                      priority
                      className="block h-auto w-full"
                    />
                  </motion.div>
                </div>
              </div>
            ) : null}

            <header
              className={cn(
                "relative isolate overflow-hidden",
                project.preview
                  ? "px-6 pt-9 sm:px-10 sm:pt-11"
                  : cn(
                      "m-2.5 mb-0 rounded-[18px] px-6 pt-14 pb-10 sm:px-8 sm:pt-16 sm:pb-12",
                      mediaGround(project),
                      "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(120%_80%_at_100%_0%,rgba(31,111,229,0.35),transparent_60%)]",
                    ),
              )}
            >
              <h2
                id={titleId}
                className="max-w-[18ch] pr-12 font-display text-[clamp(2rem,5.5vw,3.25rem)] leading-[0.95] font-bold tracking-tight text-balance uppercase"
              >
                {project.title}
              </h2>
              <p className="mt-5 max-w-2xl font-body text-lg leading-relaxed opacity-80 sm:text-xl">
                {project.tagline}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.live ? (
                  <IconHoverGroup
                    as="a"
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-energy px-5 py-2.5 font-body text-sm font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy"
                  >
                    Open live site
                    <AnimatedIcon icon="external-link" size={15} playOnView={false} />
                  </IconHoverGroup>
                ) : null}
                {project.repo ? (
                  <IconHoverGroup
                    as="a"
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-body text-sm font-semibold ring-1 ring-current/25 transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy"
                  >
                    <svg viewBox="0 0 24 24" width={15} height={15} fill="currentColor" aria-hidden="true">
                      <path d={toolLogos.github.d} />
                    </svg>
                    View code
                  </IconHoverGroup>
                ) : null}
                <span className="font-body text-sm opacity-65">
                  {KIND_LABEL[project.kind]} · {project.year}
                </span>
              </div>
            </header>
          </motion.div>

          {/* The write-up */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.26 }}
            className="px-6 pt-12 pb-14 sm:px-10"
          >
            <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_250px] md:gap-12">
              <section>
                <SectionTitle>Overview</SectionTitle>
                <div className="space-y-4 font-body text-[16px] leading-relaxed text-ink-muted">
                  {project.overview.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </section>

              <aside className="space-y-8 md:border-l md:border-ink/10 md:pl-8">
                {project.stats?.length ? (
                  <dl className="space-y-5">
                    {project.stats.map((s) => (
                      <div key={s.label}>
                        <dt className="sr-only">{s.label}</dt>
                        <dd className="font-display text-3xl leading-none font-bold tracking-tight text-pitch">
                          {s.value}
                        </dd>
                        <dd className="mt-1.5 font-body text-sm text-ink-muted">{s.label}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}

                <div>
                  <h3 className="mb-3 font-display text-base font-bold text-ink">Stack</h3>
                  <ul className="flex flex-wrap gap-2">
                    {project.stack.map((name) => (
                      <StackChip key={name} name={name} />
                    ))}
                  </ul>
                </div>

                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 font-body text-sm">
                  <dt className="text-ink-muted">Type</dt>
                  <dd className="font-medium text-ink">{KIND_LABEL[project.kind]}</dd>
                  <dt className="text-ink-muted">Area</dt>
                  <dd className="font-medium text-ink">{category}</dd>
                  <dt className="text-ink-muted">Year</dt>
                  <dd className="font-medium text-ink">{project.year}</dd>
                </dl>
              </aside>
            </div>

            {/* How it works: the flow, left to right (top to bottom on phones). */}
            <section className="mt-14">
              <SectionTitle>How it works</SectionTitle>
              <ol
                className="grid gap-6 md:grid-cols-[repeat(var(--steps),minmax(0,1fr))] md:gap-7"
                style={{ "--steps": project.flow.length } as CSSProperties}
              >
                {project.flow.map((step, i) => (
                  <motion.li
                    key={step.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: EASE, delay: 0.4 + i * 0.06 }}
                    className="relative flex gap-3 rounded-2xl border border-ink/10 bg-mist/60 p-4 md:flex-col md:gap-0"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pitch font-mono text-xs font-semibold text-paper md:mb-3">
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-[15px] leading-tight font-bold text-ink">{step.label}</p>
                      <p className="mt-1.5 font-body text-[13px] leading-snug text-ink-muted">{step.detail}</p>
                    </div>
                    {i < project.flow.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-[21px] left-[26px] rotate-90 text-energy md:top-1/2 md:-right-[23px] md:bottom-auto md:left-auto md:-translate-y-1/2 md:rotate-0"
                      >
                        <AnimatedIcon icon="arrow-right" size={16} playOnView={false} />
                      </span>
                    ) : null}
                  </motion.li>
                ))}
              </ol>
            </section>

            <div className={cn("mt-14 grid gap-12", project.decisions?.length && "md:grid-cols-2")}>
              <section>
                <SectionTitle>What I built</SectionTitle>
                <ul className="space-y-3.5">
                  {project.built.map((item) => (
                    <li key={item.slice(0, 32)} className="flex gap-3 font-body text-[15px] leading-relaxed text-ink-muted">
                      <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-energy" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {project.decisions?.length ? (
                <section>
                  <SectionTitle>Decisions worth noting</SectionTitle>
                  <div className="space-y-4">
                    {project.decisions.map((d) => (
                      <div key={d.title} className="rounded-2xl border-l-[3px] border-data bg-sky/50 px-5 py-4">
                        <p className="font-display text-base font-bold text-ink">{d.title}</p>
                        <p className="mt-1.5 font-body text-[15px] leading-relaxed text-ink-muted">{d.body}</p>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
