# T　技术图解 · Technical Drawing

[全部风格](../../../README.md#理性) · [English](../../../README.en.md#analytical) · [版式参数](../../../references/layout/T.json)

我会指给同事看中间那条几乎看不见的线。74% 到 75%，两个点快挨上了。再看上面那条长的，才知道多烤 20 秒主要改变了什么。封面用刻度圈住可颂切面，第二页把复烤、计时、盲评接在同一条线上。

The two dots at 74% and 75% almost touch. Compare that with the long connector above them. The dial on the cover and the timeline on page two introduce that same precision.

中文标题 | 英文标题 | 英文正文 | 数字 | 默认色板
---|---|---|---|---
Chill DIN Gothic | IBM Plex Sans | IBM Plex Sans | Roboto Mono | 海盐蓝

## 英文封面 · English cover

[![Technical Drawing](https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/styles/T/en.jpg)](en.jpg)

## 01　封面 · Cover

[![技术图解 封面 · Cover](https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/styles/T/01.jpg)](01.jpg)

## 02　图解 · Method

[![技术图解 图解 · Method](https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/styles/T/02.jpg)](02.jpg)

## 03　现场 · Field notes

[![技术图解 现场 · Field notes](https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/styles/T/03.jpg)](03.jpg)

## 04　数据 · Results

[![技术图解 数据 · Results](https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/styles/T/04.jpg)](04.jpg)

## 05　决策 · Decision

[![技术图解 决策 · Decision](https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/styles/T/05.jpg)](05.jpg)

## 06　复盘 · Review

[![技术图解 复盘 · Review](https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/styles/T/06.jpg)](06.jpg)

## 07　进度 · Progress

[![技术图解 进度 · Progress](https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/styles/T/07.jpg)](07.jpg)

## 08　安排 · Next week

[![技术图解 安排 · Next week](https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/styles/T/08.jpg)](08.jpg)

## 生成这一套 · Render this style

```sh
python3 scripts/render.py examples/product.json --style T -o T-zh.html
python3 scripts/render.py examples/english.json --style T -o T-en.html
```
