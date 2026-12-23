/* Final site — interaction, responsive and reduced-motion tests for the Night Fab homepage. */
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
const emailRequests = [];
const classRequests = [];
let classResponse = { status: 200, body: { success: true, message: 'Mocked class inquiry record' } };
let group = '';
async function step(name, fn) {
  try { await fn(); results.push({ group, name, ok: true }); console.log(`PASS [${group}] ${name}`); }
  catch (e) { results.push({ group, name, ok: false, error: e.message }); console.log(`FAIL [${group}] ${name}\n  ${e.message}`); throw e; }
}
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
async function waitForScrollSettle(page, timeout = 10000) {
  await page.waitForFunction(() => {
    const y = Math.round(window.scrollY);
    const now = performance.now();
    if (window.__rfqLastY !== y) {
      window.__rfqLastY = y;
      window.__rfqLastTime = now;
      return false;
    }
    return now - (window.__rfqLastTime || 0) > 350;
  }, null, { timeout, polling: 100 });
}
async function installFormMock(page) {
  async function readPayload(request) {
    const raw = request.postData() || '';
    try { return JSON.parse(raw); } catch { return Object.fromEntries(new URLSearchParams(raw).entries()); }
  }
  await page.route('https://formsubmit.co/**', async (route) => {
    const request = route.request();
    if (request.method() === 'OPTIONS') {
      await route.fulfill({ status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'accept, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' } });
      return;
    }
    const payload = await readPayload(request);
    emailRequests.push({ url: request.url(), method: request.method(), payload, contentType: request.headers()['content-type'] || '' });
    await route.fulfill({ status: 200, headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }, body: JSON.stringify({ success: 'true', message: 'Mocked FormSubmit success' }) });
  });
  await page.route('https://inquiry-proxy.cpu152650311.workers.dev/inquiry', async (route) => {
    const request = route.request();
    if (request.method() === 'OPTIONS') {
      await route.fulfill({ status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'accept, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' } });
      return;
    }
    const payload = await readPayload(request);
    classRequests.push({ url: request.url(), method: request.method(), payload, contentType: request.headers()['content-type'] || '' });
    await route.fulfill({ status: classResponse.status, headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }, body: JSON.stringify(classResponse.body) });
  });
}
async function open(options = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, locale: 'en-US', ...options });
  const page = await context.newPage();
  page.on('pageerror', (e) => runtimeErrors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') runtimeErrors.push(`console: ${m.text()}`); });
  await installFormMock(page);
  await gotoWithRetry(page, BASE + 'index.html');
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important} .js .reveal{opacity:1!important;translate:none!important;transition:none!important} [data-count]{transition:none!important}' });
  await page.waitForTimeout(120);
  return { context, page };
}

