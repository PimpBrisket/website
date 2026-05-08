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
- Next payday as month/day input with inferred upcoming year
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

## Current Screen Structure

- Hero summary for current role, status, next payday, next shift, and progress.
- Status chips for all planned job statuses.
- Overview section for role/profile fields.
- Schedule section with a one-week calendar, week navigation, selected day assignment, and reusable shifts.
- Paychecks section for future paycheck logs.
- Career section for raises, promotions, benefits, and resignation details.
- Rewards section for private Work milestones.

## Next Payday Behavior

The Work screen accepts a month and day for next payday. The frontend derives the year:

- If the month/day is today or later in the current year, use the current year.
- If the month/day has already passed this year, use next year.

The derived full date can later be stored in the database.
