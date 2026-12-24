# 16 套设计规范

每套风格都由渲染器排版。以下数值来自内嵌字体加载完成后的 1440 × 810 示范画布，单位为 CSS px。选择模板后，配色可独立替换。

## 全局约定

- 中文、英文和数字共享 Folio Sans 或 Folio Serif 的字面与基线。Folio Note 用于短批注。拉丁词、数值与百分号或单位尽量同排。字号从样例值向下适配，正文过长先精简，禁止强行压扁字形。
- 画布按 16∶9 整体等比缩放。默认编辑器左侧选配色、图解或图表，右侧保留画布与页签。图解有四种排法，数据页有原版和六种标准图表。换色须同步纸面、墨色、纹理、图例、状态、边线和页码。
- UI 控件与页面共用内嵌字体。默认字标可随版式调整，标准字标固定比例。现场和用户主图使用 contain，不裁切、不加滤镜。首页模拟食物照可做构图裁切。缺少复盘图时用数字版式。
- 下方每个 JSON 按页记录每类元素首次出现的包围盒。数组依次存类名、[x, y, 宽, 高]，文字另含字族、字号、字重、行高、字距和颜色。旋转元素的外接矩形可能越界。具体图层、混色、内边距、倾角、响应式规则以 [CSS](../assets/styles.css) 与 [排版脚本](../assets/app.js) 为准。

## D　极简决策 · 干练

左侧结论与右侧展品各占半幅。短横、基线和题名左对齐，右图允许示例特写越出边界。

复盘先读结论，右侧数字单独成栏。进度按行对齐，安排横向铺开。

默认采用山岚墨绿（#233F36），图解用过程清单，数据页用差值条形。差值图保留中央零轴和正负号。禁止给每个指标加框。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit npTitle` | Folio Sans | 138px / 660 | 160.08px / -8.004px |
| 图解 | `fit procHead` | Folio Sans | 55px / 660 | 73.7px / normal |
| 现场 | `fit headline` | Folio Sans | 56px / 660 | 72.8px / -0.56px |
| 数据 | `fit headline` | Folio Sans | 56px / 660 | 72.8px / -0.56px |
| 决策 | `flow headline` | Folio Sans | 67px / 660 | 95.81px / -0.67px |
| 复盘 | `wrAmount ` | Folio Sans | 208px / 565 | 239.2px / -10.816px |
| 进度 | `fit wdTitle` | Folio Sans | 54px / 730 | 70.2px / 0.162px |
| 安排 | `fit wdWhen` | Folio Sans | 69px / 650 | 75.9px / -3.45px |

[极简决策全八页定位与排版参数](layout/D.json)

## B　商业快报 · 干练

细双线、报头、标题、底部行情条。把同一批的三组基准值和比较值带到封面。

复盘像报纸的头版，左右栏独立。明细提炼短标题，安排接时间线。

默认采用勃艮第红（#801B37），图解用主次图文，数据页用矩阵表。矩阵靠行线分组。禁止在窄栏叠放整段摘要。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit npTitle` | Folio Serif | 163px / 790 | 189.08px / -8.15px |
| 图解 | `fit procHead` | Folio Serif | 55px / 790 | 73.7px / normal |
| 现场 | `fit headline` | Folio Serif | 63px / 790 | 78.12px / 0.189px |
| 数据 | `fit headline` | Folio Serif | 55px / 790 | 68.2px / 0.165px |
| 决策 | `flow headline` | Folio Serif | 63px / 790 | 74.97px / 0.189px |
| 复盘 | `wrAmount ` | Folio Serif | 122px / 705 | 158.6px / -6.344px |
| 进度 | `flow wdTitle` | Folio Serif | 55px / 640 | 68.75px / -1.1px |
| 安排 | `fit wdTitle` | Folio Serif | 54px / 640 | 67.5px / -1.08px |

[商业快报全八页定位与排版参数](layout/B.json)

## K　瑞士网格 · 理性

单个圆形色块与左对齐黑体形成网格。数字起点和文字左边缘对齐。

复盘并列目标与现状，进度保留独立的阶段列，安排沿轴读。