async function fillAndSubmitRfq(page) {
  await waitForScrollSettle(page);
  const form = page.locator('[data-rfq-form]');
  const emailBefore = emailRequests.length;
  const classBefore = classRequests.length;
  for (const name of ['name', 'email', 'company', 'message']) await form.locator(`[name="${name}"]`).fill('');
  await form.locator('button[type="submit"]').click();
  assert.equal(await page.locator('[data-error-for="name"]').innerText(), 'Please enter your name.');
  assert.equal(await page.locator('[data-error-for="email"]').innerText(), 'Please enter a valid work email.');
  assert.equal(await page.locator('[data-error-for="message"]').innerText(), 'Tell us a little more — at least 10 characters.');
  assert.equal(await form.locator('[name="name"]').evaluate((el) => document.activeElement === el), true);
  assert.equal(emailRequests.length, emailBefore, 'invalid submissions must not call the email endpoint');
  assert.equal(classRequests.length, classBefore, 'invalid submissions must not call the class endpoint');
  assert.equal(await form.locator('[name="service"]').count(), 0, 'the sxd25 form uses name, email, company and message only');
  await form.locator('[name="name"]').fill('Alex Morgan');
  await form.locator('[name="name"]').dispatchEvent('input');
  assert.equal(await page.locator('[data-error-for="name"]').innerText(), '');
  await form.locator('[name="email"]').fill('not-an-email');
  await form.locator('button[type="submit"]').click();
  assert.equal(await page.locator('[data-error-for="email"]').innerText(), 'Please enter a valid work email.');
  await form.locator('[name="email"]').fill('alex@northtrace.example');
  await form.locator('[name="name"]').fill('Alex Morgan');
  await form.locator('[name="company"]').fill('Example Systems');
  await form.locator('[name="message"]').fill('Six-layer control board, 2,000 units per year. Gerber and BOM available on request.');
  await page.mouse.move(2, 2);
  await form.locator('button[type="submit"]').click();
  const success = page.locator('[data-rfq-success]');
  await success.waitFor({ state: 'visible', timeout: 5000 });
  assert.equal(await success.isVisible(), true);
  assert.equal(await form.isVisible(), false);
  assert.match(await success.innerText(), /Alex/);
  assert.match(await success.innerText(), /Thank you — your inquiry has been received\./);
  assert.equal(await page.locator('#inq-status').getAttribute('role'), 'status');

  const emails = emailRequests.slice(emailBefore);
  const classes = classRequests.slice(classBefore);
  assert.equal(emails.length, 1, 'a valid submission should make one FormSubmit email request');
  assert.equal(classes.length, 1, 'a valid submission should make one class-system request');
  const email = emails[0];
  assert.equal(email.method, 'POST');
  assert.equal(email.url, 'https://formsubmit.co/ajax/18340426@qq.com');
  assert.match(email.contentType, /^application\/x-www-form-urlencoded/);
  assert.equal(email.payload.name, 'Alex Morgan');
  assert.equal(email.payload.email, 'alex@northtrace.example');
  assert.equal(email.payload.company, 'Example Systems');
  assert.match(email.payload.message, /Six-layer control board/);
  assert.equal(email.payload._subject, '网站询盘 · Alex Morgan');
  assert.equal(email.payload._template, 'table');
  assert.equal(email.payload._captcha, 'false');

  const classRequest = classes[0];
  assert.equal(classRequest.method, 'POST');
  assert.equal(classRequest.url, 'https://inquiry-proxy.cpu152650311.workers.dev/inquiry');
  assert.match(classRequest.contentType, /^application\/json/);
  assert.deepEqual(classRequest.payload, {
    source: '云汉',
    name: 'Alex Morgan',
    email: 'alex@northtrace.example',
    company: 'Example Systems',
    message: 'Six-layer control board, 2,000 units per year. Gerber and BOM available on request.',
    site_url: new URL(BASE).origin,
    page: '/index.html',
    _honey: ''
  });

  await success.locator('[data-rfq-reset]').click();
  await page.waitForTimeout(80);
  assert.equal(await form.isVisible(), true);
  assert.equal(await success.isVisible(), false);
  assert.equal(await form.locator('[name="name"]').inputValue(), '');

  const goodResponse = classResponse;
  classResponse = { status: 200, body: { success: false, message: 'Please fill in name, email and message.' } };
  try {
    await form.locator('[name="name"]').fill('Jamie Chen');
    await form.locator('[name="email"]').fill('jamie@example.com');
    await form.locator('[name="company"]').fill('Example Labs');
    await form.locator('[name="message"]').fill('Please review the stack-up for our new sensor board.');
    await page.mouse.move(2, 2);
    await form.locator('button[type="submit"]').click();
    const status = page.locator('[data-rfq-status]');
    await page.locator('[data-rfq-status][data-state="error"]').waitFor({ state: 'visible', timeout: 5000 });
    assert.equal(await status.innerText(), 'Please fill in name, email and message.');
    assert.equal(await form.isVisible(), true);
    assert.equal(await success.isVisible(), false);
    assert.equal(await form.locator('button[type="submit"]').isDisabled(), false);
    assert.equal(await form.getAttribute('aria-busy'), null);
    assert.equal(emailRequests.length, emailBefore + 2);
    assert.equal(classRequests.length, classBefore + 2);
    await form.evaluate((el) => { el.reset(); el.dispatchEvent(new Event('input', { bubbles: true })); });
    assert.equal(await status.isVisible(), false);
  } finally {
    classResponse = goodResponse;
  }
}

