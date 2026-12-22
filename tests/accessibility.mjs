/* WCAG + best-practice audit for the final Night Fab homepage. */
import { chromium } from 'playwright-core';
import { createRequire } from 'node:module';
import fs from 'node:fs';

const require = createRequire(import.meta.url);
const axeSource = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = process.env.SITE_URL || 'http://127.0.0.1:4173/';
const candidates = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].filter(Boolean);
const executablePath = candidates.find((candidate) => fs.existsSync(candidate));
if (!executablePath) {
  console.error('No local Edge or Chrome found. Set BROWSER_PATH to a Chromium browser.');
  process.exit(1);
}
console.log(`Browser: ${executablePath}`);
const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox', '--disable-gpu'] });
const violations = [];
let auditCount = 0;

async function gotoWithRetry(page, url) {
  let lastError;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      return await page.goto(url, { waitUntil: 'domcontentloaded' });
    } catch (error) {
      lastError = error;
      if (!/ERR_CONNECTION|ERR_TIMED_OUT|Timeout .* exceeded|ERR_NAME_NOT_RESOLVED/i.test(error.message)) throw error;
      await page.waitForTimeout(1500 * (attempt + 1));
    }
  }
  throw lastError;
}

async function audit(page, label) {
  await page.evaluate(axeSource);
  const result = await page.evaluate(async () => {
    const res = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] } });
    return res.violations.map((v) => ({
      id: v.id, impact: v.impact, help: v.help, count: v.nodes.length,
      nodes: v.nodes.slice(0, 8).map((n) => ({ target: n.target.join(' '), summary: (n.failureSummary || '').split('\n').slice(0, 3).join(' | ') }))
    }));
  });
  auditCount += 1;
  violations.push(...result.map((v) => ({ label, ...v })));
  console.log(`AXE ${label}: ${result.length} violation type(s)`);
  for (const v of result) console.log(JSON.stringify({ label, ...v }));
}

const sitePages = ['index.html', 'capabilities.html', 'builds.html', 'industries.html', 'quality.html', 'factory.html'];
for (const view of [{ key: 'desktop', width: 1440, height: 1000, mobile: false }, { key: 'mobile', width: 390, height: 844, mobile: true }]) {
  const context = await browser.newContext({ viewport: { width: view.width, height: view.height }, locale: 'en-US', isMobile: view.mobile, hasTouch: view.mobile });
  const page = await context.newPage();
  for (const file of sitePages) {
    const response = await gotoWithRetry(page, BASE + file);
    if (!response || response.status() !== 200) throw new Error(`Expected HTTP 200 for ${file}`);
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: 'html{scroll-behavior:auto!important} .js .reveal{opacity:1!important;translate:none!important;transition:none!important} [data-count]{transition:none!important}' });
    await page.evaluate(() => { document.querySelectorAll('[data-count]').forEach((el) => { el.textContent = Number(el.dataset.count).toLocaleString('en-US', { minimumFractionDigits: Number(el.dataset.decimals || 0), maximumFractionDigits: Number(el.dataset.decimals || 0) }); }); });
    await page.waitForTimeout(200);
    await audit(page, `${file}-${view.key}-initial`);
    if (file === 'index.html') {
      await page.evaluate(() => window.NORTHTRACE_UI.openProduct(window.NORTHTRACE.products[0].id));
      await page.waitForTimeout(200);
      await audit(page, `${view.key}-product-dialog`);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(100);
      await page.locator('[data-colour]').first().click();
      await page.waitForTimeout(220);
      await audit(page, `${view.key}-colour-dialog`);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(120);
      if (view.mobile) {
        await page.locator('[data-nav-toggle]').click();
        await page.waitForTimeout(180);
        await audit(page, 'mobile-nav');
      }
    }
  }
  await context.close();
}
await browser.close();

if (violations.length) {
  console.error(`\nSUMMARY ${violations.length} accessibility violation type(s) across ${auditCount} audited states`);
  process.exitCode = 1;
} else {
  console.log(`\nSUMMARY 0 accessibility violations across ${auditCount} audited states`);
}
