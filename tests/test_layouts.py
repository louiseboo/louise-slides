# -*- coding: utf-8 -*-
import json
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from layouts import STYLES, plan


def prep(intent, items, style="M"):
    rows = [dict({"id": "i" + str(i)}, **v) for i, v in enumerate(items)]
    return dict(style=style, sections=[dict(id="a", intent=intent, rows=rows)])


def result(*a):
    return plan(prep(*a))["pages"]


def chosen(*a):
    return result(*a)[0]["layout"]


class LayoutChecks(unittest.TestCase):
    def test_styles(self):
        d = [dict(action="a", criterion="c")] * 3
        self.assertEqual(
            {chosen("decision", d, k) for k in STYLES},
            {"decision-table", "decision-panels", "decision-spread"},
        )
        self.assertEqual(chosen("decision", [{}]), "fact-list")

    def test_split(self):
        for n in range(1, 47):
            pages = result("decision", [dict(action="a", criterion="c")] * n)
            self.assertEqual([i for p in pages for i in p["ids"]], ["i" + str(i) for i in range(n)])
            self.assertLessEqual(max(len(p["ids"]) for p in pages), 4)

    def test_latin_cjk(self):
        rows = [
            dict(fact="E", source="ref", implication="i", display="批准/Approved 88.9% · 1,200 元 " * 4)
        ] * 5
        self.assertEqual(len(result("evidence", rows)), 3)

    def test_money(self):
        d = {"currency": "CNY", "basis": "estimate", "max": 20}
        self.assertEqual(chosen("cost", [d]), "cost-ceiling")
        self.assertEqual(chosen("cost", [dict(d, min=0), d]), "cost-range")
        for r in (
            dict(d, min=30),
            dict(d, min=False),
            dict(d, max=-1),
            dict(d, max=float("nan")),
            dict(d, currency="EUR"),
            dict(d, basis="actual"),
        ):
            self.assertEqual(chosen("cost", [d, r]), "fact-list")

    def test_calendar(self):
        d = {"unit": "day", "duration": 14}
        self.assertEqual(chosen("schedule", [d]), "duration-bars")
        self.assertEqual(
            chosen("schedule", [dict(d, start="2024-03-01", end="2024-03-14")]), "dated-plan"
        )
        self.assertEqual(
            chosen("schedule", [dict(d, start="2024-03-15", end="2024-03-14")]), "duration-bars"
        )
        self.assertEqual(chosen("duration", [d, dict(d, unit="wk")]), "fact-list")

    def test_dependencies(self):
        self.assertEqual(
            chosen("dependency", [dict(requires=[]), dict(requires=["i0"])]), "dependency-map"
        )
        for r in (
            [dict(requires=["i1"]), dict(requires=["i0"])],
            [{}, {}],
            [{}, dict(requires=["missing"])],
        ):
            self.assertEqual(chosen("dependency", r), "fact-list")

    def test_order(self):
        self.assertEqual(chosen("sequence", [dict(order=1), dict(order=2)]), "sequence-steps")
        for k in (0, 1, None):
            self.assertEqual(chosen("sequence", [dict(order=1), dict(order=k)]), "fact-list")

    def test_metrics(self):
        row = dict(metric="T", period="2026-01-01", unit="s", basis="p90", value=0)
        self.assertEqual(chosen("comparison", [row, row]), "comparison-table")
        self.assertEqual(chosen("comparison", [row, dict(row, basis="p99")]), "fact-list")
        arr = [dict(row, period="2026-01-0" + str(i)) for i in range(1, 5)]
        self.assertEqual(chosen("trend", arr), "trend-line")
        for x in (
            arr[:2],
            arr[::-1],
            arr + [row],
            arr + [dict(row, period="2026-02-31")],
            arr + [dict(row, period="2026-02-01", value=None)],
        ):
            self.assertEqual(chosen("trend", x), "fact-list")

    def test_media(self):
        row = dict(
            asset_id="fig",
            asset_type="diagram",
            hypothesis="q",
            measure="m",
            caption="image",
            source="ref",
            cleared=True,
        )
        self.assertEqual(chosen("experiment", [row]), "experiment-figure")
        self.assertEqual(chosen("experiment", [dict(row, cleared=False)]), "experiment-notes")
        self.assertEqual(chosen("field", [row]), "evidence-list")
        self.assertEqual(chosen("field", [dict(row, asset_type="photo")]), "field-pair")

    def test_metadata_not_copied(self):
        request = prep(
            "evidence", [dict(fact="confidential body", source="log/test", implication="free text")]
        )
        output = json.dumps(plan(request))
        self.assertNotIn("confidential", output)
        self.assertNotIn("log/test", output)

    def test_missing_middle_period(self):
        series = [
            dict(
                metric="clicks",
                period="2026-02-" + day,
                unit="count",
                basis="weekly",
                value=10,
                cadence_days=7,
            )
            for day in ("01", "08", "15", "22")
        ]
        self.assertEqual(chosen("trend", series), "trend-line")
        self.assertEqual(chosen("trend", series[:2] + series[3:]), "fact-list")

    def test_partial_graph(self):
        self.assertEqual(chosen("dependency", [{}, dict(requires=["i0"])]), "fact-list")

    def test_mixed_metrics(self):
        row = dict(metric="net", unit="CNY", value=100, period="Q1", basis="actual")
        self.assertEqual(chosen("comparison", [row, dict(row, metric="gross")]), "fact-list")

    def test_bad_inputs(self):
        for invalid in (
            {},
            None,
            prep("decision", []),
            prep("cost", [dict(id="<x>")]),
            prep("unknown", [{}]),
            prep("comparison", [{}, dict(id="i0")]),
            prep("decision", [{}], "Z"),
        ):
            self.assertRaises(ValueError, plan, invalid)


if __name__ == "__main__":
    unittest.main()
