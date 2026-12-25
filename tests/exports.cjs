// Usage: CHROME=1 node tests/exports.cjs report.html [official-gallery.html]
// Test only generated examples. The browser is offline throughout.
const assert = require('node:assert/strict'),
  { chromium } = require('playwright');
const { pathToFileURL } = require('node:url'),
  path = require('node:path'),
  os = require('node:os'),
  fs = require('node:fs/promises');
const file = (name) => pathToFileURL(path.resolve(name)).href;
async function run() {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'slides-test-'));
  const browser = await chromium.launch(process.env.CHROME ? { channel: 'chrome' } : {});
  try {
    const ctx = await browser.newContext({
      offline: true,
      acceptDownloads: true,
      viewport: { width: 1440, height: 900 },
    });
    ctx.setDefaultTimeout(12000);
    const errors = [];
    ctx.on('page', (p) => p.on('pageerror', (e) => errors.push(e.message.slice(0, 80))));
    ctx.on('request', (r) => {
      if (/^https?:/.test(r.url())) errors.push('Network request');
    });
    const p = await ctx.newPage();
    const open = async (url) => {
      const q = await ctx.newPage();
      await q.goto(url);
      await q.evaluate(() => document.fonts.ready);
      return q;
    };
    const save = async (id) => {
      const pending = p.waitForEvent('download');
      await p.locator('#' + id).click();
      const filePath = path.join(dir, id + '.html'),
        dl = await pending;
      await dl.saveAs(filePath);
      await dl.delete();
      return open(file(filePath));
    };
    await p.goto(file(process.argv[2]));
    await p.waitForSelector('html[data-ready=yes]');
    const total = await p.locator('.sheet').count();
    await p.selectOption('#style', 'F');
    await p.selectOption('#pal', { label: '深海金橘' });
    await p.locator('#lock').uncheck();
    const records = await p.evaluate(
      () => JSON.parse(document.querySelector('#payload').textContent).sections.flatMap((s) => s.rows).length,
    );
    await p.locator('#read').click();
    await p.locator('#search').fill('does-not-match-918288');
    await p.locator('#close').click();
    for (const id of ['save', 'export']) {
      const q = await save(id);
      await q.waitForSelector('html[data-ready=yes]');
      assert.equal(await q.locator('#style').inputValue(), 'F');
      assert.equal(await q.locator('#pal').inputValue(), '深海金橘');
      assert.equal(await q.locator('#style option').count(), id === 'save' ? 16 : 1);
      assert.equal(await q.locator('#pal option').count(), id === 'save' ? 96 : 1);
      assert.equal(await q.locator('#controls').isVisible(), id === 'save');
      if (id === 'save') assert.equal(await q.locator('#lock').isChecked(), false);
      assert.equal(await q.locator('.sheet').count(), total);
      const cover = await q.locator('.sheet.cover').innerText();
      assert(!cover.includes('粉纸剪报') && !cover.includes('深海金橘'));
      await q.keyboard.press('End');
      assert.equal(await q.locator('#jump').inputValue(), String(total - 1));
      await q.locator(id === 'save' ? '#read' : '#readOnly').click();
      assert.equal(await q.locator('#signals section').count(), records);
      assert.equal(await q.locator('#search').inputValue(), '');
      await q.locator('#search').fill('does-not-match-918288');
      await q.emulateMedia({ media: 'print' });
      assert.equal(await q.locator('#reader').isVisible(), false);
      assert.equal(await q.locator('.sheet:visible').count(), total);
      assert.equal(await q.locator('.sheet img:visible').count(), await q.locator('.sheet img').count());
      assert.equal(
        await q.locator('.sheet img').evaluateAll((ims) => ims.every((i) => i.complete && i.naturalWidth > 0)),
        true,
      );
      assert.equal(
        await q
          .locator('.sheet')
          .evaluateAll((items) => items.every((s) => s.scrollHeight <= s.clientHeight + 2)),
        true,
      );
      await q.close();
    }
    if (process.argv[3]) {
      const gallery = file(process.argv[3]);
      await p.goto(gallery);
      await p.click('[data-template="F"]');
      await p.waitForSelector('#modal[open]');
      assert.equal(await p.locator('[data-try]').count(), 3);
      await p.keyboard.press('Escape');
      await p.click('#free');
      await p.click('#palnav [data-mode="trio"]');
      const colors = ['#3347A4', '#FF83AC', '#FFD880'];
      for (const [i, hex] of colors.entries()) await p.fill('#hex' + i, hex);
      await p.click('#prefs');
      const prefs = path.join(dir, 'colors.json');
      const pending = p.waitForEvent('download');
      await p.click('#apply');
      await (await pending).saveAs(prefs);
      assert.deepEqual(JSON.parse(await fs.readFile(prefs, 'utf8')).pal.c, colors);
      // Import on a fresh gallery before clicking a template.
      await p.reload();
      await p.setInputFiles('#infile', prefs);
      await p.waitForSelector('#hex2');
      assert.equal(await p.locator('#modal').isVisible(), false);
      for (const [i, hex] of colors.entries()) assert.equal(await p.inputValue('#hex' + i), hex);
      await p.click('#compare');
      await p.click('[data-sibling="H"]');
      await p.click('#prefs');
      assert.ok((await p.inputValue('#preftext')).includes(colors.join(' / ')));
      await p.reload();
      for (const code of ['M', 'F', 'K']) {
        if (!(await p.locator('[data-template="' + code + '"]').count()))
          await p.locator('[data-group="-1"]').click();
        await p.locator('[data-template="' + code + '"]').click();
        if (await p.locator('dialog[open]').count()) await p.keyboard.press('Escape');
        const q = await save('exportShow');
        assert.equal(await q.locator('#mobileShow').isVisible(), false);
        await q.keyboard.press('End');
        await q.keyboard.press('ArrowLeft');
        for (const [width, height] of [
          [375, 667],
          [667, 375],
          [768, 1024],
          [1920, 1080],
          [1280, 720],
        ]) {
          await q.setViewportSize({ width, height });
          await q.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
          const [box, slide] = await Promise.all(
            ['.frame.isActive', '.frame.isActive .slide'].map((x) => q.locator(x).boundingBox()),
          );
          assert(Math.abs(box.width - slide.width) < 1);
          if (width <= 900) {
            assert.equal(await q.locator('.readingPage:visible').count(), 1);
            assert(
              await q
                .locator('.readingPage:visible p')
                .first()
                .evaluate((e) => parseFloat(getComputedStyle(e).fontSize) >= 16),
            );
            assert(await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
            await q.locator('#readNext').click();
            assert(await q.locator('#readNext').isDisabled());
            await q.locator('#readPrev').click();
          }
        }
        await q.emulateMedia({ media: 'print' });
        assert.equal(await q.locator('#mobileShow').isVisible(), false);
        await q.close();
        await p.keyboard.press('Escape');
      }
    }
    assert.deepEqual(errors, []);
    console.log(
      JSON.stringify({ pages: total, records, save: true, present: true, legacy: Boolean(process.argv[3]) }),
    );
  } finally {
    await browser.close();
    await fs.rm(dir, { recursive: true, force: true });
  }
}
run().catch((e) => {
  console.error(
    e.message.slice(0, 360),
    e.stack
      .split('\n')
      .filter((v) => v.includes('exports.cjs'))
      .join('')
      .slice(-100),
  );
  process.exitCode = 1;
});
