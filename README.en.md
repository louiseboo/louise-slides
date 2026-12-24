# Louise Slides

**One croissant. Sixteen ways to present it. Now try your busiest weekly update.**

A Chinese-first Agent Skill that lets you preview typography, layouts and palettes with your own content. It builds one editable, offline HTML file with embedded fonts and images.

[Try the offline demo](https://github.com/louiseboo/louise-slides/releases/latest/download/louise-slides.html) · [简体中文](README.md) · [Style specifications](references/styles.md)

![A live palette change in the paper collage template](docs/demo.gif)

After using [Zara Zhang’s Frontend Slides](https://github.com/zarazhangrui/frontend-slides), I wanted to keep that visual way of choosing a style and take it into a Chinese product review. A real test is a line containing Chinese, English, percentages and time units. Another is a five-row engineering report that still needs room for owners and deadlines.

![A search team weekly update with mixed Chinese and English](docs/weekly.png)

## Try it

Use Python 3.9+ with a modern desktop browser. Report generation uses only the Python standard library.

```sh
git clone https://github.com/louiseboo/louise-slides.git
cd louise-slides
python3 install.py --agent codex
```

Use `--agent claude` for Claude Code, `--agent agents` for the shared skills directory or `--dir /path/to/skills` for another skills host. The installer opens an offline gallery unless you pass `--no-open`. File-copy installers can skip this step. Reload your agent's skills and ask it to use Louise Slides with your material.

> Use Louise Slides for my weekly update. Show me two layouts with the actual progress table, then let me pick the colors.

![16 cover styles with the same sample](docs/gallery.png)

## Use the renderer directly

```sh
python3 scripts/render.py --preview -o preview.html
python3 scripts/render.py examples/weekly.json --choose -o weekly.html
python3 scripts/render.py examples/product.json --style F --palette 深海金橘 -o deck.html
```

`--choose` opens a one-time picker on loopback. Choose a layout and preview three palettes side by side, or browse all 96. Confirming sends the design preferences back to your local process. It stops listening after confirmation or ten minutes. On remote machines, use `--preview` and download the generated HTML instead.

![Three palette previews on the same slide](docs/choose.png)

The UI and labels are in Chinese. Product reviews compare three percentage metrics across two groups. Project reports take 1–5 work items and three next steps. The included examples use simulated data. Supplied photos are embedded in full, including metadata. Review the result on the presenting device, especially when using rare characters. See [input formats](references/input.md) and [tests](tests/README.md).

Code under [MIT](LICENSE). Fonts under SIL OFL 1.1. [Credits and notices](NOTICES.md).
