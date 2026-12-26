# Working with superpowers

Part of demo-review-flow: where each superpowers skill hands off to the board, and why the pair closes superpowers' hard-to-test gap.

## The gap this closes

Superpowers' loop — failing test, minimal code, task review, final review, verification — proves **mechanism**: the code does what the plan says. For a change people look at or operate, the plan's words are not the requirement; the user's eyes are. A unit test cannot assert "the user finds the switch", "the close does not flash", "the icon lines up with the text". So tests go green, both reviews pass, and the user still finds the menu in the wrong place.

The board adds two gates that are about the user, not the code:

1. **Design gate (before code):** the user operates a working demo and approves it per feature. The design question is settled on something they touched, not on a description.
2. **Acceptance gate (after code):** `shipped` needs live evidence from the real app (measurements, per-frame motion, both themes, their widths); `verified` needs the user's own check. The board shows which items are at which gate, so nothing slips between "tests pass" and "the user is satisfied".

Superpowers keeps owning everything mechanical; the board owns "is this what they wanted".

## Hand-offs, skill by skill

### superpowers:brainstorming
- **Any question whose answer changes what is on screen is answered by operating a demo, not by a chat question.** That includes rules (who may edit, what happens to a leaver's work) and scope (which screens the app has). Brainstorming's "ask one question at a time" covers intent only: why, for whom, what must not happen. For a whole app, build it with sample data (`add-feature.md` §3b) instead of writing its inventory or a detailed plan.
- A UI question whose answer is a look, a placement or a motion becomes a **board item** (steps 1–7 of the flow), instead of — or after — a visual-companion mockup. Use the visual companion for quick throwaway comparisons during the conversation; anything that will be built goes to the board, because the board persists across sessions and records the decision.
- **A request to "see a demo", prototype or spike of the UI during brainstorming is not a throwaway spike.** The user will operate it and judge the design by it: load demo-review-flow, build it as board items, and operate it once with the principles check (`add-feature.md` §4a) before showing it. Brainstorming's spike shortcut (no tests, skip the process) still applies to the demo's *code*, never to the review flow or the principles.
- The user's Approve on the board **is** their approval of that part of the design. The design doc does not restate the UI; it links the board items (`<board url>#<id>`) and records their status at the time of writing.
- Brainstorming's hard gate still holds: no product code for a UI item until it is `approved` on the board.

### superpowers:writing-plans
- Plan only `approved` items. A `review` or `changes` item is not plannable yet.
- One plan per large port (backend data, export, migration); a small port can go straight to a port brief.
- **The user does not review the plan.** Their bar is verification. Skip the "please review the plan" wait for board-driven plans: save it, state the execution method you chose and why in one line, and dispatch.
- **Review Focus** lists the board's `expect` lines for the items in the plan (verbatim), plus the cross-context and close-path cases from the port brief; each gets a test in the owning task.
- Global Constraints carries the widths, themes, i18n locales and the live-data safety rule from the project config.

### superpowers:subagent-driven-development / executing-plans
- Each UI task's implementer brief **is** the port brief (`port-brief.md`), with the plan's task text as the "How". Set `porting` when the first UI task is dispatched.
- Never two implementers on the same file area — already a superpowers rule; the board adds that two *ports* (from different plans or sessions) are also serialized per file area.
- The task review checks the live evidence as part of spec compliance: a UI task without the differences list, measurements, frame samples and both themes is not spec-compliant, even with green tests.
- The final whole-branch review gets the list of board items the branch touches and their `expect` lines.
- In executing-plans (inline), you produce the same evidence yourself before completing each UI task.

### superpowers:verification-before-completion
- "Shipped" is a completion claim: its verification command is the live check, and its evidence is the measurements, frame samples and screenshots. Without them the word is `porting`.
- Claim language: say "shipped, waiting for your check" — never "done" or "verified" for a UI item until the user has accepted it on the board.
- Agent reports of success are not evidence; read the screenshots and numbers yourself.

### superpowers:finishing-a-development-branch
- **Merge gate:** before presenting merge options, list every board item the branch touched. Each must be `verified`, or explicitly deferred by the user in chat (record the deferral in the item's `changes` row). `shipped` items waiting for the user are named in the options message so the user can check them before choosing.
- Items the user rejected (`changes`) after shipping are unfinished work: fix them or have the user defer them before merging.

### superpowers:requesting-code-review
- Give the reviewer the board link and the items' `expect` lines with the diff. Code review stays about code; the reviewer flags any `expect` line no test or live evidence covers.

## One session, end to end

1. User asks for a UI change → brainstorming settles intent; the look goes to the board as item `X` (`review`).
2. User approves `X` on the board → next session (or the same one) reads `features`, writes the plan if large (no plan review), sets `porting`.
3. subagent-driven-development runs the tasks with port briefs; task reviews check live evidence.
4. Live check passes → `shipped` + note. verification-before-completion is satisfied by that evidence.
5. User accepts `X` in the board → `verified`. finishing-a-development-branch sees every touched item `verified` → merge options.
