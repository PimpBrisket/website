import type { Metadata } from "next";
import {
  BadgeDollarSign,
  BellRing,
  BriefcaseBusiness,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  ClipboardList,
  Medal,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import {
  Badge,
  EmptyState,
  Field,
  GameCard,
  IconFrame,
  ProgressBar,
  QuestCard,
  SectionIntro,
  StatCard,
} from "@/components/Panel";
import { starterAchievements } from "@/lib/achievements";
import {
  jobStatuses,
  payCycles,
  workLogSections,
  workProfileFields,
  workSections,
  workSnapshot,
  workTimeline,
} from "@/lib/work";

export const metadata: Metadata = {
  title: "Work Module",
};

const inputClass =
  "h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 shadow-sm";
const textareaClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm";

export default function WorkModulePage() {
  const workMilestones = starterAchievements.slice(0, 5);

  return (
    <div className="space-y-8">
      <section className="command-grid overflow-hidden rounded-md border border-white/10 bg-slate-950 p-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.28)]">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <Badge tone="emerald">Career path</Badge>
            <h1 className="mt-4 text-4xl font-black tracking-normal">
              Work Command Center
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200">
              {workSnapshot.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {jobStatuses.map((status) => (
                <span
                  key={status}
                  className={`rounded-md border px-3 py-2 text-xs font-black uppercase tracking-normal ${
                    status === workSnapshot.status
                      ? "border-emerald-300 bg-emerald-300 text-emerald-950"
                      : "border-white/15 bg-white/10 text-slate-100"
                  }`}
                >
                  {status}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-md border border-emerald-300/20 bg-white/10 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase tracking-normal text-emerald-100">
                  Current role
                </p>
                <p className="mt-1 text-3xl font-black tracking-normal text-white">
                  {workSnapshot.title}
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  {workSnapshot.company}
                </p>
              </div>
              <IconFrame icon={BriefcaseBusiness} tone="emerald" />
            </div>
            <div className="mt-5">
              <ProgressBar
                label="Career path readiness"
                value={28}
                detail="Add role details, pay rhythm, and schedule notes to complete the path."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <StatCard
          icon={CalendarClock}
          label="Next shift"
          value={workSnapshot.nextShift}
          detail="Workday reminders can use this later."
          tone="sky"
        />
        <StatCard
          icon={CircleDollarSign}
          label="Next payday"
          value={workSnapshot.nextPayday}
          detail="Payday reminders stay private."
          tone="amber"
        />
        <StatCard
          icon={BadgeDollarSign}
          label="Pay rate"
          value={workSnapshot.payRate}
          detail="Track the rate that matters to you."
          tone="emerald"
        />
        <StatCard
          icon={Medal}
          label="Next reward"
          value="First Check"
          detail="Log a paycheck to start the reward trail."
          tone="rose"
        />
      </section>

      <section>
        <SectionIntro eyebrow="Path map" title="Work Sections">
          The Work module is organized like a career board instead of one long
          raw form.
        </SectionIntro>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {workSections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="whitespace-nowrap rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-black text-slate-700 shadow-sm transition hover:border-emerald-300 hover:text-emerald-800"
            >
              {section.label}
            </a>
          ))}
        </div>
      </section>

      <section id="overview" className="grid gap-6 lg:grid-cols-[1fr_0.75fr]">
        <GameCard>
          <div className="flex items-start gap-3">
            <IconFrame icon={ClipboardList} tone="emerald" />
            <div>
              <Badge tone="emerald">Overview</Badge>
              <h2 className="mt-3 text-2xl font-black tracking-normal text-slate-950">
                Role Profile
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Capture the basics for the job track. These fields are ready for
                private account storage when saving is added.
              </p>
            </div>
          </div>

          <form className="mt-6 space-y-5">
            <Field label="Job status">
              <select defaultValue={workSnapshot.status} className={inputClass}>
                {jobStatuses.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              {workProfileFields.map((field) => (
                <Field
                  key={field.id}
                  label={field.label}
                  hint={field.id === "workSchedule" ? "Keep this simple for now." : undefined}
                >
                  {field.type === "textarea" ? (
                    <textarea
                      rows={4}
                      placeholder={field.placeholder}
                      className={textareaClass}
                    />
                  ) : (
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      className={inputClass}
                    />
                  )}
                </Field>
              ))}
            </div>

            <Field label="Pay cycle">
              <select className={inputClass}>
                {payCycles.map((cycle) => (
                  <option key={cycle}>{cycle}</option>
                ))}
              </select>
            </Field>

            <label className="flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50 p-3">
              <input type="checkbox" className="h-4 w-4 accent-emerald-700" />
              <span className="text-sm font-black text-slate-800">
                Two-weeks notice given
              </span>
            </label>

            <button
              type="button"
              disabled
              className="rounded-md border border-slate-300 bg-slate-100 px-4 py-3 text-sm font-black text-slate-500"
            >
              Save to private profile
            </button>
          </form>
        </GameCard>

        <div className="space-y-5">
          <QuestCard
            icon={ShieldCheck}
            title="Private work data"
            description="Work details should stay tied to the user's account and never become public comparison material."
            meta="Privacy"
            tone="emerald"
          />
          <QuestCard
            icon={TrendingUp}
            title="Career growth trail"
            description="Raises, promotions, benefits, and clean exits become career moments later."
            meta="Career"
            tone="amber"
          />
          <EmptyState title="Account sync needed">
            Saving is disabled until private account storage is ready.
          </EmptyState>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <GameCard tone="sky" className="lg:col-span-1">
          <div id="schedule" className="scroll-mt-24">
            <IconFrame icon={CalendarDays} tone="sky" />
            <h2 className="mt-4 text-2xl font-black tracking-normal text-slate-950">
              Schedule
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Add simple shift notes first. A full schedule engine can wait.
            </p>
            <div className="mt-5 space-y-3">
              {workTimeline.map((item) => (
                <div
                  key={item.title}
                  className="rounded-md border border-sky-200 bg-white/80 p-3"
                >
                  <p className="font-black text-slate-950">{item.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </GameCard>

        <GameCard tone="amber" className="lg:col-span-1">
          <div id="paychecks" className="scroll-mt-24">
            <IconFrame icon={CircleDollarSign} tone="amber" />
            <h2 className="mt-4 text-2xl font-black tracking-normal text-slate-950">
              Paychecks
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Track paydays and paycheck entries without calculating anything
              complex yet.
            </p>
            <div className="mt-5">
              <EmptyState title="No paychecks logged">
                The first paycheck entry will start the First Check milestone.
              </EmptyState>
            </div>
          </div>
        </GameCard>

        <GameCard tone="rose" className="lg:col-span-1">
          <div id="career" className="scroll-mt-24">
            <IconFrame icon={TrendingUp} tone="rose" />
            <h2 className="mt-4 text-2xl font-black tracking-normal text-slate-950">
              Career
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Keep career changes visible as personal milestones.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {workLogSections.map((section) => (
                <Badge key={section} tone="rose">
                  {section}
                </Badge>
              ))}
            </div>
          </div>
        </GameCard>
      </section>

      <section id="rewards" className="scroll-mt-24">
        <SectionIntro eyebrow="Rewards" title="Work Milestones">
          These rewards are personal. They do not feed public rankings or social
          comparison.
        </SectionIntro>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {workMilestones.map((achievement) => (
            <article
              key={achievement.id}
              className="rounded-md border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <IconFrame
                  icon={achievement.state === "next" ? CheckCircle2 : Medal}
                  tone={achievement.state === "next" ? "emerald" : "slate"}
                />
                <Badge tone={achievement.state === "next" ? "emerald" : "slate"}>
                  {achievement.state === "next" ? "Next" : "Locked"}
                </Badge>
              </div>
              <h3 className="mt-4 font-black tracking-normal text-slate-950">
                {achievement.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {achievement.trigger}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-md border border-slate-200 bg-white p-5">
        <div className="flex gap-3">
          <IconFrame icon={BellRing} tone="amber" />
          <div>
            <h2 className="font-black tracking-normal text-slate-950">
              Reminder-ready, not notification-heavy
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Direct push notifications should wait until install behavior,
              permissions, and scheduling are designed carefully.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
