# Notifications

Notifications are placeholder-only in the MVP scaffold. Do not implement real push notifications until permissions, PWA install behavior, and backend scheduling are designed.

The user-facing screen is called "Reminders" and is available at `/notifications`.

## Data-Backed Display Rule

Do not display active reminders unless they are derived from real user input.

Examples:

- Do not show "You work today" unless a schedule contains a shift for today.
- Do not show "Shift starting soon" unless a real shift exists with a start time.
- Do not show "Payday today" unless a next payday exists and matches today.
- Do not show "Payday soon" unless a next payday exists and is within the configured upcoming window.

If required data does not exist, show an empty state that explains what the user needs to set up first.

## Planned Reminder Types

- You work today
- Shift starting soon
- Payday today
- Payday soon
- Interview today
- Starting day
- Achievement unlocked

## PWA Copy

Users should be told that direct push notifications may require installing the PWA to their home screen or app launcher.

## Future Considerations

- Permission prompts should be user-initiated.
- Notification preferences should be stored privately per user account.
- Reminders should avoid collecting or sending unnecessary sensitive data.
- Server-side scheduling should be reviewed before production.
- Reminder derivation helpers currently live in `src/lib/schedule.ts`.