默认采用石墨电蓝（#232538 / #4774FF），图解用过程清单，数据页用分组柱形。分组柱共用 0–100 标尺。禁止立体柱或透视。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit booktitle` | Folio Sans | 137px / 890 | 158.92px / -4.658px |
| 图解 | `fit procHead` | Folio Sans | 55px / 830 | 73.7px / normal |
| 现场 | `fit headline` | Folio Sans | 63px / 830 | 78.12px / -1.89px |
| 数据 | `fit headline` | Folio Sans | 57px / 830 | 70.68px / -1.71px |
| 决策 | `flow headline` | Folio Sans | 63px / 830 | 74.97px / -1.89px |
| 复盘 | `wrAmount ` | Folio Sans | 157px / 840 | 185.26px / -8.164px |
| 进度 | `fit wdTitle` | Folio Sans | 59px / 860 | 76.7px / -1.18px |
| 安排 | `fit wdTitle` | Folio Sans | 59px / 860 | 76.7px / -1.18px |

[瑞士网格全八页定位与排版参数](layout/K.json)

## T　技术图解 · 理性

右侧圆形刻度，左侧三段步骤刻度。技术图以完整图例为先。

复盘采用分栏清单，进度核对环节和负责人，下周按时间排序。

默认采用海盐蓝（#11395c / #185998），图解用步骤连线，数据页用哑铃对照。哑铃图保留两种端点标记。禁止把装饰刻度当作实测轴。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit npTitle` | Folio Sans | 130px / 690 | 150.8px / -4.68px |
| 图解 | `fit procHead` | Folio Sans | 55px / 690 | 73.7px / normal |
| 现场 | `fit headline` | Folio Sans | 56px / 690 | 72.8px / -0.56px |
| 数据 | `fit headline` | Folio Sans | 51px / 690 | 66.3px / -0.51px |
| 决策 | `fit headline` | Folio Sans | 56px / 690 | 72.8px / -0.56px |
| 复盘 | `wrAmount ` | Folio Sans | 163px / 660 | 192.34px / -8.476px |
| 进度 | `fit wdTitle` | Folio Sans | 54px / 730 | 70.2px / 0.162px |
| 安排 | `fit wdTitle` | Folio Sans | 54px / 730 | 70.2px / 0.162px |

[技术图解全八页定位与排版参数](layout/T.json)

## C　财经年鉴 · 沉稳

深底反白，宋体分行，圆形底衬和刻线控制中心。

用报表结构并列已通过数、上周和目标。下周三项横排。

默认采用松绿薄荷（#112c38 / #05674b），图解用过程清单，数据页用矩阵表。矩阵列头要注明分母和差值单位。深底照片无需降亮度。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit npFirst` | Folio Serif | 158px / 515 | 184.86px / 15.01px |
| 图解 | `fit procHead` | Folio Serif | 55px / 650 | 73.7px / normal |
| 现场 | `fit headline` | Folio Serif | 56px / 650 | 72.8px / -0.56px |
| 数据 | `fit headline` | Folio Serif | 56px / 650 | 72.8px / -0.56px |
| 决策 | `flow headline` | Folio Serif | 67px / 650 | 95.81px / -0.67px |
| 复盘 | `wrAmount ` | Folio Serif | 157px / 660 | 185.26px / -8.164px |
| 进度 | `fit wdTitle` | Folio Serif | 54px / 640 | 70.2px / 1.08px |
| 安排 | `fit wdWhen` | Folio Serif | 63px / 580 | 76.86px / normal |

[财经年鉴全八页定位与排版参数](layout/C.json)

## R　经典公报 · 沉稳

细框、居中展品、成对边饰，标题重心放在中轴上。

复盘双栏，进度严守行列。安排用细轴分项。

默认采用樱桃苔青（#711D36 / #ABD4C1），图解用横向图谱，数据页用模板原版。原版数值分列对照。换实拍时撤去两侧图案，禁止让边框穿过照片。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit npTitle` | Folio Serif | 118px / 620 | 136.88px / 15.576px |
| 图解 | `fit procHead` | Folio Serif | 55px / 620 | 73.7px / normal |
| 现场 | `fit headline` | Folio Serif | 55px / 620 | 74.8px / 2.475px |
| 数据 | `fit pct` | Folio Sans | 55px / 485 | 77px / normal |
| 决策 | `flow headline` | Folio Serif | 56px / 620 | 68.32px / 2.52px |
| 复盘 | `wrAmount ` | Folio Serif | 163px / 660 | 192.34px / -8.476px |
| 进度 | `fit wdTitle` | Folio Serif | 54px / 640 | 70.2px / 2.808px |
| 安排 | `fit wdTitle` | Folio Serif | 54px / 640 | 70.2px / 2.808px |

