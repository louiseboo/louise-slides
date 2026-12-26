"""Read common Markdown outlines without executing HTML or loading remote media."""

import re
import sys
from urllib.parse import urlsplit

from layouts import _width
from typography import break_before

_HEAD = re.compile(r"^(#{1,6})[ \t]+(.+?)\s*#*$")
_LINK = re.compile(r"!?\[([^\]]*)\]\(([^)\s]+)(?:\s+[^)]*)?\)")
_BULLET = re.compile(r"^(?:[-*+]\s+|\d+[.、)]\s+)")
_SKIP = re.compile(
    r"^(?:(?:附录|appendix)\s*[a-z0-9一二三四五]*[\s·:：-]*)?(?:采集日志|账号信息|运行日志|登录信息|检索日志|抓取日志|调试记录|提示词|工具调用|操作日志|生成记录|生成信息|凭据|查询日志|采集记录|操作记录|debug log|run log|credentials|generation metadata)(?:[\s:：·/]|$)",
    re.I,
)
_PRIVATE = re.compile(
    r"(?:用户名|登录[态名账]|登陆[态名账]|(?:采集|登录|登陆|使用|当前|微信|平台|授权|来源)账号|[密口]码\s*[:：=]|访问令牌|(?:^|[\s|>])(?:账号|邮箱|account|user(?:name)?|api[_ -]?key|authorization|password|access[_ -]?token|cookie|bearer|secret|session[_ -]?id)\s*[:：=]|(?:file://|/Users/|/home/|[A-Z]:\\Users\\)|\b(?:access_token|api_key|api-key|token|auth|signature|password)=)",
    re.I,
)
_OPS = re.compile(
    r"^(?:补跑|采集时间|生成时间|模型版本|运行环境|制作工具|工具版本|模板名(?:称)?|默认配色|主题配色|色号|模板编号|文件路径|运行路径|生成耗时|原始路径|版本哈希|渲染器|template (?:name|id)|palette|generated (?:by|at)|run id)\s*[:：|·\-]",
    re.I,
)


def private_line(s):
    cleaned = s.lstrip(" >-#*_~").replace("**", "").replace("__", "").replace(chr(96), "")
    return bool(_PRIVATE.search(cleaned) or _OPS.search(cleaned))


def safe_url(s):
    try:
        u = urlsplit(s)
        return (
            u.scheme in ("http", "https")
            and bool(u.hostname)
            and u.username is None
            and u.password is None
            and not re.search(r"[\s<>\\\x00-\x1f]", s)
            and not private_line(s)
        )
    except (ValueError, TypeError):
        return False


def plain(text):
    text = _LINK.sub(lambda m: m[1], text)
    text = re.sub(r"</?[A-Za-z][^<>\n]{0,200}>", "", text)
    text = text.replace("**", "").replace(chr(96), "").replace("~~", "")
    return re.sub(r"\s+", " ", text).strip()


def split_text(text, limit=104):
    """Split at a complete clause if possible."""
    while _width(text) > limit:
        size = 0
        for cut, ch in enumerate(text):
            size += _width(ch)
            if size > limit:
                break
        hints = [m.end() for m in re.finditer(r"[。！？、，；,!?;]|\.\s|\s+", text[:cut])]
        if hints and hints[-1] > cut * 0.44:
            cut = hints[-1]
        cut = break_before(text, cut)
        yield text[:cut].strip()
        text = text[cut:].strip()
    if text:
        yield text


# Infer semantics only from explicit column names.
_KEYS = {
    "name": "项目|任务|工作项|名称|对象|提议|品牌|供应商|市场|环节|name|task|item|brand|vendor",
    "action": "行动|具体动作|建议动作|建议|action",
    "criterion": "标准|判断标准|成功标准|验收标准|criterion|criteria",
    "fact": "现象|事实|观察|fact|observation",
    "source": "来源|出处|source",
    "implication": "启发|启示|推论|implication",
    "hypothesis": "假设|试验假设|hypothesis",
    "measure": "验证方式|验证指标|measure",
    "target": "目标|target",
    "start": "开始日期|开始日|起日|start|start date",
    "end": "结束日期|结束日|截止日|end|end date",
    "unit": "单位|unit",
    "duration": "时长|工期|duration",
    "currency": "币种|currency",
    "min": "下限|最低价|min",
    "max": "上限|最高价|max",
    "basis": "口径|统计口径|费用口径|basis",
    "metric": "指标|metric",
    "period": "周期|日期|统计周期|period|date",
    "value": "数值|value",
    "order": "步骤序号|order",
    "requires": "前置依赖|requires",
    "id": "编号|id",
    "owner": "负责人|owner",
    "cadence_days": "间隔天数|cadence_days",
    "status": "状态|status",
}
_BY_KEY = {s: k for k, names in _KEYS.items() for s in names.split("|")}
_CANDIDATES = [
    ("decision", {"name", "action", "criterion"}),
    ("evidence", {"name", "fact", "implication", "source"}),
    ("experiment", {"name", "hypothesis", "measure"}),
    ("dependency", {"id", "name", "requires"}),
    ("sequence", {"name", "order"}),
    ("schedule", {"name", "start", "end"}),
    ("duration", {"name", "duration", "unit"}),
    ("cost", {"name", "currency", "max", "basis"}),
    ("trend", {"metric", "period", "unit", "basis", "value"}),
]
_NUMBERS = {"duration", "max", "min", "value", "order", "cadence_days"}


