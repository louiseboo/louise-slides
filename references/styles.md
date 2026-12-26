# 16 套设计规范

每套风格都由渲染器排版。以下数值来自内嵌字体加载完成后的 1440 × 810 示范画布，单位为 CSS px。选择模板后，配色可独立替换。

## 通用报告的内页

在[通用报告](reports.md)中，封面与标题沿用下方的中英文字体、数字和配色。2–3 项并列决策会随所选风格切换构图。多于 3 项时以同一列对齐判断条件。资料页、报价、趋势、排期和依赖关系优先保留可比性。

| 模板字母 | 决策页 | 阅读顺序 |
|---|---|---|
| D、B、K、T、C、R、N | 对照表 | 逐行对照对象、行动和判断条件 |
| A、M、L、G | 跨栏注释 | 左侧先看分组和数量，右侧读行动与条件 |
| J、F、H、X、V | 并列分栏 | 一项占一栏，逐栏读完动作和条件 |

下方 1440 × 810 的坐标用于原版演示稿。通用报告按内容分组和分页，手机会重排为纵向阅读。切换配色时，主体、分隔线、图例、图表、数字与装饰共用同一套颜色计算。原始照片保持自身颜色。

## 全局约定

- 大段中文与表格优先使用 Folio Sans。中文标题、英文标题、英文正文和数字各有独立的字族设置。字重与字距由 [type.json](../assets/type.json) 定义。每套模板的字样见[中英字体对照](../docs/typography.png)。拉丁词、数值与百分号或单位尽量同排。字号从样例值向下适配，正文过长先精简，禁止强行压扁字形。
- 画布按 16∶9 整体等比缩放。默认编辑器左侧选配色、图解或图表，右侧保留画布与页签。图解有四种排法，数据页有原版和六种标准图表。换色须同步纸面、墨色、纹理、图例、状态、边线和页码。
- UI 控件与页面共用内嵌字体。默认字标可随版式调整，标准字标固定比例。现场和用户主图使用 contain，不裁切、不加滤镜。首页模拟食物照可做构图裁切。缺少复盘图时用数字版式。
- 下方每个 JSON 按页记录每类元素首次出现的包围盒。数组依次存类名、[x, y, 宽, 高]，文字另含字族、字号、字重、行高、字距和颜色。旋转元素的外接矩形可能越界。具体图层、混色、内边距、倾角、响应式规则以 [CSS](../assets/styles.css) 与 [排版脚本](../assets/app.js) 为准。

混排正文按字族微调英文字母与数字的相对大小。检查方法见[中英混排与换行](typography.md)。

## 字体对照

| 模板 | 中文标题 | 英文标题 | 英文正文 | 数字 |
|---|---|---|---|---|
| D 极简决策 | Chill G Sans | Manrope | Manrope | Inter |
| B 商业快报 | Chill Duan Hei Song | Newsreader | Work Sans | Roboto Mono |
| K 瑞士网格 | Folio Sans | Inter | Inter | Inter |
| T 技术图解 | Chill DIN Gothic | IBM Plex Sans | IBM Plex Sans | Roboto Mono |
| C 财经年鉴 | Folio Serif | Libre Baskerville | Libre Baskerville | Inter |
| R 经典公报 | Chill Huo Fang Song | Lora | Lora | Manrope |
| A 蓝墨图谱 | Ma Shan Zheng | Alegreya | Newsreader | IBM Plex Sans |
| M 试味手账 | Folio Note | Caveat | Work Sans | Work Sans |
| L 时装画册 | ZCOOL XiaoWei | Bodoni Moda | Bodoni Moda | Manrope |
| N 展览图录 | Chill Jinshu Song | Cormorant Garamond | Lora | Roboto Mono |
| J 早餐特集 | Chill Round M | Archivo | DM Sans | Archivo |
| G 烘焙纪实 | LXGW ZhenKai | Fraunces | Newsreader | Work Sans |
| F 粉纸剪报 | ZCOOL QingKe HuangYou | Bricolage Grotesque | Nunito | Nunito |
| H 漫画分镜 | ZCOOL KuaiLe | Nunito | Nunito | Nunito |
| X 巨字海报 | Chill K Sans | Oswald | Archivo | Archivo |
| V 先锋视觉 | Smiley Sans | Space Grotesk | Space Grotesk | Space Grotesk |

