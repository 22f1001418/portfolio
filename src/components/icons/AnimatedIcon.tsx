"use client";

import { AnimateIcon } from "@animate-ui/react/icons";
import type { ComponentType } from "react";
import { cn } from "@/lib/cn";

// Animated Lucide icons — Animate UI (animate-ui.com/docs/icons/lucide-icons)
import { ArrowRight } from "@/components/animate-ui/icons/arrow-right";
import { BookOpen } from "@/components/animate-ui/icons/book-open";
import { Bot } from "@/components/animate-ui/icons/bot";
import { ChartColumnIncreasing } from "@/components/animate-ui/icons/chart-column-increasing";
import { ChartLine } from "@/components/animate-ui/icons/chart-line";
import { Cog } from "@/components/animate-ui/icons/cog";
import { Compass } from "@/components/animate-ui/icons/compass";
import { ExternalLink } from "@/components/animate-ui/icons/external-link";
import { Flame } from "@/components/animate-ui/icons/flame";
import { GraduationCap } from "@/components/animate-ui/icons/graduation-cap";
import { Hammer } from "@/components/animate-ui/icons/hammer";
import { Heart } from "@/components/animate-ui/icons/heart";
import { Hourglass } from "@/components/animate-ui/icons/hourglass";
import { Layers } from "@/components/animate-ui/icons/layers";
import { LayoutDashboard } from "@/components/animate-ui/icons/layout-dashboard";
import { LibraryBig } from "@/components/animate-ui/icons/library-big";
import { Lightbulb } from "@/components/animate-ui/icons/lightbulb";
import { Mail } from "@/components/animate-ui/icons/mail";
import { MessageSquareText } from "@/components/animate-ui/icons/message-square-text";
import { RefreshCw } from "@/components/animate-ui/icons/refresh-cw";
import { Rocket } from "@/components/animate-ui/icons/rocket";
import { Search } from "@/components/animate-ui/icons/search";
import { Sparkles } from "@/components/animate-ui/icons/sparkles";
import { Terminal } from "@/components/animate-ui/icons/terminal";
import { TrendingUp } from "@/components/animate-ui/icons/trending-up";
import { Trophy } from "@/components/animate-ui/icons/trophy";
import { User } from "@/components/animate-ui/icons/user";
import { Users } from "@/components/animate-ui/icons/users";
// Cricket icons — IconMCP (iconmcp.com/library), same animation wrapper
import {
  CricketBall,
  CricketBat,
  CricketHelmet,
  Scoreboard,
  Wicket,
} from "@/components/animate-ui/icons/cricket";

type AnyIcon = ComponentType<{
  size?: number;
  className?: string;
  strokeWidth?: number;
  animateOnHover?: boolean;
  animateOnView?: boolean;
  animateOnViewOnce?: boolean;
  animate?: boolean;
  loop?: boolean;
}>;

/** Icons are looked up by name: section files are server components, and a component function can't be passed… */
const ICONS = {
  "arrow-right": ArrowRight,
  "book-open": BookOpen,
  bot: Bot,
  "chart-column": ChartColumnIncreasing,
  "chart-line": ChartLine,
  cog: Cog,
  compass: Compass,
  "external-link": ExternalLink,
  flame: Flame,
  "graduation-cap": GraduationCap,
  hammer: Hammer,
  heart: Heart,
  hourglass: Hourglass,
  layers: Layers,
  "layout-dashboard": LayoutDashboard,
  library: LibraryBig,
  lightbulb: Lightbulb,
  mail: Mail,
  message: MessageSquareText,
  refresh: RefreshCw,
  rocket: Rocket,
  search: Search,
  sparkles: Sparkles,
  terminal: Terminal,
  "trending-up": TrendingUp,
  trophy: Trophy,
  user: User,
  users: Users,
  "cricket-ball": CricketBall,
  "cricket-bat": CricketBat,
  wicket: Wicket,
  "cricket-helmet": CricketHelmet,
  scoreboard: Scoreboard,
} as unknown as Record<string, AnyIcon>;

export type IconName =
  | "arrow-right"
  | "book-open"
  | "bot"
  | "chart-column"
  | "chart-line"
  | "cog"
  | "compass"
  | "external-link"
  | "flame"
  | "graduation-cap"
  | "hammer"
  | "heart"
  | "hourglass"
  | "layers"
  | "layout-dashboard"
  | "library"
  | "lightbulb"
  | "mail"
  | "message"
  | "refresh"
  | "rocket"
  | "search"
  | "sparkles"
  | "terminal"
  | "trending-up"
  | "trophy"
  | "user"
  | "users"
  | "cricket-ball"
  | "cricket-bat"
  | "wicket"
  | "cricket-helmet"
  | "scoreboard";

/** One animated icon. */
export function AnimatedIcon({
  icon,
  size = 20,
  className,
  // Off by default: icons that play as they scroll into view cost frames exactly while the page is moving.
  playOnView = false,
  active,
}: {
  icon: IconName;
  size?: number;
  className?: string;
  playOnView?: boolean;
  /** Drive the animation from outside (e.g. a wheel segment is hovered). */
  active?: boolean;
}) {
  const Icon = ICONS[icon];
  return (
    <span aria-hidden="true" className={cn("inline-flex shrink-0", className)}>
      <Icon
        size={size}
        animateOnHover
        animateOnView={playOnView}
        animateOnViewOnce
        {...(active !== undefined ? { animate: active } : {})}
      />
    </span>
  );
}

/** A card, link or button whose icons all animate when any part of it is hovered. */
type GroupTag = "div" | "article" | "a" | "li" | "button";

export function IconHoverGroup({
  as: Tag = "div",
  children,
  ...rest
}: {
  as?: GroupTag;
  children: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button";
} & Omit<React.HTMLAttributes<HTMLElement>, "children">) {
  return (
    <AnimateIcon animateOnHover asChild>
      <Tag {...rest}>{children}</Tag>
    </AnimateIcon>
  );
}
