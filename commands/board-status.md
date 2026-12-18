---
description: Summarize the review board by status - what waits for the user, what is being ported, what is shipped but not yet accepted
---

Summarize this project's review board. Read-only: change nothing.

1. Read `.claude/demo-board.md` for the board URL. No config → say so and
   suggest `/board-init`.
2. `ArtifactData list` `features` and `changes` (page with `query.cursor`
   until done). Also Artifact `read` the board to get every `feat()` id,
   title and stage: features with no doc count as `review` (or `shipped`
   when their stage has `shipped:true`).
3. Reply with counts per status, then the items grouped in this order, each
   with its title, stage and latest `changes` summary or `note`:
   - **Waiting for the user:** `review`, `suspended` (archive it or keep it
     going; say which feature affects it), `shipped` (needs their check).
   - **Waiting for Claude:** `changes` (with the requested change), `approved`.
   - **In progress:** `porting`.
   - **Done:** `verified`, `archived` (counts only, unless asked).
4. End with the board link and the single most useful next step.
