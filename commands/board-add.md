---
description: Add a new feature demo to the review board and send it to review (to change an existing one, use board-revise)
argument-hint: "<feature to demo>"
---

Add a new feature demo to this project's review board: `$ARGUMENTS`.

1. Invoke the `demo-review-skills:demo-review-flow` skill. Read
   `references/add-feature.md` and `references/lifecycle.md`.
2. Read `.claude/demo-board.md`. No config → run the `/board-init` steps first.
3. Resume the board (`references/board-setup.md`, "Resume a board"): Artifact
   `read` the URL, edit the saved copy, and `ArtifactData list` `features`
   and `changes`.
   Many screens or a whole app: one operable demo app with sample data, and
   the items frame its screens (add-feature.md §3b). Never add an item that
   holds only text, and build open decisions as switches instead of asking.
4. If `$ARGUMENTS` names an existing feature, this is a revision: use
   `/board-revise` instead and stop here. Otherwise this is a new feature.
5. Follow add-feature.md in order: reference apps first (record placement,
   keys, motion), measure the real UI read-only at the config's widths, fit
   it into what exists (today's path, existing carriers, each addition with
   its reason), then write the `feat()` entry (proposal only; a `Decision:`
   line first when user content is kept/replaced/dropped).
   With a mirror (config "Mirror demos"): skip the measuring; the demo is a
   `demo/<id>` branch off the refreshed mirror (or, stacked, off the demo it
   needs, said in the ticket) that edits the real components, built and
   framed by the `feat()` entry. Before building, list every place the change
   reaches and what data the demo shows that the product does not record yet
   (add-feature.md, "Before building"). Either way, make it
   actually work (clicks, keys, motion incl. exits, light + dark, laid
   out for the config's widths and narrow docking while you write it; not
   verified width by width, which is the port's job). Then the user test (§4b): simulated users do the task
   on screenshots without hints; redesign until it holds. Config
   `User test: owner`, or the user says they review it themselves → skip it.
6. Publish back to the same URL (a split board: only the new files, and a
   mirror demo's build as `features/<id>/`), then one pinned `batch`: the next
   `changes/<id>-v<N>` row and `features/<id>` → `review` with `note: ""`.
   In the same batch, set each open ticket whose design this one changes
   `suspended` (pinned), `note`: `Affected by <id>: <what changes>`.
7. Give the user the link with `#<id>`, what to look at and the user-test
   results (counts and quotes; or "no simulated-user test: you review it"), and the tickets you suspended (the user
   archives them or presses Request changes), then stop. No
   product code for this item until it is `approved`.
