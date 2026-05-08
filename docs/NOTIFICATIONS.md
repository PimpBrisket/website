# Notifications

Notifications are placeholder-only in the MVP scaffold. Do not implement real push notifications until permissions, PWA install behavior, and backend scheduling are designed.

The user-facing screen is called "Reminders" and is available at `/notifications`.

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
