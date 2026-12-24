#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Select report layouts using evidence and explicit relationships, never the author’s job title."""

import argparse
import json
import math
import re
import sys
import unicodedata
from datetime import date
from pathlib import Path


def iso(value):
    if not isinstance(value, str) or not re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", value):
        raise ValueError("Expected YYYY-MM-DD")
    return date.fromisoformat(value)


STYLES = "DBKTCRAMLNJGFHXV"
INTENTS = (
    "decision",
    "evidence",
    "experiment",
    "cost",
    "duration",
    "comparison",
    "trend",
    "sequence",
    "dependency",
    "field",
    "schedule",
    "facts",
    "table",
)
# The limit is a maximum, not a promise that the page will fit.
CAP = {
    "decision-table": 4,
    "decision-spread": 3,
    "decision-panels": 3,
    "evidence-pairs": 3,
    "experiment-figure": 1,
    "experiment-notes": 2,
    "cost-range": 5,
    "cost-ceiling": 5,
    "duration-bars": 5,
    "comparison-table": 5,
    "trend-line": 10,
    "sequence-steps": 4,
    "dependency-map": 6,
    "field-pair": 2,
    "dated-plan": 5,
    "evidence-list": 4,
    "fact-list": 4,
    "data-table": 5,
}


def _has(v):
    return (
        v is not None
        and v is not False
        and (not isinstance(v, str) or bool(v.strip()))
        and v != []
        and v != {}
    )


def _n(v):
    return type(v) in (int, float) and (abs(v) <= 9007199254740991) and math.isfinite(v)


def _all(rows, *keys):
    return all(_has(r.get(k)) for r in rows for k in keys)


def _same(rows, *keys):
    return _all(rows, *keys) and all(all(r[k] == rows[0][k] for r in rows) for k in keys)


def _dates(r):
    try:
        return iso(r["start"]) <= iso(r["end"])
    except (KeyError, TypeError, ValueError):
        return False


def _graph(rows):
    ids = {v["id"] for v in rows}
    edges = {v["id"]: v.get("requires") for v in rows}
    if not all(
        isinstance(a, list) and all(isinstance(x, str) and x in ids for x in a) for a in edges.values()
    ):
        return False
    if not any(edges.values()):
        return False
    while ids:
        roots = {x for x in ids if not set(edges[x]).intersection(ids)}
        if not roots:
            return False
        ids -= roots
    return True


def design_group(style):
    if style in "AMLG":
        return "spread"
    if style in "JFHXV":
        return "panels"
    return "table"


def select(intent, rows, style):
    if intent == "facts":
        return "fact-list", None
    if intent == "table":
        return "data-table", None
    if intent == "decision":
        if not _all(rows, "action", "criterion"):
            return "fact-list", "Each decision needs an action and a decision criterion."
        if len(rows) == 1:
            return "decision-spread", None
        if len(rows) > 3:
            return "decision-table", None
        return "decision-" + design_group(style), None
    if intent == "evidence":
        if _all(rows, "fact", "implication", "source"):
            return "evidence-pairs", None
        return (
            "evidence-list",
            "Missing implication or provenance. Keep statements attributed and mark unverified material.",
        )
    if intent == "experiment":
        if not _all(rows, "hypothesis", "measure"):
            return "fact-list", "Show the unanswered test question. Do not infer results."
        if _all(rows, "asset_id") and all(
            r.get("asset_type") in ("photo", "diagram") and r.get("cleared") is True for r in rows
        ):
            return "experiment-figure", None
        return "experiment-notes", "No approved image or diagram. Use text."
    if intent == "cost":
        if not _same(rows, "currency", "basis"):
            return "fact-list", "Separate currencies or cost bases before comparing."
        for r in rows:
            lo, hi = r.get("min"), r.get("max")
            if not _n(hi) or hi < 0 or (lo is not None and (not _n(lo) or lo < 0 or lo > hi)):
                return "fact-list", "An invalid or missing bound prevents plotting."
        if all(r.get("min") is None for r in rows):
            return "cost-ceiling", None
        return "cost-range", None
    if intent == "duration":
        if _same(rows, "unit") and all(_n(r.get("duration")) and r["duration"] > 0 for r in rows):
            return "duration-bars", None
        return "fact-list", "Durations need a common unit and positive values."
    if intent == "schedule":
        if all(_dates(r) for r in rows):
            return "dated-plan", None
        k, _ = select("duration", rows, style)
        return k, "Start/end dates are missing or invalid. No calendar positions."
    if intent == "comparison":
        if (
            len(rows) >= 2
            and _same(rows, "metric", "unit", "basis", "period")
            and all(_n(r.get("value")) for r in rows)
        ):
            return "comparison-table", None
        return (
            "fact-list",
            "Keep values in their original context. Unit, basis or period differs or is missing.",
        )
    if intent == "trend":
        try:
            periods = [iso(r["period"]) for r in rows]
        except (ValueError, KeyError, TypeError):
            periods = []
        cadence = [r.get("cadence_days") for r in rows]
        regular = all(n is None for n in cadence) or (
            _same(rows, "cadence_days")
            and type(cadence[0]) is int
            and cadence[0] > 0
            and all((b - a).days == cadence[0] for a, b in zip(periods, periods[1:]))
        )
        one_series = len({r.get("name") for r in rows}) == 1
        if (
            regular
            and one_series
            and len(periods) >= 3
            and sorted(set(periods)) == periods
            and _same(rows, "metric", "unit", "basis")
            and all(_n(r.get("value")) for r in rows)
        ):
            return "trend-line", None
        return (
            "fact-list",
            "Require a single series of at least three ordered dated points with matching cadence if given, metric, basis and unit.",
        )
    if intent == "sequence":
        if (
            len(rows) > 1
            and all(type(r.get("order")) is int for r in rows)
            and [r["order"] for r in rows] == sorted(set(r["order"] for r in rows))
        ):
            return "sequence-steps", None
        return "fact-list", "No verified order. Keep items parallel."
    if intent == "dependency":
        if len(rows) <= 6 and _graph(rows):
            return "dependency-map", None
        return (
            "fact-list",
            "Dependencies missing, unresolved, cyclic or too dense. Show explicit relationships in text.",
        )
    if intent == "field":
        if _all(rows, "asset_id", "caption", "source") and all(
            r.get("asset_type") == "photo" and r.get("cleared") is True for r in rows
        ):
            return "field-pair", None
        return (
            "evidence-list",
            "No cleared field photo with caption and source. Keep a visit checklist.",
        )
    raise ValueError("Unsupported intent")


