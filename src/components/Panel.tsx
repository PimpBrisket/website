import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type Tone = "emerald" | "amber" | "sky" | "rose" | "violet" | "slate";

const badgeTones: Record<Tone, string> = {
  amber: "border-amber-300 bg-amber-100 text-amber-950",
  emerald: "border-emerald-300 bg-emerald-100 text-emerald-950",
  rose: "border-rose-300 bg-rose-100 text-rose-950",
  sky: "border-sky-300 bg-sky-100 text-sky-950",
  slate: "border-slate-300 bg-slate-100 text-slate-800",
  violet: "border-violet-300 bg-violet-100 text-violet-950",
};

const iconTones: Record<Tone, string> = {
  amber: "border-amber-300 bg-amber-100 text-amber-800",
  emerald: "border-emerald-300 bg-emerald-100 text-emerald-800",
  rose: "border-rose-300 bg-rose-100 text-rose-800",
  sky: "border-sky-300 bg-sky-100 text-sky-800",
  slate: "border-slate-300 bg-slate-100 text-slate-700",
  violet: "border-violet-300 bg-violet-100 text-violet-800",
};

const cardTones: Record<Tone, string> = {
  amber: "border-amber-200 bg-amber-50",
  emerald: "border-emerald-200 bg-emerald-50",
  rose: "border-rose-200 bg-rose-50",
  sky: "border-sky-200 bg-sky-50",
  slate: "border-slate-200 bg-white",
  violet: "border-violet-200 bg-violet-50",
};

export function Badge({
  children,
  tone = "slate",
}: {
  children: ReactNode;
  tone?: Tone;
}) {
  return (
    <span
      className={`inline-flex w-fit items-center rounded-md border px-2.5 py-1 text-xs font-black uppercase tracking-normal ${badgeTones[tone]}`}
    >
      {children}
    </span>
  );
}

export const StatusPill = Badge;

export function IconFrame({
  icon: Icon,
  tone = "emerald",
}: {
  icon: LucideIcon | ComponentType<{ className?: string }>;
  tone?: Tone;
}) {
  return (
    <span
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border ${iconTones[tone]}`}
    >
      <Icon className="h-5 w-5" />
    </span>
  );
}

export function GameCard({
  children,
  className = "",
  tone = "slate",
}: {
  children: ReactNode;
  className?: string;
  tone?: Tone;
}) {
  return (
    <section
      className={`rounded-md border p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)] ${cardTones[tone]} ${className}`}
    >
      {children}
    </section>
  );
}

export function Panel({
  children,
  eyebrow,
  title,
  className = "",
}: {
  children: ReactNode;
  eyebrow?: string;
  title: string;
  className?: string;
}) {
  return (
    <GameCard className={className}>
      {eyebrow ? <Badge tone="emerald">{eyebrow}</Badge> : null}
      <h2 className="mt-3 text-xl font-black tracking-normal text-slate-950">
        {title}
      </h2>
      <div className="mt-4 text-sm leading-6 text-slate-700">{children}</div>
    </GameCard>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  children,
  action,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow ? (
          <p className="text-xs font-black uppercase tracking-normal text-emerald-700">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="mt-1 text-2xl font-black tracking-normal text-slate-950">
          {title}
        </h2>
        {children ? (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            {children}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

export function ProgressBar({
  label,
  value,
  detail,
}: {
  label: string;
  value: number;
  detail?: string;
}) {
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4 text-sm">
        <span className="font-bold text-slate-100">{label}</span>
        <span className="font-black text-amber-200">{safeValue}%</span>
      </div>
      <div className="h-3 rounded-md border border-emerald-300/30 bg-emerald-950/70 p-0.5">
        <div
          className="h-full rounded bg-amber-300"
          style={{ width: `${safeValue}%` }}
        />
      </div>
      {detail ? <p className="mt-2 text-xs text-emerald-50">{detail}</p> : null}
    </div>
  );
}

export function StatCard({
  icon,
  label,
  value,
  detail,
  tone = "emerald",
}: {
  icon: LucideIcon | ComponentType<{ className?: string }>;
  label: string;
  value: string;
  detail?: string;
  tone?: Tone;
}) {
  return (
    <div className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <IconFrame icon={icon} tone={tone} />
        <div>
          <p className="text-xs font-black uppercase tracking-normal text-slate-500">
            {label}
          </p>
          <p className="mt-1 text-xl font-black tracking-normal text-slate-950">
            {value}
          </p>
          {detail ? (
            <p className="mt-1 text-sm leading-5 text-slate-600">{detail}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function QuestCard({
  icon,
  title,
  description,
  meta,
  tone = "emerald",
}: {
  icon: LucideIcon | ComponentType<{ className?: string }>;
  title: string;
  description: string;
  meta?: string;
  tone?: Tone;
}) {
  return (
    <article className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex gap-3">
        <IconFrame icon={icon} tone={tone} />
        <div>
          {meta ? <Badge tone={tone}>{meta}</Badge> : null}
          <h3 className="mt-2 font-black tracking-normal text-slate-950">
            {title}
          </h3>
          <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
        </div>
      </div>
    </article>
  );
}

export function ActionLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}) {
  const classes = {
    ghost:
      "border border-white/20 bg-white/10 text-white hover:border-white/40 hover:bg-white/15",
    primary:
      "border border-emerald-700 bg-emerald-700 text-white hover:border-emerald-800 hover:bg-emerald-800",
    secondary:
      "border border-slate-300 bg-white text-slate-900 hover:border-emerald-500 hover:text-emerald-800",
  };

  return (
    <Link
      href={href}
      className={`inline-flex h-11 items-center justify-center rounded-md px-4 text-sm font-black transition ${classes[variant]}`}
    >
      {children}
    </Link>
  );
}

export function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-black text-slate-800">{label}</span>
      <div className="mt-2">{children}</div>
      {hint ? <span className="mt-1 block text-xs text-slate-500">{hint}</span> : null}
    </label>
  );
}

export function EmptyState({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-md border border-dashed border-slate-300 bg-slate-50 p-4">
      <p className="font-black text-slate-950">{title}</p>
      <p className="mt-1 text-sm leading-6 text-slate-600">{children}</p>
    </div>
  );
}
