# X　巨字海报 · Type Poster

[全部风格](../../../README.md#大胆) · [English](../../../README.en.md#bold) · [版式参数](../../../references/layout/X.json)

「黄油可颂」四个字几乎撑满整行。到了复盘页，接替这四个字的是一个 60%。离屏幕最远的人先看到通过率，走近一点还能看到一共 5 项、通过 3 项。标题太长会吃掉这套设计的长处。

Four Chinese characters fill the width. On the review slide a single 60% takes their place. The numerator and denominator remain close by. Short headlines work best here.

中文标题 | 英文标题 | 英文正文 | 数字 | 默认色板
---|---|---|---|---
Chill K Sans | Oswald | Archivo | Archivo | 黑莓青柠

## 英文封面 · English cover

![Type Poster](en.jpg)

## 01　封面 · Cover

![巨字海报 封面 · Cover](01.jpg)

## 02　图解 · Method

![巨字海报 图解 · Method](02.jpg)

## 03　现场 · Field notes

![巨字海报 现场 · Field notes](03.jpg)

## 04　数据 · Results

![巨字海报 数据 · Results](04.jpg)

## 05　决策 · Decision

![巨字海报 决策 · Decision](05.jpg)

## 06　复盘 · Review

![巨字海报 复盘 · Review](06.jpg)

## 07　进度 · Progress

![巨字海报 进度 · Progress](07.jpg)

## 08　安排 · Next week

![巨字海报 安排 · Next week](08.jpg)

## 生成这一套 · Render this style

```sh
python3 scripts/render.py examples/product.json --style X -o X-zh.html
python3 scripts/render.py examples/english.json --style X -o X-en.html
```
