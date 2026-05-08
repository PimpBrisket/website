# Work Module

The Work module tracks private job progress and work-related milestones. Keep the first version simple.

## Planned Job Statuses

- Unemployed
- Interview Scheduled
- Hired / Not Started
- Currently Employed
- Resigning
- Former Job

## Starter Fields

- Company name or nickname
- Job title
- Start date
- Pay rate
- Pay cycle: weekly, bi-weekly, monthly, custom
- Next payday as a single month/day text input such as `1/14`
- Work schedule as a 7-day weekly calendar
- Reusable custom shifts
- Paycheck log
- Raises/promotions/benefits
- Optional resignation date
- Two-weeks notice yes/no only after a resignation date is entered

## MVP Notes

- Do not overbuild schedule logic yet.
- Do not overbuild paycheck calculations yet.
- Treat paycheck logs, raises, promotions, and benefits as simple private events first.
- Achievement triggers can later read these private events.
- Store work records per authenticated user once Supabase is configured.
- Do not display work reminders unless they are derived from actual schedule or payday input.
- The current MVP saves Work data locally in `localStorage` so the screen works after refresh.
- Do not store secrets, auth credentials, or recovery keys in local storage.

## Current Screen Structure

- Hero summary for current role, status, next payday, next shift, and progress.
- Status chips for all planned job statuses.
- Overview section for role/profile fields.
- Shift Board / Weekly Missions section with a one-week calendar, week navigation, selected day assignment, clear-day support, and reusable shift cards.
- Payday Log section for future paycheck logs.
- Career Wins section for raises, promotions, benefits, and resignation details.
- Rewards section for private Work milestones.

## Next Payday Behavior

The Work screen accepts one month/day value for next payday, such as `1/14`. The frontend silently derives the year:

- If the month/day is today or later in the current year, use the current year.
- If the month/day has already passed this year, use next year.

The derived full date can later be stored in the database.

Invalid entries should show friendly copy such as `Use a date like 1/14.`
