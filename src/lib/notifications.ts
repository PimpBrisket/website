export type NotificationType = {
  id: string;
  label: string;
  description: string;
  channel: "future-push" | "in-app";
};

export const notificationTypes: NotificationType[] = [
  {
    id: "work-today",
    label: "You work today",
    description: "Reminder for a scheduled work day.",
    channel: "future-push",
  },
  {
    id: "shift-starting-soon",
    label: "Shift starting soon",
    description: "Reminder shortly before a planned shift starts.",
    channel: "future-push",
  },
  {
    id: "payday-today",
    label: "Payday today",
    description: "Reminder when the next payday is today.",
    channel: "future-push",
  },
  {
    id: "payday-soon",
    label: "Payday soon",
    description: "Reminder ahead of an upcoming payday.",
    channel: "future-push",
  },
  {
    id: "interview-today",
    label: "Interview today",
    description: "Reminder for an interview date.",
    channel: "future-push",
  },
  {
    id: "starting-day",
    label: "Starting day",
    description: "Reminder for the first day of a new job.",
    channel: "future-push",
  },
  {
    id: "achievement-unlocked",
    label: "Achievement unlocked",
    description: "Private notification for a personal achievement.",
    channel: "in-app",
  },
];