## D　极简决策 · 干练

[看完整八页与英文封面](../docs/styles/D/README.md)

中文标题使用 Chill G Sans（400，字距 -0.03em），英文标题使用 Manrope（720），英文正文使用 Manrope，数字使用 Inter。表格启用等宽数字。

左侧结论与右侧展品各占半幅。短横、基线和题名左对齐，右图允许示例特写越出边界。

复盘先读结论，右侧数字单独成栏。进度按行对齐，安排横向铺开。

默认采用山岚墨绿（#233F36），图解用过程清单，数据页用差值条形。差值图保留中央零轴和正负号。禁止给每个指标加框。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit npTitle` | Louise Title D | 138px / 400 | 160.08px / -4.14px |
| 图解 | `fit procHead` | Louise Title D | 55px / 400 | 73.7px / normal |
| 现场 | `fit headline` | Louise Title D | 56px / 400 | 72.8px / -0.56px |
| 数据 | `fit headline` | Louise Title D | 56px / 400 | 72.8px / -0.56px |
| 决策 | `flow headline` | Louise Title D | 67px / 400 | 95.81px / -0.67px |
| 复盘 | `wrAmount ` | Inter | 208px / 565 | 239.2px / normal |
| 进度 | `fit wdTitle` | Louise Title D | 54px / 400 | 70.2px / 0.162px |
| 安排 | `fit wdWhen` | Folio Sans | 69px / 650 | 75.9px / -3.45px |

[极简决策全八页定位与排版参数](layout/D.json)

## B　商业快报 · 干练

[看完整八页与英文封面](../docs/styles/B/README.md)

中文标题使用 Chill Duan Hei Song（400，字距 -0.045em），英文标题使用 Newsreader（820），英文正文使用 Work Sans，数字使用 Roboto Mono。表格启用等宽数字。

细双线、报头、标题、底部行情条。把同一批的三组基准值和比较值带到封面。

复盘像报纸的头版，左右栏独立。明细提炼短标题，安排接时间线。

默认采用勃艮第红（#801B37），图解用主次图文，数据页用矩阵表。矩阵靠行线分组。禁止在窄栏叠放整段摘要。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit npTitle` | Louise Title B | 163px / 400 | 189.08px / -7.335px |
| 图解 | `fit procHead` | Louise Title B | 55px / 400 | 73.7px / normal |
| 现场 | `fit headline` | Louise Title B | 63px / 400 | 78.12px / 0.189px |
| 数据 | `fit headline` | Louise Title B | 54px / 400 | 66.96px / 0.162px |
| 决策 | `flow headline` | Louise Title B | 63px / 400 | 74.97px / 0.189px |
| 复盘 | `wrAmount ` | Roboto Mono | 122px / 705 | 158.6px / normal |
| 进度 | `flow wdTitle` | Louise Title B | 55px / 400 | 68.75px / -1.1px |
| 安排 | `fit wdTitle` | Louise Title B | 54px / 400 | 67.5px / -1.08px |

[商业快报全八页定位与排版参数](layout/B.json)

## K　瑞士网格 · 理性

[看完整八页与英文封面](../docs/styles/K/README.md)

中文标题使用 Folio Sans（890，字距 -0.045em），英文标题使用 Inter（890），英文正文使用 Inter，数字使用 Inter。表格启用等宽数字。

单个圆形色块与左对齐黑体形成网格。数字起点和文字左边缘对齐。

复盘并列目标与现状，进度保留独立的阶段列，安排沿轴读。

默认采用石墨电蓝（#232538 / #4774FF），图解用过程清单，数据页用分组柱形。分组柱共用 0–100 标尺。禁止立体柱或透视。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit booktitle` | Folio Sans | 137px / 890 | 158.92px / -6.165px |
| 图解 | `fit procHead` | Folio Sans | 55px / 890 | 73.7px / normal |
| 现场 | `fit headline` | Folio Sans | 63px / 890 | 78.12px / -1.89px |
| 数据 | `fit headline` | Folio Sans | 56px / 890 | 69.44px / -1.68px |
| 决策 | `flow headline` | Folio Sans | 63px / 890 | 74.97px / -1.89px |
| 复盘 | `wrAmount ` | Inter | 157px / 840 | 185.26px / normal |
| 进度 | `fit wdTitle` | Folio Sans | 59px / 890 | 76.7px / -1.18px |
| 安排 | `fit wdTitle` | Folio Sans | 59px / 890 | 76.7px / -1.18px |

