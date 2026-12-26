"""Shared break boundaries for Markdown, report pages and the original gallery."""

import json
import re

# These non-capturing patterns run in both Python and the browser. Keep the
# suffix list explicit so a number cannot absorb the next English word.
SPACE = r"[ \u00a0\u202f]?"
CURRENCY = r"(?:NT\$|US\$|HK\$|CNY|RMB|USD|EUR|HKD|JPY|GBP|[¥$￥£€])"
NUMBER = r"[0-9]+(?:[.,:/][0-9]+)*"
UNIT = (
    r"(?:个百分点|百分[点比]|个工作日|家写字楼店|家社区店|家门店|家店|万[元件]|亿元|"
    r"分钟|小时|毫升|千克|公斤|毫克|千卡|千焦|毫秒|厘米|毫米|公里|"
    r"[个周日天家元万件份条年月秒页人倍次单分店张瓶场杯包%‰％℃℉克升米]|"
    r"(?:°[CF]|mL|mg|kg|g|L|oz|lb|kcal|kJ|ms|px|[KMGT]B|pp|bps|km|cm|mm|"
    r"m|s|min|h|hr|hrs|SKU|CNY|RMB|USD|EUR|HKD|JPY|GBP)(?![a-zA-Z0-9_]))"
)
QUANTITY = (
    rf"(?:[≤≥≈±]{SPACE})?(?:[+−-]{SPACE})?(?:{CURRENCY}{SPACE})?(?:[+−-])?{NUMBER}"
    rf"(?:{SPACE}[-–—~～]{SPACE}(?:{CURRENCY}{SPACE})?[+−-]?{NUMBER})*"
    rf"(?:{SPACE}{UNIT})?"
)
LATIN = r"[A-Za-z][A-Za-z0-9]*(?:[.&/’'\-][A-Za-z0-9]+)*"
RUNS = re.compile(rf"({QUANTITY})|({LATIN})", re.I | re.ASCII)


def break_before(text, cut):
    """Avoid splitting a short name or measurement across two source rows."""
    for match in RUNS.finditer(text):
        if match.start() >= cut:
            break
        if cut < match.end():
            # An unbounded identifier needs a hard break to guarantee progress.
            return match.start() or cut
    return cut


def browser_code(assets):
    code = (assets / "typography.js").read_text(encoding="utf-8")
    return code.replace('"@@quantity@@"', json.dumps(QUANTITY)).replace('"@@latin@@"', json.dumps(LATIN)) + "\n"
