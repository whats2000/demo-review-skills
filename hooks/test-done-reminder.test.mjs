import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gates, inDemoWorktree, isDemoBranch, isGateRun } from './test-done-reminder.mjs';

const cfg = '# x\n## Gates\n- `npm test -- <area>`, `npm run typecheck`\n- `uv run pytest -q`\n- `pnpm exec playwright test`\n\n## Notes\n- `pnpm exec vitest run`\n';

test('reads only test gates from the Gates section', () => {
  assert.deepEqual(gates(cfg), ['npm test', 'uv run pytest -q', 'pnpm exec playwright test']);
});
test('a full gate run counts', () => {
  assert.ok(isGateRun('cd panel && pnpm exec playwright test 2>&1 | tail -5', gates(cfg)));
  assert.ok(isGateRun('uv run pytest -q', gates(cfg)));
  assert.ok(isGateRun('npm test -- panel', gates(cfg)));
});
test('narrowed runs do not count', () => {
  for (const c of ['pnpm exec playwright test e2e/marks.spec.ts', 'pnpm exec playwright test --grep wire',
    'uv run pytest -q tests/test_a.py', 'uv run pytest -q -k handoff', 'uv run pytest -q x.py::test_y'])
    assert.ok(!isGateRun(c, gates(cfg)), c);
});
test('test commands outside the Gates section do not count', () => {
  assert.ok(!isGateRun('pnpm exec vitest run', gates(cfg)));
});
test('a run on a mirror demo branch is not product work', () => {
  assert.ok(isDemoBranch('demo/plm2-incident-flyout'));
  assert.ok(isDemoBranch('demo/mirror'));
  assert.ok(!isDemoBranch('feat/ship-panel'));
  assert.ok(!isDemoBranch('main'));
  assert.ok(!isDemoBranch(''));
});
test('a run cd-ing into a mirror demo worktree is not product work', () => {
  assert.ok(inDemoWorktree('cd /d/x/.worktrees/demo-mirror/panel && pnpm exec vitest run'));
  assert.ok(inDemoWorktree('cd D:\\x\\.worktrees\\demo-mirror\\panel; npm test'));
  assert.ok(!inDemoWorktree('cd /d/x/.worktrees/fix-a/panel && pnpm exec vitest run'));
  assert.ok(!inDemoWorktree('pnpm exec vitest run'));
});
