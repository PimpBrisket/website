export type Achievement = {
  id: string;
  name: string;
  module: "Work" | "Money" | "Global";
  trigger: string;
  visibility: "private";
  status: "placeholder";
};

export const starterAchievements: Achievement[] = [
  {
    id: "first-check",
    name: "First Check",
    module: "Work",
    trigger: "Logged first paycheck.",
    visibility: "private",
    status: "placeholder",
  },
  {
    id: "raise-secured",
    name: "Raise Secured",
    module: "Work",
    trigger: "Logged first raise.",
    visibility: "private",
    status: "placeholder",
  },
  {
    id: "promoted",
    name: "Promoted",
    module: "Work",
    trigger: "Logged first promotion.",
    visibility: "private",
    status: "placeholder",
  },
  {
    id: "benefits-package",
    name: "Benefits Package",
    module: "Work",
    trigger: "Logged first benefit.",
    visibility: "private",
    status: "placeholder",
  },
  {
    id: "clean-exit",
    name: "Clean Exit",
    module: "Work",
    trigger: "Resigned with two-weeks notice.",
    visibility: "private",
    status: "placeholder",
  },
  {
    id: "paycheck-stacker",
    name: "Paycheck Stacker",
    module: "Work",
    trigger: "Logged multiple paychecks.",
    visibility: "private",
    status: "placeholder",
  },
  {
    id: "company-veteran",
    name: "Company Veteran",
    module: "Work",
    trigger: "Stayed at a job for a long period.",
    visibility: "private",
    status: "placeholder",
  },
];
