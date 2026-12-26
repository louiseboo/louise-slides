#!/usr/bin/env python3
"""Build an offline Louise Slides report or editor. Requires Python 3.9+."""
import argparse
import base64
import html
import json
import re
import sys
from pathlib import Path

from typography import browser_code

ROOT = Path(__file__).resolve().parents[1]
A = ROOT / 'assets'
DEMO = ROOT / 'examples/product.json'


def read(p):
    return p.read_text(encoding='utf-8')


def load(p):
    return json.loads(read(p))


STYLES = load(A / 'styles.json')
PALETTES = load(A / 'palettes.json')
PRODUCT = [0, 4, 1, 2, 3]
WEEK = [5, 6, 7]
CHARTS = ['native', 'column', 'dumbbell', 'diff', 'horizontal', 'matrix', 'slope']
DIAGRAMS = ['default', 'folio', 'strip', 'offset', 'road']


def check(condition, message):
    if not condition:
        raise ValueError(message)


def script_data(data):
    return json.dumps(data, ensure_ascii=False, allow_nan=False, separators=(',', ':')).replace('<', r'\u003c')


def uri(p):
    ext = p.suffix.lower()
    mime = {'.woff2':'font/woff2', '.svg':'image/svg+xml', '.png':'image/png',
            '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.webp':'image/webp'}[ext]
    return 'data:' + mime + ';base64,' + base64.b64encode(p.read_bytes()).decode('ascii')


def photo(folder, obj, field):
    if field not in obj:
        return
    file = (folder / obj[field]).resolve()
    check(file.is_relative_to(folder) and file.suffix.lower() in ('.png', '.jpg', '.jpeg', '.webp'),
          field + ' 只接受 JSON 同目录或子目录中的 PNG、JPEG、WebP')
    check(file.is_file() and 0 < file.stat().st_size <= 15 * 1024**2, field + ' 文件不存在或超过 15 MiB')
    with file.open('rb') as f:
        header = f.read(12)
    check(header.startswith((b'\x89PNG\r\n\x1a\n', b'\xff\xd8\xff')) or
          (header[:4] == b'RIFF' and header[8:] == b'WEBP'), field + ' 图片格式错误')
    obj[field] = uri(file)


def label(s, n, field):
    check(isinstance(s, str) and s.strip() and len(s) <= (n*2 if s.isascii() else n), f'{field} 超出可用长度或为空')


def fields(obj, spec):
    for key, limit in spec.items():
        label(obj.get(key), limit, key)


def percent(n):
    check(type(n) in (int, float) and 0 <= n <= 100, '百分比须在 0 到 100 之间')


def rows(obj, key, limits, count=3):
    seq = obj.get(key)
    check(isinstance(seq, list) and (len(seq) == count if count else 1 <= len(seq) <= 5),
          f'{key} 需要 {count or "1–5"} 行')
    for i, row in enumerate(seq):
        check(isinstance(row, list) and len(row) == len(limits), f'{key} 第 {i+1} 行列数不对')
        for v, n in zip(row, limits):
            if n:
                label(v, n, f'{key} 第 {i+1} 行')
            else:
                percent(v)


