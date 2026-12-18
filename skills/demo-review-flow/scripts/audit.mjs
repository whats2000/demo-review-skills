// Headless evidence for a demo's principles audit (add-feature.md §4a): rects, scrolling, errors, transitions.
//
//   node audit.mjs <config.json>          (run from a folder whose node_modules has playwright or playwright-core,
//                                           or set PLAYWRIGHT to the package's index.mjs)
//
// config.json:
// {
//   "url": "http://127.0.0.1:8123/index.html",
//   "sizes": [[1000, 650], [750, 900], [400, 800]],     // include the config's board demo pane size
//   "themes": ["light", "dark"],                        // sets prefers-color-scheme
//   "localStorage": { "app.locale": "\"zh-TW\"" },      // raw string values, set before the page loads
//   "steps": [                                          // run in order after load
//     { "focus": ".tl-track" }, { "press": "ArrowLeft" }, { "click": "[data-a=debug]" },
//     { "hover": "text=@圖片1" }, { "wait": 300 },
//     { "measure": "after debug" },                     // a snapshot: rects of "rects", scroll, overflow
//     { "sample": "#incident-flyout", "during": { "click": "[data-a=report]" }, "ms": 260 }
//   ],
//   "rects": { "card": ".ag-card", "flyout": "#incident-flyout" }   // named selectors measured at each snapshot
// }
//
// Prints one JSON line per size and theme: snapshots (rects, page scroll, every element that scrolls), samples
// (opacity, transform and rect each animation frame), console and page errors. Evidence only: the user judges looks.
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

async function loadChromium() {
  if (process.env.PLAYWRIGHT) return (await import(pathToFileURL(process.env.PLAYWRIGHT).href)).chromium
  const req = createRequire(join(process.cwd(), 'noop.js'))
  for (const name of ['playwright', 'playwright-core', '@playwright/test']) {
    try {
      const m = await import(pathToFileURL(req.resolve(name)).href)
      const chromium = m.chromium ?? m.default?.chromium
      if (chromium) return chromium
    } catch { /* next */ }
  }
  throw new Error('playwright not found: run from a folder that has it, or set PLAYWRIGHT=<path to index.mjs>')
}

const cfg = JSON.parse(readFileSync(process.argv[2], 'utf8'))
const chromium = await loadChromium()
const browser = await chromium.launch({ headless: true })

async function act(page, s) {
  if (s.focus) await page.locator(s.focus).first().focus()
  if (s.press) await page.keyboard.press(s.press)
  if (s.click) await page.locator(s.click).first().click()
  if (s.hover) await page.locator(s.hover).first().hover()
  if (s.type) await page.keyboard.type(s.type)
  await page.waitForTimeout(s.wait ?? 150)
}

async function snapshot(page, label) {
  return page.evaluate(({ label, rects }) => {
    const r = (sel) => {
      const e = document.querySelector(sel)
      if (!e) return null
      const b = e.getBoundingClientRect()
      return [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)]
    }
    const scrolls = [...document.querySelectorAll('*')].filter((e) => {
      const cs = getComputedStyle(e)
      return /(auto|scroll)/.test(cs.overflowX + cs.overflowY) &&
        (e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1)
    }).map((e) => `${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]} ${e.scrollWidth}x${e.scrollHeight}/${e.clientWidth}x${e.clientHeight}`)
    const de = document.documentElement
    return {
      label,
      rects: Object.fromEntries(Object.entries(rects).map(([k, s]) => [k, r(s)])),
      pageScrolls: de.scrollHeight > innerHeight + 1 || de.scrollWidth > innerWidth + 1,
      scrolls,
    }
  }, { label, rects: cfg.rects || {} })
}

async function sample(page, s) {
  await page.evaluate(({ sel, ms }) => {
    window.__samples = []
    const t0 = performance.now()
    const tick = () => {
      const e = document.querySelector(sel)
      const t = Math.round(performance.now() - t0)
      if (e) {
        const cs = getComputedStyle(e), b = e.getBoundingClientRect()
        window.__samples.push([t, cs.opacity, cs.transform, Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)])
      } else window.__samples.push([t, 'absent'])
      if (t < ms) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, { sel: s.sample, ms: s.ms ?? 260 })
  await act(page, { ...s.during, wait: 0 })
  await page.waitForTimeout((s.ms ?? 260) + 60)
  return { sample: s.sample, frames: await page.evaluate(() => window.__samples) }
}

for (const [w, h] of cfg.sizes || [[1000, 650]]) {
  for (const theme of cfg.themes || ['light']) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: theme })
    await ctx.addInitScript((ls) => { for (const [k, v] of Object.entries(ls)) localStorage.setItem(k, v) }, cfg.localStorage || {})
    const page = await ctx.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(String(e)))
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
    await page.goto(cfg.url)
    await page.waitForTimeout(cfg.settle ?? 1000)
    const out = { size: `${w}x${h}`, theme, snapshots: [], samples: [], errors }
    for (const s of cfg.steps || [{ measure: 'loaded' }]) {
      try {
        if (s.measure) out.snapshots.push(await snapshot(page, s.measure))
        else if (s.sample) out.samples.push(await sample(page, s))
        else await act(page, s)
      } catch (e) { errors.push(`step ${JSON.stringify(s)}: ${String(e).split('\n')[0]}`) }
    }
    console.log(JSON.stringify(out))
    await ctx.close()
  }
}
await browser.close()
