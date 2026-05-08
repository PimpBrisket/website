import type { Metadata } from "next";
import { Panel, StatusPill } from "@/components/Panel";
import { isSupabaseConfigured, supabaseEnvKeys } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Account Setup",
};

const authSteps = [
  "Google login should ask new users to set a username and recovery/security key after first login.",
  "Email signup should collect email, username, password, and recovery/security key.",
  "Recovery/security keys must never be stored in plain text.",
  "User data should be private to the authenticated account.",
];

export default function AuthPage() {
  const configured = isSupabaseConfigured();

  return (
    <div className="space-y-6">
      <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        <StatusPill tone={configured ? "emerald" : "amber"}>
          {configured ? "Supabase env detected" : "Supabase env missing"}
        </StatusPill>
        <h1 className="mt-4 text-3xl font-black tracking-normal text-slate-950">
          Account Setup Placeholder
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-700">
          This page documents the intended auth flow without implementing
          production sign-in logic before Supabase is configured.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Panel title="Planned Login Paths" eyebrow="Auth">
          <div className="space-y-3">
            <button
              type="button"
              disabled
              className="flex h-11 w-full items-center justify-center rounded-md border border-slate-300 bg-slate-100 text-sm font-bold text-slate-500"
            >
              Continue with Google
            </button>
            <button
              type="button"
              disabled
              className="flex h-11 w-full items-center justify-center rounded-md border border-slate-300 bg-slate-100 text-sm font-bold text-slate-500"
            >
              Create account with email
            </button>
            <button
              type="button"
              disabled
              className="flex h-11 w-full items-center justify-center rounded-md border border-slate-300 bg-slate-100 text-sm font-bold text-slate-500"
            >
              Log in to existing account
            </button>
          </div>
        </Panel>

        <Panel title="Implementation Guardrails" eyebrow="Security">
          <ul className="space-y-3">
            {authSteps.map((step) => (
              <li key={step} className="rounded-md border border-slate-200 p-3">
                {step}
              </li>
            ))}
          </ul>
        </Panel>
      </section>

      <Panel title="Environment Variables" eyebrow="Supabase">
        <p>
          Real credentials are not required for this scaffold. Add local values
          only when Supabase is ready.
        </p>
        <ul className="mt-4 space-y-2">
          {supabaseEnvKeys.map((key) => (
            <li
              key={key}
              className="rounded-md border border-slate-200 bg-slate-50 p-3 font-mono text-xs text-slate-800"
            >
              {key}
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
