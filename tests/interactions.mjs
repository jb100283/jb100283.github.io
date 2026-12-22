import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';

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
const results = [];
const runtimeErrors = [];
let group = '';
async function step(name, fn) {
  try { await fn(); results.push({ group, name, ok: true }); console.log(`PASS [${group}] ${name}`); }
  catch (e) { results.push({ group, name, ok: false, error: e.message }); console.log(`FAIL [${group}] ${name}\n  ${e.message}`); throw e; }
}
async function open(file, options = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, locale: 'en-US', ...options });
  const page = await context.newPage();
  page.on('pageerror', (e) => runtimeErrors.push(`${file}: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') runtimeErrors.push(`${file}: ${m.text()}`); });
  await page.goto(BASE + file, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important} .js .reveal{opacity:1!important;translate:none!important;transition:none!important} [data-count]{transition:none!important}' });
  await page.waitForTimeout(120);
  return { context, page };
}

async function fillAndSubmitRfq(page, expectService = 'Turnkey PCBA') {
  const form = page.locator('[data-rfq-form]');
  for (const name of ['name', 'email', 'company', 'message']) await form.locator(`[name="${name}"]`).fill('');
  await form.locator('[name="service"]').selectOption('');
  await form.locator('button[type="submit"]').click();
  assert.equal(await page.locator('[data-error-for="name"]').innerText(), 'Please enter your name.');
  assert.equal(await page.locator('[data-error-for="email"]').innerText(), 'Please enter a valid work email.');
  assert.equal(await page.locator('[data-error-for="service"]').innerText(), 'Please choose a capability.');
  assert.equal(await page.locator('[data-error-for="message"]').innerText(), 'Tell us a little more — at least 10 characters.');
  assert.equal(await form.locator('[name="name"]').evaluate((el) => document.activeElement === el), true);
  await form.locator('[name="name"]').fill('Alex Morgan');
  await form.locator('[name="name"]').dispatchEvent('input');
  assert.equal(await page.locator('[data-error-for="name"]').innerText(), '');
  await form.locator('[name="email"]').fill('not-an-email');
  await form.locator('button[type="submit"]').click();
  assert.equal(await page.locator('[data-error-for="email"]').innerText(), 'Please enter a valid work email.');
  await form.locator('[name="email"]').fill('alex@northtrace.example');
  await form.locator('[name="name"]').fill('Alex Morgan');
  await form.locator('[name="company"]').fill('Example Systems');
  await form.locator('[name="service"]').selectOption(expectService);
  await form.locator('[name="message"]').fill('Six-layer control board, 2,000 units per year. Gerber and BOM available on request.');
  await form.locator('button[type="submit"]').click();
  await page.waitForTimeout(120);
  const success = page.locator('[data-rfq-success]');
  assert.equal(await success.isVisible(), true);
  assert.equal(await form.isVisible(), false);
  assert.match(await success.innerText(), /Alex/);
  await success.locator('[data-rfq-reset]').click();
  await page.waitForTimeout(80);
  assert.equal(await form.isVisible(), true);
  assert.equal(await success.isVisible(), false);
  assert.equal(await form.locator('[name="name"]').inputValue(), '');
}

async function modalAndPrefill(page, openTrigger, expectTitleFn) {
  const dialog = page.locator('#projectDialog');
  await openTrigger.click();
  await page.waitForTimeout(220);
  assert.equal(await dialog.evaluate((d) => d.open), true);
  const title = await page.locator('#projectDialogTitle').innerText();
  assert.ok(title.length > 3);
  const productName = title;
  // Related build swaps the modal's content in place.
  const related = dialog.locator('.pm__related button').first();
  const relatedName = await related.locator('strong').innerText();
  await related.click();
  await page.waitForTimeout(150);
  assert.equal(await page.locator('#projectDialogTitle').innerText(), relatedName);
  assert.equal(await page.locator('#pmBody').evaluate((el) => el.scrollTop), 0);
  await dialog.locator('[data-rfq-product]').click();
  await page.waitForTimeout(160);
  assert.equal(await dialog.evaluate((d) => d.open), false);
  await page.waitForTimeout(850);
  const form = page.locator('[data-rfq-form]');
  assert.equal(await form.locator('[name="service"]').inputValue(), 'Turnkey PCBA');
  assert.match(await form.locator('[name="message"]').inputValue(), new RegExp(`I'd like to discuss a build similar to: ${relatedName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\.`));
  assert.equal(await form.locator('[name="message"]').evaluate((el) => document.activeElement === el), true);
}

try {
  /* ── A. Precision Journal ─────────────────────────────────── */
  group = 'editorial';
  {
    const { context, page } = await open('editorial.html');
    await step('renders 9 builds, 6 industries, 6 quality gates and 5 process steps', async () => {
      assert.equal(await page.locator('#buildGrid .build-card').count(), 9);
      assert.equal(await page.locator('#industryGridA .industry').count(), 6);
      assert.equal(await page.locator('#qualityGatesA .q-gate').count(), 6);
      assert.equal(await page.locator('#processRailA .process-step').count(), 5);
      assert.equal(await page.locator('details.cap-row').count(), 4);
    });
    await step('capability accordion opens and closes', async () => {
      const fab = page.locator('#cap-fabrication');
      const asm = page.locator('#cap-assembly');
      assert.equal(await fab.evaluate((d) => d.open), true);
      await asm.locator('summary').click();
      assert.equal(await asm.evaluate((d) => d.open), true);
      assert.match(await asm.locator('.spec-list').innerText(), /80k CPH/);
      await fab.locator('summary').click();
      assert.equal(await fab.evaluate((d) => d.open), false);
      await fab.locator('summary').click();
    });
    await step('project dialog, related build swap and RFQ handoff', async () => {
      await modalAndPrefill(page, page.locator('#buildGrid .build-card__open').first());
    });
    await step('RFQ inline validation, success state and reset', async () => {
      await fillAndSubmitRfq(page);
    });
    await step('Escape and backdrop close the dialog and unlock scroll', async () => {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.locator('#buildGrid .build-card__open').first().click();
      await page.waitForTimeout(200);
      assert.equal(await page.locator('body').evaluate((b) => b.classList.contains('modal-open')), true);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(150);
      assert.equal(await page.locator('#projectDialog').evaluate((d) => d.open), false);
      assert.equal(await page.locator('body').evaluate((b) => b.classList.contains('modal-open')), false);
      await page.locator('#buildGrid .build-card__open').first().click();
      await page.waitForTimeout(200);
      await page.mouse.click(4, 4);
      await page.waitForTimeout(150);
      assert.equal(await page.locator('#projectDialog').evaluate((d) => d.open), false);
    });
    await context.close();
  }

  /* ── B. Night Fab ─────────────────────────────────────────── */
  group = 'night-fab';
  {
    const { context, page } = await open('night-fab.html');
    await step('renders 8 room items, 8 industries, 6 gates and 5 flow steps', async () => {
      assert.equal(await page.locator('#boardList .room__item').count(), 8);
      assert.equal(await page.locator('#industryGridB .b-industry').count(), 6);
      assert.equal(await page.locator('#qualityGatesB .b-gate').count(), 6);
      assert.equal(await page.locator('#processRailB .nf-flow__step').count(), 5);
      assert.equal(await page.locator('.nf-tablist [role="tab"]').count(), 4);
    });
    await step('capability tabs switch by click and arrow keys', async () => {
      const fabPanel = page.locator('#cap-panel-fab');
      const asmPanel = page.locator('#cap-panel-asm');
      assert.equal(await fabPanel.isVisible(), true);
      await page.locator('#cap-tab-asm').click();
      assert.equal(await asmPanel.isVisible(), true);
      assert.equal(await fabPanel.isVisible(), false);
      assert.equal(await page.locator('#cap-tab-asm').getAttribute('aria-selected'), 'true');
      await page.locator('#cap-tab-asm').focus();
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.locator('#cap-panel-mat').isVisible(), true);
      assert.equal(await page.locator('#cap-tab-mat').getAttribute('aria-selected'), 'true');
      assert.equal(await page.locator('#cap-tab-mat').evaluate((el) => document.activeElement === el), true);
      await page.keyboard.press('Home');
      assert.equal(await fabPanel.isVisible(), true);
    });
    await step('Board Room selects by click and arrow keys, then opens a build file', async () => {
      const items = page.locator('#boardList .room__item');
      assert.match(await page.locator('#boardStage h3').innerText(), /ARM Control/);
      await items.nth(2).click();
      assert.equal(await items.nth(2).getAttribute('aria-pressed'), 'true');
      assert.equal(await items.nth(0).getAttribute('aria-pressed'), 'false');
      assert.equal(await page.locator('#boardStage h3').innerText(), 'Stereo Audio Amplifier Board');
      await items.nth(2).focus();
      await page.keyboard.press('ArrowDown');
      assert.equal(await items.nth(3).getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('#boardStage h3').innerText(), 'Five-Color Solder Mask Set');
      await page.locator('#boardStage [data-product]').click();
      await page.waitForTimeout(220);
      assert.equal(await page.locator('#projectDialog').evaluate((d) => d.open), true);
      assert.equal(await page.locator('#projectDialogTitle').innerText(), 'Five-Color Solder Mask Set');
      await page.locator('#projectDialog .pm__close').click();
      await page.waitForTimeout(120);
    });
    await step('project dialog handoff prefills the RFQ', async () => {
      await page.evaluate(() => window.scrollTo(0, 0));
      await modalAndPrefill(page, page.locator('#boardStage [data-product]'), null);
    });
    await step('RFQ validation and success path', async () => {
      await fillAndSubmitRfq(page);
    });
    await context.close();
  }

  /* ── C. Blueprint ─────────────────────────────────────────── */
  group = 'blueprint';
  {
    const { context, page } = await open('blueprint.html');
    await step('renders 9 builds, 6 industries, 5 process steps and 6 gates', async () => {
      assert.equal(await page.locator('#cBuildGrid .build-card').count(), 9);
      assert.equal(await page.locator('#industryGridC .c-industry').count(), 6);
      assert.equal(await page.locator('#processGridC .c-step').count(), 5);
      assert.equal(await page.locator('#qualityGatesC .c-gate').count(), 6);
    });
    await step('capability tabs switch by click and arrow keys', async () => {
      assert.equal(await page.locator('#c-panel-fab').isVisible(), true);
      await page.locator('#c-tab-asm').click();
      assert.equal(await page.locator('#c-panel-asm').isVisible(), true);
      assert.equal(await page.locator('#c-panel-fab').isVisible(), false);
      await page.locator('#c-tab-asm').focus();
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.locator('#c-panel-mat').isVisible(), true);
      assert.equal(await page.locator('#c-tab-mat').getAttribute('aria-selected'), 'true');
      await page.keyboard.press('End');
      assert.equal(await page.locator('#c-panel-ins').isVisible(), true);
      await page.locator('#c-tab-fab').click();
    });
    await step('build filters, search, empty state and resets combine correctly', async () => {
      assert.equal(await page.locator('#cCount').textContent(), 'Showing 9 of 9 builds');
      await page.locator('[data-c-cat="fabrication"]').click();
      assert.equal(await page.locator('#cBuildGrid .build-card').count(), 3);
      assert.equal(await page.locator('#cCount').textContent(), 'Showing 3 of 9 builds');
      await page.locator('#cSearch').fill('audio');
      await page.waitForTimeout(170);
      assert.equal(await page.locator('#cBuildGrid .build-card').count(), 0);
      assert.equal(await page.locator('#cEmpty').isVisible(), true);
      assert.equal(await page.locator('#cCount').textContent(), 'Showing 0 of 9 builds');
      await page.locator('#cEmptyReset').click();
      await page.waitForTimeout(130);
      assert.equal(await page.locator('#cBuildGrid .build-card').count(), 9);
      await page.locator('[data-c-cat="telecom"]').click();
      assert.equal(await page.locator('#cBuildGrid .build-card').count(), 2);
      await page.locator('#cSearch').fill('microstrip');
      await page.waitForTimeout(170);
      assert.equal(await page.locator('#cBuildGrid .build-card').count(), 1);
      assert.match(await page.locator('#cBuildGrid .build-card__title').innerText(), /Antenna Array/);
      await page.locator('#cSearchClear').click();
      await page.waitForTimeout(170);
      assert.equal(await page.locator('#cBuildGrid .build-card').count(), 2);
      await page.locator('[data-c-cat="all"]').click();
      assert.equal(await page.locator('#cBuildGrid .build-card').count(), 9);
    });
    await step('project dialog handoff prefills the RFQ', async () => {
      await page.evaluate(() => window.scrollTo(0, 0));
      await modalAndPrefill(page, page.locator('#cBuildGrid .build-card__open').first(), null);
    });
    await step('RFQ validation and success path', async () => {
      await fillAndSubmitRfq(page);
    });
    await step('project dialog opens from a card and closes by close button', async () => {
      await page.locator('#cBuildGrid .build-card__open').nth(1).click();
      await page.waitForTimeout(220);
      assert.equal(await page.locator('#projectDialogTitle').innerText(), 'RS-485 Interface Board');
      await page.locator('#projectDialog [data-close-dialog]').first().click();
      await page.waitForTimeout(120);
      assert.equal(await page.locator('#projectDialog').evaluate((d) => d.open), false);
    });
    await context.close();
  }

  /* ── Mobile nav & responsive overflow ─────────────────────── */
  group = 'mobile';
  for (const [name, file] of [['editorial', 'editorial.html'], ['night-fab', 'night-fab.html'], ['blueprint', 'blueprint.html']]) {
    const { context, page } = await open(file, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await step(`${name}: mobile nav opens, closes on link and Escape`, async () => {
      const toggle = page.locator('[data-nav-toggle]');
      assert.equal(await toggle.isVisible(), true);
      assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
      await toggle.click();
      await page.waitForTimeout(160);
      const menu = page.locator('#mobileNav');
      assert.equal(await menu.isVisible(), true);
      assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
      await menu.locator('nav a').first().click();
      await page.waitForTimeout(160);
      assert.equal(await menu.isVisible(), false);
      assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
      await toggle.click();
      await page.waitForTimeout(160);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(120);
      assert.equal(await menu.isVisible(), false);
      assert.equal(await toggle.evaluate((el) => document.activeElement === el), true);
    });
    await step(`${name}: no horizontal overflow at 390 / 375 / 320`, async () => {
      for (const width of [390, 375, 320]) {
        await page.setViewportSize({ width, height: 844 });
        await page.waitForTimeout(150);
        const m = await page.evaluate(() => ({ inner: innerWidth, client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
        assert.equal(m.scroll, m.client, `${name} at ${width}: ${JSON.stringify(m)}`);
      }
    });
    await context.close();
  }

  /* ── Direction selector portal ────────────────────────────── */
  group = 'portal';
  {
    const { context, page } = await open('index.html');
    await step('portal shows three direction cards with loaded previews and working links', async () => {
      assert.equal(await page.locator('.dir-card').count(), 3);
      const hrefs = await page.locator('.dir-card').evaluateAll((cards) => cards.map((a) => a.getAttribute('href')));
      assert.deepEqual(hrefs, ['editorial.html', 'night-fab.html', 'blueprint.html']);
      const broken = await page.evaluate(() => [...document.images].filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.getAttribute('src')));
      assert.deepEqual(broken, []);
      assert.equal(await page.locator('.compare-col').count(), 3);
    });
    await step('portal has no horizontal overflow at 390 / 375 / 320', async () => {
      for (const width of [390, 375, 320]) {
        await page.setViewportSize({ width, height: 844 });
        await page.waitForTimeout(150);
        const m = await page.evaluate(() => ({ inner: innerWidth, client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
        assert.equal(m.scroll, m.client, `portal at ${width}: ${JSON.stringify(m)}`);
      }
    });
    await context.close();
  }

  /* ── Reduced motion ───────────────────────────────────────── */
  group = 'reduced-motion';
  for (const [name, file] of [['editorial', 'editorial.html'], ['night-fab', 'night-fab.html'], ['blueprint', 'blueprint.html']]) {
    const { context, page } = await open(file, { reducedMotion: 'reduce' });
    await step(`${name}: reveals and marquees resolve to static final state`, async () => {
      const info = await page.evaluate(() => {
        const reveal = document.querySelector('.reveal');
        const s = getComputedStyle(reveal);
        return { opacity: s.opacity, translate: s.translate, counter: document.querySelector('[data-count]')?.textContent, marquee: document.querySelector('.nf-marquee__track') ? getComputedStyle(document.querySelector('.nf-marquee__track')).animationName : null };
      });
      assert.equal(info.opacity, '1');
      assert.equal(info.translate, 'none');
      if (info.marquee !== null) assert.equal(info.marquee, 'none');
    });
    await context.close();
  }

  assert.equal(runtimeErrors.length, 0, `Runtime errors:\n${runtimeErrors.join('\n')}`);
  console.log(`\nSUMMARY ${results.filter((r) => r.ok).length} passed / ${results.filter((r) => !r.ok).length} failed, 0 runtime errors`);
} finally {
  await browser.close();
}
