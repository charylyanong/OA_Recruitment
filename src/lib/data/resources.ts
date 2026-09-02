import type { Resource } from "@/types";

export const RESOURCES: Resource[] = [
  // Getting Started
  {
    id: "res-001",
    title: "New VA Onboarding Checklist",
    description: "Step-by-step checklist covering your first two weeks: accounts, tools, intros, and client kickoff.",
    category: "Getting Started",
    url: "https://drive.google.com/oa-va-hub/onboarding-checklist",
    tags: ["onboarding", "checklist", "new hire"],
  },
  {
    id: "res-002",
    title: "OA Culture & Ways of Working",
    description: "Our mission, values, communication norms, and what 'Angel service' means day to day.",
    category: "Getting Started",
    url: "https://drive.google.com/oa-va-hub/culture-handbook",
    tags: ["culture", "handbook"],
  },
  {
    id: "res-003",
    title: "Meet Your Pod & Client Success Lead",
    description: "Org chart and contact directory for your pod, team lead, and escalation path.",
    category: "Getting Started",
    url: "https://drive.google.com/oa-va-hub/org-chart",
    tags: ["team", "org chart"],
  },

  // Policies & Compliance
  {
    id: "res-004",
    title: "Attendance & Time Tracking Policy",
    description: "Shift schedules, break rules, tardiness policy, and how to log time correctly.",
    category: "Policies & Compliance",
    url: "https://drive.google.com/oa-va-hub/attendance-policy",
    tags: ["attendance", "time tracking", "policy"],
  },
  {
    id: "res-005",
    title: "Leave & Holiday Request Process",
    description: "How to request planned leave, emergency leave, and view the PH/AU/US holiday calendars.",
    category: "Policies & Compliance",
    url: "https://drive.google.com/oa-va-hub/leave-policy",
    tags: ["leave", "holidays"],
  },
  {
    id: "res-006",
    title: "Data Privacy & Client Confidentiality",
    description: "NDA obligations, secure handling of client data, and acceptable use of client systems.",
    category: "Policies & Compliance",
    url: "https://drive.google.com/oa-va-hub/data-privacy",
    tags: ["privacy", "security", "NDA"],
  },
  {
    id: "res-007",
    title: "Code of Conduct",
    description: "Professional conduct expectations, anti-harassment policy, and grievance procedure.",
    category: "Policies & Compliance",
    url: "https://drive.google.com/oa-va-hub/code-of-conduct",
    tags: ["conduct", "hr"],
  },

  // Training & Development
  {
    id: "res-008",
    title: "OA Academy Learning Paths",
    description: "Role-based training paths: Executive Assistant, Marketing VA, Bookkeeping VA, and more.",
    category: "Training & Development",
    url: "https://academy.outsourcingangel.com.au/paths",
    tags: ["training", "academy", "courses"],
  },
  {
    id: "res-009",
    title: "Client Communication Skills Workshop",
    description: "Recorded workshop on email etiquette, tone, and handling difficult client conversations.",
    category: "Training & Development",
    url: "https://academy.outsourcingangel.com.au/comms-workshop",
    tags: ["communication", "workshop"],
  },
  {
    id: "res-010",
    title: "Career Pathing & Promotions Guide",
    description: "How performance reviews work and the criteria for moving from Junior to Senior VA.",
    category: "Training & Development",
    url: "https://drive.google.com/oa-va-hub/career-pathing",
    tags: ["career", "promotion", "performance"],
  },

  // Tools & Software
  {
    id: "res-011",
    title: "VA Tech Stack Guide",
    description: "Setup guides for Slack, Google Workspace, Time Doctor, Asana, and client-specific tools.",
    category: "Tools & Software",
    url: "https://drive.google.com/oa-va-hub/tech-stack-guide",
    tags: ["tools", "setup", "software"],
  },
  {
    id: "res-012",
    title: "Time Doctor Quick Reference",
    description: "How to clock in/out, tag tasks, and troubleshoot common time tracking issues.",
    category: "Tools & Software",
    url: "https://drive.google.com/oa-va-hub/time-doctor-guide",
    tags: ["time doctor", "tracking"],
  },
  {
    id: "res-013",
    title: "IT Helpdesk & Equipment Support",
    description: "Submit a ticket for hardware, VPN, or software issues and check equipment loan status.",
    category: "Tools & Software",
    url: "https://helpdesk.outsourcingangel.com.au",
    tags: ["it support", "helpdesk"],
  },

  // Payroll & Benefits
  {
    id: "res-014",
    title: "Payroll Calendar & Payslip Portal",
    description: "Pay dates, cutoff schedule, and secure access to your digital payslips.",
    category: "Payroll & Benefits",
    url: "https://payroll.outsourcingangel.com.au",
    tags: ["payroll", "payslip"],
  },
  {
    id: "res-015",
    title: "HMO & Benefits Enrollment",
    description: "How to enroll dependents, file HMO claims, and see what's covered.",
    category: "Payroll & Benefits",
    url: "https://drive.google.com/oa-va-hub/benefits-guide",
    tags: ["hmo", "benefits", "insurance"],
  },
  {
    id: "res-016",
    title: "Government Contributions (SSS, PhilHealth, Pag-IBIG)",
    description: "How your statutory contributions are computed and remitted each month.",
    category: "Payroll & Benefits",
    url: "https://drive.google.com/oa-va-hub/gov-contributions",
    tags: ["sss", "philhealth", "pag-ibig"],
  },

  // Templates & Guides
  {
    id: "res-017",
    title: "Weekly Client Report Template",
    description: "Standard template for weekly status updates you send to your client.",
    category: "Templates & Guides",
    url: "https://docs.google.com/oa-va-hub/weekly-report-template",
    tags: ["template", "reporting"],
  },
  {
    id: "res-018",
    title: "Email & Calendar Management SOPs",
    description: "Standard operating procedures for inbox triage, scheduling, and calendar hygiene.",
    category: "Templates & Guides",
    url: "https://docs.google.com/oa-va-hub/email-sop",
    tags: ["sop", "email", "calendar"],
  },
  {
    id: "res-019",
    title: "Social Media Content Calendar Template",
    description: "Ready-to-use content calendar and caption bank for marketing VAs.",
    category: "Templates & Guides",
    url: "https://docs.google.com/oa-va-hub/content-calendar",
    tags: ["template", "marketing", "social media"],
  },

  // Support & Contacts
  {
    id: "res-020",
    title: "Talk to Your Client Success Lead",
    description: "Book time with your CSL for coaching, feedback, or career conversations.",
    category: "Support & Contacts",
    url: "https://calendly.com/oa-va-hub/csl-office-hours",
    tags: ["support", "1:1", "csl"],
  },
  {
    id: "res-021",
    title: "Wellness & Mental Health Support",
    description: "Confidential counseling access and wellness program details.",
    category: "Support & Contacts",
    url: "https://drive.google.com/oa-va-hub/wellness-program",
    tags: ["wellness", "mental health"],
  },
  {
    id: "res-022",
    title: "HR & People Team Contact Directory",
    description: "Who to contact for payroll, benefits, disputes, and general HR questions.",
    category: "Support & Contacts",
    url: "https://drive.google.com/oa-va-hub/hr-contacts",
    tags: ["hr", "contacts"],
  },
];

export const RESOURCE_CATEGORIES = Array.from(
  new Set(RESOURCES.map((r) => r.category))
);
