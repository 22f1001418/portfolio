import type { ConceptIconName } from "@/components/icons/ConceptIcon";
import type { Project } from "@/types/content";

/** The card and the pop-up it opens share one corner radius. */
export const CARD_RADIUS = 24;

/** Whose project it was: the label and its icon, wherever a project is described. */
export const projectKinds: Record<Project["kind"], { label: string; icon: ConceptIconName }> = {
  Personal: { label: "Personal project", icon: "user" },
  Teaching: { label: "Built for teaching", icon: "presentation-board" },
  Academic: { label: "Academic project", icon: "graduation-cap" },
  Coursework: { label: "Coursework", icon: "book-open-bookmark" },
  Client: { label: "Client work", icon: "briefcase" },
};
