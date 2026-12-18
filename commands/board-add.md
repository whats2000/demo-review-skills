---
description: Add a feature demo to the review board, or revise one the user asked to change, and send it to review
argument-hint: "<feature to demo, or an existing feature id>"
---

Add or revise a feature demo on this project's review board: `$ARGUMENTS`.

1. Invoke the `demo-review-skills:demo-review-flow` skill. Read
   `references/add-feature.md` and `references/lifecycle.md`.
2. Read `.claude/demo-board.md`. No config → run the `/board-init` steps first.
3. Resume the board (`references/board-setup.md`, "Resume a board"): Artifact
   `read` the URL, edit the saved copy, and `ArtifactData list` `features`
   and `changes`.
4. If `$ARGUMENTS` names an existing feature id in `changes` status, its
   `note` is the user's request: revise the demo to answer every point.
   An existing feature in any other status: the user asked for the change in
   chat, which is a Request changes. Record it first (pinned): `changes`,
   `note` = what they asked; then revise.
   Otherwise this is a new feature.
5. A revision: follow add-feature.md "Revising after `changes`" only (change
   what the note asks, check it runs, go to 6). A new feature: follow add-feature.md in order: reference apps first (record placement,
   keys, motion), measure the real UI read-only at the config's widths, fit
   it into what exists (today's path, existing carriers, each addition with
   its reason), then write the `feat()` entry (proposal only; a `Decision:`
   line first when user content is kept/replaced/dropped) and make it
   actually work (clicks, keys, motion incl. exits, light + dark, the config
   widths and 400 px). Then the user test (§4b): simulated users do the task
   on screenshots without hints; redesign until it holds.
6. Publish back to the same URL, then one pinned `batch`: the next
   `changes/<id>-v<N>` row and `features/<id>` → `review` with `note: ""`.
7. Give the user the link with `#<id>`, what to look at and the user-test
   results (counts and quotes), then stop. No
   product code for this item until it is `approved`.
