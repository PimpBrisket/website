import type { Metadata } from "next";
import {
  Banknote,
  CalendarDays,
  Coins,
  Landmark,
  PiggyBank,
  ShieldCheck,
  Target,
} from "lucide-react";
import {
  Badge,
  EmptyState,
  GameCard,
  IconFrame,
  QuestCard,
  SectionIntro,
  StatCard,
} from "@/components/Panel";

export const metadata: Metadata = {
  title: "Money Module",
};

const plannedMoneyAreas = [
  {
    title: "Payday plan",
    description: "Connect paydays to simple reminders and check-ins.",
    icon: CalendarDays,
    tone: "amber" as const,
  },
  {
    title: "Savings goal",
    description: "Give a future goal a name, target, and personal progress bar.",
    icon: PiggyBank,
    tone: "emerald" as const,
  },
  {
    title: "Budget notes",
    description: "Capture lightweight categories without building a full finance suite.",
    icon: Landmark,
    tone: "sky" as const,
  },
  {
    title: "Money milestones",
    description: "Unlock private progress moments tied to your own habits.",
    icon: Target,
    tone: "rose" as const,
  },
];

export default function MoneyModulePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-md border border-amber-900 bg-amber-950 p-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.24)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge tone="amber">Treasury path</Badge>
            <h1 className="mt-4 text-4xl font-black tracking-normal">
              Money Module
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-amber-50">
              Keep money planning calm and private. This path starts with
              payday rhythm, savings goals, and simple budget notes.
            </p>
          </div>
          <div className="rounded-md border border-amber-200/30 bg-white/10 p-4">
            <p className="text-sm font-black uppercase tracking-normal text-amber-100">
              Current focus
            </p>
            <p className="mt-1 text-2xl font-black">Build a payday rhythm</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          icon={Coins}
          label="Tracked goals"
          value="0"
          detail="Goals can be added after storage is connected."
          tone="amber"
        />
        <StatCard
          icon={Banknote}
          label="Next payday"
          value="Set payday"
          detail="Shared with Work reminders later."
          tone="emerald"
        />
        <StatCard
          icon={ShieldCheck}
          label="Privacy"
          value="Account-only"
          detail="Money notes should never become public comparison data."
          tone="sky"
        />
      </section>

      <section>
        <SectionIntro eyebrow="Treasury board" title="Money Areas">
          The first Money path should stay light: simple planning surfaces before
          complex calculations.
        </SectionIntro>
        <div className="grid gap-4 md:grid-cols-2">
          {plannedMoneyAreas.map((area) => (
            <QuestCard
              key={area.title}
              icon={area.icon}
              title={area.title}
              description={area.description}
              tone={area.tone}
            />
          ))}
        </div>
      </section>

      <GameCard tone="emerald">
        <div className="flex gap-3">
          <IconFrame icon={ShieldCheck} tone="emerald" />
          <div>
            <h2 className="text-xl font-black tracking-normal text-slate-950">
              Keep money calm
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              The Money module should help users understand their own progress,
              not compare spending, income, or savings against anyone else.
            </p>
            <div className="mt-4">
              <EmptyState title="No money records yet">
                The first version should begin with private goal and
                payday notes, then expand only when the data model is ready.
              </EmptyState>
            </div>
          </div>
        </div>
      </GameCard>
    </div>
  );
}
