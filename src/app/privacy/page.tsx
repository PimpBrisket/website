import type { Metadata } from "next";
import { EyeOff, LockKeyhole, ShieldCheck, Trash2 } from "lucide-react";
import { Badge, GameCard, IconFrame, QuestCard, SectionIntro } from "@/components/Panel";

export const metadata: Metadata = {
  title: "Privacy",
};

const privacyPrinciples = [
  {
    title: "Private to your account",
    description: "Modules, reminders, and milestones should not be shared with other users by default.",
    icon: LockKeyhole,
    tone: "emerald" as const,
  },
  {
    title: "No public comparison",
    description: "No leaderboards, public rankings, or competitive scoring systems belong here.",
    icon: EyeOff,
    tone: "amber" as const,
  },
  {
    title: "Edit or delete later",
    description: "Future production work should give users clear control over tracked information.",
    icon: Trash2,
    tone: "rose" as const,
  },
];

export default function PrivacyPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-md border border-emerald-900 bg-emerald-950 p-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.24)]">
        <Badge tone="emerald">Privacy</Badge>
        <h1 className="mt-4 text-4xl font-black tracking-normal">
          Your life data belongs to you.
        </h1>
        <p className="mt-4 max-w-4xl text-lg font-semibold leading-8 text-emerald-50">
          This app only uses the information you choose to enter to power your
          dashboard, reminders, progress, achievements, and rewards. We do not
          sell your personal data, use it for public leaderboards, or share your
          private progress with other users. You can edit or delete your tracked
          information at any time.
        </p>
      </section>

      <section>
        <SectionIntro eyebrow="Rules" title="Privacy Guardrails">
          The product should be honest: it will store account and user-entered
          data later, but only what is needed for selected features.
        </SectionIntro>
        <div className="grid gap-4 md:grid-cols-3">
          {privacyPrinciples.map((principle) => (
            <QuestCard
              key={principle.title}
              icon={principle.icon}
              title={principle.title}
              description={principle.description}
              tone={principle.tone}
            />
          ))}
        </div>
      </section>

      <GameCard tone="emerald">
        <div className="flex gap-3">
          <IconFrame icon={ShieldCheck} tone="emerald" />
          <div>
            <h2 className="text-xl font-black tracking-normal text-slate-950">
              Accurate privacy language matters
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Life RPG should say it collects only what is needed to run the
              selected features. It should not claim that no data is ever
              collected.
            </p>
          </div>
        </div>
      </GameCard>
    </div>
  );
}
