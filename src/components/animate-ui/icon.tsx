"use client";

import { motion, useAnimation, type LegacyAnimationControls, type Variants } from "motion/react";
import * as React from "react";

/**
 * The part of Animate UI's icon wrapper (animate-ui.com, MIT) this site uses: play on hover, or when told to, or in a loop.
 * The library's own version also watched every icon for being on screen, twice each. With a page full of icons that was
 * hundreds of checks on every frame, and phones felt it on every tap.
 */

type Playback = { animate?: boolean; animateOnHover?: boolean; loop?: boolean; loopDelay?: number };

export type IconProps<T extends string = string> = Playback & {
  size?: number;
  animation?: T;
} & Omit<React.ComponentProps<typeof motion.svg>, "animate" | "children">;

const Context = React.createContext<{ controls?: LegacyAnimationControls }>({});

export const useAnimateIconContext = () => React.useContext(Context);

/** Every icon here keeps its moves under "default". */
export function getVariants<T extends { default: Record<string, Variants> }>(animations: T): T["default"] {
  return animations.default;
}

type HoverProps = {
  onPointerEnter?: (e: React.PointerEvent<never>) => void;
  onPointerLeave?: (e: React.PointerEvent<never>) => void;
};

/** Gives the icons inside `children` (one element) something to play from. */
export function AnimateIcon({
  animate,
  animateOnHover = false,
  loop = false,
  loopDelay = 0,
  children,
}: Playback & { asChild?: boolean; children: React.ReactElement<HoverProps> }) {
  const controls = useAnimation();
  const value = React.useMemo(() => ({ controls }), [controls]);
  const started = React.useRef(false);

  React.useEffect(() => {
    if (animate === undefined || (!animate && !started.current)) return;
    started.current = true;
    let live = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const play = async () => {
      await controls.start(animate ? "animate" : "initial");
      if (!animate || !loop || !live) return;
      controls.set("initial");
      timer = setTimeout(() => live && play(), loopDelay);
    };
    play();
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [animate, loop, loopDelay, controls]);

  const child = animateOnHover
    ? React.cloneElement(children, {
        onPointerEnter: (e) => {
          children.props.onPointerEnter?.(e);
          if (e.pointerType !== "touch") controls.start("animate");
        },
        onPointerLeave: (e) => {
          children.props.onPointerLeave?.(e);
          if (e.pointerType !== "touch") controls.start("initial");
        },
      })
    : children;

  return <Context.Provider value={value}>{child}</Context.Provider>;
}

/** Inside an AnimateIcon an icon plays along with it; on its own, or when driven by `animate`, it plays by itself. */
export function IconWrapper<P extends object>({
  icon,
  size = 28,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept off the svg element
  animation,
  animate,
  animateOnHover,
  loop,
  loopDelay,
  ...props
}: Playback & { icon: React.ComponentType<P>; size?: number; animation?: string } & Record<string, unknown>) {
  const { controls } = useAnimateIconContext();
  const Icon = icon as React.ComponentType<HoverProps & { size?: number }>;
  const drawn = <Icon size={size} {...props} />;
  if (animate === undefined && (controls || !animateOnHover)) return drawn;
  return (
    <AnimateIcon animate={animate} animateOnHover={animateOnHover} loop={loop} loopDelay={loopDelay}>
      {drawn}
    </AnimateIcon>
  );
}
