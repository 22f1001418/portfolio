// Single source of truth for the page's section anchors, in document order.
// `tab` is the menu tab that lights up while the section is on screen, so every section has exactly one.
export const sections = [
  { id: "hero", navLabel: null, tab: "profile" },
  { id: "profile", navLabel: "About", tab: "profile" },
  { id: "current-work", navLabel: null, tab: "profile" },
  { id: "iit-madras", navLabel: null, tab: "profile" },
  { id: "work", navLabel: "Work", tab: "work" },
  { id: "cricket", navLabel: "Cricket", tab: "cricket" },
  { id: "things-i-know", navLabel: null, tab: "story" },
  { id: "story", navLabel: "Story", tab: "story" },
  { id: "lab", navLabel: "Lab", tab: "lab" },
  { id: "off-the-clock", navLabel: null, tab: "lab" },
  { id: "contact", navLabel: "Contact", tab: "contact" },
] as const;

export const navSections = sections.filter(
  (s): s is (typeof sections)[number] & { navLabel: string } => s.navLabel !== null,
);
