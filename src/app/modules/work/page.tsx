import type { Metadata } from "next";
import { Panel, StatusPill } from "@/components/Panel";
import {
  jobStatuses,
  payCycles,
  workImplementationNotes,
  workLogSections,
  workProfileFields,
} from "@/lib/work";

export const metadata: Metadata = {
  title: "Work Module",
};

export default function WorkModulePage() {
  return (
    <div className="space-y-6">
      <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        <StatusPill tone="emerald">Work module foundation</StatusPill>
        <h1 className="mt-4 text-3xl font-black tracking-normal text-slate-950">
          Work Module
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-700">
          Track job status, basic pay information, schedule notes, and private
          work achievements. Schedule and paycheck logic are intentionally
          simple placeholders for this MVP foundation.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <Panel title="Job Profile" eyebrow="Private data">
          <form className="space-y-4">
            <label className="block">
              <span className="text-sm font-bold text-slate-800">
                Job status
              </span>
              <select
                defaultValue="Currently Employed"
                className="mt-2 h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900"
              >
                {jobStatuses.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              {workProfileFields.map((field) => (
                <label
                  key={field.id}
                  className={field.type === "textarea" ? "sm:col-span-2" : ""}
                >
                  <span className="text-sm font-bold text-slate-800">
                    {field.label}
                  </span>
                  {field.type === "textarea" ? (
                    <textarea
                      rows={4}
                      placeholder={field.placeholder}
                      className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                    />
                  ) : (
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      className="mt-2 h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900"
                    />
                  )}
                </label>
              ))}
            </div>

            <label className="block">
              <span className="text-sm font-bold text-slate-800">
                Pay cycle
              </span>
              <select className="mt-2 h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900">
                {payCycles.map((cycle) => (
                  <option key={cycle}>{cycle}</option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50 p-3">
              <input type="checkbox" className="h-4 w-4 accent-emerald-700" />
              <span className="text-sm font-bold text-slate-800">
                Two-weeks notice given
              </span>
            </label>

            <button
              type="button"
              disabled
              className="rounded-md border border-slate-300 bg-slate-100 px-4 py-3 text-sm font-bold text-slate-500"
            >
              Save placeholder
            </button>
          </form>
        </Panel>

        <div className="space-y-6">
          <Panel title="Status Model" eyebrow="Supported">
            <div className="flex flex-wrap gap-2">
              {jobStatuses.map((status) => (
                <StatusPill key={status} tone="slate">
                  {status}
                </StatusPill>
              ))}
            </div>
          </Panel>

          <Panel title="Log Sections" eyebrow="Planned">
            <div className="space-y-3">
              {workLogSections.map((section) => (
                <div
                  key={section}
                  className="rounded-md border border-slate-200 bg-slate-50 p-3 font-semibold text-slate-800"
                >
                  {section}
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Build Notes" eyebrow="MVP">
            <ul className="space-y-3">
              {workImplementationNotes.map((note) => (
                <li key={note} className="rounded-md border border-slate-200 p-3">
                  {note}
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </section>
    </div>
  );
}
