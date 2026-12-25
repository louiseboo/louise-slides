# 产品与周报的固定输入格式

遇到调研、经营分析、费用、测试、路线图或普通 Markdown，请先看[通用报告](reports.md)。本页用于需要在原版编辑器逐项修改的产品页和周报页。

从 [产品与周报](../examples/product.json) 或 [独立周报](../examples/weekly.json) 复制结构。内容与设计分开传递。真实报告使用 `"sample": false`，默认即为 false。`brand` 是 1–16 字符的展示名称。照片会直接嵌入输出，请先清理不想分享的图片元数据。文件名相对于 JSON 所在目录，不可向上越界。每张支持 PNG、JPEG、WebP，最大 15 MiB。

## 选页

- 有产品字段且没有 sections 时生成封面、图解、数据和决策。有 `photo` 时增加现场。`hero` 是封面图，`photo` 是现场图，`ratio` 是现场图宽高比。`sample` 与 `art: food` 同时开启才允许无实拍的食品示例现场。没有主图的真实报告显示几何线稿。
- 只有 `weekly` 时生成复盘、进度、安排。两块都提供时按产品、周报的顺序组合，最多八页。
- 产品页要求标题、副标题、团队、汇报人，三步 `process`、两组 `labels`、三项 `stats`、三条 `steps`，以及示例中的各页结论与口径。现场页需两条 `obs`。每个数据行依次写指标名、基准百分数、比较百分数，如 `["完成率",62,76]`。差值为比较减去基准，单位为百分点。`metric` 是数据列标题，最多六个字。金额和人数不适用此图。
- 周报要求 `projects` 一至五行，每行含项目、阶段、进度、状态、负责人、日期。「已通过」、Passed 和 Approved 计为通过，英文忽略大小写。`prior` 和 `priorTotal` 表示上一周期的通过数与总数，`target` 为整数目标百分比。`plans` 刚好三条，含日期、动作、说明、负责人。`weekly.photo` 可选。`headline` 为空时自动生成。逐项核对决定和执行条件。
- 若资料不完整，先问关键缺口。禁止虚构历史值、分母、项目、日期或配图证据。报告字段长度由 [渲染器](../scripts/render.py) 检查。

## 图解与配色

`icons` 是按步骤排列的三个编号。0–11 是烤箱、打蛋器、擀面杖、外带杯、计时器、麦穗、厨房秤、温度计、面包刀、纸袋、记录夹、咖啡枝。12–23 是检索、分析、审核、目标、交付、时间、趋势、预算、文件、协同、日程、迭代。默认使用通用线条，`"art": "food"` 启用食品图解默认值。

`--chart` 可选 native、column、dumbbell、diff、horizontal、matrix、slope。`--diagram` 可选 default、folio、strip、offset、road。指定的选择优先。`--trait` 仅决定初始推荐，`--style` 固定初始版式，`--palette` 接受预设名或「复制给 AI」中的色号。选项保存在生成文件内。

预设用全名，例如 `--palette 松墨樱粉`。自选色按主色、强调色、辅助色的顺序写，每个色号都用六位 HEX。用 `/` 分开，给整组加引号。一个色号生成同色渐变，两个生成撞色，三个生成三色组合。这个写法也适用于 Markdown、通用报告和周报。

```sh
python3 scripts/render.py examples/report.md --style F --palette '#3347A4 / #FF83AC / #FFD880' -o custom.html
```

示范布局在桌面 Chromium 校验。手机打开编辑器或导出的放映版，可在原画面下阅读本页正文。超长英文、罕见汉字、极端图片比例需在目标设备复核。


## 中英文

用 `"lang": "en"` 或命令行 `--lang en` 切换报告的章节名、图例、进度表头和页脚。默认使用 `zh-CN`。语言选项只控制固定标签，正文按提供的原文输出。编辑器菜单保留中文。纯 ASCII 文本的输入长度上限放宽一倍，放映前仍需复核断行。英文状态写 Passed 或 Approved，计入通过率。

[英文八页示例](../examples/english.json) · [中英混排周报](../examples/weekly.json) · [字体配置](../assets/type.json)
