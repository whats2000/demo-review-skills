# UI/UX principle demos

Each file renders a right and a wrong version of the same UI side by side.

| File | Examples (right vs wrong) |
|---|---|
| ImmediateReactionPrinciple.tsx | live search suggestions vs search button; password strength while typing vs check button; load more in under 300 ms vs 2 s; button shows loading on click vs no reaction until done |
| DirectManipulationPrinciple.tsx | inline edit vs a settings path; drag-and-drop upload vs button only; live preview vs a Preview button; drag to reorder vs move buttons |
| StayOnPagePrinciple.tsx | delete with inline confirm and undo vs a confirm page; inline edit (or drawer) vs leaving the view; inline add vs modal; result shown in place vs a success page |
| UsabilityPrinciple.tsx | large vs small number steppers; large vs small click areas (24 px mouse, 44 px touch); slider vs number box; whole row vs icon-only edit trigger |
| GuidancePrinciple.tsx | hints for a rating action; a feature tour; an empty state with its next action; input hints while typing |
| ContrastPrinciple.tsx | selected tab vs look-alike tabs; title vs detail weight in a list; font size steps (title at least 1.5x body); colour per state vs grey |
| RepetitionPrinciple.tsx | one notification card style vs mixed; one nav item structure vs mixed; one list item layout vs mixed; one button style per role vs mixed |
| AlignmentPrinciple.tsx | right-aligned numbers vs left; text alignment by use; form label alignment; aligned vs staggered stat cards |
| ProximityPrinciple.tsx | table density; grouped vs flat form; spacing that forms groups; grouped vs flat cards |
| TransitionPrinciple.tsx | animated expand and collapse; modal and drawer enter and exit; loading animation; animated list add and remove |

Where a demo and `../ui-principles.md` differ (a feature tour against "minimal first"), `ui-principles.md` wins.
