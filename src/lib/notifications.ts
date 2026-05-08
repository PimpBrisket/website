export type NotificationType = {
  id: string;
  label: string;
  description: string;
  category: "Work" | "Payday" | "Journey";
  channel: "future-push" | "in-app";
};

export const notificationTypes: NotificationType[] = [
  {
    id: "work-today",
    label: "You work today",
    description: "Start the day knowing a shift is on your path.",
    category: "Work",
    channel: "future-push",
  },
  {
    id: "shift-starting-soon",
    label: "Shift starting soon",
    description: "Get a heads-up before a scheduled shift begins.",
    category: "Work",
    channel: "future-push",
  },
  {
    id: "payday-today",
    label: "Payday today",
    description: "Mark the day a paycheck should arrive.",
    category: "Payday",
    channel: "future-push",
  },
  {
    id: "payday-soon",
    label: "Payday soon",
    description: "See an upcoming payday before it sneaks up on you.",
    category: "Payday",
    channel: "future-push",
  },
  {
    id: "interview-today",
    label: "Interview today",
    description: "Keep interview days front and center.",
    category: "Work",
    channel: "future-push",
  },
  {
    id: "starting-day",
    label: "Starting day",
    description: "Remember the first day of a new role.",
    category: "Work",
    channel: "future-push",
  },
  {
    id: "achievement-unlocked",
    label: "Milestone unlocked",
    description: "Celebrate a private progress moment in-app.",
    category: "Journey",
    channel: "in-app",
  },
];
