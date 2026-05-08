import type { Metadata } from "next";
import { Panel, StatusPill } from "@/components/Panel";
import { starterAchievements } from "@/lib/achievements";

export const metadata: Metadata = {
  title: "Achievements",
};

export default function AchievementsPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        <StatusPill tone="sky">Private progress</StatusPill>
        <h1 className="mt-4 text-3xl font-black tracking-normal text-slate-950">
          Achievements
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-700">
          Achievements are personal milestones for the user. There is no public
          achievements page for comparing users.
        </p>
      </section>

      <Panel title="Starter Achievement Shape" eyebrow="Data placeholder">
        <div className="grid gap-3 md:grid-cols-2">
          {starterAchievements.map((achievement) => (
            <article
              key={achievement.id}
              className="rounded-md border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-black text-slate-950">
                  {achievement.name}
                </h2>
                <StatusPill tone="slate">{achievement.visibility}</StatusPill>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {achievement.trigger}
              </p>
              <p className="mt-3 text-xs font-bold uppercase text-emerald-700">
                Module: {achievement.module}
              </p>
            </article>
          ))}
        </div>
      </Panel>
    </div>
  );
}
