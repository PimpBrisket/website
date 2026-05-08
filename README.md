# Life RPG

Life RPG is a privacy-first, game-style life management PWA built with Next.js, TypeScript, Tailwind CSS, and Supabase placeholders.

The MVP foundation includes a game-style home dashboard, "Choose Your Paths" module picker, Work command center, Money module surface, private Journey milestones, reminder preferences, PWA manifest, and project docs/memory for future Codex sessions.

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
- `src/app/onboarding/` - "Choose Your Paths" module picker.
- `src/app/modules/work/` - Work command center starter UI.
- `src/app/modules/money/` - Money module starter UI.
- `src/app/achievements/` - private Journey milestones.
- `src/app/notifications/` - reminder preferences.
- `src/app/privacy/` - user-facing privacy copy.
- `src/lib/` - typed placeholder data and Supabase helper.
- `docs/` - product and implementation rules.
- `memory/` - long-term project memory for future AI sessions.

## Navigation

Primary navigation is intentionally small:

- Home
- Modules
- Journey
- Profile

Reminders and Privacy are supporting routes available from the header/footer and dashboard.

## Product Guardrails

- PWA first, not native mobile.
- No leaderboards, public rankings, competitive scoring, or public comparison systems.
- No ads, analytics, tracking pixels, or unnecessary data collection.
- User data should stay private to the user's account.
- Recovery/security keys must not be stored in plain text.
- Keep the MVP simple and beginner-friendly.