def _typed(columns, values):
    keys = [_BY_KEY.get(k.casefold()) for k in columns]
    if None in keys or len(keys) != len(set(keys)):
        return
    candidates = [n for n, need in _CANDIDATES if need.issubset(keys)]
    if candidates == ["schedule", "duration"]:
        candidates = ["schedule"]
    if len(candidates) != 1:
        return
    kind = candidates[0]
    items = []
    for row in values:
        v = {}
        for key, cell in zip(keys, row):
            if cell in ("", "—", "–", "-", "N/A", "待定", "未提供"):
                if key == "requires":
                    return
                if key == "value":
                    v[key] = None
                if cell not in ("", "—", "–", "-") and key != "value":
                    return
                continue
            if key in _NUMBERS:
                if not re.fullmatch(r"[+-]?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?", cell):
                    return
                v[key] = (float if "." in cell else int)(cell.replace(",", ""))
                if abs(v[key]) > 9007199254740991:
                    return
            elif key == "requires":
                v[key] = (
                    []
                    if cell.lower() in ("[]", "无", "none")
                    else [x.strip() for x in re.split("[,，、]", cell)]
                )
            else:
                v[key] = cell
        if "id" in v and not re.fullmatch("[A-Za-z0-9_-]{1,52}", v["id"]):
            return
        if "source" in v and safe_url(v["source"]):
            v["url"] = v["source"]
        if not v or not any(k not in ("id", "requires", "url") for k in v):
            return
        items.append(v)
    if kind == "trend" and len(set(r.get("period") for r in items)) == 1 and "name" in keys:
        kind = "comparison"
    if len({r.get("id", "r" + str(i)) for i, r in enumerate(items, 1)}) < len(items):
        return
    return dict(intent=kind, rows=items)


def _cells(line):
    raw = line.strip()
    if raw.startswith("|"):
        raw = raw[1:]
    if raw.endswith("|") and not raw.endswith(r"\|"):
        raw = raw[:-1]
    return [plain(v.replace(r"\|", "|")) for v in re.split(r"(?<!\\)\|", raw)]