def _width(s):
    return sum(1 if unicodedata.east_asian_width(c) in ("W", "F") else 0.55 for c in str(s))


def _chunks(a, n):
    # Balance split groups to avoid a one-row final slide where possible.
    count = math.ceil(len(a) / n)
    size, extra = divmod(len(a), count)
    start = 0
    for pos in range(count):
        end = start + size + (pos < extra)
        yield a[start:end]
        start = end


def plan(spec):
    if not isinstance(spec, dict):
        raise ValueError("Plan must be an object")
    style = spec.get("style")
    if not isinstance(style, str) or len(style) != 1 or style not in STYLES:
        raise ValueError("Unknown style ID")
    if not isinstance(spec.get("sections"), list) or not spec["sections"]:
        raise ValueError("Supply at least one section")
    result = {"style": style, "pages": [], "checks": []}
    seen = set()
    for sec in spec["sections"]:
        if not isinstance(sec, dict):
            raise ValueError("Each section must be an object")
        key = sec.get("id")
        intent = sec.get("intent")
        rows = sec.get("rows")
        if not isinstance(key, str) or not re.fullmatch(r"[A-Za-z0-9_-]{1,52}", key) or key in seen:
            raise ValueError("Section IDs must be unique ASCII identifiers")
        seen.add(key)
        if intent not in INTENTS:
            raise ValueError("Unknown intent in " + key)
        if (
            not isinstance(rows, list)
            or not rows
            or not all(
                isinstance(r, dict)
                and isinstance(r.get("id"), str)
                and re.fullmatch(r"[A-Za-z0-9_-]{1,52}", r["id"])
                for r in rows
            )
        ):
            raise ValueError("Supply nonempty rows with safe ASCII ids in " + key)
        if len({r["id"] for r in rows}) != len(rows):
            raise ValueError("Duplicate row ID in " + key)
        layout, reason = select(intent, rows, style)
        lengths = [_width(r.get("display", "")) for r in rows]
        cap = CAP[layout]
        if reason:
            result["checks"].append([key, reason])
        if max(lengths) > 48:
            if layout in ("dependency-map", "trend-line"):
                layout = "fact-list"
            cap = min(2, CAP[layout])
            result["checks"].append(
                [
                    key,
                    "Move supporting text to reading view. Retain units, negatives and source links. Measure again.",
                ]
            )
        if layout not in ("trend-line", "dependency-map"):
            width = max(
                (
                    _width(r.get("name", ""))
                    + sum(
                        _width(r.get(key, ""))
                        for key in (
                            "action",
                            "criterion",
                            "fact",
                            "implication",
                            "hypothesis",
                            "measure",
                            "text",
                            "question",
                            "detail",
                        )
                    )
                    + sum(_width(v) for v in r.get("cells", []))
                )
                for r in rows
            )
            if width > 145:
                cap = 1
            elif width > 82:
                cap = min(cap, 2)
            elif width > 55:
                cap = min(cap, 3)
        if layout == "trend-line" and len(rows) > cap:
            layout = "fact-list"
            cap = CAP[layout]
            result["checks"].append(
                [
                    key,
                    "A long series needs a separate chart with one continuous scale. Keep all points in the evidence list.",
                ]
            )
        groups = list(_chunks(rows, cap))
        for i, group in enumerate(groups, 1):
            result["pages"].append(
                {
                    "section": key,
                    "intent": intent,
                    "layout": layout,
                    "part": i,
                    "parts": len(groups),
                    "ids": [r["id"] for r in group],
                }
            )
    return result


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("file", type=Path, help="Path to a verified JSON layout brief")
    args = ap.parse_args()
    try:
        print(
            json.dumps(
                plan(json.loads(args.file.read_text(encoding="utf-8"))), indent=2, ensure_ascii=False
            )
        )
    except (ValueError, OSError) as ex:
        print(str(ex), file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
