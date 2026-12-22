"use client";

import { useState } from "react";
import { AnimatedIcon, type IconName } from "@/components/icons/AnimatedIcon";
import { IconFolder, type FolderIcon } from "@/components/ui/icon-folder";
import { skillCategories } from "@/content/skills";
import { toolLogos, type ToolLogoName } from "@/content/toolLogos";

/** A tool's real logo, in its brand colour, on a white tile. */
function logo(name: ToolLogoName): FolderIcon {
  const l = toolLogos[name];
  const fill = l.hex === "#000000" ? "var(--color-ink)" : l.hex;
  return {
    label: l.title,
    background: "#ffffff",
    node: (
      <svg viewBox="0 0 24 24" width="50%" height="50%" fill={fill} aria-hidden="true">
        <path d={l.d} />
      </svg>
    ),
  };
}

/** For skills that aren't a product: an animated icon on a palette tile. */
function glyph(icon: IconName, label: string, tone: "blue" | "saffron" | "navy"): FolderIcon {
  const bg = {
    blue: "linear-gradient(135deg,#1f6fe5,#0b3a8e)",
    saffron: "linear-gradient(135deg,#ffb15c,#ff8f1f)",
    navy: "linear-gradient(135deg,#1b2a4f,#0d1730)",
  }[tone];
  return {
    label,
    background: bg,
    node: (
      <span className={tone === "saffron" ? "text-ink" : "text-paper"}>
        <AnimatedIcon icon={icon} size={16} />
      </span>
    ),
  };
}

const FOLDER_ICONS: Record<string, FolderIcon[]> = {
  Engineering: [
    glyph("cog", "Systems thinking", "navy"),
    glyph("terminal", "Programming", "blue"),
    glyph("layers", "Cloud & infrastructure", "saffron"),
    glyph("refresh", "Automation", "navy"),
  ],
  "Data & Analytics": [
    logo("python"),
    logo("postgresql"),
    logo("pandas"),
    logo("numpy"),
    logo("scipy"),
  ],
  "Machine Learning & AI": [
    logo("scikitlearn"),
    logo("tensorflow"),
    logo("pytorch"),
    logo("keras"),
    logo("jupyter"),
  ],
  "ML Engineering & MLOps": [logo("mlflow"), logo("dvc"), logo("githubactions"), logo("git")],
  "Software & Cloud Engineering": [
    logo("docker"),
    logo("kubernetes"),
    logo("googlecloud"),
    logo("flask"),
    logo("redis"),
  ],
  "Teaching & Communication": [
    glyph("graduation-cap", "Teaching", "blue"),
    glyph("message", "Technical communication", "navy"),
    glyph("lightbulb", "Content design", "saffron"),
    glyph("book-open", "Curriculum development", "blue"),
  ],
  "People & Leadership": [
    glyph("users", "Teamwork", "navy"),
    glyph("heart", "Patience", "saffron"),
    glyph("compass", "Leadership", "blue"),
    glyph("trophy", "Ownership", "navy"),
  ],
};

/** One row per skill group: a small folder with the group's icons on the left, and every skill in that group… */
export function SkillFolders() {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  return (
    <div className="flex flex-col">
      {skillCategories.map((category) => (
        <div
          key={category.title}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHoveredRow(category.title)}
          onPointerLeave={() => setHoveredRow((r) => (r === category.title ? null : r))}
          className="grid grid-cols-[120px_minmax(0,1fr)] items-center gap-4 border-t border-ink/10 py-6 first:border-t-0 sm:grid-cols-[144px_minmax(0,1fr)] sm:gap-8 lg:gap-12"
        >
          <div className="aspect-square w-[120px] sm:w-full">
            <IconFolder
              size="sm"
              tuck
              hovered={hoveredRow === category.title}
              title={category.title}
              tags={[]}
              icons={FOLDER_ICONS[category.title] ?? []}
              showPill={false}
            />
          </div>

          {/* On phones the tagline sits beside the folder and the skills run full width under both. */}
          <div className="contents sm:block">
            <p className="font-serif text-lg leading-snug text-ink-muted sm:mb-3 sm:leading-normal">{category.tagline}</p>
            <ul className="col-span-2 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-ink/12 bg-paper px-3 py-1.5 font-mono text-xs text-ink transition-colors duration-200 hover:border-pitch/40 hover:bg-sky sm:text-[11px]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
