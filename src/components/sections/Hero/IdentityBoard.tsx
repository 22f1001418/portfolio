"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { useRef, type CSSProperties } from "react";
import { AnimateIcon } from "@/components/animate-ui/icon";
import { AnimatedIcon, type IconName } from "@/components/icons/AnimatedIcon";
import { PauseOffscreen } from "@/components/primitives/PauseOffscreen";
import { cn } from "@/lib/cn";
import { useFinePointer } from "@/lib/useFinePointer";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** The hero's right-hand side: the identity tags as loose chips, each with an animated icon. */
const TILES: {
  label: string;
  icon: IconName;
  top: number;
  left: number;
  tone: string;
}[] = [
  { label: "IIT Madras", icon: "library", top: 12, left: 30, tone: "text-pitch" },
  { label: "Scaler", icon: "layers", top: 22, left: 76, tone: "text-data" },
  { label: "Data", icon: "chart-column", top: 40, left: 18, tone: "text-data" },
  { label: "Cricket", icon: "cricket-helmet", top: 50, left: 60, tone: "text-sunset" },
  { label: "Teaching", icon: "graduation-cap", top: 66, left: 26, tone: "text-pitch" },
  { label: "ML", icon: "bot", top: 74, left: 78, tone: "text-data" },
  { label: "Analytics", icon: "chart-line", top: 90, left: 48, tone: "text-sunset" },
];

/** How near the cursor has to be for a tag to lean away, and the furthest it leans. */
const LEAN_RADIUS = 120;
const LEAN_MAX = 12;
/** Settles without swinging past. */
const SPRING = { stiffness: 140, damping: 24 };

function Tile({
  tile,
  index,
  containerRef,
  mouse,
  reducedMotion,
  draggable,
}: {
  tile: (typeof TILES)[number];
  index: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
  mouse: { x: MotionValue<number>; y: MotionValue<number>; active: MotionValue<number> };
  reducedMotion: boolean;
  draggable: boolean;
}) {
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);
  const held = useRef(false);

  /** Lean away from the cursor, always measured from the tag's own place, so it can only ever come back to it. */
  const lean = () => {
    const board = containerRef.current;
    if (held.current) return;
    if (reducedMotion || !board || mouse.active.get() === 0) {
      x.set(0);
      y.set(0);
      return;
    }
    const dx = (tile.left / 100) * board.offsetWidth - mouse.x.get();
    const dy = (tile.top / 100) * board.offsetHeight - mouse.y.get();
    const near = Math.hypot(dx, dy) / LEAN_RADIUS;
    // Nothing right under the cursor, most at half the radius, nothing at its edge: no sudden flips from side to side.
    const push = near < 1 ? (4 * (1 - near) * LEAN_MAX) / LEAN_RADIUS : 0;
    x.set(dx * push);
    y.set(dy * push);
  };

  useMotionValueEvent(mouse.x, "change", lean);
  useMotionValueEvent(mouse.y, "change", lean);
  // Also when the cursor leaves the board: without this, tags stayed wherever they had been pushed.
  useMotionValueEvent(mouse.active, "change", lean);

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ top: `${tile.top}%`, left: `${tile.left}%` }}
    >
      {/* Idle drift, each chip on its own phase. */}
      <div
        className="drift"
        style={{ "--drift-time": `${5 + (index % 3)}s`, animationDelay: `${index * -0.9}s` } as CSSProperties}
      >
        {/* Leaning and dragging are separate layers, so they never pull against each other. */}
        <motion.div style={{ x, y }}>
        <AnimateIcon animateOnHover asChild>
          <motion.div
            // Dragging is for the mouse. On touch a tag is just part of the page, so a swipe that starts on it scrolls.
            drag={draggable}
            dragConstraints={containerRef}
            dragElastic={0.1}
            dragMomentum={false}
            // Let go and it goes home.
            dragSnapToOrigin
            dragTransition={{ bounceStiffness: 180, bounceDamping: 26 }}
            onDragStart={() => {
              held.current = true;
            }}
            onDragEnd={() => {
              held.current = false;
              lean();
            }}
            whileHover={{ scale: 1.04 }}
            whileDrag={{ scale: 1.06, cursor: "grabbing" }}
            className="flex cursor-grab items-center gap-2 rounded-full border border-ink/10 bg-paper py-1.5 pr-3.5 pl-1.5 shadow-[0_6px_18px_-10px_rgba(14,23,48,0.45)] select-none sm:py-2 sm:pr-4 sm:pl-2"
          >
            <span
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full bg-mist sm:h-8 sm:w-8",
                tile.tone,
              )}
            >
              <AnimatedIcon icon={tile.icon} size={16} />
            </span>
            <span className="font-body text-meta font-semibold whitespace-nowrap text-ink">
              {tile.label}
            </span>
          </motion.div>
        </AnimateIcon>
        </motion.div>
      </div>
    </div>
  );
}

export function IdentityBoard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const active = useMotionValue(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    active.set(1);
  };

  return (
    <PauseOffscreen>
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => active.set(0)}
      className="relative mx-auto aspect-[5/4] w-full max-w-[380px] sm:max-w-[440px] lg:aspect-square lg:max-w-[460px]"
      aria-hidden="true"
    >
      {TILES.map((tile, i) => (
        <Tile
          key={tile.label}
          tile={tile}
          index={i}
          containerRef={containerRef}
          mouse={{ x: mouseX, y: mouseY, active }}
          reducedMotion={reducedMotion}
          draggable={finePointer}
        />
      ))}
    </div>
    </PauseOffscreen>
  );
}
