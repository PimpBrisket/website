"use client";

import { useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  BriefcaseBusiness,
  CalendarDays,
  Coins,
  Dumbbell,
  GraduationCap,
  Palette,
  PawPrint,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  ActionLink,
  Badge,
  GameCard,
  IconFrame,
  SectionIntro,
} from "@/components/Panel";
import {
  defaultSelectedModuleIds,
  type ModuleId,
  starterModules,
} from "@/lib/modules";

const moduleIcons: Record<ModuleId, LucideIcon> = {
  events: CalendarDays,
  fitness: Dumbbell,
  hobbies: Palette,
  money: Coins,
  "personal-hygiene": Sparkles,
  pets: PawPrint,
  school: GraduationCap,
  work: BriefcaseBusiness,
};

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
    <div className="space-y-8">
      <section className="rounded-md border border-emerald-900 bg-emerald-950 p-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.24)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge tone="emerald">Choose your paths</Badge>
            <h1 className="mt-4 text-4xl font-black tracking-normal">
              Build your personal quest board.
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-emerald-50">
              Pick the life areas you want on your dashboard. You can add,
              remove, and tune paths later as your routine changes.
            </p>
          </div>
          <div className="rounded-md border border-emerald-300/30 bg-white/10 p-4">
            <p className="text-sm font-bold uppercase tracking-normal text-emerald-100">
              Selected paths
            </p>
            <p className="mt-1 text-3xl font-black">{selected.length}</p>
          </div>
        </div>
      </section>

      <section>
        <SectionIntro eyebrow="Modules" title="Available Paths">
          Each card is a private life area. Selected paths become part of your
          home base.
        </SectionIntro>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {starterModules.map((module) => {
            const isSelected = selected.includes(module.id);
            const Icon = moduleIcons[module.id];

            return (
              <label
                key={module.id}
                className={`group cursor-pointer rounded-md border p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(15,23,42,0.12)] ${
                  isSelected
                    ? "border-emerald-400 bg-emerald-50"
                    : "border-slate-200 bg-white"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleModule(module.id)}
                  className="sr-only"
                />
                <div className="flex items-start justify-between gap-4">
                  <IconFrame icon={Icon} tone={module.accent} />
                  <Badge tone={isSelected ? "emerald" : "slate"}>
                    {isSelected ? "Chosen" : "Open"}
                  </Badge>
                </div>
                <p className="mt-5 text-xs font-black uppercase tracking-normal text-slate-500">
                  {module.pathLabel}
                </p>
                <h2 className="mt-1 text-xl font-black tracking-normal text-slate-950">
                  {module.name}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {module.description}
                </p>
              </label>
            );
          })}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.75fr]">
        <GameCard tone="emerald">
          <div className="flex gap-3">
            <IconFrame icon={ShieldCheck} tone="emerald" />
            <div>
              <h2 className="text-xl font-black tracking-normal text-slate-950">
                Your dashboard adapts to your choices.
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                This preview shows the selected paths that would become visible
                on the home screen. Selections should be saved privately to the
                user account once account storage is connected.
              </p>
            </div>
          </div>
        </GameCard>

        <GameCard>
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-black tracking-normal text-slate-950">
              Current Loadout
            </h2>
            <Badge tone="amber">{selectedModules.length} paths</Badge>
          </div>
          <div className="mt-4 space-y-3">
            {selectedModules.map((module) => {
              const Icon = moduleIcons[module.id];

              return (
                <div
                  key={module.id}
                  className="flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50 p-3"
                >
                  <IconFrame icon={Icon} tone={module.accent} />
                  <div>
                    <p className="font-black text-slate-950">{module.name}</p>
                    <p className="text-sm text-slate-600">{module.pathLabel}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-5">
            <ActionLink href="/" variant="primary">
              Return Home
            </ActionLink>
          </div>
        </GameCard>
      </section>
    </div>
  );
}
