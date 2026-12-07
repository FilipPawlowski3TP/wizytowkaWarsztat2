// QA loop for static sites: fullPage screenshots per viewport, horizontal-scroll
// check, axe-core serious/critical scan, console errors.
// Usage: QA_URL=http://127.0.0.1:4321/ QA_OUT=./qa-output node qa-axe-screenshots.mjs
// Needs (install ad hoc for QA runs): PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm i -D
// playwright @axe-core/playwright + system Edge (channel: 'msedge'); a preview
// server running. Not shipped in package.json to keep Pages builds lean.
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const URL = process.env.QA_URL ?? 'http://127.0.0.1:4321/';
const OUT = process.env.QA_OUT ?? './qa-output';
const CHANNEL = process.env.QA_BROWSER_CHANNEL ?? 'msedge'; // or omit for bundled Chromium
mkdirSync(OUT, { recursive: true });

const VIEWPORTS = [
  { w: 360, h: 800 },
  { w: 390, h: 844 },
  { w: 768, h: 1024 },
  { w: 1024, h: 800 },
  { w: 1280, h: 800 },
  { w: 1440, h: 900 },
  { w: 1920, h: 1080 },
];

const browser = await chromium.launch({ channel: CHANNEL, headless: true });
const report = [];

for (const vp of VIEWPORTS) {
  const context = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, locale: 'pl-PL' });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on('console', (m) => {
    if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 150));
  });
  await page.goto(URL, { waitUntil: 'networkidle', timeout: 30000 });

  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    docHeight: document.documentElement.scrollHeight,
    h1: document.querySelectorAll('h1').length,
    title: document.title,
  }));

  const axe = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  const bad = axe.violations.filter((v) => ['serious', 'critical'].includes(v.impact));

  // Stepwise scroll to trigger lazy images, then back to top (skill pitfall:
  // fullPage screenshots stitch unloaded lazy images as empty frames).
  await page.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += window.innerHeight * 0.8) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 150));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
  const unloadedImages = await page.evaluate(() =>
    Array.from(document.images)
      .filter((i) => i.getAttribute('src') && !i.naturalWidth)
      .map((i) => i.src),
  );

  await page.screenshot({ path: `${OUT}/w${vp.w}.png`, fullPage: true });

  report.push({
    viewport: vp,
    horizontalScroll: metrics.scrollWidth > metrics.innerWidth,
    ...metrics,
    seriousViolations: bad.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })),
    consoleErrors,
    unloadedImages,
  });
  console.log(
    `w${vp.w}: hScroll=${metrics.scrollWidth > metrics.innerWidth} (${metrics.scrollWidth}>${metrics.innerWidth}) axe-serious/critical=${bad.length} console-errors=${consoleErrors.length} h1=${metrics.h1} unloaded-images=${unloadedImages.length}`,
  );
  await context.close();
}

writeFileSync(`${OUT}/report.json`, JSON.stringify(report, null, 2));
await browser.close();
console.log('QA saved to', OUT);
