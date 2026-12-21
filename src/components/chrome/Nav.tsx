"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useCallback, useDeferredValue, useEffect, useRef, useState } from "react";
import { AnimatedIcon, type IconName } from "@/components/icons/AnimatedIcon";
import { Menu } from "@/components/animate-ui/icons/menu";
import { X } from "@/components/animate-ui/icons/x";
import { useGlideTo } from "@/components/chrome/SmoothScroll";
import { site } from "@/content/site";
import { navSections } from "@/lib/sections";
import { useActiveTab } from "@/lib/useActiveTab";
import { cn } from "@/lib/cn";

/** Corner menu. */

const NAV_ICONS: Record<string, IconName> = {
  profile: "user",
  work: "layers",
  cricket: "cricket-bat",
  story: "scoreboard",
  lab: "flame",
  contact: "mail",
};

/** Panel size: always a true quarter-circle, never wider or taller than the screen. */
function usePanelSize() {
  const [size, setSize] = useState({ w: 470, h: 470 });
  useEffect(() => {
    const measure = () => {
      const r = Math.round(Math.min(470, window.innerWidth * 0.94, window.innerHeight * 0.88));
      setSize({ w: r, h: r });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  return size;
}

export function Nav() {
  const [open, setOpen] = useState(false);
  // The panel opens on the tap itself; its rings and links are built right after, while it is already moving.
  const filled = useDeferredValue(open);
  const activeId = useActiveTab();
  const [hovered, setHovered] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { w: W, h: H } = usePanelSize();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const glideTo = useGlideTo();
  const router = useRouter();

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    setHovered(null);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes; focus moves to the current section's link when it opens.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const t = setTimeout(
      () =>
        (
          document.querySelector<HTMLAnchorElement>('#corner-menu a[aria-current="true"]') ??
          document.querySelector<HTMLAnchorElement>("#corner-menu a")
        )?.focus({ preventScroll: true }),
      220,
    );
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open, close]);

  const go = (id: string) => {
    close(false);
    const target = document.getElementById(id);
    // Off the home page (e.g. /works) the sections aren't here: go home to them.
    if (!target) {
      router.push(`/#${id}`);
      return;
    }
    glideTo(target);
    history.replaceState(null, "", `#${id}`);
  };

  // The links run top to bottom in the same order as the page, strung along one circle — the "track" — like…
  const compact = W < 440;
  // The track: a circle of radius tx (= ty) around the corner.
  const tx = W * 0.66;
  const ty = H * 0.66;
  // The thin outer line, and the circle every name is centred on: midway between the beads' edge and that line.
  const outer = 0.885;
  const bead = compact ? 18 : 24;
  const nameR = (tx + bead + W * outer) / 2;
  const n = navSections.length;
  /** Quarter arc around the top-right corner, scaled by f of the panel. */
  const arc = (f: number, inset = 0) => {
    const rx = W * f - inset;
    const ry = H * f - inset;
    return `M ${W - rx} 0 A ${rx} ${ry} 0 0 0 ${W} ${ry}`;
  };
  /** Where link i sits on the track, as an angle from the top edge: the same step every time, so every gap is equal. */
  const angleOf = (i: number) => ((12 + 66 * (n > 1 ? i / (n - 1) : 0.5)) * Math.PI) / 180;
  const activeIndex = navSections.findIndex((s) => s.id === activeId);
  const activeLabel = activeIndex >= 0 ? navSections[activeIndex].navLabel : null;
  const trackArc = `M ${W - tx} 0 A ${tx} ${ty} 0 0 0 ${W} ${ty}`;

  return (
    <>
      {/* Name, top-left — always there, takes you back to the hero. */}
      <a
        href="#hero"
        aria-label={`${site.name} — back to top`}
        onClick={(e) => {
          if (window.location.pathname !== "/") {
            e.preventDefault();
            router.push("/");
            return;
          }
          e.preventDefault();
          close(false);
          glideTo(0);
          history.replaceState(null, "", " ");
        }}
        className={cn(
          "group fixed top-4 left-4 z-[85] flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-1.5 font-display text-[15px] font-bold tracking-tight text-ink transition-[background-color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy sm:top-5 sm:left-6 sm:text-base md:left-10",
          scrolled
            ? "bg-paper/95 shadow-[0_8px_24px_-12px_rgba(13,23,48,0.35)] ring-1 ring-ink/10"
            : "bg-transparent",
        )}
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-display text-sm text-paper transition-transform duration-300 group-hover:-rotate-12 sm:h-10 sm:w-10">
          K
          <span className="ml-0.5 h-1.5 w-1.5 rounded-full bg-energy" />
        </span>
        <span className="flex items-baseline whitespace-nowrap">
          {/* "Hi, I am" folds away once you scroll off the hero. */}
          <span
            aria-hidden={scrolled}
            className={cn(
              "hidden overflow-hidden font-medium text-ink-muted transition-[max-width,opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:inline-block",
              scrolled ? "max-w-0 -translate-x-2 opacity-0" : "max-w-[5.5rem] translate-x-0 opacity-100",
            )}
          >
            Hi, I am&nbsp;
          </span>
          {site.name}
        </span>
      </a>

      {/* Backdrop: click anywhere off the wheel to close. */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => close(false)}
            className="fixed inset-0 z-[88] bg-ink/25 backdrop-blur-[2px]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.nav
            key="panel"
            id="corner-menu"
            aria-label="Sections"
            // A whole `transform`, here and in the pop-ups: the graphics chip runs it, so it stays smooth while the page is busy.
            initial={{ transform: "scale(0)" }}
            animate={{ transform: "scale(1)" }}
            exit={{ transform: "scale(0)", transition: { duration: 0.24, ease: [0.4, 0, 1, 1] } }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            style={{ width: W, height: H, transformOrigin: "100% 0%" }}
            className="fixed top-0 right-0 z-[89] overflow-hidden rounded-bl-full bg-ink text-paper shadow-[-20px_20px_60px_-20px_rgba(13,23,48,0.5)]"
          >
            {/* Floodlit corner */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-bl-full bg-[radial-gradient(circle_at_100%_0%,rgba(31,111,229,0.38),transparent_62%)]"
            />

            {filled ? (
            <>
            {/* Concentric rings, drawn in from the corner: the inner circle, the track the links sit on, an outer ring,… */}
            <svg
              aria-hidden="true"
              width={W}
              height={H}
              viewBox={`0 0 ${W} ${H}`}
              className="pointer-events-none absolute inset-0"
            >
              {[
                { key: "inner", d: arc(0.28), stroke: "rgba(250,247,241,0.14)", dash: "2 6", w: 1, delay: 0.05 },
                { key: "track", d: trackArc, stroke: "rgba(250,247,241,0.28)", dash: undefined, w: 1.25, delay: 0.1 },
                { key: "outer", d: arc(outer), stroke: "rgba(250,247,241,0.12)", dash: "3 7", w: 1, delay: 0.15 },
                { key: "rope", d: arc(1, 2.5), stroke: "var(--color-energy)", dash: undefined, w: 3, delay: 0.2 },
              ].map((ring) => (
                <motion.path
                  key={ring.key}
                  d={ring.d}
                  fill="none"
                  stroke={ring.stroke}
                  strokeWidth={ring.w}
                  strokeDasharray={ring.dash}
                  strokeLinecap="round"
                  // Drawing lines repaints them on every frame, so on phones they are simply there.
                  initial={compact ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: ring.delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                />
              ))}
              {/* The part of the page already played, up to the current section. */}
              <motion.path
                d={trackArc}
                fill="none"
                stroke="var(--color-energy)"
                strokeWidth={2}
                strokeLinecap="round"
                initial={compact ? false : { pathLength: 0, opacity: 0 }}
                animate={{
                  pathLength: activeIndex >= 0 ? angleOf(activeIndex) / (Math.PI / 2) : 0,
                  opacity: activeIndex >= 0 ? 1 : 0,
                }}
                transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>

            <ul>
              {navSections.map((section, i) => {
                const rad = angleOf(i);
                const x = tx * Math.cos(rad);
                const y = ty * Math.sin(rad);
                const active = activeId === section.id;
                const hot = hovered === i;
                return (
                  <li
                    key={section.id}
                    className="absolute translate-x-1/2 -translate-y-1/2"
                    style={{ right: x, top: y }}
                  >
                    <motion.div
                      initial={{ opacity: 0, transform: "scale(0.4)" }}
                      animate={{ opacity: 1, transform: "scale(1)" }}
                      transition={{
                        delay: compact ? 0.06 + i * 0.03 : 0.18 + i * 0.07,
                        type: "spring",
                        stiffness: 380,
                        damping: 22,
                      }}
                    >
                      <a
                        href={`#${section.id}`}
                        aria-current={active ? "true" : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          go(section.id);
                        }}
                        onPointerEnter={() => setHovered(i)}
                        onPointerLeave={() => setHovered((h) => (h === i ? null : h))}
                        onFocus={() => setHovered(i)}
                        onBlur={() => setHovered((h) => (h === i ? null : h))}
                        className="group relative flex rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy"
                      >
                        {/* The bead on the ring */}
                        <span
                          className={cn(
                            "relative z-10 flex items-center justify-center rounded-full ring-[4px] ring-[#0f1d3d] transition-[background-color,color,transform] duration-300 group-hover:scale-110",
                            compact ? "h-7 w-7" : "h-10 w-10",
                            // Filled means "you are here", and only that. Hover and focus just brighten the edge.
                            active
                              ? "bg-energy text-ink"
                              : hot
                                ? "bg-[#18295a] text-energy shadow-[inset_0_0_0_1.5px_rgba(250,247,241,0.75)]"
                                : "bg-[#18295a] text-energy shadow-[inset_0_0_0_1px_rgba(250,247,241,0.18)]",
                          )}
                        >
                          <AnimatedIcon
                            icon={NAV_ICONS[section.id] ?? "compass"}
                            size={compact ? 14 : 17}
                            active={hot}
                          />
                        </span>
                        {/* Name: centred on its own circle, on the same line from the corner as its bead. */}
                        <span
                          className={cn(
                            "absolute font-display leading-none font-semibold tracking-[-0.02em] whitespace-nowrap transition-colors duration-300",
                            compact ? "text-[15px]" : "text-xl",
                            active ? "text-energy" : hot ? "text-paper" : "text-paper/75",
                          )}
                          style={{
                            left: `calc(50% - ${Math.cos(rad) * (nameR - tx)}px)`,
                            top: `calc(50% + ${Math.sin(rad) * (nameR - ty)}px)`,
                            transform: "translate(-50%, -50%)",
                          }}
                        >
                          {section.navLabel}
                        </span>
                      </a>
                    </motion.div>
                  </li>
                );
              })}
            </ul>
            </>
            ) : null}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* The corner button — the wheel's hub. */}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? close(false) : setOpen(true))}
        aria-expanded={open}
        aria-controls="corner-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className={cn(
          "fixed top-4 right-4 z-[90] flex h-12 min-w-12 items-center justify-center rounded-full transition-[background-color,box-shadow,transform] duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy sm:top-5 sm:right-5 sm:h-14 sm:min-w-14",
          open
            ? "bg-energy text-ink shadow-[0_0_0_6px_rgba(255,143,31,0.18)]"
            : "bg-ink text-paper shadow-[0_8px_24px_-8px_rgba(13,23,48,0.55)] ring-1 ring-paper/15",
        )}
      >
        {/* The section you're in, beside the icon. Folds away on the hero and while the menu is open. */}
        <span
          aria-hidden="true"
          className={cn(
            "hidden overflow-hidden transition-[max-width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:block",
            scrolled && !open && activeLabel ? "max-w-32 opacity-100" : "max-w-0 opacity-0",
          )}
        >
          <motion.span
            key={activeLabel}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="block pl-5 font-display text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap"
          >
            {activeLabel}
          </motion.span>
        </span>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "x" : "menu"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="inline-flex"
          >
            {open ? <X size={22} animateOnHover /> : <Menu size={22} animateOnHover />}
          </motion.span>
        </AnimatePresence>
        </span>
      </button>
    </>
  );
}