[瑞士网格全八页定位与排版参数](layout/K.json)

## T　技术图解 · 理性

[看完整八页与英文封面](../docs/styles/T/README.md)

中文标题使用 Chill DIN Gothic（400，字距 0.02em），英文标题使用 IBM Plex Sans（600），英文正文使用 IBM Plex Sans，数字使用 Roboto Mono。表格启用等宽数字。

右侧圆形刻度，左侧三段步骤刻度。技术图以完整图例为先。

复盘采用分栏清单，进度核对环节和负责人，下周按时间排序。

默认采用海盐蓝（#11395c / #185998），图解用步骤连线，数据页用哑铃对照。哑铃图保留两种端点标记。禁止把装饰刻度当作实测轴。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit npTitle` | Louise Title T | 130px / 400 | 150.8px / 2.6px |
| 图解 | `fit procHead` | Louise Title T | 55px / 400 | 73.7px / normal |
| 现场 | `fit headline` | Louise Title T | 56px / 400 | 72.8px / -0.56px |
| 数据 | `fit headline` | Louise Title T | 56px / 400 | 72.8px / -0.56px |
| 决策 | `fit headline` | Louise Title T | 56px / 400 | 72.8px / -0.56px |
| 复盘 | `wrAmount ` | Roboto Mono | 163px / 660 | 192.34px / normal |
| 进度 | `fit wdTitle` | Louise Title T | 54px / 400 | 70.2px / 0.162px |
| 安排 | `fit wdTitle` | Louise Title T | 54px / 400 | 70.2px / 0.162px |

[技术图解全八页定位与排版参数](layout/T.json)

## C　财经年鉴 · 沉稳

[看完整八页与英文封面](../docs/styles/C/README.md)

中文标题使用 Folio Serif（670，字距 0.04em），英文标题使用 Libre Baskerville（670），英文正文使用 Libre Baskerville，数字使用 Inter。表格启用等宽数字。

深底反白，宋体分行，圆形底衬和刻线控制中心。

用报表结构并列已通过数、上周和目标。下周三项横排。

默认采用松绿薄荷（#112c38 / #05674b），图解用过程清单，数据页用矩阵表。矩阵列头要注明分母和差值单位。深底照片无需降亮度。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit npFirst` | Folio Serif | 158px / 670 | 184.86px / 6.32px |
| 图解 | `fit procHead` | Folio Serif | 55px / 670 | 73.7px / normal |
| 现场 | `fit headline` | Folio Serif | 56px / 670 | 72.8px / -0.56px |
| 数据 | `fit headline` | Folio Serif | 56px / 670 | 72.8px / -0.56px |
| 决策 | `flow headline` | Folio Serif | 67px / 670 | 95.81px / -0.67px |
| 复盘 | `wrAmount ` | Inter | 157px / 660 | 185.26px / normal |
| 进度 | `fit wdTitle` | Folio Serif | 54px / 670 | 70.2px / 1.08px |
| 安排 | `fit wdWhen` | Folio Serif | 63px / 580 | 76.86px / normal |

[财经年鉴全八页定位与排版参数](layout/C.json)

## R　经典公报 · 沉稳

[看完整八页与英文封面](../docs/styles/R/README.md)

中文标题使用 Chill Huo Fang Song（400，字距 0.06em），英文标题使用 Lora（580），英文正文使用 Lora，数字使用 Manrope。表格启用等宽数字。

细框、居中展品、成对边饰，标题重心放在中轴上。

复盘双栏，进度严守行列。安排用细轴分项。

