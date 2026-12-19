import type { Role } from "@/types/content";

// Source of truth: Kshitij's LinkedIn export (resume PDF). Chronological order.
// Do not add metrics/outcomes here beyond what the resume states.
export const experience: Role[] = [
  {
    id: "credence-hardware",
    org: "Credence Hardware Exports",
    title: "Business Data Manager and Analyst",
    start: "Nov 2023",
    end: "Apr 2024",
    location: "Aligarh, Uttar Pradesh, India",
    status: "past",
    summary:
      "Six months turning raw business operations into decisions worth acting on.",
    highlights: [
      "Conducted data collection and analysis to address identified operational issues.",
      "Delivered insights on human resources optimization, product-market alignment, operational management, and KPIs.",
    ],
    tags: ["Data Analysis", "Business Analytics", "KPIs"],
  },
  {
    id: "school-erp",
    org: "School ERP",
    title: "Data Analyst",
    start: "Jun 2024",
    end: "Jul 2024",
    location: "New Delhi, Delhi, India",
    status: "past",
    summary:
      "An internship spent making a school's ERP data legible to the people running the school.",
    highlights: [
      "Analyzed data across the School ERP system to surface insights for improving educational management.",
      "Managed the underlying database in PostgreSQL using advanced queries.",
      "Built an interactive Power BI dashboard to convey the derived insights.",
    ],
    tags: ["PostgreSQL", "Power BI", "Data Analysis"],
  },
  {
    id: "zidio",
    org: "Zidio Development",
    title: "Data Science and Analytics",
    start: "Jul 2024",
    end: "Aug 2024",
    location: "India",
    status: "past",
    summary: "A short, focused stint in data science and analytics.",
    highlights: [],
    tags: ["Data Science", "Analytics"],
  },
  {
    id: "iitm-ta",
    org: "Indian Institute of Technology, Madras",
    title: "Teaching Assistant",
    start: "Jun 2025",
    end: "May 2026",
    location: "Chennai, Tamil Nadu, India",
    status: "past",
    summary:
      "A year on the other side of the classroom — from consumer of knowledge to communicator of it.",
    highlights: [
      "Provided mentorship to students in machine learning, data manipulation, and data visualization.",
      "Collaborated with instructors and professors to curate and enhance educational content for clarity, relevance, and alignment with learning objectives.",
    ],
    tags: ["Machine Learning", "Mentorship", "Curriculum"],
  },
  {
    id: "scaler",
    org: "Scaler",
    logo: "/logos/scaler.jpg",
    title: "Data Scientist and SME",
    start: "Jan 2026",
    end: "Present",
    location: "Bengaluru, Karnataka, India",
    status: "current",
    summary: "Where the data-scientist and the teacher currently overlap.",
    highlights: [],
    tags: ["Data Science", "Subject Matter Expertise"],
  },
];

export const currentRole = experience.find((r) => r.status === "current")!;
