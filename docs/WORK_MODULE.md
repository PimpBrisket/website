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
- Next payday
- Work schedule
- Paycheck log
- Raises/promotions/benefits
- Resignation date
- Two-weeks notice yes/no

## MVP Notes

- Do not overbuild schedule logic yet.
- Do not overbuild paycheck calculations yet.
- Treat paycheck logs, raises, promotions, and benefits as simple private events first.
- Achievement triggers can later read these private events.
- Store work records per authenticated user once Supabase is configured.

## Current Screen Structure

- Hero summary for current role, status, next payday, next shift, and progress.
- Status chips for all planned job statuses.
- Overview section for role/profile fields.
- Schedule section for simple upcoming work notes.
- Paychecks section for future paycheck logs.
- Career section for raises, promotions, benefits, and resignation details.
- Rewards section for private Work milestones.
