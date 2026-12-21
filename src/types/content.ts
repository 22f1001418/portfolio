export type RoleStatus = "current" | "past";

export interface Role {
  id: string;
  org: string;
  title: string;
  start: string;
  end: string;
  location: string;
  status: RoleStatus;
  summary: string;
  highlights: string[];
  tags: string[];
  /** Company logo in /public, shown before the org name. */
  logo?: string;
}

export type CaseStorySize = "flagship" | "standard" | "compact";

export interface CaseStory {
  id: string;
  roleId: string;
  size: CaseStorySize;
  question: string;
  approach: string;
  outcome: string;
  tags: string[];
  contentType: "PRODUCTION" | "ACADEMIC" | "PERSONAL" | "EXPERIMENT";
}

export interface Education {
  institution: string;
  credential: string;
  start: string;
  end: string;
  note?: string;
}

export interface Certification {
  title: string;
  issuer: string;
}

export interface SkillCategory {
  title: string;
  tagline: string;
  skills: string[];
}

export interface WorkingTrait {
  label: string;
  body: string;
}

export type LabGroup = "ml" | "ai" | "data" | "practice" | "notes";

/** A lesson, class session or set of notes. */
export interface LabEntry {
  title: string;
  /** What you learn, in under ten words. */
  note: string;
  group: LabGroup;
  /** The course week it was made for. */
  session?: string;
  /** Screenshot of the running page, from /public. */
  preview?: { src: string; width: number; height: number };
  /** Shown in place of a screenshot when the lab has no page of its own. */
  plate?: string;
  /** The page itself. */
  live?: string;
  /** Any further pages the lab has. */
  extra?: { label: string; href: string }[];
  repo: string;
  /** When its repo was created: labs are listed newest first. */
  made: string;
  /** Opens this project's write-up (content/projects.ts). */
  slug?: string;
}

export type ProjectCategory = "ml" | "ai" | "teaching" | "product" | "analytics";

export interface Project {
  slug: string;
  title: string;
  /** Under ten words, for lists. */
  short: string;
  /** One sentence: what it is. Shown under the title in the detail view. */
  tagline: string;
  category: ProjectCategory;
  /** Whose project it was. */
  kind: "Personal" | "Teaching" | "Academic" | "Coursework" | "Client";
  year: string;
  /** The one icon on its card. */
  icon: import("@/components/icons/ConceptIcon").ConceptIconName;
  repo?: string;
  live?: string;
  /** Listed under Labs, not Projects; its write-up still opens from the lab card. */
  lab?: boolean;
  preview?: { src: string; width: number; height: number };
  overview: string[];
  /** The "how it works" diagram, left to right. */
  flow: { icon: import("@/components/icons/ConceptIcon").ConceptIconName; label: string; detail: string }[];
  built: string[];
  decisions?: { title: string; body: string }[];
  /** toolLogos keys where a logo exists, otherwise plain names. */
  stack: string[];
  stats?: { value: string; label: string }[];
}
