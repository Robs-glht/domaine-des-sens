const { chromium } = require('playwright-core');
const axe = require('axe-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const base = process.env.E_BASE_URL || 'http://127.0.0.1:4173/e/?nointro';
const chrome = process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const output = process.env.E_TEST_OUTPUT || '/tmp/dds-e-final';
fs.mkdirSync(output, { recursive: true });
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function goScene(page, index) {
  await page.locator(`.chapters [data-go="${index}"]`).evaluate(el => el.click());
  await wait(2800);
}

async function checkA11y(page, label) {
  const violations = await page.evaluate(async () => {
    const result = await axe.run(document, { resultTypes: ['violations'] });
    return result.violations.map(v => ({ id: v.id, impact: v.impact, targets: v.nodes.map(n => n.target), summaries: v.nodes.map(n => n.failureSummary) }));
  });
  assert.deepEqual(violations, [], `${label}: accessibility violations`);
}

async function clippedControls(page) {
  return page.evaluate(() => {
    return [...document.querySelectorAll('.scene.cur button, .scene.cur a, .corners button, .pbar a')]
      .filter(el => {
        const style = getComputedStyle(el), rect = el.getBoundingClientRect();
        return !el.closest('[inert]') && style.display !== 'none' && style.visibility !== 'hidden' && +style.opacity !== 0 && rect.width && rect.height;
      })
      .map(el => {
        const r = el.getBoundingClientRect();
        return { text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80), left: r.left, right: r.right, top: r.top, bottom: r.bottom };
      })
      .filter(r => r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1);
  });
}

(async () => {
  const browser = await chromium.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox'] });
  const report = { base, testedAt: new Date().toISOString(), checks: [], resources: [] };
  const pass = name => { report.checks.push(name); console.log(`PASS ${name}`); };

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fr-FR' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
    await page.goto(base, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await wait(800);
    await page.addScriptTag({ content: axe.source });
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(await page.locator('body').evaluate(el => el.classList.contains('intro-on')), false);
    pass('document loads with one H1 and no blocking intro in test mode');

    for (let i = 0; i < 6; i++) {
      await goScene(page, i);
      assert.equal(await page.locator('.scene.cur').getAttribute('aria-label'), ['Accueil', 'Le domaine', "L'histoire", 'Les cultures', "L'huile", 'Venir au domaine'][i]);
      await checkA11y(page, `desktop scene ${i}`);
      await page.screenshot({ path: path.join(output, `desktop-${i}.png`) });
    }
    pass('all six desktop scenes pass axe WCAG checks');

    await goScene(page, 4);
    await page.locator('.fmt[data-i="0"]').focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.locator('.fmt[aria-checked="true"]').getAttribute('data-i'), '1');
    assert.equal(await page.locator('.fmt[data-i="1"]').evaluate(el => el === document.activeElement), true);
    await page.keyboard.press('Space');
    await wait(700);
    assert.equal(await page.locator('.scene.cur').getAttribute('aria-label'), "L'huile");
    assert.equal(await page.locator('.fmt[aria-checked="true"]').getAttribute('data-i'), '1');
    pass('radio arrows and Space work without triggering scene navigation');

    await page.locator('#qp').click();
    await wait(650);
    assert.equal(await page.locator('#pr').textContent(), '22 €');
    await page.locator('#add').click();
    await wait(2200);
    assert.equal(await page.locator('#count').textContent(), '2');
    assert.equal(await page.locator('#total').textContent(), '22 €');
    assert.equal(await page.locator('#cart-drawer').getAttribute('aria-hidden'), 'false');
    assert.equal(await page.evaluate(() => !!document.activeElement.closest('#cart-drawer')), true);
    await page.locator('#gift').check();
    await checkA11y(page, 'open cart with gift message');
    await page.screenshot({ path: path.join(output, 'desktop-cart.png') });
    await page.locator('#checkout').click();
    await wait(100);
    assert.equal(await page.locator('#toast').evaluate(el => el.classList.contains('on')), true);
    await page.keyboard.press('Escape');
    await wait(800);
    assert.equal(await page.locator('#cart-drawer').getAttribute('aria-hidden'), 'true');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'add');
    pass('cart totals, gift field, focus trap, checkout notice and Escape restoration work');

    await page.locator('[data-open-cart]').click();
    await wait(800);
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => !!document.activeElement.closest('#cart-drawer')), true);
    }
    await page.keyboard.press('Escape');
    pass('closed and open cart never leak keyboard focus to the background');

    await goScene(page, 0);
    const resources = await page.evaluate(() => performance.getEntriesByType('resource').map(r => ({ name: r.name, transferSize: r.transferSize, encodedBodySize: r.encodedBodySize })));
    report.resources = resources;
    assert.equal(resources.some(r => /fonts\.googleapis|fonts\.gstatic|cdn\.jsdelivr/.test(r.name)), false);
    assert.equal(resources.some(r => /\/img\/.+\.(?:jpg|png)/.test(r.name)), false);
    assert.deepEqual(errors, []);
    pass('all assets load without console/HTTP errors or third-party font/GSAP requests');
    await context.close();

    const small = await browser.newContext({ viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true });
    const mobile = await small.newPage();
    await mobile.goto(base, { waitUntil: 'networkidle' });
    await wait(800);
    await mobile.addScriptTag({ content: axe.source });
    for (const [index, name] of [[4, 'shop'], [5, 'contact']]) {
      await goScene(mobile, index);
      assert.deepEqual(await clippedControls(mobile), [], `${name}: clipped controls at 320x568`);
      await checkA11y(mobile, `small mobile ${name}`);
      await mobile.screenshot({ path: path.join(output, `mobile-320-${name}.png`) });
    }
    const emailOverflow = await mobile.locator('.come-row a[href^="mailto:"]').evaluate(el => el.getBoundingClientRect().right > innerWidth + 1);
    assert.equal(emailOverflow, false);
    pass('shop and contact remain usable at 320x568 without clipped controls or email overflow');
    await small.close();

    const reduced = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const rp = await reduced.newPage();
    await rp.goto(base, { waitUntil: 'networkidle' });
    await wait(800);
    assert.equal(await rp.locator('body').evaluate(el => el.classList.contains('flat')), true);
    const runningInfinite = await rp.evaluate(() => document.getAnimations().filter(a => a.playState === 'running' && a.effect?.getTiming?.().iterations === Infinity).length);
    assert.equal(runningInfinite, 0);
    await rp.screenshot({ path: path.join(output, 'reduced-motion.png') });
    pass('reduced-motion mode stacks scenes and stops infinite decorative animations');
    await reduced.close();

    fs.writeFileSync(path.join(output, 'integration-report.json'), JSON.stringify(report, null, 2));
    console.log(`\n${report.checks.length} integration checks passed. Artifacts: ${output}`);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
