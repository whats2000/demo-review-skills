# Add or revise a feature demo

Part of demo-review-flow, steps 1–7: reference, measure, fit into what exists, build the demo, principles check, user test, record it.

**With a mirror** (the config has a "Mirror demos" section, `board-setup.md`): the demo is a branch `demo/<id>` that
edits the product's real components on the latest UI. §2 is skipped (the mirror is the real UI) and §3's markup is
the product's own; the `feat()` entry only frames the build in an iframe. §1, §1b, §4 and §5 apply as written.

**Before building, two checks from the code (any demo, and every brief to a demo agent carries their results):**
- **Every place the change reaches.** Search the code for each view, state and component that renders what the
  change touches (every inspector view with a frame, every place a button or string appears) and list them. The
  demo covers the whole list; a brief names it, because an agent builds what the brief names and nothing else.
- **Data the product does not produce yet.** For every value the demo shows (scores, coordinates, flags, counts),
  read the product's logs or API read-only and note whether it is recorded today. A value it does not produce is
  made up in the demo: the ticket says so in `sub`, `follow` lists producing it, and the port brief includes it.
  Finding out at the port is how a UI-only estimate becomes a runtime change.

## 1. Reference first

**This app is the first reference.** Find what it already has of the same kind (how a new item is created, how a name is edited, how something opens), operate it, take pictures while it unfolds, and copy the way it does it: shape, place, fields, buttons, motion. Go outside only for what it has no pattern for. A demo that invented its own input for a new item was sent back three times while the same app already had one for three other kinds of item.

