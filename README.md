<p align="center"><a name="louise-slides" href="#八种性格"><picture>
  <source media="(max-width: 640px) and (prefers-reduced-motion: reduce)" srcset="https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/louise-slides-mobile-still.webp">
  <source media="(prefers-reduced-motion: reduce)" srcset="https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/louise-slides-still.webp">
  <source media="(max-width: 640px)" srcset="https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/louise-slides-mobile.webp">
  <img src="https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/louise-slides.webp" width="100%" alt="Louise Slides · 粉纸剪报、瑞士网格、试味手账、财经年鉴和蓝墨图谱">
</picture></a></p>

<h3 align="center">AI 做的汇报，一看就是你的。</h3>

<p align="center">Louise Slides 把周报、提案和调研笔记排成可离线放映的 HTML 幻灯片。<br>中文、英文和数字各有字体搭配。存下版式和品牌色，下次只换内容。</p>

<p align="center"><strong><a href="#八种性格">挑风格</a></strong> · <a href="#自由配色">试配色</a> · <a href="https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides.html" title="下载离线模板库，约 47 MB">下载</a> · <a href="#把周报做成幻灯片">安装</a> · <a href="README.en.md">EN</a></p>

## 选模板，我先看第 7 页

光看封面，两套配色我都喜欢。换成周报就不纠结了，两套都不好看。

