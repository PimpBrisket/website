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
