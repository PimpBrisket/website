# Project Memory

Future AI agents should read this first.

## Vision

Life RPG is a privacy-first, game-style life management PWA. Users track real-life progress through private personal modules such as Work, Money, School, Fitness, Hobbies, Events, Pets, and Personal Hygiene.

The app should feel like self-improvement RPG software, not a social competition app.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase placeholders for auth/database
- PWA manifest structure
- `@supabase/supabase-js` installed for future integration

## Privacy Rules

- User data should be private to the user's account.
- Collect only what is needed to run selected features.
- Do not claim "zero data collection."
- No ads, analytics, tracking pixels, selling data, public rankings, or competitive comparison systems.
- Do not hardcode secrets or API keys.
- Recovery/security keys must not be stored in plain text.

## Current MVP Scope

- Dashboard foundation.
- Module picker/onboarding placeholder.
- Work module placeholder.
- Money module placeholder.
- Private achievements placeholder.
- Notification preferences placeholder.
- Privacy page.
- Documentation and memory system.

## Current Implemented Features

- Next.js/Tailwind project scaffold.
- PWA manifest and app metadata.
- Simplified app shell navigation: Home, Modules, Journey, Profile.
- Game-style home base route at `/`.
- Profile setup route at `/auth`.
- "Choose Your Paths" module picker at `/onboarding`.
- Work command center route at `/modules/work`.
- Local Work schedule builder with reusable shifts, week navigation, date assignment, and derived reminders.
- Work MVP local persistence with `localStorage` for career setup, shift cards, assignments, payday, and resignation fields.
- Single-field next payday input such as `1/14` that infers the correct upcoming year.
- Reminder UI now uses empty states unless reminders can be derived from actual input.
- Money/Treasury route at `/modules/money`.
- Private Journey/Milestones route at `/achievements`.
- Reminder preferences route at `/notifications`.
- Privacy route at `/privacy`.
- Typed placeholder data in `src/lib/`.
- Shared UI primitives in `src/components/Panel.tsx`.

## Current Status

Initial MVP foundation scaffolded on 2026-05-08. A major UI/UX rework simplified navigation and made the app feel more like a private life-progression command center. Follow-up Work passes made reminders data-backed, added local Work schedule tools, added MVP local saving, and removed fake active reminder/status items. Real account sync still waits for Supabase auth, database schema, and persistence design.
