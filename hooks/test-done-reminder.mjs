// After a full gate test run in a project with a review board, remind the
// main session to update the board ticket. Quiet when:
//  - the command is not one of the board config's test gates (`## Gates`),
//    or narrows it to a file, a name filter or a node id;
//  - HEAD has not moved since the last reminder for this project;
//  - the hook runs inside a subagent (subagents never write the board);
//  - the run is on a mirror demo's branch (`demo/*`): demo work, not a port.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const TEST = /\b(vitest|jest|playwright\s+test|pytest|cargo\s+test|go\s+test|(npm|pnpm|yarn|bun)\s+(run\s+)?test|test:e2e|test:unit)\b/;
const NARROW = /(\.(test|spec)\.[cm]?[jt]sx?\b|\btests?\/\S+|\be2e\/\S+|::|\s-t\s|\s-k\s|--grep\b|--testNamePattern\b|\s-g\s)/;

export function gates(config) {
  const sec = config.split(/^## /m).find((s) => /^Gates\b/i.test(s));
  if (!sec) return [];
  return [...sec.matchAll(/`([^`]+)`/g)]
    .map((m) => m[1].split(/\s+--\s+<|\s+</)[0].trim())
    .filter((g) => TEST.test(g));
}

/** a mirror demo's branch (`demo/mirror`, `demo/<id>`): its test runs close out no board item */
export function isDemoBranch(name) {
  return /^demo\//.test(name ?? '');
}

/** a command that runs in a mirror demo's worktree (`.worktrees/demo-…`): the hook's cwd does not follow a `cd` */
export function inDemoWorktree(cmd) {
  return /\.worktrees[\\/]demo-/.test(cmd ?? '');
}

export function isGateRun(cmd, gateList) {
  for (const g of gateList) {
    const i = cmd.indexOf(g);
    if (i < 0) continue;
    const rest = cmd.slice(i + g.length).split(/[;&|]/)[0];
    if (!NARROW.test(' ' + rest + ' ')) return true;
  }
  return false;
}

function main(ev) {
  if (ev.agent_id) return;
  const cmd = ev?.tool_input?.command ?? '';
  if (!TEST.test(cmd)) return;
  const root = [process.env.CLAUDE_PROJECT_DIR, ev.cwd].filter(Boolean)
    .find((r) => existsSync(join(r, '.claude', 'demo-board.md')));
  if (!root) return;
  if (!isGateRun(cmd, gates(readFileSync(join(root, '.claude', 'demo-board.md'), 'utf8')))) return;
  // run inside a mirror demo's worktree: demo work, not a port
  let branch = '';
  try { branch = execFileSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], { cwd: ev.cwd || root, encoding: 'utf8' }).trim(); } catch {}
  if (isDemoBranch(branch) || inDemoWorktree(cmd)) return;
  let head = '';
  try { head = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(); } catch {}
  const dir = join(tmpdir(), 'demo-review-skills');
  const mark = join(dir, createHash('sha1').update(root).digest('hex').slice(0, 12) + '.head');
  if (head && existsSync(mark) && readFileSync(mark, 'utf8') === head) return;
  if (head) { mkdirSync(dir, { recursive: true }); writeFileSync(mark, head); }
  const msg =
    'demo-review-skills: a gate test run just finished on new commits in a project with a review board. ' +
    'If they close out work on a board item, update that ticket now, before the next dispatch: ' +
    '`shipped` with its note (only with live evidence), or `porting` with a note saying what is done and what remains ' +
    '(references/port-brief.md, "Update the ticket when the report lands").';
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: msg } }));
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  let raw = '';
  process.stdin.on('data', (c) => (raw += c));
  process.stdin.on('end', () => { try { main(JSON.parse(raw)); } catch {} });
}
