'use strict';
// Inserted by scripts/typography.py in both self-contained renderers.
const SlideType = (() => {
  const quantity = "@@quantity@@";
  const latin = "@@latin@@";
  const runs = new RegExp('(' + quantity + ')|(' + latin + ')', 'gi');
  const han = /[\u3400-\u9fff]/;
  const noStart = /^[，。！？；：、％）】》」』,.!?;:)]/;
  const noEnd = /[（【《「『(]$/;

  function format(value, escape) {
    const text = String(value ?? '');
    const bilingual = han.test(text);
    let html = '', at = 0;
    for (const hit of text.matchAll(runs)) {
      if (!hit[1] && !bilingual) continue;
      const start = hit.index, end = start + hit[0].length;
      const role = hit[1] ? (bilingual ? 'num ls-mixed' : 'num') : 'ls-latin';
      const tag = hit[1] ? 'span' : 'bdi';
      // Spacing belongs to the layout. It must not change copied values.
      const left = han.test(text[start - 1] || '') ? ' ls-left' : '';
      const right = han.test(text[end] || '') && !han.test(hit[0].slice(-1)) ? ' ls-right' : '';
      html += escape(text.slice(at, start)) + '<' + tag + ' class="' + role + left + right + '">' +
        escape(hit[0]) + '</' + tag + '>';
      at = end;
    }
    return html + escape(text.slice(at));
  }

  // Absolute offsets use UTF-16 like match.index. Never split a surrogate pair.
  function boundary(text, index) {
    for (const match of text.matchAll(runs)) {
      if (match.index >= index) break;
      if (index < match.index + match[0].length) return match.index;
    }
    return index;
  }

  function splitTitle(value) {
    const text = String(value ?? ''), choices = [];
    const width = s => Array.from(s).reduce((w, ch) => w + (han.test(ch) ? 1 : /\s/.test(ch) ? .24 : .61), 0);
    let i = 0;
    for (const ch of text) {
      i += ch.length;
      if (i >= text.length || boundary(text, i) !== i) continue;
      const left = text.slice(0, i).trimEnd(), right = text.slice(i).trimStart();
      if (!left || !right || noStart.test(right) || noEnd.test(left)) continue;
      const natural = /[，。！？；：、,.!?;:]$/.test(left) || /\s/.test(text[i-1] + text[i]);
      choices.push([Math.abs(width(left) - width(right)) - (natural ? 1.15 : 0), left, right]);
    }
    choices.sort((a, b) => a[0] - b[0]);
    return choices.length ? choices[0].slice(1) : [text, ''];
  }

  // Return locations only. Never log the contents of a report.
  function inspect(pages, first = 0, total = pages.length) {
    const issues = [];
    let checked = 0;
    const fonts = Array.from(document.fonts).filter(f => f.status === 'error').map(f => f.family);
    for (const [i, page] of Array.from(pages).entries()) {
      if (!page.getBoundingClientRect().width) continue;
      checked++;
      const note = (type, el) => issues.push({ page: first + i + 1, type, element: el.classList[0] || el.localName });
      if (page.classList.contains('digest')) note('summary', page);
      for (const el of page.querySelectorAll('.fit,.flow,.lead h2,h1,.source-table td,.entry p,.notes p,figcaption')) {
        if (!el.clientWidth || !el.clientHeight) continue;
        const style = getComputedStyle(el);
        const vertical = style.writingMode.startsWith('vertical');
        const height = Number(el.dataset.h) || el.clientHeight;
        // A glyph's ink can extend beyond the line box in a fitted label.
        // Only compare the constrained axis and any explicit flow height.
        const wide = !vertical && el.scrollWidth > el.clientWidth + 3;
        const leading = el.matches('h1,h2') && style.overflowY === 'visible'
          ? Math.ceil(parseFloat(style.fontSize) * .2) : 3;
        const tall = (vertical || !el.matches('.fit,.flow') || el.dataset.h) && el.scrollHeight > height + leading;
        if (wide || tall) note('overflow', el);
      }
      for (const el of page.querySelectorAll('.num,.unit')) {
        if (el.getClientRects().length < 2) continue;
        const lines = [...el.getClientRects()].filter(r => r.width && r.height);
        if (lines.some(r => Math.abs(r.top - lines[0].top) > 2)) note('split-run', el);
      }
      for (const el of page.querySelectorAll('h1,.lead h2,.wrLead,.wdTitle')) {
        if (!el.clientWidth || !han.test(el.textContent)) continue;
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        const glyphs = [];
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          let offset = 0;
          for (const ch of n.data) {
            if (!/\s/.test(ch)) glyphs.push([n, offset, ch]);
            offset += ch.length;
          }
        }
        if (glyphs.length < 3) continue;
        const top = ([n, pos, ch]) => {
          const r = document.createRange();
          r.setStart(n, pos);
          r.setEnd(n, pos + ch.length);
          return r.getBoundingClientRect().top;
        };
        const tail = glyphs.slice(-2);
        // Range rectangles use screen pixels, including the gallery's thumbnail scale.
        const scale = page.getBoundingClientRect().width / page.offsetWidth;
        if (Math.abs(top(tail[0]) - top(tail[1])) > parseFloat(getComputedStyle(el).fontSize) * scale * .65)
          note('short-last-line', el);
      }
    }
    const result = { checked, total, fonts, issues };
    document.documentElement.dataset.layoutWarnings = String(issues.length + fonts.length);
    return result;
  }

  return { quantity, latin, runs, format, boundary, splitTitle, inspect };
})();
