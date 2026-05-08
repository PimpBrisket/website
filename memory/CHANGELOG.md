# Changelog

## 2026-05-08

- Created Next.js, TypeScript, Tailwind CSS foundation.
- Added PWA manifest and Life RPG app metadata.
- Added dashboard, auth placeholder, onboarding module picker, Work module, Money module, achievements, notifications, and privacy routes.
- Added typed placeholder data under `src/lib/`.
- Added Supabase placeholder helper and `.env.example`.
- Added project docs under `docs/`.
- Added memory system under `memory/`.
- Replaced generated README and AGENTS content with Life RPG-specific guidance.
- Installed `@supabase/supabase-js` for future auth/database work.
- Prepared scaffold for `https://github.com/PimpBrisket/website.git`.
- Verified `npm run lint`, `npm run typecheck`, and `npm run build`.

## 2026-05-08 UI/UX Rework

- Simplified global navigation to Home, Modules, Journey, and Profile.
- Added game-style shared UI primitives, stat cards, badges, quest cards, progress bars, and icon frames.
- Reworked the dashboard into a home-base command center with XP, focus quests, active modules, milestones, reminders, and privacy reassurance.
- Reworked module onboarding into "Choose Your Paths" with visual module cards and selected state.
- Reworked Work into a command center with summary HUD, status chips, path map, overview form, schedule, paychecks, career, and rewards sections.
- Reworked Achievements into the Journey/Milestones screen.
- Reworked Notifications into Reminders with grouped preference cards and polished PWA install copy.
- Reworked Profile and Privacy pages to reduce technical placeholder language.
- Added `lucide-react` for lightweight icon support.

## 2026-05-08 Data-Backed UI Pass

- Removed fake active reminder displays from the dashboard and Reminders page.
- Added empty states for missing schedule, payday, milestone, and reminder data.
- Added `src/lib/schedule.ts` helpers for week handling, month/day payday inference, shift assignments, and reminder derivation.
- Reworked Work into a local client-side experience with controlled role fields.
- Added month/day next payday input that derives the upcoming year.
- Added a 7-day weekly schedule builder with previous/next week navigation.
- Added reusable custom shifts and day assignment/clear controls.
- Made two-weeks notice conditional on entering a resignation date.

## 2026-05-08 Work Save And Calendar Polish

- Added MVP local saving for Work data using `localStorage`.
- Added saved feedback and a visible `Save Career` action.
- Replaced split payday month/day boxes with one `Next payday` field using `MM/DD` input.
- Cleaned user-facing payday copy and removed visible year-inference wording.
- Reworked weekly calendar cards so assigned days show only the shift name.
- Made assigned days visually distinct and off days quieter.
- Renamed Work sections toward career/progression language: Career Setup, Weekly Missions, Shift Board, Payday Log, and Career Wins.
- Kept reminders honest: no work reminders appear until a shift is planned.