def prepare(source, style=None, palette=None, lang_override=None):
    if source.suffix.lower() in ('.md', '.markdown'):
        from markdown_input import parse
        raw = parse(read(source), lang_override or 'zh-CN')
    else:
        raw = load(source)
    check(isinstance(raw, dict), '需要 JSON 对象')
    lang = raw.get('lang', 'zh-CN')
    check(lang in ('zh-CN','en'), 'lang must be zh-CN or en')
    if 'sections' in raw:
        from report import prepare as prepare_report
        check('weekly' not in raw and 'process' not in raw, 'Do not mix sections with a legacy product or weekly input')
        return choose_design(prepare_report(raw, source.resolve().parent, photo), style, palette)
    product = 'title' in raw
    week = 'weekly' in raw
    check(product or week, '需要产品内容或 weekly')
    d = {'lang': lang, 'brand': raw.get('brand', 'Louise Slides'), 'sample': raw.get('sample', False),
         'pages': (PRODUCT.copy() if product else []) + (WEEK if week else [])}
    if 'brand' not in raw and not d['sample']:
        d['hideBrand'] = True
    label(d['brand'], 16, 'brand')
    check(isinstance(d['sample'], bool), 'sample 应为布尔值')
    folder = source.resolve().parent
    d['icons'] = raw.get('icons', [0, 4, 10] if raw.get('art') == 'food' else [12, 13, 14])
    check(isinstance(d['icons'], list) and len(d['icons']) == 3 and
          all(type(k) is int and 0 <= k < 24 for k in d['icons']), 'icons 需要三个 0–23 的整数')
    if product:
        spec = dict(title=22, sub=30, team=14, name=18, processTitle=36,
                    dataTitle=45, study=54, decision=28)
        if 'photo' in raw or (d['sample'] and raw.get('art') == 'food'):
            spec['sceneTitle'] = 30
            rows(raw, 'obs', [6, 25], 2)
            d['obs'] = raw['obs']
        else:
            d['pages'].remove(1)
            d.update(sceneTitle='现场记录', obs=[['观察','待记录'],['问题','待验证']])
        fields(raw, spec)
        for key in spec:
            d[key] = raw[key]
        rows(raw, 'process', [8, 38])
        rows(raw, 'stats', [6, 0, 0])
        rows(raw, 'steps', [6, 34])
        check(isinstance(raw.get('labels'), list) and len(raw['labels']) == 2, 'labels 需要两组名称')
        for name in raw['labels']:
            label(name, 14, 'labels')
        for key in ('process','stats','labels','steps','hero','photo'):
            if key in raw:
                d[key] = raw[key]
        d['metric'] = raw.get('metric', '占比')
        label(d['metric'], 6, 'metric')
        d['ratio'] = raw.get('ratio', 1.33)
        check(type(d['ratio']) in (int, float) and 0 < d['ratio'] < 100, 'ratio 应为宽高比')
        for key in ('hero', 'photo'):
            photo(folder, d, key)
    if week:
        w = raw['weekly']
        check(isinstance(w, dict), 'weekly 需要 JSON 对象')
        spec = dict(title=16, period=9, date=20, owner=14, summary=52, ask=33,
                    detailTitle=26, planTitle=26, decision=45, boundary=45)
        fields(w, spec)
        rows(w, 'projects', [10,8,30,5,7,8], None)
        rows(w, 'plans', [8,12,38,7])
        check(all(type(w.get(k)) is int for k in ['prior','priorTotal','target'])
              and 0 <= w['prior'] <= w['priorTotal'] <= 9999 and w['priorTotal'] > 0
              and 1 <= w['target'] <= 100, '请核对上周通过数、总数和目标')
        if w.get('headline') != '' and 'headline' in w:
            label(w['headline'], 24, 'headline')
        data = {k:w[k] for k in list(spec)+['prior','priorTotal','target','projects','plans']}
        data.update(sample=d['sample'], headline=w.get('headline',''))
        if 'photo' in w:
            data['photo'] = w['photo']
            photo(folder, data, 'photo')
        d['weekly'] = data
        if not product:
            d.update(title=w['title'], name=w['owner'])
    return choose_design(d, style, palette)


def choose_design(d, style, palette):
    if style:
        code = next((k for k, v in STYLES.items() if style in (k, v['name'])), None)
        check(code, '未知模板，请运行 --list')
        d['startStyle'] = code
    if palette:
        if any(p['name'] == palette for p in PALETTES):
            d['startPalette'] = palette
        else:
            # Accept the HEX sequence from the gallery's “复制给 AI” button.
            colors = [s.strip().upper() for s in palette.split('/')]
            check(1 <= len(colors) <= 3 and all(re.fullmatch(r'#[0-9A-F]{6}', c) for c in colors),
                  '请使用 --list 中的配色名，或用 / 分隔 1 至 3 个 #RRGGBB 色号')
            mode, name = {1: ('mono', '自选同色渐变'), 2: ('pair', '自选撞色'),
                          3: ('trio', '自选三色组合')}[len(colors)]
            d['customPalette'] = {'name': name, 'mode': mode, 'c': colors}
            d['startPalette'] = name
    return d


