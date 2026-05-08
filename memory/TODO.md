# TODO

## Next

- Review the redesigned UI in desktop and mobile browsers and tune spacing if needed.
- Decide how locally saved Work data, custom shifts, assignments, and payday dates should map to Supabase tables.
- Design Supabase schema for profiles, module preferences, work records, achievements, and notification preferences.
- Implement real Supabase auth when project keys and redirect URLs are ready.
- Persist onboarding module selections per user.
- Add row-level security policies before storing private user data.
- Decide how recovery/security keys should be hashed and verified without storing plain text.

## Later

- Implement editable Work module records.
- Add paycheck, raise, promotion, benefit, and resignation event logging.
- Connect private achievement unlock logic.
- Add real notification scheduling after PWA install and permission behavior are reviewed.
- Add data export/delete flows.
- Replace static dashboard stats, milestone states, and reminder preferences with private persisted user data.
- Replace MVP `localStorage` Work saving with private account-backed persistence.

## Maybe

- Add lightweight local-only demo state for development.
- Add module pages for School, Fitness, Hobbies, Events, Pets, and Personal Hygiene.
- Add tests for module filtering and achievement trigger helpers once logic exists.

## Do Not Build Yet

- Public leaderboards or rankings.
- Public comparison profiles.
- Ads, analytics, tracking pixels, or session replay.
- Complex paycheck calculations.
- Complex schedule engine.
- Real push notifications without a production-ready permission and scheduling plan.
