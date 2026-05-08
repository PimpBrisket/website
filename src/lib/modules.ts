export const starterModules = [
  {
    id: "work",
    name: "Work",
    description: "Track job status, pay details, schedules, and work progress.",
    href: "/modules/work",
    status: "MVP placeholder page exists.",
  },
  {
    id: "money",
    name: "Money",
    description: "Track basic money goals, cash flow, and future budgets.",
    href: "/modules/money",
    status: "MVP placeholder page exists.",
  },
  {
    id: "school",
    name: "School",
    description: "Track classes, assignments, study plans, and milestones.",
    href: "/onboarding",
    status: "Future module.",
  },
  {
    id: "fitness",
    name: "Fitness",
    description: "Track workouts, habits, personal records, and recovery.",
    href: "/onboarding",
    status: "Future module.",
  },
  {
    id: "hobbies",
    name: "Hobbies",
    description: "Track projects, practice streaks, and creative progress.",
    href: "/onboarding",
    status: "Future module.",
  },
  {
    id: "events",
    name: "Events",
    description: "Track upcoming plans, commitments, and reminders.",
    href: "/onboarding",
    status: "Future module.",
  },
  {
    id: "pets",
    name: "Pets",
    description: "Track care routines, appointments, supplies, and notes.",
    href: "/onboarding",
    status: "Future module.",
  },
  {
    id: "personal-hygiene",
    name: "Personal Hygiene",
    description: "Track routines, supplies, and self-care reminders.",
    href: "/onboarding",
    status: "Future module.",
  },
] as const;

export type ModuleId = (typeof starterModules)[number]["id"];

export const defaultSelectedModuleIds: ModuleId[] = ["work", "money"];

export const dashboardModules = starterModules.filter((module) =>
  defaultSelectedModuleIds.includes(module.id),
);
