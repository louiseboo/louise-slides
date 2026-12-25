# Louise Slides

把 Markdown、周报和提案做成一份**离线 HTML 幻灯片**。这款 Skill 为中文、英文和数字混排设计，提供 [16 套版式](#八种性格) 和 [96 组配色](#自由配色)。

**[下载模板](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides.html)** · [看成品](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-report.html) · [安装](#安装) · [自由配色](#自由配色) · [EN](README.en.md)

<p><a href="docs/report-F.jpg"><img src="docs/report-F.jpg" width="49%" alt="产品评审，两个改动先试，一个窗口保留"></a>
<a href="docs/weekly.png"><img src="docs/weekly.png" width="49%" alt="技术周报，搜索 P95 从 480 ms 降至 320 ms，另有两项待回归"></a><br>
<a href="docs/budget.png"><img src="docs/budget.png" width="49%" alt="预算评审，两项报价区间，一项设备费用上限"></a>
<a href="docs/styles/G/README.md"><img src="docs/styles/G/01.jpg" width="49%" alt="食品研发，烘焙纪实的产品封面"></a></p>

我选模板时会先翻到最难排的那一页。打开模板库，点 **进度**，可以对比 16 套设计怎么放同一张表。再点 **现场**，看照片和说明怎么排。示例均为模拟材料。

## 安装

把这段话发给 Codex、Claude Code 或 Antigravity。想先试用，下载上面的 HTML，用桌面浏览器打开就行。

```text
请给当前 Agent 安装 Louise Slides。
https://github.com/louiseboo/louise-slides
打开自带的 preview.html。
等我选好风格和配色，再用我的材料做报告。
```

<details>
<summary><strong>自己安装</strong> · Codex、Claude Code、Antigravity 和其他支持 SKILL.md 的工具</summary>

需要 Git 和 Python 3.9 以上版本。先下载仓库，再按使用的工具选一条安装命令。

```sh
git clone https://github.com/louiseboo/louise-slides.git
cd louise-slides
```

| 工具 | 在仓库目录运行 |
|---|---|
| Codex | `python3 install.py --agent codex` |
| Claude Code | `python3 install.py --agent claude` |
| Antigravity | `python3 install.py --agent antigravity` |
| 共享技能目录 | `python3 install.py --agent agents` |
| 自定义技能目录 | `python3 install.py --dir /path/to/skills` |

Antigravity 默认装到 `~/.gemini/config/skills`。安装器会尝试打开模板库，加 `--no-open` 只打印路径。已有同名目录时会停止。升级前请把旧目录移到技能目录以外，保留自己的文件。

安装后重新加载技能或新开会话。若工具只复制了文件，可以让 Agent 运行 `python3 scripts/render.py --open-preview`，也可以下载[同一份预览](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides.html)。

</details>

**选好以后**，点「复制给 AI」，把复制的文字连同材料贴回对话。自选色号也会一起复制。下次知道要用哪套，也可以直接说。

```text
用 Louise Slides 把这份进度表做成给项目负责人的周报。
选 K 瑞士网格，配石墨电蓝。先讲卡在哪里，
再列谁负责、哪天复查。保留 P95 和 ms。
```

<a name="配色"></a>

## 自由配色

[下载模板库](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides.html)，选一套模板，点任意推荐色。点左侧 **自由配色**，再选「同色渐变」「撞色」或「三色组合」。点色块挑色，或直接粘贴 HEX 色号。

试试动图里的 **F 粉纸剪报**。在封面把主色调成靛蓝，强调色调成粉色。再切到 **数据**，加上第三个色号。底纸变成浅杏黄，圈出「+14」的那笔粉色还在。

[![在 F 粉纸剪报的封面设置靛蓝和粉色，切到数据页用杏黄改变底色，最后指向保存偏好](docs/custom-colors.gif)](docs/custom-colors.gif)

| 下载 | 色号从左到右填写 |
|---|---|
| <a href="https://github.com/louiseboo/louise-slides/releases/download/v1.2.1/mono.json"><img src="docs/palettes/mono.png" width="87" alt="靛蓝渐变"><br>渐变</a> | `#3347A4`<br>用主色生成渐变。 |
| <a href="https://github.com/louiseboo/louise-slides/releases/download/v1.2.1/pair.json"><img src="docs/palettes/pair.png" width="87" alt="靛蓝和粉色"><br>撞色</a> | `#3347A4` `#FF83AC`<br>粉色圈出重点。 |
| <a href="https://github.com/louiseboo/louise-slides/releases/download/v1.2.1/trio.json"><img src="docs/palettes/trio.png" width="87" alt="靛蓝、粉色和杏黄"><br>三色</a> | `#3347A4` `#FF83AC` `#FFD880`<br>加杏黄，内页底纸更暖。 |

- **想试另一种搭配**，点「取互补色」生成强调色，点「交换」对调主色和强调色。选中某一格，拖动彩条就能调它的色相。
- **想保留颜色换版式**，点「同色对比」看同组的两套模板。要保留版式换颜色，点「比较配色」。
- **想把自选色用到报告里**，点「复制给 AI」，把文字粘回对话。模板字母、字体和每个色号都会带上。
- **想下周接着用**，点「保存偏好」→「下载偏好文件」。下次打开模板库，点「导入偏好」选这个 JSON。表中三份文件都用 F 粉纸剪报，只保存设计设置。

<details>
<summary><strong>展开全部 96 组预设</strong> · 首选 12 组、撞色 48 组、同色渐变 18 组、三色组合 18 组</summary>

在模板库点「全部配色」浏览色卡。也可以先选一组相近的预设，再点「自由配色」改其中一格。文字、纸张、图表和装饰会随配色调整，实拍照片保留原色。

[![96 组预设配色，点图放大](docs/palette.png)](docs/palette.png)

[比较三种配色](docs/choose.png) · [看整页换色动图](docs/demo.gif) · [查每组色号](assets/palettes.json) · [查看三份偏好源文件](docs/palettes)

</details>

## 用自己的材料试试

把材料发给 Agent 时，写清**谁来看、听完要做什么、哪些细节必须保留**。下面几句可以直接改。

| 手头的材料 | 可以这样说 |
|---|---|
| [营销 A/B 测试](examples/campaign.md) | 用 Louise Slides 做活动复盘。把打开率和报名人数分两页，标清每组送达量。我想知道值不值得换标题。 |
| [产品提案](examples/report.json) | 先讲这次要试的两项改动，再放访谈依据。把原话和出处留在「阅读」里。 |
| [预算评审](docs/budget.png) | 报价区间和预算上限分开画。设备只有上限，保留「不超过」，别写成已支出。 |
| [工程周报](examples/weekly.json) | Android 和 iOS 的问题分别列出。写明谁来回归、哪天复查，保留接口名和原始单位。 |
| [研发试验](examples/product.json) | 保留实拍照片的完整画面和原色。两组原始分数放在一起，标明样本量和测试条件。 |

**邮件标题要不要换成 B 版？** 两组各送达 2,000 封。B 版比 A 版多了 160 人打开邮件，报名却只多了 1 人。如果目标是让更多人报名，我会建议再测一轮。

<p><a href="docs/campaign.png"><img src="docs/campaign.png" width="49%" alt="A 版打开率 20%，B 版 28%"></a>
<a href="docs/signups.png"><img src="docs/signups.png" width="49%" alt="A 版报名 50 人，B 版 51 人"></a></p>

[复制这份 Markdown](examples/campaign.md) · [English sample](examples/campaign.en.md) · [生成完整 4 页报告](#直接运行)

## 同一页，三种讲法

打开[10 页成品《预约取货改版》](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-report.html)，翻到第 2 页。选「松墨樱粉」，勾选「固定配色」，就能用同一组颜色试完 16 套版式。先看 D、M、F。

<p><a href="docs/report-D.jpg"><img src="docs/report-D.jpg" width="32%" alt="D 极简决策，判断条件对齐"></a>
<a href="docs/report-M.jpg"><img src="docs/report-M.jpg" width="32%" alt="M 试味手账，归为两项试做、一项保留"></a>
<a href="docs/report-F.jpg"><img src="docs/report-F.jpg" width="32%" alt="F 粉纸剪报，三张纸条各讲一项"></a></p>

**D** 把验收条件排在同一列，方便逐条核对。**M** 先把「试做两项、保留一项」亮出来。**F** 把三个提议分成三张纸条，适合逐个讨论。

[10 页完整输入](examples/report.json) · [6 页 Markdown 简版](examples/report.md) · [13 种内容如何排版](references/reports.md)

## 八种性格

同一份调研，想突出一个有意思的发现可以选「有趣」，要请团队拍板可以选「干练」。点模板名能看英文封面、八页中文示例和字体搭配。

[![用同一个产品对比 16 套设计，点图放大](docs/gallery.png)](docs/gallery.png)

### 干练

[D 极简决策](docs/styles/D/README.md)　先给建议。留白和短横线把行动、指标、通过条件分开。<br>
[B 商业快报](docs/styles/B/README.md)　先给数字。封面像一张报纸，三组关键数据排在报头下方。

### 理性

[K 瑞士网格](docs/styles/K/README.md)　用齐整的列和同一条零线，让人看清每一项的绝对水平。<br>
[T 技术图解](docs/styles/T/README.md)　用刻度、连线和两端的点，让人看清变化幅度和前后关系。

### 沉稳

[C 财经年鉴](docs/styles/C/README.md)　深色封面，浅底明细。待处理的行有底色，方便查责任人和日期。<br>
[R 经典公报](docs/styles/R/README.md)　细框和编号贯穿全篇，讨论时可以直接说「请看第二条」。

### 好奇

[A 蓝墨图谱](docs/styles/A/README.md)　竖题、书脊、插画和编号，适合带人逐个观察样品和步骤。<br>
[M 试味手账](docs/styles/M/README.md)　手写标题和便签把观察与待验证的问题放在一起，数字仍按列对齐。

### 优雅

[L 时装画册](docs/styles/L/README.md)　标题分列在照片两侧，让一张竖图撑起封面。<br>
[N 展览图录](docs/styles/N/README.md)　主图像展品，说明像展签。每组数据都能找到对应的对象。

### 温暖

[J 早餐特集](docs/styles/J/README.md)　保留场景里的光线和细节，斜贴的标题像杂志封面。<br>
[G 烘焙纪实](docs/styles/G/README.md)　用光影把目光引向主体。现场照放完整，图注留在画面下方。

### 有趣

[F 粉纸剪报](docs/styles/F/README.md)　撕纸、手绘圈和胶带突出一个发现，原始数据放在旁边。<br>
[H 漫画分镜](docs/styles/H/README.md)　把事情分成有先后的几格，最后一格留给下一步。

### 大胆

[X 巨字海报](docs/styles/X/README.md)　一句短标题或一个关键数字占满视野，适合远距离投屏。<br>
[V 先锋视觉](docs/styles/V/README.md)　大特写配斜切构图，内页沿用同一角度分隔步骤。

## 中英文字体

「搜索 P95 从 480 ms 降到 320 ms」这句话里，中文、缩写、数字和单位都得读得清。16 套模板各有一款中文标题字和英文标题字，正文与数字单独搭配。表格按列对齐数字，手写体主要留给标题。

点模板库里的 **中英字体** 可以直接比较。HTML 内嵌 35 个字体子集，罕见字由设备补字。

[看 16 套字样](docs/typography.png) · [放大技术周报](docs/weekly.png) · [查字体、字重和字号](references/styles.md) · [下载英文示例](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-en.html)

## 直接运行

在仓库目录运行这条命令，试试用动图里的三色组合生成 4 页营销报告。需要 Python 3.9 或更新版本。

```sh
python3 scripts/render.py examples/campaign.md --style F --palette '#3347A4 / #FF83AC / #FFD880' -o campaign.html
```

<details>
<summary><strong>更多命令</strong> · 预览、检查分页、选色、生成放映版</summary>

```sh
python3 scripts/render.py --open-preview
python3 scripts/render.py --list
python3 scripts/render.py examples/report.md --style M --plan
python3 scripts/render.py examples/report.md --style M --palette 苔绿浅藤 -o review.html
python3 scripts/render.py examples/report.json --style F --palette 松墨樱粉 --presentation -o show.html
python3 scripts/render.py examples/weekly.json --choose -o weekly.html
python3 scripts/render.py examples/product.json --style F --palette 深海金橘 -o product.html
python3 scripts/render.py examples/english.json --style T --palette 海盐蓝 -o english.html
```

`--palette` 可以用预设名，也可以把「复制给 AI」中的 1 到 3 个色号连同斜杠放进同一对引号。`--lang en` 切换英文标签，正文沿用原稿语言。

需要把选择自动交给本机脚本时，加 `--choose`。它会在 `127.0.0.1` 打开带「确认风格和配色」的官方样例。确认后写文件并关闭监听。10 分钟未确认时生成手动选择版，指定 `--presentation` 时则停止。普通离线预览需要把选择贴回对话。

</details>

## 保存和分享

- **通用报告**按材料分页，能搜索、查出处、筛选和打印。改文字时更新原稿，再生成一次。简单 Markdown 可直接导入，长文、图片、引用和复杂数据建议让 Agent 按[通用报告格式](references/reports.md)整理。导入不会自动核实事实或加载图片。
- **产品和周报编辑器**可以点「改内容」直接修改，「另存报告」留着下次编辑。产品数据页对比两组、三项百分比。周报支持 1–5 个项目和 3 项安排。[输入说明](references/input.md)
- **交给同事**可以导出放映版，或用浏览器打印为 PDF。按方向键翻页，F 全屏，Esc 退出。分享前请核对阅读面板、备注、链接和照片元数据，放映版仍可能包含这些内容。

## 参与改进

如果某一行排坏了，欢迎在 [Issues](https://github.com/louiseboo/louise-slides/issues) 贴出脱敏后的例子。保留原来的中英文和数字长度，附上模板字母、浏览器和屏幕尺寸，方便复现。

[Skill 入口](SKILL.md) · [模板参数](assets/styles.json) · [字体配置](assets/type.json) · [排版基准](references/layout) · [测试方法](tests/README.md)

先看效果再选风格的做法，受 Zara Zhang 的 [Frontend Slides](https://github.com/zarazhangrui/frontend-slides) 启发。Louise Slides 独立开发。代码采用 [MIT](LICENSE)，内嵌字体遵循 SIL OFL 1.1。详见[字体与素材说明](NOTICES.md)。
