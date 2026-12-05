# CSS Basics Task

Homework on the basics of CSS layout. Each item of the task has its own page, all linked from `index.html`.

| Page                                                 | Task item                    | What it shows                                                                                                                                               |
| ---------------------------------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`pages/block-inline.html`](pages/block-inline.html) | 2. Block and inline elements | `div` vs `span`: line breaks, width/height and margins that work or are ignored, plus `inline-block`                                                        |
| [`pages/no-styles.html`](pages/no-styles.html)       | 3. Normalize and reset       | The sample markup with no CSS at all — the baseline ("before")                                                                                              |
| [`pages/normalize.html`](pages/normalize.html)       | 3. Normalize and reset       | The same markup with `normalize.css` only, and a paragraph describing what changed                                                                          |
| [`pages/reset.html`](pages/reset.html)               | 3. Normalize and reset       | The same markup with `reset.css` only, and a paragraph describing what changed                                                                              |
| [`pages/compare.html`](pages/compare.html)           | 3. Normalize and reset       | All three versions side by side in `iframe`s, so "before" and "after" can be compared at a glance                                                           |
| [`pages/display.html`](pages/display.html)           | 4. display and box-sizing    | The same three boxes with `block`, `inline`, `inline-block`, `flex`, `grid`, `none`; `content-box` vs `border-box` with the same width                      |
| [`pages/float.html`](pages/float.html)               | 5. float and clear           | Text wrapping around `float: left/right`, `clear: both` and `clear: left`, a row of floated cards, a collapsed parent and the `display: flow-root` fix      |
| [`pages/overflow.html`](pages/overflow.html)         | 6. overflow                  | Fixed-size boxes with too much content: `visible`, `hidden`, `scroll`, `auto`, horizontal scroll and `text-overflow: ellipsis`                              |
| [`pages/position.html`](pages/position.html)         | 7. Positioning               | `static`, `relative`, `absolute` (inside a `relative` parent), `fixed`, `sticky`, and a long section that shows the difference between `fixed` and `sticky` |

## Normalize vs reset

The three comparison pages use the same markup and include only the stylesheet being tested, so nothing else affects the result:

- **Without styles** — browser defaults: margins around headings and paragraphs, big bold headings, bullets and indents in lists, blue underlined links.
- **normalize.css** keeps all of that, so at first sight the page looks the same. The changes show on specific elements: no 8px margin around the page, slightly tighter lines (`line-height: 1.15`), `code`, `kbd` and `pre` at the normal text size (16px instead of the browser's 13px), and form fields, buttons, selects and textareas in the page font at 16px instead of a small system font.
- **reset.css** removes almost everything: no margins or paddings, headings look like normal text, `strong` and `em` lose bold and italic, `code` loses its monospace font, lists lose bullets, line height becomes 1.

`css/normalize.css` is the official [normalize.css v8.0.1](https://github.com/necolas/normalize.css) from npm, kept unchanged with its MIT licence header. `css/reset.css` is Eric Meyer's reset v2.0 (public domain).

## Validation

- **HTML:** every page passes https://validator.w3.org/ with no errors and no warnings.
- **CSS:** `style.css` and `reset.css` pass https://jigsaw.w3.org/css-validator/ with no errors and no warnings. `normalize.css` is valid with no errors; its warnings are only about vendor prefixes such as `-webkit-appearance`, which the library uses on purpose.

## Run

Open `index.html` in a browser, or use the Live Server extension in VS Code.

To format the code:

```bash
npm install
npm run format
```

## Structure

```
css-basics-task/
├── index.html
├── pages/
│   ├── block-inline.html
│   ├── no-styles.html
│   ├── normalize.html
│   ├── reset.html
│   ├── compare.html
│   ├── display.html
│   ├── float.html
│   ├── overflow.html
│   └── position.html
└── css/
    ├── style.css       styles for the demo pages
    ├── normalize.css   only on normalize.html
    └── reset.css       only on reset.html
```
