import type { Metadata } from "next";
import { BellRing, CalendarClock, CheckCircle2, Smartphone, WalletCards } from "lucide-react";
import {
  Badge,
  EmptyState,
  GameCard,
  IconFrame,
  SectionIntro,
  StatCard,
} from "@/components/Panel";
import { notificationTypes, type NotificationType } from "@/lib/notifications";
import { deriveReminders } from "@/lib/schedule";

export const metadata: Metadata = {
  title: "Reminders",
};

const categoryIcons: Record<NotificationType["category"], typeof CalendarClock> = {
  Journey: CheckCircle2,
  Payday: WalletCards,
  Work: CalendarClock,
};

const categories: NotificationType["category"][] = ["Work", "Payday", "Journey"];

export default function NotificationsPage() {
  const activeReminders = deriveReminders({
    assignments: {},
    nextPayday: null,
  });

  return (
    <div className="space-y-8">
      <section className="rounded-md border border-sky-900 bg-sky-950 p-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.24)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge tone="sky">Reminders</Badge>
            <h1 className="mt-4 text-4xl font-black tracking-normal">
              Reminder Preferences
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-sky-50">
              Choose the nudges that make your day easier. Notifications should
              be helpful, permission-based, and never noisy.
            </p>
          </div>
          <IconFrame icon={BellRing} tone="sky" />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          icon={BellRing}
          label="Active reminders"
          value={`${activeReminders.length}`}
          detail="Reminders appear only after schedule or payday data exists."
          tone="sky"
        />
        <StatCard
          icon={Smartphone}
          label="PWA install"
          value="Recommended"
          detail="Home screen install can improve direct notification support later."
          tone="amber"
        />
        <StatCard
          icon={CheckCircle2}
          label="Ready to send"
          value="No"
          detail="No reminder is active without matching user input."
          tone="emerald"
        />
      </section>

      <section>
        <SectionIntro eyebrow="Reminder map" title="Data-backed reminders">
          Life RPG should only show reminders that can be derived from saved
          schedule, payday, or journey data.
        </SectionIntro>
        <div className="grid gap-5 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = categoryIcons[category];
            const reminders = notificationTypes.filter(
              (notification) => notification.category === category,
            );

            return (
              <GameCard key={category}>
                <div className="flex items-start gap-3">
                  <IconFrame icon={Icon} tone={category === "Payday" ? "amber" : "sky"} />
                  <div>
                    <Badge tone={category === "Payday" ? "amber" : "sky"}>
                      {category}
                    </Badge>
                    <h2 className="mt-3 text-xl font-black tracking-normal text-slate-950">
                      {category} reminders
                    </h2>
                  </div>
                </div>
                <div className="mt-5 space-y-3">
                  <EmptyState
                    title={
                      category === "Work"
                        ? "No work reminders yet"
                        : category === "Payday"
                          ? "No payday reminders yet"
                          : "No journey reminders yet"
                    }
                  >
                    {category === "Work"
                      ? "Set up your schedule to unlock work reminders."
                      : category === "Payday"
                        ? "Add your next payday first."
                        : "Earn a private milestone before journey reminders appear."}
                  </EmptyState>
                  <div className="space-y-2">
                    {reminders.map((notification) => (
                      <div
                        key={notification.id}
                        className="rounded-md border border-slate-200 bg-white/80 p-3"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <p className="font-black text-slate-950">
                            {notification.label}
                          </p>
                          <Badge tone="slate">Requires setup</Badge>
                        </div>
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                          {notification.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </GameCard>
            );
          })}
        </div>
      </section>

      <GameCard tone="amber">
        <div className="flex gap-3">
          <IconFrame icon={Smartphone} tone="amber" />
          <div>
            <h2 className="text-xl font-black tracking-normal text-slate-950">
              Add Life RPG to your home screen later
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Direct push notifications often work best when the PWA is
              installed. For now, this screen sets the shape of the preference
              system without asking for notification permission.
            </p>
          </div>
        </div>
      </GameCard>
    </div>
  );
}
