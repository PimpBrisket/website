"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  defaultSelectedModuleIds,
  type ModuleId,
  starterModules,
} from "@/lib/modules";
import { Panel, StatusPill } from "@/components/Panel";

export function ModulePicker() {
  const [selected, setSelected] = useState<ModuleId[]>(defaultSelectedModuleIds);

  const selectedModules = useMemo(
    () => starterModules.filter((module) => selected.includes(module.id)),
    [selected],
  );

  function toggleModule(moduleId: ModuleId) {
    setSelected((current) =>
      current.includes(moduleId)
        ? current.filter((id) => id !== moduleId)
        : [...current, moduleId],
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        <StatusPill tone="emerald">Onboarding placeholder</StatusPill>
        <h1 className="mt-4 text-3xl font-black tracking-normal text-slate-950">
          Choose Life Modules
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-700">
          After account creation, users choose which private life modules they
          want to track. Only selected modules should appear on their dashboard.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.75fr]">
        <Panel title="Available Starter Modules" eyebrow="Module picker">
          <div className="grid gap-3 sm:grid-cols-2">
            {starterModules.map((module) => {
              const isSelected = selected.includes(module.id);

              return (
                <label
                  key={module.id}
                  className={`block rounded-md border p-4 transition ${
                    isSelected
                      ? "border-emerald-500 bg-emerald-50"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleModule(module.id)}
                      className="mt-1 h-4 w-4 accent-emerald-700"
                    />
                    <span>
                      <span className="block font-bold text-slate-950">
                        {module.name}
                      </span>
                      <span className="mt-1 block text-sm leading-6 text-slate-600">
                        {module.description}
                      </span>
                    </span>
                  </div>
                </label>
              );
            })}
          </div>
        </Panel>

        <Panel title="Selected Dashboard Modules" eyebrow="Preview">
          <div className="space-y-3">
            {selectedModules.map((module) => (
              <div
                key={module.id}
                className="rounded-md border border-slate-200 bg-slate-50 p-3"
              >
                <p className="font-bold text-slate-950">{module.name}</p>
                <p className="text-sm text-slate-600">{module.status}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-600">
            Selections are local UI state in this MVP scaffold. Persist them to
            Supabase after auth is configured.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex rounded-md bg-emerald-800 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-900"
          >
            Return to Dashboard
          </Link>
        </Panel>
      </section>
    </div>
  );
}