def assemble(data):
    if data.get('kind') == 'report':
        from report import assemble as build_report
        return build_report(data, A, STYLES, PALETTES, uri, script_data)
    css = read(A/'styles.css')
    catalog = load(A/'styles.json')
    for code, t in load(A/'type.json').items():
        catalog[code]['type'] = t
        css += (f'\n.slide[data-style="{code}"],.typeCard[data-style="{code}"]{{--cn-title:"{t["zh"]}";'
                f'--en-title:"{t["en"]}";--en-body:"{t["body"]}";--digits:"{t["numbers"]}";'
                f'--mix-body:{t["bodyScale"]};--mix-digit:{t["numberScale"]};'
                f'--title-w:{t["weight"]};--track:{t["tracking"]}em;'
                f'--latin-track:{min(t["tracking"] / 2, .012):.4f}em;--latin-weight:{t["latinWeight"]}}}')
    for p in sorted((A/'fonts').glob('*.woff2')):
        css = css.replace('@@'+p.stem+'@@', uri(p))
    imgs = {p.stem:uri(p) for p in sorted((A/'images').iterdir()) if p.suffix in ('.webp','.svg')}
    tokens = dict(css=css, js=browser_code(A) + read(A/'app.js'), images=script_data(imgs), data=script_data(data),
                  palettes=script_data(PALETTES), catalog=script_data(catalog))
    for k in ('fontLicense','typeLicense'):
        tokens[k] = read(A/f'fonts/{k}.txt')
    tokens['typeLicense'] += '\n' + read(A/'fonts/additional.txt')
    shell = read(A/'shell.html')
    if data.get('startStyle'):
        shell = re.sub('<title>.*?</title>', lambda _: '<title>'+html.escape(data['title'])+' · Louise Slides</title>', shell)
    return re.sub(r'@@(\w+)@@', lambda m: tokens[m[1]], shell)


def recommend(d, hint=''):
    traits = list(dict.fromkeys(v['trait'] for v in STYLES.values()))
    if hint:
        check(hint in traits, '未知性格标签')
        return hint
    text = d['title'] + d.get('sub','') + d.get('study','')
    for pattern, trait in [('财务|收益|利润|预算|风险','沉稳'),('联名|创意|广告|海报','大胆'),
                           ('调研|试吃|可颂|趣味','有趣'),('实验|观察|研究','好奇'),
                           ('人文|纪实|门店','温暖'),('画册|品牌|新品','优雅'),
                           ('技术|性能|版本|API|评测|转化','理性')]:
        if re.search(pattern,text,re.I):
            return trait
    return '干练'


def gallery(picker=False):
    data = dict(prepare(DEMO), intro=True)
    if picker:
        data['picker'] = True
    return assemble(data)


