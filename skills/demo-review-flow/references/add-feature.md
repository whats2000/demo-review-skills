# Add or revise a feature demo

Part of demo-review-flow, steps 1–4: reference, measure, build the demo, record it.

## 1. Reference first

Before drawing anything, look up how the apps the user already knows do it. The project config lists them per area; if the area is new, pick the two most familiar apps for that job (an editor → the user's main notes/docs app; find → browsers, VS Code; table borders → Word, Google Docs) and add them to the config.

Record, for the reference app:
- **Where the control sits** (which bar, which menu, which corner; reached by right-click or a visible button).
- **Keys** — what each shortcut does, including Esc and Enter.
- **Motion** — how it appears, and how it leaves on every close path (button, Esc, outside click, picking an item).

Design from that. A deviation needs a stated reason in the `follow` line. A survey of simulated users can choose between two reference-based options; it never stands in for the reference — a survey-picked global switch is exactly the control nobody could find.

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

`try` / `expect` / `follow` are what the user reads while testing, and `expect` later becomes the port's acceptance list — write each `expect` so it can be checked in the real app.

## 4. The demo must actually work

Before handing over, operate it yourself in the page (headless is fine):
- every click and key in `try` does what `expect` says;
- appear **and disappear** animate on every close path, in the direction the gesture implies; nothing unmounts instantly; reduced motion is respected;
- light and dark;
- each width in `paneWidths` and 400 px: no overflow, nothing clipped;
- content is the project's real content (real titles, real text), not lorem ipsum.

## 5. Record it and hand over

1. Publish the board (`board-setup.md`, resume steps).
2. Read `features/<id>` (it may exist). Then write, pinning `if_version` when it exists:
   - `changes/<id>-v<N>` = `{feature:'<id>', version:N, summary:'<one user-facing line>', at:'<ISO time>'}` — N = previous highest + 1;
   - `features/<id>` = `{status:'review', note:'', updatedAt:'<ISO time>'}`.
   One `batch` for both.
3. Give the user the link with `#<id>` and say what to look at. Stop. Nothing in the product changes for this item until it is `approved`.

## Revising after `changes`

The `note` in `features/<id>` is the user's request. Revise the demo to answer every point in it, then a new `changes` row (next version, summary says what changed in response) and `status:'review'` with `note:''`. Answer the note in the summary, not in chat only.
