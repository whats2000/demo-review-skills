---
description: Revise one board demo the user asked to change, publish only its file, and send it back to review
argument-hint: "<feature id> [what to change, if said in chat]"
---

Revise the demo of one board item: `$ARGUMENTS`. A revision changes only what
was asked and takes minutes; the reference apps, measurements, fit and principles check
were done when the demo was first built and still hold.

1. Read `.claude/demo-board.md` (board URL, where the demo files live, the
   publish line). `ArtifactData get` `features/<id>`.
2. The request: the item's `note` when it is `changes`. Otherwise the user
   asked in chat, which is a Request changes: record it first (pinned
   `if_version`): `changes`, `note` = what they asked.
3. Edit that item's demo file only, changing exactly what was asked. A new
   control or a new place on screen in the request gets its reference app
   and a measurement of the real UI; nothing else is redone. A request that
   amounts to a new feature → stop and use `/board-add`.
   A mirror demo (`references/board-setup.md`, "Mirror demos"): move
   `demo/mirror` to the product's latest HEAD, rebase `demo/<id>` onto it
   (a stacked demo: onto its refreshed base demo), check it contains the
   product's HEAD, edit the components the request touches, and run the demo
   build. No
   measurement: the mirror is the real UI. Demo code only: strings inline,
   no tests, no locale files, no checks at every width and theme (the port
   does those). A change of a few lines is done by the main session itself;
   dispatching an agent costs it a fresh read of everything.
4. Check it runs: the page loads with no console errors and the changed path
   works, once, at one width. No audit, no measurement tables, no simulated
   users, no sweep of widths and themes. The change is still designed for the
   config's widths and narrow docking while it is written; it is just not
   verified width by width (the port does that). A brief for a
   revision says this too; it never asks for more.
5. Publish only the changed files (`publish_files`, patch mode, on the live
   version) when the board is split into files: the feature file, or a mirror
   demo's `features/<id>/` build with the previous build's assets in `remove`.
   A single-file board is republished whole
   (`references/board-setup.md`).
6. One pinned `batch`: the next `changes/<id>-v<N>` row (summary: what
   changed in answer to the request) and `features/<id>` → `review`,
   `note: ""`. If the revision now changes the design of another open
   ticket, set that one `suspended` in the same batch, `note`:
   `Affected by <id>: <what changes>`.
7. Give the user the link with `#<id>`, what changed and any ticket you
   suspended, then stop.
