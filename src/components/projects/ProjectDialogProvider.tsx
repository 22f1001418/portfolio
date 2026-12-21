"use client";

import { AnimatePresence } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { projectBySlug } from "@/content/projects";
import { ProjectDialog } from "@/components/projects/ProjectDialog";
import { useScrollLock } from "@/lib/useScrollLock";

type OpenOptions = {
  /** The card it was opened from: the pop-up grows out of it, goes back into it, and hands focus back to it. */
  opener?: HTMLElement | null;
};

type Ctx = {
  open: (slug: string, options?: OpenOptions) => void;
};

const ProjectDialogContext = createContext<Ctx | null>(null);

export function useProjectDialog() {
  const ctx = useContext(ProjectDialogContext);
  if (!ctx) throw new Error("useProjectDialog must be used inside <ProjectDialogProvider>");
  return ctx;
}

/** Holds which project is open and renders its dialog. The URL hash mirrors it (#pylens), so a project can be linked to. */
export function ProjectDialogProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ slug: string; opener: HTMLElement | null } | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const prevHashRef = useRef("");

  const open = useCallback((slug: string, options: OpenOptions = {}) => {
    if (!projectBySlug(slug)) return;
    openerRef.current = options.opener ?? null;
    prevHashRef.current = window.location.hash;
    history.replaceState(null, "", `#${slug}`);
    setState({ slug, opener: openerRef.current });
  }, []);

  const close = useCallback(() => {
    setState(null);
    const prev = prevHashRef.current;
    history.replaceState(null, "", prev && !projectBySlug(prev.slice(1)) ? prev : window.location.pathname);
    // Back to the card that opened it, once the card is interactive again.
    const opener = openerRef.current;
    if (opener) requestAnimationFrame(() => opener.focus({ preventScroll: true }));
  }, []);

  // A shared link (#slug) opens that project on arrival.
  useEffect(() => {
    const fromHash = () => {
      const slug = window.location.hash.slice(1);
      if (slug && projectBySlug(slug)) {
        prevHashRef.current = "";
        setState({ slug, opener: null });
      } else {
        setState(null);
      }
    };
    fromHash();
    // A link to another project on the same page (#slug) only changes the hash.
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  // The page behind stays put while a project is open.
  useScrollLock(state !== null);

  const project = state ? projectBySlug(state.slug) : undefined;
  // Never changes, so opening a project does not redraw every card on the page.
  const value = useMemo(() => ({ open }), [open]);

  return (
    <ProjectDialogContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {project && state ? (
          <ProjectDialog key={project.slug} project={project} opener={state.opener} onClose={close} />
        ) : null}
      </AnimatePresence>
    </ProjectDialogContext.Provider>
  );
}
