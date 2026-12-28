---
name: demo-review-flow
description: Use when asked to add, change, redesign or build anything users see or operate in a UI - a new screen, page, app or tool as well as layout, where a control sits, an interaction, a keyboard shortcut, styling, an animation - including "small" tweaks and requests under deadline; when the user asks to see a demo, prototype, mockup or spike of a UI ("show me a demo", "先 demo 給我看"), also mid-brainstorming; when a session resumes UI work that has a review board; or when tests and code review pass but the user keeps finding the UI wrong.
---

# Demo review flow

Tests and code review prove the mechanism. They cannot tell you the menu is in the wrong place, the close flashes, or the icon sits 2 px low — only the user can. So a look-or-operate change is **designed as a working demo the user approves per feature before any product code**, and it is **closed only when the user accepts it in the real app**. A review board (an Artifact page with a shared database) tracks every feature through six statuses.

**A demo exists to validate the UI/UX fast.** Build the quickest thing the user can operate, and spend the engineering effort on the port. A demo is checked for two things only: **what it shows works** (each click, key and motion in the ticket does what it says) and **it sits well with the elements around it** (alignment, spacing, size and style match its neighbours; nothing overlaps, jumps or scrolls). Check both by operating it once and measuring the feature and its surroundings at the main width: its own size and spacing, its alignment with the elements next to it, no overflow or scrolling, its motion visibly animating. Measure that much, quickly; skip what is time-consuming: no automated test suite, no end-to-end run, no sweep of every width, no frame sampling of every transition, no refactoring and no code review. Design it for the user's widths, narrow docking and both themes while writing it (the config lists them). Full verification (every width, per-frame motion, tests) is the port's job (step 11). Why: demos that were fully measured were still sent back, because what the user rejects is the design, and no measurement shows that. A demo handed over fast gets that feedback while it is cheap to act on; time spent proving a demo is lost when it comes back.

**The user decides by operating, never by reading.** A board item exists only once it holds a UI the user can operate, on sample data. A list of what a screen will contain, a flow chart, a data table or a written plan is not a demo and never goes on the board. Anything the user has to decide that shows on screen (including rules: who may edit, what happens when someone leaves) is built as versions they switch between in the demo; it is never asked as a question in chat. → `references/add-feature.md` §3b

**UI principles:** `references/ui-principles.md` — what every demo is designed to and every port is checked against.

**Project config:** `.claude/demo-board.md` (board URL, reference apps per area, widths to check, live app + whether it holds real data, workspace-copy ports, gate commands, spec file). Missing → create the board first: `references/board-setup.md`.

## Which path

- **Changes how something looks, where it sits, or how it is operated** → this flow. No exception for size or deadline.
- **Restores behaviour the spec or an approved demo already defines** (crash, wrong data, overflow, regression) → fix directly with TDD, no demo. Tell the user which path you judged it to be.
- **A bug reported on a shipped board item** → back to `porting`, fix, live check, `shipped`. A fix that changes the look → new demo round.
- **The approved demos are the reference.** A new demo builds on the approved demos before it. Where the product differs from an approved demo, QA fails and the product is fixed.
- **A screen built without demos** leaves the user nothing to judge it by: it gets its demos, function by function, before anything else on it changes.

## The flow

