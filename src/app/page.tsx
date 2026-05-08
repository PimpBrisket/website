import Link from "next/link";
import { Panel, StatusPill } from "@/components/Panel";
import { dashboardModules, starterModules } from "@/lib/modules";
import { starterAchievements } from "@/lib/achievements";
import { notificationTypes } from "@/lib/notifications";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-stretch">
        <div className="rounded-md border border-emerald-900 bg-emerald-950 p-6 text-white shadow-sm">
          <div className="mb-6 flex flex-wrap gap-2">
            <StatusPill tone="emerald">MVP foundation</StatusPill>
            <StatusPill tone="amber">PWA-ready shell</StatusPill>
            <StatusPill tone="sky">Private by design</StatusPill>
          </div>
          <h1 className="max-w-3xl text-4xl font-black tracking-normal sm:text-5xl">
            Turn real-life progress into personal quests.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-emerald-50">
            Life RPG is a privacy-first life management PWA. It starts with a
            small dashboard, selectable modules, private achievements, and
            reminder preferences without public rankings or social comparison.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/onboarding"
              className="rounded-md bg-white px-4 py-3 text-sm font-bold text-emerald-950 transition hover:bg-emerald-100"
            >
              Choose Modules
            </Link>
            <Link
              href="/modules/work"
              className="rounded-md border border-emerald-200 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-900"
            >
              Open Work Module
            </Link>
          </div>
        </div>
        <Panel title="Installable PWA" eyebrow="Home screen">
          <p className="text-sm leading-6 text-slate-700">
            Life RPG is built as a web app. Users should be told they can add
            the site to their home screen or app launcher for easier access and
            better direct notification support later.
          </p>
          <div className="mt-5 rounded-md border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-950">
            Push notifications are intentionally placeholder-only in this
            scaffold.
          </div>
        </Panel>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Panel title="Private Data" eyebrow="Rule">
          User-entered life data should stay private to the account and power
          only the selected dashboard, reminders, achievements, and rewards.
        </Panel>
        <Panel title="No Competition" eyebrow="Rule">
          No leaderboards, public rankings, competitive scoring, or public
          comparison systems should be added.
        </Panel>
        <Panel title="Minimal Tracking" eyebrow="Rule">
          Do not add analytics, ads, tracking pixels, or unnecessary data
          collection.
        </Panel>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <Panel title="Selected Modules" eyebrow="Dashboard">
          <div className="space-y-3">
            {dashboardModules.map((module) => (
              <Link
                key={module.id}
                href={module.href}
                className="block rounded-md border border-slate-200 bg-slate-50 p-4 transition hover:border-emerald-400 hover:bg-emerald-50"
              >
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-bold text-slate-950">{module.name}</h2>
                  <span className="text-xs font-bold uppercase text-emerald-700">
                    Selected
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {module.description}
                </p>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-600">
            This scaffold treats Work and Money as sample selected modules until
            onboarding persistence is connected.
          </p>
        </Panel>

        <Panel title="Starter Module Catalog" eyebrow="Onboarding">
          <div className="grid gap-2 sm:grid-cols-2">
            {starterModules.map((module) => (
              <div
                key={module.id}
                className="rounded-md border border-slate-200 bg-white p-3"
              >
                <p className="font-semibold text-slate-950">{module.name}</p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  {module.status}
                </p>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Panel title="Private Achievements" eyebrow="Progress">
          <div className="space-y-3">
            {starterAchievements.slice(0, 4).map((achievement) => (
              <div
                key={achievement.id}
                className="rounded-md border border-slate-200 bg-slate-50 p-4"
              >
                <p className="font-bold text-slate-950">{achievement.name}</p>
                <p className="mt-1 text-sm text-slate-600">
                  {achievement.trigger}
                </p>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Reminder Preferences" eyebrow="Notifications">
          <div className="space-y-2">
            {notificationTypes.slice(0, 5).map((notification) => (
              <div
                key={notification.id}
                className="flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-slate-50 p-3"
              >
                <span className="text-sm font-semibold text-slate-800">
                  {notification.label}
                </span>
                <StatusPill tone="slate">Planned</StatusPill>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        <p className="max-w-4xl text-lg font-semibold leading-8 text-slate-950">
          Your life data belongs to you. This app only uses the information you
          choose to enter to power your dashboard, reminders, progress,
          achievements, and rewards. We do not sell your personal data, use it
          for public leaderboards, or share your private progress with other
          users. You can edit or delete your tracked information at any time.
        </p>
        <Link
          href="/privacy"
          className="mt-5 inline-flex rounded-md border border-slate-300 px-4 py-3 text-sm font-bold text-slate-900 transition hover:border-emerald-500 hover:text-emerald-700"
        >
          Read Privacy Notes
        </Link>
      </section>
    </div>
  );
}
