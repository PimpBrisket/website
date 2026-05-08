import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import {
  BellRing,
  BriefcaseBusiness,
  CalendarDays,
  Coins,
  Flame,
  HeartPulse,
  Landmark,
  ListChecks,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
} from "lucide-react";
import {
  ActionLink,
  Badge,
  GameCard,
  IconFrame,
  ProgressBar,
  QuestCard,
  SectionIntro,
  StatCard,
} from "@/components/Panel";
import { dashboardModules, type ModuleId } from "@/lib/modules";
import { starterAchievements } from "@/lib/achievements";
import { notificationTypes } from "@/lib/notifications";

const moduleIcons: Record<ModuleId, LucideIcon> = {
  events: CalendarDays,
  fitness: HeartPulse,
  hobbies: Sparkles,
  money: Coins,
  "personal-hygiene": ShieldCheck,
  pets: HeartPulse,
  school: Landmark,
  work: BriefcaseBusiness,
};

const todaysQuests = [
  {
    title: "Review your active paths",
    description: "Check Work and Money first so the day has a clear shape.",
    meta: "Focus",
    icon: ListChecks,
    tone: "emerald" as const,
  },
  {
    title: "Set one reminder",
    description: "Pick the next notification that would actually help future you.",
    meta: "Prep",
    icon: BellRing,
    tone: "amber" as const,
  },
  {
    title: "Choose your next milestone",
    description: "Keep progress personal. No public boards, no comparison pressure.",
    meta: "Journey",
    icon: Trophy,
    tone: "sky" as const,
  },
];

export default function Home() {
  const nextMilestones = starterAchievements.slice(0, 3);
  const upcomingReminders = notificationTypes.slice(0, 3);

  return (
    <div className="space-y-8">
      <section className="command-grid overflow-hidden rounded-md border border-white/10 bg-slate-950 p-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.28)]">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
          <div>
            <div className="mb-5 flex flex-wrap gap-2">
              <Badge tone="emerald">Private home base</Badge>
              <Badge tone="amber">PWA ready</Badge>
            </div>
            <h1 className="max-w-3xl text-4xl font-black tracking-normal sm:text-5xl">
              Level up the parts of life you choose to track.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200">
              Build a personal command center for work, money, habits, reminders,
              and milestones. Your progress is for you, not a scoreboard.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ActionLink href="/onboarding" variant="ghost">
                Choose Paths
              </ActionLink>
              <ActionLink href="/modules/work" variant="ghost">
                Open Work
              </ActionLink>
            </div>
          </div>

          <div className="rounded-md border border-emerald-300/20 bg-white/10 p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-normal text-emerald-100">
                  Current Level
                </p>
                <p className="mt-1 text-4xl font-black tracking-normal text-white">
                  Level 1
                </p>
              </div>
              <IconFrame icon={Star} tone="amber" />
            </div>
            <div className="mt-5">
              <ProgressBar
                label="XP to Level 2"
                value={42}
                detail="Progress fills as your tracked actions grow."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          icon={Flame}
          label="Momentum"
          value="3-day streak"
          detail="A friendly visual nudge for daily check-ins."
          tone="rose"
        />
        <StatCard
          icon={BriefcaseBusiness}
          label="Active paths"
          value={`${dashboardModules.length} selected`}
          detail="Only selected modules should appear on the dashboard."
          tone="emerald"
        />
        <StatCard
          icon={BellRing}
          label="Next reminder"
          value="Payday soon"
          detail="Direct push can come later after PWA install support."
          tone="amber"
        />
      </section>

      <section>
        <SectionIntro eyebrow="Today" title="Today's Focus">
          A short quest list keeps the home screen useful without turning it
          into a wall of setup notes.
        </SectionIntro>
        <div className="grid gap-4 lg:grid-cols-3">
          {todaysQuests.map((quest) => (
            <QuestCard key={quest.title} {...quest} />
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1fr_0.82fr]">
        <div>
          <SectionIntro
            eyebrow="Paths"
            title="Active Modules"
            action={<ActionLink href="/onboarding" variant="secondary">Edit Paths</ActionLink>}
          >
            Your home base shows the life areas you have chosen to track.
          </SectionIntro>
          <div className="grid gap-4 sm:grid-cols-2">
            {dashboardModules.map((module) => {
              const Icon = moduleIcons[module.id];

              return (
                <Link
                  key={module.id}
                  href={module.href}
                  className="group rounded-md border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_18px_45px_rgba(15,23,42,0.12)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <IconFrame icon={Icon} tone={module.accent} />
                    <Badge tone={module.accent}>{module.status}</Badge>
                  </div>
                  <p className="mt-5 text-xs font-black uppercase tracking-normal text-slate-500">
                    {module.pathLabel}
                  </p>
                  <h3 className="mt-1 text-2xl font-black tracking-normal text-slate-950">
                    {module.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {module.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="space-y-5">
          <GameCard tone="amber">
            <div className="flex items-start gap-3">
              <IconFrame icon={Trophy} tone="amber" />
              <div>
                <Badge tone="amber">Journey</Badge>
                <h2 className="mt-3 text-xl font-black tracking-normal text-slate-950">
                  Next Milestones
                </h2>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {nextMilestones.map((achievement) => (
                <div
                  key={achievement.id}
                  className="rounded-md border border-amber-200 bg-white/80 p-3"
                >
                  <p className="font-black text-slate-950">{achievement.name}</p>
                  <p className="mt-1 text-sm text-slate-600">{achievement.trigger}</p>
                </div>
              ))}
            </div>
          </GameCard>

          <GameCard tone="sky">
            <div className="flex items-start gap-3">
              <IconFrame icon={BellRing} tone="sky" />
              <div>
                <Badge tone="sky">Upcoming</Badge>
                <h2 className="mt-3 text-xl font-black tracking-normal text-slate-950">
                  Reminders
                </h2>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {upcomingReminders.map((notification) => (
                <div
                  key={notification.id}
                  className="rounded-md border border-sky-200 bg-white/80 p-3"
                >
                  <p className="font-black text-slate-950">{notification.label}</p>
                  <p className="mt-1 text-sm text-slate-600">
                    {notification.description}
                  </p>
                </div>
              ))}
            </div>
          </GameCard>

          <GameCard tone="emerald">
            <div className="flex gap-3">
              <IconFrame icon={ShieldCheck} tone="emerald" />
              <div>
                <h2 className="font-black tracking-normal text-slate-950">
                  Private by default
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  Life RPG uses the information you choose to enter to power your
                  own dashboard, reminders, and milestones. No public rankings or
                  comparison systems belong in this app.
                </p>
              </div>
            </div>
          </GameCard>
        </div>
      </section>
    </div>
  );
}
