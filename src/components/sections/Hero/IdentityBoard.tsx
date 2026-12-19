"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";
import { AnimateIcon } from "@animate-ui/react/icons";
import { AnimatedIcon, type IconName } from "@/components/icons/AnimatedIcon";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** The hero's right-hand side: the identity tags as loose chips, each with an animated icon. */
const TILES: {
  label: string;
  icon: IconName;
  top: number;
  left: number;
  tone: string;
}[] = [
  { label: "IIT MADRAS", icon: "library", top: 12, left: 30, tone: "text-pitch" },
  { label: "SCALER", icon: "layers", top: 22, left: 76, tone: "text-data" },
  { label: "DATA", icon: "chart-column", top: 40, left: 18, tone: "text-data" },
  { label: "CRICKET", icon: "cricket-helmet", top: 50, left: 60, tone: "text-sunset" },
  { label: "TEACHING", icon: "graduation-cap", top: 66, left: 26, tone: "text-pitch" },
  { label: "ML", icon: "bot", top: 74, left: 78, tone: "text-data" },
  { label: "ANALYTICS", icon: "chart-line", top: 90, left: 48, tone: "text-sunset" },
];

const REPEL_RADIUS = 110;
const REPEL_STRENGTH = 44;

function Tile({
  tile,
  index,
  containerRef,
  mouse,
  reducedMotion,
}: {
  tile: (typeof TILES)[number];
  index: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
  mouse: { x: MotionValue<number>; y: MotionValue<number>; active: MotionValue<number> };
  reducedMotion: boolean;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 14 });
  const springY = useSpring(y, { stiffness: 150, damping: 14 });

  const recompute = () => {
    if (reducedMotion || !containerRef.current || mouse.active.get() === 0) {
      x.set(0);
      y.set(0);
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    const dx = (tile.left / 100) * rect.width - mouse.x.get();
    const dy = (tile.top / 100) * rect.height - mouse.y.get();
    const dist = Math.hypot(dx, dy) || 1;
    if (dist < REPEL_RADIUS) {
      const force = (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH;
      x.set((dx / dist) * force);
      y.set((dy / dist) * force);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  useMotionValueEvent(mouse.x, "change", recompute);
  useMotionValueEvent(mouse.y, "change", recompute);

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ top: `${tile.top}%`, left: `${tile.left}%` }}
    >
      {/* Idle drift, each chip on its own phase. */}
      <motion.div
        animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 5 + (index % 3), repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }}
      >
        <AnimateIcon animateOnHover asChild>
          <motion.div
            drag
            dragConstraints={containerRef}
            dragElastic={0.35}
            dragMomentum={false}
            whileHover={{ scale: 1.06, rotate: -2 }}
            whileDrag={{ scale: 1.1, cursor: "grabbing" }}
            style={{ x: springX, y: springY }}
            className="flex cursor-grab touch-none items-center gap-2 rounded-full border border-ink/10 bg-paper py-1.5 pr-3.5 pl-1.5 shadow-[0_6px_18px_-10px_rgba(14,23,48,0.45)] select-none sm:py-2 sm:pr-4 sm:pl-2"
          >
            <span
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full bg-mist sm:h-8 sm:w-8",
                tile.tone,
              )}
            >
              <AnimatedIcon icon={tile.icon} size={16} />
            </span>
            <span className="font-mono text-[10px] font-bold tracking-widest whitespace-nowrap text-ink uppercase sm:text-xs">
              {tile.label}
            </span>
          </motion.div>
        </AnimateIcon>
      </motion.div>
    </div>
  );
}

export function IdentityBoard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const active = useMotionValue(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    active.set(1);
  };

  return (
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
        />
      ))}
    </div>
  );
}
