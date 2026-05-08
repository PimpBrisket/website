export const jobStatuses = [
  "Unemployed",
  "Interview Scheduled",
  "Hired / Not Started",
  "Currently Employed",
  "Resigning",
  "Former Job",
] as const;

export type JobStatus = (typeof jobStatuses)[number];

export const payCycles = ["Weekly", "Bi-weekly", "Monthly", "Custom"] as const;

export type PayCycle = (typeof payCycles)[number];

export const workSnapshot = {
  company: "Add company",
  title: "Add role",
  status: "Currently Employed" satisfies JobStatus,
  nextPayday: "Set payday",
  nextShift: "Add next shift",
  payRate: "Add rate",
  summary: "Keep your work path, pay rhythm, and career wins in one private place.",
};

export const workProfileFields = [
  {
    id: "companyName",
    label: "Company name or nickname",
    type: "text",
    placeholder: "Example: Main Street Cafe",
  },
  {
    id: "jobTitle",
    label: "Job title",
    type: "text",
    placeholder: "Example: Shift Lead",
  },
  {
    id: "startDate",
    label: "Start date",
    type: "date",
    placeholder: "",
  },
  {
    id: "payRate",
    label: "Pay rate",
    type: "text",
    placeholder: "Example: 18.50/hr",
  },
  {
    id: "nextPayday",
    label: "Next payday",
    type: "date",
    placeholder: "",
  },
  {
    id: "workSchedule",
    label: "Work schedule",
    type: "textarea",
    placeholder: "Example: Mon, Wed, Fri 9:00 AM - 5:00 PM",
  },
  {
    id: "resignationDate",
    label: "Resignation date",
    type: "date",
    placeholder: "",
  },
] as const;

export const workSections = [
  {
    id: "overview",
    label: "Career",
    summary: "Role, status, pay rhythm, and key account notes.",
  },
  {
    id: "schedule",
    label: "Shift Board",
    summary: "Upcoming shifts and workday reminders.",
  },
  {
    id: "paychecks",
    label: "Payday Log",
    summary: "Payday rhythm, paycheck log, and pay-cycle notes.",
  },
  {
    id: "career",
    label: "Career Wins",
    summary: "Raises, promotions, benefits, and clean exits.",
  },
  {
    id: "rewards",
    label: "Rewards",
    summary: "Private milestones earned from work progress.",
  },
] as const;

export const workTimeline = [
  {
    title: "Next shift",
    detail: "Add your work schedule to light this up.",
  },
  {
    title: "Next payday",
    detail: "Set a pay cycle and payday to track your money rhythm.",
  },
  {
    title: "Career note",
    detail: "Raises, promotions, and benefits will appear here later.",
  },
];

export const workLogSections = [
  "Paycheck log",
  "Raises",
  "Promotions",
  "Benefits",
  "Two-weeks notice",
] as const;

export const workImplementationNotes = [
  "Keep schedule and paycheck logic simple until a real data model is connected.",
  "Store work data privately per user account once Supabase auth is configured.",
  "Achievement triggers should read private user events, not public activity.",
];
