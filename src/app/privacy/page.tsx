import type { Metadata } from "next";
import { Panel, StatusPill } from "@/components/Panel";

export const metadata: Metadata = {
  title: "Privacy",
};

export default function PrivacyPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        <StatusPill tone="emerald">Privacy-first</StatusPill>
        <h1 className="mt-4 text-3xl font-black tracking-normal text-slate-950">
          Privacy
        </h1>
        <p className="mt-3 max-w-4xl text-lg font-semibold leading-8 text-slate-950">
          Your life data belongs to you. This app only uses the information you
          choose to enter to power your dashboard, reminders, progress,
          achievements, and rewards. We do not sell your personal data, use it
          for public leaderboards, or share your private progress with other
          users. You can edit or delete your tracked information at any time.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <Panel title="Collected by Choice" eyebrow="Data">
          The app should collect only what is needed to run selected features,
          such as account data, module preferences, reminders, and user-entered
          progress.
        </Panel>
        <Panel title="Private to Account" eyebrow="Access">
          Personal modules, achievements, and progress should not be shared with
          other users by default.
        </Panel>
        <Panel title="Delete Later" eyebrow="Control">
          Future production work should include clear edit and delete paths for
          tracked information.
        </Panel>
      </section>
    </div>
  );
}
