# Life RPG

Life RPG is a privacy-first, game-style life management PWA built with Next.js, TypeScript, Tailwind CSS, and Supabase placeholders.

The MVP foundation includes a dashboard, onboarding module picker, Work module placeholder, Money module placeholder, private achievements placeholder, notification preferences placeholder, PWA manifest, and project docs/memory for future Codex sessions.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Supabase

Supabase is represented by placeholders only. Copy `.env.example` to `.env.local` when real Supabase setup begins.

Required future values:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Do not commit secrets or service-role keys.

## Important Files

- `src/app/page.tsx` - dashboard foundation.
- `src/app/onboarding/` - module picker placeholder.
- `src/app/modules/work/` - Work module starter UI.
- `src/app/modules/money/` - Money module placeholder.
- `src/app/achievements/` - private achievements placeholder.
- `src/app/notifications/` - notification preferences placeholder.
- `src/app/privacy/` - user-facing privacy copy.
- `src/lib/` - typed placeholder data and Supabase helper.
- `docs/` - product and implementation rules.
- `memory/` - long-term project memory for future AI sessions.

## Product Guardrails

- PWA first, not native mobile.
- No leaderboards, public rankings, competitive scoring, or public comparison systems.
- No ads, analytics, tracking pixels, or unnecessary data collection.
- User data should stay private to the user's account.
- Recovery/security keys must not be stored in plain text.
- Keep the MVP simple and beginner-friendly.
