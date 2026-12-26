"""Regression checks for source splits and the shared browser matcher."""
import json
from pathlib import Path
import re
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from markdown_input import split_text
from typography import LATIN, QUANTITY, break_before, browser_code


class TypographyTests(unittest.TestCase):
    def test_amounts_and_units(self):
        for value in (
            "250 mL", "12.5 g", "180 °C", "180 ℃", "480 ms", "128 GB", "15 分钟",
            "+3.8 pp", "8,000–12,000 元", "¥12,800.50", "5 kg", "2.4 km", "240 毫升",
            "0.5 个百分点", "1.25 L", "2,500 USD", "128 MB", "2026 年", "−1.2%",
            "US$ 18.50", "≥ 3 天", "3\u00a0mL", "12\u202fkg", "09:30", "2026-03-16",
        ):
            with self.subTest(value=value):
                self.assertIsNotNone(re.fullmatch(QUANTITY, value, re.I | re.ASCII))
                for cut in range(1, len(value)):
                    self.assertEqual(break_before("值为" + value + "。", 2 + cut), 2)

    def test_suffix_is_not_a_word_prefix(self):
        for phrase in ("15 minutes", "8 market segments", "32 groups", "29 USDx", "21 Links"):
            self.assertEqual(re.match(QUANTITY, phrase, re.I | re.ASCII)[0], phrase.split()[0])

    def test_identifiers_and_punctuation(self):
        for word in ("Q3", "P95", "R&D", "O'Neil", "API/v2", "A/B", "M2-Pro"):
            self.assertIsNotNone(re.fullmatch(LATIN, word))
            self.assertEqual(break_before("看" + word, 2), 1)
        self.assertEqual(break_before("杯装 250 mL，下一项", 9), 9)

    def test_markdown_does_not_split_at_space_or_thousands_separator(self):
        for value in ("250 mL", "12.5 g", "180 °C", "US$ 8,000", "15 分钟", "Q3", "P95"):
            source = "一二三四五六七八九" + value + "以及其他规格"
            parts = list(split_text(source, limit=10 if value in ("Q3", "P95") else 11))
            self.assertGreater(len(parts), 1)
            self.assertIn(value, parts[1])
            self.assertEqual("".join(parts), source)

    def test_unbroken_identifier_terminates(self):
        text = "A" * 140
        parts = list(split_text(text, limit=12))
        self.assertTrue(all(parts))
        self.assertEqual("".join(parts), text)

    def test_embedded_expressions_match_the_source(self):
        script = browser_code(ROOT / "assets")
        self.assertNotIn("@@", script)
        for pattern in (QUANTITY, LATIN):
            self.assertIn(json.dumps(pattern), script)

    def test_type_profiles(self):
        data = json.loads((ROOT / "assets" / "type.json").read_text(encoding="utf-8"))
        self.assertEqual(len(data), 16)
        for key in ("bodyScale", "numberScale"):
            self.assertGreater(len({d[key] for d in data.values()}), 2)
            self.assertTrue(all(.9 <= d[key] <= 1.1 for d in data.values()))
