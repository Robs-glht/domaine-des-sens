/* Intégration E-v2 multipage — contrat design/SPEC-E-V2.md.
   Serveur statique spawné par le test si absent (python3 -m http.server 4173 -d public).
   Sections isolées : un échec sur les pages de Kimi ou les assets de DeepSeek n'empêche pas
   de vérifier le périmètre Qwen (boutique, venir, cart). Tout est consigné dans le JSON.
   Captures : E_TEST_OUTPUT (défaut /tmp/dds-e-build). JAMAIS de déploiement. */
const { chromium } = require('playwright-core');
const axe = require('axe-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const ORIGIN = process.env.E_ORIGIN || 'http://127.0.0.1:4173';
const base = process.env.E_BASE_URL || `${ORIGIN}/e/?nointro`;
const chrome = process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const output = process.env.E_TEST_OUTPUT || '/tmp/dds-e-build';
const repoRoot = path.join(__dirname, '../..');
fs.mkdirSync(output, { recursive: true });
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function serverUp() {
  try { const r = await fetch(`${ORIGIN}/e/`, { method: 'HEAD' }); return r.ok; } catch { return false; }
}
async function ensureServer() {
  if (await serverUp()) return { spawned: null, already: true };
  const child = spawn('python3', ['-m', 'http.server', '4173', '-d', 'public'], { cwd: repoRoot, stdio: 'ignore' });
  for (let i = 0; i < 40; i++) { await wait(250); if (await serverUp()) return { spawned: child, already: false }; }
  child.kill();
  throw new Error('serveur de test injoignable sur 4173');
}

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

async function clippedControls(page, selector, horizontalOnly = false) {
  return page.evaluate(({ sel, hOnly }) => {
    return [...document.querySelectorAll(sel)]
      .filter(el => {
        const style = getComputedStyle(el), rect = el.getBoundingClientRect();
        return !el.closest('[inert]') && style.display !== 'none' && style.visibility !== 'hidden' && +style.opacity !== 0 && rect.width && rect.height;
      })
      .map(el => {
        const r = el.getBoundingClientRect();
        return { text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80), left: r.left, right: r.right, top: r.top, bottom: r.bottom };
      })
      /* pages à défilement : hors écran verticalement = normal ; seules les coupes horizontales comptent */
      .filter(r => hOnly ? (r.left < -1 || r.right > innerWidth + 1) : (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1));
  }, { sel: selector, hOnly: horizontalOnly });
}

/* Ouvre une page, attend le réseau, injecte axe, retourne les erreurs HTTP/console. */
async function openPage(context, url) {
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await wait(600);
  await page.addScriptTag({ content: axe.source });
  return { page, errors };
}

/* Fait défiler les pages éditoriales pour déclencher les révélations avant audit/capture. */
async function revealForCapture(page) {
  await page.evaluate(async () => {
    const root = document.scrollingElement, previous = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    const pause = () => new Promise(resolve => setTimeout(resolve, 120));
    const max = root.scrollHeight - innerHeight;
    for (let y = 0; y < max; y += Math.max(240, innerHeight * .75)) { scrollTo(0, y); await pause(); }
    scrollTo(0, max); await pause();
    scrollTo(0, 0); document.documentElement.style.scrollBehavior = previous;
  });
  await wait(1400);
}

/* Capture les clics mailto sans lancer de client mail externe. */
async function trapMailto(page) {
  await page.evaluate(() => {
    window.__mailtos = [];
    document.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href^="mailto:"]');
      if (a) { e.preventDefault(); window.__mailtos.push(a.href); }
    }, true);
  });
}

