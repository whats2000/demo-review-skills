# UI principles

Part of demo-review-flow: what every demo is designed to and every port is checked against. Each line is a mistake that once reached a user. The project config may add its own; these hold everywhere.

## Words and controls

- **Minimal first.** A label says what a thing is. How-to, consequences and shortcuts go in a tooltip (also shown on keyboard focus). Inline text only for state that must be seen (an error, a result). Audit every inline word before showing it.
- **Icon only** for frequent, view-only or reversible actions. **Icon plus the fewest words**, styled apart, for actions that change data or what runs.
- **No confirm dialogs.** Act, then a toast with undo. The one exception is an action whose undo would lose work the user cannot see.
- **A frequent task is one click on the thing itself;** a rare one is folded one step away.
- **List what users expect each screen to do** (drag, resize, zoom, reorder, what follows what, keys, motion) and build each, or record why not.

## Layout

- **Columns line up row to row.** In any list, the number, the time and the action each get a fixed slot, with tabular figures. The action slot keeps its width whether a row holds a button or a tag.
- **The first view equals the reset view.** What "reset layout" produces is exactly what a first load shows.
- **A saved layout holds only what the user changed.** Save the items the user dragged or resized themselves. Never save a position that changed because something grew, folded, loaded or animated.

## Motion

- **Every change animates**, 120–200 ms ease-out, none under reduced motion. Appear and disappear both animate, on every close path; nothing unmounts instantly. Motion starts where the user expects (the element acted on, or the edge a panel docks to) and reverses on close. Wrong-origin motion is worse than none.
- Look at a screenshot of the start and end states before designing the motion, unless the markup alone settles the layout and the trigger.

## Actions that take time

- **Every control answers within 300 ms.** This covers any button, toggle or menu item (pause, resume, stop, refresh, switch), not only the ones that save. If nothing visible happens within 300 ms of the click, the design is wrong, however fast the server is; users click again. When the result takes longer, show the loading state on the click: the button disables and shows a spinner plus "…ing" text, and the status it changes says "…ing" too. Check every control, not just the ones that look slow.
- **Loading lasts until the result is visible,** not until the request returns: the new row is drawn, the deleted row is gone. While waiting, the list keeps showing what it showed when the user clicked. The new state is drawn in the same paint that ends the loading, so the button and the result change together.
- **Poll only what decides "done".** While waiting, re-read the small list that shows the result, not every item's details, so the check never queues behind heavy requests.
- **Submitted stays submitted.** After a submit finishes, its control says so and stays disabled until it is withdrawn. That state comes from the server, so it survives a reload.
- **A handed-off problem leaves the screen.** After the user hands an error to someone else to handle, the screen returns to its normal state. A toast says it was sent and where to follow up, with undo; undo brings the error state back.

## Before the user sees it

Someone who did not build the screen hunts bugs. They try every control against every state the screen has: selection, width, theme, empty, loading, error, offline, reload, interrupted animation, keyboard only. They use real input and take screenshots. Then they answer, and fix:

- Does every interaction behave as expected, and can the layout be adjusted?
- What is misaligned or misplaced?
- What frequent thing takes too many clicks?
- What shows more than the moment needs?
- What rare thing is not folded away?

## The user's feedback

- **A suggested method is input, not spec.** UI/UX feedback names a real problem; designing the fix is your job. Propose the better way, with the reason, instead of following the suggestion as written.
- **Where a demo leaves out or contradicts the spec,** the gap goes back to the board as a demo built to the spec. It never goes into code as a silent simplification.
