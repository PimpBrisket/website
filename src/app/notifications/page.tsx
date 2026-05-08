import type { Metadata } from "next";
import { Panel, StatusPill } from "@/components/Panel";
import { notificationTypes } from "@/lib/notifications";

export const metadata: Metadata = {
  title: "Notification Preferences",
};

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        <StatusPill tone="amber">Preferences placeholder</StatusPill>
        <h1 className="mt-4 text-3xl font-black tracking-normal text-slate-950">
          Notification Preferences
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-700">
          Direct push notifications are not implemented yet. For better direct
          notification support later, users may need to add Life RPG to their
          home screen or app launcher as an installed PWA.
        </p>
      </section>

      <Panel title="Planned Reminder Types" eyebrow="Notifications">
        <div className="space-y-3">
          {notificationTypes.map((notification) => (
            <label
              key={notification.id}
              className="flex items-start gap-3 rounded-md border border-slate-200 bg-slate-50 p-4"
            >
              <input
                type="checkbox"
                defaultChecked={notification.channel === "future-push"}
                className="mt-1 h-4 w-4 accent-emerald-700"
              />
              <span>
                <span className="block font-bold text-slate-950">
                  {notification.label}
                </span>
                <span className="mt-1 block text-sm leading-6 text-slate-600">
                  {notification.description}
                </span>
              </span>
            </label>
          ))}
        </div>
      </Panel>
    </div>
  );
}
