# Demo Review Skills

A Claude Code plugin that adds two gates to UI work: a **demo-first design gate** before any code, and a **human-acceptance gate** after it ships. Every change to what users see or operate is approved as a working demo on a review board, ported only when approved, and closed only when the user accepts it in the real app.

It is built to pair with [superpowers](https://github.com/obra/superpowers).

## The problem

Superpowers' loop — failing test, code, task review, final review, verification — proves **mechanism**. For a change people look at or operate, that is not enough: tests go green, both reviews pass, and the user still finds the menu in the wrong place, a flash when a popover closes, an icon 2 px off its text, a switch nobody can find. No unit test asserts "the user finds it".

This plugin moves those questions to where they can be answered:

- **Before code:** the user operates a working demo (clicks, keys, motion incl. exits, light and dark, their real pane width) and approves it per feature. Designs start from how familiar apps do it and from measurements of the real UI.
- **After code:** an item is `shipped` only with live evidence from the real app — measurements, per-frame motion samples, both themes, the user's widths — and `verified` only when the user accepts it there.

A review board (a claude.ai Artifact page with a shared database) tracks each feature through eight statuses, so nothing slips between "tests pass" and "the user is satisfied".

## What's inside

| Path | What |
|---|---|
| `skills/demo-review-flow/SKILL.md` | The process: which path, the nine steps, rationalizations, red flags |
| `skills/demo-review-flow/references/board-setup.md` | Create a board from the template, resume it in a new session, split it into files, mirror demos built from the product's own components, the page contract, the project config |
| `skills/demo-review-flow/references/add-feature.md` | Reference apps first, measure the real UI, the `feat()` contract, demo checks, record it |
| `skills/demo-review-flow/references/lifecycle.md` | State machine, who sets each status, DB schema, safe writes, confirming the user's click saved |
| `skills/demo-review-flow/references/ui-principles.md` | What every demo is designed to and every port is checked against: words, controls, layout, motion, actions that take time, bug hunt, feedback |
| `skills/demo-review-flow/references/port-brief.md` | The brief for a porting agent: differences first, keep shipped behaviour, live evidence, live-data safety |
| `skills/demo-review-flow/references/superpowers-integration.md` | Hand-offs with brainstorming, writing-plans, subagent-driven-development, verification, branch finishing |
| `skills/demo-review-flow/assets/board-template.html` | The generic board: review layer, feature registry, demo panel (adjustable width and height, focus preview), one sample feature; UI in en / zh-TW / zh-CN / ja |
| `commands/` | `/board-init`, `/board-add`, `/board-revise`, `/board-sync`, `/board-status` |
| `docs/examples/paperhub-demo-board.md` | A filled project config |

## Installation

### Via marketplace

Open Claude Code by running `claude` in your terminal, then:

```bash
/plugin marketplace add whats2000/demo-review-skills
/plugin install demo-review-skills@demo-review-skills
```

### Updating

```bash
/plugin marketplace update demo-review-skills
/plugin update demo-review-skills@demo-review-skills
```

### Local development

Add this checkout as a marketplace (`/plugin marketplace add <path-to-checkout>`), install, and restart Claude Code (`/exit`, then `claude`) after editing skill files.

The board needs a claude.ai account with Artifacts and the `db` runtime capability; reviewers open the board signed in to save their decisions (signed-out viewers see it read-only).

## Quick start

```text
/board-init "Notes demo board"     # board + .claude/demo-board.md
/board-add  table style switch     # reference → measure → demo → status: review
   …the user opens the link, tries it, presses Approve or Request changes…
/board-revise table-style "smaller icon"  # change only what was asked, publish that file → review
/board-sync                        # approved → port at once; changes → board-revise
   …port lands with live evidence → status: shipped; user checks the real app, presses Accept…
/board-status                      # what waits for whom
```

The skill also fires on its own whenever you ask for a UI change, including "small" ones.

## Lifecycle

```
review ──Approve──► approved ──port dispatched──► porting ──live evidence──► shipped ──Accept──► verified
 ▲   │                                              ▲                          │  │                  │
 │   └──Request changes──► changes                  └─── bug on shipped item ──┘  │                  │
 └────── demo revised ────────┘  ▲                       (also from verified)     │                  │
                                 └───────────── Request changes (reopen) ─────────┴──────────────────┘
```

| Status | Set by |
|---|---|
| `review` · `porting` · `shipped` | Claude (`shipped` only with live evidence) |
| `approved` · `changes` | the user, in the board |
| `verified` | the user in the board, or Claude when the user says in chat that this item is accepted |
| `suspended` | Claude, when a newer feature changes the item's design (the note names it) |
| `archived` | the user in the board (Archive on a suspended item), or Claude when the user says in chat that this item is archived. Tickets are never deleted |

## With superpowers

- **brainstorming** — UI questions become board items; the user's Approve is their approval of that part of the design; the design doc links the items.
- **writing-plans** — plans only approved items, no user plan review; Review Focus carries the items' `expect` lines.
- **subagent-driven-development / executing-plans** — each UI task's implementer brief is the port brief; task review checks the live evidence.
- **verification-before-completion** — "shipped" is a claim whose evidence is the live check; "done" waits for the user.
- **finishing-a-development-branch** — merge gate: every board item the branch touched is `verified` or explicitly deferred by the user.

## License

MIT
