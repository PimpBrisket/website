import type { Metadata } from "next";
import type { Viewport } from "next";
import Link from "next/link";
import { Bell, Compass, Grid3X3, Home, ShieldCheck, UserCircle } from "lucide-react";
import "./globals.css";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/onboarding", label: "Modules", icon: Grid3X3 },
  { href: "/achievements", label: "Journey", icon: Compass },
  { href: "/auth", label: "Profile", icon: UserCircle },
];

export const metadata: Metadata = {
  title: {
    default: "Life RPG",
    template: "%s | Life RPG",
  },
  description:
    "A privacy-first, game-style life management PWA for tracking personal progress.",
  applicationName: "Life RPG",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icons/life-rpg-icon.svg",
    apple: "/icons/life-rpg-icon.svg",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Life RPG",
  },
};

export const viewport: Viewport = {
  themeColor: "#111827",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full text-foreground">
        <header className="command-grid border-b border-white/10 bg-slate-950/95 text-white">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Link href="/" className="inline-flex w-fit items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-md border border-emerald-300/40 bg-emerald-300/10 text-lg font-black text-emerald-100">
                  LR
                </span>
                <span>
                  <span className="block text-lg font-black tracking-normal">
                    Life RPG
                  </span>
                  <span className="block text-xs font-bold uppercase tracking-normal text-emerald-200">
                    Private command center
                  </span>
                </span>
              </Link>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/notifications"
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 text-sm font-bold text-slate-100 transition hover:border-amber-200 hover:text-amber-100"
                >
                  <Bell className="h-4 w-4" />
                  Reminders
                </Link>
                <Link
                  href="/privacy"
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-emerald-300/30 bg-emerald-300/10 px-3 text-sm font-bold text-emerald-100 transition hover:border-emerald-200"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Private
                </Link>
              </div>
            </div>
            <nav className="flex gap-2 overflow-x-auto pb-1" aria-label="Primary navigation">
              {navItems.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-md border border-white/10 bg-white/5 px-3 text-sm font-black text-slate-100 transition hover:border-emerald-300/60 hover:bg-emerald-300/10 hover:text-emerald-100"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p className="max-w-2xl font-semibold text-slate-800">
              Life RPG is a private PWA for personal progress. No leaderboards,
              ads, analytics, or public comparison systems belong here.
            </p>
            <div className="flex flex-wrap gap-3 font-bold">
              <Link href="/notifications" className="text-slate-700 hover:text-emerald-700">
                Reminders
              </Link>
              <Link href="/privacy" className="text-slate-700 hover:text-emerald-700">
                Privacy
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
