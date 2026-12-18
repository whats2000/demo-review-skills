---
description: Create a demo review board for this project and write its .claude/demo-board.md config
argument-hint: "[board title]"
---

Set up a demo review board for this project. Board title: `$ARGUMENTS` (if blank, use "<project name> demo board").

1. Invoke the `demo-review-skills:demo-review-flow` skill and read its
   `references/board-setup.md` in full before doing anything else.
2. If `.claude/demo-board.md` already exists, stop: show its board URL and ask
   whether the user wants a second board or to keep the existing one.
3. Gather the config from the project, asking the user only for what the
   project cannot answer, one question at a time:
   - reference apps per UI area (propose the familiar apps for each area you
     find in the codebase; the user corrects);
   - the pane / viewport widths they actually work at;
   - the live app URL and whether it holds REAL data;
   - a workspace-copy setup for checks that change data (ports, data path,
     start command), or "none yet";
   - gate commands (from CLAUDE.md, package.json, pyproject, Makefile);
   - the spec file a shipped port updates;
   - user test: `simulated` (default) or `owner` (they review demos
     themselves, faster to ship).
4. Create the board from the template exactly as `board-setup.md` says:
   copy, set `BOARD` + `STAGES`, keep the sample feature only if there is no
   first real feature yet, publish with `capabilities: {"db": {}}`.
5. Write `.claude/demo-board.md` from the config template in
   `board-setup.md`, with the published URL.
6. Report: the board link, the config path, and the next step
   (`/board-add <what to demo>`). Do not commit unless asked.