(async () => {
  const server = await ensureServer();
  const browser = await chromium.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox'] });
  const report = { base, testedAt: new Date().toISOString(), server: server.already ? 'existant' : 'spawné par le test', sections: [] };
  const run = async (name, fn) => {
    const checks = [];
    try { await fn(checks); report.sections.push({ name, status: 'pass', checks }); console.log(`PASS ${name}`); }
    catch (error) { report.sections.push({ name, status: 'fail', error: String(error && error.message || error), checks }); console.error(`FAIL ${name}: ${error && error.message || error}`); }
  };

  try {
    /* ---------- Accueil (Kimi) : parcours restauré, inchangé ---------- */
    await run('accueil-desktop', async checks => {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fr-FR' });
      try {
        const { page, errors } = await openPage(context, base);
        assert.equal(await page.locator('h1').count(), 1);
        assert.equal(await page.locator('body').evaluate(el => el.classList.contains('intro-on')), false);
        checks.push('document loads with one H1 and no blocking intro in test mode');

        /* Régression Julien : la première impulsion molette doit fonctionner. */
        await page.mouse.move(700, 420);
        await page.mouse.wheel(0, 400);
        await wait(3200);
        assert.equal(await page.locator('.scene.cur').getAttribute('aria-label'), 'Le domaine', 'wheel bas ouvre la scène suivante');
        assert.equal(await page.locator('body').evaluate(el => el.classList.contains('hint-used')), true, 'le hint disparaît après la première impulsion');
        await page.mouse.wheel(0, -400);
        await wait(3200);
        assert.equal(await page.locator('.scene.cur').getAttribute('aria-label'), 'Accueil', 'wheel haut revient à la scène précédente');
        checks.push('native wheel down/up navigates scenes and dismisses the scroll hint');

        await page.evaluate(() => document.activeElement?.blur());
        await page.keyboard.press('End');
        await wait(3200);
        assert.equal(await page.locator('.scene.cur').getAttribute('aria-label'), 'Venir au domaine', 'Fin rejoint la dernière scène');
        await page.keyboard.press('Home');
        await wait(3200);
        assert.equal(await page.locator('.scene.cur').getAttribute('aria-label'), 'Accueil', 'Home revient à la première scène');
        checks.push('Home/End keyboard navigation reaches first and last scenes');

        for (let i = 0; i < 6; i++) {
          await goScene(page, i);
          assert.equal(await page.locator('.scene.cur').getAttribute('aria-label'), ['Accueil', 'Le domaine', "L'histoire", 'Les cultures', "L'huile", 'Venir au domaine'][i]);
          await checkA11y(page, `desktop scene ${i}`);
          await page.screenshot({ path: path.join(output, `desktop-${i}.png`) });
        }
        checks.push('all six desktop scenes pass axe WCAG checks');

        await goScene(page, 4);
        await page.locator('.fmt[data-i="0"]').focus();
        await page.keyboard.press('ArrowRight');
        assert.equal(await page.locator('.fmt[aria-checked="true"]').getAttribute('data-i'), '1');
        assert.equal(await page.locator('.fmt[data-i="1"]').evaluate(el => el === document.activeElement), true);
        await page.keyboard.press('Space');
        await wait(700);
        assert.equal(await page.locator('.scene.cur').getAttribute('aria-label'), "L'huile");
        assert.equal(await page.locator('.fmt[aria-checked="true"]').getAttribute('data-i'), '1');
        checks.push('radio arrows and Space work without triggering scene navigation');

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
        await page.keyboard.press('Tab');
        const toastLink = page.locator('#toast a[href^="mailto:contact@ledomainedessens.fr"]');
        assert.equal(await toastLink.evaluate(el => el === document.activeElement), true, 'le lien mailto doit être atteignable au clavier');
        await wait(2500);
        assert.equal(await page.locator('#toast').evaluate(el => el.classList.contains('on') && !el.hidden), true, 'le toast reste visible tant que son lien a le focus');
        assert.equal(await toastLink.evaluate(el => el === document.activeElement), true, 'le focus ne doit pas retomber sur BODY');
        checks.push('checkout mailto keeps focus and remains visible beyond 2.2 seconds');
        await page.keyboard.press('Escape');
        await wait(800);
        assert.equal(await page.locator('#cart-drawer').getAttribute('aria-hidden'), 'true');
        assert.equal(await page.evaluate(() => document.activeElement.id), 'add');
        checks.push('cart totals, gift field, focus trap, checkout notice and Escape restoration work');

        await page.locator('.corners [data-open-cart]').click();
        await wait(800);
        await page.locator('#cart-drawer').hover();
        await page.mouse.wheel(0, 400);
        await wait(400);
        assert.equal(await page.locator('.scene.cur').getAttribute('aria-label'), "L'huile", 'le tiroir ouvert isole la molette');
        for (let i = 0; i < 12; i++) {
          await page.keyboard.press('Tab');
          assert.equal(await page.evaluate(() => !!document.activeElement.closest('#cart-drawer')), true);
        }
        await page.keyboard.press('Escape');
        checks.push('closed and open cart never leak keyboard focus to the background');

        /* Régression Sol : navigation clavier et visibilité réelle des étapes sorties. */
        for (const i of [2, 3, 5]) {
          await page.locator(`.chapters [data-go="${i}"]`).focus();
          await page.keyboard.press('Enter');
          await wait(3200);
        }
        assert.equal(await page.locator('.scene.cur').getAttribute('aria-label'), 'Venir au domaine');
        const renderedOutsideSteps = await page.evaluate(() => [...document.querySelectorAll('.scene:not(.cur) .step')].filter(el => {
          const s = getComputedStyle(el);
          return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity !== 0 && el.getClientRects().length;
        }).map(el => ({ scene: el.closest('.scene').getAttribute('aria-label'), html: el.outerHTML.slice(0, 100) })));
        assert.deepEqual(renderedOutsideSteps, [], 'aucune étape hors scène courante ne doit être rendue');
        await page.screenshot({ path: path.join(output, 'venir-apres-cultures.png') });
        checks.push('keyboard Histoire → Cultures → Venir leaves no rendered steps outside the current scene');

        await goScene(page, 0);
        const resources = await page.evaluate(() => performance.getEntriesByType('resource').map(r => ({ name: r.name, transferSize: r.transferSize, encodedBodySize: r.encodedBodySize })));
        report.resources = resources;
        assert.equal(resources.some(r => /fonts\.googleapis|fonts\.gstatic|cdn\.jsdelivr/.test(r.name)), false);
        assert.equal(resources.some(r => /\/img\/.+\.(?:jpg|png)/.test(r.name)), false);
        assert.deepEqual(errors, []);
        checks.push('all assets load without console/HTTP errors or third-party font/GSAP requests');
      } finally { await context.close(); }
    });

    /* ---------- Intro luxe : un geste ne doit jamais retenir ---------- */
    await run('intro-skip', async checks => {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fr-FR' });
      try {
        const page = await context.newPage();
        await page.goto(`${ORIGIN}/e/`, { waitUntil: 'domcontentloaded' });
        assert.equal(await page.locator('body').evaluate(el => el.classList.contains('intro-on')), true);
        const started = Date.now();
        await page.mouse.move(700, 420);
        await page.mouse.wheel(0, 400);
        await page.waitForFunction(() => !document.body.classList.contains('intro-on'), null, { timeout: 1500 });
        assert.equal(Date.now() - started < 1000, true, 'le wheel saute immédiatement l’intro');
        await page.waitForFunction(() => {
          const current = document.querySelectorAll('.scene.cur');
          return current.length === 1 && current[0].getAttribute('aria-label') === 'Le domaine';
        }, null, { timeout: 6000 });
        checks.push('wheel during the real intro skips it immediately and navigates to Le domaine');
      } finally { await context.close(); }
    });

    /* ---------- Trackpad réel, avec intro (régression Julien) ---------- */
    await run('trackpad-reel', async checks => {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fr-FR' });
      try {
        const { page, errors } = await openPage(context, `${ORIGIN}/e/`);
        await page.waitForFunction(() => !document.body.classList.contains('intro-on'), null, { timeout: 15000 });
        await page.mouse.move(700, 420);
        await page.evaluate(() => {
          window.__sceneEntries = [];
          new MutationObserver(mutations => {
            for (const mutation of mutations) {
              if (!mutation.target.classList.contains('scene') || !mutation.target.classList.contains('cur')) continue;
              if ((mutation.oldValue || '').split(/\s+/).includes('cur')) continue;
              const label = mutation.target.getAttribute('aria-label');
              if (label && window.__sceneEntries.at(-1) !== label) window.__sceneEntries.push(label);
            }
          }).observe(document.querySelector('#scenes'), { subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });
        });
        const waitScene = async label => {
          await page.waitForFunction(expected => {
            const current = document.querySelectorAll('.scene.cur');
            return current.length === 1 && current[0].getAttribute('aria-label') === expected;
          }, label, { timeout: 8000 });
          await wait(200);
        };
        const burst = async (values, gap = 10) => { for (const value of values) { await page.mouse.wheel(0, value); await wait(gap); } };

        /* 30 petits deltas puis inertie macOS plus longue que la transition. */
        await burst(Array(30).fill(5));
        await burst(Array.from({ length: 36 }, (_, i) => i < 8 ? 20 - i * 2 : 1), 90);
        await waitScene('Le domaine');
        assert.deepEqual(await page.evaluate(() => window.__sceneEntries), ['Le domaine'], 'la rafale initiale ne doit produire qu’une transition');
        checks.push('30 small deltas + long inertial tail produce exactly one scene change after the real intro');

        /* Nouvelle rafale immédiate : l’ancienne inertie ne doit plus repousser le verrou. */
        await burst(Array(30).fill(5));
        await waitScene("L'histoire");
        assert.deepEqual(await page.evaluate(() => window.__sceneEntries), ['Le domaine', "L'histoire"], 'une nouvelle rafale doit déclencher la scène suivante');
        checks.push('a fresh burst immediately after the tail navigates again');

        /* Geste lent : 8 × 5 franchissent le seuil cumulé et avancent la chronologie. */
        await burst(Array(8).fill(5), 30);
        await page.waitForFunction(() => document.querySelector('.s-hist .step.on .yr')?.textContent === '2020', null, { timeout: 6000 });
        assert.equal(await page.evaluate(() => window.__sceneEntries.length), 2, 'le geste lent avance une étape sans double transition de scène');
        assert.deepEqual(errors, []);
        checks.push('slow 5px deltas accumulate to advance the history step');
      } finally { await context.close(); }
    });

    /* ---------- Boutique (Qwen) ---------- */
    await run('boutique-desktop', async checks => {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fr-FR' });
      try {
        const { page, errors } = await openPage(context, `${ORIGIN}/e/boutique/`);
        assert.equal(await page.locator('h1').count(), 1);
        assert.equal(await page.locator('header [aria-current="page"]').getAttribute('href'), '/e/boutique/');
        await revealForCapture(page);
        await checkA11y(page, 'boutique desktop');
        await page.screenshot({ path: path.join(output, 'boutique-desktop.png'), fullPage: true });
        checks.push('boutique loads, one h1, nav active, axe clean');

        /* configurateur clavier : roving tabindex */
        await page.locator('.fmt[data-i="0"]').focus();
        await page.keyboard.press('ArrowRight');
        assert.equal(await page.locator('.fmt[aria-checked="true"]').getAttribute('data-i'), '1');
        assert.equal(await page.locator('.fmt[data-i="1"]').evaluate(el => el === document.activeElement), true);
        assert.equal(await page.locator('#pr').textContent(), '11 €');
        await page.keyboard.press('ArrowLeft');
        assert.equal(await page.locator('.fmt[aria-checked="true"]').getAttribute('data-i'), '0');
        checks.push('format radios: arrows move focus and selection, price follows');

        await page.locator('#qp').click();
        assert.equal(await page.locator('#q').textContent(), '2');
        await wait(650);
        assert.equal(await page.locator('#pr').textContent(), '40 €');
        await page.locator('#add').click();
        await wait(900);
        assert.equal(await page.locator('#count').textContent(), '2');
        assert.equal(await page.locator('#total').textContent(), '40 €');
        assert.equal(await page.locator('#cart-drawer').getAttribute('aria-hidden'), 'false');
        assert.equal(await page.evaluate(() => !!document.activeElement.closest('#cart-drawer')), true);
        checks.push('add to cart: count, total, drawer opens with focus inside');

        await page.locator('#gift').check();
        assert.equal(await page.locator('#gift-message').isVisible(), true);
        await checkA11y(page, 'boutique open cart with gift');
        await page.screenshot({ path: path.join(output, 'boutique-cart.png') });
        await page.locator('#checkout').click();
        await wait(150);
        assert.equal(await page.locator('#toast').evaluate(el => el.classList.contains('on')), true);
        assert.match(await page.locator('#toast').textContent(), /La commande en ligne arrive bientôt/);
        assert.equal(await page.locator('#toast a[href^="mailto:contact@ledomainedessens.fr"]').count(), 1);
        checks.push('checkout shows the non-connected toast with mailto link');

        await page.keyboard.press('Escape');
        await wait(800);
        assert.equal(await page.locator('#cart-drawer').getAttribute('aria-hidden'), 'true');
        assert.equal(await page.evaluate(() => document.activeElement.id), 'add');
        await page.locator('.corners [data-open-cart]').click();
        await wait(800);
        for (let i = 0; i < 12; i++) {
          await page.keyboard.press('Tab');
          assert.equal(await page.evaluate(() => !!document.activeElement.closest('#cart-drawer')), true);
        }
        checks.push('Escape restores focus; open drawer traps Tab');

        /* quantités dans le tiroir + ajout rapide depuis la grille */
        await page.locator('#lines [data-dec]').first().click();
        assert.equal(await page.locator('#count').textContent(), '1');
        assert.equal(await page.locator('#total').textContent(), '20 €');
        await page.locator('#lines [data-dec]').first().click();
        assert.equal(await page.locator('#count').textContent(), '0');
        assert.match(await page.locator('#lines').textContent(), /panier est vide/);
        await page.keyboard.press('Escape');
        await wait(800);
        await page.locator('[data-add="2"]').click();
        await wait(900);
        assert.equal(await page.locator('#count').textContent(), '1');
        assert.equal(await page.locator('#total').textContent(), '69 €');
        checks.push('drawer quantities remove lines; quick-add from the grid works');

        /* persistance entre pages */
        await page.keyboard.press('Escape');
        await wait(400);
        await page.reload({ waitUntil: 'networkidle' });
        assert.equal(await page.locator('#count').textContent(), '1');
        await page.goto(base, { waitUntil: 'networkidle' });
        assert.equal(await page.locator('#count').textContent(), '1', 'le panier suit la navigation boutique → accueil');
        await page.locator('.corners [data-open-cart]').click();
        assert.equal(await page.locator('#total').textContent(), '69 €');
        assert.deepEqual(errors, []);
        checks.push('cart persists across reload and boutique → accueil navigation; no console/HTTP errors');
      } finally { await context.close(); }
    });

    /* ---------- Venir (Qwen) ---------- */
    await run('venir-desktop', async checks => {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fr-FR' });
      try {
        const { page, errors } = await openPage(context, `${ORIGIN}/e/venir/`);
        assert.equal(await page.locator('h1').count(), 1);
        assert.match(await page.locator('h1').textContent(), /Eygalières/);
        assert.equal(await page.locator('header [aria-current="page"]').getAttribute('href'), '/e/venir/');
        assert.match(await page.locator('main').textContent(), /433 chemin de Tourredon/i);
        const maps = page.locator('a[href^="https://maps.google.com/"]');
        assert.equal(await maps.getAttribute('rel'), 'noopener');
        await revealForCapture(page);
        await checkA11y(page, 'venir desktop');
        await page.screenshot({ path: path.join(output, 'venir-desktop.png'), fullPage: true });
        checks.push('venir loads: h1 Eygalières, adresse, maps noopener, axe clean');

        /* formulaire vide : la validation native bloque l'envoi */
        await trapMailto(page);
        await page.locator('#contact-form button[type="submit"]').click();
        await wait(300);
        assert.equal(await page.evaluate(() => window.__mailtos.length), 0);
        assert.equal(await page.locator('#contact-form :invalid').count() > 0, true);
        checks.push('empty form is blocked by native validation');

        await page.locator('#contact-name').fill('Julien Test');
        await page.locator('#contact-email').fill('julien@example.com');
        await page.locator('#contact-message').fill('Bonjour, je souhaite visiter le domaine.');
        await page.locator('#contact-form button[type="submit"]').click();
        await wait(300);
        const mailtos = await page.evaluate(() => window.__mailtos);
        assert.equal(mailtos.length, 1);
        assert.ok(mailtos[0].startsWith('mailto:contact@ledomainedessens.fr?'), mailtos[0]);
        const url = new URL(mailtos[0]);
        assert.ok(url.searchParams.get('subject'));
        const body = url.searchParams.get('body');
        assert.match(body, /Julien Test/);
        assert.match(body, /julien@example\.com/);
        assert.match(body, /je souhaite visiter le domaine/);
        const fallback = await page.locator('#mailto-fallback').getAttribute('href');
        assert.ok(fallback.startsWith('mailto:contact@ledomainedessens.fr?'));
        checks.push('form opens a prefilled mailto (subject + body) and updates the direct link');
        assert.deepEqual(errors, []);
        checks.push('no console/HTTP errors');
      } finally { await context.close(); }
    });

    /* ---------- Sans JavaScript : aucun GET de données personnelles ---------- */
    await run('sans-js', async checks => {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
      try {
        const page = await context.newPage();
        await page.goto(`${ORIGIN}/e/venir/`);
        assert.equal(await page.locator('#contact-form').isVisible(), false, 'le formulaire doit être caché sans JS');
        const noScriptMail = page.locator('noscript a[href="mailto:contact@ledomainedessens.fr"]');
        assert.equal(await noScriptMail.count(), 1);
        assert.equal(await page.locator('#contact-form').getAttribute('novalidate'), null);
        await page.goto(base);
        const visibleSteps = await page.locator('.step').evaluateAll(els => els.filter(el => getComputedStyle(el).visibility === 'visible').length);
        assert.equal(visibleSteps, 9, 'sans JS, toutes les étapes restent lisibles en flux empilé');
        checks.push('Venir exposes only direct mailto without JS; home steps remain readable');
      } finally { await context.close(); }
    });

    /* ---------- Pages éditoriales (Kimi) ---------- */
    await run('pages-editoriales', async checks => {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fr-FR' });
      try {
        for (const slug of ['domaine', 'cultures', 'mentions-legales']) {
          const { page, errors } = await openPage(context, `${ORIGIN}/e/${slug}/`);
          assert.equal(await page.locator('h1').count(), 1, `${slug}: un seul h1`);
          assert.equal(await page.locator('header nav a, header a').count() >= 5, true, `${slug}: nav complète`);
          await revealForCapture(page);
          await checkA11y(page, slug);
          assert.deepEqual(errors, [], `${slug}: aucune erreur HTTP/console (assets 404 ?)`);
          await page.screenshot({ path: path.join(output, `${slug}-desktop.png`), fullPage: true });
          await page.locator('.corners [data-open-cart]').click();
          await page.locator('#checkout').click();
          await page.keyboard.press('Tab');
          const mailLink = page.locator('#toast a[href^="mailto:contact@ledomainedessens.fr"]');
          assert.equal(await mailLink.evaluate(el => el === document.activeElement), true, `${slug}: lien mailto accessible au clavier`);
          await wait(2400);
          assert.equal(await page.locator('#toast').evaluate(el => el.classList.contains('on') && !el.hidden), true, `${slug}: toast maintenu pendant le focus`);
          assert.equal(await mailLink.evaluate(el => el === document.activeElement), true);
          await page.keyboard.press('Escape');
          await page.close();
          checks.push(`${slug}: h1, nav, axe, zéro 404, focus mailto maintenu`);
        }
      } finally { await context.close(); }
    });

    /* ---------- Mobile 320 ---------- */
    await run('mobile-320', async checks => {
      const small = await browser.newContext({ viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true });
      try {
        /* accueil (Kimi) — parcours restauré */
        const { page: mobile } = await openPage(small, base);
        await mobile.screenshot({ path: path.join(output, 'mobile-320-home.png') });
        for (const [index, name] of [[4, 'shop'], [5, 'contact']]) {
          await goScene(mobile, index);
          assert.deepEqual(await clippedControls(mobile, '.scene.cur button, .scene.cur a, .corners button, .corners a, .pbar a'), [], `${name}: clipped controls at 320x568`);
          await checkA11y(mobile, `small mobile ${name}`);
          await mobile.screenshot({ path: path.join(output, `mobile-320-${name}.png`) });
        }
        const emailOverflow = await mobile.locator('.come-row a[href^="mailto:"]').evaluate(el => el.getBoundingClientRect().right > innerWidth + 1);
        assert.equal(emailOverflow, false);
        await mobile.close();
        checks.push('accueil: shop et contact utilisables à 320x568');

        /* toutes les pages intérieures : boutique/venir (Qwen), domaine/cultures/mentions (Kimi) */
        for (const slug of ['boutique', 'venir', 'domaine', 'cultures', 'mentions-legales']) {
          const { page } = await openPage(small, `${ORIGIN}/e/${slug}/`);
          await revealForCapture(page);
          const overflow = await page.evaluate(() => document.scrollingElement.scrollWidth > innerWidth + 1);
          assert.equal(overflow, false, `${slug}: débordement horizontal à 320 px`);
          assert.deepEqual(await clippedControls(page, 'main button, main a, header button, header a, footer a', true), [], `${slug}: contrôles rognés horizontalement`);
          await checkA11y(page, `mobile 320 ${slug}`);
          await page.screenshot({ path: path.join(output, `mobile-320-${slug}.png`), fullPage: true });
          /* tiroir utilisable au tactile */
          await page.locator('.corners [data-open-cart]').click();
          await wait(800);
          assert.equal(await page.locator('#cart-drawer').getAttribute('aria-hidden'), 'false');
          await checkA11y(page, `mobile 320 ${slug} cart open`);
          await page.screenshot({ path: path.join(output, `mobile-320-${slug}-cart.png`) });
          await page.close();
          checks.push(`${slug}: 320 px sans débordement, tiroir ouvert, axe clean`);
        }
      } finally { await small.close(); }
    });

    /* ---------- Reduced motion ---------- */
    await run('reduced-motion', async checks => {
      const reduced = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
      try {
        /* accueil (Kimi) — restauré */
        const { page: rp } = await openPage(reduced, base);
        assert.equal(await rp.locator('body').evaluate(el => el.classList.contains('flat')), true);
        await rp.evaluate(() => { window.__wheelPrevented = null; document.addEventListener('wheel', e => { window.__wheelPrevented = e.defaultPrevented; }, { passive: true }); });
        await rp.mouse.wheel(0, 400);
        await wait(400);
        assert.equal(await rp.evaluate(() => window.__wheelPrevented), false, 'reduced-motion laisse la molette native non interceptée');
        assert.equal(await rp.evaluate(() => scrollY > 0), true, 'reduced-motion conserve le défilement natif');
        const runningInfinite = await rp.evaluate(() => document.getAnimations().filter(a => a.playState === 'running' && a.effect?.getTiming?.().iterations === Infinity).length);
        assert.equal(runningInfinite, 0);
        await rp.screenshot({ path: path.join(output, 'reduced-motion.png') });
        await rp.close();
        checks.push('accueil: scènes empilées, aucune animation infinie');

        /* toutes les pages intérieures : reduced-motion et panier fonctionnel */
        for (const slug of ['boutique', 'venir', 'domaine', 'cultures', 'mentions-legales']) {
          const { page } = await openPage(reduced, `${ORIGIN}/e/${slug}/`);
          const state = await page.evaluate(() => ({
            infinite: document.getAnimations().filter(a => a.playState === 'running' && a.effect?.getTiming?.().iterations === Infinity).length,
            hiddenReveals: [...document.querySelectorAll('.rv')].filter(el => +getComputedStyle(el).opacity === 0).length,
            scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
          }));
          assert.equal(state.infinite, 0, `${slug}: animation infinie en reduced-motion`);
          assert.equal(state.hiddenReveals, 0, `${slug}: contenu caché en reduced-motion`);
          assert.notEqual(state.scrollBehavior, 'smooth', `${slug}: scroll smooth en reduced-motion`);
          /* le panier reste fonctionnel sans animation */
          await page.locator('.corners [data-open-cart]').click();
          await wait(150);
          assert.equal(await page.locator('#cart-drawer').getAttribute('aria-hidden'), 'false');
          await page.screenshot({ path: path.join(output, `reduced-motion-${slug}.png`) });
          await page.close();
          checks.push(`${slug}: reduced-motion lisible, panier fonctionnel`);
        }
      } finally { await reduced.close(); }
    });

    fs.writeFileSync(path.join(output, 'integration-report.json'), JSON.stringify(report, null, 2));
    const passed = report.sections.filter(s => s.status === 'pass').length;
    const failed = report.sections.filter(s => s.status === 'fail');
    console.log(`\n${passed}/${report.sections.length} sections passed. Artifacts: ${output}`);
    for (const f of failed) console.log(`  FAIL ${f.name}: ${f.error.split('\n')[0]}`);
    if (failed.length) process.exitCode = 1;
  } finally {
    await browser.close();
    if (server.spawned) server.spawned.kill();
  }
})().catch(error => { console.error(error); process.exit(1); });