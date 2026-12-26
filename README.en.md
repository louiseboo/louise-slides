<p align="center"><a name="louise-slides" href="#eight-personalities"><picture>
  <source media="(max-width: 640px) and (prefers-reduced-motion: reduce)" srcset="https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/louise-slides-en-mobile-still.webp">
  <source media="(prefers-reduced-motion: reduce)" srcset="https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/louise-slides-en-still.webp">
  <source media="(max-width: 640px)" srcset="https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/louise-slides-en-mobile.webp">
  <img src="https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/louise-slides-en.webp" width="100%" alt="Louise Slides · Paper Collage, Swiss Grid, Tasting Journal, Financial Yearbook and Ink Atlas">
</picture></a></p>

<h3 align="center">AI slides in your own style.</h3>

<p align="center">Louise Slides turns notes and reports into offline HTML slides.<br>Mix Chinese and English. Save your layout and colors for the next deck.</p>

<p align="center"><strong><a href="#eight-personalities">Styles</a></strong> · <a href="#custom-colors">Colors</a> · <a href="https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-en.html" title="Download the offline gallery, about 47 MB">Gallery</a> · <a href="#your-first-weekly-deck">Start</a> · <a href="README.md">中文</a></p>

## I start with slide 7

I couldn’t choose between two palettes until I saw them on my weekly report. I liked both on the cover and neither on the table.