默认采用樱桃苔青（#711D36 / #ABD4C1），图解用横向图谱，数据页用模板原版。原版数值分列对照。换实拍时撤去两侧图案，禁止让边框穿过照片。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit npTitle` | Louise Title R | 118px / 400 | 136.88px / 7.08px |
| 图解 | `fit procHead` | Louise Title R | 55px / 400 | 73.7px / normal |
| 现场 | `fit headline` | Louise Title R | 55px / 400 | 74.8px / 2.475px |
| 数据 | `fit pct` | Folio Sans | 55px / 485 | 77px / normal |
| 决策 | `flow headline` | Louise Title R | 56px / 400 | 68.32px / 2.52px |
| 复盘 | `wrAmount ` | Manrope | 163px / 660 | 192.34px / normal |
| 进度 | `fit wdTitle` | Louise Title R | 54px / 400 | 70.2px / 2.808px |
| 安排 | `fit wdTitle` | Louise Title R | 54px / 400 | 70.2px / 2.808px |

[经典公报全八页定位与排版参数](layout/R.json)

## A　蓝墨图谱 · 好奇

[看完整八页与英文封面](../docs/styles/A/README.md)

中文标题使用 Ma Shan Zheng（400，字距 0.075em），英文标题使用 Alegreya（600），英文正文使用 Newsreader，数字使用 IBM Plex Sans。表格启用等宽数字。

竖题、页边书脊、水彩展品和编号。拉丁数字随整组单位保留阅读方向。

复盘图注和结论并置，明细以目录编号引导，安排沿时间线走。

默认采用莓粉靛蓝（#172b67 / #a91853），图解用横向图谱，数据页用模板原版。原版横向对比，色彩作用于墨线与边饰。食品主体保持自然色泽。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit booktitle` | Ma Shan Zheng | 121px / 400 | 171.82px / 9.075px |
| 图解 | `fit procHead` | Ma Shan Zheng | 55px / 400 | 73.7px / normal |
| 现场 | `fit headline` | Ma Shan Zheng | 56px / 400 | 72.8px / -0.56px |
| 数据 | `fit headline` | Ma Shan Zheng | 51px / 400 | 66.3px / -0.51px |
| 决策 | `fit headline` | Ma Shan Zheng | 56px / 400 | 72.8px / -0.56px |
| 复盘 | `fit ` | Ma Shan Zheng | 75px / 400 | 91.5px / -1.875px |
| 进度 | `flow wdTitle` | Ma Shan Zheng | 55px / 400 | 76.45px / 0.165px |
| 安排 | `fit wdTitle` | Ma Shan Zheng | 54px / 400 | 70.2px / 0.162px |

[蓝墨图谱全八页定位与排版参数](layout/A.json)

## M　试味手账 · 好奇

[看完整八页与英文封面](../docs/styles/M/README.md)

中文标题使用 Folio Note（400，字距 0.03em），英文标题使用 Caveat（680），英文正文使用 Work Sans，数字使用 Work Sans。表格启用等宽数字。

点阵纸、装订孔、倾斜照片贴片、胶带与轻量批注。

复盘分为验收、进展和协作。进度像笔记，安排沿轴读。

默认采用苔绿浅藤（#344834 / #CDC0F1），图解用主次图文，数据页用模板原版。图解突出一个步骤。手写字仅作短批注或签名，数据和正文保持印刷体。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit booktitle` | Folio Note | 102px / 400 | 122.4px / 3.06px |
| 图解 | `fit procHead` | Folio Note | 55px / 400 | 73.7px / normal |
| 现场 | `fit headline` | Folio Note | 51px / 400 | 66.3px / -0.51px |
| 数据 | `fit headline` | Folio Note | 51px / 400 | 66.3px / -0.51px |
| 决策 | `fit headline` | Folio Note | 51px / 400 | 66.3px / -0.51px |
| 复盘 | `wrAmount ` | Work Sans | 136px / 660 | 160.48px / normal |
| 进度 | `fit wdTitle` | Folio Note | 54px / 400 | 70.2px / 0.162px |
| 安排 | `fit wdWhen` | Folio Note | 61px / 400 | 74.42px / normal |

[试味手账全八页定位与排版参数](layout/M.json)

## L　时装画册 · 优雅

[看完整八页与英文封面](../docs/styles/L/README.md)

