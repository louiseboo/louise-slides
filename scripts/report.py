"""Verified content -> a portable, offline report. No sources, paths or extra keys are copied wholesale."""

import copy
import json
import math
import re

from layouts import INTENTS, _width, design_group, plan
from markdown_input import private_line, safe_url
from typography import browser_code

ROW_TEXT = (
    "name",
    "text",
    "display",
    "detail",
    "question",
    "action",
    "criterion",
    "fact",
    "source",
    "implication",
    "hypothesis",
    "measure",
    "target",
    "caption",
    "asset_type",
    "unit",
    "basis",
    "metric",
    "currency",
    "period",
    "start",
    "end",
    "owner",
    "status",
    "group",
    "notes",
    "sub",
)
ROW_NUM = ("value", "min", "max", "duration", "cadence_days", "order")
REPORT_TEXT = ("title", "sub", "period", "team", "brand", "name")


def require(cond, msg):
    if not cond:
        raise ValueError(msg)


def clean(value, field, limit=1500):
    require(isinstance(value, str), field + " must be text")
    require(len(value) <= limit, field + " too long. Split it or move details to notes.")
    require(
        not any(private_line(s) for s in value.splitlines()),
        field + " contains operational or account details. Remove these from the report.",
    )
    return " ".join(value.split())


def common(raw, names):
    result = {}
    for key in names:
        value = raw.get(key)
        if value is None or value == "":
            continue
        limit = (
            20000
            if key == "notes"
            else (64 if key in ("currency", "unit", "asset_type", "status", "group") else 1500)
        )
        if key == "target" and type(value) in (float, int):
            require(abs(value) <= 9007199254740991 and math.isfinite(value), "Invalid target")
            value = str(value)
        s = clean(value, key, limit)
        if s:
            result[key] = s
    return result


def checked_row(row, idx, folder, photo, columns):
    require(isinstance(row, dict), "Each row must be an object")
    item = common(row, ROW_TEXT)
    if "display" in item and "text" not in item:
        item["text"] = item.pop("display")
    for k in ROW_NUM:
        if k not in row:
            continue
        v = row[k]
        if v is None:
            if k == "value":
                item[k] = None
            continue
        require(
            type(v) in (int, float) and abs(v) <= 9007199254740991 and math.isfinite(v),
            k + " requires a finite numeric value or null",
        )
        item[k] = v
    if "requires" in row:
        edges = row["requires"]
        require(
            isinstance(edges, list)
            and all(isinstance(x, str) and re.fullmatch("[A-Za-z0-9_-]{1,52}", x) for x in edges),
            "requires must contain local row IDs",
        )
        item["requires"] = list(dict.fromkeys(edges))
    if columns:
        vals = row.get("cells")
        require(isinstance(vals, list) and len(vals) == len(columns), "table cells must match columns")
        require(
            all(
                x is None
                or isinstance(x, str)
                or (type(x) in (int, float) and abs(x) <= 9007199254740991 and math.isfinite(x))
                for x in vals
            ),
            "invalid cell",
        )
        item["cells"] = [clean(str(x), "cell") if x is not None else "" for x in vals]
    if row.get("url"):
        target = clean(row["url"], "url", 2048)
        require(safe_url(target), "Use http(s) sources with no embedded credentials")
        item["url"] = target
    if "asset" in row and row.get("cleared") is True and row.get("asset_type") in ("diagram", "photo"):
        require(isinstance(row["asset"], str), "asset needs a local image path")
        item["asset"] = row["asset"]
        photo(folder, item, "asset")
        item.update(asset_id="img" + str(idx), cleared=True)
    require(
        any(k not in ("url", "asset_type", "group", "notes", "requires") for k in item),
        "Each row requires readable content.",
    )
    item["id"] = row.get("id", "r" + str(idx))
    return item


