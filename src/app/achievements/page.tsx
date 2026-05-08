import type { Metadata } from "next";
import { CheckCircle2, LockKeyhole, Medal, ShieldCheck, Sparkles, Trophy } from "lucide-react";
import {
  Badge,
  GameCard,
  IconFrame,
  SectionIntro,
  StatCard,
} from "@/components/Panel";
import { starterAchievements } from "@/lib/achievements";

export const metadata: Metadata = {
  title: "Journey",
};

export default function AchievementsPage() {
  const nextCount = starterAchievements.filter(
    (achievement) => achievement.state === "next",
  ).length;

  return (
    <div className="space-y-8">
      <section className="rounded-md border border-violet-900 bg-violet-950 p-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.24)]">
        <Badge tone="violet">Journey</Badge>
        <h1 className="mt-4 text-4xl font-black tracking-normal">
          Milestones
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-violet-50">
          Rewards mark your private progress. They are meant to feel satisfying,
          not competitive.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          icon={Trophy}
          label="Reward path"
          value={`${starterAchievements.length} badges`}
          detail="Starter milestones for the Work path."
          tone="violet"
        />
        <StatCard
          icon={Sparkles}
          label="Next up"
          value={`${nextCount} ready`}
          detail="The next milestone is ready to pursue."
          tone="amber"
        />
        <StatCard
          icon={ShieldCheck}
          label="Visibility"
          value="Private"
          detail="Milestones are not public comparison material."
          tone="emerald"
        />
      </section>

      <section>
        <SectionIntro eyebrow="Reward board" title="Work Milestones">
          Badge cards show what can be earned later from private work events.
        </SectionIntro>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {starterAchievements.map((achievement) => {
            const isNext = achievement.state === "next";
            const isEarned = achievement.state === "earned";

            return (
              <article
                key={achievement.id}
                className={`rounded-md border p-5 shadow-sm ${
                  isNext
                    ? "border-emerald-300 bg-emerald-50"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <IconFrame
                    icon={isEarned ? CheckCircle2 : isNext ? Medal : LockKeyhole}
                    tone={isEarned ? "emerald" : isNext ? "amber" : "slate"}
                  />
                  <Badge tone={isEarned ? "emerald" : isNext ? "amber" : "slate"}>
                    {isEarned ? "Earned" : isNext ? "Next" : "Locked"}
                  </Badge>
                </div>
                <p className="mt-5 text-xs font-black uppercase tracking-normal text-slate-500">
                  {achievement.module} path
                </p>
                <h2 className="mt-1 text-xl font-black tracking-normal text-slate-950">
                  {achievement.name}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {achievement.trigger}
                </p>
                <p className="mt-4 text-xs font-black uppercase tracking-normal text-emerald-700">
                  {achievement.privacy}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <GameCard tone="emerald">
        <div className="flex gap-3">
          <IconFrame icon={ShieldCheck} tone="emerald" />
          <div>
            <h2 className="text-xl font-black tracking-normal text-slate-950">
              Personal progress only
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Journey rewards should never become public rankings, public
              badges, or a way to compare users. They exist to help one person
              see their own growth.
            </p>
          </div>
        </div>
      </GameCard>
    </div>
  );
}