中文标题使用 ZCOOL XiaoWei（400，字距 0.055em），英文标题使用 Bodoni Moda（500），英文正文使用 Bodoni Moda，数字使用 Manrope。表格启用等宽数字。

左右两段宋体对开，中部竖图。两侧标题同步缩放，防止一大一小。

有图时复盘使用大片留白和图注，明细按目录，安排横排。

默认采用鸢尾紫（#372658 / #68429d），图解用主次图文，数据页用斜率图。斜率图只连同一指标的两组值。禁止把两组比较写成时间趋势。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit silk left` | ZCOOL XiaoWei | 160px / 400 | 224px / 8.8px |
| 图解 | `fit procHead` | ZCOOL XiaoWei | 55px / 400 | 73.7px / normal |
| 现场 | `fit headline` | ZCOOL XiaoWei | 55px / 400 | 74.8px / 2.475px |
| 数据 | `fit headline` | ZCOOL XiaoWei | 51px / 400 | 69.36px / 2.295px |
| 决策 | `flow headline` | ZCOOL XiaoWei | 55px / 400 | 78.65px / 2.475px |
| 复盘 | `fit ` | ZCOOL XiaoWei | 67px / 400 | 81.74px / 5.36px |
| 进度 | `flow wdTitle` | ZCOOL XiaoWei | 51px / 400 | 70.89px / 4.488px |
| 安排 | `fit wdWhen` | Folio Serif | 63px / 400 | 76.86px / 2.52px |

[时装画册全八页定位与排版参数](layout/L.json)

## N　展览图录 · 优雅

[看完整八页与英文封面](../docs/styles/N/README.md)

中文标题使用 Chill Jinshu Song（400，字距 0.005em），英文标题使用 Cormorant Garamond（580），英文正文使用 Lora，数字使用 Roboto Mono。表格启用等宽数字。

整幅展品、展签编号与细宋体。背景留白构成陈列空间。

复盘采用图录式图文，进度保留编目层级，下周逐项展开。

默认采用墨灰米白（#222830 / #ECE6DC），图解用横向图谱，数据页用模板原版。原版三列分项阅读。自有照片完整展示，不能遮挡标签或切面。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit booktitle` | Louise Title N | 91px / 400 | 111.02px / 0.455px |
| 图解 | `fit procHead` | Louise Title N | 55px / 400 | 73.7px / normal |
| 现场 | `fit headline` | Louise Title N | 56px / 400 | 72.8px / -0.56px |
| 数据 | `fit headline` | Louise Title N | 56px / 400 | 72.8px / -0.56px |
| 决策 | `flow headline` | Louise Title N | 67px / 400 | 95.81px / -0.67px |
| 复盘 | `fit ` | Louise Title N | 75px / 400 | 91.5px / -1.875px |
| 进度 | `flow wdTitle` | Louise Title N | 55px / 400 | 76.45px / 0.165px |
| 安排 | `fit wdTitle` | Louise Title N | 54px / 400 | 70.2px / 0.162px |

[展览图录全八页定位与排版参数](layout/N.json)

## J　早餐特集 · 温暖

[看完整八页与英文封面](../docs/styles/J/README.md)

中文标题使用 Chill Round M（400，字距 -0.055em），英文标题使用 Archivo（900），英文正文使用 DM Sans，数字使用 Archivo。表格启用等宽数字。

整版餐桌摄影、双行粗标题和斜切副题。布纹随色板变化。

有图时图文相邻，进度用短记录，三项安排并列。

默认采用朱红墨黑（#212329 / #ab2719），图解用横向图谱，数据页用模板原版。原版首项差值加图表。颜色只调整示例布纹，不滤用户上传照片。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit issue` | Louise Title J | 174px / 400 | 182.7px / -9.57px |
| 图解 | `fit procHead` | Louise Title J | 55px / 400 | 73.7px / normal |
| 现场 | `fit headline` | Louise Title J | 56px / 400 | 72.8px / -0.56px |
| 数据 | `fit keynum` | Folio Sans | 108px / 785 | 129.6px / -3.78px |
| 决策 | `fit headline` | Louise Title J | 56px / 400 | 72.8px / -0.56px |
| 复盘 | `fit ` | Louise Title J | 75px / 400 | 91.5px / -1.875px |
| 进度 | `fit wdTitle` | Louise Title J | 54px / 400 | 70.2px / 0.162px |
| 安排 | `fit wdWhen` | Folio Sans | 63px / 820 | 76.86px / -2.52px |

