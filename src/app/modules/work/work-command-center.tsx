"use client";

import { useMemo, useState } from "react";
import {
  BadgeDollarSign,
  BellRing,
  BriefcaseBusiness,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Medal,
  Plus,
  ShieldCheck,
  Trash2,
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
  workSections,
  workSnapshot,
} from "@/lib/work";
import {
  addDays,
  deriveReminders,
  formatDayLabel,
  formatFullDate,
  formatMonthDay,
  getNextAssignedShift,
  getWeekDays,
  getWeekStart,
  inferUpcomingDateFromMonthDay,
  parseDateKey,
  type ScheduleAssignments,
  type ShiftTemplate,
  toDateKey,
} from "@/lib/schedule";

const inputClass =
  "h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 shadow-sm";

export function WorkCommandCenter() {
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobStatus, setJobStatus] = useState(workSnapshot.status);
  const [startDate, setStartDate] = useState("");
  const [payRate, setPayRate] = useState("");
  const [payCycle, setPayCycle] = useState("Bi-weekly");
  const [paydayMonth, setPaydayMonth] = useState("");
  const [paydayDay, setPaydayDay] = useState("");
  const [resignationDate, setResignationDate] = useState("");
  const [twoWeeksNotice, setTwoWeeksNotice] = useState(false);
  const [weekStart, setWeekStart] = useState(() => getWeekStart(new Date()));
  const [selectedDateKey, setSelectedDateKey] = useState(() =>
    toDateKey(new Date()),
  );
  const [shiftName, setShiftName] = useState("");
  const [shiftStart, setShiftStart] = useState("");
  const [shiftEnd, setShiftEnd] = useState("");
  const [selectedShiftId, setSelectedShiftId] = useState("");
  const [shiftTemplates, setShiftTemplates] = useState<ShiftTemplate[]>([]);
  const [assignments, setAssignments] = useState<ScheduleAssignments>({});

  const nextPayday = useMemo(() => {
    if (!paydayMonth || !paydayDay) {
      return null;
    }

    return inferUpcomingDateFromMonthDay(
      Number(paydayMonth),
      Number(paydayDay),
    );
  }, [paydayDay, paydayMonth]);

  const weekDays = useMemo(() => getWeekDays(weekStart), [weekStart]);
  const selectedShift = assignments[selectedDateKey] ?? null;
  const nextShiftEntry = getNextAssignedShift(assignments);
  const reminders = deriveReminders({ assignments, nextPayday });
  const workReminders = reminders.filter(
    (reminder) => reminder.category === "Work",
  );
  const paydayReminders = reminders.filter(
    (reminder) => reminder.category === "Payday",
  );

  const readinessScore = Math.round(
    ([
      Boolean(companyName),
      Boolean(jobTitle),
      Boolean(payRate),
      Boolean(nextPayday),
      Object.keys(assignments).length > 0,
    ].filter(Boolean).length /
      5) *
      100,
  );

  const currentRole = jobTitle || "No role added";
  const currentCompany = companyName || "No company added";
  const nextShiftLabel = nextShiftEntry
    ? `${formatMonthDay(parseDateKey(nextShiftEntry[0]))}: ${
        nextShiftEntry[1].name
      }`
    : "No schedule set";
  const nextPaydayLabel = nextPayday ? formatFullDate(nextPayday) : "No payday set";

  function addShiftTemplate() {
    if (!shiftName.trim() || !shiftStart || !shiftEnd) {
      return;
    }

    const id = crypto.randomUUID();

    setShiftTemplates((current) => [
      ...current,
      {
        id,
        name: shiftName.trim(),
        startTime: shiftStart,
        endTime: shiftEnd,
      },
    ]);
    setSelectedShiftId(id);
    setShiftName("");
    setShiftStart("");
    setShiftEnd("");
  }

  function assignSelectedShift() {
    const template = shiftTemplates.find((shift) => shift.id === selectedShiftId);

    if (!template) {
      return;
    }

    setAssignments((current) => ({
      ...current,
      [selectedDateKey]: {
        shiftId: template.id,
        name: template.name,
        startTime: template.startTime,
        endTime: template.endTime,
      },
    }));
  }

  function clearSelectedDay() {
    setAssignments((current) => {
      const next = { ...current };
      delete next[selectedDateKey];
      return next;
    });
  }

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
              Keep your work path, pay rhythm, schedule, and career wins in one
              private place.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {jobStatuses.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setJobStatus(status)}
                  className={`rounded-md border px-3 py-2 text-xs font-black uppercase tracking-normal transition ${
                    status === jobStatus
                      ? "border-emerald-300 bg-emerald-300 text-emerald-950"
                      : "border-white/15 bg-white/10 text-slate-100 hover:border-emerald-200"
                  }`}
                >
                  {status}
                </button>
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
                  {currentRole}
                </p>
                <p className="mt-1 text-sm text-slate-200">{currentCompany}</p>
              </div>
              <IconFrame icon={BriefcaseBusiness} tone="emerald" />
            </div>
            <div className="mt-5">
              <ProgressBar
                label="Career path readiness"
                value={readinessScore}
                detail="Readiness only reflects fields you have filled in this session."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <StatCard
          icon={CalendarClock}
          label="Next shift"
          value={nextShiftLabel}
          detail={
            nextShiftEntry
              ? `${nextShiftEntry[1].startTime} - ${nextShiftEntry[1].endTime}`
              : "Assign a saved shift to a day first."
          }
          tone="sky"
        />
        <StatCard
          icon={CircleDollarSign}
          label="Next payday"
          value={nextPaydayLabel}
          detail="Enter month and day; the year is inferred."
          tone="amber"
        />
        <StatCard
          icon={BadgeDollarSign}
          label="Pay rate"
          value={payRate || "No pay rate set"}
          detail={payRate ? `${payCycle} pay cycle` : "Add a rate when ready."}
          tone="emerald"
        />
        <StatCard
          icon={BellRing}
          label="Derived reminders"
          value={reminders.length ? `${reminders.length} ready` : "None yet"}
          detail={
            reminders.length
              ? "Based on schedule and payday inputs."
              : "Add schedule or payday data first."
          }
          tone="rose"
        />
      </section>

      <section>
        <SectionIntro eyebrow="Path map" title="Work Sections">
          The Work module stays simple, but each area now depends on data the
          user actually enters.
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
                These details stay local for now. They are displayed immediately
                only where they can be honestly derived from your input.
              </p>
            </div>
          </div>

          <form className="mt-6 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Company name or nickname">
                <input
                  value={companyName}
                  onChange={(event) => setCompanyName(event.target.value)}
                  placeholder="Example: Main Street Cafe"
                  className={inputClass}
                />
              </Field>
              <Field label="Job title">
                <input
                  value={jobTitle}
                  onChange={(event) => setJobTitle(event.target.value)}
                  placeholder="Example: Shift Lead"
                  className={inputClass}
                />
              </Field>
              <Field label="Start date">
                <input
                  type="date"
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Pay rate">
                <input
                  value={payRate}
                  onChange={(event) => setPayRate(event.target.value)}
                  placeholder="Example: 18.50/hr"
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-[1fr_0.8fr_0.8fr]">
              <Field label="Pay cycle">
                <select
                  value={payCycle}
                  onChange={(event) => setPayCycle(event.target.value)}
                  className={inputClass}
                >
                  {payCycles.map((cycle) => (
                    <option key={cycle}>{cycle}</option>
                  ))}
                </select>
              </Field>
              <Field label="Next pay month" hint="Use numbers 1-12.">
                <input
                  type="number"
                  min="1"
                  max="12"
                  value={paydayMonth}
                  onChange={(event) => setPaydayMonth(event.target.value)}
                  placeholder="1"
                  className={inputClass}
                />
              </Field>
              <Field label="Next pay day" hint="The year is inferred.">
                <input
                  type="number"
                  min="1"
                  max="31"
                  value={paydayDay}
                  onChange={(event) => setPaydayDay(event.target.value)}
                  placeholder="14"
                  className={inputClass}
                />
              </Field>
            </div>

            {paydayMonth || paydayDay ? (
              <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-sm font-semibold text-amber-950">
                {nextPayday
                  ? `Next payday will be treated as ${formatFullDate(nextPayday)}.`
                  : "Enter a valid month and day to derive the next payday."}
              </div>
            ) : null}

            <Field label="Resignation date" hint="Optional. Leave blank if you are not resigning.">
              <input
                type="date"
                value={resignationDate}
                onChange={(event) => {
                  setResignationDate(event.target.value);
                  if (!event.target.value) {
                    setTwoWeeksNotice(false);
                  }
                }}
                className={inputClass}
              />
            </Field>

            {resignationDate ? (
              <label className="flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50 p-3">
                <input
                  type="checkbox"
                  checked={twoWeeksNotice}
                  onChange={(event) => setTwoWeeksNotice(event.target.checked)}
                  className="h-4 w-4 accent-emerald-700"
                />
                <span className="text-sm font-black text-slate-800">
                  Two-weeks notice given
                </span>
              </label>
            ) : null}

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
          <EmptyState title="Local only for now">
            This screen updates from your current inputs, but saving still waits
            for private account storage.
          </EmptyState>
        </div>
      </section>

      <section id="schedule" className="scroll-mt-24 space-y-5">
        <SectionIntro eyebrow="Schedule" title="Weekly Shift Calendar">
          Create reusable shifts, then assign them to specific days. Reminders
          appear only after a shift is assigned.
        </SectionIntro>

        <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
          <GameCard tone="sky">
            <div className="flex items-start gap-3">
              <IconFrame icon={CalendarDays} tone="sky" />
              <div>
                <Badge tone="sky">Custom shifts</Badge>
                <h2 className="mt-3 text-xl font-black tracking-normal text-slate-950">
                  Reusable shift library
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  Add the shifts you actually work, then reuse them across weeks.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-3">
              <Field label="Shift name">
                <input
                  value={shiftName}
                  onChange={(event) => setShiftName(event.target.value)}
                  placeholder="Morning Shift"
                  className={inputClass}
                />
              </Field>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Start time">
                  <input
                    type="time"
                    value={shiftStart}
                    onChange={(event) => setShiftStart(event.target.value)}
                    className={inputClass}
                  />
                </Field>
                <Field label="End time">
                  <input
                    type="time"
                    value={shiftEnd}
                    onChange={(event) => setShiftEnd(event.target.value)}
                    className={inputClass}
                  />
                </Field>
              </div>
              <button
                type="button"
                onClick={addShiftTemplate}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-sky-700 bg-sky-700 px-4 text-sm font-black text-white transition hover:bg-sky-800"
              >
                <Plus className="h-4 w-4" />
                Save shift
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {shiftTemplates.length ? (
                shiftTemplates.map((shift) => (
                  <div
                    key={shift.id}
                    className="rounded-md border border-sky-200 bg-white/80 p-3"
                  >
                    <p className="font-black text-slate-950">{shift.name}</p>
                    <p className="mt-1 text-sm text-slate-600">
                      {shift.startTime} - {shift.endTime}
                    </p>
                  </div>
                ))
              ) : (
                <EmptyState title="No saved shifts yet">
                  Create a shift like Morning Shift or Day Shift before assigning
                  work days.
                </EmptyState>
              )}
            </div>
          </GameCard>

          <GameCard>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Badge tone="emerald">Week view</Badge>
                <h2 className="mt-3 text-xl font-black tracking-normal text-slate-950">
                  {formatMonthDay(weekDays[0])} - {formatMonthDay(weekDays[6])}
                </h2>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setWeekStart((current) => addDays(current, -7))}
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-black text-slate-700"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setWeekStart(getWeekStart(new Date()))}
                  className="inline-flex h-10 items-center rounded-md border border-slate-300 bg-white px-3 text-sm font-black text-slate-700"
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={() => setWeekStart((current) => addDays(current, 7))}
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-black text-slate-700"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-7">
              {weekDays.map((date) => {
                const dateKey = toDateKey(date);
                const assignment = assignments[dateKey];
                const isSelected = dateKey === selectedDateKey;

                return (
                  <button
                    key={dateKey}
                    type="button"
                    onClick={() => setSelectedDateKey(dateKey)}
                    className={`min-h-32 rounded-md border p-3 text-left transition ${
                      isSelected
                        ? "border-emerald-500 bg-emerald-50 shadow-sm"
                        : "border-slate-200 bg-slate-50 hover:border-emerald-300"
                    }`}
                  >
                    <p className="text-xs font-black uppercase tracking-normal text-slate-500">
                      {formatDayLabel(date)}
                    </p>
                    <p className="mt-1 text-lg font-black text-slate-950">
                      {formatMonthDay(date)}
                    </p>
                    {assignment ? (
                      <div className="mt-3 rounded-md border border-emerald-200 bg-white p-2">
                        <p className="text-sm font-black text-slate-950">
                          {assignment.name}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-slate-600">
                          {assignment.startTime} - {assignment.endTime}
                        </p>
                      </div>
                    ) : (
                      <p className="mt-3 text-sm font-semibold text-slate-500">
                        Off
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-md border border-slate-200 bg-slate-50 p-4">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="flex-1">
                  <p className="text-sm font-black uppercase tracking-normal text-slate-500">
                    Selected day
                  </p>
                  <p className="mt-1 text-xl font-black text-slate-950">
                    {formatFullDate(parseDateKey(selectedDateKey))}
                  </p>
                  {selectedShift ? (
                    <p className="mt-1 text-sm text-slate-600">
                      Current assignment: {selectedShift.name},{" "}
                      {selectedShift.startTime} - {selectedShift.endTime}
                    </p>
                  ) : (
                    <p className="mt-1 text-sm text-slate-600">
                      No shift assigned for this day.
                    </p>
                  )}
                </div>
                <div className="grid gap-2 sm:grid-cols-[1fr_auto_auto]">
                  <select
                    value={selectedShiftId}
                    onChange={(event) => setSelectedShiftId(event.target.value)}
                    className={inputClass}
                    disabled={!shiftTemplates.length}
                  >
                    <option value="">
                      {shiftTemplates.length ? "Pick a saved shift" : "Create a shift first"}
                    </option>
                    {shiftTemplates.map((shift) => (
                      <option key={shift.id} value={shift.id}>
                        {shift.name}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={assignSelectedShift}
                    disabled={!selectedShiftId}
                    className="inline-flex h-11 items-center justify-center rounded-md border border-emerald-700 bg-emerald-700 px-4 text-sm font-black text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:border-slate-300 disabled:bg-slate-200 disabled:text-slate-500"
                  >
                    Assign
                  </button>
                  <button
                    type="button"
                    onClick={clearSelectedDay}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-sm font-black text-slate-700 transition hover:border-rose-300 hover:text-rose-700"
                  >
                    <Trash2 className="h-4 w-4" />
                    Off
                  </button>
                </div>
              </div>
            </div>
          </GameCard>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <GameCard tone="amber">
          <div id="paychecks" className="scroll-mt-24">
            <IconFrame icon={CircleDollarSign} tone="amber" />
            <h2 className="mt-4 text-2xl font-black tracking-normal text-slate-950">
              Paychecks
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Paycheck logging is still intentionally simple. Payday reminders
              appear only after a valid next payday is entered.
            </p>
            <div className="mt-5">
              <EmptyState title="No paychecks logged">
                The first paycheck entry will start the First Check milestone.
              </EmptyState>
            </div>
          </div>
        </GameCard>

        <GameCard tone="rose">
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

      <section>
        <SectionIntro eyebrow="Reminders" title="Derived From Your Inputs">
          Reminders are shown only when schedule or payday data exists.
        </SectionIntro>
        <div className="grid gap-4 lg:grid-cols-2">
          <GameCard tone="sky">
            <h3 className="text-xl font-black text-slate-950">Work reminders</h3>
            <div className="mt-4 space-y-3">
              {workReminders.length ? (
                workReminders.map((reminder) => (
                  <div
                    key={reminder.id}
                    className="rounded-md border border-sky-200 bg-white/80 p-3"
                  >
                    <p className="font-black text-slate-950">{reminder.label}</p>
                    <p className="mt-1 text-sm text-slate-600">
                      {reminder.detail}
                    </p>
                  </div>
                ))
              ) : (
                <EmptyState title="No work reminders yet">
                  Set up your schedule to unlock work reminders.
                </EmptyState>
              )}
            </div>
          </GameCard>

          <GameCard tone="amber">
            <h3 className="text-xl font-black text-slate-950">Payday reminders</h3>
            <div className="mt-4 space-y-3">
              {paydayReminders.length ? (
                paydayReminders.map((reminder) => (
                  <div
                    key={reminder.id}
                    className="rounded-md border border-amber-200 bg-white/80 p-3"
                  >
                    <p className="font-black text-slate-950">{reminder.label}</p>
                    <p className="mt-1 text-sm text-slate-600">
                      {reminder.detail}
                    </p>
                  </div>
                ))
              ) : (
                <EmptyState title="No payday reminders yet">
                  Add your next payday first.
                </EmptyState>
              )}
            </div>
          </GameCard>
        </div>
      </section>

      <section id="rewards" className="scroll-mt-24">
        <SectionIntro eyebrow="Rewards" title="Work Milestones">
          These rewards are personal. They do not feed public rankings or social
          comparison.
        </SectionIntro>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {starterAchievements.slice(0, 5).map((achievement) => (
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
