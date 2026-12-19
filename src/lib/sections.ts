// Single source of truth for the page's section anchors, in document order.
export const sections = [
  { id: "hero", navLabel: null },
  { id: "profile", navLabel: null },
  { id: "current-work", navLabel: null },
  { id: "iit-madras", navLabel: null },
  { id: "work", navLabel: "Work" },
  { id: "cricket", navLabel: "Cricket" },
  { id: "things-i-know", navLabel: null },
  { id: "story", navLabel: "Story" },
  { id: "lab", navLabel: "Lab" },
  { id: "off-the-clock", navLabel: null },
  { id: "contact", navLabel: "Contact" },
] as const;

export const navSections = sections.filter(
  (s): s is (typeof sections)[number] & { navLabel: string } => s.navLabel !== null,
);