[早餐特集全八页定位与排版参数](layout/J.json)

## G　烘焙纪实 · 温暖

[看完整八页与英文封面](../docs/styles/G/README.md)

中文标题使用 LXGW ZhenKai（400，字距 0.025em），英文标题使用 Fraunces（620），英文正文使用 Newsreader，数字使用 Work Sans。表格启用等宽数字。

暗部留字，横向主图和字幕式标题。食物保留暖光和真实质感。

纪实照片配结论，进度用分栏明细，下周安排用轨道。

默认采用深海陶粉（#003B49 / #C97668），图解用过程清单，数据页用模板原版。原版分项读数。反白文字须在深底，禁止给食品整体去色。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit booktitle` | Louise Title G | 103px / 400 | 133.9px / 2.575px |
| 图解 | `fit procHead` | Louise Title G | 55px / 400 | 73.7px / normal |
| 现场 | `fit headline` | Louise Title G | 46px / 400 | 62.56px / 2.07px |
| 数据 | `fit pct` | Folio Sans | 78px / 550 | 97.5px / normal |
| 决策 | `flow headline` | Louise Title G | 63px / 400 | 90.09px / 2.835px |
| 复盘 | `fit ` | Louise Title G | 75px / 400 | 91.5px / -1.875px |
| 进度 | `flow wdTitle` | Louise Title G | 48px / 400 | 66.72px / 2.64px |
| 安排 | `fit wdTitle` | Louise Title G | 54px / 400 | 70.2px / 0.162px |

[烘焙纪实全八页定位与排版参数](layout/G.json)

## F　粉纸剪报 · 有趣

[看完整八页与英文封面](../docs/styles/F/README.md)

中文标题使用 ZCOOL QingKe HuangYou（400，字距 0.005em），英文标题使用 Bricolage Grotesque（800），英文正文使用 Nunito，数字使用 Nunito。表格启用等宽数字。

撕边纸、白描边样品、斜标题、纸条和圈画。纸张与墨色联动。

复盘保留图注或指标，进度用贴纸状态，安排按时间线。

默认采用松墨樱粉（#233F36 / #F298B9），图解用主次图文，数据页用模板原版。原版首项差值用圈画强调。实拍图保留矩形和构图，禁止模拟抠图。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit booktitle` | ZCOOL QingKe HuangYou | 148px / 400 | 185px / 0.74px |
| 图解 | `fit procHead` | ZCOOL QingKe HuangYou | 55px / 400 | 73.7px / normal |
| 现场 | `fit headline` | ZCOOL QingKe HuangYou | 61px / 400 | 79.3px / -0.61px |
| 数据 | `fit keynum` | Folio Sans | 129px / 785 | 154.8px / -4.515px |
| 决策 | `fit headline` | ZCOOL QingKe HuangYou | 61px / 400 | 79.3px / -0.61px |
| 复盘 | `fit ` | ZCOOL QingKe HuangYou | 75px / 400 | 91.5px / -1.875px |
| 进度 | `fit wdTitle` | ZCOOL QingKe HuangYou | 54px / 400 | 70.2px / 0.162px |
| 安排 | `fit wdTitle` | ZCOOL QingKe HuangYou | 54px / 400 | 70.2px / 0.162px |

[粉纸剪报全八页定位与排版参数](layout/F.json)

## H　漫画分镜 · 有趣

[看完整八页与英文封面](../docs/styles/H/README.md)

中文标题使用 ZCOOL KuaiLe（400，字距 0.018em），英文标题使用 Nunito（950），英文正文使用 Nunito，数字使用 Nunito。表格启用等宽数字。

粗线分镜、双步骤窗、气泡和放射纹。图标取自前两步。

验收、进展、协作分成三格。下周三项按格组织。

