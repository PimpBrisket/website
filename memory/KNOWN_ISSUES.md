# Known Issues

## Placeholder Systems

- Supabase is not configured and auth is not functional.
- Module selections in onboarding are local UI state only and reset on refresh.
- Dashboard uses sample selected modules: Work and Money.
- Dashboard HUD stats, XP, streak, milestones, and reminders are static visual examples.
- Work form does not save data.
- Money module has no finance logic.
- Achievements are static visual records and do not unlock from real events yet.
- Notification preferences do not persist and do not send real notifications.
- Profile sign-in buttons are informational only.
- PWA manifest uses an SVG icon only; production may need PNG maskable icons for broader install support.
- `npm audit --omit=dev` reports a moderate advisory through Next's bundled PostCSS dependency. npm's suggested force fix would downgrade Next in a breaking way, so it was not applied.

## Production Risks To Review

- Database schema and row-level security.
- Recovery/security key hashing and recovery flow.
- Account deletion and user data deletion.
- Push notification permissions and scheduling.
- Privacy copy and terms before launch.