def prepare(raw, folder, photo):
    lang = raw.get("lang", "zh-CN")
    require(lang in ("zh-CN", "en"), "lang must be zh-CN or en")
    d = common(raw, REPORT_TEXT)
    require(bool(d.get("title")), "title is required")
    require(_width(d["title"]) <= 120, "Shorten the title and move the detail into sub")
    require(len(d.get("brand", "")) <= 50, "Use a concise brand label")
    sample = raw.get("sample", False)
    require(isinstance(sample, bool), "sample must be boolean")
    require(isinstance(raw.get("sections"), list) and raw["sections"], "Provide sections")
    d.update(lang=lang, kind="report", sample=sample, sections=[])
    if raw.get("hero"):
        require(isinstance(raw["hero"], str), "hero needs a local image path")
        d["hero"] = raw["hero"]
        photo(folder, d, "hero")
    for i, s in enumerate(raw["sections"], 1):
        require(isinstance(s, dict), "Section must be an object")
        kind = s.get("intent", "facts")
        require(kind in INTENTS, "Unknown intent in section " + str(i))
        content = common(s, ("title", "sub", "label", "source", "group", "notes"))
        require(isinstance(s.get("rows"), list) and s["rows"], "Each section needs at least one row")
        content.update(id=s.get("id", "s" + str(i)), intent=kind)
        if kind == "table":
            cols = s.get("columns")
            require(isinstance(cols, list) and 1 <= len(cols) <= 5, "A table takes 1 to 5 columns")
            content["columns"] = [clean(c, "column", 100) for c in cols]
            require(all(content["columns"]), "Empty column name")
        content["rows"] = [
            checked_row(r, n, folder, photo, content.get("columns")) for n, r in enumerate(s["rows"], 1)
        ]
        d["sections"].append(content)
    # Check IDs and ordering before handling any browser selection.
    plan(dict(style="D", sections=d["sections"]))
    return d


def assemble(data, assets, styles, palettes, uri, script_data):
    """Package fonts, colors and the reviewed page plans in a local HTML file."""
    d = copy.deepcopy(data)
    catalog = copy.deepcopy(styles)
    typ = json.loads((assets / "type.json").read_text(encoding="utf-8"))
    # Only decision pages vary by aesthetic. Compute each signature once.
    routes = {}
    for k, style in catalog.items():
        group = design_group(k)
        if group not in routes:
            routes[group] = plan(dict(style=k, sections=d["sections"]))["pages"]
        style.update(type=typ[k], route=group)
    selected = d.pop("customPalette", None)
    design = d.pop("design", None)
    if design:
        d["startStyle"] = design["ref"]
        selected = design["pal"]
    if selected:
        d["startPalette"] = selected["name"]
        palettes = [p for p in palettes if p["name"] != selected["name"]] + [selected]
    code = d.get("startStyle") or "D"
    if d.get("presentation"):
        catalog = {code: catalog[code]}
        routes = {catalog[code]["route"]: routes[catalog[code]["route"]]}
        palettes = [p for p in palettes if p["name"] == d.get("startPalette", catalog[code]["palette"])]
    d.update(catalog=catalog, routes=routes, palettes=palettes)

    def read(p):
        return (assets / p).read_text(encoding="utf-8")

    base = read("styles.css")
    roles = set()
    for k in catalog:
        roles.update(typ[k][v] for v in ("zh", "en", "body", "numbers"))
    roles.update(("Folio Sans", "Folio Note", "Folio Serif"))
    faces = [
        line
        for line in base.splitlines()
        if line.startswith("@font-face") and line.split('"')[1] in roles
    ]
    embedded = re.sub(
        r"@@([\w-]+)@@", lambda m: uri(assets / "fonts" / (m[1] + ".woff2")), "\n".join(faces)
    )
    palette = read("app.js").split("/* PALETTE_START */", 1)[1].split("/* PALETTE_END */", 1)[0]
    # Embedded code and font licensing remains intact in the presentation export.
    license_text = (
        base.split("@font-face")[0]
        + "\n"
        + "\n".join(read("fonts/" + n + ".txt") for n in ("fontLicense", "typeLicense", "additional"))
    )
    values = dict(
        lang=data["lang"],
        fonts=embedded,
        css=read("report.css"),
        license=license_text,
        data=script_data(d),
        engine=palette,
        js=browser_code(assets) + read("report.js"),
    )
    return re.sub(r"@@(\w+)@@", lambda m: values[m[1]], read("report.html"))
