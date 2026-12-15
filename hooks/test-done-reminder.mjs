// After a test run in a project with a review board, remind to update the board ticket.
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const TEST = /\b(vitest|jest|playwright\s+test|pytest|cargo\s+test|go\s+test|(npm|pnpm|yarn|bun)\s+(run\s+)?test|test:e2e|test:unit)\b/;

let raw = '';
process.stdin.on('data', (c) => (raw += c));
process.stdin.on('end', () => {
  let ev;
  try { ev = JSON.parse(raw); } catch { return; }
  const cmd = ev?.tool_input?.command ?? '';
  if (!TEST.test(cmd)) return;
  const roots = [process.env.CLAUDE_PROJECT_DIR, ev.cwd].filter(Boolean);
  if (!roots.some((r) => existsSync(join(r, '.claude', 'demo-board.md')))) return;
  const msg =
    'demo-review-skills: a test run just finished in a project with a review board. ' +
    'If it closes out work on a board item, update that ticket now, before the next dispatch: ' +
    '`shipped` with its note (only with live evidence), or `porting` with a note saying what is done and what remains ' +
    '(references/port-brief.md, "Update the ticket when the report lands"). ' +
    'A porting subagent does not write the board: it lists, in its report, which ticket points this run covers.';
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: msg } }));
});
