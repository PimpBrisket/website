import type { Metadata } from "next";
import { BellRing, CalendarClock, CheckCircle2, Smartphone, WalletCards } from "lucide-react";
import {
  Badge,
  GameCard,
  IconFrame,
  SectionIntro,
  StatCard,
} from "@/components/Panel";
import { notificationTypes, type NotificationType } from "@/lib/notifications";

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
          label="Reminder types"
          value={`${notificationTypes.length}`}
          detail="Starter reminders for Work, Payday, and Journey."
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
          label="Real push"
          value="Later"
          detail="Permissions and scheduling need a careful production plan."
          tone="emerald"
        />
      </section>

      <section>
        <SectionIntro eyebrow="Preference map" title="Choose helpful nudges">
          These controls show the planned reminder surface. Saving preferences
          comes later with private account storage.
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
                  {reminders.map((notification) => (
                    <label
                      key={notification.id}
                      className="flex items-start gap-3 rounded-md border border-slate-200 bg-slate-50 p-3"
                    >
                      <input
                        type="checkbox"
                        defaultChecked={notification.channel === "future-push"}
                        className="mt-1 h-4 w-4 accent-emerald-700"
                      />
                      <span>
                        <span className="block font-black text-slate-950">
                          {notification.label}
                        </span>
                        <span className="mt-1 block text-sm leading-6 text-slate-600">
                          {notification.description}
                        </span>
                      </span>
                    </label>
                  ))}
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
