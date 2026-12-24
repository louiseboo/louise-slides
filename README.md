# Louise Slides

**一只可颂，16 种讲法。换成你最挤的那页周报，再挑一次。**

给中文汇报做的开源 Agent Skill。用自己的内容选版式、试配色，最后拿到一份能编辑、能离线放映的 HTML。

[**下载交互版，打开就能试**](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides.html)　·　[安装](#安装)　·　[设计规范](references/styles.md)　·　[English](README.en.md)

![同一张粉纸剪报在调色板里切换多组颜色，可颂保留金黄色，整套页面同步换色](docs/demo.gif)

## 我为什么拿可颂试模板

我用了很久 Zara Zhang 的 [Frontend Slides](https://github.com/zarazhangrui/frontend-slides)。最喜欢的一点，是可以先看画面，再说自己喜欢什么。

轮到我做中文产品汇报时，我经常卡在一句话上。

> B 组复烤多用 20 秒，酥脆度好评率提高 14 个百分点。

这里有中文、英文、数字、单位，还有一个得让人看清的结论。下一页可能是现场照，再下一页就要摆出五个项目、负责人和截止日。封面选得再漂亮，周报一放进去，字挤了，表散了，还是得重做。

于是我用同一只可颂，把这句话和后面的七页一起做了 16 遍。

![16 套模板使用同一份黄油可颂汇报](docs/gallery.png)

## 先选你想怎么讲

每种性格有两套版式。没想好时，向导会根据标题和内容关键词先推荐一对。可以直接切到数据页或进度页，再比较哪一套读得快。

| 性格 | 第一套 | 第二套 |
|---|---|---|
| 干练 | D　极简决策 | B　商业快报 |
| 理性 | K　瑞士网格 | T　技术图解 |
| 沉稳 | C　财经年鉴 | R　经典公报 |
| 好奇 | A　蓝墨图谱 | M　试味手账 |
| 优雅 | L　时装画册 | N　展览图录 |
| 温暖 | J　早餐特集 | G　烘焙纪实 |
| 有趣 | F　粉纸剪报 | H　漫画分镜 |
| 大胆 | X　巨字海报 | V　先锋视觉 |

点一套，先在同一页并排试三组配色。喜欢粉色也可以做严肃汇报。

![粉纸剪报的三套配色实景预览](docs/choose.png)

## 看看封面之后

**数据页**　62% 到 76%，差值是 14 个百分点。这里让差值先被看见，旁边保留原始值和口径。

![粉纸剪报数据页](docs/data.png)

**项目周报**　换成搜索体验的进度表。看一眼 P95、480 ms、Android、QA 和日期，检查它们与中文能不能排在同一行。

![瑞士网格技术周报，项目、环节、进度、状态、负责人和日期](docs/weekly.png)

**调色板**　12 组首选、48 组撞色、18 组同色渐变、18 组三色组合。可以输入自己的色号。换色联动纸张、线条、状态和图表，实拍照片保留原色与完整构图。

![96 组可切换配色](docs/palette.png)

## 安装

需要 Python 3.9+ 和现代桌面浏览器。生成报告只用 Python 标准库。下载好的 HTML 可直接双击打开，无需 Python。

```sh
git clone https://github.com/louiseboo/louise-slides.git
cd louise-slides
python3 install.py --agent codex
```

Claude Code 用 `python3 install.py --agent claude`，共享技能目录用 `python3 install.py --agent agents`。其他支持 SKILL.md 的 Agent 可指定 `--dir /path/to/skills`。脚本会在目标目录中新建 `louise-slides`，已有同名文件夹时停止，保留原文件。

自带安装器会尝试打开本地预览。加 `--no-open` 只打印路径。直接复制仓库的安装工具可能不运行安装脚本。让 Agent 重新加载技能或新开会话，试试这样说。

> 用 Louise Slides 把这份材料做成汇报。先让我看两套风格，选完再试颜色。

有明确偏好时也可以直接指定。

> 用 Louise Slides 做三页搜索项目周报。瑞士网格，石墨电蓝。保留原始数字和负责人。

## 不用 Agent 也能做

```sh
# 先看 16 套设计。第一次点选后同时看三组配色
python3 scripts/render.py --preview -o preview.html

# 用周报内容打开选择窗口。确认后，文件写回当前目录
python3 scripts/render.py examples/weekly.json --choose -o weekly.html

# 已经有偏好时，直接出一份八页报告
python3 scripts/render.py examples/product.json --style 粉纸剪报 --palette 深海金橘 -o product.html

# 查看完整模板名和色号
python3 scripts/render.py --list
```

[输入格式](references/input.md) · [八页示例](examples/product.json) · [三页周报](examples/weekly.json)

`--choose` 只在本机 127.0.0.1 打开一次性选择页。确认后返回设计偏好并关闭监听，十分钟未操作会输出手动选择版。远程 Agent 可交付 `--preview` 生成的离线文件。编辑器的「另存报告」保留可编辑内容，「导出放映版」只带放映页面。方向键翻页，F 全屏，Esc 退出。

## 适用范围

- 完整示例有封面、图解、现场、数据、决策、复盘、进度、安排。可单独生成产品汇报或周报。真实产品报告无现场照片时省略现场页。
- 数据页比较两组、三项百分比。周报记录 1–5 项进度、3 条安排，按「已通过」统计。金额表、任意页数的自由排版和 PPTX 转换目前没有内置支持。
- 报告内嵌字库子集。罕见字由系统字体补位，分享前请在放映设备上检查。示例图片和数字均为模拟内容。用户照片以原文件嵌入，请留意照片元数据。

## 一起把难排的那一页做好

最想收到的反馈是 **你试了哪一页，哪里挤了**。欢迎在 [Issues](https://github.com/louiseboo/louise-slides/issues) 贴一份脱敏例子，带上模板名、浏览器和屏幕尺寸。请勿上传真实客户资料或内部报告。

每套模板有[设计说明](references/styles.md)和[八页排版基准](references/layout)。修改后请跑[验证步骤](tests/README.md)。

代码采用 [MIT](LICENSE)。字体单独遵循 SIL OFL 1.1，详见[字体与素材说明](NOTICES.md)。
