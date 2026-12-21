"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useSyncExternalStore, type CSSProperties } from "react";
import {
  CricketBall,
  CricketBat,
  CricketHelmet,
  CupTrophy,
  Wicket,
} from "@/components/animate-ui/icons/cricket";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** A quiet layer of cricket icons — ball, bat, stumps, helmet, trophy — behind the whole page. */
const ITEMS = [
  { Icon: CricketBall, top: "12%", left: "5%", size: 40, depth: 40, rot: -8 },
  { Icon: CricketBat, top: "30%", left: "91%", size: 56, depth: 70, rot: 14 },
  { Icon: Wicket, top: "52%", left: "3%", size: 52, depth: 55, rot: 0 },
  { Icon: CricketHelmet, top: "76%", left: "89%", size: 48, depth: 35, rot: -6 },
  { Icon: CricketBall, top: "68%", left: "47%", size: 28, depth: 90, rot: 12 },
  { Icon: Wicket, top: "6%", left: "64%", size: 36, depth: 60, rot: 0 },
  { Icon: CricketBat, top: "88%", left: "18%", size: 44, depth: 45, rot: -20 },
  { Icon: CupTrophy, top: "40%", left: "72%", size: 30, depth: 80, rot: 6 },
] as const;

const WIDE = "(min-width: 768px)";
const isWide = () => window.matchMedia(WIDE).matches;
function subscribe(onChange: () => void) {
  const mql = window.matchMedia(WIDE);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function Drifter({
  item,
  index,
  still,
  scrollYProgress,
}: {
  item: (typeof ITEMS)[number];
  index: number;
  still: boolean;
  scrollYProgress: MotionValue<number>;
}) {
  const y = useTransform(scrollYProgress, [0, 1], [0, -item.depth * 4]);
  const { Icon } = item;
  return (
    <motion.div
      className="absolute text-pitch will-change-transform"
      style={{ top: item.top, left: item.left, y: still ? 0 : y, rotate: item.rot, opacity: 0.07 }}
    >
      <div
        className="drift"
        style={{ "--drift-y": "-10px", "--drift-rot": "4deg", "--drift-time": `${9 + index * 1.5}s` } as CSSProperties}
      >
        <Icon size={item.size} />
      </div>
    </motion.div>
  );
}

/** Laptops and tablets only: on phones they were hidden but still running. */
export function CricketAmbient() {
  const wide = useSyncExternalStore(subscribe, isWide, () => false);
  return wide ? <Icons /> : null;
}

function Icons() {
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll();
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {ITEMS.map((item, i) => (
        <Drifter key={i} item={item} index={i} still={still} scrollYProgress={scrollYProgress} />
      ))}
    </div>
  );
}
