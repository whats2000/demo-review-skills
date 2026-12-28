// Operates the board template in a real browser: pane height, focus preview, reviewing from the focus bar.
//
//   PLAYWRIGHT=<path to playwright's index.mjs> [BROWSER_CHANNEL=msedge] node --test skills/demo-review-flow/scripts/board-template.test.mjs
//
// Skipped when playwright is not found.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';

const html = readFileSync(new URL('../assets/board-template.html', import.meta.url), 'utf8');
const mirror = "feat({id:'mir',stage:'next',title:'Mirror',sub:'s',try:['a'],expect:'b',follow:'c',render(h,c){c.mirror(h,'mir')}});\n";
const board = '<!doctype html>' + html.replace('/* SAMPLE — shows', () => mirror + '/* SAMPLE — shows');
const demo = '<!doctype html><body style="margin:0;height:100vh"><input id="q"></body>';

const { chromium } = await import(process.env.PLAYWRIGHT ? pathToFileURL(process.env.PLAYWRIGHT).href : 'playwright').catch(() => ({}));
const opts = { skip: chromium ? false : 'playwright not found' };
let server, browser, url;

before(async () => {
  if (!chromium) return;
  server = createServer((req, res) => {
    const f = req.url.split('?')[0];
    const [type, body] = f === '/' ? ['text/html', board] : f.endsWith('index.html') ? ['text/html', demo] : f.endsWith('meta.json') ? ['application/json', '{"current":true}'] : ['text/plain', ''];
    res.writeHead(200, { 'content-type': `${type}; charset=utf-8` }).end(body);
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  url = `http://127.0.0.1:${server.address().port}/#mir`;
  browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });
});
after(async () => { await browser?.close(); server?.close(); });

async function open(width, height) {
  const page = await (await browser.newContext({ viewport: { width, height } })).newPage();
  page.setDefaultTimeout(5000);
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(String(e)));
  await page.addInitScript(() => {
    const docs = (window.docs = {}), subs = [];
    const snap = () => ({ docs: Object.entries(docs).map(([id, d]) => ({ id, exists: true, data: () => d })), metadata: {} });
    window.claude = { use: async () => ({ collection: (n) => ({
      doc: (id) => ({ set: async (d) => { docs[id] = d; subs.forEach((f) => f(snap())); } }),
      onSnapshot: (f) => { if (n === 'features') { subs.push(f); f(snap()); } else f({ docs: [], metadata: {} }); },
    }) }) };
  });
  await page.goto(url);
  await page.frameLocator('.mir-if').locator('#q').waitFor();
  return page;
}
const size = (page) => page.evaluate(() => {
  const d = document.documentElement, b = document.querySelector('#pnBody');
  return { h: document.querySelector('#pn').offsetHeight, page: d.scrollHeight - d.clientHeight, side: d.scrollWidth - innerWidth, pane: b.scrollHeight - b.clientHeight };
});
const settle = (page) => page.waitForTimeout(450);

test('every language has the same chrome strings', () => {
  const STR = new Function(html.slice(html.indexOf('const STR={'), html.indexOf('function detectLang')) + 'return STR')();
  for (const l of Object.keys(STR)) assert.deepEqual(Object.keys(STR[l]).sort(), Object.keys(STR.en).sort(), l);
});

for (const [w, h] of [[1220, 848], [400, 800]]) {
  test(`${w}x${h}: the pane's height is dragged, stepped, remembered and reset`, opts, async () => {
    const page = await open(w, h), edge = page.locator('#hsplit'), h0 = (await size(page)).h;
    assert.ok((await size(page)).pane <= 0, 'a mirror demo leaves the pane nothing to scroll');
    await edge.scrollIntoViewIfNeeded();
    const r = await edge.boundingBox();
    await page.mouse.move(r.x + 40, r.y + 7); await page.mouse.down(); await page.mouse.move(r.x + 40, r.y - 53, { steps: 5 }); await page.mouse.up();
    assert.equal((await size(page)).h, h0 - 60);
    await edge.focus(); await page.keyboard.press('Shift+ArrowDown');
    assert.equal((await size(page)).h, h0 - 10);
    await page.reload();
    assert.equal((await size(page)).h, h0 - 10);
    await edge.dblclick();
    assert.equal((await size(page)).h, h0);
    assert.deepEqual(page.errors, []);
  });

  test(`${w}x${h}: focus fits one window, keeps the demo and the draft, and reviews from its bar`, opts, async () => {
    const page = await open(w, h), q = page.frameLocator('.mir-if').locator('#q');
    await q.fill('kept'); await page.click('.rvchg'); await page.fill('#rvTa', 'draft');
    await page.click('#focusOn'); await settle(page);
    const s = await size(page);
    assert.ok(s.page <= 0 && s.side <= 0 && s.pane <= 0, JSON.stringify(s));
    assert.equal(await q.inputValue(), 'kept');
    assert.equal(await page.inputValue('#fTa'), 'draft');
    await page.press('#fTa', 'Control+Enter');
    await page.waitForFunction(() => docs.mir?.status === 'changes' && docs.mir.note === 'draft');
    await page.click('.fok');
    await page.waitForFunction(() => docs.mir.status === 'approved');
    await page.locator('#pnBody').focus(); await page.keyboard.press('Escape'); await settle(page);
    assert.ok(await page.isVisible('#focusOff'), 'Esc inside the demo belongs to the demo');
    await page.focus('#focusOff'); await page.keyboard.press('Escape'); await settle(page);
    assert.ok(await page.isVisible('#focusOn'));
    assert.deepEqual(page.errors, []);
  });
}
