"use client";

import { AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { projectBySlug } from "@/content/projects";
import { ProjectDialog } from "@/components/projects/ProjectDialog";

type OpenOptions = {
  /** Grow the dialog out of the card that opened it (the card must share layoutId). */
  morph?: boolean;
  opener?: HTMLElement | null;
};

type Ctx = {
  openSlug: string | null;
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
  const [state, setState] = useState<{ slug: string; morph: boolean } | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const prevHashRef = useRef("");
  const lenis = useLenis();

  const open = useCallback((slug: string, options: OpenOptions = {}) => {
    if (!projectBySlug(slug)) return;
    openerRef.current = options.opener ?? null;
    prevHashRef.current = window.location.hash;
    history.replaceState(null, "", `#${slug}`);
    setState({ slug, morph: options.morph ?? false });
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
        setState({ slug, morph: false });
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
  useEffect(() => {
    if (!state) return;
    lenis?.stop();
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      lenis?.start();
      root.style.overflow = prevOverflow;
    };
  }, [state, lenis]);

  const project = state ? projectBySlug(state.slug) : undefined;

  return (
    <ProjectDialogContext.Provider value={{ openSlug: state?.slug ?? null, open }}>
      {children}
      <AnimatePresence>
        {project && state ? (
          <ProjectDialog key={project.slug} project={project} morph={state.morph} onClose={close} />
        ) : null}
      </AnimatePresence>
    </ProjectDialogContext.Provider>
  );
}
