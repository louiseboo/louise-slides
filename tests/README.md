# Verification

Run from the repository root with Python 3.9 or newer. These tests exercise the JSON contract, input handling, local image containment, picker validation and embedded assets.

```sh
python3 -m unittest discover -s tests
python3 scripts/render.py -o gallery.html
```

To compare the 128 product-demo pages with the reviewed baselines, install Playwright as a development dependency and use desktop Chrome.

```sh
npm install --no-save --package-lock=false playwright
CHROME=1 node tests/layout.cjs gallery.html
```

With Playwright's own Chromium installed, omit `CHROME=1`. The check loads all 35 embedded fonts, verifies the canvas, measures the main text boxes, tests all 96 palette tokens and checks primary text contrast against paper and tint. It compares representative layout boxes with a three-pixel tolerance and checks the typography for each class. Browser versions and fallback glyphs can affect geometry. A pass does not guarantee every user-supplied string fits.

For a deliberate layout change, inspect cover, diagram, photo, data, decision, review, progress and plan at presentation size first. After visual review, regenerate using `CHROME=1 node tests/layout.cjs gallery.html --record` and inspect changes to `references/layout` and `references/styles.md` before committing.

## Manual integration check

1. Run `python3 install.py --dir ./dist/skills` on a desktop. The gallery opens. Choose 粉纸剪报 and confirm three color previews appear. Select 深海金橘 and check the photo keeps its original color.
2. Run `python3 scripts/render.py examples/weekly.json --choose -o weekly.html`. Check that the progress table appears in two styles. Choose 极简决策, then 石墨电蓝. Confirm and reopen the file. There should be three pages with 60% approved.
3. Save an editable copy and export a presentation. Reopen both without a server. Check navigation, selected colors and inline photos. Use simulated inputs only in regression fixtures.


## Language checks

```sh
python3 scripts/render.py examples/english.json --style F -o english.html
CHROME=1 node tests/layout.cjs english.html --audit
python3 scripts/render.py examples/mixed.json --style A -o mixed.html
CHROME=1 node tests/layout.cjs mixed.html --audit
```

The audit checks all eight pages under 16 styles and verifies the font roles, numeric font assignment, bounds, missing translations and approval-rate calculation against the demonstration data. Keep the same five project statuses when adapting these fixtures.
