// Usage: CHROME=1 node tests/report.cjs <a built, multi-style report.html>
const { chromium } = require('playwright'),
  { pathToFileURL } = require('node:url'),
  path = require('node:path'),
  assert = require('node:assert/strict');
const dimensions = [
  [1280, 720],
  [1920, 1080],
  [768, 1024],
  [375, 667],
  [667, 375],
  [1440, 900],
  [1366, 768],
  [1024, 650],
  [320, 568],
];
async function inspect() {
  const $ = (s) => document.querySelector(s),
    all = (s) => Array.from(document.querySelectorAll(s)),
    r = (e) => e.getBoundingClientRect(),
    q = [],
    m = [];
  const narrow = matchMedia(
    'screen and (max-width:980px),screen and (max-height:635px),screen and (max-aspect-ratio:11/10)',
  ).matches;
  const items = all('.sheet'),
    jump = $('#jump');
  if (items.length !== jump.options.length) q.push('page count');
  for (let i = 0; i < items.length; i++) {
    jump.value = String(i);
    jump.dispatchEvent(new Event('change'));
    const page = items[i],
      rect = r(page),
      notes = [];
    if (!page.classList.contains('current') || items.filter((x) => r(x).width).length !== 1)
      notes.push('visibility');
    if (document.documentElement.scrollWidth > innerWidth + 1) notes.push('document horizontally scrollable');
    if (!narrow && Math.abs(rect.width / rect.height - 16 / 9) > 0.002) notes.push('aspect');
    if (!narrow && (rect.bottom > innerHeight + 1 || document.documentElement.scrollHeight > innerHeight + 2))
      notes.push('desktop overflow');
    if (page.scrollWidth > page.clientWidth + 2 || page.scrollHeight > page.clientHeight + 2)
      notes.push('outside ' + [page.scrollWidth - page.clientWidth, page.scrollHeight - page.clientHeight]);
    let area = page.querySelector('.body'),
      lead = page.querySelector('.lead'),
      foot = r(page.querySelector('footer'));
    if (area) {
      let first = Array.from(area.children).find((x) => r(x).width);
      if (!first) notes.push('no body');
      else if (r(first).bottom > foot.top + 2 || r(first).top < r(lead).bottom - 2) notes.push('body overrun');
    }
    const words = [],
      walker = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
    let txt;
    while ((txt = walker.nextNode())) {
      if (!txt.textContent.trim() || txt.parentElement.closest('svg')) continue;
      let box = new Range();
      box.selectNodeContents(txt);
      for (let z of box.getClientRects()) if (z.height && z.width) words.push([z, txt]);
    }
    for (let [a, t] of words) {
      if (
        a.bottom > rect.bottom + 1 ||
        a.left < rect.left - 1 ||
        a.right > rect.right + 1 ||
        a.top < rect.top - 1
      )
        notes.push('outside text: ' + t.parentElement.tagName);
      for (const [b, u] of words) {
        if (t === u || a.left >= b.right - 3 || a.right <= b.left + 3) continue;
        if (Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > Math.min(a.height, b.height) * 0.47) {
          notes.push('overlap: ' + [t.parentElement.tagName, u.parentElement.tagName].join('/'));
          break;
        }
      }
    }
    if (narrow)
      for (const elem of page.querySelectorAll('.body p,.body td,.lead p,.coreTitle p')) {
        if (elem.getBoundingClientRect().width && parseFloat(getComputedStyle(elem).fontSize) < 15.95)
          notes.push('small copy');
      }
    if (page.matches('.digest,.packed')) m.push([i, page.className]);
    if (notes.length) q.push([i, page.dataset.layout, [...new Set(notes)].slice(0, 4)]);
  }
  return { count: items.length, q, m };
}
async function main() {
  const b = await chromium.launch(process.env.CHROME ? { channel: 'chrome' } : {});
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, offline: true });
    const errors = [],
      problems = [],
      compacts = [];
    let n = 0;
    p.on('pageerror', (e) => errors.push(e.message.slice(0, 98)));
    p.on('request', (r) => {
      if (/^https?:/.test(r.url())) errors.push('external request');
    });
    await p.goto(pathToFileURL(path.resolve(process.argv[2])).href);
    await p.waitForSelector('html[data-ready=yes]');
    const ids = await p.locator('#style option').evaluateAll((els) => els.map((e) => e.value));
    assert.equal(ids.length, 16);
    const options = await p.locator('#pal option').evaluateAll((els) => els.map((e) => e.value));
    const custom = options.filter((v) => /^自选(同色渐变|撞色|三色组合)$/.test(v));
    assert.equal(new Set(options).size, options.length);
    assert.equal(options.length - custom.length, 96);
    assert.ok(custom.length <= 1);
    if (custom.length) {
      assert.equal(await p.inputValue('#pal'), custom[0]);
      assert.ok(await p.locator('#lock').isChecked());
    }
    const one = process.env.SINGLE;
    await p.keyboard.press('ArrowRight');
    assert.equal(await p.locator('#jump').inputValue(), '1');
    await p.keyboard.press('Home');
    for (let [width, height] of dimensions) {
      await p.setViewportSize({ width, height });
      for (let k of one ? [one] : ids) {
        await p.evaluate(async (k) => {
          const m = document.querySelector('#style');
          m.value = k;
          m.dispatchEvent(new Event('change'));
          void document.body.offsetHeight;
          await document.fonts.ready;
          await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
          await Promise.all([...document.querySelectorAll('#stage img')].map((x) => x.decode()));
        }, k);
        const result = await p.evaluate(inspect);
        n += result.count;
        for (let q of result.q) problems.push([width, k, ...q]);
        if (result.m.length) compacts.push([width, k, result.m]);
      }
    }
    await p.setViewportSize({ width: 1280, height: 720 });
    await p.locator('#read').click();
    await p.locator('#search').fill('no-result-123abc');
    assert.equal(await p.locator('#signals section').count(), 0);
    assert(await p.locator('.empty').isVisible());
    await p.locator('#reset').click();
    assert((await p.locator('#signals section').count()) > 0);
    await p.keyboard.press('Escape');
    await p.evaluate(() => document.activeElement.blur());
    const palettes = await p.evaluate(() => {
      const menu = document.querySelector('#pal');
      const payload = JSON.parse(document.querySelector('#payload').textContent);
      for (const v of payload.palettes) {
        menu.value = v.name;
        menu.dispatchEvent(new Event('change'));
        if (
          getComputedStyle(document.documentElement).getPropertyValue('--primary').trim().toLowerCase() !==
          v.c[0].toLowerCase()
        )
          return false;
      }
      return true;
    });
    assert(palettes);
    console.log(
      JSON.stringify({
        n,
        failures: problems.length,
        problems: problems.slice(0, 16),
        compacts: compacts.length,
        examples: compacts.slice(0, 2),
        errors: errors.slice(0, 4),
      }),
    );
    assert.equal(problems.length, 0);
    assert.equal(errors.length, 0);
  } finally {
    await b.close();
  }
}
main().catch((e) => {
  console.error(e.message.slice(0, 260));
  process.exitCode = 1;
});
