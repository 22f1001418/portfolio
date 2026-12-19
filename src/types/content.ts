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

export type LabStatus =
  | "SHIPPED"
  | "EXPERIMENT"
  | "BROKEN BUT INTERESTING"
  | "WORKING ON IT"
  | "ARCHIVED";

export interface LabEntry {
  title: string;
  status: LabStatus;
  note: string;
  href?: string;
  /** Screenshot of the running project, from /public. */
  preview?: { src: string; width: number; height: number };
}
