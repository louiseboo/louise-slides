"""Offline reports, the standard picker, Markdown and data boundaries."""

import contextlib
import io
import json
import re
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import layouts
import markdown_input
import render


class Reports(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.base = Path(tmp.name)
        self.src = self.base / "review.json"
        self.demo = ROOT / "examples/report.json"
        self.outline = ROOT / "examples/report.md"

    def prepared(self, section, **fields):
        self.src.write_text(
            json.dumps(dict(title="Review", sections=[section], **fields)), encoding="utf-8"
        )
        return render.prepare(self.src)

    def test_two_fixtures(self):
        for filename, expected in (
            ("complete", ["dated-plan", "dependency-map", "trend-line", "cost-range"]),
            ("incomplete", ["duration-bars", "fact-list", "fact-list", "fact-list"]),
        ):
            spec = render.load(ROOT / "tests" / (filename + ".json"))
            for code in render.STYLES:
                data = layouts.plan(dict(spec, style=code))
                self.assertEqual([p["layout"] for p in data["pages"]], expected)
                self.assertEqual(len(data["checks"]), 4 if filename == "incomplete" else 0)

    def test_preserve_every_row(self):
        self.assertEqual(set(layouts.STYLES), set(render.STYLES))
        for name in [self.demo, self.outline]:
            data = render.prepare(name)
            for code in layouts.STYLES:
                plan = layouts.plan(dict(style=code, sections=data["sections"]))
                self.assertEqual(
                    [(p["section"], rid) for p in plan["pages"] for rid in p["ids"]],
                    [(s["id"], r["id"]) for s in data["sections"] for r in s["rows"]],
                )

    def test_markdown_cli(self):
        stdout = io.StringIO()
        with (
            contextlib.redirect_stdout(stdout),
            patch.object(
                sys,
                "argv",
                [
                    "render.py",
                    str(self.outline),
                    "--style",
                    "M",
                    "--plan",
                    "-o",
                    str(self.base / "report.html"),
                ],
            ),
        ):
            render.main()
        self.assertFalse((self.base / "report.html").exists())
        self.assertNotIn("预约", stdout.getvalue())
        self.assertEqual(
            [p["layout"] for p in json.loads(stdout.getvalue())["pages"]],
            ["decision-spread", "trend-line", "cost-range", "sequence-steps", "fact-list"],
        )
        data = render.prepare(self.outline, "M", None, "en")
        self.assertEqual(data["lang"], "en")
        self.assertTrue(data["sample"])
        self.assertEqual(data["sections"][2]["rows"][0]["max"], 1200)
        self.assertNotIn("min", data["sections"][2]["rows"][1])

    def test_filter_operational_lines(self):
        md = """---
author: hidden
---
# Review
## Findings
1. [One](https://example.org/report)
- Two
<!-- hidden -->
~~~py
hidden
~~~
> Template ID: hidden
<script>
hidden
</script>
## Credentials
### Internal
hidden
## More
- Keep this [name](javascript:alert)
| account | password |
| --- | --- |
| hidden | hidden |
"""
        with contextlib.redirect_stderr(io.StringIO()):
            result = markdown_input.parse(md, "en")
        data = json.dumps(result)
        for x in ("hidden", "javascript", "Credentials", "<script>"):
            self.assertNotIn(x, data)
        self.assertEqual(result["sections"][0]["rows"][0]["url"], "https://example.org/report")
        self.assertEqual(result["sections"][1]["rows"][0]["text"], "Keep this name")

    def test_empty_table_cells_and_escaped_pipe(self):
        body = markdown_input.parse("# T\n|Item|A|B|\n|---|---|---|\n|x\\|y|0||\n||2|3|")
        tab = body["sections"][0]
        self.assertEqual(tab["intent"], "table")
        self.assertEqual([r["cells"] for r in tab["rows"]], [["x|y", "0", ""], ["", "2", "3"]])

    def test_source_column(self):
        s = markdown_input.parse(
            "# A\n|Name|Fact|Implication|Source|\n|---|---|---|---|\n|B|C|D|[Study](https://example.org/a)|"
        )
        self.assertEqual(s["sections"][0]["rows"][0]["url"], "https://example.org/a")

    def test_ambiguous_tables(self):
        for rows in ("|A|0|2|", "|A|0|2|\n|B|1|2|3|"):
            d = markdown_input.parse("# Review\n|Name|Other|Currency|\n|---|---|---|\n" + rows)
            self.assertIn(d["sections"][0]["intent"], ("table", "facts"))
        self.assertRaises(ValueError, markdown_input.parse, "# Review\n---")

    def test_mixed_series(self):
        d = self.prepared(
            dict(
                intent="trend",
                rows=[
                    dict(
                        name=name,
                        metric="Time",
                        period="2025-01-0" + str(i),
                        unit="ms",
                        value=i,
                        basis="p95",
                    )
                    for i, name in enumerate(["a", "b", "a"], 1)
                ],
            )
        )
        self.assertEqual(
            layouts.plan(dict(style="T", sections=d["sections"]))["pages"][0]["layout"], "fact-list"
        )

    def test_real_brand_and_injection(self):
        d = self.prepared(
            dict(rows=[dict(text="</script><script>", unused="private")]), unknown="internal"
        )
        serialized = render.script_data(d)
        self.assertNotIn("brand", d)
        self.assertNotIn("</script>", serialized)
        self.assertNotIn("private", serialized)
        self.assertNotIn("internal", serialized)
        t = render.load(render.DEMO)
        t.pop("brand", None)
        t["sample"] = False
        self.src.write_text(json.dumps(t))
        self.assertTrue(render.prepare(self.src)["hideBrand"])

    def test_local_files(self):
        r = dict(caption="Photo", source="Research", asset="../local.png", asset_type="photo")
        d = self.prepared(dict(intent="field", rows=[r]))
        self.assertNotIn("asset", d["sections"][0]["rows"][0])
        r.update(cleared=True)
        self.assertRaises(ValueError, self.prepared, dict(intent="field", rows=[r]))
        for url in [
            "file:///var/report.html",
            "javascript:alert",
            "data:text/html,X",
            "https://user:pass@example.org",
            "https://example.org/?token=secret",
        ]:
            self.assertRaises(ValueError, self.prepared, dict(rows=[dict(text="Read", url=url)]))
        for text in ("用户名: hidden", "api_key: hidden", "文件路径: local"):
            self.assertRaises(ValueError, self.prepared, dict(rows=[dict(text=text)]))

    def test_bad_fields(self):
        for sec in [
            dict(rows=[]),
            dict(intent="unknown", rows=[dict(text="A")]),
            dict(rows=[dict(text="A", id="<>")]),
            dict(intent="table", columns=["x"], rows=[dict(cells=[1, 2])]),
            dict(intent="table", columns=["x"], rows=[dict(cells=[float("nan")])]),
            dict(intent="cost", rows=[dict(max=True)]),
            dict(rows=[dict(notes="Only notes")]),
        ]:
            self.assertRaises(ValueError, self.prepared, sec)

    def test_original_picker_for_markdown(self):
        output = self.base / "result.html"
        with (
            patch.object(sys, "argv", ["render.py", str(self.outline), "--choose", "-o", str(output)]),
            patch("picker.choose", return_value=None) as choose,
            patch.object(render, "assemble", side_effect=render.script_data),
            contextlib.redirect_stdout(io.StringIO()),
        ):
            render.main()
        self.assertEqual(
            json.loads(choose.call_args.args[0]),
            dict(render.prepare(render.DEMO), picker=True, intro=True),
        )
        self.assertEqual(render.load(output)["kind"], "report")

    def test_presentation_is_single_style(self):
        d = render.prepare(self.demo, "F", "深海金橘")
        html = render.assemble(dict(d, presentation=True))
        payload = json.loads(
            re.search('<script id="payload" type="application/json">(.*?)</script>', html, re.S)[1]
        )
        self.assertEqual(list(payload["catalog"]), ["F"])
        self.assertEqual([p["name"] for p in payload["palettes"]], ["深海金橘"])
        self.assertNotIn("@@", html)
        self.assertIn("SIL OPEN FONT LICENSE", html)
        self.assertNotIn("黄油可颂", html)
        self.assertTrue(2 <= html.count("data:font/woff2;base64,") < 35)

    def test_custom_palette_survives_presentation_export(self):
        d = render.prepare(self.outline, "F", "#3347a4 / #ff83ac / #ffd880")
        html = render.assemble(dict(d, presentation=True))
        payload = json.loads(
            re.search('<script id="payload" type="application/json">(.*?)</script>', html, re.S)[1]
        )
        self.assertEqual(payload["palettes"], [d["customPalette"]])
        self.assertEqual(payload["startPalette"], "自选三色组合")
        self.assertEqual(list(payload["catalog"]), ["F"])
        self.assertNotIn("customPalette", payload)
        self.assertEqual(len(render.PALETTES), 96)

    def test_long_paragraph_kept(self):
        lead = "The morning group had less time to collect orders. "
        paragraph = lead + "Long supporting notes. " * 18
        row = markdown_input.parse("# Test\n" + paragraph, "en")["sections"][0]["rows"][0]
        self.assertEqual(row["text"], lead.strip())
        self.assertEqual(row["notes"], paragraph.strip())


if __name__ == "__main__":
    unittest.main()