[经典公报全八页定位与排版参数](layout/R.json)

## A　蓝墨图谱 · 好奇

竖题、页边书脊、水彩展品和编号。拉丁数字随整组单位保留阅读方向。

复盘图注和结论并置，明细以目录编号引导，安排沿时间线走。

默认采用莓粉靛蓝（#172b67 / #a91853），图解用横向图谱，数据页用模板原版。原版横向对比，色彩作用于墨线与边饰。食品主体保持自然色泽。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit booktitle` | Folio Serif | 121px / 800 | 171.82px / 9.68px |
| 图解 | `fit procHead` | Folio Serif | 55px / 705 | 73.7px / normal |
| 现场 | `fit headline` | Folio Serif | 56px / 705 | 72.8px / -0.56px |
| 数据 | `fit headline` | Folio Serif | 51px / 705 | 66.3px / -0.51px |
| 决策 | `fit headline` | Folio Serif | 56px / 705 | 72.8px / -0.56px |
| 复盘 | `fit ` | Folio Serif | 75px / 640 | 91.5px / -1.875px |
| 进度 | `flow wdTitle` | Folio Serif | 55px / 640 | 76.45px / 0.165px |
| 安排 | `fit wdTitle` | Folio Serif | 54px / 640 | 70.2px / 0.162px |

[蓝墨图谱全八页定位与排版参数](layout/A.json)

## M　试味手账 · 好奇

点阵纸、装订孔、倾斜照片贴片、胶带与轻量批注。

复盘分为验收、进展和协作。进度像笔记，安排沿轴读。

默认采用苔绿浅藤（#344834 / #CDC0F1），图解用主次图文，数据页用模板原版。图解突出一个步骤。手写字仅作短批注或签名，数据和正文保持印刷体。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit booktitle` | Folio Sans | 102px / 750 | 122.4px / normal |
| 图解 | `fit procHead` | Folio Sans | 55px / 680 | 73.7px / normal |
| 现场 | `fit headline` | Folio Sans | 51px / 680 | 66.3px / -0.51px |
| 数据 | `fit headline` | Folio Sans | 51px / 680 | 66.3px / -0.51px |
| 决策 | `fit headline` | Folio Sans | 51px / 680 | 66.3px / -0.51px |
| 复盘 | `wrAmount ` | Folio Sans | 136px / 660 | 160.48px / -7.072px |
| 进度 | `fit wdTitle` | Folio Sans | 54px / 730 | 70.2px / 0.162px |
| 安排 | `fit wdWhen` | Folio Note | 61px / 400 | 74.42px / normal |

[试味手账全八页定位与排版参数](layout/M.json)

## L　时装画册 · 优雅

左右两段宋体对开，中部竖图。两侧标题同步缩放，防止一大一小。

有图时复盘使用大片留白和图注，明细按目录，安排横排。

默认采用鸢尾紫（#372658 / #68429d），图解用主次图文，数据页用斜率图。斜率图只连同一指标的两组值。禁止把两组比较写成时间趋势。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit silk left` | Folio Serif | 160px / 400 | 224px / 11.2px |
| 图解 | `fit procHead` | Folio Serif | 55px / 480 | 73.7px / normal |
| 现场 | `fit headline` | Folio Serif | 55px / 480 | 74.8px / 2.475px |
| 数据 | `fit headline` | Folio Serif | 52px / 480 | 70.72px / 2.34px |
| 决策 | `flow headline` | Folio Serif | 55px / 480 | 78.65px / 2.475px |
| 复盘 | `fit ` | Folio Serif | 67px / 490 | 81.74px / 5.36px |
| 进度 | `flow wdTitle` | Folio Serif | 51px / 490 | 70.89px / 4.488px |
| 安排 | `fit wdWhen` | Folio Serif | 63px / 400 | 76.86px / 2.52px |

[时装画册全八页定位与排版参数](layout/L.json)

## N　展览图录 · 优雅

整幅展品、展签编号与细宋体。背景留白构成陈列空间。

复盘采用图录式图文，进度保留编目层级，下周逐项展开。

