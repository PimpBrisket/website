import type { Metadata } from "next";
import type { Viewport } from "next";
import Link from "next/link";
import "./globals.css";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/onboarding", label: "Modules" },
  { href: "/modules/work", label: "Work" },
  { href: "/modules/money", label: "Money" },
  { href: "/achievements", label: "Achievements" },
  { href: "/notifications", label: "Notifications" },
  { href: "/privacy", label: "Privacy" },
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
  themeColor: "#244d3c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground">
        <header className="border-b border-slate-200 bg-white/95">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Link href="/" className="group inline-flex w-fit flex-col">
                <span className="text-lg font-black tracking-normal text-slate-950">
                  Life RPG
                </span>
                <span className="text-xs font-medium uppercase tracking-normal text-emerald-700">
                  Private progress, personal quests
                </span>
              </Link>
              <Link
                href="/auth"
                className="inline-flex h-10 w-fit items-center justify-center rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-900 transition hover:border-emerald-500 hover:text-emerald-700"
              >
                Account Setup
              </Link>
            </div>
            <nav
              className="flex gap-2 overflow-x-auto pb-1"
              aria-label="Primary navigation"
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-slate-600 sm:px-6 lg:px-8">
            <p className="font-semibold text-slate-900">
              Life RPG is built as a privacy-first PWA foundation.
            </p>
            <p>
              No ads, no analytics, no public rankings, and no competitive
              scoring systems belong in this MVP.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
