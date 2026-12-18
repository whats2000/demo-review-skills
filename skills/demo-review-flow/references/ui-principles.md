# UI principles

Part of demo-review-flow: what every demo is designed to and every port is checked against. Each line is a mistake that once reached a user. The project config may add its own; these hold everywhere.

Each section names a file in `principles/` that renders the right and the wrong version of a UI side by side. When a rule is unclear, or before building a control a section covers, read that file's code for the exact markup, CSS values and handlers.

## Immediate reaction · `principles/ImmediateReactionPrinciple.tsx`

- **Every control answers within 300 ms.** This covers any button, toggle or menu item (pause, resume, stop, refresh, switch), not only the ones that save. If nothing visible happens within 300 ms of the click, the design is wrong, however fast the server is; users click again. When the result takes longer, show the loading state on the click: the button disables and shows a spinner plus "…ing" text, and the status it changes says "…ing" too. Check every control, not just the ones that look slow.
- **Loading lasts until the result is visible,** not until the request returns: the new row is drawn, the deleted row is gone. While waiting, the list keeps showing what it showed when the user clicked. The new state is drawn in the same paint that ends the loading, so the button and the result change together.
- **Poll only what decides "done".** While waiting, re-read the small list that shows the result, not every item's details, so the check never queues behind heavy requests.
- **Submitted stays submitted.** After a submit finishes, its control says so and stays disabled until it is withdrawn. That state comes from the server, so it survives a reload.
- **Feedback while typing:** filters, validation and previews update on input, not on a separate button.

## Direct manipulation · `principles/DirectManipulationPrinciple.tsx`

- **Where there is output, there is input.** Edit a value where it is shown; reorder by dragging the item; resize by dragging the edge. A form or a settings page for something already on screen is the wrong design.
- **Changes preview at once.** Changing a parameter shows its effect immediately; no "Preview" or "Apply" step.
- **A saved layout holds only what the user changed.** Save the items the user dragged or resized themselves. Never save a position that changed because something grew, folded, loaded or animated.
- **List what users expect each screen to do** (drag, resize, zoom, reorder, what follows what, keys, motion) and build each, or record why not.

## Stay on page · `principles/StayOnPagePrinciple.tsx`

- **No confirm dialogs.** Act, then a toast with undo. The one exception is an action whose undo would lose work the user cannot see.
- **Results show where the action happened:** add and edit inline; a drawer if more room is needed (the page stays visible); never a jump to another page or a success page.
- **A handed-off problem leaves the screen.** After the user hands an error to someone else to handle, the screen returns to its normal state. A toast says it was sent and where to follow up, with undo; undo brings the error state back.

## Usability · `principles/UsabilityPrinciple.tsx`

- **Targets big enough to hit:** at least 24 × 24 px for the mouse, 44 × 44 px for touch. An icon button's hit area is that size even when its glyph is smaller.
- **The whole row is the target,** not just the small icon in it; hover shows it is clickable.
- **A frequent task is one click on the thing itself;** a rare one is folded one step away.
- **Consistency means the user can predict what a click does from what they see.** Design the click from what the user wants at that moment. Things that look alike act alike; a thing that looks different promises a different result.
- **Ranges use a slider** (or a drag on the value), not a number box.

## Guidance · `principles/GuidancePrinciple.tsx`

- **Minimal first.** A label says what a thing is. How-to, consequences and shortcuts go in a tooltip (also shown on keyboard focus). Inline text only for state that must be seen (an error, a result). Audit every inline word before showing it.
- **Every icon has a tooltip.**
- **An empty state says what to do next,** with the action that fills it.

## Contrast · `principles/ContrastPrinciple.tsx`

- **Selected looks selected.** The current tab, item or mode differs from the rest at a glance, not by a faint shade.
- **Colour carries state,** with one meaning per colour across the whole app (for example warning, in progress, done, error), so state reads without the text.
- **Primary and secondary information get different weight:** a title is clearly larger or darker than its details.

## Repetition · `principles/RepetitionPrinciple.tsx`

- **The same kind of thing looks the same everywhere:** the same structure, icon place, spacing and button style. Two looks for one thing is two formats to learn.
- **Icon only** for frequent, view-only or reversible actions. **Icon plus the fewest words**, styled apart, for actions that change data or what runs. Keep that split the same on every screen.

## Alignment · `principles/AlignmentPrinciple.tsx`

- **Columns line up row to row.** Numbers are right-aligned, with tabular figures. In any list, the number, the time and the action each get a fixed slot. The action slot keeps its width whether a row holds a button or a tag.
- **Icons in a bar share one size and one baseline.**
- **The first view equals the reset view.** What "reset layout" produces is exactly what a first load shows.

## Proximity · `principles/ProximityPrinciple.tsx`

- **Related things sit together, unrelated things apart:** use three spacing steps (small within a group, medium between groups, large between sections), not one gap everywhere.
- **A control sits next to what it acts on,** not in a distant toolbar.

## Transition · `principles/TransitionPrinciple.tsx`

- **Every change animates**, 120–200 ms ease-out, none under reduced motion. Appear and disappear both animate, on every close path; nothing unmounts instantly. Motion starts where the user expects (the element acted on, or the edge a panel docks to) and reverses on close. Wrong-origin motion is worse than none.
- **Added and removed list items animate,** so the eye can follow what changed.
- Look at a screenshot of the start and end states before designing the motion, unless the markup alone settles the layout and the trigger.

## Before the user sees it

Someone who did not build the screen hunts bugs. They try every control against every state the screen has: selection, width, theme, empty, loading, error, offline, reload, interrupted animation, keyboard only. They use real input and take screenshots. Then they answer, and fix:

- Does every control answer within 300 ms, and does every interaction behave as expected?
- Can the layout be adjusted?
- What is misaligned or misplaced?
- What frequent thing takes too many clicks?
- What shows more than the moment needs?
- What rare thing is not folded away?

## The user's feedback

- **A suggested method is input, not spec.** UI/UX feedback names a real problem; designing the fix is your job. Propose the better way, with the reason, instead of following the suggestion as written.
- **Where a demo leaves out or contradicts the spec,** the gap goes back to the board as a demo built to the spec. It never goes into code as a silent simplification.
