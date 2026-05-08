import type { Metadata } from "next";
import { Panel, StatusPill } from "@/components/Panel";

export const metadata: Metadata = {
  title: "Money Module",
};

const plannedMoneyAreas = [
  "Private income and expense notes",
  "Simple savings goals",
  "Payday-linked planning",
  "Optional budget categories",
  "Achievement hooks for personal finance milestones",
];

export default function MoneyModulePage() {
  return (
    <div className="space-y-6">
      <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        <StatusPill tone="amber">Placeholder</StatusPill>
        <h1 className="mt-4 text-3xl font-black tracking-normal text-slate-950">
          Money Module
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-700">
          This page reserves the Money module surface without building finance
          logic before the MVP data model is ready.
        </p>
      </section>

      <Panel title="Planned Private Money Areas" eyebrow="Money">
        <div className="grid gap-3 sm:grid-cols-2">
          {plannedMoneyAreas.map((area) => (
            <div
              key={area}
              className="rounded-md border border-slate-200 bg-slate-50 p-4 font-semibold text-slate-800"
            >
              {area}
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