[Frontend Slides](https://github.com/zarazhangrui/frontend-slides/blob/9906a34d640d2111f724544cbc50f7f130569ae1/SKILL.md#L134-L189) shows three title slides by default. In Louise Slides I go straight to slide 7, [Status](docs/progress.en.md). With five projects on the page, can I spot the two open items, the owners and the next review dates?

For a proposal, I start with the results. Here’s the same sample taste test in two layouts. Which number catches your eye first?

<table>
<tr>
<td width="50%" valign="top"><img src="https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/styles/F/04.jpg" width="100%" alt="A hand-drawn circle around the 14-point gain in crispness, next to the original scores"><br><a href="docs/styles/F/README.md"><strong>F · Paper Collage</strong></a><br>Crispness ratings rose 14 points.</td>
<td width="50%" valign="top"><img src="https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/styles/K/04.jpg" width="100%" alt="Three pairs of bars show gains of 14, 1 and 5 percentage points for crispness, butter aroma and overall liking"><br><a href="docs/styles/K/README.md"><strong>K · Swiss Grid</strong></a><br>Butter aroma rose just one point.</td>
</tr>
</table>

Like the hand-drawn circle but prefer apricot paper? [Watch the colors change](#custom-colors). All 16 designs work with any of the 96 palettes or your own brand colors.

## <a name="try-it"></a>Your first weekly deck

**1. Install the skill and share your notes.** Attach a weekly update or Markdown file in Codex, Claude Code or Antigravity and send this prompt.

```text
Install from GitHub
louiseboo/louise-slides
Open its preview.html.
Wait for my layout
and color choices.
Make an English HTML
deck from my notes.
Start with open issues,
owners and review dates.
```

**2. Choose a layout and palette.** The bundled gallery uses Chinese sample data. Click 进度 (Status), choose a design, then pick a palette. For English samples, [download the English gallery](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-en.html) (about 47 MB) and open it in a desktop browser. Its slides are in English and the controls are in Chinese.

**3. Send your choice back.** Click **复制给 AI** (Copy for AI) and paste the settings into the chat. If you used the Chinese gallery, ask for the final slides in English. Open the finished HTML file in a browser and use the arrow keys to present.

**Next week**, send fresh notes with “Use Louise Slides, K · Swiss Grid, palette 石墨电蓝.” For custom colors, download your settings with 保存偏好 and load them next time with 导入偏好.

<details>
<summary>Install from a terminal or reopen the gallery</summary>

You need Git and Python 3.9 or later. Clone the repository, then run the command for your tool.

```sh
git clone https://github.com/louiseboo/louise-slides.git
cd louise-slides
```

| Tool | Command |
|---|---|
| Codex | `python3 install.py --agent codex` |
| Claude Code | `python3 install.py --agent claude` |
| Antigravity | `python3 install.py --agent antigravity` |
| Shared skills | `python3 install.py --agent agents` |
| Custom location | `python3 install.py --dir /path/to/skills` |

The installer tries to open the gallery. Add `--no-open` to print the path instead. Antigravity uses `~/.gemini/config/skills` by default. The installer stops if the folder already exists. Move your previous copy outside the skills directory before upgrading.

Reload skills or start a new session. If the gallery didn't open, run `python3 scripts/render.py --open-preview` from the repository root or [download the English edition](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-en.html).

</details>

<a name="bring-your-own-material"></a>
<a name="one-proposal-three-ways-to-read-it"></a>

## Proposals, budgets and field notes

To try three layouts with one color palette, download the [10-slide pickup proposal](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides-report.html) (in Chinese) and open it in a browser. On slide 2, choose 松墨樱粉 and check 固定配色 (Lock palette). Switch from D to M to F.

[D · Executive Brief](docs/report-D.jpg) lines up the acceptance criteria. [M · Tasting Journal](docs/report-M.jpg) groups the same ideas into two changes to test and one service to keep. [F · Paper Collage](docs/report-F.jpg) gives each idea a slip of paper.

| Source | An example request |
|---|---|
| [Email test](examples/campaign.en.md) | B had 160 more [opens](docs/campaign-en.png) and one more [signup](docs/signups-en.png). Give each its own chart. Include the number of delivered emails per group on both. |
| [Budget](docs/budget.png) | Show the design and development quotes as ranges. The equipment figure is a ceiling. Keep the ≤ sign on the 6,000 CNY cap. |
| [Engineering notes](examples/weekly.json) | Put the Android crash and iOS double counting on separate lines. Keep the owner and the next test date with each issue. |
| [Field test](examples/english.json) | Keep the full photo in color. Show both sets of scores and the sample size. |

The examples use fictional data. The original proposal is available as [ten slides of structured input](examples/report.json) or [a shorter Markdown outline](examples/report.md).

## Custom colors

Keep the layout and try your team’s colors. A change of palette updates the type, charts, paper and accents together. Field photos keep their original colors.

Start with one of the [96 palettes](docs/palette.png) or make your own. Pick **F**, choose a suggested palette, then click **自由配色** on the left. Click a swatch or paste a HEX code.

<p><a href="docs/custom-colors.gif"><picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/palette-still.webp">
  <img src="https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/palette-demo.webp" width="100%" alt="Custom colors in Paper Collage with indigo type, a pink circle and apricot paper">
</picture></a></p>

Watch the **+14** on the data slide. When you add the third color, the paper turns apricot and the circle stays pink.

| Download | HEX codes in order |
|---|---|
| [Gradient](https://github.com/louiseboo/louise-slides/releases/download/v1.2.1/mono.json) | `#3347A4` |
| [Pair](https://github.com/louiseboo/louise-slides/releases/download/v1.2.1/pair.json) | `#3347A4` `#FF83AC` |
| [Trio](https://github.com/louiseboo/louise-slides/releases/download/v1.2.1/trio.json) | `#3347A4` `#FF83AC` `#FFD880` |

Download one of the files above and use 导入偏好 (Import preferences) in the gallery. Save your own with 保存偏好 → 下载偏好文件. The JSON stores design settings only.

<details>
<summary>Browse all 96 palettes and compare colors</summary>

全部配色 opens 12 favorites, 48 contrasting pairs, 18 gradients and 18 trios. Start with one you like, then drag the hue slider. Click 取互补色 to suggest a complementary accent or 交换 to swap the first two colors.

比较配色 compares palettes on one layout. 同色对比 keeps your colors and shows the two designs in the same pair.

[Three side by side](docs/choose.png) · [Watch a full slide change](docs/demo.gif) · [HEX values](assets/palettes.json) · [Preference files](docs/palettes)

</details>

## Eight personalities

Two designs share each personality. Click a name for its English cover, eight Chinese sample slides and type settings. Click the image to enlarge it.

![One butter croissant on 16 different covers](https://cdn.jsdelivr.net/gh/louiseboo/louise-slides@db7f62ab12c45d03227e4050fb00848b7b1d51b4/docs/overview.webp)

<a name="direct"></a>**Direct**　[D · Executive Brief](docs/styles/D/README.md) puts a proposal for a two-week trial above the sites, metrics and success criteria. [B · Business Bulletin](docs/styles/B/README.md) fits three results under the masthead on the cover.

<a name="analytical"></a>**Analytical**　[K · Swiss Grid](docs/styles/K/README.md) starts the bars at zero so you can compare heights. [T · Technical Drawing](docs/styles/T/README.md) connects before and after readings. The dots for 74% and 75% almost touch.

<a name="measured"></a>**Measured**　[C · Financial Yearbook](docs/styles/C/README.md) shades alternate rows so you can follow an item across to its owner and due date. [R · Classic Bulletin](docs/styles/R/README.md) numbers each proposal so everyone can turn to item two.

<a name="curious"></a>**Curious**　[A · Ink Atlas](docs/styles/A/README.md) pairs a vertical title along the spine with numbered drawings of samples and tools. [M · Tasting Journal](docs/styles/M/README.md) leaves a paper note for the next question beside each observation.

<a name="elegant"></a>**Elegant**　[L · Fashion Spread](docs/styles/L/README.md) splits the headline around a portrait photograph. [N · Exhibition Catalogue](docs/styles/N/README.md) gives each sample a label that follows it to the results page.

<a name="warm"></a>**Warm**　[J · Breakfast Magazine](docs/styles/J/README.md) keeps the table, the coffee and the hand reaching into the picture. [G · Bakery Documentary](docs/styles/G/README.md) lights the layers of pastry and sets captions below the full photograph.

<a name="playful"></a>**Playful**　[F · Paper Collage](docs/styles/F/README.md) circles one finding in ink and keeps the original scores beside it. [H · Comic Panels](docs/styles/H/README.md) saves the last frame for the help you need from a teammate.

<a name="bold"></a>**Bold**　[X · Type Poster](docs/styles/X/README.md) makes 60% visible from the back row, with three out of five in the supporting text. [V · Avant-Garde](docs/styles/V/README.md) carries a diagonal crop from a close-up on the cover into the dividers on the next slide.

## Chinese, English and numbers

[P95 从 480 ms 降至 320 ms](docs/weekly.png) puts Chinese, an abbreviation, two numbers and a unit on one line. Click 中英字体 in the gallery to compare how all 16 designs set a bilingual label and the percentages 62% → 76%.

Each design specifies Chinese and English headings, body text and numerals. The HTML embeds 35 font subsets. Rare characters use fonts on the presenting device.

[Type specimens](docs/typography.png) · [Fonts, weights and sizes](references/styles.md) · [Chinese gallery](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides.html)

## Use the renderer directly

From the repository root, build the four-slide [email test](examples/campaign.en.md) using the three colors from the demo.

```sh
python3 scripts/render.py examples/campaign.en.md --lang en --style F \
  --palette '#3347A4 / #FF83AC / #FFD880' \
  -o campaign.html
```

<details>
<summary>Preview layouts, check pagination and export a presentation</summary>

```sh
python3 scripts/render.py --open-preview
python3 scripts/render.py --list
python3 scripts/render.py examples/report.md --style M --plan
python3 scripts/render.py examples/report.md --style M --palette 苔绿浅藤 -o review.html
python3 scripts/render.py examples/report.json --style F --palette 松墨樱粉 --presentation -o show.html
python3 scripts/render.py examples/weekly.json --choose -o weekly.html
python3 scripts/render.py examples/product.json --style F --palette 深海金橘 -o product.html
python3 scripts/render.py examples/english.json --style T --palette 海盐蓝 -o english.html
```

Pass a preset name or one to three HEX values to `--palette`. Separate the values with slashes and quote the full string. `--lang en` changes slide labels. The source text stays in its original language.

With `--choose` the script opens the official gallery on `127.0.0.1`. Click 确认风格和配色 to send the selection to the local script, write the deck and close the listener. After ten minutes without confirmation, the script writes a manual picker or stops if `--presentation` was set. The standalone download uses 复制给 AI to copy the selection back to chat.

</details>

## Save and share

- **Reports** support search, filters, source notes and printing. Edit the source and render again. Simple Markdown works directly. See [structured input](references/reports.md) for images, citations and tables. Importing Markdown won't check facts or fetch images.
- **Product and weekly decks** let you edit with 改内容 and save another editable copy with 另存报告. The product data slide compares two groups on three percentages. Weekly updates support one to five projects and three planned actions. [Input guide](references/input.md)
- **Presenting** uses the arrow keys, F for full screen and Esc to exit. Export a presentation or print to PDF. Check the reading panel, notes, links and photo metadata before sharing. They can remain in the presentation file.

## Contributing

Found a line that wraps badly? A [reproducible example](https://github.com/louiseboo/louise-slides/issues) helps. Remove private details, keep the text and numbers close to their original lengths, and include the template letter, browser and screen size.

[Skill](SKILL.md) · [Style data](assets/styles.json) · [Type settings](assets/type.json) · [Layouts](references/layout) · [Tests](tests/README.md)

Louise Slides is an independent project. Code is available under [MIT](LICENSE). Embedded fonts use SIL OFL 1.1. See [credits and licenses](NOTICES.md).
