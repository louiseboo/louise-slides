# M　试味手账 · Tasting Journal

[全部风格](../../../README.md#好奇) · [English](../../../README.en.md#curious) · [版式参数](../../../references/layout/M.json)

手账允许有一句「这件事还没弄清楚」。比如酥脆度已经测完了，早高峰到底会慢多少？把这个问题放在中间那张便签上，旁边留给结果和需要同事帮忙的事。手写体用到标题就停，下面的百分比照样排得很齐。

One note can hold an open question while the result sits beside it. Hand lettering stays in the heading. Work Sans takes over for the measurements and dates.

中文标题 | 英文标题 | 英文正文 | 数字 | 默认色板
---|---|---|---|---
Folio Note | Caveat | Work Sans | Work Sans | 苔绿浅藤

## 英文封面 · English cover

![Tasting Journal](en.jpg)

## 01　封面 · Cover

![试味手账 封面 · Cover](01.jpg)

## 02　图解 · Method

![试味手账 图解 · Method](02.jpg)

## 03　现场 · Field notes

![试味手账 现场 · Field notes](03.jpg)

## 04　数据 · Results

![试味手账 数据 · Results](04.jpg)

## 05　决策 · Decision

![试味手账 决策 · Decision](05.jpg)

## 06　复盘 · Review

![试味手账 复盘 · Review](06.jpg)

## 07　进度 · Progress

![试味手账 进度 · Progress](07.jpg)

## 08　安排 · Next week

![试味手账 安排 · Next week](08.jpg)

## 生成这一套 · Render this style

```sh
python3 scripts/render.py examples/product.json --style M -o M-zh.html
python3 scripts/render.py examples/english.json --style M -o M-en.html
```