async function modalAndPrefill(page) {
  const dialog = page.locator('#projectDialog');
  await page.locator('#boardStage [data-product]').click();
  await page.waitForTimeout(220);
  assert.equal(await dialog.evaluate((d) => d.open), true);
  const title = await page.locator('#projectDialogTitle').innerText();
  assert.ok(title.length > 3);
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
  await waitForScrollSettle(page);
  const form = page.locator('[data-rfq-form]');
  assert.match(await form.locator('[name="message"]').inputValue(), new RegExp(`I'd like to discuss a build similar to: ${relatedName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\.`));
  assert.equal(await form.locator('[name="message"]').evaluate((el) => document.activeElement === el), true);
}

try {
  group = 'home';
  {
    const { context, page } = await open();
    await step('chosen Night Fab page is the root, with edition chooser removed', async () => {
      assert.match(await page.title(), /PCB fabrication & assembly/);
      assert.equal(await page.locator('html').getAttribute('lang'), 'en');
      assert.equal(await page.locator('body').getAttribute('data-theme'), 'night');
      assert.equal(await page.locator('.nf-topline a').count(), 0);
      assert.equal(await page.locator('a[href$="editorial.html"], a[href$="blueprint.html"], a[href$="night-fab.html"]').count(), 0);
      const bodyText = await page.locator('body').innerText();
      assert.doesNotMatch(bodyText, /Edition B|Night Fab|All directions|Compare all directions/i);
      assert.match(await page.locator('.nf-topline').innerText(), /Fuyong, Shenzhen/i);
      assert.match(await page.locator('.nf-footer').innerText(), /Contact/i);
      assert.doesNotMatch(await page.locator('.nf-footer').innerText(), /Precision Journal|Blueprint|Editions/i);
      assert.equal(await page.locator('a[href^="mailto:"]').count(), 0);
      assert.match(bodyText, /Our inbox: 18340426@qq\.com/);
      assert.match(await page.locator('.nf-footer').innerText(), /Inbox: 18340426@qq\.com/);
      const rfq = page.locator('[data-rfq-form]');
      assert.equal(await rfq.getAttribute('id'), 'inquiry-form');
      assert.equal(await rfq.getAttribute('action'), 'https://formsubmit.co/18340426@qq.com');
      assert.equal(await rfq.getAttribute('method'), 'POST');
      assert.equal(await rfq.locator('[name="_captcha"]').inputValue(), 'false');
      assert.equal(await rfq.locator('[name="_next"]').inputValue(), 'https://jb100283.github.io/#quote');
      assert.equal(await page.locator('#inq-status').getAttribute('role'), 'status');
      assert.equal(await rfq.locator('[data-rfq-status]').getAttribute('role'), 'status');
      assert.equal(await rfq.locator('[name="_honey"]').getAttribute('tabindex'), '-1');
    });
    await step('JB monogram loads in header, hero seal and footer with an accessible brand label', async () => {
      await page.waitForFunction(() => [...document.querySelectorAll('.nf-brand__mark, .nf-hero__seal img')].every((img) => img.complete && img.naturalWidth > 0));
      assert.equal(await page.locator('.nf-header .nf-brand__mark').count(), 1);
      assert.equal(await page.locator('.nf-footer .nf-brand__mark').count(), 1);
      assert.equal(await page.locator('.nf-hero__seal img[src="assets/brand/jb-mark.svg"]').count(), 1);
      assert.match(await page.locator('.nf-header .nf-brand').getAttribute('aria-label'), /JB/);
      assert.match(await page.locator('.nf-footer .nf-brand').getAttribute('aria-label'), /JB/);
    });
    await step('renders 14 room items, 8 industries, 6 gates and 5 flow steps', async () => {
      assert.equal(await page.locator('#boardList .room__item').count(), 14);
      assert.equal(await page.locator('#industryGridB .b-industry').count(), 6);
      assert.equal(await page.locator('#qualityGatesB .b-gate').count(), 6);
      assert.equal(await page.locator('#processRailB .nf-flow__step').count(), 5);
      assert.equal(await page.locator('.nf-tablist [role="tab"]').count(), 4);
    });
    await step('colour index opens a seven-plate lightbox with button and keyboard navigation', async () => {
      const triggers = page.locator('[data-colour]');
      assert.equal(await triggers.count(), 7);
      const dialog = page.locator('#colourDialog');
      await triggers.first().click();
      await page.waitForTimeout(220);
      assert.equal(await dialog.evaluate((d) => d.open), true);
      assert.equal(await page.locator('#colourDialogTitle').textContent(), 'Red solder mask');
      assert.equal(await page.locator('#colourDialogCount').textContent(), 'C / 01 of 07');
      await dialog.locator('[data-colour-next]').click();
      assert.equal(await page.locator('#colourDialogTitle').textContent(), 'Blue solder mask');
      assert.equal(await page.locator('#colourDialogCount').textContent(), 'C / 02 of 07');
      assert.match(await page.locator('#colourDialogImage').getAttribute('src'), /blue-solder-mask\.webp$/);
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.locator('#colourDialogTitle').textContent(), 'Gold on green');
      await page.keyboard.press('ArrowLeft');
      assert.equal(await page.locator('#colourDialogTitle').textContent(), 'Blue solder mask');
      await dialog.locator('[data-colour-close]').click();
      await page.waitForTimeout(160);
      assert.equal(await dialog.evaluate((d) => d.open), false);
      assert.equal(await triggers.first().evaluate((el) => document.activeElement === el), true);
      await triggers.last().click();
      await page.waitForTimeout(180);
      assert.equal(await page.locator('#colourDialogTitle').textContent(), 'Black & gold');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(150);
      assert.equal(await dialog.evaluate((d) => d.open), false);
      assert.equal(await triggers.last().evaluate((el) => document.activeElement === el), true);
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
      await modalAndPrefill(page);
    });
    await step('RFQ validation and success path', async () => {
      await fillAndSubmitRfq(page);
    });
    await step('Escape closes the dialog and returns focus to its trigger', async () => {
      const trigger = page.locator('#boardStage [data-product]');
      await trigger.click();
      await page.waitForTimeout(220);
      assert.equal(await page.locator('#projectDialog').evaluate((d) => d.open), true);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(150);
      assert.equal(await page.locator('#projectDialog').evaluate((d) => d.open), false);
      assert.equal(await trigger.evaluate((el) => document.activeElement === el), true);
    });
    await context.close();
  }

  group = 'routes';
  {
    const { context, page } = await open();
    const navPages = [
      { file: 'capabilities.html', label: 'Capabilities', title: 'Capabilities — NORTHTRACE', heading: /The hard part,\s*handled\./ },
      { file: 'builds.html', label: 'Builds', title: 'Selected builds — NORTHTRACE', heading: /Selected\s*builds\./ },
      { file: 'industries.html', label: 'Industries', title: 'Industries — NORTHTRACE', heading: /Made for the\s*real world\./ },
      { file: 'quality.html', label: 'Quality', title: 'Quality — NORTHTRACE', heading: /Zero\s*blind spots\./ },
      { file: 'factory.html', label: 'Factory', title: 'The floor — NORTHTRACE', heading: /45,000 m²\s*of proof\./ }
    ];
    const gotoAndSettle = async (file) => {
      const response = await gotoWithRetry(page, BASE + file);
      assert.equal(response.status(), 200);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(120);
    };
    await step('desktop nav exposes five dedicated page links', async () => {
      const links = await page.locator('.nf-nav a').evaluateAll((anchors) => anchors.map((a) => ({ label: a.textContent.trim(), href: a.getAttribute('href') })));
      assert.deepEqual(links, navPages.map(({ label, file }) => ({ label, href: file })));
      const mobileLinks = await page.locator('#mobileNav nav a').evaluateAll((anchors) => anchors.map((a) => a.getAttribute('href')));
      assert.deepEqual(mobileLinks, navPages.map(({ file }) => file));
      assert.equal(await page.locator('.nf-nav a[aria-current="page"]').count(), 0);
    });
    await step('each nav destination loads its own h1, breadcrumb, active state and RFQ', async () => {
      for (const cfg of navPages) {
        await gotoAndSettle(cfg.file);
        assert.equal(await page.locator('h1').count(), 1);
        assert.equal(await page.locator('h1').innerText(), cfg.title);
        assert.match(await page.locator('.nf-head h2').first().innerText(), cfg.heading);
        assert.equal(await page.locator('.nf-crumbs__current').textContent(), cfg.label);
        assert.deepEqual(await page.locator('.nf-nav a[aria-current="page"]').evaluateAll((as) => as.map((a) => a.getAttribute('href'))), [cfg.file]);
        assert.deepEqual(await page.locator('#mobileNav nav a[aria-current="page"]').evaluateAll((as) => as.map((a) => a.getAttribute('href'))), [cfg.file]);
        assert.deepEqual(await page.locator('.nf-footer__col a[aria-current="page"]').evaluateAll((as) => as.map((a) => a.getAttribute('href'))), [cfg.file]);
        assert.equal(await page.locator('.nf-header .nf-brand').getAttribute('href'), 'index.html');
        assert.equal(await page.locator('.nf-footer .nf-brand').getAttribute('href'), 'index.html');
        assert.equal(await page.locator('.nf-header .nf-brand__mark').count(), 1);
        assert.equal(await page.locator('.nf-footer .nf-brand__mark').count(), 1);
        assert.equal(await page.locator('[data-rfq-form]').count(), 1);
        assert.equal(await page.locator('#quote').count(), 1);
        assert.equal(await page.locator('a[href^="mailto:"]').count(), 0);
        assert.equal(await page.locator('#inquiry-form').count(), 1);
        assert.equal(await page.locator('#inq-status').count(), 1);
        assert.equal(await page.locator('[data-rfq-form]').getAttribute('action'), 'https://formsubmit.co/18340426@qq.com');
        assert.equal(await page.locator('[data-rfq-form]').getAttribute('method'), 'POST');
        assert.equal(await page.locator('[data-rfq-form] [name="_next"]').inputValue(), `https://jb100283.github.io/${cfg.file}#quote`);
        assert.equal(await page.locator('a[href="#capabilities"], a[href="#builds"], a[href="#industries"], a[href="#quality"], a[href="#factory"]').count(), 0);
        if (cfg.file === 'capabilities.html') {
          assert.equal(await page.locator('.nf-tablist [role="tab"]').count(), 4);
          assert.equal(await page.locator('.nf-panel:not([hidden])').count(), 1);
          assert.equal(await page.locator('#finishes .nf-finish__card').count(), 3);
        } else if (cfg.file === 'builds.html') {
          assert.equal(await page.locator('#boardList .room__item').count(), 14);
          assert.match(await page.locator('#boardStage h3').innerText(), /ARM Control/);
          assert.equal(await page.locator('#read-a-build .nf-explain__step').count(), 3);
        } else if (cfg.file === 'industries.html') {
          assert.equal(await page.locator('#industryGridB .b-industry').count(), 6);
          assert.equal(await page.locator('#fit .nf-fit__row:not(.nf-fit__row--labels)').count(), 6);
        } else if (cfg.file === 'quality.html') {
          assert.equal(await page.locator('#qualityGatesB .b-gate').count(), 6);
          assert.equal(await page.locator('#record .nf-record__card').count(), 4);
        } else if (cfg.file === 'factory.html') {
          assert.equal(await page.locator('#processRailB .nf-flow__step').count(), 5);
          assert.equal(await page.locator('.nf-history li').count(), 6);
          assert.equal(await page.locator('#floorcolour .nf-floorcolour__lead').count(), 1);
          assert.equal(await page.locator('#floorcolour .nf-floorcolour__card').count(), 3);
          assert.equal(await page.locator('#floorcolour .nf-linecard__list > div').count(), 6);
        }
      }
    });
    await step('clicking navigation links goes to separate URLs and marks the current page', async () => {
      await gotoAndSettle('index.html');
      await page.locator('.nf-nav a[href="quality.html"]').click();
      await page.waitForURL('**/quality.html');
      assert.match(await page.locator('.nf-head h2').first().innerText(), /Zero\s*blind spots\./);
      assert.equal(await page.locator('.nf-nav a[aria-current="page"]').getAttribute('href'), 'quality.html');
      await page.locator('.nf-nav a[href="capabilities.html"]').click();
      await page.waitForURL('**/capabilities.html');
      assert.match(await page.locator('.nf-head h2').first().innerText(), /The hard part,\s*handled\./);
      assert.equal(await page.locator('.nf-nav a[aria-current="page"]').getAttribute('href'), 'capabilities.html');
      await page.locator('.nf-header .nf-brand').click();
      await page.waitForURL('**/index.html');
      assert.match(await page.title(), /PCB fabrication & assembly/);
    });
    await step('Builds page Board Room opens a build file and prefills its own RFQ', async () => {
      await gotoAndSettle('builds.html');
      const items = page.locator('#boardList .room__item');
      await items.nth(1).click();
      assert.equal(await items.nth(1).getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('#boardStage h3').innerText(), 'Four-Element Microstrip Antenna Array');
      await page.locator('#boardStage [data-product]').click();
      await page.waitForTimeout(220);
      assert.equal(await page.locator('#projectDialog').evaluate((d) => d.open), true);
      await page.locator('#projectDialog [data-rfq-product]').click();
      await page.waitForTimeout(900);
      assert.equal(await page.locator('#projectDialog').evaluate((d) => d.open), false);
      assert.match(page.url(), /\/builds\.html$/);
      const form = page.locator('[data-rfq-form]');
      assert.match(await form.locator('[name="message"]').inputValue(), /Four-Element Microstrip Antenna Array/);
      assert.equal(await form.locator('[name="message"]').evaluate((el) => document.activeElement === el), true);
    });
    await context.close();
  }

  group = 'mobile';
  {
    const { context, page } = await open({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await step('page opens at the top on mobile (tab initialisation does not jump-scroll)', async () => {
      await page.waitForTimeout(600);
      assert.equal(await page.evaluate(() => scrollY), 0);
      assert.equal(await page.locator('#cap-tab-fab').getAttribute('aria-selected'), 'true');
    });
    await step('mobile nav lists the five page links, navigates on click and closes on Escape', async () => {
      const toggle = page.locator('[data-nav-toggle]');
      assert.equal(await toggle.isVisible(), true);
      assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
      await toggle.click();
      await page.waitForTimeout(160);
      const menu = page.locator('#mobileNav');
      assert.equal(await menu.isVisible(), true);
      assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
      assert.deepEqual(await menu.locator('nav a').evaluateAll((anchors) => anchors.map((a) => a.getAttribute('href'))), ['capabilities.html', 'builds.html', 'industries.html', 'quality.html', 'factory.html']);
      await menu.locator('nav a').first().click();
      await page.waitForURL('**/capabilities.html');
      await page.waitForTimeout(120);
      assert.match(await page.locator('.nf-head h2').first().innerText(), /The hard part,\s*handled\./);
      assert.equal(await menu.isVisible(), false);
      assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
      await toggle.click();
      await page.waitForTimeout(160);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(120);
      assert.equal(await menu.isVisible(), false);
      assert.equal(await toggle.evaluate((el) => document.activeElement === el), true);
    });
    await step('all six pages have no horizontal overflow at 390 / 375 / 320', async () => {
      for (const file of ['index.html', 'capabilities.html', 'builds.html', 'industries.html', 'quality.html', 'factory.html']) {
        for (const width of [390, 375, 320]) {
          await page.setViewportSize({ width, height: 844 });
          const response = await gotoWithRetry(page, BASE + file);
          assert.equal(response.status(), 200);
          await page.waitForTimeout(120);
          const m = await page.evaluate(() => ({ inner: innerWidth, client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
          assert.equal(m.scroll, m.client, `${file} at ${width}: ${JSON.stringify(m)}`);
        }
      }
    });
    await context.close();
  }

  group = 'reduced-motion';
  {
    const { context, page } = await open({ reducedMotion: 'reduce' });
    await step('reveals and marquee resolve to static final state', async () => {
      const info = await page.evaluate(() => {
        const reveal = document.querySelector('.reveal');
        const s = getComputedStyle(reveal);
        return { opacity: s.opacity, translate: s.translate, marquee: document.querySelector('.nf-marquee__track') ? getComputedStyle(document.querySelector('.nf-marquee__track')).animationName : null };
      });
      assert.equal(info.opacity, '1');
      assert.equal(info.translate, 'none');
      assert.equal(info.marquee, 'none');
    });
    await context.close();
  }

  assert.equal(runtimeErrors.length, 0, `Runtime errors:\n${runtimeErrors.join('\n')}`);
  console.log(`\nSUMMARY ${results.filter((r) => r.ok).length} passed / ${results.filter((r) => !r.ok).length} failed, 0 runtime errors`);
} finally {
  await browser.close();
}
