"use client";

import { AnimatePresence } from "framer-motion";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useProjectDialog } from "@/components/projects/ProjectDialogProvider";
import { LabDrawer } from "@/components/sections/Lab/LabDrawer";
import { useScrollLock } from "@/lib/useScrollLock";
import type { LabEntry } from "@/types/content";

/** Opens labs in the bottom drawer. Its arrows skip through `all`. Render `drawer` once, anywhere. */
export function useLabDrawer(all: LabEntry[]): {
  openLab: (entry: LabEntry, opener: HTMLElement) => void;
  drawer: ReactNode;
} {
  const { open: openWriteUp } = useProjectDialog();
  const [state, setState] = useState<{ index: number; direction: 1 | -1 } | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  useScrollLock(state !== null);

  const close = useCallback(() => {
    setState(null);
    requestAnimationFrame(() => openerRef.current?.focus({ preventScroll: true }));
  }, []);

  const openLab = (entry: LabEntry, opener: HTMLElement) => {
    openerRef.current = opener;
    setState({ index: all.indexOf(entry), direction: 1 });
  };

  const skip = (direction: 1 | -1) =>
    setState((s) => (s ? { index: (s.index + direction + all.length) % all.length, direction } : s));

  const entry = state ? all[state.index] : undefined;

  // On <body>, so no animated parent can trap a fixed layer.
  const drawer =
    typeof document === "undefined"
      ? null
      : createPortal(
          <AnimatePresence>
            {state && entry ? (
              <LabDrawer
                key="lab-drawer"
                entry={entry}
                direction={state.direction}
                position={{ index: state.index, total: all.length }}
                onSkip={skip}
                onClose={close}
                onWriteUp={(slug) => {
                  setState(null);
                  openWriteUp(slug, { opener: openerRef.current });
                }}
              />
            ) : null}
          </AnimatePresence>,
          document.body,
        );

  return { openLab, drawer };
}
