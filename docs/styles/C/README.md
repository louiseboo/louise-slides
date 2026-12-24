# C　财经年鉴 · Financial Yearbook

[全部风格](../../../README.md#沉稳) · [English](../../../README.en.md#measured) · [版式参数](../../../references/layout/C.json)

这套最值得看的其实是进度表。待确认、待实测两行铺了底色，已经通过的三项安静地排在下面。环节、责任方、日期各占一列。封面用了大面积深色，翻到表格就换回浅纸面，方便顺着一行读到底。

The dark cover opens onto a light ledger. Two shaded rows keep unresolved work in sight as the eye travels from the project name to the owner and the date.

中文标题 | 英文标题 | 英文正文 | 数字 | 默认色板
---|---|---|---|---
Folio Serif | Libre Baskerville | Libre Baskerville | Inter | 松绿薄荷

## 英文封面 · English cover

![Financial Yearbook](en.jpg)

## 01　封面 · Cover

![财经年鉴 封面 · Cover](01.jpg)

## 02　图解 · Method

![财经年鉴 图解 · Method](02.jpg)

## 03　现场 · Field notes

![财经年鉴 现场 · Field notes](03.jpg)

## 04　数据 · Results

![财经年鉴 数据 · Results](04.jpg)

## 05　决策 · Decision

![财经年鉴 决策 · Decision](05.jpg)

## 06　复盘 · Review

![财经年鉴 复盘 · Review](06.jpg)

## 07　进度 · Progress

![财经年鉴 进度 · Progress](07.jpg)

## 08　安排 · Next week

![财经年鉴 安排 · Next week](08.jpg)

## 生成这一套 · Render this style

```sh
python3 scripts/render.py examples/product.json --style C -o C-zh.html
python3 scripts/render.py examples/english.json --style C -o C-en.html
```
