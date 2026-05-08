export type ShiftTemplate = {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
};

export type AssignedShift = {
  shiftId: string;
  name: string;
  startTime: string;
  endTime: string;
};

export type ScheduleAssignments = Record<string, AssignedShift>;

export type DerivedReminder = {
  id: string;
  label: string;
  detail: string;
  category: "Work" | "Payday";
};

const dayFormatter = new Intl.DateTimeFormat("en-US", { weekday: "short" });
const monthDayFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});
const fullDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

export function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function parseDateKey(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function getWeekStart(date: Date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - start.getDay());
  return start;
}

export function getWeekDays(weekStart: Date) {
  return Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));
}

export function formatDayLabel(date: Date) {
  return dayFormatter.format(date);
}

export function formatMonthDay(date: Date) {
  return monthDayFormatter.format(date);
}

export function formatFullDate(date: Date) {
  return fullDateFormatter.format(date);
}

export function inferUpcomingDateFromMonthDay(
  month: number,
  day: number,
  referenceDate = new Date(),
) {
  if (!Number.isInteger(month) || !Number.isInteger(day)) {
    return null;
  }

  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const candidate = new Date(referenceDate.getFullYear(), month - 1, day);

  if (candidate.getMonth() !== month - 1 || candidate.getDate() !== day) {
    return null;
  }

  candidate.setHours(0, 0, 0, 0);

  const today = new Date(referenceDate);
  today.setHours(0, 0, 0, 0);

  if (candidate < today) {
    return new Date(referenceDate.getFullYear() + 1, month - 1, day);
  }

  return candidate;
}

export function getNextAssignedShift(
  assignments: ScheduleAssignments,
  referenceDate = new Date(),
) {
  const todayKey = toDateKey(referenceDate);

  return Object.entries(assignments)
    .filter(([dateKey]) => dateKey >= todayKey)
    .sort(([a], [b]) => a.localeCompare(b))[0] ?? null;
}

export function deriveReminders({
  assignments,
  nextPayday,
  referenceDate = new Date(),
}: {
  assignments: ScheduleAssignments;
  nextPayday: Date | null;
  referenceDate?: Date;
}) {
  const reminders: DerivedReminder[] = [];
  const todayKey = toDateKey(referenceDate);
  const todayShift = assignments[todayKey];

  if (todayShift) {
    reminders.push({
      id: "work-today",
      label: "You work today",
      detail: `${todayShift.name}, ${todayShift.startTime} - ${todayShift.endTime}`,
      category: "Work",
    });

    const shiftStart = new Date(`${todayKey}T${todayShift.startTime}`);
    const minutesUntilShift =
      (shiftStart.getTime() - referenceDate.getTime()) / 60000;

    if (minutesUntilShift >= 0 && minutesUntilShift <= 120) {
      reminders.push({
        id: "shift-starting-soon",
        label: "Shift starting soon",
        detail: `${todayShift.name} starts at ${todayShift.startTime}.`,
        category: "Work",
      });
    }
  }

  if (nextPayday) {
    const paydayKey = toDateKey(nextPayday);
    const daysUntilPayday = Math.round(
      (parseDateKey(paydayKey).getTime() - parseDateKey(todayKey).getTime()) /
        86400000,
    );

    if (daysUntilPayday === 0) {
      reminders.push({
        id: "payday-today",
        label: "Payday today",
        detail: "Your saved next payday is today.",
        category: "Payday",
      });
    } else if (daysUntilPayday > 0 && daysUntilPayday <= 7) {
      reminders.push({
        id: "payday-soon",
        label: "Payday soon",
        detail: `${formatFullDate(nextPayday)} is ${daysUntilPayday} day${
          daysUntilPayday === 1 ? "" : "s"
        } away.`,
        category: "Payday",
      });
    }
  }

  return reminders;
}
