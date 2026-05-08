import type { ReactNode } from "react";

type PanelProps = {
  children: ReactNode;
  eyebrow?: string;
  title: string;
  className?: string;
};

const toneClasses = {
  amber: "bg-amber-100 text-amber-950 border-amber-200",
  emerald: "bg-emerald-100 text-emerald-950 border-emerald-200",
  sky: "bg-sky-100 text-sky-950 border-sky-200",
  slate: "bg-slate-100 text-slate-700 border-slate-200",
};

export function Panel({ children, eyebrow, title, className = "" }: PanelProps) {
  return (
    <section
      className={`rounded-md border border-slate-200 bg-white p-5 shadow-sm ${className}`}
    >
      {eyebrow ? (
        <p className="text-xs font-bold uppercase tracking-normal text-emerald-700">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-1 text-xl font-black tracking-normal text-slate-950">
        {title}
      </h2>
      <div className="mt-4 text-sm leading-6 text-slate-700">{children}</div>
    </section>
  );
}

export function StatusPill({
  children,
  tone = "slate",
}: {
  children: ReactNode;
  tone?: keyof typeof toneClasses;
}) {
  return (
    <span
      className={`inline-flex w-fit items-center rounded-md border px-2.5 py-1 text-xs font-bold uppercase tracking-normal ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