1. **Reference first, and this app comes first.** Look at how the app itself already does the same kind of thing (creates, edits, opens, removes something): operate it, film how it unfolds, and use the same shape, place, fields, buttons and motion. Outside apps answer only what this app has no pattern for: look up the ones users already know (config lists them). Record where the control sits, each key, the motion incl. exits. Deviate only with a stated reason. A survey of simulated users picks between options; it never replaces the reference.
2. **Measure the real UI.** Screenshot the shipped screens the change touches at the user's widths, read-only, and measure gutters, sizes, alignment. Design on that layout. Once the product has a component-based UI, build demos on a **mirror** of it instead (`references/board-setup.md`, "Mirror demos"): surgery on the real components on the latest UI, so there is nothing to measure or re-create.
3. **Fit it into what exists.** Write down how users do this task in the app today and where their eyes and hands are at that moment; list the existing elements (toolbars, menus, flows, states) that could carry it with a tweak. The design reuses one of those; a new element, a new entry point or a second look for the same thing needs a written reason. Fewer additions is the goal: every extra button makes the UI worse. → `references/add-feature.md` §1b
4. **Build the demo**, the fastest way to something the user can operate, as a `feat()` entry (or a mirror demo framed by one) that really works: clicks, keys, motion incl. exits, light + dark, laid out for the config's widths and narrow docking (designed for them while writing, not verified width by width). It shows the proposal only, and it shows that proposal completely: every effect on what already exists (each control, key, state or motion it touches) is in it and listed in the ticket. Only what it does not touch may be simplified. It follows `references/ui-principles.md`: read that file and the `principles/` file for each control the demo builds before writing it. The demo guards the look and the operation, nothing else: its code is disposable, with zero maintainability, and never becomes product code. → `references/add-feature.md`
5. **Check it against the principles while you operate it.** In that one pass, look at each section of `ui-principles.md` (`references/add-feature.md` §4a) and fix what the demo breaks. The handover lists only what breaks a principle on purpose, with the reason. Evidence is what you saw and the quick measurements of the feature and its surroundings from that pass; time-consuming checks (test suites, end-to-end runs, frame sampling of every transition, width sweeps) prove the port (step 11).
6. **Users judge it, not you.** Config `User test: owner`, or the user says they review this item themselves → the user is the test: skip to 7 and say so in the handover. Otherwise, before handover, simulated users who have not seen the design do real tasks on screenshots of it, with no hints: record where each clicks first, whether they find it, where they stall, what feels out of place. Redesign and retest until it holds; hand over with their results. → `references/add-feature.md` §4b
7. **Record it:** a `changes` row and `features/<id>` → `review`. If it changes the design of another open item (one that shows the same thing, or is operated the same way), set that item `suspended` in the same batch, `note`: `Affected by <id>: <what changes>`. Only the user archives it; never delete a ticket.
8. **Hand over and stop.** Link + what to look at. No product code for this item until it is `approved` (a mirror demo's branch is demo code, not product code). "Go ahead unless you object" is not approval. If approval cannot come before a deadline, offer the user what already ships for it — never build ahead.
9. **Pick up decisions** at the start of every UI session and whenever the user says they reviewed: read `features`. `approved` → 10. `changes` → the `note` is the request → 3. User says they approved but the DB disagrees → the click did not save: say so, set it for them.
10. **Port at once** — the user does not review plans; their bar is step 12. Set `porting`; brief per `references/port-brief.md`. **Approved for porting means: develop it into the project, in the framework the user chose, as maintainable code** (config: Product code), committed with its tests. The demo's code may be read for how a case was handled; it is never copied, moved into the product, wired to real data or served as the product. No product code for the area yet → set it up first, in the framework the user chose. No framework chosen yet → ask the user before porting anything. One porting agent per file area. Migrations run on a workspace copy; on live data only with explicit approval and a backup. **Update the ticket as each port report lands** — `shipped`, or `porting` with a note of what is done and what remains — in the same turn; never let notes trail the commits (`references/port-brief.md`).
11. **Ship** only with live evidence (measurements, per-frame motion, both themes, the user's widths) taken from the committed product build: `shipped` + a `changes` line + what to check. A demo running on real data is still a demo, never `shipped`.
12. **Verified is the user's call** — their Accept click, or them saying in chat that *this item* is accepted (then you set it). A vague "looks fine" → ask which items. Never on your own judgement.

Statuses, who sets them, the DB schema, writes → `references/lifecycle.md`. Hand-offs with brainstorming, writing-plans, subagent-driven-development, verification and branch finishing → `references/superpowers-integration.md`.

## Live-check safety

On a live app with real data: browse read-only, click only exact labels, never delete/remove/edit there — any check that changes data runs on a workspace copy.

## Rationalizations

| Thought | Reality |
|---|---|
| "It's small / easy to undo" | Size is not the test; look-or-operate is. Small UI changes are where placement goes wrong. |
| "Deadline tomorrow" | A demo round is minutes; a wrong placement shipped to the demo costs more. Keep the order, state the timeline. |
| "I'll show screenshots and proceed unless they object" | Silence is not approval, and a screenshot of a finished build is not a demo they can operate. |
| "The right place is obvious from first principles" | Name the reference app. "Where users look" is how the unfindable switch got shipped. |
| "Tests, review and build are green, so it's done" | That is `porting` complete. `shipped` needs live evidence; `verified` needs the user. |
| "'Looks fine I guess' means accepted" | Acceptance is per item. Ask which. |
| "They'll approve anyway; I'll build ahead for the deadline" | Unapproved code is the wasted kind. Point them to what ships today; port the minute they approve. |
| "Put a button in each place so it is easy to find" | Ask when users need it and what is on screen then; place it there, quiet for everyone who does not need it. Extra entry points and loud controls make the UI worse. |
| "This placement is natural / intuitive" | Not yours to judge. Simulated users doing the task without hints decide (or the user, when the config says `User test: owner`); report what they did. |
| "Simulated users are slow; I'll skip them this time" | Only the user turns them off (config `User test: owner`, or for one item in chat). Skipping on your own hands over a design nobody tried. |
| "A current-vs-proposed toggle helps them compare" | The current state gets read as the design. Show the proposal only; describe today's behaviour in words. |
| "There are many screens; I'll list what each will hold and ask for confirmation first" | The user cannot judge a list. Build the screens with sample data, all in one demo, and let them correct what they see (`add-feature.md` §3b). |
| "These decisions are about rules, not looks, so I'll ask them in chat" | If the answer changes what is on screen, build each answer and let the user switch. A sensible default plus a switch beats a question. |
| "I'll add the ticket now and the demo later" | An item with nothing to operate wastes the user's review. Keep your own to-do list off the board. |
| "Keep the old version too, just in case" | Two looks for one thing is two formats to learn. A changed thing looks exactly like one made that way. |
| "The quote is replaced — that's in the summary" | Keeping, replacing or dropping the user's content is a decision they must see first: the description opens with it. |
| "I'll invent a clearer status" | Eight statuses only; the page and the user read these. |
| "This ticket is obsolete; I'll delete or archive it" | Deleting loses why the design is what it is, and archiving is the user's call. Set it `suspended` with the feature that affects it; the user presses Archive. |
| "Port and demo together to save time" | Only `approved` items get product code. |
| "They said 'go ahead like this' while we were discussing" | Agreeing on a direction mid-discussion is not approval to build. Ask "start the demo / the port now?" and wait for that yes or the board click. |
| "The demo agent did what the brief said, so the demo is complete" | A brief holds what you thought of. List every place the change reaches from the code and open each in the demo. |
| "Made-up numbers make the demo read real" | Fine, if the ticket says which values the product does not produce yet and the port includes producing them. Unlabelled, they hide a runtime change behind a UI ticket. |
| "The mirror was refreshed recently enough" | Check that the demo branch contains the product's HEAD before each build. A stale base shows the user removed behaviour as if it were the proposal. |
| "I'll update the board once the ports settle" | The user QAs from the board. Write each note when its report lands; a lagging board costs a catch-up check, and that check reads code and tests on a mid-tier model, not screenshots. |
| "The demo needs a test suite / cleaner code before the user sees it" | A demo only has to be operable and match the proposal. Check it by operating it; put the rigour into the port. |
| "I'll script a check / sample the motion / sweep the widths so the demo is proven" | A demo proves two things: what it shows works, and it fits its neighbours. Operate it once and measure the feature and its surroundings quickly; that is enough. Scripted checks, end-to-end runs, frame samples and width sweeps are the port's evidence (step 11). Measured demos still come back: the user's feedback on the design is the check that matters, so get it fast. |
| "The demo already works on real data; serve it as the app and keep patching it" | The demo guards UI/UX only; its code has zero maintainability. Rebuild the behaviour in the product stack. A demo patched in place is unreviewable, untested code the user believes was shipped. |
| "Copy the demo's code into the product and clean it up later" | Read it for how a case was handled; write the product code fresh, in the product's structure, with its tests. Copy-paste carries the demo's shortcuts into the product. |
| "The mirror demo is already in the product's framework; cherry-pick it" | It validates the UX, nothing more. Read its diff for what changed where; write the port in the product branch to the product's standard. |
| "Re-create the product's screens in the demo so it looks right" | Once the product UI exists, a re-creation drifts in style and lags the latest version. Edit the real components on the mirror. |
| "This is only a small popover / drag / toast; writing it is quicker than finding a package" | Small pieces add up to a hand-made framework that only you have tested. Check the UI kit and mature libraries first and name the package in the brief; hand-rolled mechanisms are where the UX bugs the user has to find come from. |
| "Match the demo means do it the way the demo does it" | The demo fixes the UX, not the mechanism. It was hand-rolled because it is disposable. Rebuild the behaviour on the product's packages. |
| "They only asked to see a demo / it's a throwaway spike, so the board and principles can wait" | A demo the user operates is how they judge the design. A demo that jumps, scrolls or clutters gets the design rejected for the wrong reasons. A UI spike is a board demo: same skill, same principles check. |
| "The principles are in my head; I don't need to reread them" | Read `ui-principles.md` and the matching `principles/` files before building, and look at each section while operating the demo. A demo built from memory is how full re-renders, scrolling consoles and toast storms reach the user. |
| "Re-rendering the panel with innerHTML is quickest" | A rebuilt element cannot animate its appear or disappear, so every change jumps. Keep the elements and toggle classes; rebuild only what is new, and fade it in. |
| "There is no product codebase for this yet, so the demo is it" | Then the first port sets one up, in the framework the user chose. If they have not chosen one, ask; never decide it by promoting the demo. |

## Red flags — stop

- Changing a product component on a product branch before the demo shows the design (on a mirror demo branch it is the demo).
- A board item whose panel holds only text, or a chat message that asks the user to pick between UI behaviours they cannot operate.
- A design with no named reference app, or (without a mirror) no measurement of the real UI.
- A design that adds an entry point, button or display state without first listing what users do today and which existing element could carry it.
- Handing over a demo you have not operated once, or one that does not sit well with the elements around it.
- Handing over a demo without measuring the feature against its surroundings (size, spacing, alignment, overflow).
- Spending time on a demo with test suites, end-to-end runs, frame sampling of every transition or width sweeps.
- A demo that rebuilds its markup on every change, or an operator screen that needs scrolling at the user's screen size.
- Handing over a demo no simulated user has tried without hints, unless the config says `User test: owner` or the user said they review it themselves.
- `shipped` without live evidence; `verified` without the user's word on that item.
- Clicking Delete/Remove/Save in an app that holds real data.
- Two porting agents on the same files; running a migration on live data.
- Demo files served as the product, copied or moved into the product tree, or edited as if they were product code.
- A `demo/<id>` branch merged or cherry-picked into a product branch; a mirror demo built on a stale mirror, or stacked on another demo without saying so.
- A demo showing values the product does not record, with no line saying so; a demo laid out only for full windows, not for the board pane.
- Starting a demo or a port on agreement reached in a discussion, without asking.
- A port brief with no packages table, or a hand-rolled mechanism where a mature package fits.
- A port with no commit in the product's own codebase, or `shipped` set on evidence taken from a demo.
