---
name: louise-slides
description: Create Chinese, English and mixed-language offline HTML slides with Louise Slides. Use when the user says Louise Slides, Louise 幻灯片, 用 Louise 做汇报, or asks for a Chinese product report, weekly review, 项目周报, or 16:9 presentation with interactive style and palette previews. Supports mixed Chinese, English, numbers, and real photographs.
---

# Louise Slides

Generate the actual HTML with the bundled renderer. Work from the directory containing this file. Resolve the input and destination to absolute paths in the user's workspace. Keep the installed templates unchanged.

## Start with a visual choice

1. Use the user's material. If they only want to explore, open `preview.html` in the skill folder if installed with the bundled installer. Otherwise run `python3 scripts/render.py --preview -o /absolute/path/preview.html` and open it locally. The first template click shows three color previews. Supply the link if opening a window is unavailable.
2. For English slide labels use `"lang": "en"` in the JSON and follow [the English example](examples/english.json). Supply the requested language for the text itself. For mixed Chinese and English use the dominant language for slide labels. Do not translate product codes or change numbers. For an actual report, map verified content into a new UTF-8 JSON file using [the input guide](references/input.md). Do not leave demo numbers, food images, people, or company names in a real report. If content is missing, show the preview immediately and request the missing facts together. Do not force a weekly approval metric or percentage chart on unrelated data.
3. When either style or color is undecided and desktop tools are available, **launch the picker automatically**. Run the following as a background process, keep its session alive, and show the printed local URL to the user if necessary. Never use a public server or tunnel.

```sh
python3 scripts/render.py /absolute/path/report.json --choose -o /absolute/path/report.html
```

- Use `--trait 有趣` or another label when the brief makes one clear. The tool also uses local keyword rules. Style suggestions always come in pairs. The preview uses the user's content. Selecting a template opens three color options. The full palette, custom colors, page tabs, and template switcher remain available. One click on 确认风格和配色 returns the selection and builds the file. Wait for that response before claiming a selection. A timeout produces a manual editor.
- Honor an explicit style with `--style 粉纸剪报` or a code, an explicit palette with `--palette 深海金橘`. If both are supplied, or the user asks you to choose, omit `--choose` and render directly with the chosen flags. Do not ask again. Run `python3 scripts/render.py --list` for exact names.
- A remote agent's localhost may be unreachable. In a sandbox, deliver a downloadable `--preview` HTML with the user's JSON, or present two template names and three palette names with the [gallery](https://github.com/louiseboo/louise-slides#readme) and ask once. Accept an exported design-preference file through the editor's 导入偏好. Do not promise automatic opening where the host blocks it.

## Compare type

The 中英字体 button shows all 16 templates with the same text on white. Choose a tile to preview it. Use the chosen [typography profile](assets/type.json) as shipped, including Chinese heading, English heading, English body and numeric roles. Distinguish actual automatic font selection from translating text. Controls are in Chinese in both modes.

## Preserve design

Consult [the style index](references/styles.md) for the chosen template. Each design has a single trait, its own cover and weekly layouts, and a preset chart and diagram. Treat the [geometry snapshots](references/layout) as regression fixtures for the supplied demo. Use the shipped CSS, JS, font subsets and color engine. Never redraw a look from a prompt or change the theme to fit copy. Shorten text, keep units with numbers, and retain the actual meaning. Keep evidence photos uncropped. No decorative overlays on data. Use only authorized image files.

## Deliver

Open the result if possible. Check the cover, densest table, final action, and all real photos. Inspect numbers, percentage points, dates and names against sources. Check that the selected style and palette survive reopen. Report the actual output path and any missing inputs or verification gaps. The editor includes the supplied source data. Use 导出放映版 to share only rendered slides, then verify the exported file. Never publish a report or upload source photos without authorization.
