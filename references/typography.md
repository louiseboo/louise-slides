# 中英混排与换行 · Mixed type

## 先看真实标题

把用户自己的中英文标题、产品名和最密的一行数字放在一起读。用标准封面选风格，再检查这些文字在报告里的效果。保留每套模板的字体组合和品牌色。

- **字形**　在 [type.json](../assets/type.json) 里，`zh` 和 `en` 分别管中文与英文标题，`body` 管英文正文，`numbers` 管数字。长段中文先保证易读。混排正文用 `bodyScale` 和 `numberScale` 微调字母与数字的相对大小，标题保留原本的字形比例。遇到缺字，核对设备实际显示的字形。
- **间距**　中文紧邻英文或数字时由版式补空隙。已有的空格照原文保留。不要往产品名、料号和计算结果里手动塞空格。
- **断行**　检查 `250 mL`、`12.5 g`、`180 °C`、`+3.8 pp` 和 `¥8,000–12,000` 这样的组合。数字和单位尽量一起换到下一行。日期、价格、缩写、英文撇号和正负号都要与原文核对。无法识别的新单位要单独检查。
- **层次**　先读标题，再看图表标注和说明。标题多出一个字时优先精简语句，长表分组或分页。不要为了塞进一行而把整张幻灯片的字号调小。
- **证据**　现场照片的重点要完整。换主题后检查底纸、标记和图表是否同步换色，照片里的产品颜色应保持自然。

## Browser check

Run this in the built gallery or editable report after selecting the design. Use it at the actual presentation size and again at phone width. Browser automation can evaluate it directly.

```js
await document.fonts.ready
await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
window.louiseSlidesCheck()
```

The check returns page numbers and element names locally. It does not transmit report content.

| Result | What to look at |
| --- | --- |
| `checked` and `total` | Confirm the number of measured pages. The gallery checks the current set of covers or thumbnails. On a narrow phone the editor checks the visible slide. Navigate through the rest. |
| `fonts` | Font faces that failed to load. An empty list cannot rule out fallback on individual glyphs. |
| `overflow` | Inspect the named box for clipped text. Check long product names, table headings and source labels. |
| `split-run` | Check the quantity or word that crossed lines. Rephrase the surrounding words or widen the column by choosing a simpler content structure. |
| `short-last-line` | Review the last line of a Chinese title. Keep deliberate display lettering if it reads naturally. |
| `summary` | The page uses a shorter view. Verify the full record in 阅读 or Read and describe what was shortened. |

These are review prompts. They cannot judge optical balance, verify the source data or certify every screen. Read the exported HTML once more, including notes and links, before delivery.