默认采用墨灰米白（#222830 / #ECE6DC），图解用横向图谱，数据页用模板原版。原版三列分项阅读。自有照片完整展示，不能遮挡标签或切面。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit booktitle` | Folio Serif | 91px / 500 | 111.02px / 10.92px |
| 图解 | `fit procHead` | Folio Serif | 55px / 565 | 73.7px / normal |
| 现场 | `fit headline` | Folio Serif | 56px / 565 | 72.8px / -0.56px |
| 数据 | `fit headline` | Folio Serif | 56px / 565 | 72.8px / -0.56px |
| 决策 | `flow headline` | Folio Serif | 67px / 565 | 95.81px / -0.67px |
| 复盘 | `fit ` | Folio Serif | 75px / 545 | 91.5px / -1.875px |
| 进度 | `flow wdTitle` | Folio Serif | 55px / 545 | 76.45px / 0.165px |
| 安排 | `fit wdTitle` | Folio Serif | 54px / 545 | 70.2px / 0.162px |

[展览图录全八页定位与排版参数](layout/N.json)

## J　早餐特集 · 温暖

整版餐桌摄影、双行粗标题和斜切副题。布纹随色板变化。

有图时图文相邻，进度用短记录，三项安排并列。

默认采用朱红墨黑（#212329 / #ab2719），图解用横向图谱，数据页用模板原版。原版首项差值加图表。颜色只调整示例布纹，不滤用户上传照片。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit issue` | Folio Sans | 174px / 890 | 182.7px / -5.916px |
| 图解 | `fit procHead` | Folio Sans | 55px / 865 | 73.7px / normal |
| 现场 | `fit headline` | Folio Sans | 56px / 865 | 72.8px / -0.56px |
| 数据 | `fit keynum` | Folio Sans | 108px / 785 | 129.6px / -3.78px |
| 决策 | `fit headline` | Folio Sans | 56px / 865 | 72.8px / -0.56px |
| 复盘 | `fit ` | Folio Sans | 75px / 860 | 91.5px / -1.875px |
| 进度 | `fit wdTitle` | Folio Sans | 54px / 860 | 70.2px / 0.162px |
| 安排 | `fit wdWhen` | Folio Sans | 63px / 820 | 76.86px / -2.52px |

[早餐特集全八页定位与排版参数](layout/J.json)

## G　烘焙纪实 · 温暖

暗部留字，横向主图和字幕式标题。食物保留暖光和真实质感。

纪实照片配结论，进度用分栏明细，下周安排用轨道。

默认采用深海陶粉（#003B49 / #C97668），图解用过程清单，数据页用模板原版。原版分项读数。反白文字须在深底，禁止给食品整体去色。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit booktitle` | Folio Serif | 103px / 500 | 133.9px / 18.54px |
| 图解 | `fit procHead` | Folio Serif | 55px / 625 | 73.7px / normal |
| 现场 | `fit headline` | Folio Serif | 46px / 625 | 62.56px / 2.07px |
| 数据 | `fit pct` | Folio Sans | 78px / 550 | 97.5px / normal |
| 决策 | `flow headline` | Folio Serif | 63px / 625 | 90.09px / 2.835px |
| 复盘 | `fit ` | Folio Serif | 75px / 640 | 91.5px / -1.875px |
| 进度 | `flow wdTitle` | Folio Serif | 48px / 640 | 66.72px / 2.64px |
| 安排 | `fit wdTitle` | Folio Serif | 54px / 640 | 70.2px / 0.162px |

[烘焙纪实全八页定位与排版参数](layout/G.json)

## F　粉纸剪报 · 有趣

撕边纸、白描边样品、斜标题、纸条和圈画。纸张与墨色联动。

复盘保留图注或指标，进度用贴纸状态，安排按时间线。

默认采用松墨樱粉（#233F36 / #F298B9），图解用主次图文，数据页用模板原版。原版首项差值用圈画强调。实拍图保留矩形和构图，禁止模拟抠图。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit booktitle` | Folio Sans | 129px / 890 | 161.25px / -4.386px |
| 图解 | `fit procHead` | Folio Sans | 55px / 890 | 73.7px / normal |
| 现场 | `fit headline` | Folio Sans | 61px / 890 | 79.3px / -0.61px |
| 数据 | `fit keynum` | Folio Sans | 129px / 785 | 154.8px / -4.515px |
| 决策 | `fit headline` | Folio Sans | 61px / 890 | 79.3px / -0.61px |
| 复盘 | `fit ` | Folio Sans | 75px / 860 | 91.5px / -1.875px |
| 进度 | `fit wdTitle` | Folio Sans | 54px / 860 | 70.2px / 0.162px |
| 安排 | `fit wdTitle` | Folio Sans | 54px / 860 | 70.2px / 0.162px |

