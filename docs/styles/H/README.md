# H　漫画分镜 · Comic Panels

[全部风格](../../../README.md#有趣) · [English](../../../README.en.md#playful) · [版式参数](../../../references/layout/H.json)

封面的小格子里先有烤箱，再有秒表，最后才轮到那句「还酥吗？」。我喜欢它的复盘页。验收、进展、协作各占一格，读到最后一格，正好轮到我要请同事帮忙的事。

The oven and timer set up the question on the cover. The weekly review follows the same reading order through three panels, ending with the request for help.

中文标题 | 英文标题 | 英文正文 | 数字 | 默认色板
---|---|---|---|---
ZCOOL KuaiLe | Nunito | Nunito | Nunito | 墨黑朱红暖黄

## 英文封面 · English cover

![Comic Panels](en.jpg)

## 01　封面 · Cover

![漫画分镜 封面 · Cover](01.jpg)

## 02　图解 · Method

![漫画分镜 图解 · Method](02.jpg)

## 03　现场 · Field notes

![漫画分镜 现场 · Field notes](03.jpg)

## 04　数据 · Results

![漫画分镜 数据 · Results](04.jpg)

## 05　决策 · Decision

![漫画分镜 决策 · Decision](05.jpg)

## 06　复盘 · Review

![漫画分镜 复盘 · Review](06.jpg)

## 07　进度 · Progress

![漫画分镜 进度 · Progress](07.jpg)

## 08　安排 · Next week

![漫画分镜 安排 · Next week](08.jpg)

## 生成这一套 · Render this style

```sh
python3 scripts/render.py examples/product.json --style H -o H-zh.html
python3 scripts/render.py examples/english.json --style H -o H-en.html
```
