export const starterModules = [
  {
    id: "work",
    name: "Work",
    pathLabel: "Career Path",
    description: "Track roles, shifts, paydays, and career milestones.",
    href: "/modules/work",
    status: "Active",
    accent: "emerald",
  },
  {
    id: "money",
    name: "Money",
    pathLabel: "Treasury Path",
    description: "Shape savings goals, payday plans, and budget habits.",
    href: "/modules/money",
    status: "Active",
    accent: "amber",
  },
  {
    id: "school",
    name: "School",
    pathLabel: "Study Path",
    description: "Plan classes, assignments, study sessions, and milestones.",
    href: "/onboarding",
    status: "Available",
    accent: "sky",
  },
  {
    id: "fitness",
    name: "Fitness",
    pathLabel: "Vitality Path",
    description: "Track workouts, recovery, personal records, and routines.",
    href: "/onboarding",
    status: "Available",
    accent: "rose",
  },
  {
    id: "hobbies",
    name: "Hobbies",
    pathLabel: "Craft Path",
    description: "Keep creative projects, practice streaks, and experiments visible.",
    href: "/onboarding",
    status: "Available",
    accent: "violet",
  },
  {
    id: "events",
    name: "Events",
    pathLabel: "Calendar Path",
    description: "Track commitments, plans, and upcoming moments.",
    href: "/onboarding",
    status: "Available",
    accent: "sky",
  },
  {
    id: "pets",
    name: "Pets",
    pathLabel: "Care Path",
    description: "Remember routines, appointments, supplies, and care notes.",
    href: "/onboarding",
    status: "Available",
    accent: "emerald",
  },
  {
    id: "personal-hygiene",
    name: "Personal Hygiene",
    pathLabel: "Self-Care Path",
    description: "Support daily routines, supplies, and personal care reminders.",
    href: "/onboarding",
    status: "Available",
    accent: "amber",
  },
] as const;

export type ModuleId = (typeof starterModules)[number]["id"];

export const defaultSelectedModuleIds: ModuleId[] = ["work", "money"];

export const dashboardModules = starterModules.filter((module) =>
  defaultSelectedModuleIds.includes(module.id),
);