[粉纸剪报全八页定位与排版参数](layout/F.json)

## H　漫画分镜 · 有趣

粗线分镜、双步骤窗、气泡和放射纹。图标取自前两步。

验收、进展、协作分成三格。下周三项按格组织。

默认采用墨黑朱红暖黄（#202128 / #EF4233 / #FFE485），图解用步骤连线，数据页用分组柱形。柱形对照使用同一零点。气泡内只写短问句，禁止叠压主图。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit npTitle` | Folio Sans | 100px / 870 | 116px / -3.6px |
| 图解 | `fit procHead` | Folio Sans | 55px / 870 | 73.7px / normal |
| 现场 | `fit headline` | Folio Sans | 56px / 870 | 72.8px / -0.56px |
| 数据 | `fit headline` | Folio Sans | 56px / 870 | 72.8px / -0.56px |
| 决策 | `fit headline` | Folio Sans | 56px / 870 | 72.8px / -0.56px |
| 复盘 | `wrAmount ` | Folio Sans | 136px / 660 | 160.48px / -7.072px |
| 进度 | `fit wdTitle` | Folio Sans | 54px / 860 | 70.2px / 0.162px |
| 安排 | `fit wdWhen` | Folio Sans | 63px / 860 | 76.86px / normal |

[漫画分镜全八页定位与排版参数](layout/H.json)

## X　巨字海报 · 大胆

超大横排标题、下部色带和前景图像。短标题优先，拉丁词保持完整。

复盘用一个大数字锚定，进度将总数置于侧栏，安排横向排。

默认采用黑莓青柠（#322336 / #CBEE59），图解用主次图文，数据页用模板原版。原版以差值为主，保留指标名和百分点。禁止同时放大多个结论。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit npTitle` | Folio Sans | 315px / 900 | 330.75px / -12.6px |
| 图解 | `fit procHead` | Folio Sans | 55px / 900 | 73.7px / normal |
| 现场 | `fit headline` | Folio Sans | 63px / 900 | 78.12px / -1.89px |
| 数据 | `fit keynum` | Folio Sans | 153px / 900 | 183.6px / -9.945px |
| 决策 | `flow headline` | Folio Sans | 63px / 900 | 74.97px / -1.89px |
| 复盘 | `wrAmount ` | Folio Sans | 236px / 885 | 302.08px / -12.272px |
| 进度 | `flow wdTitle` | Folio Sans | 47px / 890 | 59.69px / -1.551px |
| 安排 | `fit wdWhen` | Folio Sans | 77px / 890 | 77px / -4.158px |

[巨字海报全八页定位与排版参数](layout/X.json)

## V　先锋视觉 · 大胆

斜切分区、错位标题和单条对角线，画面由两块主色分割。

复盘先读数字，再读行动，明细带侧栏，计划沿轴展开。

默认采用油墨玫粉（#20528A / #FF48B0），图解用步骤连线，数据页用双组横条。双组横条共享比例尺。斜线只用于分区，表内数值始终水平。

| 页面 | 代表元素 | 字体 | 字号 / 字重 | 行高 / 字距 |
|---|---|---|---|---|
| 封面 | `fit npFirst` | Folio Sans | 183px / 870 | 197.64px / -6.405px |
| 图解 | `fit procHead` | Folio Sans | 55px / 775 | 73.7px / -0.825px |
| 现场 | `fit headline` | Folio Sans | 46px / 775 | 62.56px / -0.69px |
| 数据 | `fit headline` | Folio Sans | 55px / 775 | 74.8px / -0.825px |
| 决策 | `flow headline` | Folio Sans | 63px / 775 | 90.09px / -0.945px |
| 复盘 | `wrAmount ` | Folio Sans | 225px / 380 | 288px / -16.875px |
| 进度 | `flow wdTitle` | Folio Sans | 47px / 730 | 59.69px / 0.141px |
| 安排 | `fit wdTitle` | Folio Sans | 54px / 730 | 70.2px / 0.162px |

[先锋视觉全八页定位与排版参数](layout/V.json)