def open_preview(no_open=False):
    import webbrowser
    path = ROOT / 'preview.html'
    if not path.exists():
        page = gallery()
        with path.open('x', encoding='utf-8') as f:
            f.write(page)
    print(path.as_uri(), flush=True)
    if not no_open:
        webbrowser.open(path.as_uri())


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('source', nargs='?', type=Path)
    p.add_argument('-o','--output', type=Path, default=Path('louise-slides.html'))
    p.add_argument('--lang', choices=['zh-CN','en'], help='Slide labels only. Supply content in the desired language.')
    p.add_argument('--style')
    p.add_argument('--palette', help='Preset name or 1–3 #RRGGBB colors separated by / (quote the whole value)')
    p.add_argument('--chart', choices=CHARTS)
    p.add_argument('--diagram', choices=DIAGRAMS)
    p.add_argument('--trait')
    p.add_argument('--open-preview', action='store_true', help='Open the installed official gallery')
    p.add_argument('--choose', action='store_true', help='Open an interactive picker on loopback')
    p.add_argument('--no-open', action='store_true')
    p.add_argument('--plan', action='store_true', help='Inspect page layouts and row IDs for Markdown or sections JSON, without writing HTML')
    p.add_argument('--presentation', action='store_true', help='Only include the selected design in a Markdown or sections report')
    p.add_argument('--preview', action='store_true', help='Show a three-color preview on first selection')
    p.add_argument('--list', action='store_true')
    p.add_argument('--force', action='store_true', help='Replace an existing HTML output')
    args = p.parse_args()
    if args.open_preview:
        open_preview(args.no_open)
        return
    if args.list:
        for code, v in STYLES.items():
            print(code, v['name'], v['trait'], v['palette'])
        for entry in PALETTES:
            print(entry['name'], *entry['c'])
        return
    if args.plan:
        from layouts import plan
        check(args.source and not args.choose and not args.preview and not args.presentation, '--plan needs a report source alone')
        d = prepare(args.source, args.style, args.palette, args.lang)
        check(d.get('kind') == 'report', '--plan accepts Markdown and sections JSON')
        print(json.dumps(plan({'style': d.get('startStyle', 'D'), 'sections': d['sections']}), ensure_ascii=False, indent=2))
        return
    out = args.output.resolve()
    check(out.suffix.lower() == '.html' and out not in ((A/'shell.html').resolve(), (A/'report.html').resolve()), '请选择新的 HTML 文件')
    if out == (ROOT/'preview.html').resolve():
        check(not args.source and args.preview and not any((args.style,args.palette,args.lang,args.choose,args.trait,args.chart,args.diagram)), 'preview.html is reserved for the official gallery')
    check(args.force or not out.exists(), '文件已存在，请换个文件名或使用 --force')
    d = prepare(args.source or DEMO, args.style, args.palette, args.lang)
    if d.get('kind') == 'report':
        check(not (args.preview or args.chart or args.diagram or args.trait),
              'Use --open-preview for the gallery. Report layouts follow the supplied evidence.')
        if args.presentation:
            check(bool(args.style or args.choose), '--presentation requires --style or --choose')
            d['presentation'] = True
    else:
        check(not args.presentation, 'Use the editor export for legacy product and weekly presentations')
    if args.lang:
        d['lang'] = args.lang
    for k in ('chart','diagram'):
        if getattr(args,k):
            d[k] = getattr(args,k)
    if args.preview:
        d['intro'] = True
    if args.trait or args.choose or (args.source and not args.style and not args.preview):
        d['suggest'] = recommend(d,args.trait)
    out.parent.mkdir(parents=True, exist_ok=True)
    if args.choose:
        from picker import choose
        choice = choose(gallery(picker=True), args.no_open)
        if choice:
            d.pop('customPalette', None)
            d.pop('startPalette', None)
            d.update(design=choice, startStyle=choice['ref'])
            print('已选择', STYLES[choice['ref']]['name'], choice['pal']['name'], flush=True)
        else:
            check(not args.presentation, 'Selection timed out. No presentation was written.')
            print('等待结束，保留可手动选择的离线版本。')
    if d.get('kind') == 'report':
        from layouts import plan
        route = plan({'style': d.get('startStyle', 'D'), 'sections': d['sections']})
        for section, reason in route['checks']:
            print(f'Layout review [{section}] {reason}', file=sys.stderr)
    page = assemble(d)
    with out.open('w' if args.force else 'x', encoding='utf-8') as f:
        f.write(page)
    print(out)


if __name__ == '__main__':
    try:
        main()
    except (OSError, ValueError, TypeError, KeyError) as error:
        sys.exit(str(error))
