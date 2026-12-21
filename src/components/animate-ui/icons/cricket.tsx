'use client';

import * as React from 'react';
import { motion, type Variants } from 'motion/react';

import {
  getVariants,
  useAnimateIconContext,
  IconWrapper,
  type IconProps,
} from '@/components/animate-ui/icon';

/** Cricket icons from icon libraries: IconMCP (iconmcp.com — cricket-helmet, scoreboard-flip-cards,… */

function Svg({
  size,
  variants,
  controls,
  children,
  grid = 16,
  ...props
}: {
  size?: number;
  variants: Variants;
  controls: ReturnType<typeof useAnimateIconContext>['controls'];
  children: React.ReactNode;
  /** 16 for IconMCP icons, 24 for Lucide Lab / Hugeicons. */
  grid?: 16 | 24;
} & Omit<React.ComponentProps<typeof motion.svg>, 'animate'>) {
  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={`0 0 ${grid} ${grid}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={grid === 24 ? 2 : 1.33}
      strokeLinecap="round"
      strokeLinejoin="round"
      variants={variants}
      initial="initial"
      animate={controls}
      {...props}
    >
      {children}
    </motion.svg>
  );
}

/* ── Cricket helmet: nods, like acknowledging the crowd ─────────────── */
const helmetAnimations = {
  default: {
    group: {
      initial: { rotate: 0, y: 0 },
      animate: {
        transformOrigin: 'bottom center',
        rotate: [0, -10, 6, 0],
        y: [0, -1, 0, 0],
        transition: { duration: 0.7, ease: 'easeInOut' },
      },
    },
  } satisfies Record<string, Variants>,
} as const;

type CricketHelmetProps = IconProps<keyof typeof helmetAnimations>;

function CricketHelmetComponent({ size, ...props }: CricketHelmetProps) {
  const { controls } = useAnimateIconContext();
  const variants = getVariants(helmetAnimations);
  return (
    <Svg size={size} variants={variants.group} controls={controls} {...props}>
      <path d="M3 11.5 C2.75 6.25 5 3 8.5 3 C11 3 12.5 4.5 12.75 6.5 L14 7 C14.5 7.25 14.25 7.75 13.75 7.75 H9.75 C9.25 7.75 9 8 9 8.5 V11.5 Z" />
      <line x1="9" y1="10" x2="13.5" y2="10" />
      <path d="M10 12.75 H11.75 C12.75 12.75 13.5 12 13.5 11 V7.75" />
    </Svg>
  );
}

function CricketHelmet(props: CricketHelmetProps) {
  return <IconWrapper icon={CricketHelmetComponent} {...props} />;
}

/* ── Flip-card scoreboard: the cards flip over ───────────────────────── */
const scoreboardAnimations = {
  default: {
    left: {
      initial: { scaleY: 1 },
      animate: {
        transformOrigin: 'center',
        scaleY: [1, 0.1, 1],
        transition: { duration: 0.45, ease: 'easeInOut' },
      },
    },
    right: {
      initial: { scaleY: 1 },
      animate: {
        transformOrigin: 'center',
        scaleY: [1, 0.1, 1],
        transition: { duration: 0.45, ease: 'easeInOut', delay: 0.15 },
      },
    },
    group: {},
  } satisfies Record<string, Variants>,
} as const;

type ScoreboardProps = IconProps<keyof typeof scoreboardAnimations>;

function ScoreboardComponent({ size, ...props }: ScoreboardProps) {
  const { controls } = useAnimateIconContext();
  const variants = getVariants(scoreboardAnimations);
  return (
    <Svg size={size} variants={variants.group} controls={controls} {...props}>
      <motion.g variants={variants.left} initial="initial" animate={controls}>
        <rect x="2.25" y="3" width="5" height="8.5" rx="1" />
        <line x1="3.875" y1="7.25" x2="5.625" y2="7.25" />
      </motion.g>
      <motion.g variants={variants.right} initial="initial" animate={controls}>
        <rect x="8.75" y="3" width="5" height="8.5" rx="1" />
        <line x1="10.375" y1="7.25" x2="12.125" y2="7.25" />
      </motion.g>
      <line x1="4.75" y1="1.75" x2="4.75" y2="3" />
      <line x1="11.25" y1="1.75" x2="11.25" y2="3" />
      <line x1="4" y1="11.5" x2="3" y2="14.25" />
      <line x1="12" y1="11.5" x2="13" y2="14.25" />
    </Svg>
  );
}

function Scoreboard(props: ScoreboardProps) {
  return <IconWrapper icon={ScoreboardComponent} {...props} />;
}

/* ── Perpetual trophy: lifted overhead ───────────────────────────────── */
const trophyAnimations = {
  default: {
    group: {
      initial: { y: 0, rotate: 0 },
      animate: {
        y: [0, -2, 0],
        rotate: [0, -6, 6, 0],
        transition: { duration: 0.7, ease: 'easeInOut' },
      },
    },
  } satisfies Record<string, Variants>,
} as const;

type CupTrophyProps = IconProps<keyof typeof trophyAnimations>;

function CupTrophyComponent({ size, ...props }: CupTrophyProps) {
  const { controls } = useAnimateIconContext();
  const variants = getVariants(trophyAnimations);
  return (
    <Svg size={size} variants={variants.group} controls={controls} {...props}>
      <path d="M5.25 1.75 H10.75 C10.75 5 9.75 6.5 8 6.5 C6.25 6.5 5.25 5 5.25 1.75 Z" />
      <path d="M5.3 2.75 H4.75 C3.25 2.75 3.25 5 5.969 5.344 M10.7 2.75 H11.25 C12.75 2.75 12.75 5 10.031 5.344" />
      <line x1="8" y1="6.5" x2="8" y2="8.25" />
      <path d="M4.835 8.25 L11.165 8.25 C11.513 8.25 11.822 8.475 11.927 8.807 L13.168 12.707 C13.332 13.223 12.947 13.75 12.406 13.75 L3.594 13.75 C3.053 13.75 2.668 13.223 2.832 12.707 L4.073 8.807 C4.178 8.475 4.487 8.25 4.835 8.25 Z" />
      <line x1="5.25" y1="11.25" x2="7" y2="11.25" />
      <line x1="9" y1="11.25" x2="10.75" y2="11.25" />
    </Svg>
  );
}

function CupTrophy(props: CupTrophyProps) {
  return <IconWrapper icon={CupTrophyComponent} {...props} />;
}

/* ── Cricket ball (Lucide Lab, ISC): seam stitches, spins ──────────── */
const ballAnimations = {
  default: {
    group: {
      initial: { rotate: 0 },
      animate: { rotate: 360, transition: { duration: 0.8, ease: 'easeInOut' } },
    },
  } satisfies Record<string, Variants>,
} as const;

type CricketBallProps = IconProps<keyof typeof ballAnimations>;

function CricketBallComponent({ size, ...props }: CricketBallProps) {
  const { controls } = useAnimateIconContext();
  const variants = getVariants(ballAnimations);
  return (
    <Svg grid={24} size={size} variants={variants.group} controls={controls} {...props}>
      <path d="M5 8L3.6 6.6M8 11l1 1m3 3l1 1m3 3l1.4 1.4" />
      <circle cx="12" cy="12" r="10" />
      <path d="M8 5L6.6 3.6M11 8l1 1m3 3l1 1m4.4 4.4L19 16" />
    </Svg>
  );
}

function CricketBall(props: CricketBallProps) {
  return <IconWrapper icon={CricketBallComponent} {...props} />;
}

/* ── Wicket (Lucide Lab, ISC): ball hits, bails fly ─────────────────── */
const wicketAnimations = {
  default: {
    bails: {
      initial: { y: 0, rotate: 0 },
      animate: {
        y: [0, -3, 0],
        rotate: [0, -12, 0],
        transition: { duration: 0.6, ease: 'easeOut' },
      },
    },
    ball: {
      initial: { x: 0, opacity: 1 },
      animate: {
        x: [-8, 0],
        opacity: [0, 1],
        transition: { duration: 0.35, ease: 'easeOut' },
      },
    },
    group: {},
  } satisfies Record<string, Variants>,
} as const;

type WicketProps = IconProps<keyof typeof wicketAnimations>;

function WicketComponent({ size, ...props }: WicketProps) {
  const { controls } = useAnimateIconContext();
  const variants = getVariants(wicketAnimations);
  return (
    <Svg grid={24} size={size} variants={variants.group} controls={controls} {...props}>
      <motion.path d="m6 2l4 2m4-1l4-1" variants={variants.bails} initial="initial" animate={controls} />
      <motion.circle cx="12" cy="13" r="2" variants={variants.ball} initial="initial" animate={controls} />
      <path d="M6 7v15m7-15l-.3 4.1m-.2 3.8L12 22m6-15v15" />
    </Svg>
  );
}

function Wicket(props: WicketProps) {
  return <IconWrapper icon={WicketComponent} {...props} />;
}

/* ── Cricket bat (Hugeicons, MIT): a swing ──────────────────────────── */
const batAnimations = {
  default: {
    group: {
      initial: { rotate: 0 },
      animate: {
        transformOrigin: 'bottom left',
        rotate: [0, -18, 8, 0],
        transition: { duration: 0.6, ease: 'easeOut' },
      },
    },
  } satisfies Record<string, Variants>,
} as const;

type CricketBatProps = IconProps<keyof typeof batAnimations>;

function CricketBatComponent({ size, ...props }: CricketBatProps) {
  const { controls } = useAnimateIconContext();
  const variants = getVariants(batAnimations);
  return (
    <Svg grid={24} size={size} variants={variants.group} controls={controls} strokeWidth={1.75} {...props}>
      <path d="M7 14.473c0 .46 0 .691.086.898s.248.37.574.696l.273.273c.326.326.489.488.696.574s.437.086.898.086h.853c.69 0 1.036 0 1.347-.129c.31-.128.554-.372 1.043-.861l7.773-7.773c.743-.743 1.114-1.114 1.285-1.528a2.25 2.25 0 0 0 0-1.725c-.171-.414-.542-.785-1.285-1.527c-.742-.743-1.113-1.114-1.527-1.285a2.25 2.25 0 0 0-1.725 0c-.414.171-.785.542-1.528 1.285L7.99 11.23c-.488.489-.733.733-.861 1.043C7 12.583 7 12.93 7 13.62z" />
      <path strokeLinejoin="round" d="M6.925 15L2.43 19.496a1.467 1.467 0 1 0 2.075 2.074L9 17.075M6.5 20L4 17.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </Svg>
  );
}

function CricketBat(props: CricketBatProps) {
  return <IconWrapper icon={CricketBatComponent} {...props} />;
}

export {
  CricketBall,
  CricketBall as CricketBallIcon,
  Wicket,
  Wicket as WicketIcon,
  CricketBat,
  CricketBat as CricketBatIcon,
  CricketHelmet,
  CricketHelmet as CricketHelmetIcon,
  Scoreboard,
  Scoreboard as ScoreboardIcon,
  CupTrophy,
  CupTrophy as CupTrophyIcon,
};