Before drawing anything, look up how the apps the user already knows do it. The project config lists them per area; if the area is new, pick the two most familiar apps for that job (an editor → the user's main notes/docs app; find → browsers, VS Code; table borders → Word, Google Docs) and add them to the config.

Record, for the reference app:
- **Where the control sits** (which bar, which menu, which corner; reached by right-click or a visible button).
- **Keys** — what each shortcut does, including Esc and Enter.
- **Motion** — how it appears, and how it leaves on every close path (button, Esc, outside click, picking an item).

Design from that. A deviation needs a stated reason in the `follow` line. A survey of simulated users can choose between two reference-based options; it never stands in for the reference — a survey-picked global switch is exactly the control nobody could find.

## 1b. Fit it into what exists

A UI gets worse with every element added. Before choosing a placement, write these three lists (they go into the `follow` line in short):

1. **Today's path.** How a user does this task in the app now, step by step, and where their eyes and hands are when the need arises (on the paper? in the note? mid-selection?). Include the workaround they use when the feature is missing.
2. **Carriers.** Existing elements that could carry the feature with a small tweak: a toolbar that already appears at that moment, a flow that already does something similar, a menu already opened there, a component shown in several places (one change there appears everywhere it is shown).
3. **Additions.** Every new element, entry point or display state the design still needs, each with the reason no carrier works.

Then place it by the **moment of need**: when does a user need this (right after an action? while reviewing? when something breaks?), and what is on screen at that moment. Put the control there, so users find it and know when it applies — and keep it quiet for users who don't need it (the size and weight of its neighbours, no colour, no motion at rest). New elements are fine when the moment calls for them; prominence is what has to be earned.

The design takes the carrier users already reach at that moment. One entry point that users find beats three that cover every case. A thing that changes keeps one look: after the change it looks exactly as if it had been made that way, never old + new side by side.

When you do not know where users look, ask simulated users before designing (open questions first, options after) — do not guess.

## 2. Measure the real UI

Open the shipped screens the change touches (live app, read-only — see `port-brief.md` safety rules) at the user's widths from the config. Screenshot them and measure what the design must line up with: content gutter, toolbar height, icon size and baseline, spacing between rows. Build the demo panel to those numbers (panel width = `BOARD.paneWidths`). A demo that ignores the real gutter gets approved and then cannot be ported as approved.

## 3. Write the `feat()` entry

```js
feat({id:'table-style',            // stable slug = DB key features/<id>; never rename
 stage:'next',                       // a STAGES id
 title:'Table style in the table menu',
 sub:'Switch a table between Paper and Notion styles from the table itself.',
 try:['Click a table, then the <b>⋯</b> button on its toolbar',
      'Choose <b>Table style</b> → <b>Notion</b>',
      'Press <kbd>Esc</kbd> to close the menu without choosing'],
 expect:'The menu grows from ⋯ and shrinks back into it on Esc and outside click; the table restyles in place with no jump; the caption keeps its tint.',
 follow:'Follows Google Docs (Table properties in the table context menu) and Notion (⋯ on the block). Not in Settings: users look at the table, not the settings page.',
 render(host, ctx){
   host.innerHTML = `…markup copied from the measured real UI…`;
   // wire real behaviour; register global listeners so switching features cleans up
   ctx.onKey(e => { if (e.key === 'Escape' && menuOpen) { close(); return true } return false });
   ctx.onCleanup(() => document.removeEventListener('mousedown', outside));
 }});
```

`ctx` gives `onKey`, `onCleanup`, `later` (reduced-motion aware timeout), `toast(msg, action?, fn?)`, `setPanelTop(html)`, `I(icon)`, `H(html)`, `esc`, `$`, `$$`, `mod(e)`, `RM`, `panel`. The template's sample feature is a complete, working example of a menu with enter and exit motion.

**The demo's code is disposable.** Write it the fastest way that shows the behaviour completely. Give it no test suite, no refactoring and no review: operate it and screenshot it. It is never maintained, never served as the product and never copied into it. The port rebuilds the behaviour in the product's codebase. Design it to `ui-principles.md`. This holds for a mirror demo too: it is written in the product's framework, but it stays on its branch, never merged or cherry-picked.

`try` / `expect` / `follow` are what the user reads while testing, and `expect` later becomes the port's acceptance list — write each `expect` so it can be checked in the real app.

**Content decisions open the description.** When the design keeps, replaces, merges or drops anything the user wrote or saved, `sub` starts with `Decision: …` (in the board's language) naming exactly what is kept and what is lost, and how to get it back. A decision buried in the middle of the text is one the user will approve without seeing.

**Show the proposal only.** No "current / proposed" toggle: the current state gets read as the design. Describe today's behaviour in words in `follow` if the comparison matters.

## 3b. Many screens, and open decisions

**A new app, or a change across many screens, is one demo app.** Build one operable app with sample data in which every screen is reachable the way a user reaches it (log in, open, edit, leave), not one build per screen and never a list of screens to come. Each board item frames that same app opened at its own screen (an address such as `#members/list`), so the user can judge one screen and still walk on from it. Think through the whole flow and the life of each kind of data (created, changed, handed over, ended) for yourself first: its result is the states the demo has, not a document for the user.

**An open decision is a switch in the demo.** When two or three answers are sensible, build each and put a small switch above the design, marked as the demo's own control. Start on the one you recommend. The label names what the user will see, not the trade-off. This is for alternatives nobody has chosen yet; it is not a current/proposed toggle (§3). After the user picks, remove the others.

**States get the same switch:** first use, empty, waiting, refused, offline. The user should not have to break something to see how it looks broken.

## 4. The demo must actually work

A demo is checked for two things only: what it shows works, and it sits well with the elements around it. Operate it yourself once in the page (by hand, or one headless pass with a screenshot), measure the feature and its surroundings quickly, and check:
- every click and key in `try` does what `expect` says;
- every control answers within 300 ms, and appear **and disappear** animate (ui-principles.md: Motion, Actions that take time);
- light and dark;
- it sits well with its neighbours, measured at the main width: its size and spacing, its alignment with the elements next to it (their rects), same control styles; nothing overlaps, overflows, jumps or scrolls;
- it is designed for each width in `paneWidths`, 400 px and the narrow docking: decide while writing it what moves, wraps or hides there (the product's own breakpoints and flex/grid rules). Do not spend time verifying width by width; the port proves every width;
- content is the project's real content (real titles, real text), not lorem ipsum. A mirror demo may run on fake data (no backend), as long as it reads like the project's own: real-shaped names, values and states.

## 4a. Principles check

Done in the same pass as §4: while operating the demo, look at each row below and fix what it breaks. Paste in the handover only the rows the demo breaks on purpose, each with its reason. Measure what the feature itself touches; skip what is time-consuming: no full `audit.mjs` run, no frame sampling of every transition, no width sweeps for a demo. Those are the ship evidence (SKILL.md step 11).

| Section of `ui-principles.md` | What to look at |
|---|---|
| Immediate reaction | each control's visible change within 300 ms (list the controls checked) |
| Direct manipulation | each value edited where it is shown; ranges use a slider |
| Stay on page | every toast listed, each with its undo or the reason it cannot be shown in place; no confirm dialogs |
| Usability | smallest hit target in px; the frequent task's click or key count; operator screens fit the user's screen size **without scrolling** (`scrollHeight <= clientHeight`) |
| Guidance | inline words that are not labels, state or errors: count and list them (target: none; how-to and shortcuts go in tooltips); every icon has a tooltip; empty states name the next action |
| Contrast | selected vs unselected for each selectable thing; one meaning per colour |
| Repetition | the distinct looks used for controls, with the role of each (e.g. primary, secondary, single choice, multi choice); same role, same look |
| Alignment | label columns and number columns line up (screenshot) |
| Proximity | each action sits next to what it acts on (list them) |
| Coverage | each place on the "every place the change reaches" list, opened in the demo |
| Board pane | it is laid out for the config's board demo pane size, not only full windows: the user judges the demo inside that pane |
| Transition | every appear and disappear, including each close path, visibly fades or slides instead of jumping. Elements stay mounted and toggle classes; anything rebuilt with `innerHTML` cannot animate. |

## 4b. Users judge it

**Skip this section when the config's `User test` is `owner`, or the user said in chat that they review this item themselves.** Then the user's review of the demo is the user test: hand over without simulated users and say so in one line ("No simulated-user test: you review it"). Everything else stays: the reference, the fit, the principles check.

Working is not the same as good, and whether a placement is natural is not yours to decide. Before handing over:

1. Screenshot the demo as a user meets it: at rest, on hover, each step of the task, the edge states (error, lost, empty), the narrow width. Crop out the demo's own controls and any label that gives the answer away.
2. Give simulated users of the project's real kinds (different devices, habits, patience) **tasks**, not a tour: "this mark is missing the last number — fix it". No hint where the control is.
3. Record per user: where they clicked first, whether they found it, where they stalled, what felt out of place or cluttered, which existing element they expected to do it. Add "no-need" shots (the same screens during ordinary use, when the feature isn't wanted) and ask whether the control draws attention there.
4. If users miss it, stall, or call something out of place: redesign (back to §1b) and retest. Hand over only a design that held, with the results in the handover message — counts and quotes, not your verdict.

## 5. Record it and hand over

1. Publish the board (`board-setup.md`, resume steps).
2. Read `features/<id>` (it may exist). Then write, pinning `if_version` when it exists:
   - `changes/<id>-v<N>` = `{feature:'<id>', version:N, summary:'<one user-facing line>', at:'<ISO time>'}` — N = previous highest + 1;
   - `features/<id>` = `{status:'review', note:'', updatedAt:'<ISO time>'}`.
   One `batch` for both.
3. Give the user the link with `#<id>` and say what to look at. Stop. Nothing in the product changes for this item until it is `approved`.

## Revising an existing demo

Not this file: a revision follows `/board-revise` (`commands/board-revise.md`). It changes only what was asked, keeps the references, measurements, fit and principles check made here, and takes minutes; a demo as slow to change as the product has lost its purpose.

## One file per feature

Write each feature's `feat()` in its own file (`features/<id>.js`, and `.css` if it has styles), so a revision changes and publishes that file alone (`board-setup.md`, "Split board"). A mirror demo's build goes in `features/<id>/` and is republished alone the same way.
