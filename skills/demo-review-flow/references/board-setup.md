# Board setup

Part of demo-review-flow: create a review board for a project, resume one in a new session, and keep the project config.

## Create a board

1. **Copy the template** into your scratchpad (or the folder the person names):
   `${CLAUDE_PLUGIN_ROOT}/skills/demo-review-flow/assets/board-template.html` → `<scratch>/<project>-board.html`.
   (Without `CLAUDE_PLUGIN_ROOT`, the file is in this skill's `assets/` folder.)
2. **Edit only the two marked blocks** in the script:
   - `BOARD` — `title` (2–4 words, also put it in the `<title>` on line 1), `intro`, `panelTitle` (what the demo panel stands for, e.g. "Notes pane (as shipped)"), `paneWidths` (the user's real pane widths from the config, e.g. `[580,715]`), `defaultFeature`.
   - `STAGES` — where features ship (a release, sub-plan or milestone), in order. Mark the stage of features that were live before the board with `shipped:true`. Colours `--st-1` … `--st-6`.
   - Replace the sample `feat()` with your first features (`add-feature.md`). Delete the sample CSS block with it.
   Title, intro, stage labels and feature text are content: write them in the language the user reviews in. The page chrome localizes itself (en / zh-TW / zh-CN / ja from the browser, with a switcher); do not translate it by hand.
3. **Load the `artifact-design` skill** (or run the Artifact `quickstart`) as the Artifact tool requires, then **publish** with the Artifact tool:
   `file_path` = your copy, `icon: "kanban"`, a one-line `description`, and `capabilities: {"db": {}}`. Load the `artifact-capabilities` skill before passing `capabilities` if the tool asks for it.
4. **Seed `features`** with one ArtifactData `batch` (creating docs needs no `if_version`):
   ```json
   {"action":"batch","url":"<board url>","writes":[
     {"op":"set","collection":"features","doc_id":"table-style","data":{"status":"review","note":"","updatedAt":"2026-11-22T10:00:00Z"}},
     {"op":"set","collection":"changes","doc_id":"table-style-v1","data":{"feature":"table-style","version":1,"summary":"First demo: style menu in the table toolbar","at":"2026-11-22T10:00:00Z"}}]}
   ```
   Features already live before the board need no doc (their `shipped:true` stage shows them as Shipped).
5. **Write the project config** (below) with the board URL, and tell the user the link.

## Resume a board in a new session

The local copy is gone between sessions; the published page is the source.

1. `Artifact` `action: "read"`, `url` = the board URL from the config. The result names the saved file holding the full page; edit **that** file.
2. Read every line you did not write in this session before publishing — other sessions and the user may have changed it.
3. Make your edits (add or revise `feat()` entries).
4. Publish with `url` = the same board URL and the saved file as `file_path`. Omit `capabilities` and `icon` (a redeploy keeps them). A conflict hands you the newer version: merge onto it, never `force`.
5. `ArtifactData` `list` `features` and `changes` to see the current state before writing anything.

## Split board (one file per feature)

A board whose demos sit inline in one page must be rebuilt and republished whole for every change. Split it once the board holds more than a few features:

- `index.html`: the template with the `feat()` entries and the review layer taken out, and a small loader in their place that loads, in order and never from cache (`?v=<time>`), the shared shell files, each `features/<id>.js` (and its `.css`), then the review layer as its own file. Top-level `const`/`function` in classic scripts share one global scope, so the entries keep working as they did inline.
- Publish all files once with `publish_files`. From then on a revision publishes only its feature file (patch mode, on the live version); `index.html` changes only when a feature is added or removed.
- Check once, headless, that the split page lists the same features as the single page with no console errors.
- The project config names the build step, the files and the publish line.

## Mirror demos (the product already has a component-based UI)

Once the product's UI exists, a hand-written demo has to re-create it, and the copy drifts: styles that do not
match, screens a version behind. Build demos instead as surgery on a mirror of the product's own front end: same
framework, same components, same styles, always the latest UI.

- **The mirror:** a worktree inside the project, e.g. `.worktrees/demo-mirror`, on branch `demo/mirror` = the product
  branch's HEAD plus one commit that adds a demo build mode: fakes for the API client, the socket and the assets
  (fake data is fine, no backend; mutating calls answer and change nothing), and a build that writes static files
  with relative paths (e.g. `VITE_DEMO=1`, `base: './'`, into `demo-dist/`). No product file changes behaviour.
- **One branch per demo:** `demo/<id>` off `demo/mirror`. The demo edits the real components that the change
  touches, nothing else. Before building or revising, move `demo/mirror` to the product's latest HEAD and rebase
  the demo branch onto it: a mirror going stale is normal, a demo shown on a stale UI is not. Check it before
  every build: `git merge-base --is-ancestor <product HEAD> demo/<id>` must succeed. A demo whose base lacks a
  shipped change shows the user superseded behaviour (an old message format, a removed control), and the user
  judges the wrong thing.
- **Stacked demos:** a demo that needs another demo's unported change branches from that demo
  (`demo/<id>` off `demo/<base-id>`) and its ticket says so in its first line ("on top of <base-id>"). When the
  base is revised, rebase and rebuild the stacked demo; when the base is ported, move the stacked demo onto the
  refreshed mirror. Its port reads `git diff demo/<base-id>..demo/<id>`.
- **Never merged, never cherry-picked.** A mirror demo validates the UX in the front end, like any demo. Writing
  it in the product's framework does not make it product code: the port is written in the product branch to the
  product's standard (`port-brief.md`), reading `git diff demo/mirror..demo/<id>` for what changed where.
- **On the board:** the build is published under `features/<id>/` (index.html + assets + `meta.json`) and the
  item's `feat()` renders it with `render(host, ctx){ ctx.mirror(host, '<id>') }`: an `<iframe>` under one line
  read from `meta.json`, naming the commit it was built from, its base and the product HEAD, red when the base is
  stale. Write `meta.json` right after the build; it refuses a stale base:
  `uv run --no-project python <skill>/scripts/mirror_meta.py --repo <demo worktree> --id <id> --product <product branch> --dist <build dir> [--on demo/<base-id>]`.
  The iframe is `width: 100%` of the demo pane, so the board's pane-width buttons and splitter set the demo's
  viewport: the user checks every width there, and nobody else sweeps widths. The iframe also fills the pane's
  height, so the pane never scrolls around it; the user drags the pane's lower edge for another height, or presses
  "Focus preview" to put the rest of the board away and review with the demo filling the window.
  A revision rebuilds and republishes only `features/<id>/`, and removes the previous build's hashed assets
  under `features/<id>/` in the same publish. Save the board's `list_files` answer to a file, then
  `uv run --no-project python <skill>/scripts/mirror_publish.py --id <id> --dist <build dir> --listing <file>`
  prints the `files` and `remove` to pass to `publish_files`. Without it the board keeps every build ever made.
- **Retire the worktree** of a demo once its item is `shipped`; the branch stays as the record.
- The project config names the mirror path, the build command and the publish line (template below).

## Page contract (the template already follows it — keep it when editing)

- No `<!doctype>`, `<html>`, `<head>` or `<body>`; the page starts with `<title>` (a 2–4 word name), then `<style>`, markup, `<script>`.
- Colours are tokens on `:root`, redefined for dark under `@media (prefers-color-scheme: dark)` with `:root:not([data-theme="light"])`, and again under `:root[data-theme="dark"]`; `body` has an explicit background.
- External scripts only from cdnjs.cloudflare.com, cdn.jsdelivr.net/npm, unpkg.com, cdn.tailwindcss.com or code.jquery.com, with an exact version at least two weeks old; stylesheets only from Google Fonts; everything else inline.
- Works at 400 px: 16 px side gutter, no horizontal page scroll.
- `localStorage` only for per-viewer conveniences (theme, language, a collapsed section), always in try/catch. Review state lives in the `db` capability, never in browser storage.
- ≤ 16 MB rendered.
- `window.claude.use("db")` resolves to `null` for a viewer who cannot use it (not signed in, preview): the template then shows default statuses read-only with a notice. Keep that path working.

## Check the page before publishing

After structural edits (not needed for adding a `feat()`), run the page headless — `uv run --with playwright python <script>` from your scratchpad — at 1440 and 400 px, light and dark: no console errors, no horizontal scroll, the demo's clicks/keys work. To exercise the review buttons, inject a fake `window.claude.use` with `add_init_script` in the test; **never put a fake db into the published file**. After editing the template itself, run `scripts/board-template.test.mjs` (its header has the command).

**An existing board is a copy of the template and does not update by itself.** To bring a template change to it, apply the same edits to its live `index.html` (Resume a board, above) and publish only that file.

## Project config: `.claude/demo-board.md`

One file per project, checked in. Every session reads it first.

```markdown
# Demo board

- **Board:** https://claude.ai/artifact/<id>  (title "<Board title>")
- **Spec to update when a port ships:** docs/spec.md

## Reference apps per area
| Area | Look at first | Then |
|---|---|---|
| Notes / editor | Notion | Obsidian (where Notion has nothing) |
| Find in page | Browsers, VS Code | |

## Widths to check
- Pane widths the user works at: 580 px, 715 px
- Also: 400 px (phone), both light and dark
- Board demo pane: <width x height of the demo pane at the user's window, e.g. 1000x650> — demos are laid out for it and ship checks measure here too

## Product code
- Where the ports land: src/web/ — <language + framework the user chose>, built by `npm run build`
- Demos are never served as the product nor copied into it

## Mirror demos (once the product UI exists)
- Mirror: .worktrees/demo-mirror, branch demo/mirror (product HEAD + the demo build mode); a demo is branch demo/<id>
- Build: `pnpm build:demo` → demo-dist/; publish as features/<id>/ with `publish_files` (patch)

## User test
- simulated (default): simulated users try each demo before handover (add-feature.md §4b)
- owner: the user reviews demos themselves; no simulated-user test (faster to ship)

## Live app
- URL: http://localhost:5173 (API :8000) — **REAL data: read-only browsing only**
- Workspace copy for checks that change data: app :4173, API :8110, data in /path/to/copy
- How to start the copy: <command>

## Gates
- `npm test -- <area>`, `npm run typecheck`, `npm run lint`, `npm run build`
- `npx playwright test` (list every full test run, unit and e2e: the plugin hook reminds you to update the board after these)

## Notes
- Board UI language: zh-TW (feature text written in zh-TW)
```

Keep it short: it is read at the start of every UI session.
