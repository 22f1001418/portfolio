import type { CaseStory } from "@/types/content";

// Ordering and sizing per Kshitij's direction: IIT Madras is the flagship; Zidio, School ERP, and Credence…
export const selectedWork: CaseStory[] = [
  {
    id: "case-iitm-ta",
    roleId: "iitm-ta",
    size: "flagship",
    contentType: "ACADEMIC",
    question:
      "How do you make machine learning and data concepts click for someone seeing them for the first time?",
    approach:
      "Spent a year as a Teaching Assistant at IIT Madras — mentoring students directly in machine learning, data manipulation, and data visualization, while working alongside instructors and professors to curate and refine the course content itself.",
    outcome:
      "Went from being taught the material to being responsible for making sure it landed for someone else — a different, harder problem than just knowing it.",
    tags: ["Machine Learning", "Mentorship", "Curriculum Design"],
  },
  {
    id: "case-zidio",
    roleId: "zidio",
    size: "standard",
    contentType: "PRODUCTION",
    question: "What does two months inside a data science and analytics team look like?",
    approach:
      "The shortest stint on this list, and the one with the thinnest paper trail — real work, brief tenure.",
    outcome: "Two months of hands-on data science and analytics work — brief, but real.",
    tags: ["Data Science", "Analytics"],
  },
  {
    id: "case-school-erp",
    roleId: "school-erp",
    size: "standard",
    contentType: "PRODUCTION",
    question: "A school's ERP system was full of data nobody could easily use. Could that change?",
    approach:
      "Analyzed the underlying data, managed the database directly in PostgreSQL with advanced queries, and built an interactive Power BI dashboard to make the findings usable.",
    outcome:
      "Insights on improving educational management efficiency, packaged into a dashboard the school could actually use — not just a report that gets filed away.",
    tags: ["PostgreSQL", "Power BI", "Data Analysis"],
  },
  {
    id: "case-credence",
    roleId: "credence-hardware",
    size: "standard",
    contentType: "PRODUCTION",
    question: "Where do you start when a business needs to make better decisions with its own data?",
    approach:
      "Collected and analyzed operational data to address issues that had already been identified — human resources, product-market alignment, and day-to-day operational management.",
    outcome:
      "Concrete insights on optimizing HR, product-market fit, and KPIs — six months turning operations into decisions.",
    tags: ["Data Analysis", "Business Analytics", "KPIs"],
  },
];
