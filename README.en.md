# Louise Slides

A presentation skill that turns a project update, proposal or research brief into **one offline HTML deck**. Choose from [16 layouts](#eight-personalities) and [96 palettes](#custom-colors), with typography for Chinese, English and numbers on the same slide.

**[Gallery](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-en.html)** · [Report](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-report.html) · [Install](#try-it) · [Colors](#custom-colors) · [中文](README.md)

<p><a href="docs/campaign-en.png"><img src="docs/campaign-en.png" width="49%" alt="Email subject line test with a 20% and a 28% open rate"></a>
<a href="docs/weekly.png"><img src="docs/weekly.png" width="49%" alt="Engineering update with Chinese text, API latency in ms and QA owners"></a><br>
<a href="docs/budget.png"><img src="docs/budget.png" width="49%" alt="Budget review showing two quotes and a spending cap"></a>
<a href="docs/styles/G/README.md"><img src="docs/styles/G/en.jpg" width="49%" alt="A photographic product cover from Bakery Documentary"></a></p>

Start with the slide you find hardest to lay out. Open the gallery in a desktop browser and choose **Status** to compare the same table across 16 designs. Try **Photo** to see how each handles a full image. The gallery has English slides and Chinese controls. The 10-slide sample report is in Chinese. All examples use simulated data.

## Try it

To install, paste this into Codex, Claude Code or Antigravity. You can also explore the downloads above without installing anything.

```text
Install Louise Slides from https://github.com/louiseboo/louise-slides
for this agent. Open the bundled preview.html and wait for my choice
of style and colors before building the deck.
```

<details>
<summary><strong>Install from a terminal</strong> · Codex, Claude Code, Antigravity and other skill hosts</summary>

You need Git and Python 3.9 or later. Clone the repository, then run the command for your host.

```sh
git clone https://github.com/louiseboo/louise-slides.git
cd louise-slides
```

| Host | Run from the repository root |
|---|---|
| Codex | `python3 install.py --agent codex` |
| Claude Code | `python3 install.py --agent claude` |
| Antigravity | `python3 install.py --agent antigravity` |
| Shared skills folder | `python3 install.py --agent agents` |
| Custom skills folder | `python3 install.py --dir /path/to/skills` |

The Antigravity target uses `~/.gemini/config/skills`. The installer tries to open the gallery. Add `--no-open` to print the path only. If the target directory already exists, the installer stops. Keep your files and move the old folder outside the skills directory before upgrading.

Reload your agent’s skills or open a new session. If your installer just copies files, ask the agent to run `python3 scripts/render.py --open-preview` from the skill directory. The [bundled gallery](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides.html) uses Chinese slides. The [English example](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-en.html) uses the same designs.

</details>

Choose a style and colors. Click **复制给 AI** (Copy for AI) and paste the result into the chat with your source material. If you know the style and palette, you can ask directly.

```text
Use Louise Slides with K (Swiss Grid) and 石墨电蓝 for this weekly update.
Write in English for the release team. Lead with the blockers, then list
the owner and next check for each. Preserve P95 and ms.
```

## Custom colors

[Download the gallery](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-en.html), choose a style and click one of the suggested palettes. In the left panel choose **自由配色** (Custom colors). Select a mode, then click a swatch or paste a HEX code into each box.

Try **F · Paper Collage**. Use indigo and pink on the cover, then switch to **Data** (数据) and add apricot. The paper turns pale yellow while the hand-drawn circle around +14 stays pink.

[![The Paper Collage editor starts with indigo, adds pink and then adds apricot to the data page. The pointer shows the controls used.](docs/custom-colors.gif)](docs/custom-colors.gif)

| JSON | HEX codes from left to right |
|---|---|
| <a href="https://github.com/louiseboo/louise-slides/releases/download/v1.2.1/mono.json"><img src="docs/palettes/mono.png" width="87" alt="Indigo gradient"><br>Mono</a> | `#3347A4`<br>同色渐变 · One color creates a range of tones. |
| <a href="https://github.com/louiseboo/louise-slides/releases/download/v1.2.1/pair.json"><img src="docs/palettes/pair.png" width="87" alt="Indigo and pink"><br>Pair</a> | `#3347A4` `#FF83AC`<br>撞色 · Use indigo for titles and pink for highlights. |
| <a href="https://github.com/louiseboo/louise-slides/releases/download/v1.2.1/trio.json"><img src="docs/palettes/trio.png" width="87" alt="Indigo, pink and apricot"><br>Trio</a> | `#3347A4` `#FF83AC` `#FFD880`<br>三色组合 · Keep the titles and highlights, then add apricot to the paper. |

- **Tune a color.** Select a field and drag the hue slider. Use 取互补色 for a complementary accent or 交换 to swap the first two colors.
- **Compare designs.** 同色对比 keeps the colors while comparing two styles in the same pair. 比较配色 keeps the layout and previews other palettes.
- **Apply your colors to a report.** Click 复制给 AI and paste the result into the chat. It includes the style letter, type settings and exact HEX sequence.
- **Reuse a choice.** Select 保存偏好 → 下载偏好文件 to save a JSON file. Choose 导入偏好 next time. The three downloads above use F (Paper Collage) and contain design settings only.

<details>
<summary><strong>See all 96 presets</strong> · 12 favorites, 48 contrasting pairs, 18 gradients and 18 three-color combinations</summary>

Click 全部配色 to browse the full set. Start with a preset and use 自由配色 to adjust one color. Paper, text, charts and accents follow the palette. Photographs retain their original colors.

[![All 96 presets](docs/palette.png)](docs/palette.png)

[Compare three palettes](docs/choose.png) · [Watch a full-page change](docs/demo.gif) · [Look up HEX codes](assets/palettes.json) · [Preference files](docs/palettes)

</details>

## Bring your own material

Tell the agent **who will see the slides, what they need to decide and which details must survive the edit**. These examples give you a starting point.

| Source | What to ask for |
|---|---|
| [Marketing test](examples/campaign.en.md) | Give open rate and signups a slide each. Keep the number of emails delivered per group. Should we switch subject lines? |
| [Product proposal](examples/report.json) | Start with the two decisions we need today. Put interview evidence next and keep quotes and sources in the reader. |
| [Budget review](docs/budget.png) | Show quote ranges and spending limits separately. Keep the equipment cap as an upper bound. |
| [Engineering update](examples/weekly.json) | Separate the Android and iOS issues. Keep API names and units intact and list who will retest each issue and when. |
| [Product trial](examples/english.json) | Show each field photo in full. Compare the two raw scores and include test conditions and sample size. |

**Would you switch to subject line B?** Each group received 2,000 emails. B got 160 more unique opens and just one extra signup. If signups are the goal, I’d run another test before switching.

<p><a href="docs/campaign-en.png"><img src="docs/campaign-en.png" width="49%" alt="Open rates were 20% and 28%"></a>
<a href="docs/signups-en.png"><img src="docs/signups-en.png" width="49%" alt="Signups were 50 and 51"></a></p>

[English Markdown](examples/campaign.en.md) · [中文示例](examples/campaign.md) · [Build all four slides](#use-the-renderer-directly)

## One proposal, three ways to read it

Open the [pickup proposal](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-report.html) on slide 2. Select 松墨樱粉 and check 固定配色 (Lock palette). You can now compare all 16 layouts in the same colors. Start with D, M and F.

<p><a href="docs/report-D.jpg"><img src="docs/report-D.jpg" width="32%" alt="D aligns the three criteria in a column"></a>
<a href="docs/report-M.jpg"><img src="docs/report-M.jpg" width="32%" alt="M groups two trials and one safeguard"></a>
<a href="docs/report-F.jpg"><img src="docs/report-F.jpg" width="32%" alt="F puts one proposal on each clipping"></a></p>

**D** lines up the acceptance criteria. **M** leads with the two changes to try and the one service to keep. **F** gives each proposal a clipping of its own so the team can discuss them one at a time.

[Full 10-slide input](examples/report.json) · [Shorter 6-slide outline](examples/report.md) · [13 content types](references/reports.md)

## Eight personalities

One research project might call for a playful debrief and a direct request for funding. Pick the tone you want. Each link opens an English cover, eight sample slides in Chinese and the type choices for that design.

[![Sixteen styles applied to one product brief](docs/gallery.png)](docs/gallery.png)

### Direct

[D · Executive Brief](docs/styles/D/README.md) leads with a recommendation. Rules and whitespace separate actions from decision criteria.<br>
[B · Business Bulletin](docs/styles/B/README.md) leads with the numbers. Three headline metrics sit beneath a newspaper masthead.

### Analytical

[K · Swiss Grid](docs/styles/K/README.md) aligns columns and bars along a common baseline for comparing levels.<br>
[T · Technical Drawing](docs/styles/T/README.md) uses scales and paired dots to show which measures moved furthest.

### Measured

[C · Financial Yearbook](docs/styles/C/README.md) pairs a dark cover with light tables. Shaded rows draw attention to open items and their owners.<br>
[R · Classic Bulletin](docs/styles/R/README.md) uses fine borders and numbered proposals that readers can refer to in discussion.

### Curious

[A · Ink Atlas](docs/styles/A/README.md) arranges numbered illustrations like specimens, with a spine and a vertical title.<br>
[M · Tasting Journal](docs/styles/M/README.md) pairs observations with open questions on handwritten notes and aligns the figures below.

### Elegant

[L · Fashion Spread](docs/styles/L/README.md) splits a headline around a portrait photograph.<br>
[N · Exhibition Catalogue](docs/styles/N/README.md) gives each object a label, then repeats those labels alongside the data.

### Warm

[J · Breakfast Magazine](docs/styles/J/README.md) keeps the surroundings in the photograph and tilts a short headline across it.<br>
[G · Bakery Documentary](docs/styles/G/README.md) uses directional light on the cover and puts captions below full field photographs.

### Playful

[F · Paper Collage](docs/styles/F/README.md) circles a finding in ink and keeps the raw scores close by.<br>
[H · Comic Panels](docs/styles/H/README.md) tells the story one frame at a time and saves the last frame for the next step.

### Bold

[X · Type Poster](docs/styles/X/README.md) fills the screen with a short statement or a single key figure.<br>
[V · Avant-Garde](docs/styles/V/README.md) pairs a tight cover crop with diagonal dividers that carry into process slides.

## Chinese, English and numbers

A line like “搜索 P95 从 480 ms 降到 320 ms” needs legible Chinese, Latin letters and units. Each style has a distinct Chinese and English heading pair, with separate choices for body text and numbers. Tables use tabular figures where alignment matters.

Choose **中英字体** to compare all 16 using the same text. The HTML embeds 35 font subsets. Rare characters fall back to fonts on the presenting device.

[Type specimens](docs/typography.png) · [Engineering example](docs/weekly.png) · [Fonts, weights and sizes](references/styles.md)

## Use the renderer directly

From the repository root, run this with Python 3.9 or later. It builds the four-slide marketing example with the custom colors in the animation.

```sh
python3 scripts/render.py examples/campaign.en.md --lang en --style F --palette '#3347A4 / #FF83AC / #FFD880' -o campaign.html
```

<details>
<summary><strong>More commands</strong> · preview, check the plan, choose a palette or export a show</summary>

```sh
python3 scripts/render.py --open-preview
python3 scripts/render.py --list
python3 scripts/render.py examples/report.md --style M --plan
python3 scripts/render.py examples/report.md --style M --palette 苔绿浅藤 -o review.html
python3 scripts/render.py examples/report.json --style F --palette 松墨樱粉 --presentation -o show.html
python3 scripts/render.py examples/weekly.json --choose -o weekly.html
python3 scripts/render.py examples/english.json --style T --palette 海盐蓝 -o english.html
```

Use a preset name or pass the one to three HEX codes from 复制给 AI as a single quoted `--palette` value separated by slashes. `--lang en` changes labels. Supply the prose in the language you want to present.

For automatic handoff, use `--choose` with a prepared input. The official sample gallery opens on `127.0.0.1` with a 确认风格和配色 button. The local process stops listening after confirmation or ten minutes. A timeout leaves a manual selection file, or stops without writing a show when `--presentation` is set. In the offline gallery, paste the choice into the chat yourself.

</details>

## Save and share

- **General reports** support full-text search, source notes, filters and printing. To change the text, edit the source and render again. Direct Markdown import handles simple outlines and tables. Use [structured sections](references/reports.md) for images, quotes and complex material. Importing a file does not verify facts or fetch images.
- **Product and weekly editors** support direct edits through 改内容. Use 另存报告 for a copy you can edit later. Product comparisons take two groups and three percentages. Weekly updates take one to five projects and three next steps. See [input formats](references/input.md).
- **Present or share** with 导出放映版 (Export show), or print to PDF from your browser. Use the arrow keys to move, F for full screen and Esc to leave. Check notes, links and photo metadata before sharing. They can remain in an exported show.

## Contributing

If a slide breaks, please [open an issue](https://github.com/louiseboo/louise-slides/issues) with a sanitized example, style letter, browser and window size. Keeping the approximate lengths of Chinese text, English words and numbers helps reproduce layout issues.

[Skill entry point](SKILL.md) · [Styles](assets/styles.json) · [Type profiles](assets/type.json) · [Layout baselines](references/layout) · [Tests](tests/README.md)

Zara Zhang’s [Frontend Slides](https://github.com/zarazhangrui/frontend-slides) inspired the visual selection workflow. Louise Slides is an independent project. Code under [MIT](LICENSE). Embedded fonts use SIL OFL 1.1. See [credits and notices](NOTICES.md).
