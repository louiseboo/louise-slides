# Louise Slides

给 Codex、Claude Code、Antigravity 等 Agent 用的中英文汇报模板。选好风格和配色，把 Markdown、项目进度或调研材料排成一份可以离线放映的 HTML。

**[下载中文版试一试](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides.html)**　·　[English demo](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-en.html)　·　[安装](#安装)　·　[English guide](README.en.md)

![粉纸剪报换色，留意纸张、手绘圈、字标和底部八页缩略图](docs/demo.gif)

我在公司做食品研发。有一回用 AI 做汇报，拿到一张特别好看的黑白照片。面粉扬在空中，光打在手上，很像纪录片。

可颂也是黑的。

我想了半天，还是让它把可颂改回金黄色。毕竟我要说服大家吃一口。

[![烘焙纪实，保留金黄色酥皮的封面](docs/styles/G/01.jpg)](docs/styles/G/README.md)

之前我用了很久 Zara Zhang 的 [Frontend Slides](https://github.com/zarazhangrui/frontend-slides)。我很喜欢先看图再选风格的方式。换成自己的中文汇报，有几件事一直得手调。比如一行里同时有「酥脆度」、Top 2 Box 和 76%，三个部分的字重怎么配？一张随手拍的试验照，放进精心排过的版面，会不会显得格格不入？

最让我受打击的是，有两套配色我明明都挺喜欢，一切到周报，哪套都不好看。

所以这次我把同一份材料从头排到尾，连项目进度和下周安排也放进了模板库。你可以先翻到自己最难排的那一页，看看喜欢哪种。

[![16 套模板，使用相同的黄油可颂模拟案例](docs/gallery.png)](docs/gallery.png)

## 换了内容，内页怎么排？

同一份「预约取货」提案，同一组松墨樱粉。把颜色固定住，就能看出版式的差别。

| D　极简决策 | M　试味手账 | F　粉纸剪报 |
|---|---|---|
| [![三项选择对齐判断条件](docs/report-D.jpg)](docs/report-D.jpg) | [![按试做和保留分组](docs/report-M.jpg)](docs/report-M.jpg) | [![三张纸条分别讲清行动和条件](docs/report-F.jpg)](docs/report-F.jpg) |
| 先比三项判断条件 | 先看哪两项要试，哪一项保留 | 一项一栏，逐个讨论 |

写着「不超过 6,000 元」，图上只标上限。写着「试两周」，就画时长。等你补上起止日期，再排进日历。把原文和出处放进「阅读」，会上讲短版，散会后也能找到具体依据。

[下载这份模拟报告，自己换风格](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-report.html)　·　[看 Markdown 原稿](examples/report.md)　·　[看完整输入](examples/report.json)　·　[13 种内容怎么排](references/reports.md)

## 八种性格

我不太想规定做金融的人该用哪套，做产品的人又该用哪套。做食品研发的我，自己就会在「有趣」和「干练」之间来回换。

[干练](#干练)　[理性](#理性)　[沉稳](#沉稳)　[好奇](#好奇)　[优雅](#优雅)　[温暖](#温暖)　[有趣](#有趣)　[大胆](#大胆)　·　[直接看字体](#中英文字体)　[直接看配色](#配色)

每套下面放了一张封面和一张内页。点模板名可以翻完八页，也能看到英文封面。所有数字和图片都用于演示。

### 干练

我会先翻到要做决定的那一页。有人希望三句话听完就拍板，有人进会议室前已经在找那几个数。

#### [D　极简决策](docs/styles/D/README.md)

「建议在 6 家门店试行两周。」我想开会先讲这句话，就用这套。标题下留出一整块空白，再横排三件事，选哪些店、量什么、什么条件下推广。封面那一小截横线，到了决策页刚好可以拿来分栏。

<p><a href="docs/styles/D/01.jpg"><img width="49%" src="docs/styles/D/01.jpg" alt="极简决策封面"></a>
<a href="docs/styles/D/05.jpg"><img width="49%" src="docs/styles/D/05.jpg" alt="极简决策决策 · Decision"></a></p>

中文标题 **Chill G Sans**　·　英文标题 Manrope　·　英文正文 Manrope　·　数字 Inter

#### [B　商业快报](docs/styles/B/README.md)

连封面都舍不得白放一页的人，大概会喜欢它。报头下直接排了三组数字。到第四页，三组数回到表格里，62% 和 76% 各有一列。有人追问怎么算出 14 个百分点，手指往左挪两格就能答。

<p><a href="docs/styles/B/01.jpg"><img width="49%" src="docs/styles/B/01.jpg" alt="商业快报封面"></a>
<a href="docs/styles/B/04.jpg"><img width="49%" src="docs/styles/B/04.jpg" alt="商业快报数据 · Results"></a></p>

中文标题 **Chill Duan Hei Song**　·　英文标题 Newsreader　·　英文正文 Work Sans　·　数字 Roboto Mono

### 理性

同一轮试验里，酥脆度涨了 14 个百分点，黄油香气只涨了 1 个。两种画法会让人先注意到不同的事。

#### [K　瑞士网格](docs/styles/K/README.md)

把每一对柱子都放在同一条零线上，三项各自到了什么水平，一眼能比。粗黑标题、圆形底图、靠左的列头都卡在同一套网格上。换到下面的搜索周报，P95、毫秒和负责人也都能留在同一行。

<p><a href="docs/styles/K/01.jpg"><img width="49%" src="docs/styles/K/01.jpg" alt="瑞士网格封面"></a>
<a href="docs/styles/K/04.jpg"><img width="49%" src="docs/styles/K/04.jpg" alt="瑞士网格数据 · Results"></a></p>

中文标题 **Folio Sans**　·　英文标题 Inter　·　英文正文 Inter　·　数字 Inter

#### [T　技术图解](docs/styles/T/README.md)

我会指给同事看中间那条几乎看不见的线。74% 到 75%，两个点快挨上了。再看上面那条长的，才知道多烤 20 秒主要改变了什么。封面用刻度圈住可颂切面，第二页把复烤、计时、盲评接在同一条线上。

<p><a href="docs/styles/T/01.jpg"><img width="49%" src="docs/styles/T/01.jpg" alt="技术图解封面"></a>
<a href="docs/styles/T/04.jpg"><img width="49%" src="docs/styles/T/04.jpg" alt="技术图解数据 · Results"></a></p>

中文标题 **Chill DIN Gothic**　·　英文标题 IBM Plex Sans　·　英文正文 IBM Plex Sans　·　数字 Roboto Mono

### 沉稳

有些材料会在会后被翻很多遍。我会想，下一位打开它的人，是要找一行数字，还是要把整件事从头读完？

#### [C　财经年鉴](docs/styles/C/README.md)

这套最值得看的其实是进度表。待确认、待实测两行铺了底色，已经通过的三项安静地排在下面。环节、责任方、日期各占一列。封面用了大面积深色，翻到表格就换回浅纸面，方便顺着一行读到底。

<p><a href="docs/styles/C/01.jpg"><img width="49%" src="docs/styles/C/01.jpg" alt="财经年鉴封面"></a>
<a href="docs/styles/C/07.jpg"><img width="49%" src="docs/styles/C/07.jpg" alt="财经年鉴进度 · Progress"></a></p>

中文标题 **Folio Serif**　·　英文标题 Libre Baskerville　·　英文正文 Libre Baskerville　·　数字 Inter

#### [R　经典公报](docs/styles/R/README.md)

如果这份建议要原样转给下一位同事，我更喜欢公报。细框把题名收在中间，到了决策页，三条建议按 01、02、03 逐行排开。会议里说「麻烦看第二条」，大家找得到同一个地方。

<p><a href="docs/styles/R/01.jpg"><img width="49%" src="docs/styles/R/01.jpg" alt="经典公报封面"></a>
<a href="docs/styles/R/05.jpg"><img width="49%" src="docs/styles/R/05.jpg" alt="经典公报决策 · Decision"></a></p>

中文标题 **Chill Huo Fang Song**　·　英文标题 Lora　·　英文正文 Lora　·　数字 Manrope

### 好奇

我做研发很喜欢这两套。一个像翻图鉴，另一个像摊开试验当天的笔记本。

#### [A　蓝墨图谱](docs/styles/A/README.md)

我最早舍不得放掉的，就是这几根蓝色的线。竖排题名贴着书脊，可颂画在空白处。翻页后，烤箱、秒表和记录夹各有一个小格。想让人停下来看看样品的层次和试验顺序，我会选它。

<p><a href="docs/styles/A/01.jpg"><img width="49%" src="docs/styles/A/01.jpg" alt="蓝墨图谱封面"></a>
<a href="docs/styles/A/02.jpg"><img width="49%" src="docs/styles/A/02.jpg" alt="蓝墨图谱图解 · Method"></a></p>

中文标题 **Ma Shan Zheng**　·　英文标题 Alegreya　·　英文正文 Newsreader　·　数字 IBM Plex Sans

#### [M　试味手账](docs/styles/M/README.md)

手账允许有一句「这件事还没弄清楚」。比如酥脆度已经测完了，早高峰到底会慢多少？把这个问题放在中间那张便签上，旁边留给结果和需要同事帮忙的事。手写体用到标题就停，下面的百分比照样排得很齐。

<p><a href="docs/styles/M/01.jpg"><img width="49%" src="docs/styles/M/01.jpg" alt="试味手账封面"></a>
<a href="docs/styles/M/06.jpg"><img width="49%" src="docs/styles/M/06.jpg" alt="试味手账复盘 · Review"></a></p>

中文标题 **Folio Note**　·　英文标题 Caveat　·　英文正文 Work Sans　·　数字 Work Sans

### 优雅

我会先看手里的照片。有一张好看的竖图，和有一张能看清结构的切面图，选出来会是两套。

#### [L　时装画册](docs/styles/L/README.md)

「黄油」和「可颂」分在照片两侧。换成英文，Butter 和 Croissant 也会分开，长的那个词决定两边的字号。到了决策页，右半边依然留给照片。看完文字，视线还会回到那层酥皮上。

<p><a href="docs/styles/L/01.jpg"><img width="49%" src="docs/styles/L/01.jpg" alt="时装画册封面"></a>
<a href="docs/styles/L/05.jpg"><img width="49%" src="docs/styles/L/05.jpg" alt="时装画册决策 · Decision"></a></p>

中文标题 **ZCOOL XiaoWei**　·　英文标题 Bodoni Moda　·　英文正文 Bodoni Moda　·　数字 Manrope

#### [N　展览图录](docs/styles/N/README.md)

这一张我会把可颂切开。切面放上展台，旁边只留编号和一行题名。数据页继续用展签的办法，酥脆度、香气、整体喜好各占一格，每格下方都有两组原始分数。

<p><a href="docs/styles/N/01.jpg"><img width="49%" src="docs/styles/N/01.jpg" alt="展览图录封面"></a>
<a href="docs/styles/N/04.jpg"><img width="49%" src="docs/styles/N/04.jpg" alt="展览图录数据 · Results"></a></p>

中文标题 **Chill Jinshu Song**　·　英文标题 Cormorant Garamond　·　英文正文 Lora　·　数字 Roboto Mono

### 温暖

同一只可颂，坐在桌边的人和站在烤箱边的人，看到的画面很不一样。

#### [J　早餐特集](docs/styles/J/README.md)

咖啡、碎屑、伸进画面的一只手，我都想留下来。标题像杂志刊名，问题贴在一条斜纸上。做这套时我还为一块桌布返过工，换了整页的颜色，格子居然还是蓝的。现在示例里的格纹也会跟着换色。

<p><a href="docs/styles/J/01.jpg"><img width="49%" src="docs/styles/J/01.jpg" alt="早餐特集封面"></a>
<a href="docs/styles/J/06.jpg"><img width="49%" src="docs/styles/J/06.jpg" alt="早餐特集复盘 · Review"></a></p>

中文标题 **Chill Round M**　·　英文标题 Archivo　·　英文正文 DM Sans　·　数字 Archivo

#### [G　烘焙纪实](docs/styles/G/README.md)

这只可颂一度跟背景一起变成了黑白的。我当时只觉得，谁还想吃啊？最后让手和面粉留在暗处，把酥皮的金黄还回来。现场页像一帧电影，说明排在照片下面，换成自己的试验照也能看全。

<p><a href="docs/styles/G/01.jpg"><img width="49%" src="docs/styles/G/01.jpg" alt="烘焙纪实封面"></a>
<a href="docs/styles/G/03.jpg"><img width="49%" src="docs/styles/G/03.jpg" alt="烘焙纪实现场 · Field notes"></a></p>

中文标题 **LXGW ZhenKai**　·　英文标题 Fraunces　·　英文正文 Newsreader　·　数字 Work Sans

### 有趣

做一份好玩的调研，我会看手上最有意思的东西是什么。一句意料之外的回答，还是一个有先后的过程？

#### [F　粉纸剪报](docs/styles/F/README.md)

如果只能圈一个数，我会圈 +14。手绘圈、撕纸边、斜贴的小标题都在帮我做这件事。旁边的表格依旧端端正正。名字里的「粉」是第一版的纸色，换成深海金橘，还是这套剪报。

<p><a href="docs/styles/F/01.jpg"><img width="49%" src="docs/styles/F/01.jpg" alt="粉纸剪报封面"></a>
<a href="docs/styles/F/04.jpg"><img width="49%" src="docs/styles/F/04.jpg" alt="粉纸剪报数据 · Results"></a></p>

中文标题 **ZCOOL QingKe HuangYou**　·　英文标题 Bricolage Grotesque　·　英文正文 Nunito　·　数字 Nunito

#### [H　漫画分镜](docs/styles/H/README.md)

封面的小格子里先有烤箱，再有秒表，最后才轮到那句「还酥吗？」。我喜欢它的复盘页。验收、进展、协作各占一格，读到最后一格，正好轮到我要请同事帮忙的事。

<p><a href="docs/styles/H/01.jpg"><img width="49%" src="docs/styles/H/01.jpg" alt="漫画分镜封面"></a>
<a href="docs/styles/H/06.jpg"><img width="49%" src="docs/styles/H/06.jpg" alt="漫画分镜复盘 · Review"></a></p>

中文标题 **ZCOOL KuaiLe**　·　英文标题 Nunito　·　英文正文 Nunito　·　数字 Nunito

### 大胆

这两套我都会先把标题删短。区别在于，你想把哪一句话留在屏幕上，还是想让大家凑近看一眼产品？

#### [X　巨字海报](docs/styles/X/README.md)

「黄油可颂」四个字几乎撑满整行。到了复盘页，接替这四个字的是一个 60%。离屏幕最远的人先看到通过率，走近一点还能看到一共 5 项、通过 3 项。标题太长会吃掉这套设计的长处。

<p><a href="docs/styles/X/01.jpg"><img width="49%" src="docs/styles/X/01.jpg" alt="巨字海报封面"></a>
<a href="docs/styles/X/06.jpg"><img width="49%" src="docs/styles/X/06.jpg" alt="巨字海报复盘 · Review"></a></p>

中文标题 **Chill K Sans**　·　英文标题 Oswald　·　英文正文 Archivo　·　数字 Archivo

#### [V　先锋视觉](docs/styles/V/README.md)

把酥皮放大到画面装不下，再用一条斜线切开标题和照片。第二页的三道斜杠沿用这个角度，把步骤隔开。适合手上有一张经得起放大的细节图。换成需要逐项核对的现场照，内页会保留整张。

<p><a href="docs/styles/V/01.jpg"><img width="49%" src="docs/styles/V/01.jpg" alt="先锋视觉封面"></a>
<a href="docs/styles/V/02.jpg"><img width="49%" src="docs/styles/V/02.jpg" alt="先锋视觉图解 · Method"></a></p>

中文标题 **Smiley Sans**　·　英文标题 Space Grotesk　·　英文正文 Space Grotesk　·　数字 Space Grotesk

## 中英文字体

把颜色和照片都拿掉，比较一下同样的「黄油可颂」、Butter Croissant 和 62% → 76%。

[![16 套模板的中英文标题、正文与数字字样](docs/typography.png)](docs/typography.png)

16 套模板用了 16 款中文标题字和 16 款英文标题字。在预览里点 **中英字体** 就是这张表。点中一格，可以直接用那套字体和版式看自己的报告。

我给「试味手账」配了两种手写体。中文标题用楷书，英文用 Caveat。写到 P95、320 ms、日期和负责人时，手写字就退场了。下面这张技术周报用的是「瑞士网格」，同一列数字里的 1 和 8 占的宽度一样。

![搜索项目的技术周报，中英数字混排](docs/weekly.png)

每套的中文标题、英文标题、英文正文、数字字体和默认字号都写在[字体与排版规范](references/styles.md)里。中文长段落和表格以 Folio Sans 为主，表格里需要按列比较的数字会用等宽数字。字库随 HTML 一起走，罕见字由设备补字。

## 配色

我会先用「同色对比」选版式，再点「比较配色」。这样很容易看出来，自己到底喜欢剪报，还是单纯喜欢那块粉色。

![同一张剪报封面，三种纸色和墨色](docs/choose.png)

第一次点模板会看到三种搭配。点「查看全部 96 组」可以试 12 组首选、48 组撞色、18 组同色渐变和 18 组三色组合。「自由配色」支持输入自己的色号。

[![全部 96 组配色](docs/palette.png)](docs/palette.png)

## 安装

**想先试用**，下载[中文示例](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides.html)或[英文示例](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-en.html)，用桌面浏览器打开。两份都可以在本机编辑。英文版的幻灯片使用英文，编辑器菜单保留中文。

**要装给 Agent**，需要 Git 和 Python 3.9 以上版本。在终端执行以下命令。

```sh
git clone https://github.com/louiseboo/louise-slides.git
cd louise-slides
python3 install.py --agent codex
```

| 安装位置 | 在仓库目录执行 |
|---|---|
| Codex | `python3 install.py --agent codex` |
| Claude Code | `python3 install.py --agent claude` |
| Antigravity（使用 `~/.gemini/config/skills` 的安装） | `python3 install.py --agent antigravity` |
| 共享技能目录 | `python3 install.py --agent agents` |
| 其他支持 SKILL.md 的工具 | `python3 install.py --dir /path/to/skills` |

安装器会尝试打开本地预览。用 `--no-open` 可以只打印路径。只复制文件的安装工具可能跳过预览。让 Agent 重新加载技能或新开会话后即可使用。已有同名目录时安装器会停止，升级前请把旧目录移到技能目录以外，保留自己的报告。

## 用自己的材料试试

先看官方可颂样例，选好模板和颜色，再把材料交给 Agent。

> 用 Louise Slides 做这周的项目汇报。先打开自带的模板库，我选好再给你进度表。

> 用「烘焙纪实」做产品汇报。门店照片保留完整画面，不要给食品加滤镜。数据页放两组的原始分数。

> 用「试味手账」和苔绿浅藤做竞品汇报。先说本周要讨论的提议，再放证据、试点门槛和费用。链接和原始记录放进阅读页。

> 用「技术图解」和海盐蓝做英文版。正文沿用我给的英文，保留 API、P95 和 ms 的写法。

给了风格和配色就能直接生成。还没选好时，Agent 会打开安装目录的 `preview.html`。也可以双击同一份文件，点「复制给 AI」把选择发给 Agent。

### 直接运行

```sh
python3 scripts/render.py --open-preview
python3 scripts/render.py examples/report.md --style M --plan
python3 scripts/render.py examples/report.md --style M --palette 苔绿浅藤 -o review.html
python3 scripts/render.py examples/report.json --style F --palette 松墨樱粉 --presentation -o show.html
python3 scripts/render.py examples/weekly.json --choose -o weekly.html
python3 scripts/render.py examples/product.json --style 粉纸剪报 --palette 深海金橘 -o product.html
python3 scripts/render.py examples/english.json --style T --palette 海盐蓝 -o english.html
python3 scripts/render.py --list
```

[输入格式](references/input.md) · [中文八页](examples/product.json) · [英文八页](examples/english.json) · [技术周报](examples/weekly.json)

`--choose` 在本机 127.0.0.1 打开同一套官方样例，增加确认按钮。确认后写入文件并关闭监听。十分钟内没有确认会生成手动选择版。使用 `--presentation` 时，超时则停止，不擅自选风格。远程 Agent 可以直接提供官方预览文件。

## 保存和分享

**通用报告**可以固定配色、换风格、查出处、按分组筛选、打印和导出。改文字时更新源文件，再生成一次。手机上按屏幕宽度重排。放映版保留全文阅读功能，筛选不会删除底稿。分享前请核对备注、链接和照片元数据。

**原版产品与周报编辑器**支持直接改内容。手机上保留原画面，下方另有本页正文。

| 我想做的事 | 编辑器里的操作 |
|---|---|
| 下周继续用这套设计 | 保存偏好。下次导入这个 JSON，保留模板、配色、图解和图表设置 |
| 还要继续改内容 | 另存报告，保留编辑器、数据和图片 |
| 发给同事放映 | 导出放映版，重新打开核对后再分享 |
| 翻页或全屏 | 方向键翻页，F 全屏，Esc 退出 |

照片原文件会嵌入 HTML，分享前请检查照片元数据。需要整页现场证据时，上传自己的实拍图。示例照片仅作演示。

## 目前能排哪些内容

完整样例有封面、图解、现场、数据、决策、复盘、进度、安排。产品汇报可单独生成，未提供现场照片时会略去现场页。周报也可单独生成三页。

原版数据页比较两组、三项百分比。原版周报支持 1–5 个项目、3 项安排，状态为「已通过」、Passed 或 Approved 时计入通过率。

通用报告按内容分页。简短 Markdown 可直接导入，支持标题、段落、列表和简单表格。长篇材料建议让 Agent 先按[通用输入规范](references/reports.md)整理，核对来源，再生成报告。复杂表格、插图、引用和需要保留的注释请明确写入 JSON。直接导入不会替你核实事实或自动载入图片。目前输出为 HTML，可从浏览器打印成 PDF。

## 参与改进

如果某一页在你的材料里排坏了，欢迎在 [Issues](https://github.com/louiseboo/louise-slides/issues) 贴上脱敏后的那一行文字，附上模板名、浏览器和屏幕尺寸。请保留原来的中英文和数字长度，方便复现。

[Skill 入口](SKILL.md) · [模板参数](assets/styles.json) · [字型配置](assets/type.json) · [排版基准](references/layout) · [测试方法](tests/README.md)

感谢 Zara Zhang 的 [Frontend Slides](https://github.com/zarazhangrui/frontend-slides) 带给我的启发。Louise Slides 独立开发。代码采用 [MIT](LICENSE)，内嵌字体遵循 SIL OFL 1.1，详见[字体与素材说明](NOTICES.md)。
