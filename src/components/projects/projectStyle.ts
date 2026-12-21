import type { ConceptIconName } from "@/components/icons/ConceptIcon";
import type { Project } from "@/types/content";

/** Same radius on both ends of the card → dialog morph, set as a style so Framer can interpolate it. */
export const CARD_RADIUS = 24;

/** Whose project it was: the label and its icon, wherever a project is described. */
export const projectKinds: Record<Project["kind"], { label: string; icon: ConceptIconName }> = {
  Personal: { label: "Personal project", icon: "user" },
  Teaching: { label: "Built for teaching", icon: "presentation-board" },
  Academic: { label: "Academic project", icon: "graduation-cap" },
  Coursework: { label: "Coursework", icon: "book-open-bookmark" },
  Client: { label: "Client work", icon: "briefcase" },
};
