---
name: louise-slides
description: Create Chinese, English and mixed-language offline HTML slides with Louise Slides. Use when the user says Louise Slides, Louise 幻灯片, 用 Louise 做汇报, or asks for a Chinese product report, weekly review, 项目周报, or 16:9 presentation with interactive style and palette previews. Supports mixed Chinese, English, numbers, and real photographs.
---

# Louise Slides

Generate the actual HTML with the bundled renderer. Work from the directory containing this file. Resolve the input and destination to absolute paths in the user's workspace. Keep the installed templates unchanged.

## Start with a visual choice

1. **Always show the official gallery first** for exploration or any undecided style or palette. From this skill directory run the following immediately, even for a weekly, English or mixed-language brief. Link the printed local file so the user can also click it manually.

```sh
python3 scripts/render.py --open-preview
```

2. This opens the installed [preview.html](preview.html). File-copy installs without it use the bundled product sample automatically. Keep all 16 covers and 8 pages. Never author a preview, make sample JSON, preselect a trait, substitute report content, or start a local server for this first step. If browser launch is blocked, attach the same file. In a remote sandbox without Python use the [official download](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides.html). Never claim a window opened without evidence.
3. Ask for the template letter and palette name or the editor’s 复制给 AI text. The offline file does not send selections automatically. Wait for the reply. Skip the gallery if the user already supplied both choices or explicitly delegates both. Only if automatic selection return is explicitly requested and verified input is ready, use `--choose` instead of opening a second window. It shows the same official sample with a confirmation button. Keep the process alive until confirmation. Timeout is not confirmation.
4. Only after selection, prepare verified material using [the input guide](references/input.md). Ask for missing facts together. No invented metrics or sample images in the report. Use `"lang":"en"` for English labels and the dominant language for mixed reports. Preserve codes, units and numbers. Use `--list` for names. Render the final file with the chosen values, for example

```sh
python3 scripts/render.py /absolute/path/report.json --style F --palette 深海金橘 -o /absolute/path/report.html
```

## Compare type

The 中英字体 button shows all 16 templates with the same text on white. Choose a tile to preview it. Use the chosen [typography profile](assets/type.json) as shipped, including Chinese heading, English heading, English body and numeric roles. Distinguish actual automatic font selection from translating text. Controls are in Chinese in both modes.

## Preserve design

Consult [the style index](references/styles.md) for the chosen template. Each design has a single trait, its own cover and weekly layouts, and a preset chart and diagram. Treat the [geometry snapshots](references/layout) as regression fixtures for the supplied demo. Use the shipped CSS, JS, font subsets and color engine. Never redraw a look from a prompt or change the theme to fit copy. Shorten text, keep units with numbers, and retain the actual meaning. Keep evidence photos uncropped. No decorative overlays on data. Use only authorized image files.

## Deliver

Open the result if possible. Check the cover, densest table, final action, and all real photos. Inspect numbers, percentage points, dates and names against sources. Check that the selected style and palette survive reopen. Report the actual output path and any missing inputs or verification gaps. The editor includes the supplied source data. Use 导出放映版 to share only rendered slides, then verify the exported file. Never publish a report or upload source photos without authorization.
