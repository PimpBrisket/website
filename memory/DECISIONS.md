# Decisions

## 2026-05-08

- Build as a PWA first instead of a native mobile app because the product should be installable from the web and stay simple for the MVP.
- Use Next.js with TypeScript and Tailwind CSS for a beginner-friendly web foundation.
- Use Supabase placeholders for auth/database so future work can connect real auth without hardcoded keys.
- Do not claim "zero data collection" because accounts and user-entered life data will be stored later.
- Do not add leaderboards, public rankings, competitive scoring, or public comparison systems.
- Keep achievements private and personal.
- Do not implement real push notifications yet; document planned reminder types and PWA install copy first.
- Tell users they can install or add the PWA to their home screen for better direct notification support later.
- Keep Work module schedule and paycheck logic placeholder-only until the data model is ready.
