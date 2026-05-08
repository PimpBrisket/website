export type AchievementState = "locked" | "next" | "earned";

export type Achievement = {
  id: string;
  name: string;
  module: "Work" | "Money" | "Global";
  trigger: string;
  privacy: "Private";
  state: AchievementState;
};

export const starterAchievements: Achievement[] = [
  {
    id: "first-check",
    name: "First Check",
    module: "Work",
    trigger: "Log your first paycheck.",
    privacy: "Private",
    state: "next",
  },
  {
    id: "raise-secured",
    name: "Raise Secured",
    module: "Work",
    trigger: "Record your first raise.",
    privacy: "Private",
    state: "locked",
  },
  {
    id: "promoted",
    name: "Promoted",
    module: "Work",
    trigger: "Mark your first promotion.",
    privacy: "Private",
    state: "locked",
  },
  {
    id: "benefits-package",
    name: "Benefits Package",
    module: "Work",
    trigger: "Add your first benefit.",
    privacy: "Private",
    state: "locked",
  },
  {
    id: "clean-exit",
    name: "Clean Exit",
    module: "Work",
    trigger: "Resign with two-weeks notice.",
    privacy: "Private",
    state: "locked",
  },
  {
    id: "paycheck-stacker",
    name: "Paycheck Stacker",
    module: "Work",
    trigger: "Build a paycheck history.",
    privacy: "Private",
    state: "locked",
  },
  {
    id: "company-veteran",
    name: "Company Veteran",
    module: "Work",
    trigger: "Stay with a role for a long stretch.",
    privacy: "Private",
    state: "locked",
  },
];