默认采用墨黑朱红暖黄（#202128 / #EF4233 / #FFE485），图解用步骤连线，数据页用分组柱形。柱形对照使用同一零点。气泡内只写短问句，禁止叠压主图。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit npTitle` | ZCOOL KuaiLe | 100px / 400 | 116px / 1.8px |
| 图解 | `fit procHead` | ZCOOL KuaiLe | 55px / 400 | 73.7px / normal |
| 现场 | `fit headline` | ZCOOL KuaiLe | 56px / 400 | 72.8px / -0.56px |
| 数据 | `fit headline` | ZCOOL KuaiLe | 56px / 400 | 72.8px / -0.56px |
| 决策 | `fit headline` | ZCOOL KuaiLe | 56px / 400 | 72.8px / -0.56px |
| 复盘 | `wrAmount ` | Nunito | 136px / 660 | 160.48px / normal |
| 进度 | `fit wdTitle` | ZCOOL KuaiLe | 54px / 400 | 70.2px / 0.162px |
| 安排 | `fit wdWhen` | Folio Sans | 63px / 860 | 76.86px / normal |

[漫画分镜全八页定位与排版参数](layout/H.json)

## X　巨字海报 · 大胆

[看完整八页与英文封面](../docs/styles/X/README.md)

中文标题使用 Chill K Sans（400，字距 -0.07em），英文标题使用 Oswald（700），英文正文使用 Archivo，数字使用 Archivo。表格启用等宽数字。

超大横排标题、下部色带和前景图像。短标题优先，拉丁词保持完整。

复盘用一个大数字锚定，进度将总数置于侧栏，安排横向排。

默认采用黑莓青柠（#322336 / #CBEE59），图解用主次图文，数据页用模板原版。原版以差值为主，保留指标名和百分点。禁止同时放大多个结论。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit npTitle` | Louise Title X | 291px / 400 | 305.55px / -20.37px |
| 图解 | `fit procHead` | Louise Title X | 55px / 400 | 73.7px / normal |
| 现场 | `fit headline` | Louise Title X | 63px / 400 | 78.12px / -1.89px |
| 数据 | `fit keynum` | Folio Sans | 138px / 900 | 165.6px / -8.97px |
| 决策 | `flow headline` | Louise Title X | 63px / 400 | 74.97px / -1.89px |
| 复盘 | `wrAmount ` | Archivo | 236px / 885 | 302.08px / normal |
| 进度 | `flow wdTitle` | Louise Title X | 47px / 400 | 59.69px / -1.551px |
| 安排 | `fit wdWhen` | Folio Sans | 77px / 890 | 77px / -4.158px |

[巨字海报全八页定位与排版参数](layout/X.json)

## V　先锋视觉 · 大胆

[看完整八页与英文封面](../docs/styles/V/README.md)

中文标题使用 Smiley Sans（400，字距 -0.018em），英文标题使用 Space Grotesk（700），英文正文使用 Space Grotesk，数字使用 Space Grotesk。表格启用等宽数字。

斜切分区、错位标题和单条对角线，画面由两块主色分割。

复盘先读数字，再读行动，明细带侧栏，计划沿轴展开。

默认采用油墨玫粉（#20528A / #FF48B0），图解用步骤连线，数据页用双组横条。双组横条共享比例尺。斜线只用于分区，表内数值始终水平。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit npFirst` | Louise Title V | 183px / 400 | 197.64px / -3.294px |
| 图解 | `fit procHead` | Louise Title V | 55px / 400 | 73.7px / -0.825px |
| 现场 | `fit headline` | Louise Title V | 46px / 400 | 62.56px / -0.69px |
| 数据 | `fit headline` | Louise Title V | 55px / 400 | 74.8px / -0.825px |
| 决策 | `flow headline` | Louise Title V | 63px / 400 | 90.09px / -0.945px |
| 复盘 | `wrAmount ` | Space Grotesk | 225px / 380 | 288px / normal |
| 进度 | `flow wdTitle` | Louise Title V | 47px / 400 | 59.69px / 0.141px |
| 安排 | `fit wdTitle` | Louise Title V | 54px / 400 | 70.2px / 0.162px |

[先锋视觉全八页定位与排版参数](layout/V.json)
