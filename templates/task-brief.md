# Task brief

[← Templates](README.md)

For handing a non-trivial task to a coding agent, or for one agent delegating to another. Three or four short paragraphs is the right size. Shorter briefs get the easy version of the problem solved.

```text
## Goal
{What you want, and what it is in service of. One or two sentences.}

## Done when
{The observable condition that means stop. A passing command, a number,
a file that exists. Without this the agent stops too early or never.}

## What I already know
{What you have ruled out or verified, so it is not rediscovered.
What you tried and why it failed.}

## The hard part
{Where the obvious approach goes wrong. Which subtle thing matters.}

## Where to look
{Paths, test names, tickets, commits. Point to them. Do not paste them.}

## Limits
{What must not change. What needs asking first. Read-only or not.}

## Check your work
{The command to run or the comparison to make before reporting.}

## Report back
{What you want returned and in what shape. Ask for verified facts to be
marked separately from guesses, and for anything skipped to be listed.}
```

## Filled in

```text
## Goal
Checkout fails for about 2% of users with "session expired" even though
they logged in seconds earlier. Find the cause and fix it. This is the
top support complaint this week.

## Done when
The new test in tests/session/test_refresh.py passes, the existing
session tests still pass, and you can explain the race in two sentences.

## What I already know
It is not clock skew: I checked server times. It only happens when the
access token is refreshed during checkout. Logs for one failing request
are in tmp/failing-request.log.

## The hard part
Two requests can refresh the token at the same moment. I suspect the
second refresh invalidates the first one's new token. Adding a retry in
the client would hide the problem without fixing it, so do not do that.

## Where to look
src/auth/refresh.ts, src/auth/session-store.ts, and the middleware in
src/api/middleware/auth.ts.

## Limits
Do not change the token format or the public API. Ask before adding
a dependency.

## Check your work
Write a test that reproduces the race first and watch it fail. Then fix
it. Run `npm test -- session` before you report.

## Report back
The root cause, the diff summary, and the test output. Tell me if you
found anything else suspicious but left it alone.
```
