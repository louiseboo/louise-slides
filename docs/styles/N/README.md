# N　展览图录 · Exhibition Catalogue

[全部风格](../../../README.md#优雅) · [English](../../../README.en.md#elegant) · [版式参数](../../../references/layout/N.json)

这一张我会把可颂切开。切面放上展台，旁边只留编号和一行题名。数据页继续用展签的办法，酥脆度、香气、整体喜好各占一格，每格下方都有两组原始分数。

A cross-section sits on a plinth beside a small inventory number. The results use the same exhibit-label structure, with a pair of scores beneath each numbered measure.

中文标题 | 英文标题 | 英文正文 | 数字 | 默认色板
---|---|---|---|---
Chill Jinshu Song | Cormorant Garamond | Lora | Roboto Mono | 墨灰米白

## 英文封面 · English cover

![Exhibition Catalogue](en.jpg)

## 01　封面 · Cover

![展览图录 封面 · Cover](01.jpg)

## 02　图解 · Method

![展览图录 图解 · Method](02.jpg)

## 03　现场 · Field notes

![展览图录 现场 · Field notes](03.jpg)

## 04　数据 · Results

![展览图录 数据 · Results](04.jpg)

## 05　决策 · Decision

![展览图录 决策 · Decision](05.jpg)

## 06　复盘 · Review

![展览图录 复盘 · Review](06.jpg)

## 07　进度 · Progress

![展览图录 进度 · Progress](07.jpg)

## 08　安排 · Next week

![展览图录 安排 · Next week](08.jpg)

## 生成这一套 · Render this style

```sh
python3 scripts/render.py examples/product.json --style N -o N-zh.html
python3 scripts/render.py examples/english.json --style N -o N-en.html
```
