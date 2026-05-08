import type { Metadata } from "next";
import { KeyRound, Mail, ShieldCheck, UserCircle } from "lucide-react";
import {
  Badge,
  GameCard,
  IconFrame,
  QuestCard,
  SectionIntro,
  StatCard,
} from "@/components/Panel";
import { isSupabaseConfigured } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Profile",
};

const accountPaths = [
  {
    title: "Continue with Google",
    description: "Future Google users should choose a username and recovery key after first login.",
    icon: UserCircle,
    tone: "sky" as const,
  },
  {
    title: "Create account with email",
    description: "Manual signup should collect email, username, password, and recovery key.",
    icon: Mail,
    tone: "emerald" as const,
  },
  {
    title: "Protect recovery key",
    description: "Recovery keys must never be stored in plain text.",
    icon: KeyRound,
    tone: "amber" as const,
  },
];

export default function AuthPage() {
  const configured = isSupabaseConfigured();

  return (
    <div className="space-y-8">
      <section className="rounded-md border border-slate-900 bg-slate-950 p-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.24)]">
        <Badge tone={configured ? "emerald" : "amber"}>
          {configured ? "Private sync ready" : "Private sync coming"}
        </Badge>
        <h1 className="mt-4 text-4xl font-black tracking-normal">
          Profile Setup
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-200">
          Profiles will unlock private sync, module preferences, and account
          recovery. The sign-in buttons stay inactive until secure auth is wired
          up.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          icon={ShieldCheck}
          label="Data visibility"
          value="Private"
          detail="Life progress belongs to the signed-in user."
          tone="emerald"
        />
        <StatCard
          icon={UserCircle}
          label="Profile name"
          value="Choose later"
          detail="Username setup comes after auth."
          tone="sky"
        />
        <StatCard
          icon={KeyRound}
          label="Recovery"
          value="Protected"
          detail="No plain-text recovery keys."
          tone="amber"
        />
      </section>

      <section>
        <SectionIntro eyebrow="Account paths" title="Future Sign-In Flow">
          These options show the intended account journey without pretending auth
          is production-ready.
        </SectionIntro>
        <div className="grid gap-4 md:grid-cols-3">
          {accountPaths.map((path) => (
            <QuestCard
              key={path.title}
              icon={path.icon}
              title={path.title}
              description={path.description}
              tone={path.tone}
            />
          ))}
        </div>
      </section>

      <GameCard tone="emerald">
        <div className="flex gap-3">
          <IconFrame icon={ShieldCheck} tone="emerald" />
          <div>
            <h2 className="text-xl font-black tracking-normal text-slate-950">
              Security before convenience
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Account work should wait for secure sign-in, protected private
              storage, and a properly designed recovery-key flow.
            </p>
          </div>
        </div>
      </GameCard>
    </div>
  );
}
