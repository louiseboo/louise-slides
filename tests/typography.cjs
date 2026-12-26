// Usage: CHROME=1 node tests/typography.cjs gallery.html units.html
// Use only the supplied product sample and tests/units.md.
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

async function check() {
  const browser = await chromium.launch(process.env.CHROME ? { channel: 'chrome' } : {});
  try {
    const p = await browser.newPage({ offline: true, viewport: { width: 1320, height: 880 } });
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    const settle = () => p.evaluate(async () => {
      await document.fonts.ready;
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    });
    const inspect = async (count, total = count) => {
      await settle();
      const result = await p.evaluate(() => window.louiseSlidesCheck());
      assert.deepEqual(result, { checked: count, total, fonts: [], issues: [] });
    };
    const runs = async gallery => {
      const problems = await p.evaluate(gallery => {
        const failed = [];
        const host = document.createElement('div');
        const make = gallery ? typeRun : fmt;
        for (const s of ['250 mL', '12.5 g', '180 °C', '480 ms', '+3.8 pp', '8,000–12,000 元',
                         '¥12,800.50', '15 分钟', 'P95', 'Q3', '128 GB', '2026-03-16', 'R&D', "O'Neil"]) {
          const input = '核对' + s + '完成。';
          host.innerHTML = make(input);
          if (host.textContent !== input || ![...host.children].some(el => el.textContent === s)) failed.push(input);
          const pair = SlideType.splitTitle(input);
          if (!pair.some(row => row.includes(s)) || /^[，。！？]/.test(pair[1])) failed.push(pair);
        }
        const unsafe = "样品 <img alt='test'> & 25%";
        host.innerHTML = make(unsafe);
        if (host.textContent !== unsafe || host.querySelector('img')) failed.push('escaped text');
        return failed;
      }, gallery);
      assert.deepEqual(problems, []);
    };

    await p.goto(pathToFileURL(process.argv[2]).href);
    await inspect(16);
    assert.equal(await p.locator('#tiles .slide.s0').count(), 16);
    assert.equal(await p.locator('#hTabs [aria-pressed=true]').getAttribute('data-homepage'), '0');
    await runs(true);
    await p.click('[data-template="F"]');
    await p.waitForSelector('#modal[open] [data-try]');
    assert.equal(await p.locator('#modal [data-try] .slide.s0').count(), 3);
    await p.keyboard.press('Escape');
    await inspect(8);
    const apply = async c => {
      await p.evaluate(c => choosePal({ c, mode: c.length === 3 ? 'trio' : 'pair', name: 'custom' }), c);
      await settle();
      return p.evaluate(() => {
        const art = document.querySelector('#big .torn');
        const food = document.querySelector('#big .obj');
        const ref = getComputedStyle(art).getPropertyValue('--stockink').trim();
        const filter = document.querySelector(ref.slice(4, -1));
        return { stock: filter?.querySelector('[result=stock]')?.getAttribute('values'),
          effect: getComputedStyle(art).filter, photo: [food.src, getComputedStyle(food).filter] };
      });
    };
    const pair = ['#3347A4', '#FF83AC'];
    const a = await apply(pair), b = await apply([...pair, '#FFD880']), c = await apply([...pair, '#9CD9CF']);
    assert.ok(!a.stock && b.stock && c.stock);
    assert.notEqual(a.effect, b.effect);
    assert.notEqual(b.stock, c.stock);
    assert.deepEqual(a.photo, b.photo);
    assert.deepEqual(b.photo, c.photo);
    assert.deepEqual(await apply(pair), a);

    await p.setViewportSize({ width: 390, height: 844 });
    await inspect(1, 8);
    await p.setViewportSize({ width: 1320, height: 880 });
    await p.goto(pathToFileURL(process.argv[3]).href);
    await p.click('#next');
    await runs(false);
    const values = ['250 mL', '12.5 g', '180 °C', '480 ms'];
    for (const width of [1320, 390]) {
      await p.setViewportSize({ width, height: 880 });
      for (const id of 'DBKTCRAMLNJGFHXV') {
        await p.selectOption('#style', id);
        await inspect(2);
        const actual = await p.evaluate(() =>
          [...document.querySelectorAll('.sheet.current tbody td:nth-child(2) b .num')].map(n => {
            const range = document.createRange();
            range.selectNodeContents(n);
            const rects = [...range.getClientRects()].filter(r => r.width);
            const size = parseFloat(getComputedStyle(n).fontSize);
            const cell = n.closest('td');
            if (!rects.length || rects.some(r => Math.abs(r.top - rects[0].top) > size * .6) ||
                cell.scrollWidth > cell.clientWidth + 2) return 'broken';
            return n.textContent;
          }));
        assert.deepEqual(actual, values, id + ' at ' + width);
      }
    }
    // A clipped dummy box must be reported, without copying its text into diagnostics.
    const blocked = await p.evaluate(() => {
      const box = document.createElement('div');
      box.innerHTML = '<div class="fit" style="white-space:nowrap;width:20px;overflow:hidden">deliberately overlong</div>';
      document.body.appendChild(box);
      const out = SlideType.inspect([box]);
      box.remove();
      return out.issues;
    });
    assert.deepEqual(blocked, [{ page: 1, type: 'overflow', element: 'fit' }]);
    assert.deepEqual(errors, []);
    console.log('16 standard covers, 3 palette previews, paper color, 128 unit cells, layout diagnostics OK');
  } finally {
    await browser.close();
  }
}
check().catch(e => { console.error(e); process.exitCode = 1; });
