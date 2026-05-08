# AGENTS.md

This project is Life RPG, a privacy-first PWA for personal life management. Future AI/Codex sessions should treat `docs/` and `memory/` as the long-term source of truth.

## Before Coding, Always Read

- `memory/PROJECT_MEMORY.md`
- `memory/DECISIONS.md`
- `memory/TODO.md`
- `memory/KNOWN_ISSUES.md`
- `docs/MVP_SCOPE.md`
- `docs/PRIVACY_RULES.md`

## After Coding, Always Update

- `memory/PROJECT_MEMORY.md` if project status or implemented features changed.
- `memory/DECISIONS.md` if a new major decision was made.
- `memory/CHANGELOG.md` with changed files and summary.
- `memory/TODO.md` with completed or new tasks.
- `memory/KNOWN_ISSUES.md` with bugs, placeholders, or risks.
- `memory/SESSION_NOTES.md` with a short session recap.

## Memory Rules

- Do not erase useful prior memory unless it is clearly outdated.
- If replacing old information, move the old item into a short superseded note when useful.
- Keep memory files concise, accurate, and useful for future AI agents.
- Memory files must not contain secrets, API keys, private user data, or real account credentials.

## Product Rules

- Read the docs before coding.
- Do not build outside MVP scope unless asked.
- Do not add leaderboards or competitive systems.
- Do not add analytics, ads, tracking pixels, or unnecessary tracking.
- Keep user data private to the account.
- Prefer simple maintainable code.
- Update docs when behavior changes.
- Run lint/build checks before finishing.
- Summarize changed files and limitations.

## Current Tech Stack

- Next.js with App Router
- TypeScript
- Tailwind CSS
- Supabase placeholders for future auth/database
- PWA manifest in `public/manifest.webmanifest`
