import json
from pathlib import Path
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT/'scripts'))
import render
from picker import validate


class RenderTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.file = Path(folder.name)/'input.json'
        self.raw = render.load(render.DEMO)

    def test_installed_preview_opens_without_rendering(self):
        from unittest.mock import patch
        root = self.file.parent
        page = root/'preview.html'
        page.write_text('installed', encoding='utf-8')
        with patch.object(render, 'ROOT', root), patch('webbrowser.open') as launch, patch.object(render, 'gallery') as build:
            render.open_preview()
            launch.assert_called_once_with(page.as_uri())
            build.assert_not_called()

    def test_weekly_picker_uses_official_gallery(self):
        from unittest.mock import patch
        out = self.file.with_suffix('.html')
        with patch.object(sys, 'argv', ['render.py',str(ROOT/'examples/weekly.json'),'--choose','-o',str(out)]), patch('picker.choose',return_value=None) as choose, patch.object(render,'assemble',side_effect=render.script_data):
            render.main()
            data = json.loads(choose.call_args.args[0])
            self.assertTrue(data.pop('picker'))
            self.assertEqual(data,dict(render.prepare(render.DEMO),intro=True))
            self.assertNotIn('可颂',out.read_text(encoding='utf-8'))

    def parse(self):
        self.file.write_text(json.dumps(self.raw),encoding='utf-8')
        return render.prepare(self.file)

    def test_catalog(self):
        self.assertEqual(len({p['name'] for p in render.PALETTES}),96)
        self.assertEqual(len(render.STYLES),16)
        for code,name in render.STYLES.items():
            d = render.prepare(render.DEMO,name['name'],name['palette'])
            self.assertEqual(d['startStyle'],code)
            self.assertEqual(d['pages'],[0,4,1,2,3,5,6,7])

    def test_week(self):
        d = render.prepare(ROOT/'examples/weekly.json')
        self.assertEqual(d['pages'],[5,6,7])
        self.assertEqual(d['icons'],[12,13,14])
        self.assertNotIn('可颂',render.script_data(d))

    def test_real_report(self):
        self.raw.pop('weekly')
        self.raw['sample'] = False
        self.assertEqual(self.parse()['pages'],[0,4,2,3])
        self.raw['photo'] = '../private.jpg'
        with self.assertRaises(ValueError):
            self.parse()

    def test_numbers(self):
        self.raw['stats'][0][2] = 110
        with self.assertRaises(ValueError):
            self.parse()
        self.raw['stats'][0][2] = 0
        self.raw['weekly']['priorTotal'] = 0
        with self.assertRaises(ValueError):
            self.parse()

    def test_type_roles(self):
        profiles = render.load(render.A/'type.json')
        self.assertEqual(set(profiles), set(render.STYLES))
        for role in ('zh','en'):
            self.assertEqual(len({p[role] for p in profiles.values()}), 16)
        self.assertEqual(render.prepare(ROOT/'examples/english.json')['lang'],'en')

    def test_embed(self):
        self.raw['title'] = '</script><b>'
        self.raw['design'] = dict(ref='unknown')
        d = self.parse()
        self.assertNotIn('design',d)
        self.assertNotIn('</script>',render.script_data(d))
        page = render.assemble(d)
        self.assertEqual(page.count('data:font/woff2;base64,'),35)
        self.assertIn('SIL OPEN FONT LICENSE',page)
        self.assertNotIn('@@images@@',page)

    def test_picker(self):
        choice = dict(ref='D',chart='matrix',drawing='default',lockup='auto',
                      icons=[12,13,14],pal=dict(name='测试',mode='mono',c=['#448811']))
        self.assertEqual(validate(choice)['ref'],'D')
        choice['pal']['c'] = ['invalid']
        with self.assertRaises(ValueError):
            validate(choice)


if __name__ == '__main__':
    unittest.main()
