# Privacy Rules

Life RPG should use accurate privacy language. Do not claim "zero data collection" because account data and user-entered life data are still stored when the app is connected to auth and a database.

Use language such as:

- The app collects only what is needed to run selected features.
- User-entered life data belongs to the user.
- Data is private to the user's account.
- No ads.
- No selling personal data.
- No public rankings.
- No unnecessary tracking.

## Development Rules

- Do not add analytics, ads, tracking pixels, session replay, or third-party tracking unless explicitly approved later.
- Do not add leaderboards, public rankings, competitive scoring, or public comparison systems.
- Minimize sensitive fields. Ask whether a field is truly needed before adding it.
- Do not hardcode secrets, API keys, access tokens, or real credentials.
- Do not store recovery/security keys in plain text.
- Users should be able to edit or delete their tracked information later.
- Keep achievements private and personal.

## Production Review Needed Later

Before production, review auth, database row-level security, data deletion, account deletion, backup/export needs, push notification permissions, and privacy copy.
