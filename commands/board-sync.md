---
description: Read the review board's decisions and act on them - dispatch ports for approved items, revise demos for change requests, record acceptances
argument-hint: "[feature id ...]"
---

Pick up the decisions on this project's review board and act on them.
Limit to these feature ids if given: `$ARGUMENTS`.

1. Invoke the `demo-review-skills:demo-review-flow` skill. Read
   `references/lifecycle.md` and `references/port-brief.md`.
2. Read `.claude/demo-board.md`, then `ArtifactData list` `features` and
   `changes` for the board URL.
3. Compare the DB with what the user said in chat since the last sync. A
   decision they stated that the DB does not show means their click did not
   save: tell them, and record it for them (read, pin `if_version`).
4. Act per status:
   - `approved` → set `porting` (pinned) and dispatch a porting agent with a
     brief built from `port-brief.md` — at once, no plan review by the user.
     One porting agent per file area: queue items whose files overlap a
     running port. Large ports (data, export, migration) get a plan first,
     dispatched without waiting.
   - `changes` → revise the demo per its `note` (the `/board-revise` steps).
   - `porting` with a finished port → check its live evidence; with full
     evidence set `shipped` + note + `changes` row; without it, send the
     agent back for the evidence. Either way, rewrite its `note` now to
     what is done and what remains (`port-brief.md`, "Update the ticket").
   - Notes that lag the commits → a read-only code check on a mid-tier
     model (each `expect` line → commit, file:line, test, or missing),
     then rewrite the notes. No screenshot sweep: the user does QA.
   - The user said in chat that a named `shipped` item is accepted → set
     `verified` (pinned). Never on your own judgement; vague praise → ask
     which items.
   - `suspended` → nothing; it waits for the user. A port still running on
     it finishes its current step and stops. List it in the report.
   - `archived` → nothing. The user said in chat that a named item is
     archived → set `archived` (pinned). Never delete a ticket.
   - An open ticket whose design a newer one changes, still not
     `suspended` → set it `suspended` (pinned), `note`:
     `Affected by <id>: <what changes>`.
5. Report a short table: item, status before → after, what you did, and
   what the user should look at next.
