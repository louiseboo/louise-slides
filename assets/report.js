'use strict';
const el = (s) => document.querySelector(s),
  els = (s) => Array.from(document.querySelectorAll(s)),
  root = document.documentElement;
const doc = JSON.parse(el('#payload').textContent),
  { catalog, palettes, sections } = doc,
  english = doc.lang === 'en',
  tr = (zh, en) => (english ? en : zh);
const stage = el('#stage'),
  styleMenu = el('#style'),
  colorMenu = el('#pal'),
  lock = el('#lock');
const safe = (s) =>
  String(s ?? '').replace(
    /[<>&"']/g,
    (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' })[c],
  );
const token =
  /((?:NT\$|US\$|CNY\s?|USD\s?|[¥$￥£€≥≤+-]\s?)?\d+(?:[.,:–\-\/]\d+)*(?:\s?(?:万[元件]|家店|百分[点比]|分钟|公斤|小时|[个周日天家元万件份条年月秒页人倍次单分店张瓶场杯包%‰％℃]|ms\b|px\b|GB\b|kg\b|pp\b|km\b))?)/gi;
const fmt = (s) =>
  String(s ?? '')
    .split(token)
    .map((part, i) => (i % 2 ? '<span class="num">' + safe(part) + '</span>' : safe(part)))
    .join('');
const join = (items, sep = ' · ') => items.filter((x) => x !== '' && x !== undefined && x !== null).join(sep);
const measure = (s) => Array.from(String(s || '')).reduce((n, x) => n + (x.charCodeAt(0) < 128 ? 0.55 : 1), 0);
function short(s, n = 28) {
  const str = String(s ?? '');
  if (measure(str) <= n) return str;
  let val = '',
    width = 0;
  for (const word of str.split(token)) {
    if (width + measure(word) <= n) {
      val += word;
      width += measure(word);
      continue;
    }
    if (!/^\s*[+\-¥$≥≤]?\s*\d/.test(word))
      for (const letter of word) {
        width += measure(letter);
        if (width > n) break;
        val += letter;
      }
    break;
  }
  return (val.trim() || tr('详见阅读', 'See reader')) + '…';
}
const qty = (v) => (typeof v === 'number' ? v.toLocaleString('en-US', { maximumFractionDigits: 15 }) : '—');
const code2 = (n) => String(n).padStart(2, '0');
const names = {
  facts: ['要点', 'Notes'],
  decision: ['决策', 'Decisions'],
  evidence: ['观察与依据', 'Evidence'],
  experiment: ['试验', 'Experiment'],
  field: ['现场', 'Field notes'],
  cost: ['费用', 'Costs'],
  comparison: ['对照', 'Comparison'],
  trend: ['趋势', 'Trend'],
  schedule: ['排期', 'Schedule'],
  duration: ['时长', 'Duration'],
  sequence: ['步骤', 'Steps'],
  dependency: ['依赖关系', 'Dependencies'],
  table: ['明细', 'Details'],
};
const attrs = {
  name: ['对象', 'Item'],
  text: ['内容', 'Text'],
  display: ['要点', 'Summary'],
  question: ['问题', 'Question'],
  action: ['行动', 'Action'],
  criterion: ['判断条件', 'Criterion'],
  hypothesis: ['假设', 'Hypothesis'],
  measure: ['验证方式', 'Measure'],
  target: ['目标', 'Target'],
  fact: ['观察', 'Observation'],
  implication: ['启发', 'Implication'],
  caption: ['说明', 'Caption'],
  metric: ['指标', 'Metric'],
  period: ['周期', 'Period'],
  value: ['数值', 'Value'],
  unit: ['单位', 'Unit'],
  basis: ['口径', 'Basis'],
  min: ['下限', 'Lower bound'],
  max: ['上限', 'Upper bound'],
  currency: ['币种', 'Currency'],
  start: ['起日', 'Start'],
  end: ['止日', 'End'],
  duration: ['时长', 'Duration'],
  requires: ['前置依赖', 'Prerequisites'],
  order: ['步骤', 'Step'],
  sub: ['补充', 'Context'],
  status: ['状态', 'Status'],
  owner: ['负责人', 'Owner'],
  detail: ['说明', 'Detail'],
  source: ['来源', 'Source'],
  group: ['分组', 'Group'],
  cadence_days: ['间隔天数', 'Interval in days'],
  notes: ['原文与备注', 'Notes'],
};
const titleOf = (s) => s.title || tr(...names[s.intent]);
const rowTitle = (r) => r.name || r.period || r.metric || r.question || '';
const sectionById = new Map(sections.map((s) => [s.id, s]));
const records = sections.flatMap((s, si) =>
  s.rows.map((r, ri) => ({ s, r, si, ri, ref: 'row-' + si + '-' + ri })),
);
const byRow = new Map(records.map((o) => [o.r, o])),
  indexOfRow = (r) => byRow.get(r).ri;
const captions = sections.map((s) => s.label || s.title || tr(...names[s.intent])).filter(Boolean);
const state = { code: doc.startStyle || Object.keys(catalog)[0], page: 0, sequence: [] };
const value = (r, k, s) => {
  if (k === 'requires')
    return r[k].length
      ? r[k].map((id) => s.rows.find((row) => row.id === id)?.name || id).join(' / ')
      : tr('无', 'None');
  if (k === 'value' && r[k] === null) return tr('未提供', 'Missing');
  return typeof r[k] === 'number' ? qty(r[k]) : r[k];
};
function pairs(r, s) {
  if (s.columns) return s.columns.map((c, i) => [c, r.cells[i] || '—']);
  return Object.keys(attrs)
    .filter((k) => r[k] !== undefined)
    .map((k) => [tr(...attrs[k]), value(r, k, s)]);
}
const source = (r) =>
  r?.url
    ? '<a href="' +
      safe(r.url) +
      '" rel="noopener noreferrer" target="_blank">' +
      tr('查看出处', 'Open source') +
      ' ↗</a>'
    : '';
const info = (r) =>
  '<button class="see" data-ref="' +
  byRow.get(r).ref +
  '" aria-label="' +
  tr('展开资料', 'Read details') +
  '">↗</button>';
const more = (r) => (r.url || r.notes || r.source || r.asset ? info(r) : '');
const meta = (r) =>
  '<div class="meta"><b>' +
  code2(indexOfRow(r) + 1) +
  '</b><span>' +
  fmt(short(rowTitle(r), 13)) +
  '</span></div>';
function summary(r, s) {
  if (r.text) return r.text;
  const ignore = new Set(['name', 'notes', 'source', 'group', 'asset', 'asset_type', 'id']);
  if (s.columns)
    return pairs(r, s)
      .map((p) => p.join('　'))
      .join(' · ');
  return (
    join(
      Object.keys(attrs)
        .filter((k) => !ignore.has(k) && r[k] !== undefined && (k !== 'period' || r.name))
        .map((k) => tr(...attrs[k]) + ' ' + value(r, k, s)),
    ) ||
    r.notes ||
    r.source ||
    r.period ||
    ''
  );
}
function bodyRows(s, rows) {
  return (
    '<div class="entries size' +
    rows.length +
    '">' +
    rows
      .map((r) => {
        const name = s.columns ? '' : rowTitle(r),
          val = summary(r, s);
        return (
          '<section class="entry"><div class="entryTitle"><b>' +
          code2(indexOfRow(r) + 1) +
          '</b>' +
          (name ? '<h3>' + fmt(short(name, 24)) + '</h3>' : '') +
          '</div><p>' +
          fmt(short(val, rows.length > 3 ? 62 : rows.length === 3 ? 84 : rows.length === 2 ? 132 : 286)) +
          '</p>' +
          info(r) +
          '</section>'
        );
      })
      .join('') +
    '</div>'
  );
}
function decisions(s, rows, kind) {
  const criteria = (r) =>
    '<b class="criterion">' +
    fmt(short(r.criterion, 39)) +
    '</b>' +
    (r.detail ? '<span class="more">' + fmt(short(r.detail, 30)) + '</span>' : '') +
    more(r);
  const action = (r) => fmt(short(r.action, 52));
  if (kind === 'decision-table')
    return (
      '<table class="proposals"><colgroup><col style="width:22%"><col style="width:38%"><col style="width:40%"></colgroup><thead><tr><th>' +
      tr('提议', 'Proposal') +
      '</th><th>' +
      tr('准备怎么做', 'Action') +
      '</th><th>' +
      tr('判断条件', 'Decision criteria') +
      '</th></tr></thead><tbody>' +
      rows
        .map(
          (r) =>
            '<tr><th scope="row">' +
            meta(r) +
            '</th><td>' +
            action(r) +
            '</td><td>' +
            criteria(r) +
            '</td></tr>',
        )
        .join('') +
      '</tbody></table>'
    );
  if (kind === 'decision-panels')
    return (
      '<div class="panels" style="--cols:' +
      rows.length +
      '">' +
      rows
        .map(
          (r) =>
            '<section>' +
            meta(r) +
            (r.question ? '<h3>' + fmt(short(r.question, 22)) + '</h3>' : '') +
            '<p>' +
            action(r) +
            '</p><div class="bottom">' +
            criteria(r) +
            '</div></section>',
        )
        .join('') +
      '</div>'
    );
  const groups = [...new Set(rows.map((r) => r.group))];
  let cards =
    groups.length < rows.length && groups.every(Boolean)
      ? groups.map((g) => [
          rows.filter((r) => r.group === g).length,
          g,
          rows
            .filter((r) => r.group === g)
            .map((r) => r.name)
            .join(tr('、', ', ')),
        ])
      : [
          [
            rows.length,
            s.label || tr('待讨论的提议', 'To consider'),
            rows
              .map((r) => r.name || r.question)
              .filter(Boolean)
              .join(tr('、', ', ')),
          ],
        ];
  return (
    '<div class="spread"><aside>' +
    cards
      .map(
        (a) =>
          '<div class="front"><span class="fnum">' +
          a[0] +
          '</span><div><strong>' +
          fmt(short(a[1], 12)) +
          '</strong><p>' +
          fmt(short(a[2], 24)) +
          '</p></div></div>',
      )
      .join('') +
    '</aside><div class="annotations">' +
    rows
      .map(
        (r) =>
          '<section>' +
          meta(r) +
          '<p>' +
          action(r) +
          '</p><div class="goal">' +
          fmt(short(r.criterion, 32)) +
          '</div>' +
          (r.detail || r.source || r.notes || r.url
            ? '<span class="supp">' + fmt(short(r.detail, 32)) + more(r) + '</span>'
            : '') +
          '</section>',
      )
      .join('') +
    '</div></div>'
  );
}
function evidence(rows) {
  return (
    '<div class="pairs"><div class="pair heading"><span>' +
    tr('对象', 'Subject') +
    '</span><span>' +
    tr('观察与依据', 'Observation') +
    '</span><span>' +
    tr('启发与判断', 'Implication') +
    '</span></div>' +
    rows
      .map(
        (r) =>
          '<section class="pair"><div><button class="sourceBtn" data-ref="' +
          byRow.get(r).ref +
          '">' +
          fmt(short(r.name || r.source, 10)) +
          '<span> ↗</span></button></div><p>' +
          fmt(short(r.fact, 44)) +
          '</p><p>' +
          fmt(short(r.implication, 44)) +
          '</p></section>',
      )
      .join('') +
    '</div>'
  );
}
function heading(key, content, limit = 90) {
  return content
    ? '<section><h3>' + tr(...attrs[key]) + '</h3><p>' + fmt(short(content, limit)) + '</p></section>'
    : '';
}
function media(r) {
  return (
    '<figure><button class="photo" data-ref="' +
    byRow.get(r).ref +
    '"><img alt="' +
    safe(r.caption || r.name || tr('配图', 'Image')) +
    '" src="' +
    r.asset +
    '"></button><figcaption>' +
    fmt(
      short(
        join([r.asset_type === 'diagram' ? tr('示意图', 'Diagram') : tr('实拍', 'Photo'), r.caption || r.name]),
        29,
      ),
    ) +
    '</figcaption></figure>'
  );
}
function trial(rows, kind) {
  const sectionsFor = (r) =>
    heading('hypothesis', r.hypothesis, 49) +
    (r.target
      ? '<section class="target"><h3>' +
        tr('验证目标', 'Target') +
        '</h3><strong class="' +
        (measure(r.target) > 10 ? 'words' : '') +
        '">' +
        fmt(short(r.target, 22)) +
        '</strong></section>'
      : '') +
    heading('measure', r.measure, 49);
  if (kind === 'experiment-figure')
    return (
      '<div class="figure-pair">' +
      media(rows[0]) +
      '<div class="notes">' +
      sectionsFor(rows[0]) +
      '</div></div>'
    );
  if (kind === 'field-pair' && rows.length === 1)
    return (
      '<div class="figure-pair">' +
      media(rows[0]) +
      '<div class="notes">' +
      heading('fact', rows[0].fact || rows[0].caption, 70) +
      heading('implication', rows[0].implication, 49) +
      heading('source', rows[0].source, 28) +
      '</div></div>'
    );
  if (kind === 'field-pair') return '<div class="figure-pair">' + rows.map(media).join('') + '</div>';
  return (
    '<div class="notebook" style="--cols:' +
    rows.length +
    '">' +
    rows.map((r) => '<div class="notes">' + meta(r) + sectionsFor(r) + '</div>').join('') +
    '</div>'
  );
}
function costs(s, rows) {
  const ceiling = Math.max(...s.rows.map((r) => r.max)) || 1,
    lower = (x) => ((100 * x) / ceiling).toFixed(5) + '%';
  return (
    '<div class="costs"><div class="cost heading"><span>' +
    tr('项目', 'Item') +
    '</span><div class="axis"><span>0</span><span>' +
    qty(ceiling / 2) +
    '</span><span>' +
    qty(ceiling) +
    '</span></div><span>' +
    safe(s.rows[0].currency) +
    '</span></div>' +
    rows
      .map(
        (r) =>
          '<section class="cost"><div><h3>' +
          fmt(short(r.name, 14)) +
          '</h3>' +
          (r.detail ? '<p>' + fmt(short(r.detail, 23)) + '</p>' : '') +
          '</div><div class="track" aria-hidden="true">' +
          (r.min == null
            ? '<div class="ceiling" style="left:' + lower(r.max) + '"></div>'
            : '<div class="segment" style="left:' +
              lower(r.min) +
              ';width:' +
              lower(r.max - r.min) +
              '"></div>') +
          '</div><div class="money">' +
          (r.min == null ? '≤ ' + qty(r.max) : qty(r.min) + '–' + qty(r.max)) +
          '<small>' +
          safe(r.currency) +
          '</small></div></section>',
      )
      .join('') +
    '<p class="key">' +
    (rows.some((r) => r.min != null) ? '<span><i></i>' + tr('费用区间', 'Range') + '</span>' : '') +
    (rows.some((r) => r.min == null)
      ? '<span class="ceilingKey"><i></i>' + tr('仅标上限', 'Upper limit only') + '</span>'
      : '') +
    '</p></div>'
  );
}
function duration(s, rows) {
  const peak = Math.max(...s.rows.map((r) => r.duration));
  const detailed = rows.some((r) => r.owner || r.detail || r.text || r.sub || r.status);
  return (
    '<div class="durations ' +
    (detailed ? '' : 'noDetails') +
    '"><div class="dur heading"><span>' +
    tr('工作项', 'Work') +
    '</span><span>' +
    tr('时长', 'Duration') +
    '</span><span>' +
    tr('最长 ', 'Longest ') +
    fmt(qty(peak) + ' ' + s.rows[0].unit) +
    '</span><span class="durationNote">' +
    tr('说明', 'Details') +
    '</span></div>' +
    rows
      .map(
        (r) =>
          '<section class="dur"><h3>' +
          fmt(short(r.name, 15)) +
          '</h3><div class="stores">' +
          fmt(qty(r.duration) + ' ' + r.unit) +
          '</div><div class="barlen" aria-hidden="true"><i style="width:' +
          (r.duration / peak) * 100 +
          '%"></i></div><p class="durationNote">' +
          fmt(short(join([r.owner, r.detail || r.text || r.sub, r.status]), 42)) +
          '</p></section>',
      )
      .join('') +
    '</div>'
  );
}
function calendar(s, rows) {
  const day = (t) => Date.parse(t + 'T00:00:00Z') / 86400000,
    start = Math.min(...s.rows.map((x) => day(x.start))),
    end = Math.max(...s.rows.map((x) => day(x.end)));
  const span = end - start + 1;
  return (
    '<div class="calendar"><div class="when heading"><span>' +
    tr('任务', 'Task') +
    '</span><div><span>' +
    safe(s.rows.map((x) => x.start).sort()[0]) +
    '</span><span>' +
    safe(
      s.rows
        .map((x) => x.end)
        .sort()
        .pop(),
    ) +
    '</span></div><span>' +
    tr('起止日期', 'Dates') +
    '</span></div>' +
    rows
      .map(
        (x) =>
          '<section class="when"><div><h3>' +
          fmt(short(x.name, 16)) +
          '</h3>' +
          (x.owner ? '<p>' + fmt(short(x.owner, 17)) + '</p>' : '') +
          '</div><div aria-hidden="true" class="timeline"><i style="left:' +
          ((day(x.start) - start) / span) * 100 +
          '%;width:' +
          ((day(x.end) - day(x.start) + 1) / span) * 100 +
          '%"></i></div><span>' +
          fmt(x.start) +
          '<br>' +
          fmt(x.end) +
          '</span></section>',
      )
      .join('') +
    '</div>'
  );
}

function compare(s, rows) {
  const max = Math.max(...s.rows.map((r) => r.value), 0),
    min = Math.min(...s.rows.map((r) => r.value), 0),
    span = max - min || 1;
  const axis = (Math.abs(min) / span) * 100;
  return (
    '<div class="compare">' +
    rows
      .map(
        (r) =>
          '<section><h3>' +
          fmt(short(r.name || r.period, 20)) +
          '</h3><div class="range" aria-hidden="true"><b style="left:' +
          axis +
          '%"></b><i style="left:' +
          Math.min(axis, ((r.value - min) / span) * 100) +
          '%;width:' +
          (Math.abs(r.value) / span) * 100 +
          '%"></i></div><strong>' +
          fmt(qty(r.value) + ' ' + r.unit) +
          '</strong></section>',
      )
      .join('') +
    '</div>'
  );
}
function trend(s, rows) {
  const xs = rows.map((r) => Date.parse(r.period + 'T00:00:00Z')),
    ys = rows.map((r) => r.value);
  const y0 = Math.min(...ys, 0),
    y1 = Math.max(...ys, 0);
  const points = rows.map((r, i) => [
    93 + (860 * (xs[i] - xs[0])) / (xs.at(-1) - xs[0]),
    244 - ((ys[i] - y0) / (y1 - y0 || 1)) * 180,
  ]);
  const dense = rows.length >= 7,
    unit = rows[0].unit;
  const simpleUnit = ['%', '％', '‰', 'pp'].includes(unit) ? unit : '';
  const path = points.map((p) => p.join(',')).join(' ');
  const svg =
    '<svg aria-hidden="true" viewBox="0 0 1050 324"><path d="M51 64H1001 M51 154H1001 M51 244H1001" stroke="var(--hair)" stroke-width="1.5"/><polyline points="' +
    path +
    '" fill="none" stroke="var(--hot)" stroke-width="4" stroke-linejoin="round"/>' +
    points
      .map(
        ([x, y], i) =>
          '<circle cx="' +
          x +
          '" cy="' +
          y +
          '" r="6" stroke="var(--hot)" stroke-width="3" fill="var(--paper)"/><text x="' +
          x +
          '" y="' +
          (y - 17) +
          '" text-anchor="middle" style="font-size:' +
          (dense ? 18 : 22) +
          'px;font-weight:600">' +
          qty(ys[i]) +
          safe(simpleUnit) +
          '</text><text x="' +
          x +
          '" y="286" text-anchor="middle" style="font-size:16px">' +
          safe(rows[i].period) +
          '</text>',
      )
      .join('') +
    '</svg>';
  const tight =
    points.some(
      ([x, y], i) =>
        i &&
        x - points[i - 1][0] <
          Math.max(110, 13 * (simpleUnit.length + Math.max(qty(ys[i]).length, qty(ys[i - 1]).length))),
    ) || ys.some((v) => qty(v).length > 8);
  return (
    '<div class="lineplot ' +
    (tight ? 'valuesOnly' : '') +
    '">' +
    (tight ? '' : svg) +
    '<div class="values">' +
    rows
      .map(
        (r) =>
          '<div><span>' +
          safe(r.period) +
          '</span><strong>' +
          fmt(qty(r.value) + ' ' + r.unit) +
          '</strong></div>',
      )
      .join('') +
    '</div></div>'
  );
}
function dependencies(s, rows) {
  const levels = new Map(),
    all = new Map(rows.map((r) => [r.id, r]));
  function depth(r) {
    if (!levels.has(r.id))
      levels.set(
        r.id,
        r.requires.length === 0 ? 0 : 1 + Math.max(...r.requires.map((id) => depth(all.get(id)))),
      );
    return levels.get(r.id);
  }
  rows.forEach(depth);
  const groups = Array.from({ length: 1 + Math.max(...levels.values()) }, (_, i) =>
    rows.filter((r) => depth(r) === i),
  );
  const exact =
    groups.length <= 4 &&
    groups.every((g) => g.length < 4) &&
    rows.every((r) => r.requires.every((id) => depth(r) - depth(all.get(id)) === 1)) &&
    rows.every((r) => measure(r.name) <= 10);
  // Dense dependencies are spelled out to avoid drawing ambiguous crossings.
  const flow = exact && groups.every((g, i) => !i || g.length === 1 || groups[i - 1].length === 1);
  const list =
    '<div class="depList">' +
    rows
      .map(
        (r) =>
          '<section><h3>' +
          fmt(short(r.name || r.id, 15)) +
          '</h3><p>' +
          fmt(
            short(
              r.requires.length
                ? tr('依赖 ', 'Requires ') + r.requires.map((id) => all.get(id).name || id).join(' / ')
                : tr('无前置依赖', 'No prerequisite'),
              62,
            ),
          ) +
          '</p></section>',
      )
      .join('') +
    '</div>';
  if (!flow) return list;
  const loc = new Map();
  groups.forEach((g, i) =>
    g.forEach((r, j) =>
      loc.set(r.id, [(i * 100) / groups.length + 50 / groups.length, (j * 100) / g.length + 50 / g.length]),
    ),
  );
  const nodes = rows
    .map((r) => {
      const [x, y] = loc.get(r.id);
      return (
        '<div class="depNode" style="width:' +
        68 / groups.length +
        '%;left:' +
        x +
        '%;top:' +
        y +
        '%">' +
        fmt(r.name || r.id) +
        (r.sub ? '<small>' + fmt(short(r.sub, 16)) + '</small>' : '') +
        '</div>'
      );
    })
    .join('');
  const lines = rows
    .flatMap((r) =>
      r.requires.map((id) => {
        const [a, b] = loc.get(id),
          [x, y] = loc.get(r.id),
          h = 34 / groups.length;
        return (
          '<path d="M' +
          (a + h) +
          ' ' +
          b +
          ' H' +
          (a + x) / 2 +
          ' V' +
          y +
          ' H' +
          (x - h - 0.45) +
          '" stroke="var(--hot)" fill="none" stroke-width="2" vector-effect="non-scaling-stroke"/><path d="M' +
          (x - h - 1.2) +
          ' ' +
          (y - 1.6) +
          ' L' +
          (x - h - 0.15) +
          ' ' +
          y +
          ' L' +
          (x - h - 1.2) +
          ' ' +
          (y + 1.6) +
          '" fill="none" stroke="var(--hot)" stroke-width="2" vector-effect="non-scaling-stroke"/>'
        );
      }),
    )
    .join('');
  return (
    '<div class="nodes"><div class="depMap" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none">' +
    lines +
    '</svg>' +
    nodes +
    '</div>' +
    list +
    '</div>'
  );
}
function dataTable(s, rows) {
  return (
    '<table class="source-table"><thead><tr>' +
    s.columns.map((x) => '<th scope="col">' + fmt(short(x, 18)) + '</th>').join('') +
    '</tr></thead><tbody>' +
    rows
      .map(
        (r) =>
          '<tr>' +
          r.cells
            .map(
              (c, i) =>
                '<td class="' +
                (/^[€£¥$￥+−\-\d.,:% ]+$/.test(c) ? 'number' : '') +
                '"><span>' +
                safe(s.columns[i]) +
                '</span><b>' +
                fmt(short(c || '—', s.columns.length > 3 ? 30 : 48)) +
                '</b></td>',
            )
            .join('') +
          '</tr>',
      )
      .join('') +
    '</tbody></table>'
  );
}
function content(page, s, rows) {
  const layout = page.layout;
  if (layout.startsWith('decision-')) return decisions(s, rows, layout);
  if (layout === 'evidence-pairs') return evidence(rows);
  if (['experiment-figure', 'experiment-notes', 'field-pair'].includes(layout)) return trial(rows, layout);
  if (layout.startsWith('cost-')) return costs(s, rows);
  if (layout === 'duration-bars') return duration(s, rows);
  if (layout === 'dated-plan') return calendar(s, rows);
  if (layout === 'comparison-table') return compare(s, rows);
  if (layout === 'trend-line') return trend(s, rows);
  if (layout === 'dependency-map') return dependencies(s, rows);
  if (layout === 'sequence-steps')
    return (
      '<div class="steps">' +
      rows
        .map(
          (r) =>
            '<section><b>' +
            fmt(r.order) +
            '</b><div><h3>' +
            fmt(short(r.name, 22)) +
            '</h3><p>' +
            fmt(short(r.text || r.action || r.detail, 48)) +
            '</p></div></section>',
        )
        .join('') +
      '</div>'
    );
  if (layout === 'data-table') return dataTable(s, rows);
  return bodyRows(s, rows);
}
const mark = () => (doc.brand ? '<span class="brand">' + fmt(short(doc.brand, 26)) + '</span>' : '');
const sample = doc.sample ? tr('模拟案例', 'Illustrative data') : '';
function cover() {
  const entries = [...new Set(captions)].filter((s) => s !== doc.title).slice(0, 3);
  if (!entries.length)
    entries.push(
      ...sections[0].rows
        .map((r) => r.name || r.question || r.text || r.fact)
        .filter(Boolean)
        .slice(0, 3),
    );
  if (!entries.length) entries.push(tr(...names[sections[0].intent]));
  const coverMedia = doc.hero
    ? '<figure class="hero"><button class="photo" data-ref="hero"><img alt="' +
      safe(doc.title) +
      '" src="' +
      doc.hero +
      '"></button></figure>'
    : '<div class="agenda">' +
      entries
        .map((s, i) => '<div><b>' + code2(i + 1) + '</b><span>' + fmt(short(s, 22)) + '</span></div>')
        .join('') +
      '</div>';
  const ornament =
    '<svg class="ornament" aria-hidden="true" viewBox="0 0 260 76" fill="none" stroke="currentColor">' +
    Array.from(
      { length: 5 },
      (_, i) =>
        '<path d="M4 ' +
        (44 + 6 * i) +
        'C54 ' +
        (-12 + 6 * i) +
        ' 119 ' +
        (86 + 6 * i) +
        ' 155 ' +
        (38 + 6 * i) +
        'S228 ' +
        (2 + 6 * i) +
        ' 255 ' +
        (24 + 6 * i) +
        '"/>',
    ).join('') +
    '</svg>';
  return (
    '<article class="sheet cover ' +
    (doc.hero ? 'hasHero' : 'noHero') +
    '" data-layout="cover"><div class="mast">' +
    mark() +
    '<span>' +
    fmt(short(doc.team, 30)) +
    '</span><span class="chapter">' +
    fmt(short(doc.period, 33)) +
    '</span></div><div class="coverBox"><div class="coreTitle">' +
    ornament +
    '<h1 style="--titleSize:' +
    (measure(doc.title) > 64
      ? 3.38
      : measure(doc.title) > 36
        ? 4.55
        : measure(doc.title) > 21
          ? 5.47
          : measure(doc.title) > 10
            ? 5.86
            : Math.min(7.4, (state.code === 'L' ? 33.75 : 37.5) / measure(doc.title))) +
    'cqw">' +
    fmt(doc.title) +
    '</h1>' +
    (doc.sub ? '<p>' + fmt(short(doc.sub, 58)) + '</p>' : '') +
    '</div>' +
    coverMedia +
    '</div><footer><span>' +
    fmt(join([short(doc.name, 30), sample])) +
    '</span><span class="folio">01</span></footer></article>'
  );
}
function sheet(page, i) {
  const s = sectionById.get(page.section),
    rows = page.ids.map((id) => s.rows.find((r) => r.id === id)),
    r = rows[0];
  const sec = titleOf(s),
    long = measure(sec) > 21;
  const cap = page.parts > 1 ? '　' + page.part + ' / ' + page.parts : '';
  const type = s.label || tr(...names[s.intent]);
  const listed = r.metric && ['comparison-table', 'trend-line'].includes(page.layout);
  const context = join([
    listed ? r.metric : null,
    listed && !(page.layout === 'trend-line' && ['%', '％', '‰', 'pp'].includes(r.unit)) ? r.unit : null,
    page.layout === 'comparison-table' ? r.period : null,
    listed || page.layout.startsWith('cost-') ? r.basis : null,
  ]);
  const sub = join([s.sub, context]);
  const foot = join([s.source, sample, doc.period]) || doc.team || '';
  return (
    '<article class="sheet section ' +
    (long ? 'long ' : '') +
    (rows.length >= 4 ? 'crowded ' : '') +
    (rows.length === 5 ? 'five ' : '') +
    'intent-' +
    safe(s.intent) +
    '" data-layout="' +
    page.layout +
    '" data-id="' +
    s.id +
    '"><div class="mast">' +
    mark() +
    '<span>' +
    fmt(short(doc.title, 29)) +
    '</span><span class="chapter">' +
    fmt(short(type, 18)) +
    safe(cap) +
    '</span></div><div class="lead"><h2>' +
    fmt(short(sec, 52)) +
    '</h2>' +
    (sub ? '<p>' + fmt(short(sub, 54)) + '</p>' : '') +
    '</div><div class="body">' +
    content(page, s, rows) +
    '</div><footer><span>' +
    fmt(short(foot, 56)) +
    '</span><span class="folio">' +
    code2(i + 1) +
    '</span></footer></article>'
  );
}

function option(id, label) {
  const o = document.createElement('option');
  o.textContent = label;
  o.value = id;
  return o;
}
function setPalette() {
  const pal = palettes.find((p) => p.name === colorMenu.value) || palettes[0];
  const values = paletteTokens(pal);
  for (const [name, value] of Object.entries(values)) root.style.setProperty('--' + name, value);
  el('#swatch').style.background = values.strip;
}
function show(n, move = false) {
  const count = state.sequence.length + 1;
  state.page = Math.max(0, Math.min(count - 1, n));
  els('.sheet').forEach((p, i) => p.classList.toggle('current', i === state.page));
  el('#jump').value = String(state.page);
  el('#position').textContent = code2(state.page + 1) + ' / ' + code2(count);
  el('#prev').disabled = state.page === 0;
  el('#next').disabled = state.page === count - 1;
  el('#announce').textContent = el('#jump').selectedOptions[0]?.textContent || '';
  if (move) {
    window.scrollTo(0, 0);
    stage.scrollTop = 0;
  }
}
function render() {
  const s = catalog[state.code],
    t = s.type;
  document.body.dataset.style = state.code;
  const fallback = '"Folio Sans","PingFang SC","Microsoft YaHei",system-ui,sans-serif';
  for (const [key, val] of Object.entries({
    title: '"' + t.en + '","' + t.zh + '",' + fallback,
    latin: '"' + t.en + '",serif',
    bodyfont: '"' + t.body + '",' + fallback,
    digit: '"' + t.numbers + '",' + fallback,
    weight: t.weight,
    latinw: t.latinWeight,
    tracking: t.tracking + 'em',
  }))
    root.style.setProperty('--' + key, val);
  const prev = state.sequence[state.page - 1];
  state.sequence = doc.routes[s.route];
  const jump = el('#jump');
  jump.replaceChildren(option('0', tr('封面', 'Cover')));
  state.sequence.forEach((p, i) =>
    jump.append(
      option(
        String(i + 1),
        short(titleOf(sectionById.get(p.section)), 24) + (p.parts > 1 ? ' · ' + p.part + '/' + p.parts : ''),
      ),
    ),
  );
  stage.innerHTML = cover() + state.sequence.map((p, i) => sheet(p, i + 1)).join('');
  setPalette();
  const follow = prev
    ? state.sequence.findIndex((p) => p.section === prev.section && p.ids.includes(prev.ids[0])) + 1
    : 0;
  show(follow || state.page);
  buildAppendix();
  scheduleFit();
}
function readableValue(o, print = false) {
  const { s, r } = o;
  return (
    '<section id="' +
    (print ? 'print-' : '') +
    o.ref +
    '"><h3>' +
    fmt(titleOf(s)) +
    (print && r.name ? ' · ' + fmt(r.name) : '') +
    '</h3>' +
    (r.asset && !print ? '<img alt="' + safe(r.caption || '') + '" src="' + r.asset + '">' : '') +
    '<dl>' +
    pairs(r, s)
      .filter(
        ([k]) =>
          !(print && k === tr(...attrs.name)) &&
          !(r.text && r.notes?.startsWith(r.text) && k === tr(...attrs.text)),
      )
      .map(([k, v]) => '<div><dt>' + safe(k) + '</dt><dd>' + fmt(v) + '</dd></div>')
      .join('') +
    '</dl>' +
    source(r) +
    '</section>'
  );
}
function buildAppendix() {
  const appendix = el('#printExtra');
  const extras = records.filter(
    (o) =>
      (o.s.rows.length > 3 && o.s.intent === 'table') ||
      o.r.notes ||
      o.r.question ||
      o.r.status ||
      o.r.group ||
      measure(o.r.name) > 10 ||
      o.r.sub ||
      o.r.asset ||
      o.r.url ||
      o.r.source ||
      o.s.notes ||
      o.r.detail ||
      o.r.owner ||
      o.s.group ||
      measure(o.s.title) > 52 ||
      pairs(o.r, o.s).some(([k, s]) => measure(s) > 18) ||
      o.s.intent === 'field' ||
      o.s.intent === 'experiment',
  );
  const coverTrimmed = ['sub', 'team', 'period', 'brand', 'name'].some((k) => measure(doc[k]) > 26);
  const cols = sections.filter(
    (s) => s.notes || measure(s.sub) > 35 || measure(s.source) > 40 || s.columns?.some((c) => measure(c) > 18),
  );
  appendix.innerHTML =
    extras.length || cols.length || coverTrimmed
      ? '<h2>' +
        tr('资料与出处', 'Notes & sources') +
        '</h2>' +
        (coverTrimmed ? '<p>' + fmt(join([doc.brand, doc.team, doc.name, doc.period, doc.sub])) + '</p>' : '') +
        cols
          .map((s) => '<h3>' + fmt(titleOf(s)) + '</h3><p>' + fmt(join([s.sub, s.notes, s.source])) + '</p>')
          .join('') +
        extras.map((o) => readableValue(o, true)).join('')
      : '';
}
const filter = el('#group'),
  query = el('#search');
function readerList() {
  const key = filter.value,
    needle = query.value.toLowerCase().trim();
  const data = records.filter(
    ({ r, s }) =>
      (!key || (r.group || s.group || titleOf(s)) === key) &&
      (!needle ||
        [titleOf(s), s.notes, s.sub, s.source, r.source, r.group, s.group, ...pairs(r, s).map((p) => p[1])]
          .join(' ')
          .toLowerCase()
          .includes(needle)),
  );
  let body = '';
  let last = null;
  if (!key && !needle) {
    body =
      '<div id="hero"><h3>' +
      fmt(doc.title) +
      '</h3><p>' +
      fmt(join([doc.sub, doc.period, doc.team, doc.name, sample])) +
      '</p>' +
      (doc.hero ? '<img alt="' + safe(doc.title) + '" src="' + doc.hero + '">' : '') +
      '</div>';
  }
  for (const o of data) {
    if (o.s !== last) {
      const text = join([o.s.sub, o.s.source, o.s.notes]);
      if (text) body += '<div class="sectionInfo">' + fmt(text) + '</div>';
      last = o.s;
    }
    body += readableValue(o);
  }
  el('#signals').innerHTML =
    body ||
    '<p class="empty">' +
      tr('没有符合条件的记录。点「清除」查看全部。', 'No matches. Clear the filter to show all records.') +
      '</p>';
  el('#results').textContent = data.length + ' / ' + records.length;
  el('#reader').scrollTop = 0;
}
function resetReader() {
  filter.value = '';
  query.value = '';
  readerList();
}
function openReader(ref) {
  resetReader();
  el('#reader').showModal();
  if (ref) {
    const target = document.getElementById(ref);
    if (target) {
      target.classList.add('chosen');
      target.scrollIntoView({ block: 'center' });
    }
  }
}
function download(readOnly) {
  const copy = JSON.parse(JSON.stringify(doc));
  copy.startStyle = state.code;
  copy.startPalette = colorMenu.value;
  copy.locked = lock.checked;
  copy.presentation = readOnly;
  const clone = root.cloneNode(true);
  const find = (q) => clone.querySelector(q);
  if (readOnly) {
    const style = catalog[state.code];
    copy.catalog = { [state.code]: style };
    copy.routes = { [style.route]: doc.routes[style.route] };
    copy.palettes = palettes.filter((p) => p.name === copy.startPalette);
    const t = style.type,
      keep = ['Folio Sans', 'Folio Serif', 'Folio Note', t.zh, t.en, t.body, t.numbers];
    find('#fonts').textContent = find('#fonts')
      .textContent.split('\n')
      .filter((s) => keep.some((v) => s.includes('"' + v + '"')))
      .join('\n');
  }
  for (const id of ['stage', 'style', 'pal', 'jump', 'signals', 'group', 'printExtra', 'announce'])
    find('#' + id).replaceChildren();
  find('#reader').removeAttribute('open');
  clone.removeAttribute('style');
  find('body').removeAttribute('class');
  find('#payload').textContent = JSON.stringify(copy).replaceAll('<', '\\u003c');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(
    new Blob(['<!doctype html>\n', clone.outerHTML], { type: 'text/html;charset=utf-8' }),
  );
  a.download =
    doc.title.replace(/[\\/:*?"<>|]/g, '_').slice(0, 80) +
    (readOnly ? tr('_放映', '_presentation') : tr('_报告', '_report')) +
    '.html';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function fitAll() {
  // Sizes derive from the current container. No child retains a viewport scale.
  const pages = els('.sheet');
  for (const p of pages) p.classList.remove('compact', 'packed', 'digest');
  if (
    matchMedia('screen and (max-width:980px),screen and (max-height:635px),screen and (max-aspect-ratio:11/10)')
      .matches
  )
    return;
  stage.classList.add('measuring');
  const over = (p) => {
    const box = p.getBoundingClientRect(),
      title = p.querySelector('.lead'),
      area = p.querySelector('.body'),
      foot = p.querySelector('footer').getBoundingClientRect();
    if (
      p.scrollHeight > p.clientHeight + 1 ||
      p.scrollWidth > p.clientWidth + 1 ||
      foot.bottom > box.bottom - 8
    )
      return true;
    if (!area) return false;
    const body = area.firstElementChild.getBoundingClientRect();
    return (
      title.getBoundingClientRect().top < p.querySelector('.mast').getBoundingClientRect().bottom - 1 ||
      body.bottom > foot.top + 1 ||
      body.top < title.getBoundingClientRect().bottom - 1
    );
  };
  for (const cls of ['compact', 'packed']) {
    const tooLong = pages.filter(over);
    if (!tooLong.length) break;
    tooLong.forEach((p) => p.classList.add(cls));
  }
  for (const p of pages.filter(over)) {
    const i = pages.indexOf(p) - 1;
    if (i < 0) continue;
    const pg = state.sequence[i],
      s = sectionById.get(pg.section),
      r = pg.ids.map((id) => s.rows.find((r) => r.id === id));
    p.classList.add('digest');
    const area = p.querySelector('.body');
    if (!area.querySelector('.digestBox'))
      area.insertAdjacentHTML(
        'beforeend',
        '<div class="digestBox">' +
          r
            .map(
              (row) =>
                '<p><b>' +
                fmt(short(rowTitle(row) || titleOf(s), 18)) +
                '</b> ' +
                fmt(short(summary(row, s), 38)) +
                info(row) +
                '</p>',
            )
            .join('') +
          '</div>',
      );
  }
  stage.classList.remove('measuring');
  root.dataset.ready = 'yes';
}
let raf;
function scheduleFit() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    fitAll();
    root.dataset.ready = 'yes';
  });
}
async function present() {
  if (document.fullscreenElement) {
    await document.exitFullscreen();
    return;
  }
  try {
    await stage.requestFullscreen();
    stage.focus();
  } catch {
    document.body.classList.toggle('focus');
  }
}
function init() {
  document.title = doc.title;
  document.body.classList.toggle('only', Boolean(doc.presentation));
  for (const [id, text] of Object.entries({
    read: tr('阅读', 'Read'),
    print: tr('打印', 'Print'),
    present: tr('放映', 'Present'),
    save: tr('另存', 'Save'),
    export: tr('导出放映版', 'Export show'),
    close: tr('关闭 ×', 'Close ×'),
    reset: tr('清除', 'Clear'),
    readtitle: tr('资料与出处', 'Notes & sources'),
    readOnly: tr('阅读', 'Read'),
    full: tr('全屏', 'Full screen'),
  }))
    el('#' + id).textContent = text;
  el('.pin span').textContent = tr('固定配色', 'Lock palette');
  query.placeholder = tr('搜索本报告', 'Find in this report');
  for (const [sel, label] of Object.entries({
    '#style': '设计风格',
    '#pal': '配色',
    '#search': '搜索本报告',
    '#group': '资料分组',
    '#stage': '幻灯片',
    '#jump': '跳转页面',
    nav: '翻页',
    '#prev': '上一页',
    '#next': '下一页',
  })) {
    if (!english) el(sel).setAttribute('aria-label', label);
  }
  filter.append(option('', tr('全部资料', 'All records')));
  for (const group of new Set(records.map(({ r, s }) => r.group || s.group || titleOf(s))))
    filter.append(option(group, short(group, 20)));
  for (const [code, v] of Object.entries(catalog)) styleMenu.append(option(code, code + '  ' + v.name));
  styleMenu.value = state.code;
  lock.checked = doc.locked ?? Boolean(doc.startPalette);
  for (const [kind, caption] of Object.entries({
    classic: tr('首选', 'Classics'),
    pair: tr('撞色', 'Contrast'),
    mono: tr('同色渐变', 'Tonal'),
    trio: tr('三色组合', 'Triads'),
  })) {
    const chosen = palettes.filter((p) => p.mode === kind);
    if (!chosen.length) continue;
    const group = document.createElement('optgroup');
    group.label = caption;
    for (const c of chosen) group.append(option(c.name, c.name));
    colorMenu.append(group);
  }
  colorMenu.value = doc.startPalette || catalog[state.code].palette;
  styleMenu.onchange = () => {
    state.code = styleMenu.value;
    if (!lock.checked) colorMenu.value = catalog[state.code].palette;
    render();
  };
  colorMenu.onchange = () => {
    lock.checked = true;
    setPalette();
  };
  el('#read').onclick = el('#readOnly').onclick = () => openReader();
  el('#close').onclick = () => el('#reader').close();
  el('#reset').onclick = resetReader;
  filter.onchange = readerList;
  query.oninput = readerList;
  el('#jump').onchange = (e) => show(+e.target.value, true);
  el('#prev').onclick = () => show(state.page - 1, true);
  el('#next').onclick = () => show(state.page + 1, true);
  el('#save').onclick = () => download(false);
  el('#export').onclick = () => download(true);
  el('#present').onclick = el('#full').onclick = present;
  el('#print').onclick = () => window.print();
  stage.addEventListener('click', async (e) => {
    const link = e.target.closest('[data-ref]');
    if (link) {
      if (document.fullscreenElement) await document.exitFullscreen();
      openReader(link.dataset.ref);
    } else if ((document.fullscreenElement || document.body.classList.contains('focus')) && innerWidth > 980)
      show(state.page + (e.clientX > innerWidth * 0.35 ? 1 : -1), true);
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.body.classList.remove('focus');
    if (
      el('#reader').open ||
      /SELECT|INPUT|TEXTAREA/.test(e.target.tagName) ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey
    )
      return;
    if (['ArrowRight', 'ArrowLeft', 'PageUp', 'PageDown', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      show(
        e.key === 'Home'
          ? 0
          : e.key === 'End'
            ? state.sequence.length
            : state.page + (['ArrowRight', 'PageDown'].includes(e.key) ? 1 : -1),
        true,
      );
    } else if (e.key.toLowerCase() === 'f') present();
  });
  window.addEventListener('resize', scheduleFit);
  window.addEventListener('beforeprint', fitAll);
  window.addEventListener('afterprint', scheduleFit);
  document.addEventListener('fullscreenchange', scheduleFit);
  document.fonts.addEventListener('loadingdone', scheduleFit);
  render();
  document.fonts.ready.then(scheduleFit);
}
init();
