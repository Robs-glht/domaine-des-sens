const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../../public/e/index.html'), 'utf8');

test('version E has document metadata, one H1 and a local favicon', () => {
  assert.match(html, /<meta name="description" content="[^"]+">/);
  assert.match(html, /<link rel="icon" href="\/e\/favicon\.svg"/);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
  assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
});

test('version E uses self-hosted fonts, GSAP and WebP assets', () => {
  assert.doesNotMatch(html, /fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net/);
  assert.match(html, /\/e\/vendor\/gsap\.min\.js/);
  assert.match(html, /\/e\/fonts\/cormorant-garamond-latin\.woff2/);
  assert.match(html, /\/e\/fonts\/manrope-latin\.woff2/);
  assert.match(html, /id="homeImg"[^>]+fetchpriority="high"/);
  assert.doesNotMatch(html, /src="\/img\/[^"]+\.(?:jpg|png)"/);
});

test('the cart is an accessible, initially inert dialog', () => {
  assert.match(html, /<aside[^>]+id="cart-drawer"[^>]+role="dialog"[^>]+aria-modal="true"[^>]+aria-hidden="true"[^>]+inert/);
  assert.match(html, /aria-controls="cart-drawer"/);
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, /<label[^>]+for="gift-message"[^>]*>/);
});

test('format radios implement roving tabindex and the quantity is announced', () => {
  const radios = [...html.matchAll(/<button class="fmt"[^>]+role="radio"[^>]*>/g)].map(m => m[0]);
  assert.equal(radios.length, 3);
  assert.equal(radios.filter(r => /tabindex="0"/.test(r)).length, 1);
  assert.equal(radios.filter(r => /tabindex="-1"/.test(r)).length, 2);
  assert.match(html, /id="q" aria-live="polite"/);
});

test('reduced motion uses instant navigation and disables decorative breathing', () => {
  assert.match(html, /behavior:\s*reduce\s*\?\s*'auto'\s*:\s*'smooth'/);
  assert.match(html, /if\s*\(!reduce\)\s*L\.breathe\(\)/);
  assert.match(html, /@media \(prefers-reduced-motion:reduce\)/);
});