def parse(text, lang="zh-CN"):
    """Read an outline without importing front matter, logs, code fences or raw HTML."""
    lines = text.lstrip("\ufeff").splitlines()
    title = ""
    topic = ""
    parts = []
    pending = []
    dropped = 0
    skip = 0
    fence = ""
    comment = False

    def flush():
        nonlocal pending
        if pending:
            parts.append(dict(intent="facts", title=topic or title, rows=pending))
            pending = []

    i = 0
    if lines and lines[0].strip() == "---":
        stop = next((n for n in range(1, len(lines)) if lines[n].strip() in ("---", "...")), None)
        if stop is not None:
            i = stop + 1
            dropped += 1
    while i < len(lines):
        line = lines[i].strip()
        i += 1
        if comment:
            if "-->" in line:
                comment = False
            continue
        if "<!--" in line:
            comment = "-->" not in line
            line = line.split("<!--", 1)[0].strip()
        if line.startswith(("~~~", chr(96) * 3)):
            if not fence:
                fence = line[:3]
                dropped += 1
            elif line.startswith(fence):
                fence = ""
            continue
        if fence or not line:
            continue
        head = _HEAD.match(line)
        if head:
            depth = len(head[1])
            if skip and depth > skip:
                continue
            skip = 0
            name = plain(head[2])
            if _SKIP.search(name) or private_line(name):
                skip = depth
                dropped += 1
                continue
            flush()
            if depth == 1 and not title:
                title = re.sub(
                    r"^(?:WorkBuddy|Antigravity|Codex|Louise Slides)\s*[·|/—-]\s*", "", name, flags=re.I
                )
                continue
            topic = name
            continue
        if skip:
            continue
        embedded = re.match(r"^<(script|style|iframe|object|embed|svg|html)\b", line, re.I)
        if embedded:
            token = embedded[1].lower()
            while "</" + token not in line.lower() and i < len(lines):
                line = lines[i]
                i += 1
            dropped += 1
            continue
        if re.fullmatch(r"(?:[-*_]\s*){3,}", line):
            continue
        if (
            "|" in line
            and i < len(lines)
            and "|" in lines[i]
            and all(re.fullmatch(r":?-{2,}:?", v) for v in _cells(lines[i]))
        ):
            flush()
            header = _cells(line)
            i += 1
            values = []
            reject = private_line(line) or any(
                re.search(
                    r"^(?:用户名|账号|登录|密码|凭据|account|username|credential|token|password)",
                    c,
                    re.I,
                )
                for c in header
            )
            if reject:
                dropped += 1
            while i < len(lines) and "|" in lines[i] and not lines[i].strip().startswith("#"):
                raw = lines[i]
                i += 1
                if reject or private_line(raw):
                    dropped += 1
                    continue
                cells = _cells(raw)
                # Preserve the destination of a source link without following it.
                if len(cells) == len(header):
                    for m in _LINK.finditer(raw):
                        if safe_url(m[2]):
                            source_col = next(
                                (
                                    n
                                    for n, k in enumerate(header)
                                    if _BY_KEY.get(k.casefold()) == "source" and cells[n] == plain(m[1])
                                ),
                                None,
                            )
                            if source_col is not None:
                                cells[source_col] = m[2]
                values.append(cells)
            if values:
                consistent = all(len(row) == len(header) for row in values)
                group = _typed(header, values) if consistent else None
                if not group and consistent and 1 < len(header) <= 5 and all(header):
                    group = dict(intent="table", columns=header, rows=[dict(cells=r) for r in values])
                if not group:
                    group = dict(
                        intent="facts",
                        rows=[
                            dict(
                                text=" · ".join(
                                    (header[n] + " — " if n < len(header) else "") + v
                                    for n, v in enumerate(r)
                                )
                            )
                            for r in values
                        ],
                    )
                parts.append(dict(title=topic or title, **group))
            continue
        if line.startswith(">"):
            chunks = re.split(r"[｜|]", line)
            kept = []
            for chunk in chunks:
                if re.search(
                    r"(?:补跑|采集时间|采集日期|运行环境|生成于|执行时间|线上浏览版|账号|登录|生成工具)",
                    chunk,
                ) or private_line(chunk):
                    dropped += 1
                else:
                    kept.append(chunk)
            line = " · ".join(c.strip() for c in kept)
        if re.search(r"^(?:\*+.*[·|]\s*|>\s*)(?:WorkBuddy|Codex|Antigravity)\s*[·|]", line, re.I):
            dropped += 1
            continue
        if private_line(line) or _SKIP.match(plain(line)):
            dropped += 1
            continue
        links = [m[2] for m in _LINK.finditer(line) if safe_url(m[2]) and not m[0].startswith("!")]
        raw = plain(_BULLET.sub("", line).lstrip("> "))
        if not raw or private_line(raw):
            dropped += 1
            continue
        # For a long paragraph use complete opening sentences only. The reader
        # and print appendix keep the exact normalized paragraph.
        lead = re.match(r"^(.{12,125}?[。！？]|.{18,185}?[.!?](?=\s|$))", raw)
        if _width(raw) > 95 and lead and _width(lead[1]) <= 100 and len(raw) <= 18000:
            items = [dict(text=lead[1], notes=raw)]
        else:
            items = [dict(text=t) for t in split_text(raw, 135)]
        if links and items:
            items[0]["url"] = links[0]
        pending.extend(items)
    flush()
    if not title:
        title = next((s["title"] for s in parts if s["title"]), None)
    if not title and parts:
        title = "Report" if lang == "en" else "汇报"
    if not parts:
        raise ValueError("Markdown has no readable body. Supply headings and business content.")
    if dropped:
        print(
            "Markdown: excluded metadata, code or operational lines. Review before sharing.",
            file=sys.stderr,
        )
    sample = bool(
        re.search(
            r"(?:^|[ ·（(\[|])(?:模拟案例|模拟数据|illustrative data|sample data|demo data)(?:$|[ ）)\]|])",
            title,
            re.I,
        )
    )
    return dict(title=title, lang=lang, sections=parts, sample=sample)
