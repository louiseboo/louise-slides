---
name: louise-slides
description: Make offline Chinese, English or bilingual HTML presentations with Louise Slides. Use for Louise Slides, Louise 幻灯片, 用 Louise 做汇报, 竞品调研, 产品汇报, 项目周报, business reviews and Markdown-to-slides requests. Open the official design and palette preview, then choose layouts from the evidence, including decisions, cost ranges, comparisons, trends, experiments, photos and schedules.
---

# Louise Slides

Generate the actual HTML with the bundled renderer. Work from the directory containing this file. Resolve the input and destination to absolute paths in the user's workspace. Keep the installed templates unchanged. Never substitute a hand-written HTML deck or a different slide skill.

## Start with a visual choice

1. **Always show the official gallery first** for exploration or any undecided style or palette. From this skill directory run the following immediately, even for a weekly, English or mixed-language brief. Link the printed local file so the user can also click it manually.

```sh
python3 scripts/render.py --open-preview
```

2. This opens the installed [preview.html](preview.html). File-copy installs without it use the bundled product sample automatically. Start on the 16 standard product covers, one per template. Keep all eight sample pages. Let users open a cover to compare three palettes. Offer an inside page such as data or progress as an optional follow-up. Keep progress out of the opening view unless the user explicitly requests it. Never author a preview, make sample JSON, preselect a trait, substitute report content, or start a local server for this first step. If browser launch is blocked, attach the same file. In a remote sandbox without Python use the [official download](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides.html). Never claim a window opened without evidence.
3. Ask for the template letter and palette name or the editor’s 复制给 AI text. The offline file does not send selections automatically. Wait for the reply. Skip the gallery if the user already supplied both choices or explicitly delegates both. Only if automatic selection return is explicitly requested and verified input is ready, use `--choose` instead of opening a second window. It shows the same official sample with a confirmation button. Keep the process alive until confirmation. Timeout is not confirmation.
4. After the visual choice, read the authorized material. Keep the chosen template and palette across pages. Never infer a personality from a job title or change templates when switching topics. Preserve the user's language, codes, numbers, units, names, dates and source links. Use `--lang en` for English labels. Use `--list` to resolve a name to a template letter.

## Choose the structure from the material

- For **research, reviews, technical, finance, operations, project updates or mixed briefs**, use [the report guide](references/reports.md) and the `sections` format. A title, period and business question can be enough for the cover. Omit unknown fields. Keep template names, agent credits, palette names, acquisition logs and sample brands off the canvas. Never add a presenter, brand or date on the user's behalf.
- For **a short Markdown outline**, render the .md file directly. For a long or unstructured document, prepare [a structured report](examples/report.json) first unless the user wants a literal conversion. Resolve the main question, evidence, proposed action, decision criteria and constraints. Group related items, keep original references with claims, and put supporting context in `notes`. Separate targets, hypotheses and estimates from results. Ask together for facts that would change the conclusion. State omissions in the handoff.
- For **the original product or weekly forms**, use [the fixed input guide](references/input.md) only when the actual data fits. The gallery's eight pages demonstrate the design. They set no requirement on the length of a report. Never pad a report, invent percentage pairs or coerce spend and dates into the demo fields.

## Plan and render

For Markdown and sections, inspect the plan before rendering. It lists page types, source IDs and checks. Verify each source row occurs once and in order. Resolve warnings against the source or accept a simpler layout. Show one decision per question. Use aligned columns to compare, facing notes to connect evidence with its interpretation, and a diagram only when the relationship is explicit. With no dates, keep durations. With a cost cap alone, show the upper bound. Keep mixed currencies and unlike metrics separate. No invented dates, dependencies or images.

```sh
python3 scripts/render.py /absolute/path/report.json --style F --plan
python3 scripts/render.py /absolute/path/report.json --style F --palette 深海金橘 -o /absolute/path/report.html
```

For a preset, pass its exact palette name. For a custom palette from 复制给 AI, pass the HEX codes in the given order as one quoted argument, e.g. `--palette '#3347A4 / #FF83AC / #FFD880'`. One code sets a tonal gradient, two set primary and accent, and three add a supporting color. Keep the user's chosen layout. Do not approximate a custom palette with a preset or open a second picker.

Replace the source with the user's .md file for direct import. Add `--presentation` for a single-style report with reader and notes when the user wants a show file. In the original product and weekly forms use 导出放映版. The report renderer handles page breaks and uses the same palette and typography across devices. Never replace the supplied template CSS or edit the generated HTML to work around copy length. Split the source into coherent sections, shorten the headline or move supporting material into `notes`, then render again.

## Compare type

The 中英字体 button shows all 16 templates with the same text on white. Choose a tile to preview it. Use the chosen [typography profile](assets/type.json) as shipped, including Chinese heading, English heading, English body and numeric roles. Distinguish actual automatic font selection from translating text. The gallery controls are in Chinese. The report controls follow the output language, with the same design IDs and Chinese palette names.

For mixed copy, keep the shipped per-face size corrections and spacing. Check an actual line of the user's text at presentation size. Keep a measurement such as 250 mL, a signed change or a price range together. Avoid a closing mark at the start of a line or a single character stranded on a line. Shorten or split a crowded title before shrinking type. See [mixed-type checks](references/typography.md).

## Preserve design

Consult [the style index](references/styles.md) for the chosen template. Each design has a single trait, its own cover and weekly layouts, and a preset chart and diagram. Treat the [geometry snapshots](references/layout) as regression fixtures for the supplied demo. Use the shipped CSS, JS, font subsets and color engine. Never redraw a look from a prompt or change the theme to fit copy. Shorten text, keep units with numbers, and retain the actual meaning. Keep evidence photos uncropped. No decorative overlays on data. Use only authorized image files. Keep natural food color, texture and lighting. Distinguish diagrams from field evidence. File paths must resolve inside the input folder.

## Deliver

Open the actual HTML in a browser when possible. Check the cover, densest table, longest mixed-language heading, an action, the final page and every photo. Inspect desktop and phone widths, navigation, chart labels, numeric units, evidence links, print and reopening the selected palette. For a report, confirm full text is available via 阅读 or Read. Filtering must never silently remove records from a saved copy or printout.

After the fonts and layout settle, use `window.louiseSlidesCheck()` when available. Compare `checked` with `total` and inspect flagged pages visually. A phone may show only the active page. Recheck after any content or design change.

Report the real output path, scope of any summary, unresolved checks and validation gaps. Both report exports and editable files can contain notes, links, original images and metadata. A presentation export is **not a redaction tool**. Inspect embedded data before sharing. Never publish a report or upload source photos without authorization.