[Frontend Slides](https://github.com/zarazhangrui/frontend-slides/blob/9906a34d640d2111f724544cbc50f7f130569ae1/SKILL.md#L134-L189) 默认先给三版封面。用 Louise Slides，我先点第 7 页「[进度](docs/progress.md)」。五个项目排在一起，哪两项没过、谁跟进、哪天复查，得一眼就能找到。

做提案，我先看数据页。下面是同一场模拟盲测。你第一眼注意到的是哪个数字？

<table>
<tr>
<td width="50%" valign="top"><img src="https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/styles/F/04.jpg" width="100%" alt="粉纸剪报把酥脆度好评率的增幅圈在左边，右侧保留三项原始数据"><br><a href="docs/styles/F/README.md"><strong>F 粉纸剪报</strong></a><br>酥脆度好评率涨了 14 个百分点。</td>
<td width="50%" valign="top"><img src="https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/styles/K/04.jpg" width="100%" alt="瑞士网格并排展示酥脆度、黄油香气和整体喜好，分别增加 14、1、5 个百分点"><br><a href="docs/styles/K/README.md"><strong>K 瑞士网格</strong></a><br>黄油香气几乎没变，只差 1 个百分点。</td>
</tr>
</table>

喜欢「粉纸剪报」的手绘圈，想把底纸换成杏黄色？[看这页怎么换色](#自由配色)。16 套版式都能用这 96 组配色，也能直接填品牌色号。

## <a name="安装"></a>把周报做成幻灯片

**1. 安装 Skill，附上原稿。** 在 Codex、Claude Code 或 Antigravity 里附上周报或 Markdown 文件，复制这段话一起发。

```text
请从 GitHub 安装
louiseboo/louise-slides
打开自带的 preview.html。
等我选好版式和配色，
再生成离线 HTML 幻灯片。
先讲没解决的事，
写清谁跟进、哪天复查。
```

**2. 选版式和配色。** 在弹出的模板库里点「进度」，选一套，再选颜色。预览用的是模拟数据。想先自己试，可以[下载离线模板库](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides.html)（约 47 MB），用电脑浏览器打开。

**3. 拿到幻灯片。** 点「**复制给 AI**」，把版式、字体和配色贴回对话。助手会生成一个 HTML 文件。用浏览器打开，按方向键翻页，离线也能放映。

**下周换稿**，直接说「用 Louise Slides，K 瑞士网格配石墨电蓝」。调过品牌色，就用「保存偏好」下载文件，下次「导入偏好」即可。

<details>
<summary>自己安装，或重新打开模板库</summary>

需要 Git 和 Python 3.9 或更新版本。下载仓库后，按所用工具选一条命令。

```sh
git clone https://github.com/louiseboo/louise-slides.git
cd louise-slides
```

| 工具 | 安装命令 |
|---|---|
| Codex | `python3 install.py --agent codex` |
| Claude Code | `python3 install.py --agent claude` |
| Antigravity | `python3 install.py --agent antigravity` |
| 共享技能目录 | `python3 install.py --agent agents` |
| 其他目录 | `python3 install.py --dir /path/to/skills` |

安装器会尝试打开模板库。加 `--no-open` 可以只打印路径。Antigravity 默认安装在 `~/.gemini/config/skills`。遇到同名目录时安装器会停下，升级前把旧版移到技能目录外备份。

安装后重新加载技能或新开会话。预览没弹出时，在仓库目录运行 `python3 scripts/render.py --open-preview`，或下载[同一份离线模板库](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides.html)。

</details>

<a name="用自己的材料试试"></a>
<a name="同一页三种讲法"></a>

## 提案、预算和实验记录

想看同一份提案换了版式，重点会怎么变？下载 [10 页提案《预约取货改版》](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-report.html)，用浏览器打开。翻到第 2 页，选「松墨樱粉」，勾上「固定配色」，依次选 D、M、F。

[D 极简决策](docs/report-D.jpg) 把验收条件对齐，开会时能一条条过。[M 试味手账](docs/report-M.jpg) 把三件事分成「试做 2 项、保留 1 项」。换到 [F 粉纸剪报](docs/report-F.jpg)，每个提议各占一张纸条。

| 手头的材料 | 可以这样说 |
|---|---|
| [营销复盘](examples/campaign.md) | B 版多了 160 人[打开邮件](docs/campaign.png)，却只多了 1 人[报名](docs/signups.png)。这两张图分开讲，每组送达量都写上。 |
| [费用预算](docs/budget.png) | 设计和开发有报价区间。设备预算上限是 6,000 元，别写成已经花了 6,000 元。 |
| [工程周报](examples/weekly.json) | Android 闪退和 iOS 重复上报分两行，各自写上负责人和复查日期。 |
| [研发试验](examples/product.json) | 把两组原始分数放在一起，标上样本量。现场照片保留原色，别裁掉边上的仪器。 |

示例数据均为模拟。提案有两份原稿，[10 页完整版](examples/report.json)和 [6 页 Markdown 版](examples/report.md)。

<a name="配色"></a>

## 自由配色

想沿用公司的品牌色，可以保留版式，单独换色。文字、图表、底纸和装饰一起换，实拍照片保留原色。

从 [96 组配色](docs/palette.png)里挑一组就能用。要自己调，选 **F**，点一组推荐色，再打开左侧的「**自由配色**」。点色块挑颜色，或直接填 HEX 色号。

<p><a href="docs/custom-colors.gif"><picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/palette-still.webp">
  <img src="https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/palette-demo.webp" width="100%" alt="自由配色演示，靛蓝标题、粉色手绘圈和杏黄底纸">
</picture></a></p>

留意数据页的 **+14**。从两色换到三色，底纸变成了杏黄，圈住数字的那一笔还是粉色。

| 下载示例 | 从左到右填入色号 |
|---|---|
| [同色渐变](https://github.com/louiseboo/louise-slides/releases/download/v1.2.1/mono.json) | `#3347A4` |
| [撞色](https://github.com/louiseboo/louise-slides/releases/download/v1.2.1/pair.json) | `#3347A4` `#FF83AC` |
| [三色组合](https://github.com/louiseboo/louise-slides/releases/download/v1.2.1/trio.json) | `#3347A4` `#FF83AC` `#FFD880` |

点表里的名字下载文件，在模板库里点「导入偏好」就能试。自己配的颜色也可以通过「保存偏好」→「下载偏好文件」留下来。文件只记录设计设置。

<details>
<summary>比较配色，或者保留颜色换版式</summary>

点「全部配色」，里面有 12 组首选、48 组撞色、18 组同色渐变、18 组三色组合。可以从一组接近的颜色改起，拖动彩条微调，点「取互补色」或「交换」看另一种搭法。

「比较配色」保留当前版式，换几组颜色看。「同色对比」把同样的颜色用到同一性格的两套设计里。

[比较三组配色](docs/choose.png) · [看整页换色](docs/demo.gif) · [查色号](assets/palettes.json) · [偏好文件](docs/palettes)

</details>

## 八种性格

每种性格两套设计。点模板名看完整八页、英文封面和字体搭配。点图放大。

![同一个黄油可颂，16 种封面排法](https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/overview.webp)

<a name="干练"></a>**干练**　[D 极简决策](docs/styles/D/README.md) 把「建议先试两周」放在最上面，下面留给试点、指标和通过条件。[B 商业快报](docs/styles/B/README.md) 连封面也用来报数，报头下面就能读到三组结果。

<a name="理性"></a>**理性**　[K 瑞士网格](docs/styles/K/README.md) 的柱子从同一条零线起步，方便比高低。[T 技术图解](docs/styles/T/README.md) 用线连起前后两次读数。74% 到 75%，两个点几乎挨在一起。

<a name="沉稳"></a>**沉稳**　[C 财经年鉴](docs/styles/C/README.md) 用浅色隔行区分，顺着一行就能找到负责人和日期。[R 经典公报](docs/styles/R/README.md) 用细框和编号，会上说「请看第二条」，大家都找得到。

<a name="好奇"></a>**好奇**　[A 蓝墨图谱](docs/styles/A/README.md) 像一本摊开的图鉴，竖题靠着书脊，样品和工具各有编号。[M 试味手账](docs/styles/M/README.md) 把观察写成手记，用便签记下还想试什么。

<a name="优雅"></a>**优雅**　[L 时装画册](docs/styles/L/README.md) 把标题拆到竖幅照片两边。[N 展览图录](docs/styles/N/README.md) 给每件样品配一张展签，翻到数据页，还能按同样的顺序对上分数。

<a name="温暖"></a>**温暖**　[J 早餐特集](docs/styles/J/README.md) 留下整张餐桌、咖啡和伸进画面的手，一条斜纸上写着问题。[G 烘焙纪实](docs/styles/G/README.md) 把光留给金黄的酥皮，现场照片下方单独排图注。

<a name="有趣"></a>**有趣**　[F 粉纸剪报](docs/styles/F/README.md) 用手绘圈挑出一个数字，旁边还能查原始分数。[H 漫画分镜](docs/styles/H/README.md) 把经过画成几格，最后一格留给需要同事帮忙的事。

<a name="大胆"></a>**大胆**　[X 巨字海报](docs/styles/X/README.md) 让最后一排也能看到 60% 的通过率，走近看是 5 项过了 3 项。[V 先锋视觉](docs/styles/V/README.md) 把照片推到特写，翻页后用同样角度的斜线隔开步骤。

## 中英文字体

做中英文混排，我会拿「[P95 从 480 ms 降至 320 ms](docs/weekly.png)」这样的句子试字。P95 太矮会陷进中文里，ms 跟数字隔得太远，读起来也别扭。

点模板库里的「中英字体」，对照 16 套设计怎么排「黄油可颂 / Butter Croissant」和「62% → 76%」。中文标题、英文标题、正文和数字各有自己的字体。HTML 内嵌 35 个字体子集，生僻字会调用设备上的字体。

[看 16 套字样](docs/typography.png) · [查字重和字号](references/styles.md) · [下载英文样例](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-en.html)

## 直接运行

在仓库目录里运行下面这条命令，就能把[邮件测试的 Markdown](examples/campaign.md) 排成四页，用上动图里的三种颜色。

```sh
python3 scripts/render.py examples/campaign.md --style F \
  --palette '#3347A4 / #FF83AC / #FFD880' \
  -o campaign.html
```

<details>
<summary>预览、检查分页、生成放映版和其他命令</summary>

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

`--palette` 接受预设名称或一到三个 HEX 色号。用斜杠分隔色号，整组加引号。`--lang en` 切换标签语言，正文沿用原稿。

使用 `--choose` 时，脚本会在 `127.0.0.1` 打开官方预览。点「确认风格和配色」后，脚本接收选择、写入报告并停止监听。10 分钟未确认会生成手动选择版，若指定了 `--presentation` 则停止。普通离线模板库用「复制给 AI」传回选择。

</details>

## 保存和分享

- **通用报告**能搜索、筛选、查出处和打印。改稿时更新原文，再生成一次。简单 Markdown 可以直接导入，含图片、引用或复杂表格时参考[通用报告格式](references/reports.md)。导入时不会核实事实或自动加载图片。
- **产品和周报**可以点「改内容」直接编辑，再点「另存报告」。产品数据页比较两组、三项百分比，周报容纳 1 到 5 个项目和 3 项安排。[查看输入样例](references/input.md)
- **放映**用方向键翻页，F 全屏，Esc 退出。可以导出放映版，或打印成 PDF。分享前检查阅读面板、备注、链接和照片元数据，放映版可能仍包含这些内容。

## 参与改进

哪一页排坏了？欢迎在 [Issues](https://github.com/louiseboo/louise-slides/issues) 留一份脱敏样例。尽量保留原来的中英文和数字长度，附上模板字母、浏览器和屏幕尺寸，我好照着重现。

[Skill](SKILL.md) · [模板参数](assets/styles.json) · [字体配置](assets/type.json) · [排版基准](references/layout) · [测试方法](tests/README.md)

Louise Slides 独立开发，代码采用 [MIT](LICENSE)，内嵌字体遵循 SIL OFL 1.1。[字体与素材说明](NOTICES.md)
