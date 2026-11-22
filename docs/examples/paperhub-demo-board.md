# Demo board

Example `.claude/demo-board.md` for PaperHub (a paper-aware research chat
client with a notes pane). Copy this shape into your own project.

- **Board:** https://claude.ai/artifact/2A5BNdWaZEK4LtAJXDviXP  (title "PaperHub 筆記示範"; extend it for non-notes areas too)
- **Spec to update when a port ships:** `docs/superpowers/specs/2026-05-17-paperhub-srs.md` (the matching bullet, in its own `docs(srs)` commit)

## Reference apps per area
| Area | Look at first | Then |
|---|---|---|
| Notes / block editor | Notion | Obsidian (where Notion has nothing) |
| Find in page | Browsers | VS Code |
| Table borders and styles | Word | Google Docs |

## Widths to check
- Notes pane widths the user works at: **580 px** and **715 px**
- Also 400 px, light and dark

## Live app
- Frontend http://localhost:5173, backend :8000 — **REAL data: read-only browsing only** (no Delete / Remove / Save / Approve clicks, no migrations)
- Workspace copy for checks that change data: frontend :4173, backend :8110, workspace `D:/paperhub-scratch-h5b1-t11`
- Migrations: dry run + real run on the copy; the live workspace (`backend/workspace`) only with the user's explicit approval and a backup first

## Gates
- Frontend (from `frontend/`): `npm test -- <touched area>`, `npm run typecheck`, `npm run lint`, `npm run build`
- Backend (from `backend/`, when touched): `uv run pytest <touched tests>`, `uv run ruff check src tests`, `uv run mypy src`
- i18n: every new key in en / zh-TW / zh-CN / ja (`src/locales/parity.test.ts`)

## Notes
- Feature text on the board is written in zh-TW; `stage` = the sub-plan the item ships in (e.g. H5b.1).
- The user does not review plans; approved items are dispatched at once.
