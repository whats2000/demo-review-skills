# Port brief

Part of demo-review-flow, steps 9–10: the brief for the agent that ports an approved demo into the product (or fixes a shipped item), and the evidence it must return.

## Before dispatching

- The item is `approved` in the DB (read it). Set `features/<id>` → `porting` (pinned write).
- **One porting agent per file area.** Two agents editing the same components or the same stylesheet collide. If another port touches the same files, queue this one; run ports on disjoint areas in parallel only.
- **Ports that already collided** (two agents edited the same files): land the first; rebase the second onto it, resolve, then re-run its gates **and** its live check — the earlier evidence no longer describes the merged code.
- A large port (backend data, export, migration) gets a written plan first (superpowers:writing-plans), dispatched without waiting for the user to review it.
- Read the project config for widths, the live app, the workspace copy, gates, the spec file and the product code (where it lives, its stack).
- **The port lands in the product's codebase.** The demo guards the look and the operation; its code is disposable and never becomes product code. Approved for porting means developing it into the project, in the framework the user chose, as maintainable code. If the project has no product code for this area yet, the first port sets it up in that framework, as a planned port of its own. No framework chosen yet → ask the user before porting anything.

## The brief (fill every slot)

```markdown
# Port: <feature title>  (board item `<id>`)

Board: <board url>#<id> — open it and operate the demo before reading code.

## 1. Differences first (REQUIRED, before any code)
Screenshot the shipped UI at <widths> and list every concrete difference
between it and the demo: placement, sizes, spacing, icons, colours, text,
keys, motion on open AND on every close path, states (empty, hover, focus,
disabled), what happens on switching context (another document/chat/tab).
Return this list in your report. Anything the demo shows that you cannot
see in the list will be missed.

## 2. Rebuild the demo's behaviour in the product; never its code
Product code: <path>, framework (the user's choice): <framework>. Write
the change there as maintainable code, in the product's own structure,
types and tests. You may read the demo's code to
see how it handled a case; never copy-paste it, move demo files into the
product, wire the demo to real data, or serve the demo as the product.

The demo is a sketch of the change, not of the whole product. Keep:
<name the shipped behaviours the demo does not show — keyboard paths,
persistence, undo, accessibility labels, existing settings, …>.
If the demo and a shipped behaviour conflict, stop and report it.

## 3. How
- Follow ui-principles.md (demo-review-flow references); check the result against it.
- TDD: failing test first for each `expect` line below, then the code.
- User-facing text through the project's i18n in every locale it ships.
- Appear AND disappear animate in the gesture's direction; no instant
  unmount; reduced motion respected.
- State across contexts: switching document/chat/tab and back shows the
  right state, never the previous context's.
- Update the spec (<spec file>) in its own docs commit.
- Stage files by explicit path; never `git add -A`.

## 4. Acceptance (the demo's expect lines, verbatim)
- <expect line 1>
- <expect line 2>

## 5. Gates
<gate commands from the config>, all green, output in the report.

## 6. Live check (REQUIRED evidence)
On <live app url or workspace copy>, at <widths> and 400 px, light and dark:
- Measurements: the numbers the demo was built to (gutter, sizes,
  alignment) measured in the real app, side by side with the demo's.
- Motion: sample every open and close path frame by frame (e.g. read
  opacity/transform/bounding box each animation frame, or ~16 ms
  screenshots) and show there is no frame where the element vanishes,
  jumps, or flashes before the exit completes.
- State: the cross-context switch from section 3, before/after.
- Screenshots of each `expect` line.

## LIVE-DATA SAFETY (read before touching any running app)
<live app url> holds the user's REAL data.
- Browse it read-only: open, scroll, hover, open and close menus,
  cards and dialogs (closing must not save anything), type into search
  fields. Read-only means nothing is written to stored data.
- Click only controls whose exact label you have read in the current
  screenshot. Never click by position or by a guessed selector.
- Never click Delete, Remove, Clear, Reset, Save, Send, Approve, Import or
  anything that changes stored data there. Any check that changes data
  (delete + undo, rename, drag to reorder) runs on the workspace copy:
  <copy url / ports / data path>.
- Never run a migration, backfill or script against live data. Run it on
  the copy (dry run, then real run), report the counts, and stop: live
  runs need the user's explicit approval and a backup first.
- If you are unsure whether a click changes data, do not click it.

## Report
Status, commits, the differences list, gate output, live-check evidence
(measurements, frame samples, screenshots by path), anything you could
not check and why.
```

## Reviewing the port's report

- The commits are in the product's codebase and build. A change made to demo files, or demo code pasted into the product, is not a port: send it back.

- Read the differences list against the demo yourself: anything visible in the demo and missing from the list is unported.
- The evidence must be from the real app, at the user's widths, both themes, with per-frame motion for every transition. "Tests pass" or a single end-state screenshot is not evidence of motion.
- Missing evidence → the item stays `porting`; send the agent back for the evidence, not for a summary.

## Mark shipped

Only with that evidence, taken from the committed product build: pinned write `features/<id>` → `shipped` with a `note` saying what shipped and what to check, a `changes` row (`<id>-v<N>`, summary "Shipped: …"), then tell the user to refresh and what to look at. The user's Accept (or their words about this item in chat) makes it `verified`.
